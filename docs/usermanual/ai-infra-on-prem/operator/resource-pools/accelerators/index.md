# Accelerators

::: info Document Information
Version: v2.2
Updated: 2026-12-21
:::

## Feature Overview

| Item | Content |
| --- | --- |
| Applicable Role | Operator |
| Navigation Path | On-Prem > Resource Pools > Accelerators |
| Page Route | `/powerone/resourcepool/accelerators` |
| Managed Object | Accelerator vendors, architectures, series, models, device memory, compute information, specification metrics, accelerator examples, and managed state |

#### Beginner Explanation

- **Accelerator model** is like a hardware identity card. It tells the platform whether this is A100, H100, Ascend 910B, or another model.
- **Specification metric** is like a scheduling label. It determines which resource key Kubernetes uses to request the corresponding accelerator.
- **selector-key** filters cluster nodes and identifies device types. Only one specification metric in a specification may carry a `selector-key`; incorrect configuration affects scheduling and monitoring matching.
- **Adapted** means the accelerator already has bound specification metrics.
- **Managed** means the bound specification metrics are used by at least one resource specification; **Not adapted** models can be maintained as hardware information first, but cannot be opened directly for scheduling.

#### Terms Quick Reference
| Term | Description |
| --- | --- |
| Accelerator Vendor | Accelerator manufacturer, such as NVIDIA, Huawei, AMD, or Intel. |
| Model | Specific accelerator model, such as A100, H100, or Ascend 910B. |
| Architecture | Hardware architecture or generation under the same vendor, such as Ampere or Hopper. |

#### Recommended Operation Order

1. Confirm the accelerator vendors, models, memory, and Kubernetes resource keys actually present in the cluster.
2. If you want to prepare an existing specification metric beforehand, check the `Specification Metrics` list in the `Specification group navigation` panel on `Resource Pools > Resource Specs`; alternatively, choose `Create accelerator spec metric` directly inside the Add/Edit Accelerator dialog.
3. Enter `On-Prem > Resource Pools > Accelerators` to create a model via **"New Accelerator"** (either manually or via batch import from **Accelerator examples**), edit an existing model, or copy one with **"New from this"**.
4. Link or create the correct specification metric for each adapted accelerator model.
5. Reference the metric in a resource specification and verify scheduling, monitoring, and deployment template matching with a test deployment.

#### First-Time User Notes

Confirm that the task involves accelerator vendors, architectures, series, models, device memory, compute information, specification metrics, and managed state, and then follow the recommended order. If fields or state differ from expectations, check prerequisites before continuing downstream.

## Prerequisites

1. The current account has operator permissions and can enter `On-Prem > Resource Pools > Accelerators`.
2. The target accelerator vendor, model, architecture, series, single-card memory capacity, and compute capability have been confirmed.
3. Kubernetes resource key (`k8s-key`) and `selector-key` have been confirmed to match actual cluster-reported labels.
4. Confirm whether to reuse an existing metric in `Resource Pools > Resource Specs` or create a new accelerator specification metric inside the dialog.
5. Before editing or deleting a model, confirm which resource specifications, cluster configurations, and scheduling rules reference it.

## Page Description

Use this page to view, maintain, and batch import/export accelerator vendors, architectures, series, models, device memory, compute capability, specification metrics, and managed state.

![Accelerators](./images/manual-accelerators.png)

The figure shows the Accelerators page with status statistics at the top, dynamic vendor filter pills with counts, and collapsible vendor/architecture groups containing accelerator model cards below.

#### Vendor and Status Filters

