# External SMS screening · v0.5.0

Source: Almeida and Hidalgo, [SMS Spam Collection](https://doi.org/10.24432/C5CC84), UCI, CC BY 4.0. Tested without retraining. Only aggregate results are published.

Spam is the positive label. This older English dataset includes advertising and does not identify confirmed fraud. These figures cannot measure protection against current Indian payment scams. The unique subset keeps the last label per exact message.

| Sample | Threshold | Spam flagged | Spam missed | Ordinary flagged | Ordinary unflagged | Precision | Recall | False alarm rate |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| All (5574) | High | 139 | 608 | 22 | 4805 | 86.3% | 18.6% | 0.5% |
| All (5574) | Any | 279 | 468 | 118 | 4709 | 70.3% | 37.3% | 2.4% |
| Unique (5171) | High | 121 | 532 | 21 | 4497 | 85.2% | 18.5% | 0.5% |
| Unique (5171) | Any | 239 | 414 | 111 | 4407 | 68.3% | 36.6% | 2.5% |
