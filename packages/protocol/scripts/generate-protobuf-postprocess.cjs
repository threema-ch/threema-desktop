#!/usr/bin/env node
const fs = require('node:fs');

const ts = require('typescript');

const {
    traverse,
    createTypesImportNode,
    createNewtypeNode,
    createSource,
} = require('./generator-utils.cjs');

/**
 * Convert interface name `IFoo` or `Foo` to `FooEncodable`.
 *
 * @param iface Interface name (`IFoo` or `Foo`).
 * @returns Converted interface name (`FooEncodable`).
 */
function getEncodableInterfaceName(iface) {
    const base =
        iface.escapedText.match(/^I[A-Z]/u) !== null
            ? iface.escapedText.slice(1)
            : iface.escapedText;
    return `${base}Encodable`;
}

/**
 * Update message interface:
 *
 * - Make all array properties `readonly`
 * - Tag the interface with `tag.ProtobufMessage`
 */
function updateMessageInterface(iface) {
    // Make all array properties `readonly`
    for (const member of iface.members) {
        if (member.type === undefined) {
            continue;
        }

        // Plain array property (e.g. `$unknowns?: Uint8Array[]`)
        if (member.type.kind === ts.SyntaxKind.ArrayType) {
            member.type = ts.factory.createTypeOperatorNode(
                ts.SyntaxKind.ReadonlyKeyword,
                member.type,
            );
            continue;
        }

        // Array within a union (e.g. `foo?: (Foo[] | null)`)
        if (
            member.type.kind !== ts.SyntaxKind.ParenthesizedType ||
            member.type.type.kind !== ts.SyntaxKind.UnionType
        ) {
            continue;
        }
        const union = member.type.type;
        for (let i = 0; i < union.types.length; ++i) {
            const type = union.types[i];
            if (type.kind !== ts.SyntaxKind.ArrayType) {
                continue;
            }
            union.types[i] = ts.factory.createTypeOperatorNode(ts.SyntaxKind.ReadonlyKeyword, type);
        }
    }

    // Tag the interface with `tag.ProtobufMessage`
    return createNewtypeNode(getEncodableInterfaceName(iface.name), iface, [
        ts.factory.createTypeReferenceNode(
            ts.factory.createQualifiedName(
                ts.factory.createIdentifier('tag'),
                ts.factory.createIdentifier('ProtobufMessage'),
            ),
            undefined,
        ),
    ]);
}

/**
 * Make all array types within a type `readonly`, including nested ones (e.g. within unions,
 * intersections or type literals).
 *
 * @param type The type node.
 * @returns The updated type node.
 */
function makeArrayTypesReadonly(type) {
    function visit(node) {
        // Keep arrays that are already `readonly` as-is
        if (
            node.kind === ts.SyntaxKind.TypeOperator &&
            node.operator === ts.SyntaxKind.ReadonlyKeyword
        ) {
            return node;
        }
        const updated = ts.visitEachChild(node, visit, undefined);
        if (updated.kind === ts.SyntaxKind.ArrayType) {
            return ts.factory.createTypeOperatorNode(ts.SyntaxKind.ReadonlyKeyword, updated);
        }
        return updated;
    }
    return ts.visitNode(type, visit);
}

/**
 * Update message shape type alias:
 *
 * - Make all array properties `readonly`
 *
 * Note: Since protobufjs-cli 2, `decode` returns an intersection of the message class and its
 * `$Shape` type, so the arrays of the latter must also be `readonly`. Otherwise, the intersection
 * would make the arrays of decoded messages mutable.
 *
 * @param alias The type alias node.
 * @returns The updated type alias node.
 */
function updateMessageShape(alias) {
    return ts.factory.updateTypeAliasDeclaration(
        alias,
        alias.modifiers,
        alias.name,
        alias.typeParameters,
        makeArrayTypesReadonly(alias.type),
    );
}

/**
 * Update message class:
 *
 * - Make all array properties `readonly`
 * - Patch `encode` method interface reference
 *
 * @param class_ The class node.
 */
