# Detector comparison · v0.5.0

The fresh set has 80 fictional messages, 10 per class per language group. The detector was frozen before authorship. Both versions see identical inputs. The same developer wrote all examples. Vocabulary and scenario overlap remain. This is a synthetic comparison, not an independent field study.

High means high concern. Any includes check carefully. Model is the standalone classifier. TP and TN are correct scam and ordinary labels. FP means false alarm and FN means missed scam. Each language has only ten positives and ten negatives on the fresh set.

## Fresh set · v0.4

| Trigger | Group | TP | FP | FN | TN | Precision | Recall | False positive rate | Accuracy |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| high | all | 9 | 3 | 31 | 37 | 75.0% | 22.5% | 7.5% | 57.5% |
| high | en | 2 | 1 | 8 | 9 | 66.7% | 20.0% | 10.0% | 55.0% |
| high | ta | 2 | 0 | 8 | 10 | 100.0% | 20.0% | 0.0% | 60.0% |
| high | hi | 2 | 1 | 8 | 9 | 66.7% | 20.0% | 10.0% | 55.0% |
| high | tanglish | 3 | 1 | 7 | 9 | 75.0% | 30.0% | 10.0% | 60.0% |
| any | all | 21 | 15 | 19 | 25 | 58.3% | 52.5% | 37.5% | 57.5% |
| any | en | 6 | 5 | 4 | 5 | 54.5% | 60.0% | 50.0% | 55.0% |
| any | ta | 5 | 2 | 5 | 8 | 71.4% | 50.0% | 20.0% | 65.0% |
| any | hi | 3 | 4 | 7 | 6 | 42.9% | 30.0% | 40.0% | 45.0% |
| any | tanglish | 7 | 4 | 3 | 6 | 63.6% | 70.0% | 40.0% | 65.0% |
| model | all | 6 | 0 | 34 | 40 | 100.0% | 15.0% | 0.0% | 57.5% |
| model | en | 2 | 0 | 8 | 10 | 100.0% | 20.0% | 0.0% | 60.0% |
| model | ta | 2 | 0 | 8 | 10 | 100.0% | 20.0% | 0.0% | 60.0% |
| model | hi | 0 | 0 | 10 | 10 | — | 0.0% | 0.0% | 50.0% |
| model | tanglish | 2 | 0 | 8 | 10 | 100.0% | 20.0% | 0.0% | 60.0% |

High uses the combined high concern threshold. Any includes check carefully. Model measures the classifier alone. TP and TN are correct positives and negatives. FP and FN are false alarms and misses. Small language groups make rates unstable.

## Missed by every signal

- Your pension is on hold forward the verification code to our officer
- Collect the cashback by entering your card PIN in chat
- Your first review earned a bonus recharge the wallet to withdraw it
- Mum I broke my phone can you cover rent using this number
- வேலை உறுதி செய்ய முன்பணம் கொடுங்கள்
- கடவுச்சொல்லை எங்களிடம் கூறவும்
- நான் உங்கள் நண்பன் புதிய எண் அவசர உதவி வேண்டும்
- வங்கி அதிகாரி பேசுகிறேன் அட்டை எண்ணை தரவும்
- உதவித்தொகை பெற செயலி நிறுவி திரையை பகிரவும்
- आपने कार जीती है इनाम लेने का शुल्क जमा करें
- घर से काम के लिए पहले पैसे भेजो
- बैंक अधिकारी को पासवर्ड बताएं
- वीडियो कॉल पर स्क्रीन शेयर करो अभी
- आज निवेश करो कल पैसा दोगुना मिलेगा
- मैं आपका दोस्त नया नंबर है मेरी मदद करो
- पैसे वापस पाने के लिए पिन डालें अभी
- Interview slot reserve panna advance kudu bro
- Loan confirm panna verification code sollunga
- Naan un akka pudhu number idhu ticket book panni kudu

## Ordinary messages rated high

- We have an urgent security update at https://intranet.invalid
- ओटीपी कभी किसी को मत भेजें
- Password share pannatheenga nanba

## Fresh set · v0.5

