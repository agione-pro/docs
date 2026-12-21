# Frames

::: info Document Information
Version: v2.3
Updated: 2026-12-21
:::

## Feature Overview

| Item | Content |
| --- | --- |
| Applicable Role | Operator |
| Navigation Path | On-Prem > Templates > Frames |
| Page Route | `/powerone/fast-build-v2/frameworks` |
| Managed Object | Frameworks, framework versions, state, container image, optional startup commands, extra parameters, built-in environment variables, and service access ports |

#### Beginner Explanation

Framework configuration acts as the runtime definition guide for model services. It specifies the container image, KV Cache quantization methods, whether to use the image default entrypoint or override startup commands, extra runtime parameters, built-in environment variables, and service ports with health check endpoints. When users deploy models, the platform assembles the container runtime environment from this framework configuration.

#### Terms Quick Reference
| Term | Description |
| --- | --- |
| Framework Configuration | A reusable deployment runtime definition composed of container images, optional startup commands, extra parameters, built-in environment variables, and service access policies. |
| Framework Name | Name of the underlying inference framework or engine. Use the official framework name where possible, such as `vLLM`, `TensorRT`, or `Triton Inference Server`. |
| Version Name | Version identifier of the framework configuration, used for iteration tracking or compatibility management. |
| Version Status | Newly opened add forms start as `Unavailable` with explicit unavailable reasons until quantization, image, port, and health check settings are completed, after which it becomes `Available`. |
| Image & Framework Wizard | Shortcut entry in the header and beside the image field to connect image building with framework configuration. |

#### Recommended Operation Order

Confirm prerequisites for framework name, version name, KV Cache quantization, image and tag, optional startup commands, extra parameters, built-in environment variables, and service access ports with health checks, follow Main Operations, run Result Validation, and continue to the next page.

#### First-Time User Notes

Confirm that the task involves framework versions, KV Cache quantization, container images, optional startup commands, and service ports/health checks, then follow the recommended order. Resolve any unavailable reasons shown on the form before saving.

## Prerequisites

1. The framework image has been prepared and can be pulled by the target region and target cluster.
2. Supported model types, KV Cache quantization methods, exposed ports, health check API, API inference protocol, and entrypoint choice have been clarified.
3. Extra parameters and built-in environment variables have been planned without exposing real keys, tokens, AK/SK, private keys, or internal download addresses.
4. The current account has template management permissions.
5. `KV Cache Quantization` of the target framework and version has been maintained on [VRAM Config](../vram-config/), otherwise the new form shows `Not configured` and remains `Unavailable`.

## Page Description

This page maintains framework versions in a master-detail layout: the left panel lists frameworks as cards, and selecting a version fills the detail area on the right.

![Frames](./images/manual-frames.png)

The figure shows the Frames master-detail view: the page header displays `Image & Framework Wizard` and `VRAM Factor Configuration` (linking to `/powerone/fast-build-v2/vram-factor-forms`) alongside import and export icon buttons.

The left panel is titled `Framework Versions`, with a `+` icon button to add versions and a search bar paired with `Search`. Each framework card shows an abbreviation avatar (such as `VL`), framework name, and version count; expanding it lists versions (such as `0.27`), state (`Available`), and timestamps.

The detail header shows `<FRAMEWORK> : <VERSION>`, the status badge (`Available`), `Updated: <YYYY-MM-DD HH:MM>`, and `Edit` and `Delete` buttons at the top right.

Below the header, the detail panel displays in order:
- `KV Cache Quantization`: read-only tags resolved from `VRAM Calculation - Framework Quantization Config` (e.g., `auto`, `aqlm_2bit`).
- `Container Runtime`: contains `Image`, the `Image & Framework Wizard` shortcut, and the image tag.
- `Startup commands (optional)`: displays the `Use the image entrypoint` toggle status.
- `Extra Parameters` and `Built-in Environment Variables`: display `--` when empty.
- `Service Access`: displays `Model service API port`, `Port`, `Access Policy`, `Port Tags`, `Health check API`, and `API inference protocol`.

