import js from '@eslint/js';
import threema from '@threema/eslint-plugin-threema';
import typescriptPlugin from '@typescript-eslint/eslint-plugin';
import eslintParser from '@typescript-eslint/parser';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import jsdoc from 'eslint-plugin-jsdoc';
import svelte from 'eslint-plugin-svelte';
import {importX} from 'eslint-plugin-import-x';
import {configs} from 'typescript-eslint';
import turbo from 'eslint-plugin-turbo';

/** @import { type Linter } from 'eslint'; */

/**
 * Returns common ESlint config rules for the given root path of a specific package.
 *
 * @returns {Parameters<typeof import('eslint/config').defineConfig>}
 */
export function getConfig(
    /** @type {string} */ packageRootPath,
    /** @type {Linter.ParserOptions|undefined} */ parserOptionsOverrides = undefined,
) {
    return [
        js.configs.recommended,
        configs.strict,
        importX.flatConfigs.recommended,
        importX.flatConfigs.typescript,
        jsdoc.configs['flat/recommended'],
        svelte.configs['flat/recommended'],
        svelte.configs['flat/prettier'],
        prettier,

        {
            plugins: {
                jsdoc,
                /** @type {any} */ threema,
                turbo,
                /** @type {any} */ typescriptPlugin,
            },

            languageOptions: {
                parser: eslintParser,
                parserOptions: {
                    ecmaFeatures: {
                        impliedStrict: true,
                    },
                    projectService: {
                        defaultProject: 'tsconfig.json',
                    },
                    tsconfigRootDir: packageRootPath,
                    ...parserOptionsOverrides,
                },
                ecmaVersion: 'latest',
                sourceType: 'module',
                globals: {
                    es2024: true,
                },
            },

            settings: {
                'import-x/parsers': {
                    '@typescript-eslint/parser': ['.ts'],
                },
                'import-x/resolver': {
                    // Note: Uses the `tsconfig.json` of the linted package and always tries to
                    // resolve types (both are the defaults).
                    typescript: {},
                },

                'jsdoc': {},
            },
        },

        {
            rules: {
                // Possible Problems
                'no-constant-binary-expression': 'error',
                'no-constructor-return': 'error',
                'no-dupe-class-members': 'off', // @typescript-eslint/no-dupe-class-members
                'no-loss-of-precision': 'off', // @typescript-eslint/no-loss-of-precision
                'no-promise-executor-return': ['error', {allowVoid: true}],
                'no-self-compare': 'error',
                'no-template-curly-in-string': 'error',
                'no-unmodified-loop-condition': 'error',
                'no-unreachable-loop': 'error',
                'no-unused-private-class-members': 'error',
                'no-unused-vars': 'off', // @typescript-eslint/no-unused-vars
                'require-atomic-updates': 'error',

                // Suggestions
                'accessor-pairs': 'error',
                'arrow-body-style': ['error', 'as-needed'],
                'block-scoped-var': 'error',
                'camelcase': 'error',
                'capitalized-comments': [
                    'error',
                    'always',
                    {
                        ignorePattern: 'prettier-ignore|svelte-ignore',
                        ignoreConsecutiveComments: true,
                    },
                ],
                'consistent-return': 'error',
                'curly': ['error', 'all'],
                'default-case': 'error',
                'default-case-last': 'error',
                'default-param-last': 'off', // @typescript-eslint/default-param-last
                'dot-notation': 'error',
                'eqeqeq': ['error', 'always'],
                'func-names': 'error',
                'func-style': ['error', 'declaration', {allowArrowFunctions: false}],
                'grouped-accessor-pairs': ['error', 'getBeforeSet'],
                'guard-for-in': 'error',
                'id-denylist': ['error', 'err', 'e'],
                'logical-assignment-operators': ['error', 'always'],
                'max-depth': ['error', {max: 4}],
                'new-cap': 'error',
                'no-alert': 'error',
                'no-array-constructor': 'off', // @typescript-eslint/no-array-constructor
                'no-bitwise': 'error',
                'no-caller': 'error',
                'no-console': 'error',
                'no-duplicate-imports': 'error',
                'no-else-return': 'error',
                'no-empty-static-block': 'error',
                'no-eval': 'error',
                'no-extend-native': 'error',
                'no-extra-bind': 'error',
                'no-extra-label': 'error',
                'no-floating-decimal': 'error',
                'no-implicit-globals': 'error',
                'no-implied-eval': 'error',
                'no-invalid-this': 'off', // @typescript-eslint/no-invalid-this
                'no-iterator': 'error',
                'no-label-var': 'error',
                'no-labels': 'error',
                'no-lone-blocks': 'error',
                'no-lonely-if': 'error',
                'no-loop-func': 'error',
                // TODO: https://github.com/prettier/prettier/issues/187
                // 'no-mixed-operators': 'error',
                'no-multi-str': 'error',
                'no-nested-ternary': 'error',
                'no-new': 'error',
                'no-new-func': 'error',
                'no-new-object': 'error',
                'no-new-wrappers': 'error',
                'no-octal-escape': 'error',
                'no-proto': 'error',
                'no-restricted-syntax': [
                    'error',
                    {
                        selector: 'TSEnumDeclaration',
                        message:
                            'Use union types, const arrays/objects or generated safe-enums instead.',
                    },
                    {
                        selector: 'TSNumberKeyword',
                        message: 'Use i8/u8, i16/u16, i32/u32 or i53/u53 instead.',
                    },
                    {
                        selector: 'TSBigIntKeyword',
                        message: 'Use i64/u64 or ibig/ubig instead.',
                    },
                    {
                        selector: 'TSTupleType > :not(TSNamedTupleMember)',
                        message: 'Use named tuple members.',
                    },
                ],
                'no-return-assign': 'error',
                'no-script-url': 'error',
                'no-sequences': 'error',
                'no-shadow': 'off', // @typescript-eslint/no-shadow
                'no-throw-literal': 'error',
                'no-unneeded-ternary': 'error',
                'no-unused-expressions': 'off', // @typescript-eslint/no-unused-expressions
                'no-useless-call': 'error',
                'no-useless-computed-key': 'error',
                'no-useless-concat': 'error',
                'no-useless-constructor': 'off', // @typescript-eslint/no-useless-constructor
                'no-useless-rename': 'error',
                'no-useless-return': 'error',
                'no-var': 'error',
                'no-void': ['error', {allowAsStatement: true}],
                'object-shorthand': 'error',
                'operator-assignment': ['error', 'always'],
                'prefer-arrow-callback': 'error',
                'prefer-const': 'error',
                'prefer-destructuring': [
                    'error',
                    {
                        AssignmentExpression: {
                            object: false,
                        },
                    },
                ],
                'prefer-exponentiation-operator': 'error',
                'prefer-named-capture-group': 'error',
                'prefer-numeric-literals': 'error',
                'prefer-object-has-own': 'error',
                'prefer-object-spread': 'error',
                'prefer-promise-reject-errors': 'error',
                'prefer-regex-literals': ['error', {disallowRedundantWrapping: true}],
                'prefer-rest-params': 'error',
                'prefer-spread': 'error',
                'prefer-template': 'error',
                'preserve-caught-error': 'off',
                'radix': ['error', 'always'],
                'require-await': 'error',
                'require-unicode-regexp': 'error',
                'spaced-comment': 'error',
                'symbol-description': 'error',
                'yoda': 'error',

                // TypeScript features also applicable to JavaScript files
                '@typescript-eslint/array-type': [
                    'error',
                    {
                        default: 'array',
                    },
                ],
                '@typescript-eslint/ban-ts-comment': [
                    'error',
                    {
                        'ts-expect-error': 'allow-with-description',
                    },
                ],
                '@typescript-eslint/no-restricted-types': [
                    'error',
                    {
                        types: {
                            null: {
                                message: 'Use undefined instead',
                                fixWith: 'undefined',
                            },
                        },
                    },
                ],
                '@typescript-eslint/class-literal-property-style': 'error',
                '@typescript-eslint/consistent-generic-constructors': 'error',
                '@typescript-eslint/consistent-indexed-object-style': 'error',
                '@typescript-eslint/consistent-type-assertions': [
                    'error',
                    {
                        assertionStyle: 'as',
                        // Note: Needed due to heavy usage of new-types
                        objectLiteralTypeAssertions: 'allow',
                    },
                ],
                '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
                '@typescript-eslint/member-ordering': [
                    'error',
                    {
                        default: [
                            // Index signature
                            'readonly-signature',
                            'call-signature',
                            'signature',

                            // Static fields
                            'public-static-readonly-field',
                            'public-static-field',
                            'protected-static-readonly-field',
                            'protected-static-field',
                            'private-static-readonly-field',
                            'private-static-field',
                            '#private-static-readonly-field',
                            '#private-static-field',
                            'static-field',

                            // Fields
                            'public-decorated-readonly-field',
                            'public-decorated-field',
                            'protected-decorated-readonly-field',
                            'protected-decorated-field',
                            'private-decorated-readonly-field',
                            'private-decorated-field',
                            'public-instance-readonly-field',
                            'public-instance-field',
                            'protected-instance-readonly-field',
                            'protected-instance-field',
                            'private-instance-readonly-field',
                            'private-instance-field',
                            '#private-instance-readonly-field',
                            '#private-instance-field',
                            'public-abstract-readonly-field',
                            'public-abstract-field',
                            'protected-abstract-readonly-field',
                            'protected-abstract-field',
                            'public-readonly-field',
                            'public-field',
                            'protected-readonly-field',
                            'protected-field',
                            'private-readonly-field',
                            'private-field',
                            '#private-readonly-field',
                            '#private-field',
                            'instance-readonly-field',
                            'instance-field',
                            'abstract-readonly-field',
                            'abstract-field',
                            'decorated-readonly-field',
                            'decorated-field',
                            'readonly-field',
                            'field',

                            // Static initialization
                            'static-initialization',

                            // Constructors
                            'public-constructor',
                            'protected-constructor',
                            'private-constructor',
                            'constructor',

                            // Static methods
                            'public-static-method',
                            'protected-static-method',
                            'private-static-method',
                            '#private-static-method',
                            'static-method',

                            // Getters
                            'public-static-get',
                            'protected-static-get',
                            'private-static-get',
                            '#private-static-get',
                            'public-decorated-get',
                            'protected-decorated-get',
                            'private-decorated-get',
                            'public-instance-get',
                            'protected-instance-get',
                            'private-instance-get',
                            '#private-instance-get',
                            'public-abstract-get',
                            'protected-abstract-get',
                            'public-get',
                            'protected-get',
                            'private-get',
                            '#private-get',
                            'static-get',
                            'instance-get',
                            'abstract-get',
                            'decorated-get',
                            'get',

                            // Setters
                            'public-static-set',
                            'protected-static-set',
                            'private-static-set',
                            '#private-static-set',
                            'public-decorated-set',
                            'protected-decorated-set',
                            'private-decorated-set',
                            'public-instance-set',
                            'protected-instance-set',
                            'private-instance-set',
                            '#private-instance-set',
                            'public-abstract-set',
                            'protected-abstract-set',
                            'public-set',
                            'protected-set',
                            'private-set',
                            '#private-set',
                            'static-set',
                            'instance-set',
                            'abstract-set',
                            'decorated-set',
                            'set',

                            // Methods
                            'public-decorated-method',
                            'protected-decorated-method',
                            'private-decorated-method',
                            'public-instance-method',
                            'protected-instance-method',
                            'private-instance-method',
                            '#private-instance-method',
                            'public-abstract-method',
                            'protected-abstract-method',
                            'public-method',
                            'protected-method',
                            'private-method',
                            '#private-method',
                            'instance-method',
                            'abstract-method',
                            'decorated-method',
                            'method',
                        ],
                    },
                ],
                '@typescript-eslint/method-signature-style': 'error',
                '@typescript-eslint/no-confusing-non-null-assertion': 'error',
                '@typescript-eslint/no-require-imports': 'error',
                '@typescript-eslint/parameter-properties': [
                    'error',
                    {
                        allow: [
                            'private',
                            'protected',
                            'public',
                            'private readonly',
                            'protected readonly',
                            'public readonly',
                        ],
                        prefer: 'parameter-property',
                    },
                ],
                '@typescript-eslint/prefer-enum-initializers': 'error',
                '@typescript-eslint/prefer-for-of': 'error',
                '@typescript-eslint/prefer-function-type': 'error',

                // TypeScript eslint extensions
                '@typescript-eslint/default-param-last': 'error',
                '@typescript-eslint/no-dupe-class-members': 'error',
                '@typescript-eslint/no-invalid-this': 'error',
                '@typescript-eslint/no-shadow': 'error',
                '@typescript-eslint/no-unused-expressions': 'error',
                '@typescript-eslint/no-unused-vars': [
                    'error',
                    {
                        args: 'none',
                    },
                ],

                // Imports
                '@typescript-eslint/consistent-type-imports': [
                    'error',
                    {
                        prefer: 'type-imports',
                        fixStyle: 'inline-type-imports',
                    },
                ],
                '@typescript-eslint/no-import-type-side-effects': 'error',

                // TODO: Should replace the two TS rules but import has no
                // @typescript-eslint/no-import-type-side-effects equivalent atm.
                // 'import-x/consistent-type-specifier-style': ['error', 'prefer-inline'],
                // TODO: Wait for https://github.com/import-js/eslint-plugin-import/issues/2729
                // 'import-x/extensions': ['error', 'always'],
                'import-x/newline-after-import': 'error',
                'import-x/no-absolute-path': 'error',
                'import-x/no-default-export': 'error',
                // We remove this rule for now and use the standard ES-Lint rule: https://eslint.org/docs/latest/rules/no-duplicate-imports
                // The reason is that svelte imports all modules from one file, which this rules disallows.
                // See https://github.com/import-js/eslint-plugin-import/issues/1479 for the corresponding issue.
                // 'import-x/no-duplicates': ['error', {'prefer-inline': true}],
                // Note: Must be disabled explicitly, since `importX.flatConfigs.recommended` enables it.
                'import-x/no-duplicates': 'off',
                'import-x/no-empty-named-blocks': 'error',
                'import-x/no-mutable-exports': 'error',
                'import-x/no-named-as-default-member': 'error',
                'import-x/no-named-as-default': 'error',
                'import-x/no-named-default': 'error',
                'import-x/no-self-import': 'error',
                'import-x/no-unassigned-import': 'error',
                // Note: This can be occasionally useful to detect unused exports but use it with caution
                // 'import-x/no-unused-modules': ['error', {unusedExports: true}],
                'import-x/no-useless-path-segments': 'error',
                'import-x/order': [
                    'error',
                    {
                        'newlines-between': 'always',
                        'alphabetize': {
                            order: 'asc',
                            orderImportKind: 'asc',
                            caseInsensitive: false,
                        },
                        'groups': [
                            'builtin',
                            'external',
                            'internal',
                            'parent',
                            'sibling',
                            'index',
                            'object',
                        ],
                    },
                ],

                // TODO(DESK-680): Enable jsdoc rules
                // JSDoc rules
                'jsdoc/check-access': 'off',
                'jsdoc/check-alignment': 'off',
                'jsdoc/check-examples': 'off',
                'jsdoc/check-indentation': 'off',
                'jsdoc/check-line-alignment': ['error', 'never', {wrapIndent: '  '}],
                'jsdoc/check-param-names': [
                    // TODO(DESK-680): Reactivate once we can turn off strict ordering of parameters, so we
                    // can omit some parameters.
                    'off',
                    {
                        checkDestructured: false,
                    },
                ],
                'jsdoc/check-property-names': 'error',
                'jsdoc/check-syntax': 'off',
                'jsdoc/check-tag-names': [
                    'error',
                    {
                        definedTags: ['generate'],
                    },
                ],
                'jsdoc/check-types': 'off',
                'jsdoc/check-values': 'off',
                'jsdoc/empty-tags': 'error',
                'jsdoc/implements-on-classes': 'off',
                'jsdoc/match-description': 'off',
                'jsdoc/multiline-blocks': 'error',
                'jsdoc/no-bad-blocks': 'error',
                'jsdoc/no-defaults': 'off',
                'jsdoc/no-missing-syntax': 'off',
                'jsdoc/no-multi-asterisks': 'off',
                'jsdoc/no-restricted-syntax': 'off',
                'jsdoc/no-types': 'error',
                'jsdoc/no-undefined-types': 'off',
                'jsdoc/require-asterisk-prefix': 'error',
                'jsdoc/require-description': 'error',
                'jsdoc/require-example': 'off',
                'jsdoc/require-file-overview': 'off',
                'jsdoc/require-hyphen-before-param-description': 'off',
                'jsdoc/require-jsdoc': [
                    'error',
                    {
                        publicOnly: true,
                        require: {
                            ArrowFunctionExpression: true,
                            ClassDeclaration: true,
                            ClassExpression: true,
                            FunctionDeclaration: true,
                            FunctionExpression: true,
                            MethodDefinition: true,
                        },
                        contexts: [
                            'TSEnumDeclaration',
                            'TSInterfaceDeclaration',
                            'TSTypeAliasDeclaration',
                        ],
                        checkConstructors: false,
                    },
                ],
                'jsdoc/require-param': 'off',
                'jsdoc/require-param-description': 'error',
                'jsdoc/require-param-name': 'error',
                'jsdoc/require-param-type': 'off',
                'jsdoc/require-property': 'off',
                'jsdoc/require-property-description': 'off',
                'jsdoc/require-property-name': 'off',
                'jsdoc/require-property-type': 'off',
                'jsdoc/require-returns': 'off',
                'jsdoc/require-returns-check': 'error',
                'jsdoc/require-returns-description': 'error',
                'jsdoc/require-returns-type': 'off',
                'jsdoc/require-next-type': 'off',
                'jsdoc/require-throws': 'error',
                'jsdoc/require-throws-type': 'off',
                'jsdoc/require-yields': 'off',
                'jsdoc/require-yields-check': 'error',
                'jsdoc/require-yields-type': 'off',
                'jsdoc/tag-lines': ['error', 'never', {startLines: 1}],
                'jsdoc/valid-types': 'off',
            },
        },

        // Rules for config files.
        {
            files: ['*.config.*'],
            languageOptions: {
                globals: {
                    ...globals.node,
                },
            },
            rules: {
                'no-console': 'off',
                'prefer-named-capture-group': 'off',
                '@typescript-eslint/explicit-module-boundary-types': 'off',
                '@typescript-eslint/no-var-requires': 'off',
                '@typescript-eslint/no-require-imports': 'off',
                'import-x/no-default-export': 'off',
            },
        },

        // Rules for all files.
        {
            rules: {
                'import-x/no-extraneous-dependencies': [
                    'error',
                    {
                        // Config files are allowed to use `devDependencies`.
                        devDependencies: ['*.config.*'],
                        peerDependencies: false,
                        bundledDependencies: false,
                        packageDir: packageRootPath,
                    },
                ],
            },
        },

        // General JavaScript rules.
        {
            files: ['**/*.{mjs,cjs,js}'],
            rules: {
                'camelcase': 'error',
                'jsdoc/no-types': 'off',
                'jsdoc/reject-any-type': 'off',
            },
        },

        // General TypeScript rules.
        {
            files: ['**/*.ts'],
            rules: {
                ...getTypeScriptConfigMixin('ts', {
                    rules: {
                        // TODO (jsdoc): Remove these rules
                        'jsdoc/require-jsdoc': 'off',
                        'jsdoc/require-throws': 'off',
                        // See https://typescript-eslint.io/rules/no-unnecessary-type-parameters/ We currently
                        // make heavy use of such parameters and do not deem them to make code harder to read.
                        '@typescript-eslint/no-unnecessary-type-parameters': 'off',
                        '@typescript-eslint/array-type': [
                            'error',
                            {
                                readonly: 'array',
                            },
                        ],
                    },
                }),
            },
            extends: [configs.strictTypeChecked],
        },
    ];
}

