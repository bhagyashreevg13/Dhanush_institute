# Dhanush Institute of Computers website draft

This is a small static website: three HTML pages, one shared stylesheet, one JavaScript file and separate English/Kannada JSON content files. A static site fits this project because the pages are informational, do not need a database, and can be hosted as plain files. It is easier to edit and maintain than a framework app for this first version.

## View the site on your computer

Opening an HTML file directly may prevent the browser from loading the JSON translation files. Start a local web server from this `outputs` folder instead.

1. Open PowerShell in this folder.
2. Run `node preview-server.js`.
3. In your browser, open `http://localhost:8000`.
4. Press Ctrl+C in PowerShell to stop the local server.

The server command only serves local files. It does not publish the website.

## Edit the content

- `content.en.json` contains English page copy.
- `content.kn.json` contains Kannada page copy. Save both files as UTF-8.
- Course names and public contact details were transcribed from the supplied flyer. Duration, eligibility and fees were not provided, so the site asks visitors to contact the institute for those details.
- The flyer states that the institute is approved by the KSEAB Board, and that affordable fees and certificates are provided. Confirm the current approval wording and course-specific details before publication.
- The home page opens with the supplied institute banner in a full-screen carousel. All six supplied photos keep their complete image visible on a clean neutral background. The carousel advances automatically and has small, accessible dot controls for selecting slides.
- The Instagram profile link was supplied, but its profile content could not be accessed during this draft.
- The language choice is saved in the browser and follows the visitor between these pages.

## Contact details

The enquiry form has been removed. The contact page displays the phone numbers, WhatsApp link, address and Instagram profile supplied by the institution. Email, contact-person name and map link were not supplied, so the site does not invent them.

## QR code

The final production homepage is `https://dhanushinstitute.vercel.app/`. The QR exports are `assets/shree-dhanush-institute-qr.svg` and `assets/shree-dhanush-institute-qr.png` (2160 × 2160). Both point directly to that homepage and include a white quiet zone. Print-test the QR at its final size on the flex banner and pamphlet with more than one phone and under realistic lighting.

## Git safety

`.gitignore` excludes environment files, credentials and common generated folders. Review the files before the initial commit. Do not add `.env` files, passwords, tokens or provider secrets.

## Hosting

Hosting selection is a later step. Before choosing a provider or plan, check its current terms for public institutional or promotional websites. Do not assume a personal free tier permits this use. No account settings, repository or deployment are changed by this draft.
