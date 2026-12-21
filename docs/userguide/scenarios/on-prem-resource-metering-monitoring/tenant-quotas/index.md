# Configure Tenant NPU Quota

## Target Outcome

The tenant can request approved NPU plans without exceeding its authorized limit in the actual resource pool.

Resource limits cap tenant resource quantities (CPU, memory, accelerator), while customer credits govern pay-as-you-go metering and settlement. Setting a card limit does not reserve that many physical cards.

An operator authorized to maintain tenant limits performs this page’s changes. Users verify their own available scope; this workflow does not authorize changes to other tenants or platform defaults.

## Applicable Roles

- Platform Operator

## Before You Start

- Confirm actual total capacity, current allocations, and whether quota is counted by card or specification.
- Define the tenant's required workload tiers and maximum concurrent resource use.

## Entry

- **Role:** Operator
- **Menu:** On-Prem > Quotas & Metering > Usage Limits
- **User manual:** [Usage Limits](../../../../usermanual/ai-infra-on-prem/operator/quotas-metering/usage-limits/)

## Steps

1. Open **Usage Limits**, select the target tenant, and select **Search**. Expand the tenant row to inspect the `Resource Limits` and `credits` tabs for current limits, available balance, and monthly spend.
2. Select the page-header **Resource Limits** button and switch to **Allocate Resource Limits**. Verify the target in **Select Tenant** again; do not accidentally modify **Default Resource Limits**, which affects tenants without individual settings.
3. In **Accelerator**, select the matching category and enter the approved **Allocate resource** amount in **AI card(s)** (or match the corresponding metric key if configured per specification metric). A four-card workload also requires a matching specification and schedulable capacity, not quota alone.
4. Select **Confirm**, expand the tenant row to read back the result, and check used resources with an approved test workload.
5. For tenants billed via credits, open the expanded **credits** tab to review **Customer Available Balance**, **Last Month Spend**, and **Current Month Spend**; after internal approval, click **Adjust** to submit credit changes.

![Tenant resource limits](./images/usage-limits-usage-limits.png)


## Quota Strategy

**Example scope:** The four-card pool and four-card workload below are quantity examples; set limits from physical capacity and approved requirements.

- With only four physical cards, avoid granting multiple tenants a simultaneous guaranteed four-card allocation.
- A four-card flavor and a tenant limit of four are separate requirements; both must pass.
- Reserve operational capacity when the cards should not be occupied permanently.

## Completion Checklist

Check the results below; resolve failed items using the troubleshooting section before continuing.

| Check | Pass Criteria |
| --- | --- |
| 1 | Tenant quota is updated. |
| 2 | Authorized NPU flavors are selectable. |
| 3 | Read-back results of `Resource Limits` and `credits` have been recorded, and the test workload’s actual state and feedback have been checked. |

## Troubleshooting

| Symptom | Check First |
| --- | --- |
| Quota looks sufficient but creation fails | Specification availability, tenant credits, capacity, and current workloads |
| Quota does not recover after release | Instance final state, metering delay, and stale allocation |
| The target flavor is not selectable after the change | Enabled specification, cluster association, region/zone scope, tenant credits, and current card capacity |

## User Manual

For operator-side verification, use [Monthly Usage](../../../../usermanual/ai-infra-on-prem/operator/quotas-metering/monthly-usage/) and its `Usage Details` tab.
