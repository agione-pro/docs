# Resource Monitoring

::: info Document Information
Version: v1.0
Updated: 2026-12-18
:::

## Feature Overview

| Item | Content |
| --- | --- |
| Applicable Role | Operator |
| Navigation Path | On-Prem > Operations > Resource Monitoring |
| Page Route | `/powerone/monitor/resource` |
| Managed Object | Cluster and node AI accelerator, CPU, memory, and ephemeral storage capacities, allocation rates, and device metrics |

#### Beginner Explanation

Resource Monitoring answers two operational questions: how much compute is managed, allocated, and available across regions and accelerator types (`Overview`), and how capacity and hardware telemetry look on each physical cluster and node (`Object monitoring`).

#### Terms Quick Reference

| Term | Description |
| --- | --- |
| Managed capacity | Total physical capacity reported by onboarded clusters and nodes, including serviceable and unavailable capacity. |
| Serviceable capacity | Healthy capacity currently eligible to receive scheduled workloads. |
| Allocated | Resources currently allocated to running model deployments, online IDEs, or runtime instances. |
| Available | Remaining capacity within `Serviceable capacity` that can still be scheduled to new workloads. |

## Prerequisites

1. The current account has permission to access `On-Prem > Operations > Resource Monitoring`.
2. At least one cluster has been onboarded under `On-Prem > Resource Pools > Clusters` and its node telemetry agent is reporting normally.

## Page Description

The top bar provides a toggle between `Overview` and `Object monitoring`, alongside `All regions` and `All accelerator types` filter dropdowns.

### Overview View

`Overview` stacks four global capacity cards (`AI accelerators`, `CPU`, `Memory`, and `Node ephemeral storage`), the `Accelerator capacity & allocation` chart, and the `Cluster pressure ranking` table. Each resource card breaks down `Allocation`, `Managed capacity`, `Allocated`, `Available`, `Unavailable capacity`, and `Serviceable capacity`.

![Resource Monitoring Overview: global capacity cards and cluster pressure ranking](./images/resource-monitoring-overview.png)

The figure shows the `Overview` view of Resource Monitoring, presenting global capacity and allocation cards, accelerator breakdown, and cluster pressure ranking.

### Object Monitoring View

Switching to `Object monitoring` displays the region-grouped `Cluster directory` on the left (supporting `All clusters`, specific clusters, or individual nodes), `Capacity` and `Device metrics` sub-views on the top right, and a detailed capacity table below (`Name`, `Status`, `Managed total`, `Available`, `Allocation`, `Actions`).

![Resource Monitoring Object monitoring: cluster directory, capacity summary, and node metrics](./images/resource-monitoring-object.png)

The figure shows the `Object monitoring` view of Resource Monitoring, including the cluster directory on the left, capacity cards, and the node allocation table below.

## Main Operations

### Assess Global Watermarks and Cluster Pressure in Overview

1. Go to `On-Prem > Operations > Resource Monitoring` and verify `Overview` is active.
2. Select a specific region or accelerator type from the top-right dropdowns if needed, or keep `All regions` and `All accelerator types`.
3. Check `Allocation`, `Unavailable capacity`, and `Available` across the `AI accelerators`, `CPU`, `Memory`, and `Node ephemeral storage` cards.
4. Review the `Accelerator capacity & allocation` summary (accelerator type counts, clusters, and nodes).
5. Use `Cluster pressure ranking` (`Resource cluster`, `Allocated`, `Available`, `Allocation`, `CPU utilization`, `Scheduled jobs`, `Actions`) to identify heavily loaded clusters and inspect details.

### Drill Into Cluster Capacity and Device Metrics in Object Monitoring

1. Switch to the `Object monitoring` view at the top of the page.
2. Select a cluster card or expand its nodes in the left `Cluster directory`.
3. Inspect `Capacity` on the right for accelerator, CPU, and memory allocations, then switch to `Device metrics` to review hardware-level telemetry.
4. Check `Name`, `Status`, `Managed total`, `Available`, and `Allocation` in the object table below, using `Actions` when further drill-down is needed.

