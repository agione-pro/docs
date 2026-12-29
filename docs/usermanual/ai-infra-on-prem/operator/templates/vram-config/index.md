# VRAM Factor Configuration

::: info Document Information
Version: v2.3
Updated: 2026-12-18
:::

## Feature Overview

| Item | Content |
| --- | --- |
| Applicable Role | Operator |
| Navigation Path | On-Prem > Templates > Frames > VRAM Factor Configuration |
| Page Route | `/powerone/fast-build-v2/vram-factor-forms` |
| Managed Object | Precision and VRAM Overhead, Framework Quantization, KV Cache VRAM per Token, Deployment Profiles, Supported Inference Framework Parameters, and Accelerator tuning examples |

#### Beginner Explanation

VRAM Factor Configuration serves as the baseline repository for pre-deployment memory estimation and verified runtime parameters. It maintains precision specs, framework quantization scopes, per-token KV Cache memory tables, and measured deployment profiles alongside per-image parameter catalogs and hardware-specific tuning examples. Rather than appearing as a standalone top-level menu item, it opens from the `VRAM Factor Configuration` button in the [Frames](../frames/) header.

#### Terms Quick Reference
| Term | Description |
| --- | --- |
| VRAM | Accelerator memory used to store model weights, KV Cache, and intermediate computation. |
| KV Token | Tokens related to Key/Value Cache in the inference context. |
| Image Parameter Catalog | A per-image list of supported inference framework parameters referenced during framework configuration and model deployment, optionally copied from an existing source image. |
| Accelerator tuning examples | Verified runtime parameter presets tailored to hardware microarchitectures (e.g., Volta lacking native BF16 compute, Turing VRAM limits, Ascend NPU scheduling). |

#### Recommended Operation Order

Confirm prerequisites for the target tab (`Precision and VRAM Overhead`, `Framework Quantization`, `KV Cache VRAM per Token`, `Deployment Profiles`, `Supported Inference Framework Parameters`, `Accelerator tuning examples`), follow Main Operations, run Result Validation, and return to Frames and Models.

#### First-Time User Notes

Open this page via `VRAM Factor Configuration` in `Frames`, identify which of the 6 tabs applies to your task, and verify field units (`byte`, `GB`, `B`) or image references before saving.

## Prerequisites

1. Model parameter count, precision, context length, concurrency, and framework VRAM overhead have been clarified.
2. Usable resource specifications, framework versions, and accelerator microarchitecture details have been confirmed.
3. The current account has template management permissions and access to `On-Prem > Templates > Frames`.

## Page Description

Use this page to maintain the six baseline datasets used for VRAM estimation and framework parameter matching, opened from `VRAM Factor Configuration` at the top right of `On-Prem > Templates > Frames` (route `/powerone/fast-build-v2/vram-factor-forms`).

![VRAM Factor Configuration](./images/manual-vram-config.png)

The page is organized into six tabs, each displaying its live item count: `Precision and VRAM Overhead`, `Framework Quantization`, `KV Cache VRAM per Token`, `Deployment Profiles`, `Supported Inference Framework Parameters`, and `Accelerator tuning examples`. The screenshot shows the default `Precision and VRAM Overhead` tab with summary cards and the precision baseline table.

## Main Operations

### Maintain Precision and VRAM Overhead

#### Applicable Scenarios

- Add a precision spec when a new quantization scheme needs its own bytes-per-value and overhead-ratio baseline for VRAM estimation.
- Edit an entry when the recorded bits, bytes per value, or overhead ratio needs correction.

#### Steps

1. Open `VRAM Factor Configuration` from [Frames](../frames/) and stay on the `Precision and VRAM Overhead` tab.
2. To add an entry, click **"+Add Precision Spec"** at the top right to open the `Add Precision Spec` dialog. To change one, click `Edit` in the `Actions` column of the target row.

![Add Precision Spec](./images/manual-add-vram-spec.png)