| Area | Description |
| --- | --- |
| Status Statistics | Displays counts of Managed, Adapted, Unmanaged, and Unadapted models. Hovering `?` shows exact definitions: **Adapted** means bound specification metrics exist; **Managed** means the bound metrics are used by at least one specification. |
| Vendor Filter | Dynamically aggregates vendor pills with item counts based on accelerators currently recorded in the list (for example, `All`, `NVIDIA`). |
| Model Card | Displays vendor icon/abbreviation, model, `Series`, `Memory <N>GB` (displayed in `GB` on the card), `CC <value>` (hidden when blank), status badge (`● Managed` / `◐ Adapted, Unmanaged` / `○ Unadapted`), and per-precision peak compute rows (`TFLOPS`). |
| Operation Entry | **"New Accelerator"** in the top-right opens the create dialog; clicking the **Import/Export** icon button to its left opens a menu with **`Import`** (opens the **Import Configuration Data** dialog) and **`Export`**. Hovering a model card reveals circular **Edit / Copy / Delete** buttons (tooltips: **"Edit"**, **"New from this"**, and **"Delete"**). Confirm the scope and impact before executing write actions. |

## Main Operations

### Add Accelerator

#### Applicable Scenarios

Before a new hardware model is used on the platform, accelerator basic information must be maintained. To update an existing model, use **Edit Accelerator** below; to migrate exported JSON data in bulk, use **Batch Import and Export Configuration**.

#### Steps

1. Go to `On-Prem > Resource Pools > Accelerators` and click **"New Accelerator"** in the top-right corner to open the **New Accelerator** dialog.
2. **Option A (Quick entry from Accelerator examples)**: Click the header link **"We have provided common accelerator data for convenient entry ↗"** to open **Accelerator examples** (`/powerone/resourcepool/accelerator/templates`, with preset hardware entries across NVIDIA, Huawei, etc.). Filter by vendor or search by vendor/architecture/series/model, use **Select all**, **Select group**, or **Collapse All**, select desired cards, and click **"Import selected examples"**. Sample data is for reference only; verify values and bind specification metrics after import.

![Accelerator examples](./images/accelerator-examples.png)

The figure shows the **Accelerator examples** page (`/powerone/resourcepool/accelerator/templates`), supporting vendor filters, search, group or bulk selection, and **Import selected examples**.

3. **Option B (Manual entry)**: Enter Vendor, Architecture, Series, and Model as text, set **`Memory (GB)`** (defaults to `80`, displayed with a `GiB` unit badge and `-` / `+` steppers), and optionally fill Compute Capability (`e.g. 8.0 / 9.0`; leave blank if not applicable).
4. Under **Compute profile**, click **Add profile** to add one or more precision rows (select a **Precision mode** from the dropdown and enter **Peak compute (TFLOPS)**, initially `0`); under **Icon**, click **Upload logo** to upload a custom image if needed.
5. Choose **Adaptation Status** (**Adapted** or **Not adapted**). When **Adapted** is selected, configure **Spec metric source**:
   - **Link existing spec metric**: Pick a metric from the **Accelerator Spec Metric** dropdown (items display as `<name> · <unit> / <k8s-key> / <selector-key>` with an **In use** tag when referenced).
   - **Create accelerator spec metric**: Fill **Metric name** (`e.g. NVIDIA H200 SXM 141GB`), verify **Unit** (defaults to `AI card(s)`), and select or verify cluster-reported **k8s-key** (must match the K8S pod limit field, e.g. `nvidia.com/gpu`) and **selector-key** (filters cluster nodes; at most one metric with `selector-key` is allowed per specification, e.g. `nvidia.com/gpu.product`).
6. Before clicking **Save**, verify that the hardware model, memory capacity, and specification metric match actual cluster-reported values.

![New Accelerator dialog](./images/accelerators-create-browser.png)

The figure shows the **New Accelerator** dialog, including the header link to common accelerator examples, hardware fields, `Memory (GB)` stepper, compute profile rows, adaptation status, spec metric source options, and **Upload logo**.

#### Result Validation

- The new model card appears inside its architecture group, and the status statistics at the top of the page and the vendor filter counts increase accordingly.
- The card shows the saved series, memory (shown in `GB` on the card), and precision rows; reopen **Edit** to confirm the specification metric and adaptation state.

#### Notes

- Vendor, architecture, series, and model are free-text fields, so a different spelling of the same hardware creates a separate model record; keep the naming consistent with what the cluster device plug-in reports.
- Note that the field label reads **`Memory (GB)`** while the input unit shows **`GiB`** and the card shows **`GB`**; confirm the capacity unit against node hardware.
- The accelerator specification metric decides whether resource specifications and monitoring can match devices reported by the cluster.

