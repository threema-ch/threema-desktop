# Generating Screenshots

Requirements:

- Access to the internal "screenshot"-repository
- A fresh identity in the correct build variant with an empty contact- and chat-list

Convert the screenshot data files:

    node tools/convert-screenshot-data.mjs ../path/to/screenshot/repository/

Run the playwright secreenshot test:

    pnpm generate:desktop:screenshots:consumer-sandbox

Note: For this script you need a sandbox identity, see
[Playwright: End-to-End Tests](./testing-playwright.md) in section "Test Data" for the fundamentals.

### Adding a new language

If we add a new language, the screenshots should work out of the box but for one thing: The search
expressions in `playwright/common/utils/screenshot-utils` need to be extended correspondingly for
the search screenshot to work.

## The manual way

Choose the desired language in the app settings. Then press the "Import screenshot data" button in
the debug panel (under "Storage").

Set the title using `document.title = 'Threema'` or `document.title = 'Threema Work'`.

Create screenshots of the resulting window (manually for now). It is recommended to include the
following screens:

- 1: Welcome screen
- 2: Chat with Hanna without sidebar
- 3: Chat with Foodies without sidebar
- 4: Chat with Foodies without sidebar with emoji picker
- 5: Chat with Foodies with sidebar
- 6: Chat with Foodies without sidebar, with contact list on the left
- 7: Settings: Profile
- 8: Settings: Appearance
- 9: Global search: Search for "to" (EN) or "er" (DE) while Foodies is open

Create screenshots with the following configurations:

- Light and dark mode
- EN and DE (Note: you need to re-import screenshot data after a language change)