The figure shows the Add Precision Spec dialog: Precision Name has the placeholder `e.g. fp16`; Bits, Bytes Per Value, and Overhead Ratio start at `8`, `1`, and `1`. Remark appears below, with Cancel and Save in the footer.

3. Enter the `Precision Name`, then set `Bits`, `Bytes Per Value`, and `Overhead Ratio` according to the quantization definition of that precision.
4. (Optional) In `Remark`, record the applicable model family or the estimation definition.
5. Check the values and click **"Save"**. To discard the entry, click `Cancel` or the close icon at the top right of the dialog.

![Edit Precision Spec](./images/edit-precision-spec.png)

The figure shows the Edit Precision Spec dialog for the example record `aqlm_2bit`: Bits, Bytes Per Value, and Overhead Ratio are `2`, `0.25`, and `1.2`. Remark describes this example's estimation basis; Cancel and Save are visible in the footer.

#### Result Validation

- The `Updated At` value of the target row changes to the time of this operation, and `Precision Name`, `Bits`, `Bytes Per Value`, `Overhead Ratio`, and `Remark` match what you entered.
- The count on the tab and the total in the list footer (`Showing 1-10 of 102 results`) update after an addition.
- The four summary cards above the list (`Precision Spec Count`, `Bit Width Count`, `Bit Range`, `Bytes Range`) change accordingly.

#### Notes

- Precision specs are the base dictionary of VRAM estimation. Wrong bits or bytes per value make downstream results too large or too small.
- None of the four fields shows a required marker in the dialog, but the name and the three numeric values are all needed for calculation; follow the on-screen prompt before saving.
- Use `Search precision name` with `Search` and `Reset` to locate a record, and use the page controls with `10/page` at the bottom right to paginate.

### Maintain Framework Quantization Configurations

#### Applicable Scenarios

- Add a configuration when a new version of an inference framework needs its supported weight and KV Cache quantization ranges registered.
- Edit a configuration when the quantization methods supported by a registered version change.

#### Steps

1. Open `VRAM Factor Configuration` and switch to the `Framework Quantization` tab.
2. To add a configuration, click **"+Add Framework Quantization"** at the top right to open the `Add Framework Quantization` dialog. To change one, click `Edit` in the `Actions` column of the target version row to open `Edit Framework Quantization`.

The image shows the `Framework Quantization` tab: configurations are grouped by framework with an `N version configs` badge on the right of each group header, and each group lists `Framework Version`, `Weight Quantization`, `KV Cache Quantization`, `Updated At`, and `Actions`.

![Framework Quantization Tab](./images/framework-quantization-config-list.png)

3. Enter the framework type in the dialog and confirm the framework version, whose label carries an information icon and whose default value is `default`.
4. Select the supported weight quantization methods and the KV Cache quantization methods in the two dropdown lists below.

![Add Framework Quantization](./images/add-framework-quantization-config.png)

The figure shows the Add Framework Quantization dialog: Framework Type and Framework Version appear side by side, with the version initially set to `default`. Weight Quantization and KV Cache Quantization appear below, followed by Cancel and Save.

5. Save the configuration. In the edit dialog the framework type and the framework version are read-only, so only the two quantization selections can be changed.

![Edit Framework Quantization](./images/edit-framework-quantization-config.png)

The figure shows the Edit Framework Quantization dialog for the example framework `ml-sharp`, version `latest`. Both fields are disabled; Weight Quantization and KV Cache Quantization show `bf16`, with Cancel and Save in the footer.

#### Result Validation

- The summary cards above the list (`Framework Types`, `Version Configs`, and `Default Configs`) and the tab count update after the change.
- The new version row appears inside its framework group, and the two quantization columns show the selected methods as tags.
- The update time of the row changes after an edit.

#### Notes

