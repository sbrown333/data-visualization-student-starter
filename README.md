# Left Behind? Mapping America's Digital Payments Divide

An interactive project about who gets left out as American payments go digital. It uses the FDIC's National Survey of Unbanked and Underbanked Households, from 2009 to 2023.

**Live project:** [Week 13 dashboard](https://sbrown333.github.io/data-visualization-student-starter/?example=13) (the final version so far)
**All weeks:** [sbrown333.github.io/data-visualization-student-starter](https://sbrown333.github.io/data-visualization-student-starter/)

![The final dashboard, filtered to households with income under $15k](docs/images/week-13-dashboard.png)

## The question

Paying by phone, app or card is now normal for many people. But not everyone has a bank account, a smartphone or an easy way to use one. **Who is being left behind, where do they live, and is the gap closing?**

## The data

- **Source:** the FDIC National Survey of Unbanked and Underbanked Households, run every two years with the U.S. Census Bureau.
- **2023 survey:** 29,483 households. Every figure uses the survey weights, so it stands for all U.S. households. I checked my rebuild of the data by reproducing 37 figures the FDIC published.
- **2009 to 2023:** eight surveys in one file, about 570,000 households in all. I boiled it down to a small file of rates by group and year.
- **Uncertainty:** every dot has a 95% range. Groups with fewer than 30 surveyed households are marked "too few" and not trusted.
- **My own measure:** the *Digital Payment Readiness Score* is an index I built, not an official one. It averages banking status, smartphone, online payments, credit card, digital banking and income, on a 0 to 100 scale.

## How the project grew

**Weeks 2 to 5: a first chart.** I loaded a 10,000-household sample, drew a bar chart of banking status, made it readable with titles, labels and gridlines, then added hover tooltips and a clickable legend.

![Week 3, first bar chart](docs/images/week-03-first-chart.png)
![Week 5, hover and legend](docs/images/week-05-interaction.png)

**Week 6: three views.** I turned my sketches into small multiples by demographic group, an employment by access-method heatmap, and a map of the states. A classmate warned that putting everything on one page would overwhelm a first-time viewer, so I used tabs.

![Week 6, tabbed views](docs/images/week-06-tabs.png)

**Week 7: linked brushing.** Drag a box on one chart and a second chart shows only those households. Selecting the 275 households under 25 shows 5.5% unbanked, against 1.9% overall. The sample only had two numeric columns, which pushed me to rebuild the data.

![Week 7, brushing](docs/images/week-07-brushing.png)

**Week 8: the full dataset and five views.** I rebuilt the data from the full 2023 survey: 29,483 households and 29 columns. The five views covered the adoption gap, a readiness explorer, distributions, a state map and a heatmap of payment tools. In 2023, 50.3% of fully banked households used online payment services, against 20.1% of unbanked ones.

![Week 8, five views](docs/images/week-08-five-views.png)

**Week 10: brushing the states.** Drag a box on a scatterplot of unbanked rate against online payment use to select many states on the map at once. One preset picks 16 states that are 5.9% unbanked, against 4.2% nationally, and hold 52% of all unbanked U.S. households.

![Week 10, brushing states](docs/images/week-10-state-brushing.png)

**Week 11: one screen.** Seeing a classmate's dashboard convinced me I did not want people scrolling between charts. I put everything on one dashboard with shared filters: pick an income, age, education, employment or home ownership group, or click states on the map, and every panel updates together.

![Week 11, one-screen dashboard](docs/images/week-11-dashboard.png)

**Week 12: a side experiment.** I tried VizHub's AI workflows on a different dataset, the American Time Use Survey, and built a dumbbell chart of how the average American day changed between two years.

**Week 13: change over time.** I added all eight surveys from 2009 to 2023 and an over-time view, and made fixes after showing the dashboard to someone outside the class (see below).

![Week 13, the over-time view](docs/images/week-13-over-time.png)

## What the final dashboard shows

- **The gap is large and uneven.** Nationally, 4.2% of households are unbanked, about 5.6 million. For households under $15k it is 21.8%, more than five times the national rate.
- **It is shrinking, but not for everyone.** The unbanked rate fell from 7.6% in 2009 to 4.2% in 2023. Households under $15k only went from 27.0% to 22.5%.
- **Age matters for how people bank.** Among banked households, 77% of those aged 15 to 24 mainly use a mobile app, against 19% of those 65 and older. Older households lean on tellers and ATMs: 47% of those 65 and older, against 15% of those 15 to 24.
- **Mobile took over.** The share of banked households who mainly use a mobile app grew from 5.5% in 2013 to 48.3% in 2023.
- **Place matters.** The map shows states such as Mississippi well above the national rate. You can click states and compare them over time.

## Design choices

- **One screen, shared filters.** Every panel answers the same question for the same group, so you do not have to remember a number across tabs.
- **Dot plots with ranges, not bars.** They show the rate and how sure we are of it.
- **A dashed line for the nation** on every chart, so any group can be judged against the whole.
- **Calm slate colors with a single red-rose scale** for "more unbanked", so color always means the same thing.
- **Hover for exact numbers, with household counts.** Small groups are flagged instead of hidden.

## What I learned from user testing

I showed the Week 11 dashboard to someone outside the class. She guessed the purpose correctly without help, but found the legend dense, could not tell which states were highlighted, and thought the empty heatmap cells looked like missing data. In Week 13 I added plain-language definitions, a clearer "How to read" guide, state labels, a "too few households" note and "Start here" buttons.

## Limits and next steps

- The survey shows association, not cause.
- The underbanked rate is left out of the over-time view because its definition changed between surveys. The smartphone question was not asked in 2021.
- Wording and sampling changed a little over the years, so compare trends, not tiny year-to-year moves.
- There is no cash-use data in these files. Adding a source such as the Federal Reserve's payment-choice surveys, and polishing the story, are next.

## Run it yourself

```bash
npm install
npm run dev
```

Open the local address and add `?example=13`.

## Credits

Built with Vite, React, TypeScript, D3 and Tailwind, from the [Constructing Visualizations](https://github.com/curran/constructing-visualizations) course starter. Data: FDIC National Survey of Unbanked and Underbanked Households. Project notes and task analysis are in [`docs/FINAL_PROJECT_EXPLORATION_1.md`](docs/FINAL_PROJECT_EXPLORATION_1.md).
