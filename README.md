# ParcelPulse | Which deliveries need a different carrier?

**Sahil Singh · Logistics analytics · India**  
**Dispatch period** 30 November–29 December 2026 · **Snapshot** 29 December 2026

**Recommendation — Test a carrier change in Kolkata first.** Roadway had the lowest average freight cost across the network at ₹71.17 per shipment. But in Kolkata, it missed the promised date on **56 of 155 deliveries**. A two-week pilot with NorthStar would help determine whether better reliability justifies the extra freight cost.

> This independent portfolio study uses synthetic e-commerce data. The carriers and sellers are fictional. The pilot is a proposal, and no savings have been measured.

[One-page case study](./ParcelPulse_Case_Study.pdf) · [Dashboard and data guide](./USAGE.md) · [SQL queries](./analysis/metrics.sql)

## Network performance

The analysis covers 11,927 shipments dispatched in the final 30 days of a 90-day dataset. Each tracking number appears once.

| Metric | Result | Calculation |
| --- | ---: | --- |
| Shipments | 11,927 | All dispatches in the selected period |
| On-time delivery | 91.96% | 9,005 deliveries on or before the promised date ÷ 9,792 deliveries |
| Return to origin (RTO) | 6.82% | 717 returns ÷ 10,509 closed shipments |
| Average freight | ₹84.14 | ₹10,03,559 in freight charges ÷ 11,927 shipments |

Closed shipments include deliveries and returns. At the snapshot date, 1,133 shipments were still in transit and 285 had an exception status. The delivery and return rates may change as those shipments close.

## Where Roadway fell behind

Roadway delivered **63.87%** of its Kolkata shipments on time, compared with **84.12%** of its completed deliveries across all other cities. That gap makes Kolkata a useful starting point for investigating delays.

| Carrier in Kolkata | On time | Late | Delivered | On-time rate |
| --- | ---: | ---: | ---: | ---: |
| Relay Express | 138 | 5 | 143 | 96.50% |
| Swiftline | 280 | 14 | 294 | 95.24% |
| NorthStar | 182 | 14 | 196 | 92.86% |
| ParcelJet | 142 | 16 | 158 | 89.87% |
| **Roadway** | **99** | **56** | **155** | **63.87%** |

### Why test NorthStar?

NorthStar delivered on time **28.99 percentage points** more often than Roadway in Kolkata. Its average freight charge there was **₹80.15** per dispatch versus **₹71.40** for Roadway. The proposed test asks whether the service improvement is worth the **₹8.75** difference per dispatch.

The carriers may have handled different types of orders. The comparison alone cannot establish what would happen if the same shipments moved to NorthStar.

## Proposed two-week pilot

1. **Set the guardrails.** Confirm carrier capacity and agree on a maximum cost per successful delivery and a minimum improvement in on-time delivery.
2. **Create comparable groups.** Collect service level, weight band and destination postcode. The demo dataset does not include these fields.
3. **Randomize assignments.** Within each group, randomly allocate eligible Kolkata shipments to Roadway or NorthStar for two weeks.
4. **Wait for outcomes.** Once orders close, compare on-time rates, return rates and total freight spend per successful delivery for each carrier.
5. **Decide whether to expand.** Increase NorthStar’s allocation only if the service improvement meets the agreed target and costs stay within the ceiling. Review the sample size and uncertainty before expanding.

## Two actions for operations and account teams

### Review cash-on-delivery returns

| Payment method | Closed shipments | Returns | RTO rate |
| --- | ---: | ---: | ---: |
| Cash on delivery (COD) | 4,323 | 541 | 12.51% |
| Prepaid | 6,186 | 176 | 2.85% |

Compare COD and prepaid orders for the same sellers and routes. If the gap persists, test an order confirmation step for eligible COD shipments and track its effect on both returns and completed deliveries.

### Prioritize Trail Goods follow-ups

Trail Goods had **43 flagged shipments** with a combined order value of **₹91,849**. Flagged shipments include carrier exceptions and shipments still in transit past the promised date.

Assign overdue cases first, request revised delivery estimates and update the seller. Track actual losses separately from the value of the flagged orders.

## Explore the dashboard

Open `ParcelPulse_Dashboard.html` locally in a browser. The dashboard works offline.

- Under **Carriers**, open **Filters** and select **Kolkata**. Compare Roadway and NorthStar, then select a carrier to inspect individual shipments.
- Under **Overview**, filter by payment type to compare COD and prepaid return rates.
- Clear the filters, open **Sellers** and select **Trail Goods**. Choose **Review exceptions** to assign an owner, record the next action and export the queue.

## Reproduce the analysis

The project includes [29,575 synthetic shipment records](./analysis/shipments.csv), a [Python analysis script](./analysis/analyze.py) and [five CSV reports](./analysis/reports/). Python runs the SQL in an in-memory SQLite database. JavaScript calculates the dashboard metrics independently.

From the project root, run the following commands with Python 3.10+, SQLite 3.25+ and Node.js 20+.

```bash
python analysis/analyze.py
node checks.js
node verify.js
```

The first command rebuilds the CSV reports from the bundled sample. The checks validate shipment records and compare the dashboard calculations with the SQL results across reporting periods, carriers, sellers, payment methods and destinations.