- These configurations define which quantization precisions a framework version supports and how framework overhead is accounted for, so a wrong selection distorts both compatibility checks and VRAM estimation.
- Because the framework type and version cannot be changed after creation, a misregistered version must be deleted and added again.
- The tab provides two filter inputs, `Search framework type` and `Search framework version`, used with `Search` and `Reset`.

### Maintain KV Cache VRAM per Token

#### Applicable Scenarios

- Add an entry when the estimation engine needs per-token KV Cache memory data for a model, inference framework, and KV precision.
- Edit an entry when recorded bytes per token or framework associations change.

#### Steps

1. Open `VRAM Factor Configuration` and switch to the `KV Cache VRAM per Token` tab.
2. Click **"Add KV Cache VRAM per Token"** at the top right to open the slide-over drawer, or click `Edit` in the `Actions` column on an existing row.

The image shows the `KV Cache VRAM per Token` tab listing `Inference Framework`, `KV Cache Precision`, `VRAM per Token (Bytes)`, `Equivalent Size`, and `Actions`.

![KV Cache VRAM per Token Tab](./images/model-kv-token-list.png)

3. Select the target model in the model dropdown, then confirm or enter the framework type.
4. In the single-token consumption section, enter one row per data type. Each row consists of a data-type dropdown, a numeric input, and a delete icon; use the add-row button below to configure more data types.

![Add Model KV Token Config](./images/add-model-kv-token-config.png)

The figure shows the Add Model KV Token Config drawer: Model Name, Framework Type, and Single Token Cost Config have required markers. No model is selected; the framework initially shows `vllm`, with one `fp16` row set to `1` in `byte`. Remark, Cancel, and Save are fully visible. These initial values are not measured costs or recommended settings.

5. (Optional) Record the derivation of the configured values in the remark field.
6. Check the selected model, framework type, and configured data-type rows, then save the configuration. Read additional model tags as displayed for that record rather than expecting the example tags for every model.

![Edit Model KV Token Config](./images/edit-model-kv-token-config.png)

The figure shows the Edit Model KV Token Config drawer for the example model `SHARP` and framework `ml-sharp`, with an `image` tag beside the model. The `fp16` and `bf16` rows each display `1` in `byte`; Remark is empty, and Cancel and Save are visible. These example values are not measured costs or recommendations.

#### Result Validation

- The configured-quantization count of the target row matches the number of data-type rows in the drawer, and the update time changes.
- The tab count and the total in the list footer update after an addition.
- One model can have several rows for different frameworks, so check the framework type row by row.

#### Notes

- The unit of this section is byte. Entering another unit multiplies or divides the KV Cache result.
- Complete the three required fields before saving; do not record numeric values in the remark field instead.
- The tab filters by `Model Name`, `Framework Type`, and `Quantization Method`, used with `Search` and `Reset` to locate a record.

### Enter a Deployment Measurement Profile Manually

#### Applicable Scenarios

- Enter a profile when real stress-test or runtime data exists and the estimation engine should use measured values instead of the theoretical formula.
- Check this tab when you need to confirm whether the environment already holds measured profiles.

#### Steps

1. Open `VRAM Factor Configuration` and switch to the `Deployment Profiles` tab.
2. Click **"Manual Entry"** at the top right to open the `Manually Enter Deployment Profile` dialog.

The image shows the empty `Deployment Profiles` tab: the filter area offers four dropdowns (`Meta Model`, `Framework Type`, `Accelerator`, and `Estimate Enabled`, all defaulting to `All`) with `Search`, `Reset`, and `More Filters` controls, and an empty list reads `No Matching Deployment Profiles` / `Adjust the filters and search again.`

![Deployment Profiles Empty State](./images/deployment-profile-empty.png)