#### Port Exposure Policy and Port Tags

| Area | Description |
| --- | --- |
| Port Exposure Policy: `Web access` | Provides a Web-based access entry. Access requests carry a time-limited security token, `wmtoken`. |
| Port Exposure Policy: `API authentication access (recommended)` | Provides a native API endpoint. The `Authorization` request header must carry valid signature information. |
| Port Exposure Policy: `Web/API compatible validation access` | The port does not enable authentication. Use it only in trusted networks or test scenarios. |
| Port Exposure Policy: `Direct port forwarding` | The port does not enable authentication and is accessed through the cluster node IP and mapped port. It is suitable for internal debugging or specific network architectures. |
| Port Tag: `OpenAI API Port` | Identifies an inference service compatible with the OpenAI API format. The system generates corresponding API call help documents. |
| Port Tag: `Ollama API Port` | Identifies an inference service compatible with the Ollama API format. The system generates corresponding Ollama API usage guides. |
| Port Tag: `Custom` | Used for internal notes or special protocol identifiers. It does not trigger automatic document generation. |

#### Parameter Placeholder Description

Startup commands and extra parameters can use placeholders, and each command box shows the hint `Type $ to use placeholders`. When a job is created, the platform replaces placeholders with actual task cluster parameters.

| Area | Description |
| --- | --- |
| `${regionId}` | Region ID assigned to the task cluster. |
| `${zoneId}` | Zone ID assigned to the task cluster. |
| `${name}` | Task cluster name. |
| `${flavorId}` | Specification ID used by the task cluster. |
| `${image}` | Image used by the task cluster. |
| `${envs}` | Environment variables. |
| `${useRdma}` | Whether to use the RDMA network. |
| `${openSsh}` | Whether SSH is enabled. |
| `${startCommand}` | Startup command object, including main node and worker node commands. |
| `${clusterId}` | Cluster ID assigned to the task. |
| `${portOpenPolicy}` | Port exposure policy. |
| `${portTag}` | Port tag of the exposed port. |
| `${jobType}` | Task deployment type. |
| `${modelName}` | Fast deployment model name. |
| `${frame}` | Fast deployment framework name. |
| `${frameVersion}` | Fast deployment framework version. |
| `${extraParamString}` | Extra parameter concatenation string. Parameter names do not include the `--` prefix. |
| `${prefixExtraParamString}` | Extra parameter concatenation string. Parameter names include the `--` prefix. |
| `${vendor}` | Model vendor. |
| `${supportModelClusterIds}` | List of cluster IDs that support the current model. |

## Main Operations

### Add Framework Version

#### Applicable Scenarios

Use this entry to register the first version of a framework, or to add another version whose image, startup mode, parameters, or ports differ from existing ones.

#### Steps

1. Go to `On-Prem > Templates > Frames`.
2. Click the `+` icon button in the `Framework Versions` panel header to open the add form in the content area.
3. In the form header, select `Framework` and `Version` separated by `:`; any missing prerequisites display under the unavailable reasons banner while the badge reads `Unavailable`.
4. Confirm the matched `KV Cache Quantization` tags.
5. In `Container Runtime`, set `Image` using `Select image` and the adjacent `Version` selector (or use `Image & Framework Wizard`).
6. In `Startup commands (optional)`, keep `Use the image entrypoint` checked or enter custom startup commands with `$` placeholders.
7. Add runtime inputs under `Extra Parameters` (`+ Add Parameter`) and `Built-in Environment Variables` (`+ Add Variable`) if required.
8. Under `Service Access`, click `+ Add Port` to configure the Model service API port, Access Policy, Port Tags, and Health check API, then click `Save` (or `Cancel` to discard).

The form below opens in the content area, showing `Cancel` and `Save` in the header alongside any unavailable reasons, `KV Cache Quantization`, `Container Runtime`, `Startup commands (optional)`, `Extra Parameters`, `Built-in Environment Variables`, and `Service Access`.

