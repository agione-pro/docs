# Customer Usage

::: info Document Information
Version: v1.0
Updated: 2026-12-18
:::

## Feature Overview

| Item | Content |
| --- | --- |
| Applicable Role | Operator |
| Navigation Path | On-Prem > Operations > Customer Usage |
| Page Route | `/powerone/monitor/customer` |
| Managed Object | Per-tenant resource quota utilization, five-workload trends, and active resource specification rankings |

#### Beginner Explanation

Customer Usage analyzes platform consumption from three angles: who holds quota capacity (`Resource ranking`), which workload types tenants are creating and terminating (`Workloads & instances`), and which resource specifications currently back running instances (`Specification usage`).

#### Terms Quick Reference

| Term | Description |
| --- | --- |
| Resource ranking | Aggregates non-deleted instances still holding quota per customer and compares configured usage against quota limits. |
| Five workload types | The five managed On-Prem workload types: `Model deployment`, `Standalone runtime`, `Standalone IDE`, `Cluster IDE`, and `Cluster runtime`. |
| Specification usage | Counts running instances only to rank resource specifications by running instance count, configured accelerators, and customer reach. |

## Prerequisites

1. The current account has permission to access `On-Prem > Operations > Customer Usage`.
2. Tenant customers exist on the platform with configured limits or active workloads.

## Page Description

Three primary tabs appear at the top—`Resource ranking`, `Workloads & instances`, and `Specification usage`—alongside `All regions` and `All accelerator types` dropdown filters.

### Resource Ranking

Displays `Resource ranking overview` (`Customers at quota limit`, `Configured AI accelerators`, `Average configuration per customer`, and `Top 3 customer share`) and the `Customer configuration ranking` table across `AI accelerators`, `CPU`, and `Memory` dimensions with an `All customers` filter. Only non-deleted instances in scope that still hold quota are counted, and quotas are shared per resource.

![Customer Usage Resource ranking: quota overview cards and customer ranking table](./images/customer-usage-ranking.png)

The figure shows the `Resource ranking` tab of Customer Usage with quota summary cards and the customer configuration ranking table.

### Workloads & Instances

Displays the `Workload trend` chart (`Last 7 days` / `Last 30 days` and `Daily changes` / `Range totals`, where selecting a bar or date reveals the 24-hour `Created` and `Ended` distribution) and the `Five workload types` summary cards with the tenant breakdown table (`Tenant`, `Workloads`, `Running workloads`, `Running associated instances`, `Latest creation`).

![Customer Usage Workloads & instances: five workload types trend and tenant table](./images/customer-usage-workloads.png)

The figure shows the `Workloads & instances` tab of Customer Usage, presenting workload trend analysis and the per-tenant running instance breakdown.

### Specification Usage

Displays `Specification usage overview` (`Specifications in use`, `Running associated instances`, `Customers using specifications`, `Most-used specification`) and the `Resource specification ranking` table (`Resource specification`, `Resource items`, `Running instances`, `Configured accelerators`, `Associated customer count`), scoped strictly to running instances.

![Customer Usage Specification usage: active specification cards and specification ranking](./images/customer-usage-specs.png)

The figure shows the `Specification usage` tab of Customer Usage, highlighting running specification counts and the specification ranking table.

## Main Operations

### Review Customer Quota Consumption and Ranking

1. Go to `On-Prem > Operations > Customer Usage` and stay on `Resource ranking`.
2. Filter by region, accelerator type, or `All customers` as needed.
3. Toggle between `AI accelerators`, `CPU`, and `Memory` above the ranking table.
4. Inspect `Rank`, `Customer`, `Accelerator types`, `Configured usage`, `Quota limit`, and `Quota usage` to identify top consumers approaching limits.

### Analyze Five Workload Types and Tenant Distribution

1. Switch to the `Workloads & instances` tab and apply region or accelerator filters if needed.
2. Under `Workload trend`, switch between `Last 7 days` / `Last 30 days` and `Daily changes` / `Range totals`; click any bar or date to inspect the 24-hour breakdown.
3. Click `All workloads` or a specific workload pill (`Model deployment`, `Standalone runtime`, `Standalone IDE`, `Cluster IDE`, `Cluster runtime`) to filter the table.
4. Review `Tenant`, `Workloads`, `Running workloads`, `Running associated instances`, and `Latest creation`.

### Inspect Active Specification Usage

