import {ESLintUtils} from '@typescript-eslint/utils';
import type {AST} from 'svelte-eslint-parser';
import type {ESLintPluginThreemaDocs} from './utils.js';

const createRule = ESLintUtils.RuleCreator<ESLintPluginThreemaDocs>(
    () => 'no-todo-comments-without-issue',
);

/**
 * Issue reference, either a GitLab issue of this project (e.g. `desktop-client#123`), or an issue
 * with a label of up to four uppercase letters (legacy ticket format, e.g. `DESK-123`).
 */
const ISSUE_REFERENCE = '(?:desktop-client#[1-9][0-9]*|[A-Z]{1,4}-[1-9][0-9]*)';

/**
 * Matches each comment line that starts with `TODO`, ignoring leading whitespace, slashes, and
 * asterisks. Group 1 is the prefix and group 2 the `TODO` text (without trailing whitespace).
 */
const TODO_LINE_REGEXP = /^([\s/*]*)(TODO\b.*?)\s*$/gmu;

/**
 * A valid `TODO` text: An issue reference, followed either by the end of the line, or by a colon, a
 * space, and a description.
 */
const VALID_TODO_REGEXP = new RegExp(`^TODO\\(${ISSUE_REFERENCE}\\)(?:: \\S.*)?$`, 'u');

/**
 * A `TODO` text with a valid issue reference and a description, but without the correct separator
 * (e.g. `TODO(DESK-123) Description`), which can be fixed automatically.
 */
const FIXABLE_TODO_REGEXP = new RegExp(
    `^TODO\\((${ISSUE_REFERENCE})\\)\\s*:?\\s*([^\\s:].*)$`,
    'u',
);

export default createRule({
    name: 'no-todo-comments-without-issue',
    meta: {
        type: 'suggestion',
        docs: {
            description:
                'Require TODO comments to reference an issue, in the format `TODO(<issue>): <description>` or `TODO(<issue>)`.',
            recommended: 'recommended',
        },
        schema: [],
        messages: {
            invalidTodoComment:
                'TODO comments must reference an issue, e.g. `TODO(desktop-client#123): Description`, `TODO(DESK-123): Description`, or `TODO(desktop-client#123)` (if nothing else follows on the same line).',
        },
        fixable: 'code',
    },
    defaultOptions: [],
    create(context) {
        const sourceCode = context.sourceCode;

        /**
         * Check all lines of a comment.
         *
         * @param value Text of the comment, without the comment delimiters.
         * @param valueOffset Offset of {@link value} in the source.
         */
        function checkCommentValue(value: string, valueOffset: number): void {
            for (const match of value.matchAll(TODO_LINE_REGEXP)) {
                const [, prefix, todo] = match;
                if (prefix === undefined || todo === undefined || VALID_TODO_REGEXP.test(todo)) {
                    continue;
                }
                const start = valueOffset + match.index + prefix.length;
                const end = start + todo.length;
                const fixable = FIXABLE_TODO_REGEXP.exec(todo);
                context.report({
                    loc: {
                        start: sourceCode.getLocFromIndex(start),
                        end: sourceCode.getLocFromIndex(end),
                    },
                    messageId: 'invalidTodoComment',
                    fix:
                        fixable === null
                            ? undefined
                            : (fixer) =>
                                  fixer.replaceTextRange(
                                      [start, end],
                                      `TODO(${fixable[1]}): ${fixable[2]}`,
                                  ),
                });
            }
        }

        return {
            Program() {
                for (const comment of sourceCode.getAllComments()) {
                    // Skip `//` or `/*`.
                    checkCommentValue(comment.value, comment.range[0] + 2);
                }
            },

            // Comments in the markup of Svelte components (`<!-- ... -->`), which are not part of
            // `getAllComments()`.
            SvelteHTMLComment(node: AST.SvelteHTMLComment) {
                // Skip `<!--`.
                checkCommentValue(node.value, node.range[0] + 4);
            },
        };
    },
});
