# Maintain Accelerator Models

## Target Outcome

Define the NPU model once with the correct vendor, model identifier, memory, and resource key so specifications and monitoring use the same identity.

NPU means neural processing unit. A resource key is the name used in cluster resource reporting and workload requests; a model record is not an installed-card count.

## Applicable Roles

- Platform Operator

## Before You Start

- Record the exact model and per-card memory reported by the target physical NPU cards.
- Confirm that no existing entry already represents the same model.

## Entry

- **Role:** Operator
- **Menu:** On-Prem > Resource Pools > Accelerators
- **Route:** `/powerone/resourcepool/accelerators`

## Steps

1. Filter by the target NPU vendor.
2. Find the actual model and verify its family, memory, and adaptation state.
3. If it is missing, click **New Accelerator** (or click **Accelerator Examples** in the header to import a built-in example and verify) and enter the hardware information and the Kubernetes resource name.
4. If a similar model already exists and only a few fields differ (for example the same series with different memory), hover over that model card and use **"New from this"** to pre-fill the dialog, then edit only the differing fields. See the user manual section **New From This Accelerator**.
5. Associate the model with the metric used by the cluster device plugin. Existing metrics are maintained in the **Specification Metrics** panel of **[Resource Pools > Resource Specs](../../../../usermanual/ai-infra-on-prem/operator/resource-pools/resource-specs/)**, not in a separate left-navigation page.
6. Save and verify the expected managed state.
7. Before using the model in specifications, frames, or model deployments, confirm that its vendor, model identifier, memory, and resource key match the values reported by the cluster device plug-in.

![Accelerator management](./images/accelerators-accelerators.png)

## Four-NPU Notes

**Worked example:** This section retains a four-NPU example. Use these tiers only when the model, capacity, and scheduling topology support them; other environments use their actual device inventory and workload requirements.

- This page defines the card model, not the installed quantity. The cluster reports the actual card count.
- All four cards of the same model should use the same resource key.
- Memory and model metadata affect flavor and deployment feasibility checks.

## Completion Checklist

Check the results below; resolve failed items using the troubleshooting section before continuing.

| Check | Pass Criteria |
| --- | --- |
| 1 | The NPU model is visible. |
| 2 | Its adaptation state and metric association are correct. |
| 3 | The resource key matches the cluster. |

## Troubleshooting

| Symptom | Check First |
| --- | --- |
| The model is unavailable in a specification | Accelerator status, model identifier, and vendor mapping |
| Monitoring cannot match the device | Whether the cluster-reported model matches this entry exactly |
| A downstream specification cannot use the accelerator | Managed/adaptation state, metric association, resource key, and cluster visibility |

## User Manual

[Accelerators](/usermanual/ai-infra-on-prem/operator/resource-pools/accelerators/)