1. Switch to the `Specification usage` tab and optionally filter by region.
2. Check active specification coverage and average instances per specification in `Specification usage overview`.
3. Compare `Resource specification`, `Resource items`, `Running instances`, `Configured accelerators`, and `Associated customer count` in the ranking table.

## Parameter Quick Reference

### Query and Filters

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Primary tab | Yes | Tab bar | `Resource ranking` | Switches across `Resource ranking`, `Workloads & instances`, and `Specification usage`. |
| Region filter | No | Dropdown | `All regions` | Scopes customer and specification analytics by region. |
| Accelerator type filter | No | Dropdown | `All accelerator types` | Scopes ranking and workload trends by accelerator card model. |
| All customers | No | Dropdown | `All customers` | Filters the customer configuration ranking table to specific tenants. |
| Workload type | No | Filter cards | `All workloads` | Filters the tenant table under `Workloads & instances` by the five workload categories. |

### Existing Fields

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Rank | — | Read-only index | `01` | Position of the customer under the selected resource dimension. |
| Customer | — | Read-only text | `<tenant-name>` | Tenant name and associated region count. |
| Accelerator types | — | Read-only text | `--` | Accelerator card models configured by the customer. |
| Configured usage | — | Read-only numeric | `0 AI card(s)` | Cumulative configured usage across non-deleted instances still holding quota. |
| Quota limit | — | Read-only numeric | `Unlimited` | Quota ceiling configured for the customer; displays `Unlimited` when uncapped. |
| Quota usage | — | Read-only percentage | `<percent>` | Percentage of `Configured usage` relative to `Quota limit`; shows `--` when unlimited. |
| Running workloads | — | Read-only count | `1` | Active workloads currently running for the tenant. |
| Running associated instances | — | Read-only count | `1` | Running instances consuming underlying compute resources. |
| Resource specification | — | Read-only text | `<flavor-name>` | Name of the resource specification in `Specification usage`. |
| Configured accelerators | — | Read-only numeric | `<count>` | Total accelerators consumed by running instances using this specification. |

## Pitfalls

- Counting rules differ across tabs: `Resource ranking` includes all non-deleted instances still holding quota (such as paused workloads), `Workload trend` notes that pausing is not counted as an end time, and `Specification usage` counts running instances only. Always account for this difference when comparing numbers across tabs.
- When a customer needs higher limits after hitting 100% `Quota usage`, update their limits on `Quotas & Metering > Usage Limits` rather than from this monitoring view.

## Result Validation

| Check Item | Success Signal | If Abnormal |
| --- | --- | --- |
| Ranking metrics match dimension | Switching `AI accelerators`, `CPU`, or `Memory` updates both cards and ranking columns | Refresh the page and verify tenant limits under `Usage Limits` |
| Workloads and specs tabs synchronize | Tables and summary cards render cleanly under `All regions` | Check if conflicting region and accelerator filters return an empty intersection |

## FAQ

#### Customer Usage Remains Elevated After Instances Are Paused

**Symptom:**

A tenant paused workloads, yet their `Configured usage` in `Resource ranking` does not decrease.

**Possible Causes:**

- `Resource ranking` counts all non-deleted instances still holding quota, so paused containers still count toward configured usage.
- `Specification usage` counts running instances only, causing expected differences between the two tabs.

**Resolution:**

1. Open `Workloads & instances` and compare `Workloads` against `Running workloads` for that tenant.
2. Coordinate with the tenant to terminate idle paused workloads if capacity needs to be reclaimed.

#### Specification Usage Shows Zero Across All Cards

**Symptom:**

Opening `Specification usage` reports `0` for `Specifications in use` and `Running associated instances`.

**Possible Causes:**

- No instances tied to specs are currently in the running state within the filtered region.
- Workloads are still queued or stopped.

**Resolution:**

1. Reset the region filter to `All regions` to check platform-wide activity.
2. Check [Resource Monitoring](../resource/) to confirm whether clusters currently host scheduled running jobs.

## Notes

- Avoid exposing real tenant customer names or sensitive breakdown details when sharing monitoring screenshots externally.
- Perform quota edits or account enforcement actions from [Usage Limits](../../quotas-metering/usage-limits/).

## Next Steps

1. Go to [Usage Limits](../../quotas-metering/usage-limits/) to adjust tenant resource limits or inspect `Customer credits`.
2. Go to [Resource Monitoring](../resource/) to check whether heavy tenant consumers are saturating specific physical clusters.