function updateMessageClass(class_) {
    for (const member of class_.members) {
        // Make all array properties `readonly`
        if (
            member.kind === ts.SyntaxKind.PropertyDeclaration &&
            member.type.kind === ts.SyntaxKind.ArrayType
        ) {
            member.type = ts.factory.createTypeOperatorNode(
                ts.SyntaxKind.ReadonlyKeyword,
                member.type,
            );
        }

        // Update `encode` method interface reference
        if (
            member.kind === ts.SyntaxKind.MethodDeclaration &&
            member.name.escapedText === 'encode'
        ) {
            for (const parameter of member.parameters) {
                if (parameter.name.escapedText !== 'message') {
                    continue;
                }
                parameter.type.typeName.right = ts.factory.createIdentifier(
                    getEncodableInterfaceName(parameter.type.typeName.right),
                );
            }
        }
    }
}

/**
 * Create tag import (for `ProtobufMessage`).
 *
 * Output:
 *
 *     import type * as tag from "./tag";
 */
function createTagImportNode() {
    return ts.factory.createImportDeclaration(
        undefined,
        ts.factory.createImportClause(
            true,
            ts.factory.createNamespaceImport(ts.factory.createIdentifier('tag')),
            undefined,
        ),
        ts.factory.createStringLiteral('./tag'),
    );
}

function updateMessageNamespaces(root, matchers) {
    return traverse(
        root,
        matchers ?? [
            (node) => node.kind === ts.SyntaxKind.ModuleDeclaration,
            (node) => node.kind === ts.SyntaxKind.ModuleBlock,
        ],
        (block) => {
            const statements = [];
            for (const child of block.statements) {
                // Type alias: Make all arrays of the message shape `readonly`.
                if (
                    child.kind === ts.SyntaxKind.TypeAliasDeclaration &&
                    child.name.escapedText === '$Shape'
                ) {
                    statements.push(updateMessageShape(child));
                    continue;
                }

                statements.push(child);
                switch (child.kind) {
                    case ts.SyntaxKind.InterfaceDeclaration: {
                        // Interface: Insert new-type and make all arrays `readonly`.
                        const newtype = updateMessageInterface(child);

                        // Note: Since protobufjs-cli 2, the message properties are declared in a
                        // `$Properties` interface within the message's namespace, which the
                        // `IFoo` interface extends. The new-type is only needed for the latter.
                        if (child.name.escapedText !== '$Properties') {
                            statements.push(newtype);
                        }
                        break;
                    }
                    case ts.SyntaxKind.ClassDeclaration: {
                        // Class: Update 'encode' method parameter interface to
                        // new-type.
                        updateMessageClass(child);
                        break;
                    }
                    case ts.SyntaxKind.ModuleDeclaration: {
                        updateMessageNamespaces(child, [
                            (node) => node.kind === ts.SyntaxKind.ModuleBlock,
                        ]);
                        break;
                    }
                    default:
                        break;
                }
            }
            block.statements = statements;

            // Continue traversing
            return undefined;
        },
    );
}

function main() {
    // Parse source from stdin
    const sourceFromStdin = fs.readFileSync(0, 'utf8');
    const source = createSource('index.d.ts', sourceFromStdin);

    // Insert tag import
    source.statements.unshift(createTagImportNode());

    // Insert types import
    source.statements.unshift(createTypesImportNode());

    // Insert 'Long' import
    // TODO(DESK-48): To be removed once we make use of BigInt
    source.statements.unshift(
        ts.factory.createImportDeclaration(
            undefined,
            ts.factory.createImportClause(true, ts.factory.createIdentifier('Long'), undefined),
            ts.factory.createStringLiteral('long'),
        ),
    );

    // Update message interfaces and classes declared within namespace blocks.
    updateMessageNamespaces(source);

    // Print modified source to stdout
    const printer = ts.createPrinter();
    process.stdout.write(printer.printFile(source));
}
if (require.main === module) {
    main();
}