### Edit Accelerator

#### Applicable Scenarios

Edit an accelerator model already recorded in the platform to correct or supplement its series, model spelling, memory, compute capability, precision rows, adaptation status, or linked/new specification metric.

#### Steps

1. Go to `On-Prem > Resource Pools > Accelerators` and locate the target model card inside its architecture group.
2. Hover over the card and click the leftmost circular **Edit** button (tooltip: **"Edit"**) to open the **Edit Accelerator** dialog (unlike Create/Copy, Edit does not show the quick-entry examples link in the header).
3. The dialog is pre-filled with the model's current Vendor, Architecture, Series, Model, `Memory (GB)` (`GiB` inside input), Compute Capability, Compute profile rows, Adaptation Status, Spec metric source, Accelerator Spec Metric, and Icon.
4. Modify only the fields that need updates: add a precision row with **Add profile** or remove one with the red trash button; switch the linked metric or choose **Create accelerator spec metric** to enter a new `Metric name`, `Unit`, `k8s-key`, and `selector-key`.
5. Before clicking **Save**, verify that the edited model, memory, and specification metric still match the values reported by the cluster device plug-in. Click **Cancel** to discard changes.

![Edit Accelerator dialog: vendor, architecture, series, model, memory, compute capability, precision compute rows, adaptation status, spec metric source and metric, and upload logo](./images/accelerators-edit-dialog.png)

The figure shows the **Edit Accelerator** dialog opened from a model card, pre-filled with the existing hardware details, precision compute rows, and linked specification metric.

#### Result Validation

- The model card reflects the saved series, memory (`GB`), compute capability (`CC`), and precision rows.
- Status statistics at the top of the page update if the adaptation status or specification metric changed.

#### Notes

- **Edit** changes the current model record directly, unlike **"New from this"**, which creates a separate record.
- Confirm downstream specifications and templates before saving changes to model identifiers, memory, or specification metrics.

### New From This Accelerator

#### Applicable Scenarios

When a new model differs from an existing one by only a few fields (for example, same series with different memory, or same architecture with a different model), use **"New from this"** to pre-fill fields from an existing model instead of re-entering everything from scratch.

#### Steps

1. Go to `On-Prem > Resource Pools > Accelerators` and locate the template model card inside its architecture group.
2. Hover over that card to reveal the **Edit**, **Copy**, and **Delete** buttons in the top-right corner; hovering the middle Copy button shows the **"New from this"** tooltip.
3. Click **"New from this"** to open the **New Accelerator** dialog (which retains the quick-entry examples header link), pre-filled with Vendor, Architecture, Series, Model, `Memory (GB)`, Compute Capability, precision rows, Adaptation Status, Spec metric source, Accelerator Spec Metric, and Icon from the source card.
4. Update the differing fields per **Add Accelerator**: change at least Model, and verify Series, Memory, precision rows, and specification metric.
5. Confirm every pre-filled value applies to the new hardware before clicking **Save**, or click **Cancel** to abort without saving.

![New from this entry](./images/accelerators-card-actions.png)

The figure shows the hover-state Edit, Copy, and Delete buttons on a model card, with the **"New from this"** tooltip displayed over the middle Copy button.

![New from this pre-filled dialog](./images/accelerators-copy-prefilled.png)

The figure shows the **New Accelerator** dialog opened via **"New from this"**, pre-filled with the source model's hardware properties, compute profile rows, and specification metric binding.

#### Result Validation

- Saving adds a new card inside the corresponding architecture group while leaving the source card intact.
- Status statistics at the top of the page and vendor filter counts increment accordingly.

#### Notes

- **"New from this"** creates a new record without altering the source model.
- Always update or re-bind the specification metric if the new card reports a different `k8s-key` or `selector-key`.

### Delete Accelerator

#### Applicable Scenarios

Delete accelerator basic information when a recorded model is retired, entered incorrectly, or duplicated, and is not referenced by resource-specification or cluster configurations.