3. In the matching-dimension group, complete the required fields: meta model ID, version, framework type, framework version, deployment mode, accelerator ID, and KV Cache data type.
4. In the required estimation-field group, enter the per-card runtime overhead value in `GB` and the effective single-token KV Cache byte count across accelerators in `B`. The group note states that both fields take part in VRAM estimation and must be filled before the profile can be saved.
5. Confirm the state of the toggle that controls whether this profile takes part in VRAM estimation; its label carries an information icon.
6. Check the matching dimensions and the two estimation fields, then click the save-profile button in the dialog footer. To discard the entry, click cancel or the close icon at the top right.

![Manually Enter Deployment Profile](./images/manual-enter-deployment-profile.png)

The figure shows the Manually Enter Deployment Profile dialog with four groups: Matching Dimensions, VRAM Estimation Fields (Required), Deployment Record (Optional), and Measured Reference (Optional). The two estimation fields display `GB` and `B`; the Participate in VRAM Estimation switch, optional fields, Cancel, and Save Profile are fully visible.

#### Result Validation

- The tab count changes from `0` to the real number of profiles and the empty-state message disappears.
- The matching dimensions of the new profile (meta model, framework, accelerator, deployment mode) match what you entered.
- The estimation-enabled filter can be used to confirm whether the profile takes part in estimation.

#### Notes

- Entering more than one profile for the same set of matching dimensions leaves the engine without a single effective record, so check the existing rows with the four filter dropdowns first.
- The two required estimation fields are the precondition for a profile to take effect; saving without them is blocked.
- The fields revealed by the more-filters control are not shown in the screenshots for this page; follow the on-screen options.

### Maintain Supported Inference Framework Parameters

#### Applicable Scenarios

- Register or update an image parameter catalog so `Frames` and model deployments can reference supported startup/runtime flags for a specific container image.
- Clone an existing image's parameter definitions via `Copy parameter definitions` when setting up a closely related image version.

#### Steps

1. Open `VRAM Factor Configuration` and switch to the `Supported Inference Framework Parameters` tab. The tab subtitle notes: maintain the supported parameters by image for reference in framework configuration and model deployment.
2. Click **"Add image parameter catalog"** at the top right to open the `Add image parameter catalog` dialog.

![Supported Inference Framework Parameters Tab](./images/inference-framework-params-list.png)

The figure shows the `Supported Inference Framework Parameters` tab with the `Add image parameter catalog` action and empty-state prompt `No inference parameter catalogs yet`.

3. Enter the target `Image reference` in the dialog.
4. Optionally enable `Copy parameter definitions` and select a template image under `Select a source image (optional)`.
5. Verify the image reference and source selection, then click **"Save"** (or **"Cancel"** to discard).

#### Result Validation

- The tab counter increments and the new image parameter catalog row renders in the table.
- Downstream `Frames` and model deployment views can inspect the registered parameter catalog.

#### Notes

- Verify that the `Image reference` matches your image registry catalog cleanly, without embedding credentials, and review any copied parameters for version deprecation.

### Inspect Accelerator Tuning Examples

#### Applicable Scenarios

- Reference verified hardware-specific launch and runtime parameters addressing microarchitecture constraints (such as Volta lacking native BF16 compute, Turing VRAM limits, or Ascend NPU scheduling) when associating frameworks or models.

#### Steps

1. Open `VRAM Factor Configuration` and switch to the `Accelerator tuning examples` tab.
2. Filter the catalog using `Hardware vendor:` (`All Vendors`, `NVIDIA`, `华为昇腾`) and `Inference framework:` (`All Frameworks`).

![Accelerator tuning examples Tab](./images/accelerator-tuning-examples.png)

The figure shows the `Accelerator tuning examples` tab with hardware vendor and inference framework filters and the match summary counter (`Matched N tuning configurations · M parameters`).

3. Review the matched configuration count and suggested parameters; click `Clear filters` if filters return no results.
4. Prefill or adapt relevant parameters on new framework associations and validate them on target hardware.

#### Result Validation

- Changing `Hardware vendor:` or `Inference framework:` filters dynamically updates the matched tuning count and parameter totals.

