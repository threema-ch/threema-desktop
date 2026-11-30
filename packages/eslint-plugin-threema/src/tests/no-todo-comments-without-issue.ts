import test from 'node:test';
import {RuleTester} from '@typescript-eslint/rule-tester';
import * as svelteParser from 'svelte-eslint-parser';
import rule from '../no-todo-comments-without-issue.js';

RuleTester.afterAll = test.after;
RuleTester.describe = test.describe;
RuleTester.it = test.it;

const ruleTester = new RuleTester();

const error = {messageId: 'invalidTodoComment'} as const;

ruleTester.run('no-todo-comments-without-issue', rule, {
    valid: [
        // New (GitLab) issue references.
        '// TODO(desktop-client#123): Fix this.',
        '// TODO(desktop-client#123)',
        // Legacy issue references, and references to issues of other teams.
        '// TODO(DESK-123): Fix this.',
        '// TODO(DESK-123)',
        '// TODO(SE-1): Fix this.',
        '// TODO(ABCD-1)',
        '/// TODO(DESK-123): Fix this.',
        // Without a description, followed by an explanation on other lines.
        ['// TODO(desktop-client#83)', '//', '// Note: Some explanation.'].join('\n'),
        // Block comments.
        '/* TODO(DESK-123): Fix this. */',
        '/* TODO(desktop-client#123) */',
        ['/**', ' * Some documentation.', ' *', ' * TODO(DESK-123): Fix this.', ' */'].join('\n'),
        ['/**', ' * TODO(desktop-client#123)', ' *', ' * Some explanation.', ' */'].join('\n'),
        // Not at the beginning of a line.
        '// Note: This is not a TODO.',
        ['/**', ' * Some documentation mentioning a TODO.', ' */'].join('\n'),
        // Not a TODO.
        '// TODOS are a thing.',
    ],
    invalid: [
        // Without an issue reference.
        {code: '// TODO', errors: [error]},
        {code: '// TODO: Fix this.', errors: [error]},
        {code: '// TODO Fix this.', errors: [error]},
        {code: '// TODO (DESK-123): Fix this.', errors: [error]},
        // Invalid issue references.
        {code: '// TODO(101): Fix this.', errors: [error]},
        {code: '// TODO(#101): Fix this.', errors: [error]},
        {code: '// TODO(desktop-client#0): Fix this.', errors: [error]},
        {code: '// TODO(other-project#123): Fix this.', errors: [error]},
        {code: '// TODO(ABCDE-123): Fix this.', errors: [error]},
        {code: '// TODO(desk-123): Fix this.', errors: [error]},
        {code: '// TODO(DESK): Fix this.', errors: [error]},
        {code: '// TODO(DESK-123, DESK-124): Fix this.', errors: [error]},
        {code: '// TODO(https://example.com/issues/1): Fix this.', errors: [error]},
        // Valid issue reference, but an empty description.
        {code: '// TODO(DESK-123):', errors: [error]},
        {code: '// TODO(DESK-123): ', errors: [error]},
        // Valid issue reference, but an invalid separator (fixable).
        {
            code: '// TODO(DESK-123) Fix this.',
            output: '// TODO(DESK-123): Fix this.',
            errors: [error],
        },
        {
            code: '// TODO(desktop-client#123):Fix this.',
            output: '// TODO(desktop-client#123): Fix this.',
            errors: [error],
        },
        {
            code: '// TODO(DESK-123) : Fix this.',
            output: '// TODO(DESK-123): Fix this.',
            errors: [error],
        },
        {
            code: '// TODO(DESK-123):  Fix this.',
            output: '// TODO(DESK-123): Fix this.',
            errors: [error],
        },
        {
            code: ['/**', ' * Some documentation.', ' * TODO(DESK-123) Fix this.', ' */'].join(
                '\n',
            ),
            output: ['/**', ' * Some documentation.', ' * TODO(DESK-123): Fix this.', ' */'].join(
                '\n',
            ),
            errors: [{...error, line: 3, column: 4, endLine: 3, endColumn: 28}],
        },
        // Block comments.
        {code: '/* TODO: Fix this. */', errors: [error]},
        {
            code: ['/**', ' * TODO: Fix this.', ' * TODO(101)', ' */'].join('\n'),
            errors: [error, error],
        },
    ],
});

const svelteRuleTester = new RuleTester({languageOptions: {parser: svelteParser}});

/**
 * Wrap the given {@link code} into a Svelte test case.
 */
function svelte(code: string): {readonly code: string; readonly filename: string} {
    return {code, filename: 'file.svelte'};
}

svelteRuleTester.run('no-todo-comments-without-issue (Svelte)', rule, {
    valid: [
        // Markup comments.
        svelte('<!-- TODO(desktop-client#123): Fix this. -->'),
        svelte('<!-- TODO(DESK-123) -->'),
        svelte('<!--TODO(DESK-123)-->'),
        svelte(
            ['<!--', '  TODO(desktop-client#83)', '', '  Note: Some explanation.', '-->'].join(
                '\n',
            ),
        ),
        svelte('<!-- Note: This is not a TODO. -->'),
        // Script comments.
        svelte(['<script>', '  // TODO(DESK-123): Fix this.', '</script>'].join('\n')),
    ],
    invalid: [
        // Markup comments.
        {...svelte('<!-- TODO: Fix this. -->'), errors: [error]},
        {...svelte('<!-- TODO(101) -->'), errors: [error]},
        {
            ...svelte(['<div>', '  <!--TODO(DESK-123) Fix this.-->', '</div>'].join('\n')),
            output: ['<div>', '  <!--TODO(DESK-123): Fix this.-->', '</div>'].join('\n'),
            errors: [{...error, line: 2, column: 7, endLine: 2, endColumn: 31}],
        },
        {
            ...svelte(['<!--', '  Some explanation.', '  TODO: Fix this.', '-->'].join('\n')),
            errors: [{...error, line: 3}],
        },
        // Script comments.
        {
            ...svelte(['<script>', '  // TODO: Fix this.', '</script>'].join('\n')),
            errors: [{...error, line: 2}],
        },
    ],
});