#### Steps

1. Go to `On-Prem > Resource Pools > Accelerators`, locate the target model card inside its architecture group, and confirm its Vendor, Series, and Model on the card before deleting.
2. Hover over the card and click the red **Delete** button at the far right of the icon row.
3. In the **Delete Confirmation** dialog showing **`Delete accelerator <Model>?`** (only the model name appears in the prompt, not Vendor or Series), verify the model name and click **OK** (or click **Cancel** to abort).
4. Verify that the model card disappears from its architecture group and status/vendor counts decrease accordingly.

#### Result Validation

- The model card disappears from its architecture group, and status statistics and vendor filter counts decrease.
- Downstream resource specifications and deployment pages no longer reference the removed model.

#### Notes

- Delete is irreversible. Verify no clusters or resource specifications still reference the model first.
- To pause usage without removing hardware records, change **Adaptation Status** to **Not adapted** in **Edit** instead of deleting.
- After an accidental deletion, re-create the model via **New Accelerator**, **Accelerator examples**, **New from this**, or **Import**.

### Batch Import and Export Configuration

To migrate accelerator configurations across environments or import records in bulk, use the **Import/Export** icon button next to **New Accelerator**:

1. **Export**: Click the **Import/Export** icon button and choose **Export** from the dropdown menu to download the current configuration data.
2. **Import**: Choose **Import** from the dropdown menu to open the **Import Configuration Data** dialog:
   - **Method 1 (Upload Config File)**: Click or drag a `.zip` or `.json` file into the upload dropzone.
   - **Method 2 (Config Text Input)**: Paste a single JSON object, an array of records, or exported JSON data into the `config.json` editor.
3. Click **Precheck** at the bottom-right to scan and validate before confirming the import, or click **Cancel** to close.

![Import Configuration Data](./images/import-configuration-data.png)

The figure shows the **Import Configuration Data** dialog supporting `.zip` / `.json` file upload (Method 1) and `config.json` text input (Method 2) before running **Precheck**.

## Parameter Quick Reference

### Query and Filters

These are list-query controls. An em dash (`—`) means no separate required mark, type, or example is specified, not a backend rule.

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Vendor Filter | — | Filter pill | `All` / `NVIDIA` | Dynamically aggregates vendor filter pills with counts based on accelerators present in the list. |

### Configuration and Result Fields

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Vendor | Yes | Text | `NVIDIA` | Accelerator vendor. Enter as free text; keep consistent with the real hardware vendor. |
| Architecture | Yes | Text | `Ampere` | Accelerator architecture. Enter as free text; keep consistent with the real hardware architecture. |
| Series | Yes | Text | `A100` | Accelerator series. Enter as free text; keep consistent with vendor and model. |
| Model | Yes | Text | `A100 PCIe` | Accelerator model. Enter as free text; match the model actually reported by cluster nodes. |
| Memory (GB) | Yes | Number / capacity | `80` | Dialog label reads `Memory (GB)` while the input defaults to `80` with unit `GiB` (and card displays `GB`). Keep units consistent. |
| Compute Capability | Optional | Text | `8.0` | CUDA or hardware capability version (`e.g. 8.0 / 9.0`); leave blank when not applicable (`CC` badge hides on card). |
| Precision mode | Conditionally required | Dropdown / enum | `FP32` | Select from `FP32`, `TF32`, `FP16`, `BF16`, `INT8`, `FP64` inside each compute profile row. |
| Peak compute (TFLOPS) | Conditionally required | Number / capacity | `312` | Peak compute under the selected precision mode (defaults to `0`). Enter only confirmed hardware or public specs. |
| Adaptation Status | Yes | Segmented option | `Adapted` | Choose **Adapted** or **Not adapted**. Selecting **Adapted** reveals the **Spec metric source** section. |
| Spec metric source | Conditionally required | Segmented option | `Link existing spec metric` | Available when **Adapted** is selected: **Link existing spec metric** or **Create accelerator spec metric**. |
| Accelerator Spec Metric | Conditionally required | Dropdown | `nvidia-a1024g` | Shown under **Link existing spec metric**; lists `<name> · <unit> / <k8s-key> / <selector-key>` with an **In use** indicator. |
| Metric name | Conditionally required | Text | `NVIDIA H200 SXM 141GB` | Shown under **Create accelerator spec metric**; enter the new specification metric name. |
| Unit | Conditionally required | Text | `AI card(s)` | Shown under **Create accelerator spec metric**; pre-filled with `AI card(s)`. |
| k8s-key | Conditionally required | Dropdown | `nvidia.com/gpu` | Shown under **Create accelerator spec metric**; limits job resource usage and must match the K8S pod limit field. |
| selector-key | Conditionally required | Dropdown | `nvidia.com/gpu.product` | Shown under **Create accelerator spec metric**; filters cluster nodes. One specification can only have one metric with `selector-key`. |
| Icon | Optional | Image upload | — | Upload a custom icon via **Upload logo**; cards without a custom logo display vendor abbreviations. |
| Actions | System-generated | Action entry | `Edit` | Top-right **New Accelerator** and **Import/Export** (`Import` / `Export`), header link to **Accelerator examples**, plus per-card **Edit**, **New from this**, and **Delete**. |

