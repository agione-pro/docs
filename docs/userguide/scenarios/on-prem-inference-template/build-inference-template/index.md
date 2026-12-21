# Build an NPU Inference Template

## Target Outcome

The template exposes compatible framework, model, and runtime configuration so the required NPU card-count plan can be checked during deployment.

An inference template relates a model version to an adapted framework version. NPU means neural processing unit, and accelerator memory is the memory used to run the model.

## Applicable Roles

- Platform Operator

## Before You Start

- Prepare the model configuration, framework, image, resource specification, ports, and storage requirements.
- Decide the actual card count, single- or multi-node topology, and whether to use multiple smaller instances.

## Entry

- **Role:** Operator (prepare models, frames, and VRAM baselines); User side (select deployable templates)
- **Menu:** On-Prem > Templates > Models / Frames (with `VRAM Factor Configuration` in the header)
- **Routes:** `/powerone/fast-build-v2/models`, `/powerone/fast-build-v2/frameworks`, `/powerone/fast-build-v2/vram-factor-forms`

## Steps

1. Open [Models](../../../../usermanual/ai-infra-on-prem/operator/templates/models/) and click **Add model** (using **Platform Curated Models** or **Custom Bespoke Model**) to confirm model name, category, file status, and linked cluster availability.

![Confirm that model configuration is selectable](./images/models-models.png)

2. Open [Frames](../../../../usermanual/ai-infra-on-prem/operator/templates/frames/) and click **VRAM Factor Configuration** to open [VRAM Factor Configuration](../../../../usermanual/ai-infra-on-prem/operator/templates/vram-config/). Check **Framework Quantization**, **KV Cache VRAM per Token**, plus NPU entries in **Supported Inference Framework Parameters** and **Accelerator tuning examples**.

![Review VRAM estimation by model precision and scale](./images/vram-config-vram-config.png)

3. Return to **Frames** and maintain the target version's `KV Cache Quantization`, container image and tag, `Startup commands (optional)` (with `Use the image entrypoint`), and `Service Access` ports and Health check API so unavailable reasons clear and the badge turns `Available`.
4. Switch to the user-side [Templates](../../../../usermanual/ai-infra-on-prem/user/model-deployment/templates/), confirm the model and target NPU show as `Deployable`, and verify card counts and recommended flavors across the 4-step `Business Parameters` flow.
5. Run an approved test deployment to verify accelerator model, card count, memory, and startup; saving configuration does not prove a running service.



## Four-NPU Strategy

**Worked example:** This section retains a four-NPU example. Use these tiers only when the model, capacity, and scheduling topology support them; other environments use their actual device inventory and workload requirements.

- Maintain a template per model-version/framework-version combination. Verify one-, two-, or four-card plans during deployment instead of creating duplicate templates for the same combination.
- State whether a four-card template requires one node or supports multi-node deployment.
- Validate drivers, runtime, collective communication, and health checks with a small model first.

## Completion Checklist

Check the results below; resolve failed items using the troubleshooting section before continuing.

| Check | Pass Criteria |
| --- | --- |
| 1 | Model, framework, VRAM estimation, and template records are visible and available. |
| 2 | The framework relation binds the intended accelerator model, and the deployment specification matches the required card count. |
| 3 | A test deployment runs and passes a service-health or minimal-call check; Creating alone is not a successful validation. |

## Troubleshooting

| Symptom | Check First |
| --- | --- |
| Framework or model is unavailable | Status, region, compatibility, and template prerequisites |
| Four-card deployment cannot start | Specification, distributed parameters, free cards, ports, and storage |
| Template remains unavailable | Model or framework state, accelerator relation, VRAM factor, required fields, and the list deployability and individual framework-relation states |
| Extra parameters cause a startup failure | Parameter names, value format, framework support, and whether the parameter requires professional-service validation |

## User Manual

- [Models](/usermanual/ai-infra-on-prem/operator/templates/models/)
- [Frames](/usermanual/ai-infra-on-prem/operator/templates/frames/)
- [VRAM Factor Configuration](/usermanual/ai-infra-on-prem/operator/templates/vram-config/)
- [Templates (User)](/usermanual/ai-infra-on-prem/user/model-deployment/templates/)
