# Usage Limits

::: info Document Information
Version: v2.3
Updated: 2026-12-21
:::

## Feature Overview

| Item | Content |
| --- | --- |
| Applicable Role | Operator |
| Navigation Path | On-Prem > Quotas & Metering > Usage Limits |
| Page Route | `/powerone/quota-metric/credit` |
| Managed Object | Tenant, resource limits (CPU, memory, accelerator), and customer credits overview & adjustment |

#### Beginner Explanation

Usage limits act as a tenant resource boundary and credit summary sheet. Resource specifications define how much resource a single workload requests, while usage limits govern how much CPU, memory, and accelerator capacity a tenant can consume overall and display their current `Customer credits` balance and spend. Limits operate in two scopes: default scope applies to tenants without an individual setting, while selected-tenant scope applies only to tenants chosen in the dialog.

#### Terms Quick Reference
| Term | Description |
| --- | --- |
| Resource Limits | Limits tenant usage by resource category, such as CPU, memory, and accelerator. |
| Customer credits | Displays each tenant's available credits balance, last month spend, current month spend, and account opened time, with an `Adjust` entry when expanded. |
| Unlimited | Removes the fixed limit from a resource item and expands the available scope. |
| Default Resource Limits | Dialog tab applying to the default scope; has no `Select Tenant` field. |
| Allocate Resource Limits | Dialog tab that sets resource limits separately for the tenants chosen in `Select Tenant`. |

#### Recommended Operation Order

First confirm that the target tenant, resource category, and limit scope have passed internal approval. Maintain limits under Main Operations, check expanded `Resource Limits` and `credits` tabs, and proceed downstream.

#### First-Time User Notes

Separate the two entries: the header `Resource Limits` button opens the configuration dialog, while expanding a tenant row reveals its `Resource Limits` and `credits` tabs. Confirm the dialog tab name (`Default Resource Limits` vs `Allocate Resource Limits`) and `Select Tenant` before submitting.

## Prerequisites

1. The current account has operator permissions.
2. The correct region is selected.
3. The target tenant and resource categories have been confirmed.
4. Any quota or credit adjustment has passed internal approval, and the scope (default vs selected tenants) is explicit.

## Page Description

Use this page to maintain tenant resource limits and review `Customer credits`. The header `Resource Limits` button opens the configuration dialog, and expanding any tenant row displays detailed resource limits and credit balances.

![Usage Limits](./images/manual-usage-limits.png)

The figure shows Usage Limits: the header offers the `Resource Limits` button, the filter bar uses the `All Tenants` selector with `Search` and `Reset`, and the main table displays `Tenant Name / ID`, `Resource Limits`, and `Customer credits`.

The filter area is a tenant selector rather than a free-text input. It displays `All Tenants` when empty, turns selected tenants into removable tags, and refreshes via `Search` or clears via `Reset`.

The main table columns are `Tenant Name / ID`, `Resource Limits`, and `Customer credits`. Each row displays the expand arrow, tenant name/ID, three percentage-ring cards (`CPU`, `Memory`, `Accelerator`), and the right-hand `Customer credits` block (`Customer Available Balance`, `Last Month Spend`, `Current Month Spend`).

Expanding a tenant row shows the `Resource Limits` and `credits` tabs. `Resource Limits` is grouped into `General Resource Items` (`Memory`, `CPU`) and `Accelerator` (`Total`, `Other`), while switching to `credits` displays `Customer Available Balance`, `Last Month Spend`, `Current Month Spend`, `Account Opened`, and the `Adjust` button.

![Customer credits expanded area](./images/customer-credits-expanded.png)

The figure shows the expanded `credits` tab for a tenant row, displaying available balance, monthly spend figures, account open time, and the `Adjust` button.

## Main Operations

### Maintain Default Resource Limits

#### Applicable Scenarios

Use this when the default CPU, memory, and accelerator boundaries for tenants without an individual setting must change. The `Default Resource Limits` tab has no `Select Tenant` field, so the change applies to the default scope.

#### Steps

1. Go to `On-Prem > Quotas & Metering > Usage Limits`.
2. Click **"Resource Limits"** in the page header to open the same-named dialog.
3. Confirm that the dialog stays on the **"Default Resource Limits"** tab.
4. In the `General Resource Items` group, confirm that the `Resource` column shows `cpu` and `memory`, enter the amount in the `Allocate resource` input, and select the unit `vCPU` or `GiB` from the dropdown on the right. Click **"Reset"** at the row end to restore the `Unlimited` placeholder.
5. In the `Accelerator` group, click the `Category` dropdown, search in the `Search options` field, and select a category.