![Add framework version](./images/add-framework.png)

#### Result Validation

- Once all unavailable reasons are resolved, the badge turns `Available` and the version count increases in `Framework Versions`.
- Selecting the version fills the detail header with `<FRAMEWORK> : <VERSION>`, its status badge, and `Updated:`.
- The detail pane resolves `KV Cache Quantization`, image tag, entrypoint toggle, and `Service Access` settings.

#### Notes

- `Save` is a high-risk final action; verify framework, version, image, commands, and ports before clicking it.
- Do not write real tokens, AK/SK, private keys, passwords, or internal endpoints into commands, extra parameters, or environment variables.

### Import or Export Frameworks

#### Applicable Scenarios

Batch-maintain framework definitions, export the current scope for audit or reconciliation, or move a definition set between controlled environments.

#### Steps

1. Go to `On-Prem > Templates > Frames`.
2. Open the import or export icon buttons at the top right of the page.
3. For import, upload the file as the page requires and verify framework, version, image, commands, and port configuration.
4. For export, confirm the framework or version filter scope, then generate and download the file as prompted.
5. Before importing, verify that the image, port, and model dependencies exist in the target environment, and keep export files in a controlled directory.

#### Result Validation

- The framework list shows the added or updated version and its version count.
- The framework scope in the export file matches the filter applied before the export.
- Deployment templates and model deployment flows resolve the imported version and port configuration.

#### Notes

- Commands, images, and port settings must match the runtime environment; verify foreground startup and access policy before importing.
- Import can update fields on a framework version with the same identifier; check referenced templates and instances first.

### Edit Framework Version

#### Applicable Scenarios

Adjust the image, optional startup commands, parameters, environment variables, or ports of an existing framework version.

#### Steps

1. Go to `On-Prem > Templates > Frames` and select the target version in the `Framework Versions` panel.
2. Click `Edit` at the top right of the detail header, then verify the framework and version identifiers.
3. Update the fields you need. Check the image, whether `Startup commands (optional)` uses `Use the image entrypoint`, and the port access policy.
4. Before clicking `Save`, verify the impact on referenced templates and running instances.
5. Return to the detail area and verify the updated fields and the `Updated:` time.

#### Result Validation

- The detail header shows the updated state badge and `Updated:` time.
- The detail view resolves the updated image, optional startup command, and `KV Cache Quantization`.
- Model deployment reads the edited version without a new missing-configuration error.

#### Notes

- Changing a command, image, or port can prevent new instances from starting; arrange compatibility checks and rollback handling first.
- `Save` on the edit form is a high-risk final action, and a version referenced by model configs or instances must be migrated before it is removed.

### Delete Framework Version

#### Applicable Scenarios

Remove a framework version that is no longer used and that no model deployment, instance, or job depends on.

#### Steps

1. Go to `On-Prem > Templates > Frames` and select the target version in the `Framework Versions` panel.
2. Click `Delete` at the top right of the detail header; the button uses the destructive red style.
3. Read the confirmation prompt and verify framework, version, image, ports, and downstream references.
4. After confirming the replacement version and impact scope, click the confirmation button to delete it.
5. Refresh the panel and check the framework scope offered by model configuration and deployment pages.

#### Result Validation

- The version row is removed and the framework card decreases its version count accordingly.
- Downstream templates and new instance configuration no longer offer that version.
- Other framework versions, images, and running instances are not removed.

#### Notes

- Deleting a version does not delete the image in the registry; handle dependencies and retention separately.
- `Delete` is a high-risk final action, so never remove a referenced version before its templates or instances are migrated.

### Maintain Framework Ports

#### Applicable Scenarios

Add, change, or remove the ports a framework version exposes when its service access changes.

#### Steps