## Pitfalls

- Creating or editing an accelerator affects resource specifications, scheduling identification, monitoring display, and end-user deployment template matching.
- Incorrect model names, memory capacities, `k8s-key`, or `selector-key` values may cause specifications to be unavailable, scheduling to fail, or monitoring to fail to match devices.
- Do not merge cards with similar display names but different Kubernetes resource keys into the same model.
- Verify `Memory (GB)` vs. `GiB` unit consistency against hardware specifications, as it affects VRAM estimation.
- **Delete Confirmation** displays only the model name (not Vendor or Series); always confirm the target card on the list first and check references before deleting.
- **"New from this"** inherits the source specification metric by default; re-bind or create a new metric if the new hardware uses different resource labels.
- Data on **Accelerator examples** is for reference only; verify memory/compute values and link specification metrics after import.

#### Configuration Rules and Impact

- **Resource key consistency**: The `k8s-key` in the accelerator metric must match the resource key actually reported by cluster nodes and Kubernetes pod limits.
- **selector-key uniqueness**: A single specification can only have one metric carrying a `selector-key`, matching node labels.
- **Naming stability**: Keep Vendor, Series, and Model consistent with hardware inventory, driver reporting, and monitoring collection.
- **Pre-management validation**: Bind the metric in a resource specification and validate scheduling and monitoring with a test deployment.
- **Template impact**: Memory capacity, compute capability, and adaptation status affect end-user deployment template recommendations and specification selection.

## Result Validation

| Check Item | Success Signal | If Abnormal |
| --- | --- | --- |
| Page entry | Accelerators opens with status statistics, vendor filters, and operation entries | Check Operator permission and whether the menu is available |
| Object record | Vendor, architecture, series, model, memory, compute (`TFLOPS`), `CC`, specification metric, and managed state appear accurately on the card or in **Edit** | Reset Vendor Filter to **All**, reopen **Edit**, and inspect validation prompts |
| State result | State after create, example import, **New from this**, edit, JSON import, or delete matches page feedback; deleted cards disappear and counts decrease | Check feedback prompts, dependencies, and specification references |
| Downstream use | Resource Specs and end-user Deployment Templates recognize and select the target accelerator | Verify Adaptation Status is **Adapted** and the bound metric is used by an active specification |

## FAQ

#### An Imported Accelerator Does Not Appear

**Symptom:**

After uploading a file or pasting JSON text in **Import Configuration Data**, the target accelerator does not appear in the list or **Precheck** reports issues.

**Possible Causes:**

- The uploaded file is not `.zip` or `.json`, or the `config.json` text is not valid JSON object/array syntax.
- **Precheck** was not run, or validation found missing required fields or conflicting identifiers.
- Active vendor filter pills hide the newly imported vendor.

**Resolution:**

