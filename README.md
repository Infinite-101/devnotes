# devnotes# 

A zero-setup scratchpad for web developers. One HTML file, no build step, no dependencies, no accounts. Your notes stay in your browser's localStorage.

## Why

Most note apps are heavy — accounts, sync, Electron shells — for what is often a five-line problem: "I need somewhere to paste this command and find it again." devnotes is a single HTML file that runs anywhere.

## Usage

1. Download or clone this repo.
2. Open `index.html` in any modern browser.
3. Type a note and press Enter. It saves automatically.

## Features

- Add, search, and delete notes
- Everything stored locally in `localStorage`
- Works offline
- No dependencies, no tracking, no network requests

## When not to use this

- You need notes synced across devices
- You need rich text or images
- You need encryption at rest

## Browser support

Current versions of Chrome, Firefox, Safari, and Edge.

## Development

Open `index.html` directly, or run a local server:

    python3 -m http.server 8000

Then visit http://localhost:8000.

## Tests

Open `tests.html` in a browser. The test suite runs automatically and prints pass/fail results.

## License

MIT — see LICENSE.