![Resource Limits dialog, Default Resource Limits tab](./images/resource-limits-default-dialog.png)

6. Enter the quantity in the `Allocate resource` input with the unit `AI card(s)`. For no limit, click the **"Unlimited"** capsule. When the row is already unlimited, it shows the `Unlimited` placeholder and the **"Reset"** button.
7. To add a row, click the full-width dashed `+` below the table. To remove a row, click the red trash icon in the `Operation` column of that row; the icon carries no text.
8. Click **"Confirm"** in the footer to submit this configuration, or **"Cancel"** to discard unsubmitted changes.

#### Result Validation

1. Reopen the `Default Resource Limits` tab of the `Resource Limits` dialog and check the amount, unit, and `Unlimited` state of every row.
2. Expand the `Resource Limits` tab of the target tenant row and check the `Resource Limits` values and progress bars of the `General Resource Items` and `Accelerator` groups.
3. Return to the list and check the `CPU`, `Memory`, and `Accelerator` cards in that row. Use the values shown when you reopen the dialog as the reference.

#### Notes

- The default scope affects every tenant without an individual setting. Confirm the change range before submitting.
- `Unlimited` expands the available resource scope and must not be used for real tenants without approval.
- Record the `Category` and amount of the row before removing it.
- `Confirm` is the only submit action of this configuration. Recheck `Category`, `Allocate resource`, and the unit row by row before clicking it.

### Allocate Resource Limits to Selected Tenants

#### Applicable Scenarios

Use this when one or several specific tenants need resource limits that deviate from the default. The `Allocate Resource Limits` tab has one more field than the default tab: `Select Tenant`.

#### Steps

1. Go to `On-Prem > Quotas & Metering > Usage Limits` and click **"Resource Limits"** in the page header.
2. Switch to the **"Allocate Resource Limits"** tab.
3. Click the `Select Tenant` dropdown and select the target tenants.
4. Following step 4 of "Maintain Default Resource Limits", set the `Allocate resource` value and unit for `cpu` and `memory` in `General Resource Items`.
5. In the `Accelerator` group, click the `Category` dropdown, search in `Search options`, and select a category (such as managed accelerator metrics `nvidia-a10040g`, `nvidia-a1024g`, `nvidia-v10032g`, or `other_gpus`).

![Resource Limits dialog, Allocate Resource Limits tab](./images/resource-limits-allocate-dialog.png)

6. Enter the quantity in the `Allocate resource` input with the unit `AI card(s)`. In the empty state the input shows the placeholder `Please enter content`, and the **"Unlimited"** capsule is on the right.
7. Use the full-width dashed `+` to add accelerator rows, and the red trash icon at the row end to remove one.
8. Click **"Confirm"** in the footer to submit, or **"Cancel"** to discard changes.

#### Result Validation

1. Expand the `Resource Limits` tab of that tenant row and check whether `Resource` and `Resource Limits` in the `General Resource Items` and `Accelerator` groups equal the values just submitted.
2. Return to the list and check whether the `CPU`, `Memory`, and `Accelerator` cards in that row reflect the new limits.
3. Reopen the `Allocate Resource Limits` tab and confirm that `Select Tenant` still points to the target tenants and that every row reads back correctly.

#### Notes

- Before submitting, confirm that `Select Tenant` hits the target tenants. Selecting the wrong tenant writes the limits to a non-target object.
- The default tab and the allocate tab have different scopes. Do not submit the same configuration across tabs twice.
- `Category` and `Allocate resource` take effect as a pair on an accelerator row. Selecting only a category leaves the row in its placeholder state.
- The risks of removing a row and of `Unlimited` are the same as in the default scope. Check each item against the Notes of "Maintain Default Resource Limits".

### View and Adjust Customer credits

#### Applicable Scenarios

Use this when checking a tenant's `Customer Available Balance`, `Last Month Spend`, `Current Month Spend`, and `Account Opened` time, or executing an approved balance adjustment.

#### Steps

1. Go to `On-Prem > Quotas & Metering > Usage Limits`, select the target tenant under `All Tenants`, and click `Search`.
2. Review the summary block under `Customer credits` (`Customer Available Balance`, `Last Month Spend`, `Current Month Spend`) in the main table.
3. Click the row expand icon and switch to the `credits` tab.
4. Check `Account Opened` and the spend figures. For an approved adjustment, click **Adjust** to open `Adjust Customer credits`.
5. Verify `Tenant Name` and `Tenant ID`. Under `Adjustment Mode`, select `Increase` or `Decrease`. Enter the `Adjustment Amount` in credits and add a `Note` if needed.
6. Click `Confirm` only after checking the tenant, direction, and amount against the approval. Click `Cancel` to close without submitting.

