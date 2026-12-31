# Third-party components

The scanner uses these separately licensed components. See package-lock.json
for exact versions. Build tools and test fixtures are separate from the
browser deployment.

| Component | Purpose | Licence or source |
| --- | --- | --- |
| [jsQR](https://github.com/cozmo/jsQR) | QR decoding | Apache-2.0 |
| [Tesseract.js](https://github.com/naptha/tesseract.js) | OCR worker | Apache-2.0 |
| [Tesseract.js-core](https://github.com/naptha/tesseract.js-core) | OCR runtime | Apache-2.0 |
| @tesseract.js-data packages for eng, hin and tam | Language delivery | Package metadata declares MIT |
| [Tesseract language data](https://github.com/tesseract-ocr/tessdata_best) | Recognition weights | Upstream Apache-2.0 |

The build copies available top-level licence and notice files and the OCR
bundles' notice files alongside the app. Package metadata is distinct from
the licence for the underlying data. Retain upstream notices on redistribution.
This inventory does not certify clearance of every transitive dependency.

External benchmark provenance and limits are discussed in [EXTERNAL.md](EXTERNAL.md).
