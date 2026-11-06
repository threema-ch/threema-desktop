// This file makes all DOM types globally available in the programs including it, even though some
// of them (e.g. `common`) should not have access to DOM APIs.
//
// Previously, `web-streams-polyfill` did this implicitly via `/// <reference lib="dom" />` in its
// type declarations, which leaked into almost all programs. Some code (mostly in `src/common/`)
// started depending on it unnoticed. This file makes that leak explicit until all of that code has
// been fixed, after which it should be removed.
//
// TODO(desktop-client#83): Remove this file entirely and fix the leakage of DOM types.

/* eslint-disable spaced-comment */
/// <reference lib="dom" />