## Parameter Quick Reference

### Query and Filters

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| View switcher | Yes | Segmented tabs | `Overview` | Switches between `Overview` and `Object monitoring`. |
| Region filter | No | Dropdown | `All regions` | Scopes metrics and the cluster directory to a region. |
| Accelerator type filter | No | Dropdown | `All accelerator types` | Scopes accelerator capacity and allocation statistics by card model. |
| Directory selection | No | Tree selector | `All clusters` | Selects all clusters, a single cluster, or a node under `Object monitoring`. |

### Existing Fields

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Resource cluster | — | Read-only text | `<cluster-name>` | Name of the physical cluster participating in scheduling. |
| Allocated | — | Read-only numeric | `13 AI card(s)` | Capacity currently consumed by active workloads. |
| Available | — | Read-only numeric | `3 AI card(s)` | Healthy remaining capacity available for new scheduling. |
| Allocation | — | Read-only percentage | `81.25%` | Ratio of allocated capacity to serviceable capacity. |
| CPU utilization | — | Read-only percentage | `<percent>` | Current actual CPU utilization level on the cluster. |
| Scheduled jobs | — | Read-only count | `<count>` | Number of active workloads currently scheduled on the cluster. |
| Name | — | Read-only text | `<node-name>` | Cluster or node identifier shown in Object monitoring. |
| Status | — | Read-only badge | `Normal` | Current health and online state of the object. |
| Managed total | — | Read-only numeric | `16 AI card(s)` | Total managed physical capacity on the cluster or node. |
| Actions | — | Action entry | `Details` | Entry point to inspect detailed object information. |

## Pitfalls

- `Allocation` is calculated against `Serviceable capacity` rather than `Managed capacity`; when faulty cards or offline nodes raise `Unavailable capacity`, the allocation percentage rises even if workload count stays constant.
- To view per-card temperature, VRAM, or utilization charts under `Object monitoring`, select a specific node on the left and switch to the `Device metrics` tab.

## Result Validation

| Check Item | Success Signal | If Abnormal |
| --- | --- | --- |
| Overview cards load | All four resource cards display valid values and `Allocated + Available = Serviceable capacity` | Refresh the page and verify telemetry switches under `System Setting` |
| Object monitoring synchronization | Selecting a cluster or node updates right-hand capacity metrics and the detail table | Verify cluster online status and check telemetry agents under `Clusters` |

## FAQ

#### Overview Shows Available Accelerators Yet New Deployments Fail Scheduling

**Symptom:**

`Overview` shows remaining `Available` accelerators globally, but submitting a new model deployment or runtime fails due to insufficient resources.

**Possible Causes:**

- Available cards are fragmented across separate clusters or mismatched card types, so no single cluster meets the requested card count.
- A cluster has reached the `Resource scheduling threshold` or `Ephemeral storage scheduling threshold` configured in `System Setting`.

**Resolution:**

1. Switch to `Object monitoring` and inspect per-cluster and per-node `Available` counts.
2. Check scheduling thresholds under `System Setting > Job scheduling and resource governance`, or release idle workloads on congested clusters.

#### Device Metrics Tab Shows No Hardware Charts

**Symptom:**

Switching to `Device metrics` under `Object monitoring` renders an empty chart area or missing metrics.

**Possible Causes:**

- Target cluster metric ingestion is not enabled for those telemetry keys.
- The node collector agent is disconnected or still in its initial reporting window.

**Resolution:**

1. Verify `Stored monitoring metrics` (such as `xpu_util` and `xpu_mem_util`) under `System Setting > Cluster monitoring metrics`.
2. Return to `Clusters` to verify node health and monitoring collector status.

## Notes

- Changes to stored monitoring metrics apply to future collection intervals and do not backfill historical charts.
- Avoid exposing internal IP addresses or private host identifiers when sharing monitoring screenshots externally.

## Next Steps

1. Go to [Customer Usage](../customer/) to analyze tenant-level and specification-level resource consumption.
2. Go to [Alert Events](../events/) to verify whether congested clusters or unavailable capacity triggered alerts.
