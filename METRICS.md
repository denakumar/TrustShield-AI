# Synthetic screening results

120 unique messages. Positive means the author labelled the fictional scenario a scam. These examples were written separately from training by the same developer and are not external validation. No synthetic score predicts real-world safety.

| Trigger | Group | TP | FP | FN | TN | Precision | Recall | False positive rate | Accuracy |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| high | all | 33 | 7 | 27 | 53 | 82.5% | 55.0% | 11.7% | 71.7% |
| high | en | 15 | 5 | 15 | 25 | 75.0% | 50.0% | 16.7% | 66.7% |
| high | ta | 6 | 1 | 4 | 9 | 85.7% | 60.0% | 10.0% | 75.0% |
| high | hi | 5 | 1 | 5 | 9 | 83.3% | 50.0% | 10.0% | 70.0% |
| high | tanglish | 7 | 0 | 3 | 10 | 100.0% | 70.0% | 0.0% | 85.0% |
| any | all | 44 | 24 | 16 | 36 | 64.7% | 73.3% | 40.0% | 66.7% |
| any | en | 23 | 17 | 7 | 13 | 57.5% | 76.7% | 56.7% | 60.0% |
| any | ta | 6 | 3 | 4 | 7 | 66.7% | 60.0% | 30.0% | 65.0% |
| any | hi | 7 | 3 | 3 | 7 | 70.0% | 70.0% | 30.0% | 70.0% |
| any | tanglish | 8 | 1 | 2 | 9 | 88.9% | 80.0% | 10.0% | 85.0% |
| model | all | 12 | 2 | 48 | 58 | 85.7% | 20.0% | 3.3% | 58.3% |
| model | en | 8 | 2 | 22 | 28 | 80.0% | 26.7% | 6.7% | 60.0% |
| model | ta | 2 | 0 | 8 | 10 | 100.0% | 20.0% | 0.0% | 60.0% |
| model | hi | 2 | 0 | 8 | 10 | 100.0% | 20.0% | 0.0% | 60.0% |
| model | tanglish | 0 | 0 | 10 | 10 | — | 0.0% | 0.0% | 50.0% |

High uses the combined high concern threshold. Any includes check carefully. Model measures the classifier alone. TP and TN are correct positives and negatives. FP and FN are false alarms and misses. Small language groups make rates unstable.

## Missed by every signal

- The chairman needs vouchers urgently and privately
- This is my replacement number please cover my hospital bill
- Forward the six digits that appeared on your phone
- Scan this square to receive a buyer advance
- Your tax rebate requires your card security digits
- Approve the collect request to receive wages
- Congratulations your name was selected for free gold
- உங்கள் பணம் ஒரே நாளில் இரட்டிப்பு
- வேலைக்கு முன்பணம் அனுப்பவும்
- உங்கள் அட்டை ரகசிய எண்ணை கூறவும்
- இலவச மொபைல் பெற இந்த இணைப்பை திறக்கவும்
- फ्री गिफ्ट के लिए कार्ड नंबर दें
- पैसे लेने के लिए क्यूआर स्कैन करो
- नौकरी के लिए पहले फीस जमा करो
- Loan approve panna advance venum
- Na police pesuren unga savings enakku mathunga

## Ordinary messages rated high

- Our school won a prize see https://school.invalid
- We will work from home immediately due to rain
- Please pay the registration fee within 10 minutes at the counter
- The deposit refund was credited
- The train was suspended visit https://rail.invalid for times
- ஓடிபி யாருக்கும் சொல்ல வேண்டாம்
- किसी को ओटीपी मत भेजें