/**
 * TypeScript config mixin that require parsing.
 *
 * Some special rules apply for 'svelte' vs. 'ts' files.
 * @returns {Linter.Config<Linter.RulesRecord>["rules"]}
 */
export function getTypeScriptConfigMixin(
    /** @type {"svelte" | "ts"} */ extension,
    /** @type {Linter.Config<Linter.RulesRecord>} */ override,
) {
    const namingConvention = /** @type {[Linter.RuleSeverity, ...any[]]} */ ([
        'error',

        // Camelcase-ish equivalents.
        {
            selector: 'default',
            format: ['strictCamelCase'],
        },
        {
            selector: 'import',
            format: ['camelCase', 'PascalCase'],
        },
        {
            selector: 'variable',
            format: ['strictCamelCase', 'UPPER_CASE'],
            trailingUnderscore: 'allow',
        },
        {
            selector: 'parameter',
            format: ['strictCamelCase'],
            trailingUnderscore: 'allow',
        },
        {
            selector: 'memberLike',
            format: ['strictCamelCase'],
        },
        {
            selector: 'property',
            format: ['strictCamelCase'],
        },
        {
            selector: 'typeLike',
            format: ['PascalCase'],
        },

        // Require an underscore prefix for private and protected members and properties.
        {
            selector: 'memberLike',
            modifiers: ['#private'],
            format: ['strictCamelCase'],
            leadingUnderscore: 'require',
        },
        {
            selector: 'memberLike',
            modifiers: ['private'],
            format: ['strictCamelCase'],
            leadingUnderscore: 'require',
        },
        {
            selector: 'memberLike',
            modifiers: ['protected'],
            format: ['strictCamelCase'],
            leadingUnderscore: 'require',
        },
        {
            selector: 'property',
            modifiers: ['#private'],
            format: ['strictCamelCase'],
            leadingUnderscore: 'require',
        },
        {
            selector: 'property',
            modifiers: ['private'],
            format: ['strictCamelCase'],
            leadingUnderscore: 'require',
        },
        {
            selector: 'property',
            format: ['strictCamelCase'],
            modifiers: ['protected'],
            leadingUnderscore: 'require',
        },

        // Require static properties to be constants.
        {
            selector: 'property',
            modifiers: ['static'],
            format: ['UPPER_CASE'],
        },
        {
            selector: 'classProperty',
            modifiers: ['static', 'readonly'],
            format: ['UPPER_CASE'],
        },
        {
            selector: 'classProperty',
            modifiers: ['private', 'static', 'readonly'],
            format: ['UPPER_CASE'],
            leadingUnderscore: 'require',
        },

        // Allow object literal properties to be constants.
        {
            selector: 'objectLiteralProperty',
            format: ['strictCamelCase', 'UPPER_CASE'],
            filter: {
                regex: '[- ]',
                match: false,
            },
        },

        // Allow object literal properties to include a dash (for HTTP headers and CLI arguments).
        {
            selector: 'objectLiteralProperty',
            format: null,
            custom: {
                regex: '[- ]',
                match: true,
            },
        },

        // Allow object literal methods to be of type: `on:*` for supporting Svelte-style event
        // listeners.
        {
            selector: 'typeMethod',
            format: ['strictCamelCase'],
            filter: {
                regex: '^on:',
                match: false,
            },
        },
        {
            selector: 'typeMethod',
            format: null,
            custom: {
                regex: '^on:',
                match: true,
            },
        },

        // Allow `readonly` type properties to be pascal case (for `WeakOpaque`) and upper case (for
        // constant properties).
        {
            selector: 'typeProperty',
            modifiers: ['readonly'],
            format: ['strictCamelCase', 'PascalCase', 'UPPER_CASE'],
        },

        // Treat enums as constants (upper-case).
        {
            selector: 'enumMember',
            format: ['UPPER_CASE'],
        },
    ]);

    return {
        // Overrides.
        'camelcase': 'off', // @typescript-eslint/naming-convention
        'dot-notation': 'off', // @typescript-eslint/dot-notation
        'no-implied-eval': 'off', // @typescript-eslint/no-implied-eval
        'no-return-await': 'off', // @typescript-eslint/return-await
        'no-throw-literal': 'off', // @typescript-eslint/no-throw-literal
        'require-await': 'off', // @typescript-eslint/require-await

        // TypeScript rules.
        '@typescript-eslint/adjacent-overload-signatures': 'error',
        '@typescript-eslint/consistent-indexed-object-style': 'error',
        '@typescript-eslint/consistent-type-exports': [
            'error',
            {
                fixMixedExportsWithInlineTypeSpecifier: true,
            },
        ],
        '@typescript-eslint/dot-notation': 'error',
        '@typescript-eslint/explicit-function-return-type': [
            'error',
            {
                allowExpressions: true,
                allowHigherOrderFunctions: true,
                allowDirectConstAssertionInArrowFunctions: true,
            },
        ],
        '@typescript-eslint/explicit-member-accessibility': 'error',
        '@typescript-eslint/naming-convention': namingConvention,
        '@typescript-eslint/no-confusing-void-expression': 'off',
        '@typescript-eslint/no-floating-promises': ['error', {ignoreVoid: false}],
        '@typescript-eslint/no-unnecessary-qualifier': 'error',
        // Our domain enums are deliberately value-compatible with the protobuf enums they are
        // assigned to (and vice versa), which this rule would flag at every boundary.
        '@typescript-eslint/no-unsafe-enum-assignment': 'off',
        // TODO: Is probably nice, but doesn't match with our codebase currently.
        '@typescript-eslint/no-unsafe-class-instance-assignment': 'off',
        '@typescript-eslint/no-unsafe-member-access': 'off', // Handled by svelte-check
        '@typescript-eslint/no-useless-empty-export': 'error',
        '@typescript-eslint/non-nullable-type-assertion-style': 'error',
        '@typescript-eslint/prefer-nullish-coalescing': 'error',
        '@typescript-eslint/prefer-optional-chain': 'error',
        '@typescript-eslint/prefer-readonly': 'error',
        '@typescript-eslint/prefer-string-starts-ends-with': 'error',
        '@typescript-eslint/promise-function-async': 'error',
        '@typescript-eslint/require-array-sort-compare': 'error',
        // We make heavy use of template expressions in error cases where the type is `unknown` or
        // `never`.
        '@typescript-eslint/restrict-template-expressions': 'off',
        '@typescript-eslint/return-await': ['error', 'always'],
        '@typescript-eslint/strict-boolean-expressions': [
            'error',
            {
                allowNullableObject: false,
                allowString: false,
                allowNumber: false,
            },
        ],
        '@typescript-eslint/unbound-method': [
            'error',
            {
                ignoreStatic: true,
            },
        ],
        '@typescript-eslint/switch-exhaustiveness-check': [
            'error',
            {
                allowDefaultCaseForExhaustiveSwitch: true,
                considerDefaultExhaustiveForUnions: true,
            },
        ],
        '@typescript-eslint/no-misused-spread': [
            'error',
            {
                allow: [
                    {
                        from: 'package',
                        name: 'ProtobufInstanceOf',
                        package: '@threema/protocol',
                    },
                    {
                        from: 'lib',
                        name: 'DOMRect',
                    },
                ],
            },
        ],

        // Svelte rules.
        // Note: Compiler warnings can be suppressed globally with the `onwarn` handler in
        // `svelte.config.js`, and per occurrence with `svelte-ignore` comments.
        'svelte/valid-compile': [
            'error',
            {
                ignoreWarnings: false,
            },
        ],

        // Our custom extensions.
        'threema/ban-stateful-regex-flags': 'error',
        'threema/ban-typed-array-length': 'error',
        'threema/ban-typed-array-equality-comparison': 'error',
        // Keys of such calls would be silently missing from the extracted translation files.
        'threema/ban-unextractable-translation-call': 'error',
        'threema/no-todo-comments-without-issue': 'error',
        'threema/ban-direct-electron-access': 'error',
        // Casting to SanitizedHtml bypasses sanitization checks; use sanitizeAndParseTextToHtml() instead.
        'threema/ban-sanitized-html-cast': 'error',
        // This rule makes sure that the custom variant is not forgotten when conditioning on work-builds.
        'threema/compare-work-and-custom': 'error',

        // Custom syntax rules.
        'no-restricted-syntax': [
            'error',
            {
                selector: "BinaryExpression[operator='in']",
                message:
                    "Avoid the 'in' operator. Use 'Object.hasOwn(...)' or our 'hasProperty(...)' helper.",
            },
        ],

        // Add overrides.
        ...(override?.rules ?? {}),
    };
}