1. Verify the file extension (`.zip` / `.json`) or JSON syntax in `config.json`, then click **Precheck** to review scan messages.
2. Reset the Vendor Filter bar to **All** to check newly imported cards.
3. Resolve naming or specification metric conflicts and retry the import.

#### The Operation Entry on Accelerators Is Unavailable

**Symptom:**

The **New Accelerator**, **New from this**, **Edit**, **Delete**, or **Import/Export** entry is hidden or disabled.

**Possible Causes:**

- Role permission is insufficient.
- the page is read-only.
- dependencies are not ready.

**Resolution:**

1. Confirm the current account carries `AIInfra-OnPrem - Operator` permissions.
2. Read the page message.
3. Complete dependency configuration first.

#### A Required Field on Accelerators Has No Options

**Symptom:**

The form opens, but **Precision mode**, **Accelerator Spec Metric**, **k8s-key**, or **selector-key** has no candidate options.

**Possible Causes:**

- No cluster is onboarded yet, or device plugins have not reported resource keys and node labels.
- No candidate specification metrics exist in `Resource Pools > Resource Specs`.
- Ownership or role visibility differs.

**Resolution:**

1. Check cluster status and node-reported accelerator labels in `Resource Pools > Clusters`.
2. If **Link existing spec metric** is empty, prepare metrics in `Resource Pools > Resource Specs` or switch to **Create accelerator spec metric**.
3. Confirm visibility and refresh the page before reopening the dialog.

#### Accelerators Has an Abnormal State After the Operation

**Symptom:**

A record exists after submission, but its badge remains `Adapted, Unmanaged` or `Unadapted`.

**Possible Causes:**

- **Adaptation Status** is still set to **Not adapted** with no specification metric bound.
- A metric is bound (`Adapted, Unmanaged`), but no resource specification in `Resource Pools > Resource Specs` references that metric yet (required for **Managed**).
- Background validation is still processing.

**Resolution:**

1. Open **Edit** on the card, confirm **Adaptation Status** is **Adapted**, and verify a valid specification metric is bound.
2. Go to `Resource Pools > Resource Specs` to create and enable a specification using that metric so the card becomes **Managed**.
3. Refresh the page and confirm the top status counters and card badge.

#### A Downstream Page Cannot Use Accelerators

**Symptom:**

The current page is normal, but a downstream page cannot select or associate the accelerator model or resource specification, or collect hardware metrics.

**Possible Causes:**

- The model is still `Adapted, Unmanaged` and has not been added to an enabled specification in `Resource Specs`.
- Downstream cache is stale.
- Model name mismatches device-plugin reporting, memory mixes `GB` and `GiB`, or `k8s-key`/`selector-key` is misbound.

**Resolution:**

1. Confirm the accelerator state is **Managed** and its specification in `Resource Pools > Resource Specs` is enabled.
2. Compare Model, `k8s-key`, and `selector-key` with device-plugin labels on cluster nodes and re-bind if necessary.
3. Refresh the downstream page and select again.

## Notes

- Accelerator model, vendor, architecture, memory capacity, and compute capability should remain consistent with hardware inventory, driver identification, and monitoring collection.
- Before managing a model, confirm the device plugin reports resources, specification metrics identify the right `k8s-key` and `selector-key`, and monitoring collects utilization and VRAM.
- Different driver or firmware versions may affect resource identification and stability; run a test deployment before production rollout.
- Do not write real internal resource key mappings, node labels, cluster IDs, resource pool IDs, internal addresses, accounts, keys, tokens, AK/SK, or internal test parameters.

## Next Steps

1. If you did not create the specification metric inline during creation, go to `Resource Pools > Resource Specs` and verify the metric in its `Specification group navigation` panel.
2. Go to `Resource Pools > Resource Specs` to create and enable a specification referencing this accelerator metric so it transitions to **Managed**.
3. Verify that the accelerator specification works properly in end-user **Deployment Templates** or test model instance deployments.
4. Return to `Accelerators` and confirm that status statistics, vendor filters, and model card badges (`● Managed`) match expectations.
5. After deleting a model, verify that no resource specifications or end-user deployment templates still reference it.