#### Result Validation

1. The metrics inside the expanded `credits` tab match the summary shown in the `Customer credits` column.
2. Refreshing after an adjustment updates `Customer Available Balance`.

#### Notes

- Submitting the adjustment affects the tenant's spendable credit balance for metered workloads. Obtain internal approval before submitting.
- Cross-check granular charges under `Monthly Metering > Usage Details`.

## Parameter Quick Reference

### Query and Filters

The query group lists the real controls of the page filter area. "As needed" describes how the control is used, not a backend required rule; "—" means this page does not specify an example.

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| All Tenants | No | Selector placeholder | `All Tenants` | Placeholder of the tenant selector when nothing is selected. Each selection becomes a removable tag with `×`. Area: Filter area. |
| Reset (filter area) | No | Query action | `Reset` | Restores the filter condition. Area: Filter area. |
| General Resource Items | — | Group title | `General Resource Items` | Group that holds CPU and memory in the expanded area and in the resource limits dialog. Area: Expanded area, Resource Limits dialog. |

### Existing Fields

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Tenant Name / ID | Depends on operation | Main table column / system-generated | `tenant-demo` | Locates the target tenant. Do not write real tenant names or tenant IDs in documentation or screenshots. Area: Main table. |
| Resource Limits | Depends on operation | Header button / main table column / expanded tab | `CPU 0 vCPU / Unlimited` | Opens the resource limits dialog and shows tenant resource limits in the main table and expanded area. Area: Header, main table, expanded area. |
| Customer credits | — | Main table column / expanded tab | `100.00 credits` | Displays customer balance and spend summaries in the main table, plus `Account Opened` and `Adjust` in the expanded tab. Area: Main table, expanded area. |
| Search | No | Query action | `Search` | Refreshes the tenant list with the current filter condition. Area: Filter area. |
| Accelerator | — | Group title | `Accelerator` | Group that holds accelerator resource items in the expanded area and in the resource limits dialog. Area: Expanded area, Resource Limits dialog. |
| Resource | — | Expanded column | `Memory`, `CPU`, `Total`, `Other` | Resource item names shown in the `Resource Limits` expanded tab. Area: Expanded area. |
| Resource Limits (expanded column) | Depends on operation | Quantity / capacity | `0 GiB / Unlimited` | Current limit and usage shown in the expanded area. Area: Expanded area. |
| Customer Available Balance / Last Month Spend / Current Month Spend | — | Read-only metrics | `100.00 credits` | Displays remaining credits balance and spend across periods. Area: Main table, expanded `credits` tab. |
| Adjust | No | Action button | `Adjust` | Entry at top right of the expanded `credits` tab to adjust credits. Area: Expanded `credits` tab. |
| Select Tenant | Yes (allocate tab) | Dropdown select | `Select Tenant` | Target object field of the `Allocate Resource Limits` tab. Area: Resource Limits dialog. |
| Category | Yes (accelerator row) | Dropdown select | `<accelerator category>` | Category of an accelerator resource row. The dropdown panel supports `Search options`. Do not write real internal resource keys in documentation. Area: Resource Limits dialog. |
| Allocate resource | Depends on operation | Quantity / capacity | `100` | Amount allowed for the current category or resource item. Area: Resource Limits dialog. |
| Unit | Depends on operation | Dropdown / suffix | `vCPU`, `GiB`, `AI card(s)` | Unit shown with the amount input, which varies by resource item. Area: Resource Limits dialog. |
| Unlimited | No | Quick action | `Unlimited` | Capsule button that sets the row to unlimited. When the row is already unlimited, the input shows the `Unlimited` placeholder. Area: Resource Limits dialog. |
| Reset (in-row) | No | Quick action | `Reset` | Restores the amount of the row to the `Unlimited` placeholder. Area: Resource Limits dialog. |
| `+` | No | Configuration action | `+` | Full-width dashed button that adds an accelerator limit configuration row. The button carries no text. Area: Resource Limits dialog. |
| Trash icon | No | High-risk action | — | Delete icon in the `Operation` or `Actions` column at the row end, with no text. Area: Resource Limits dialog. |
| Cancel | No | Safe exit | `Cancel` | Discards unsubmitted changes inside the dialog. Area: Resource Limits dialog. |
| Confirm | Yes (final submit) | High-risk final action | `Confirm` | Submits the current configuration in the dialog. Area: Resource Limits dialog. |


