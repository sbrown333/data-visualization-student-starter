# Week 14: The final dashboard

Builds on Week 13 (left as it was). Same FDIC data, filters and over-time view, plus a view of how people pay and a cleaner screen.

**New: How people pay (cash).** A third button above the map opens a view built from the Federal Reserve Bank of Atlanta's Survey and Diary of Consumer Payment Choice, October 2025 (about 5,100 people who recorded their payments for three days). It shows cash as a share of all payments by age, household income and bank-account status, with 95% ranges from resampling people, and the national trend from 2015 to 2025. It is a different survey from the FDIC data, so the filters do not change it. Data: `public/data/digital-payments/cash_use_2025.csv` and `cash_trend_2015_2025.csv`.

**Findings.** People without a bank account paid in cash for about 53% of their payments, against 13% for people with one. Cash is 22% of payments for people under $25k and 9% for people earning $100k or more. Cash fell from 33.3% of payments in 2015 to 13.6% in 2025.

**Fixes and clean-up.** Tooltips no longer get cut off at the edge of a panel (feedback from classmates). Definitions are collapsed behind a button. The "How to read" guide and the notes under the charts are shorter, with the detail in "About the data". Heatmap rows fill their panel.

**Limits.** Only 150 people in the diary had no bank account, so that range is wide. The weights were checked against the published tables: income groups match exactly, and the overall cash share is 13.3% against the published 13.6%.
