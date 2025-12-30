# Educative Caret Collapser

Educative Caret Collapser is a lightweight Chrome extension that helps you **collapse all caret/chevron sections on Educative “Grokking System Design” (and other course) pages** with a single click. It makes long sidebars more manageable and lets you focus on the sections you care about.

## Features

- **One-click collapsing**: Click the extension’s toolbar icon to automatically collapse all small caret/chevron-style toggles in the Educative course sidebar.
- **Auto-run on page load**: On supported Educative course pages, the extension will attempt to collapse carets once shortly after the page finishes loading.
- **Scope-limited**: Only runs on `https://www.educative.io/courses/*` pages.

## How It Works

- A **background service worker** (`background.js`) listens for toolbar icon clicks and sends a `collapse-carets` message to the active Educative tab.
- A **content script** (`content.js`) runs on Educative course pages and:
  - Finds likely caret/collapsible elements in the sidebar (small clickable elements with class names like `chevron`, `caret`, `toggle`, `collapse`, or `expand`).
  - Clicks each of them once to collapse/expand sections.
  - Listens for the `collapse-carets` message from the background script and runs the collapse logic on demand.

## Installation (Developer Mode)

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions`.
3. In the top-right corner, **enable Developer mode**.
4. Click **“Load unpacked”**.
5. Select the folder containing this project (the one with `manifest.json`).
6. The **Educative Caret Collapser** icon should now appear in your Chrome toolbar.

## Usage

- Navigate to any Educative course page under `https://www.educative.io/courses/...`.
- Wait a moment after the page loads; the extension will attempt to collapse carets automatically once.
- To trigger it manually at any time, **click the extension’s toolbar icon**.  
  This sends a `collapse-carets` message to the current tab, and the content script clicks all detected caret-like elements again.

## Permissions

This extension requests the following permissions:

- **`activeTab`**: To interact with the current Educative tab when you click the extension icon.
- **`scripting`**: Required by Manifest V3 for injecting and running scripts.
- **Host permissions**: `https://www.educative.io/courses/*` – the extension only runs on Educative course pages.

## Development

- **Manifest**: `manifest.json` (Manifest V3)
- **Background service worker**: `background.js`
- **Content script**: `content.js`
- **Icon**: `icon.png`

To modify behavior:

- Adjust the caret detection logic in `content.js` (e.g., tweak how elements are filtered by size or class names).
- Update `manifest.json` if you want to support additional host URLs.

After making changes, go back to `chrome://extensions`, find **Educative Caret Collapser**, and click **“Reload”**.

## License

This project is licensed under the terms specified in `LICENSE`.