## Pitfalls

- `Confirm` is a high-risk final action and may immediately change the tenant's available resource scope.
- The trash icon at the row end carries no text. A misclick removes the whole configuration row and may leave an accelerator category without the expected limit.
- `Unlimited` expands the available resource scope and must not be used for real tenants without approval.
- Sufficient resource limits do not guarantee that the underlying cluster has idle capacity. Also check resource specifications, cluster capacity, and scheduling status.
- The percentages in the expanded area and the main table only express usage relative to the limit, not the underlying capacity.
- The header button and the expanded tab share the name `Resource Limits` but are different entries; confirm whether you are in the dialog or expanded row.
- Do not write real tenant IDs, tenant names, internal resource keys, accounts, secrets, tokens, or internal test parameters.

## Result Validation

| Check Item | Success Signal | If Abnormal |
| --- | --- | --- |
| Page entry | Usage Limits opens with the `Resource Limits` header button, plus `Resource Limits` and `Customer credits` columns | Check the menu permission and operator permission of the current account |
| Tenant location | The main table shows the target tenant row after a tag is selected in the tenant selector | Click `Reset` to restore the condition, then confirm the tenant name and tenant ID |
| Configuration read-back | After reopening the dialog, the row set, amounts, units, and `Unlimited` states match the submission | Confirm the tab used at submit time and the `Select Tenant` value, and resubmit if needed |
| Usage & credits view | Expanded `Resource Limits` and `credits` tabs match the summary metrics in the main table | Use the dialog read-back and billing statements as the reference |

## FAQ

#### No Records on Usage Limits

**Symptom:**

The page opens, but lists or statistics are empty.

**Possible Causes:**

- Filters are too narrow.
- Source records are not generated.
- The role cannot see them.

**Solution:**

1. Reset filters
2. Verify the source job or metering cycle
3. Check business identity and tenant scope.

#### Usage Limits Shows the Wrong Scope

**Symptom:**

The data shown does not belong to the expected tenant or specification.

**Possible Causes:**

- The tenant selector still points to the previous tag.
- The wrong tab was used in the dialog, so the change applied to the default scope.
- Object ownership changed.

**Solution:**

1. Select the tenant again and click `Search`
2. Check the current tab name and `Select Tenant`
3. Confirm the current ownership in the two expanded tabs.

#### Usage Limits Is Delayed

**Symptom:**

A source operation completed, but its record is not visible.

**Possible Causes:**

- Aggregation is not complete.
- The page is cached.
- Source state is still processing.

**Solution:**

1. Verify source state
2. Wait one aggregation cycle and refresh
3. Inspect the processing task if the delay persists.

#### Details or Download Is Unavailable

**Symptom:**

The details, expand, or download entry is disabled.

**Possible Causes:**

- The record does not support the action.
- Role permission is insufficient.
- The file is not generated.

**Solution:**

1. Select an eligible record
2. Check role permission

#### Summary and Details Do Not Match

**Symptom:**

The resource cards or expanded values differ from the total of the drawer records.

**Possible Causes:**

- Periods differ.
- Values are rounded.
- Some records are still processing.

**Solution:**

1. Align the period and time zone
2. Compare record by record per `Resource Specification`
3. Wait for pending records to settle and check again.

## Notes

- Usage limits directly affect the tenant's available resource scope. Before real changes, confirm the tenant, the resource category or specification, and the scope used by this change.
- `Confirm`, the trash icon at the row end, and `Unlimited` all require explicit risk warnings.
- The two dialog tabs have different scopes: `Default Resource Limits` has no `Select Tenant` field, whereas `Allocate Resource Limits` applies only to the selected tenants.
- Do not write real tenant IDs, tenant names, internal resource keys, test parameters, accounts, secrets, or tokens in documentation, screenshots, or tickets.
- Sanitize tenant and resource identifiers before exporting or copying page information.

## Next Steps

1. After changing real resource limits or customer credits, return to the user side to confirm available resources and balances.
2. Use [Monthly Metering](../monthly-usage/) to verify subsequent metered resource usage.
3. Combine resource pool pages and [Operations Monitoring](../../monitoring/resource/) to troubleshoot capacity shortages or queued workloads.
4. Include limit and credit adjustment records in internal change or audit processes.