1. Go to `On-Prem > Templates > Frames`, select the target version, and click `Edit` in the detail header.
2. In `Service Access`, review the current entries; an area without configuration shows `No port policy configured`.
3. Click `+ Add Port` to add a port entry, or update the entry that no longer matches the running service.
4. Before clicking `Save`, verify that templates, instances, and access entries will not become invalid.
5. Return to the detail area and verify the port list and access policy.

#### Result Validation

- The detail area lists the updated ports under `Service Access`.
- Health checks and later access entries use the correct port.
- Templates or instances that depend on the port show no new missing configuration.

#### Notes

- Changing or removing a port affects service probing, routing, and access; confirm migration handling for existing instances and callers first.
- Unauthenticated or direct forwarding policies expand the exposure scope; use them only inside a clearly controlled network boundary.

## Parameter Quick Reference
### Query and Filters

These fields come from query or filter controls described on this page. An em dash means the source gives no required mark, type, or example; it does not define backend rules.

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Framework (search) | — | — | — | Filters frameworks by name; use Search to run the filter. |


| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Framework Name | Yes | Text | `vLLM` | Name of the underlying inference framework or engine. Use the official framework name where possible for easier identification and technical integration. |
| Version Name | Yes | Text | `v0.8.0` | Version identifier of the framework configuration, used for iteration tracking or compatibility management. Align it with the underlying framework version or use a stable internal scenario name. |
| Version Status | Yes | Status badge | `Available` | Shows `Unavailable` with unavailable reasons until quantization, image, port, and health check inputs are complete. |
| KV Cache Quantization | No | Read-only tags | `auto` | KV Cache quantization methods resolved from `VRAM Config - Framework Quantization` for the selected framework and version. |
| Image | Yes | Text / select | `<BASE_URL>/<PROJECT>/<IMAGE>:<TAG>` | Container image required to run inference tasks; set via `Select image` or `Image & Framework Wizard`. Use placeholders when sharing externally. |
| Image Region | Conditionally required | Text | `wuhan` | Region where the image is hosted or can be pulled. Keep it consistent with target region, cluster network, and registry permissions. |
| Startup commands (optional) | No | Toggle / text | `Use the image entrypoint` | Keep `Use the image entrypoint` checked to reuse the container ENTRYPOINT, or enter foreground startup commands. |
| Extra Parameters | No | Key-value table | `--max-model-len 8192` | Runtime CLI parameters maintained via `+ Add Parameter`; never store real tokens, AK/SK, private keys, or internal endpoints. |
| Built-in Environment Variables | No | Key-value table | `ENV=prod` | Preset environment variables injected at container startup via `+ Add Variable`. Keep secrets in platform Secret mechanisms. |
| Service Port | Yes | Port / number | `8000` | Model service API listening port configured via `+ Add Port` under `Service Access`. Must match the actual framework port. |
| Port Exposure Policy | Conditionally required | Select | `API authentication access (recommended)` | Default exposure and authentication policy for the port. Do not select unauthenticated policies for external access. |
| Port Tags | No | Select / tag | `OpenAI API Port` | Identifies the port protocol type for auto-generated access guidance. |
| Health check API | Yes | Address / path | `GET /health` | Endpoint used to verify service readiness; missing or invalid values block availability. |
| API inference protocol | No | Select / label | `OpenAI Compatible · Chat Completions` | Protocol specification exposed by the model service API port. |
| Parameter Placeholder | No | Configuration text | `${modelName}` | Variable used in startup commands and extra parameters. Use platform-supported placeholder names and avoid unsupported variables. |
| Actions | System-generated | Action entry | `Edit` | Add, edit, save, and similar page operations. `Save` (on the framework add and edit forms) is a high-risk final action. |

Port policies, tags, and placeholders are described in Page Description.

## Pitfalls

