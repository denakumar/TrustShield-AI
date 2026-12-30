# TrustShield AI · v0.6.0

## Startup and scan time

Node 26.15.0, Windows x64. Median of 21 trials after four warmups, alternating version order.
Initialization measures compiling and running the engine in a new VM after context creation.
The warm batch measures one pass over the same 200 synthetic messages after a warmup pass.

| Engine | Initialization | Warm batch |
|---|---:|---:|
| v0.5 | 4.364 ms | 4.779 ms |
| v0.6 | 0.204 ms | 4.730 ms |

Run `node benchmark.js`. Timings vary by system. These figures exclude network, OCR and rendering.
Embedding integer weights removes startup training and repeated logarithms. The engine grows by
roughly 7,000 source characters. Warm throughput is effectively unchanged.

## Reserved English SMS split

| Version | Warning | Spam flagged | Ordinary flagged | Recall | False alarm rate | Precision |
|---|---|---:|---:|---:|---:|---:|
| 0.5 | High concern | 24/115 | 4/905 | 20.9% | 0.4% | 85.7% |
| 0.5 | Any signal | 42/115 | 11/905 | 36.5% | 1.2% | 79.2% |
| 0.6 | High concern | 24/115 | 4/905 | 20.9% | 0.4% | 85.7% |
| 0.6 | Any signal | 97/115 | 14/905 | 84.3% | 1.5% | 87.4% |

The extra warning catches 55 more spam messages at the cost of 3 more false alarms.
It cannot itself trigger high concern. A marketing message does not establish fraud.

Source: Almeida and Hidalgo, [UCI SMS Spam Collection](https://doi.org/10.24432/C5CC84),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Derived token weights are rounded,
smoothed class frequency log ratios. Only tokens occurring in at least 14 training messages
are eligible. Raw SMS records are excluded from the repository.
Group lowercase text after normalizing digits, URLs and punctuation. Keep the first example per
group and drop conflicting labels. Sort group keys and reserve every fifth group, starting
with index zero. This leaves 4,080 training groups and 1,020 reserved groups. Similar campaigns
may still occur on both sides. Earlier aggregate v0.5 checks used the entire dataset.
The split excludes test records from weight fitting but is not a blind external audit.

## Synthetic regression set

| Version | Warning | Scams flagged | Ordinary flagged | Recall | False alarm rate | Precision |
|---|---|---:|---:|---:|---:|---:|
| 0.5 | High concern | 32/40 | 3/40 | 80.0% | 7.5% | 91.4% |
| 0.5 | Any signal | 37/40 | 13/40 | 92.5% | 32.5% | 74.0% |
| 0.6 | High concern | 36/40 | 3/40 | 90.0% | 7.5% | 92.3% |
| 0.6 | Any signal | 40/40 | 13/40 | 100.0% | 32.5% | 75.5% |

The new-number rule combines an identity change with a help or payment request. These 80
developer-authored examples informed the rule, so this is regression coverage only.
The broad threshold still flags 13 of 40 ordinary cases. Do not infer general fraud accuracy.

## Reproduce

Use Node 24 or newer in the repository root. Run `node verify-model.js` for synthetic checks.
Download and extract the [UCI collection](https://archive.ics.uci.edu/dataset/228/sms+spam+collection)
outside the project. Run `node verify-model.js /path/to/SMSSpamCollection` to retrain in memory,
check both embedded weight tables and reproduce both sets of aggregate results.
Use `node evaluate.js` and `node external.js` (with the corpus path) for the historical v0.5 reports.
