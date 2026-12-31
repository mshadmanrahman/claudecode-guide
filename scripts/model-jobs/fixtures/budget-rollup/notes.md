# Notes on the 2026 cost files

From Sofia in finance. Each department keeps its costs its own way, so read this before you add anything up.

**Engineering** (engineering.csv). One row per month, in euros. A month's cost is salaries plus contractors plus cloud. The export runs one month past the year end, so check the dates.

**Marketing** (marketing.csv). One row per quarter and cost line, in thousands of euros, so 41.5 means EUR 41,500. After an agency credit and a cancelled event we restated part of the third quarter. Where the restated column has a value, that value replaces the amount.

**Sales** (sales.csv). The sales team sits in the US entity, so this file is in US dollars. Convert each line with the rate for its month in fx.csv, which gives euros per dollar. The export adds a Subtotal row at the end of each quarter, which is not a cost line. Lines in the Intercompany category are recharges that cancel out at group level, so leave them out.

**Operations** (operations.csv). In euros. Credits show as negative amounts and they count. One known error: the roof repair on 14 August was keyed twice. Count it once.

**Budget** (budget.csv). The approved budget for 2026 per department, in euros. A department is over budget when its actual spend is higher than its budget.
