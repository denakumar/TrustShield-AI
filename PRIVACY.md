# How the scanner handles information

- The app processes messages, sender details, payment comparisons, images
  and quiz answers locally. It has no scan-history database or analytics.
- Visiting the site and fetching updates or OCR files requires requests
  to the host. These may reveal network information and selected file
  names. Never place private content in a URL.
- The browser caches application assets and requested OCR resources.
  Large text is stored locally when enabled. Turning it off removes the
  setting. Clearing site data also removes downloaded offline resources.
- The app reads the clipboard on a paste request. Copy app link uses a
  fixed public address. The separate draft feature can copy sensitive
  text if masking misses something. Check the preview first.
- Sharing, printing, clipboard history, browser session restoration and
  external links are controlled by your browser, operating system or
  recipient. Clear the scanner before projecting your screen and close
  the tab after a session on a shared device.
- The certificate contains the date and a blank line for a handwritten
  name. Disable browser print headers and footers if the URL is sensitive.
- GitHub issues are public. Never include private messages, account details,
  screenshots, contact information or security vulnerabilities.