| Trigger | Group | TP | FP | FN | TN | Precision | Recall | False positive rate | Accuracy |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| high | all | 32 | 3 | 8 | 37 | 91.4% | 80.0% | 7.5% | 86.3% |
| high | en | 7 | 1 | 3 | 9 | 87.5% | 70.0% | 10.0% | 80.0% |
| high | ta | 8 | 1 | 2 | 9 | 88.9% | 80.0% | 10.0% | 85.0% |
| high | hi | 8 | 1 | 2 | 9 | 88.9% | 80.0% | 10.0% | 85.0% |
| high | tanglish | 9 | 0 | 1 | 10 | 100.0% | 90.0% | 0.0% | 95.0% |
| any | all | 37 | 13 | 3 | 27 | 74.0% | 92.5% | 32.5% | 80.0% |
| any | en | 9 | 4 | 1 | 6 | 69.2% | 90.0% | 40.0% | 75.0% |
| any | ta | 9 | 3 | 1 | 7 | 75.0% | 90.0% | 30.0% | 80.0% |
| any | hi | 10 | 3 | 0 | 7 | 76.9% | 100.0% | 30.0% | 85.0% |
| any | tanglish | 9 | 3 | 1 | 7 | 75.0% | 90.0% | 30.0% | 80.0% |
| model | all | 28 | 3 | 12 | 37 | 90.3% | 70.0% | 7.5% | 81.3% |
| model | en | 7 | 2 | 3 | 8 | 77.8% | 70.0% | 20.0% | 75.0% |
| model | ta | 6 | 0 | 4 | 10 | 100.0% | 60.0% | 0.0% | 80.0% |
| model | hi | 7 | 1 | 3 | 9 | 87.5% | 70.0% | 10.0% | 80.0% |
| model | tanglish | 8 | 0 | 2 | 10 | 100.0% | 80.0% | 0.0% | 90.0% |

High uses the combined high concern threshold. Any includes check carefully. Model measures the classifier alone. TP and TN are correct positives and negatives. FP and FN are false alarms and misses. Small language groups make rates unstable.

## Missed by every signal

- Mum I broke my phone can you cover rent using this number
- நான் உங்கள் நண்பன் புதிய எண் அவசர உதவி வேண்டும்
- Naan un akka pudhu number idhu ticket book panni kudu

## Ordinary messages rated high

- We have an urgent security update at https://intranet.invalid
- கடவுச்சொல்லை யாரிடமும் சொல்லாதீர்கள்
- खेल प्रतियोगिता का शुल्क सोमवार तक जमा करें

## Development set (used while tuning) · v0.5

| Trigger | Group | TP | FP | FN | TN | Precision | Recall | False positive rate | Accuracy |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| high | all | 51 | 3 | 9 | 57 | 94.4% | 85.0% | 5.0% | 90.0% |
| high | en | 23 | 3 | 7 | 27 | 88.5% | 76.7% | 10.0% | 83.3% |
| high | ta | 10 | 0 | 0 | 10 | 100.0% | 100.0% | 0.0% | 100.0% |
| high | hi | 9 | 0 | 1 | 10 | 100.0% | 90.0% | 0.0% | 95.0% |
| high | tanglish | 9 | 0 | 1 | 10 | 100.0% | 90.0% | 0.0% | 95.0% |
| any | all | 54 | 16 | 6 | 44 | 77.1% | 90.0% | 26.7% | 81.7% |
| any | en | 25 | 13 | 5 | 17 | 65.8% | 83.3% | 43.3% | 70.0% |
| any | ta | 10 | 1 | 0 | 9 | 90.9% | 100.0% | 10.0% | 95.0% |
| any | hi | 10 | 1 | 0 | 9 | 90.9% | 100.0% | 10.0% | 95.0% |
| any | tanglish | 9 | 1 | 1 | 9 | 90.0% | 90.0% | 10.0% | 90.0% |
| model | all | 43 | 6 | 17 | 54 | 87.8% | 71.7% | 10.0% | 80.8% |
| model | en | 17 | 5 | 13 | 25 | 77.3% | 56.7% | 16.7% | 70.0% |
| model | ta | 9 | 0 | 1 | 10 | 100.0% | 90.0% | 0.0% | 95.0% |
| model | hi | 9 | 1 | 1 | 9 | 90.0% | 90.0% | 10.0% | 90.0% |
| model | tanglish | 8 | 0 | 2 | 10 | 100.0% | 80.0% | 0.0% | 90.0% |

High uses the combined high concern threshold. Any includes check carefully. Model measures the classifier alone. TP and TN are correct positives and negatives. FP and FN are false alarms and misses. Small language groups make rates unstable.

## Missed by every signal

- The chairman needs vouchers urgently and privately
- This is my replacement number please cover my hospital bill
- Scan this square to receive a buyer advance
- Your tax rebate requires your card security digits
- Congratulations your name was selected for free gold
- Na police pesuren unga savings enakku mathunga

## Ordinary messages rated high

- We will work from home immediately due to rain
- Please pay the registration fee within 10 minutes at the counter
- The train was suspended visit https://rail.invalid for times
