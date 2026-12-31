# ApplyFlow 0.1
Install: unzip, open chrome://extensions or edge://extensions, enable Developer mode, Load unpacked, pick the folder. No build step.
Use: popup > Edit profile > upload > review > Save. On a form: Scan form > review > Fill selected. You submit.
Tests: `node --test tests/test.js`; `python3 tests/e2e.py` (needs Playwright). demo.html is a sample form.
Privacy: stored unencrypted in chrome.storage.local; no network calls; resume file not kept. Once filled, a site can read values before you submit.
Works on: text, email, phone, URL, textarea and native dropdown fields, including Google Forms text questions (untested live).
Not yet: OCR, radios, checkboxes, dates, custom dropdowns, iframes, side panel, multiple profiles, saved mappings, answer bank, import/export, encryption, site adapters.
