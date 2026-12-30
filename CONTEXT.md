# v0.8.0 validation

Run node precision.js, node cases.js and node bugs.js. The 40-message development set
had 19/20 suspicious messages flagged by both v0.7 and v0.8. Ordinary messages flagged
fell from 4/20 to 0/20. The set informed these changes. No general false alarm rate
or language-specific recall improvement can be inferred. One spam message is still missed
and one billing message gets a generic warning. The 32 original regression cases pass.

The primary detector combines existing model weights with context rules and a small
Tamil/Hindi root map. Unknown words can borrow attenuated weights from overlapping
character trigrams and four-grams. The optional ONNX model uses Cast and MatMul with
three fixed prototypes for advance payments, remote access and secret requests.
Run node -p "require('./make-intent').length" to measure the model only. The runtime
is a separate lazy load. No raw message data is sent for inference.

UPI mode 02 is secure QR, not evidence of a collect request. Mode 11, explicit collect
and mandate fields trigger review. Claimed names and common VPA suffixes are only
verification prompts, never authentication. A QR scan by itself does not debit funds.
[Initiation modes](https://juspay.io/in/docs/upi-consumer-stack/docs/resources/initiation-mode)

Otsu binarization retries unsuccessful QR decoding and low-confidence OCR.
No measured improvement for damaged photos is claimed.