- The startup command must run as a foreground process to avoid the container exiting immediately after startup.
- The service port must match the actual framework listening port, otherwise health checks or access entries may fail.
- The image must include framework dependencies, model loading dependencies, and required system libraries.
- Inconsistent image region, image registry permissions, or target cluster network may cause image pull failures.
- A non-authenticated port exposure policy may expand the real service exposure scope. Do not select it for external or cross-tenant access.
- Environment variables and extra parameters must not contain real tokens, AK/SK, private keys, passwords, or internal endpoints.
- `Save` (on the Add Framework Version and Edit Framework Version forms) is a high-risk final action. Confirm the scope and impact before executing it.

## Result Validation

| Check Item | Success Signal | If Abnormal |
| --- | --- | --- |
| Page entry | Frames opens with the target operation entry | Check Operator permission and whether the menu is available |
| Object record | Framework name, version name, KV Cache Quantization, image, optional startup command, extra parameters, environment variables, and service access ports appear in the list or details | Reset filters and verify name, ownership, and creation result |
| State result | The state badge in the detail header matches the state after creation or change | Check operation feedback, dependency state, and the `Updated:` time |
| Downstream use | A downstream page can select or associate the target | Return to prerequisites and check enabled state, ownership, and visibility |

## FAQ

#### An Imported Framework Cannot Be Used by Model Deployment

**Symptom:**

The framework import completes, but the framework version is missing from user deployment templates or model deployment pages.

**Possible Causes:**

- Framework image, region, or port configuration is unavailable in the target environment.
- Framework version remains `Unavailable` due to missing `KV Cache Quantization` or health check settings.
- Framework or version identifiers in the import file do not match dependency references.

**Solution:**

1. Open framework details and verify version status, image, ports, and unavailable reason hints.
2. Check dependencies on Regions & Zones and [VRAM Config](../vram-config/).
3. Correct identifiers or visibility according to page requirements before importing again.

#### An Instance Fails After Framework Version Editing

**Symptom:**

The framework saves successfully, but a new instance cannot start or its health check fails.

**Possible Causes:**

- The image lacks dependencies or cannot be pulled.
- The startup command does not run as a foreground process.
- Service port, port policy, or health check does not match the application.

**Solution:**

1. Verify image, startup command, port, and health check in framework details.
2. Check image availability and network reachability in Regions & Zones.
3. Under the approved change process, restore the verified version and repeat startup validation.

#### Framework Version Deletion Fails

**Symptom:**

Deletion fails or the page reports that associated objects still exist.

**Possible Causes:**

- An inference template, instance, or job still references the version.
- The current account lacks deletion permission.
- Another framework task is still processing.

**Solution:**

1. Check version references on Inference Templates and deployment pages.
2. Verify permission and framework task state.
3. Complete migration or remove references, then delete according to approval.

#### The Access Entry Fails After Port Removal

**Symptom:**

The service access entry fails or health checks continue to fail after port maintenance.

**Possible Causes:**

- Application listening port does not match the configuration.
- Port exposure policy or tag was changed.
- Referenced templates or instances have not refreshed the new port configuration.

**Solution:**

1. Verify startup command, service port, and health-check path.
2. Check exposure policy, port tag, and network access rules.
3. Confirm references are updated in template or instance details; restore the previous port under the approved change process if needed.

#### Target Is Missing from Frames

**Symptom:**

The page opens, but the expected Configuration, status, and relationships on Frames is missing.

**Possible Causes:**

- Filters remain active.
- the object belongs to another scope.
- a prerequisite is incomplete.

**Solution:**

1. Reset filters
2. verify region or tenant ownership
3. confirm prerequisite state.

## Notes

- Do not write keys in environment variable examples, extra parameters, or screenshots.
- Before changing framework image, port exposure policy, or startup command, confirm the impact scope of templates and instances that use this framework.
- Images are related to regions. After adding a region or migrating images, revalidate framework availability.

## Next Steps

1. Maintain quantization baselines in [VRAM Config](../vram-config/) and verify integration with test models in [Models](../models/).
2. Use a test model to verify image, command, port, extra parameters, and placeholders.
3. Include framework changes in version records to avoid affecting existing templates.
