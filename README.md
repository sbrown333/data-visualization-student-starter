# Left Behind? Mapping America's Digital Payments Divide

An interactive dashboard about who gets left out as American payments go digital. It combines the FDIC's National Survey of Unbanked and Underbanked Households (2009 to 2023) with a Federal Reserve survey of how people actually pay (2015 to 2025).

**Live project:** [Final dashboard (Week 14)](https://sbrown333.github.io/data-visualization-student-starter/?example=14)
**Video walkthrough:** [Watch on YouTube](https://youtu.be/W6L5Q8KGl1A)
**All weeks:** [sbrown333.github.io/data-visualization-student-starter](https://sbrown333.github.io/data-visualization-student-starter/)

![The final dashboard, filtered to households with income under $15k](docs/images/week-14-dashboard.png)

## The question

Paying by phone, app or card is now normal for many people. But not everyone has a bank account, a smartphone or an easy way to use one. **Who is being left behind, where do they live, how do they pay, and is the gap closing?**

## The data

- **FDIC survey, 2023:** 29,483 households. Every figure uses the survey weights, so it stands for all U.S. households. I checked my rebuild of the data by reproducing 37 figures the FDIC published.
- **FDIC surveys, 2009 to 2023:** eight surveys in one file, about 570,000 households in all. I boiled it down to a small file of rates by group and year.
- **Federal Reserve diary survey, 2025:** the Survey and Diary of Consumer Payment Choice, from the Federal Reserve Bank of Atlanta. About 5,100 people wrote down every payment they made over three days. This is where the cash numbers come from. It is a different survey with different people, so it is shown in its own view and the dashboard filters do not change it.
- **Uncertainty:** every dot has a 95% range. Groups with fewer than 30 surveyed households are marked "too few" and not trusted.
- **My own measure:** the *Digital Payment Readiness Score* is an index I built, not an official one. It averages banking status, smartphone, online payments, credit card, digital banking and income, on a 0 to 100 scale.

## How the project grew

Each stage has a live page you can open, using `?example=N` on the hosted site.

**Weeks 2 to 5: a first chart.** I loaded a 10,000-household sample and showed its size on screen ([Week 2](https://sbrown333.github.io/data-visualization-student-starter/?example=2)). Then I drew a bar chart of banking status ([Week 3](https://sbrown333.github.io/data-visualization-student-starter/?example=3)) and made it readable with a title, subtitle, axis labels, gridlines and value labels ([Week 4](https://sbrown333.github.io/data-visualization-student-starter/?example=4)). In Week 5 I added hover tooltips that define each banking status, and a clickable legend that hides a category and rescales the chart ([Week 5](https://sbrown333.github.io/data-visualization-student-starter/?example=5)).

![Week 3, first bar chart](docs/images/week-03-first-chart.png)
![Week 5, hover and legend](docs/images/week-05-interaction.png)

**Week 6: three views.** I turned my sketches into small multiples by demographic group, an employment by access-method heatmap, and a map of the states. A classmate warned that putting everything on one page would overwhelm a first-time viewer, so I used tabs ([Week 6](https://sbrown333.github.io/data-visualization-student-starter/?example=6)).

![Week 6, tabbed views](docs/images/week-06-tabs.png)

**Week 7: linked brushing.** Drag a box on one chart and a second chart shows only those households. Selecting the 275 households under 25 shows 5.5% unbanked, against 1.9% overall. I added preset buttons, tooltips, a table view and a warning when a selection has fewer than 30 households. I also recreated a penguin example from the article that taught the technique. The sample only had two numeric columns, which pushed me to rebuild the data ([Week 7](https://sbrown333.github.io/data-visualization-student-starter/?example=7)).

![Week 7, brushing](docs/images/week-07-brushing.png)

**Week 8: the full dataset and five views.** I rebuilt the data from the full 2023 survey: 29,483 households and 29 columns. The five views covered the adoption gap, a readiness explorer, distributions, a state map and a heatmap of payment tools. In 2023, 50.3% of fully banked households used online payment services, against 20.1% of unbanked ones ([Week 8](https://sbrown333.github.io/data-visualization-student-starter/?example=8)).

![Week 8, five views](docs/images/week-08-five-views.png)

**Week 10: brushing the states.** Drag a box on a scatterplot of unbanked rate against online payment use to select many states on the map at once. One preset picks 16 states that are 5.9% unbanked, against 4.2% nationally, and hold 52% of all unbanked U.S. households. I added a Clear button, tooltips and a table of the selected states ([Week 10](https://sbrown333.github.io/data-visualization-student-starter/?example=10)).

![Week 10, brushing states](docs/images/week-10-state-brushing.png)

**Week 11: one screen.** Seeing a classmate's dashboard convinced me I did not want people scrolling between charts. I put everything on one dashboard with shared filters: pick an income, age, education, employment or home ownership group, or click states on the map, and every panel updates together. Each panel still shows the other groups, so you can compare. I also recolored the whole dashboard (see the color section below) ([Week 11](https://sbrown333.github.io/data-visualization-student-starter/?example=11)).

![Week 11, one-screen dashboard](docs/images/week-11-dashboard.png)

**Week 12: a side experiment.** I tried VizHub's AI workflows on a different dataset, the American Time Use Survey, and built a dumbbell chart of how the average American day changed between two years ([Week 12](https://sbrown333.github.io/data-visualization-student-starter/?example=12)).

**Week 13: change over time, and fixes from testing.** I added all eight surveys from 2009 to 2023 and an over-time view, and made fixes after showing the dashboard to someone outside the class (see below) ([Week 13](https://sbrown333.github.io/data-visualization-student-starter/?example=13)).

![Week 13, the over-time view](docs/images/week-13-over-time.png)

**Week 14: how people pay, and a cleaner screen.** I added a third view with cash use from the Federal Reserve survey. Then I fixed a tooltip bug that classmates found, and cut text off the dashboard so it felt less crowded ([Week 14](https://sbrown333.github.io/data-visualization-student-starter/?example=14)).

![Week 14, how people pay](docs/images/week-14-cash.png)

## Every change, big and small

| Stage | What changed |
|---|---|
| Week 2 | Loaded the sample and showed its row and column counts on screen. |
| Week 3 | First bar chart of banking status. |
| Week 4 | Title, subtitle, axis labels, gridlines and value and percent labels, so the chart could stand alone. Status colors adjusted. |
| Week 5 | Hover tooltips defining each status, with count and percent. Clickable legend that shows or hides a category and rescales. Status colors adjusted. |
| Week 6 | Three tabbed views: small multiples, a heatmap, and a state map. Added a site backdrop. |
| Week 7 | Linked brushing with preset buttons, tooltips, a clear button, a table view and a small-selection warning. A penguin recreation as a second tab. A color-blind-safe palette. |
| Week 8 | Rebuilt data from the full 2023 survey with weights (29,483 households). Five tabs. The Digital Payment Readiness Score with switches for each part. Checked against 37 published FDIC figures. |
| Week 10 | Brushing on a scatterplot of states, linked to the map and a summary. Presets, a clear button, tooltips and a table of the selected states. |
| Week 11 | One dashboard with shared filters. Summary tiles. Dot plots with 95% ranges. An access-method heatmap. A state map you can click. A full recolor. A reusable tooltip. |
| Week 12 | Side experiment: a dumbbell chart of the American Time Use Survey, from VizHub. |
| Week 13 | Over-time view for 2009 to 2023 with a measure picker and a compare picker. Direct line labels, a dashed all-households line, and breaks where a survey skipped a year. Plain-language definitions. A clearer "How to read" guide. State labels on the map and a "Picked" list. Gray "too few" cells with an explanation. "Start here" buttons. A headline sentence that updates with the filters. |
| Week 14 | A "How people pay (cash)" view from the Federal Reserve survey. Tooltips that no longer get cut off at the edge of a panel. Definitions collapsed behind a button. A one-line "How to read" guide. Shorter notes under the charts, with the detail moved into "About the data". Heatmap rows that fill their panel. |

## How the colors changed

Color was one of the things I kept adjusting. Here is the path, using the exact values from the code.

![How the colors changed, stage by stage](docs/images/color-journey.png)

- **Weeks 4 and 5:** the bar chart used a red, an amber and a green for unbanked, underbanked and fully banked. I adjusted all three slightly (for example, the red went from #dc2626 to #d03b3b).
- **Week 7:** the article I recreated used blue, orange and red. I switched the red to an aqua green, because red and orange sit too close together for some color-blind readers. I checked the palette with a validator.
- **Week 11:** the first dashboard used bright red and bright blue scales. I replaced them with a muted crimson scale for "unbanked" and a slate blue scale for the access and payment measures. The page and panels moved to slate and soft gray, with a teal accent for picked items.
- **Weeks 13 and 14:** the over-time and cash views reuse the same crimson and slate blue, with an olive and a gray added so six groups can sit on one chart. Gray also means "too few households" everywhere, so a gray cell always means "do not trust this number".

The rule I settled on: crimson means "more unbanked" or "more cash", slate blue means digital access, and gray means missing or too small.

## What the final dashboard shows

- **The gap is large and uneven.** Nationally, 4.2% of households are unbanked, about 5.6 million. For households under $15k it is 21.8%, more than five times the national rate.
- **It is shrinking, but not for everyone.** The unbanked rate fell from 7.6% in 2009 to 4.2% in 2023. Households under $15k only went from 27.0% to 22.5%.
- **Age matters for how people bank.** Among banked households, 77% of those aged 15 to 24 mainly use a mobile app, against 19% of those 65 and older. Older households lean on tellers and ATMs: 47% of those 65 and older, against 15% of those 15 to 24.
- **Mobile took over.** The share of banked households who mainly use a mobile app grew from 5.5% in 2013 to 48.3% in 2023.
- **Cash is still how some people get by.** In the Federal Reserve diary, people without a bank account paid in cash for about 53% of their payments, against 13% for people with one. Cash use is 22% of payments for people under $25k and 9% for people earning $100k or more. Cash fell from 33.3% of all payments in 2015 to 13.6% in 2025.
- **Place matters.** The map shows states such as Mississippi well above the national rate. You can click states and compare them over time.

![The cash view](docs/images/week-14-cash.png)

## Design choices

- **One screen, shared filters.** Every panel answers the same question for the same group, so you do not have to remember a number across tabs.
- **Dot plots with ranges, not bars.** They show the rate and how sure we are of it.
- **A dashed line for the nation** on every chart, so any group can be judged against the whole.
- **Direct line labels.** On the line charts, each line is named at its end, so you do not have to match colors to a legend.
- **Tooltips with exact values and sample sizes.** Hover any dot, cell or year to see the number, its range and how many households or people it rests on.
- **Gray cells for small groups.** A cell with too few households is shown gray with a note, not as a number you might trust by mistake.
- **A reading order on the page.** A plain headline sentence first, then quick-start buttons, then the charts. Definitions sit behind a button so the screen stays calm.

## Feedback, and what I changed

- **User testing (Week 11 to 13).** I showed the Week 11 dashboard to someone outside the class. She guessed the purpose correctly without help, but found the legend dense, could not tell which states were highlighted, and thought the empty heatmap cells looked like missing data. She also wanted hover tooltips and clearer definitions. User testing led to the definitions, the state labels and the tooltips, and also to the "too few" gray cells, the "How to read" guide and the "Start here" buttons.
- **Classmates (Week 14).** Max and Kai both liked the filters and the quick-start bar. Both noticed that a tooltip in the "Who" panel could be cut off near the bottom of its box. I fixed it, and tooltips now stay inside the window.

![A tooltip near the bottom edge of a panel now stays fully visible](docs/images/week-14-tooltip.png)

- **My own review.** Looking at the finished dashboard, I felt it had too much writing. I collapsed the definitions behind a button, shortened the "How to read" guide and the notes under each chart, and moved the detail into "About the data".

## Limits and next steps

- The surveys show association, not cause.
- The cash numbers come from a different survey than the FDIC data, with different people, so the two cannot be joined and the filters do not change the cash view.
- Only 150 people in the diary had no bank account, so that range is wide (43% to 64%).
- The underbanked rate is left out of the over-time view because its definition changed between surveys. The smartphone question was not asked in 2021.
- Wording and sampling changed a little over the years, so compare trends, not tiny year-to-year moves.
- Next: let the over-time view respond to the filters, and add cash use for states if a source with enough data exists.

## Run it yourself

```bash
npm install
npm run dev
```

Open the local address and add `?example=14`.

## Credits

Built with Vite, React, TypeScript, D3 and Tailwind, from the [Constructing Visualizations](https://github.com/curran/constructing-visualizations) course starter, with Claude as a coding assistant, following my design direction and the feedback above.

Data: [FDIC National Survey of Unbanked and Underbanked Households](https://www.fdic.gov/household-survey), and the [Federal Reserve Bank of Atlanta Survey and Diary of Consumer Payment Choice](https://www.atlantafed.org/research-and-data/surveys/survey-and-diary-of-consumer-payment-choice). Thanks to my classmates Max and Kai, and to my tester, for feedback. Project notes and task analysis are in [`docs/FINAL_PROJECT_EXPLORATION_1.md`](docs/FINAL_PROJECT_EXPLORATION_1.md).
