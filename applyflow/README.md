# ApplyFlow extension

This folder is the unpacked Chrome/Edge extension. For the full overview, setup guide, supported fields, and privacy notes, see the [repository README](../README.md).

## Load the extension

1. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
2. Enable **Developer mode** and select **Load unpacked**.
3. Choose this `applyflow/` folder.

No build step is required.

## Run tests

```bash
node --test tests/test.js
```

The end-to-end test additionally requires Python and Playwright:

```bash
python3 tests/e2e.py
```

Open `tests/demo.html` to use the sample form.
