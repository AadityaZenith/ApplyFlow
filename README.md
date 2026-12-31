<div align="center">

# ApplyFlow

### Spend less time on forms. More time on your next opportunity.

Import your resume once, review your profile, and fill supported job application fields from a lightweight browser extension.

<br />

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-34A853)
![Local-first](https://img.shields.io/badge/Privacy-local--first-7C3AED)
![No build step](https://img.shields.io/badge/Setup-no%20build%20step-0F766E)

</div>

---

## What it does

ApplyFlow is a local-first Chrome extension for reducing repetitive job application work. It parses resume content into an editable profile, then matches that profile to fields on the current page so you can review and fill them in one click.

### Highlights

- **Import a resume** from PDF, DOCX, or TXT, or paste its text.
- **Review and edit** parsed contact details, skills, experience, education, projects, and more in Profile Studio.
- **Scan the current page** and choose which supported fields to fill.
- **Keep control:** ApplyFlow fills fields; **you review and submit** the application.
- **No build step:** load the extension directly from the `applyflow/` folder.

## Preview

<div align="center">

![ApplyFlow Profile Studio](assets/applyflow-profile-studio.png)

</div>

## Get started

### Install locally

1. Download this repository and unzip it if needed.
2. Open `chrome://extensions` in Chrome, or `edge://extensions` in Edge.
3. Turn on **Developer mode**.
4. Select **Load unpacked** and choose this repository's `applyflow/` folder.

### Set up and fill

1. Open ApplyFlow and choose **Profile Studio**.
2. Import a PDF, DOCX, or TXT resume, or paste resume text.
3. Review the parsed information and save your profile.
4. Open a job application page and open the ApplyFlow extension.
5. Scan the page, review the detected fields, and choose **One-Click Fill All Details**.
6. Check the application yourself and submit it when ready.

## Supported fields

ApplyFlow currently supports text, email, phone, URL, and textarea fields, plus native dropdowns. Google Forms text questions are supported but have not been tested live.

It does not currently support OCR, radio buttons, checkboxes, date inputs, custom dropdowns, or iframes. Results can vary by site and form implementation.

## Privacy

- Profile data is stored locally in the browser using `chrome.storage.local` and is **not encrypted**.
- ApplyFlow makes no network requests, and the imported resume file is not retained.
- Once information is filled into a page, that site can read the field values—even before you submit the form.
- Only import information you are comfortable storing in this browser profile. You can remove saved data using the extension's profile controls.

## Development

The extension is plain JavaScript and uses Manifest V3. There is no build step or package installation required.

Run the unit tests from the extension directory:

```bash
cd applyflow
node --test tests/test.js
```

The optional end-to-end test requires Python and Playwright:

```bash
cd applyflow
python3 tests/e2e.py
```

`tests/demo.html` is a sample form for trying the extension.

## Project layout

```text
applyflow/
├── manifest.json      # Extension metadata and permissions
├── popup.html         # Quick actions for the current page
├── options.html       # Profile Studio
├── core.js            # Shared profile and field-matching logic
├── page.js            # Page-side form integration
├── tests/             # Unit tests, end-to-end test, and demo form
└── lib/               # Local document parsing libraries
```

## Roadmap

OCR, additional form controls, custom dropdowns, iframe support, site-specific adapters, and encrypted profile storage are not currently available.

---

<div align="center">
Built to make the application process a little less repetitive.
</div>
