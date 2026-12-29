# ParcelPulse | Logistics operations and seller analytics

An independent, AI-assisted portfolio case for Sahil Singh. All names, amounts and shipments in the example are synthetic. No employer, carrier or third-party data feed is involved.

## Run

Open dist/index.html in a modern browser. No installation, API credentials, server or internet access is required. All four files in dist must stay together. The separate single-file edition has all assets embedded. The default snapshot covers 1 October through 29 December 2026.

## Two-minute demonstration

1. Start with 11,927 dispatches in the last 30 days. Select Freight in the chart to compare spend against the preceding period. The current cohort is larger, while average freight is almost flat.
2. Open Carriers. Roadway has the lowest average freight cost and lowest on-time performance. Check for a specific service issue before moving all of its volume.
3. Select Kolkata in Filters. Compare Roadway and NorthStar. Select Roadway and open its shipments. The 185 dispatches include 155 deliveries, of which 56 were late. Six shipments are currently flagged.
4. Click Exceptions, select a tracking number, assign an owner, add the next action and save. The status represents an internal follow-up only. Export downloads the filtered queue as a CSV.
5. Clear filters and open Sellers. Select Trail Goods to review 43 flagged shipments worth ₹91,849 at order value. Prioritize outreach, starting with overdue orders. The full value of an order is not a forecast loss.

## Reproduce

- dist/analytics.js holds the seeded simulator, validation rules and metric functions. dist/app.js handles interface state, filters and reporting.
- analysis/shipments.csv contains 29,575 simulated shipment snapshots. The dataset represents five carriers, 12 sellers, ten cities and two payment modes. Each row is one tracking number.
- Run `node checks.js` with Node 20+ to test the metrics and CSV reader. Regenerate the sample with `node checks.js analysis/shipments.csv`.
- Run `python analysis/analyze.py` using Python 3.10+ with SQLite 3.25+ to rebuild the five reports in analysis/reports. No external packages are needed. SQL in analysis/metrics.sql uses temporary tables, conditional aggregation and a window function.
- Run `python analysis/analyze.py my_snapshot.csv 2026-12-29` for another normalized snapshot. This replaces report CSVs. Preserve a separate copy before running. Never commit real business data to a public repository.
- Run `node verify.js` after generating reports from the original sample to compare the SQL summary with the dashboard calculations.

## Import and export

Use Import CSV to get a sample template. Match the exact header names below. Specify the observation date on which the statuses were captured. Use anonymized identifiers. The page processes files in memory. No upload or analytics requests are made by the dashboard code.

| Field | Meaning |
| --- | --- |
| awb | Unique tracking identifier, one row per shipment |
| shipped | Dispatch date in YYYY-MM-DD format |
| promised | Promised delivery date on or after dispatch |
| delivered | Delivery date for delivered shipments only |
| status | Delivered, In transit, RTO or Exception |
| carrier, seller, city | Carrier, seller and destination labels |
| payment | COD or Prepaid |
| freight, order_value | Nonnegative INR amounts, up to two decimals, no currency symbols |

Browser limits are 50,000 rows and 12 MB. Use UTF-8. The dashboard validates duplicates, dates, shipment states, missing fields and amounts before replacing the current dataset. Export downloads all matching rows across pages. The carrier and seller views export aggregate metrics. Shipment exports include follow-up attributes. Exported follow-up columns are excluded from re-import. Demo actions use device storage where available. Imported actions last only until reload or replacement. The demo does not notify couriers or other users.

## Metric definitions

- The filter window selects dispatch dates. Each status reflects the observation date. Outcomes of recent cohorts are still developing. Never interpret an older dispatch window as a historical reconstruction of the queue.
- On-time delivery divides deliveries meeting the promise date by all deliveries. RTO divides returns by all closed shipments. The donut uses total shipments as denominator for every slice. A missing denominator displays a dash.
- Freight uses the recorded amount on every shipment. The chart compares daily totals. Rate changes use percentage points and other changes use relative percentages.
- Flagged means the source status is Exception or the shipment is still in transit after its promise date. The unresolved sidebar badge excludes resolved follow-ups, while performance reports retain all source flags.
- The database is in memory for each analysis run. This is a single-user portfolio application. A production deployment would require authorized event feeds, identity and access controls, audit logs, monitoring and durable workflow storage.