#### Notes

- Tuning examples serve as verified starting baselines and should still be validated against live cluster drivers and model quantization settings.

## Parameter Quick Reference

### Query and Filters

Query controls are grouped by their documented page area. Grouped rows are not new UI fields. An em dash means the column is unspecified; it does not establish backend requirements, types, or defaults.

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Search precision name | — | — | — | Use `Search precision name` with `Search` and `Reset` on `Precision and VRAM Overhead`, with `10 / page` pagination. |
| Search framework type / Search framework version | — | — | — | Two filter inputs on `Framework Quantization`, paired with `Search` and `Reset`. |
| Inference Framework / KV Cache Precision | — | — | — | Filter or paginate entries on `KV Cache VRAM per Token`. |
| Meta Model / Framework Type / Accelerator / Estimate Enabled | — | — | — | Four dropdown filters (defaulting to `All`) with `More Filters` on `Deployment Profiles`; empty lists read `No Matching Deployment Profiles`. |
| Hardware vendor / Inference framework | — | Tag filters | `NVIDIA` / `华为昇腾` | Filters `Accelerator tuning examples` by vendor (`All Vendors`, `NVIDIA`, `华为昇腾`) and inference framework, with `Clear filters`. |

### Existing Fields

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| `Precision Name` | Not marked in dialog | Text | `bf16` | Identifier of an entry on `Precision and VRAM Overhead`; placeholder is `e.g. fp16`. |
| `Bits` | Not marked in dialog | Number (stepper) | `16` | Bit width of the precision; the summary card reports `Bit Range` `1 - 32`. |
| `Bytes Per Value` | Not marked in dialog | Number (stepper) | `2` | Bytes occupied by one parameter value; the summary card reports `Bytes Range` `0.125 - 4`. |
| `Overhead Ratio` | Not marked in dialog | Number (stepper) | `1` | Extra overhead multiplier applied to static weight VRAM; default `1`. |
| `Framework Type` | Not marked in dialog | Text | `llama.cpp` | Grouping key on `Framework Quantization`; placeholder is `e.g. vllm`, read-only when editing. |
| `Framework Version` | Not marked in dialog | Text | `default` | Combined with `Framework Type` to identify one config; read-only when editing. |
| `Weight Quantization` | Not marked in dialog | Multi-select dropdown | `gguf_q4_k_m` | Weight-side quantization methods supported by that framework version. |
| `KV Cache Quantization` | Not marked in dialog | Multi-select dropdown | `f16` | KV Cache-side quantization methods supported by that framework version. |
| `Inference Framework` / `KV Cache Precision` | Required | Dropdown / text | `fp16` | Framework and KV Cache precision identifiers on `KV Cache VRAM per Token`. |
| `VRAM per Token (Bytes)` | Required | Number (byte) | `12288` | Single-token KV Cache consumption per precision, measured in bytes. |
| `Meta Model ID` | Required | Text | `qwen/qwen3.5-9b` | Matching dimension for a manually entered deployment profile. |
| `Deployment Mode` | Required | Dropdown selection | `Single Instance` | Matching dimension alongside meta model, framework, and accelerator. |
| `Accelerator ID` | Required | Text | `accelerator-h20-96gb` | Accelerator identifier matched by the deployment profile. |
| `Estimated Runtime Overhead per Accelerator` | Required | Number (`GB`) | — | One of the two required VRAM estimation inputs (`GB`). |
| `Effective Single-Token KV Cache Bytes Across Accelerators` | Required | Number (`B`) | — | The other required VRAM estimation input (`B`). |
| `Image reference` | Required | Text | `<image-reference>` | Inference image reference configured inside `Add image parameter catalog`. |
| `Select a source image (optional)` | No | Dropdown select | — | Existing image whose parameter definitions are cloned under `Copy parameter definitions`. |

## Pitfalls

