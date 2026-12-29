# Monitor Devices, Nodes, and Workloads

## Target Outcome

Check target NPU health and utilization against the actual hardware inventory and correlate abnormalities using node and instance records.

NPU means neural processing unit. Device utilization describes runtime load, not the card count requested by a workload or its tenant quota.

## Applicable Roles

- Platform Operator

## Before You Start

- Record the cluster, node, device, and workload names used during onboarding and deployment.
- Use one common time range for device, node, and workload comparisons.

## Entry

- **Role:** Operator
- **Menu:** On-Prem > Operations > Alert Events / Resource Monitoring / Customer Usage
- **Routes:** `/powerone/monitor/events`, `/powerone/monitor/resource`, `/powerone/monitor/customer`

## Steps

1. Open **Resource Monitoring > Overview** and filter by **All regions** and **All accelerator types** to review allocation rates, available margin, unavailable capacity, and **Cluster pressure ranking**.
2. Switch to **Object monitoring**, choose the target cluster and node in the left **Cluster directory**, review **Capacity**, and open the **Device metrics** tab to inspect hardware telemetry alongside the node table.
3. If cards drop or capacity saturates, open **Alert Events** to inspect the event calendar, incident duration, and bottom event table, and cross-check **Customer Usage** to pinpoint high-consumption tenants or running instances.
4. Correlate an abnormal device metric with its node, cluster jobs, and alert events before choosing a hardware, driver, quota, or application fix.

Align region and accelerator filters across Operations pages. `Alert Events` also offers calendar granularities (`Calendar` / `Weekdays` / `Months` / `Year`) and table date ranges; do not treat a live capacity snapshot without a time selector as historical incident evidence.

## Four-NPU Inspection Table

**Worked example:** This section retains a four-NPU example. Use these tiers only when the model, capacity, and scheduling topology support them; other environments use their actual device inventory and workload requirements.

| Check | Expected Result |
| --- | --- |
| Device count | All four cards are visible |
| Health state | No offline card, missing card, or persistent alert |
| Device usage | Matches the card count requested by running workloads |
| Node state | Ready, with metrics updating continuously |
| Workload state | No abnormal queueing or repeated failure |

## Completion Checklist

Check the results below; resolve failed items using the troubleshooting section before continuing.

| Check | Pass Criteria |
| --- | --- |
| 1 | The device’s node is recorded and instance or job details confirm resource allocations; aggregate charts do not replace per-instance evidence. |
| 2 | Allocated cards match the request and tenant usage stays within its resource limit; the limit need not equal current usage. |
| 3 | A single unhealthy card can be isolated without treating the entire cluster as unavailable. |

## Troubleshooting

| Symptom | Check First |
| --- | --- |
| Device metrics are empty | Monitoring agent, device plug-in, time range, cluster state, and device mapping |
| A card is idle while jobs wait | Requested specification, scheduler events, node labels, quota, and card health |
| Device, node, and workload totals differ | Region/zone scope, time range, update time, aggregation level, and collection delay |

## User Manual

- [Alert Events](/usermanual/ai-infra-on-prem/operator/monitoring/events/)
- [Resource Monitoring](/usermanual/ai-infra-on-prem/operator/monitoring/resource/)
- [Customer Usage](/usermanual/ai-infra-on-prem/operator/monitoring/customer/)