- `KV Cache VRAM per Token` uses `byte` units, whereas `Deployment Profiles` uses `GB` and `B`; verify each unit carefully across tabs.
- Wrong bits or bytes per value in `Precision and VRAM Overhead` skew every estimation referencing that precision.
- Framework type and version cannot be changed after a quantization configuration is created; misregistered versions must be deleted and recreated.
- After cloning parameters via `Select a source image (optional)`, audit flags against the target image's actual engine version before use.

## Result Validation

| Check Item | Success Signal | If Abnormal |
| --- | --- | --- |
| Page entry | Opens via `VRAM Factor Configuration` in `Frames` and shows all 6 tabs | Check Operator permission and route `/powerone/fast-build-v2/vram-factor-forms` |
| Object record | Target records appear in each tab's table, drawer, or dialog, and counts synchronize with tab badges | Reset filters and verify tab scope |
| State result | State after creation or change matches page feedback | Check operation feedback, dependency state, and latest update time |
| Downstream use | `Frames` and model deployments resolve matching quantization and parameter catalogs | Return to prerequisites and verify image references and framework versions |

## FAQ

#### A VRAM Estimation Result Looks Abnormal

**Symptom:**

The configuration is saved, but an inference template produces a result that is much too large, too small, or unavailable.

**Possible Causes:**

- Bits, bytes per value, or overhead ratio of the precision spec differ from the expected definition.
- Framework version or dynamic expression is unavailable in the target environment.
- The referenced resource specification is missing or its metrics do not match.

**Solution:**

1. Open rule details and verify factors and dynamic expressions one by one.
2. Check model, framework, and resource specification versions and metrics.
3. Recalculate with representative parameters and reconcile with a verified result.

#### Deletion Reports Associated Objects

**Symptom:**

Deletion fails or the page reports that associated objects still exist.

**Possible Causes:**

- An inference template or deployment configuration still references the rule.
- The current account lacks removal permission.
- The rule is still being calculated or processed.

**Solution:**

1. Check rule references on inference template and deployment pages.
2. Verify permission, rule state, and update time.
3. Replace or remove references, then remove the rule according to approval.

#### Target Is Missing from VRAM Config

**Symptom:**

The page opens, but the expected `Precision and VRAM Overhead`, `Framework Quantization`, `KV Cache VRAM per Token`, `Deployment Profiles`, `Supported Inference Framework Parameters`, or `Accelerator tuning examples` entry is missing.

**Possible Causes:**

- Filters remain active.
- the object belongs to another scope.
- a prerequisite is incomplete.

**Solution:**

1. Reset filters
2. verify region or tenant ownership
3. confirm prerequisite state.

#### The Operation Entry on VRAM Config Is Unavailable

**Symptom:**

The create, register, or maintain entry is hidden or disabled.

**Possible Causes:**

- Role permission is insufficient.
- the page is read-only.
- dependencies are not ready.

**Solution:**

1. Check Operator permission
2. read the page message
3. complete dependency configuration first.

#### A Downstream Page Cannot Use VRAM Config

**Symptom:**

The current page is normal, but a downstream page cannot select or associate precision specs, framework quantization configurations, KV Cache VRAM per Token baselines, or supported framework parameter catalogs.

**Possible Causes:**

- Visibility differs.
- the object is disabled.
- downstream cache is stale.

**Solution:**

1. Check enabled state and ownership
2. verify role visibility
3. refresh and select again.

## Notes

- VRAM estimation is a recommendation and validation basis. It does not replace real stress testing.
- Before modifying precision specs, quantization configurations, or parameter catalogs, confirm the impact scope on `Frames` and model deployment flows.

## Next Steps

1. Consume quantization ranges and parameter catalogs on [Frames](../frames/).
2. Verify VRAM estimation results with small, medium, and large models during user deployment.
3. Continuously calibrate precision baselines and accelerator tuning examples based on live deployments.
