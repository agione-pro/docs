# 构建 NPU 推理模板

## 场景目标

模板正确关联框架、模型与运行参数，部署时可核对所需 NPU 卡数对应的适配方案。

推理模板关联模型版本与适配的框架版本；NPU 指神经网络处理器，显存是加速卡运行模型时使用的内存。

## 适用角色

- 平台运营方

## 开始前准备

- 准备模型配置、框架、镜像、资源规格、端口和存储要求。
- 明确实际卡数、单节点或多节点拓扑，以及是否拆分为多个较小实例。

## 功能入口

- **角色**：运营管理员（准备模型、框架与显存配置）；用户侧（选择可部署模板）
- **菜单**：On-Prem > 模板 > 模型配置 / 框架配置（页头含 `显存测算配置`）
- **路由**：`/powerone/fast-build-v2/models`、`/powerone/fast-build-v2/frameworks`、`/powerone/fast-build-v2/vram-factor-forms`

## 操作步骤

1. 进入[模型配置](../../../../usermanual/ai-infra-on-prem/operator/templates/models/)，点击 **添加模型**（通过 **平台精选模型** 或 **自主构建专属模型** 录入），确认模型名称、类别、权重文件状态与关联集群可用。

![确认模型配置可供模板选择](./images/models-models.png)

2. 进入[框架配置](../../../../usermanual/ai-infra-on-prem/operator/templates/frames/)，点击 `显存测算配置` 跳转至[显存测算配置](../../../../usermanual/ai-infra-on-prem/operator/templates/vram-config/)，核对 **框架量化配置**、**KV Cache 单 Token 显存** 以及针对 NPU 的 **加速卡特调示例** 与 **推理框架支持参数**。

![按模型精度和规模核对显存测算](./images/vram-config-vram-config.png)

3. 返回 **框架配置**，维护目标框架版本的 `KV Cache 量化方式`、镜像与标签、`启动命令（可选）`（可直接使用镜像默认入口）及 `服务开放` 端口与健康检查 API，确保状态消除 `不可用原因` 并转为 `可用`。
4. 切换至用户侧 [部署模板](../../../../usermanual/ai-infra-on-prem/user/model-deployment/templates/)，确认目标模型与目标 NPU 加速卡显示为 `可部署`，按四步 `业务参数` 核对卡数与推荐规格。
5. 用获批测试部署核对卡型、卡数、显存与启动结果；配置保存成功不等于服务已经运行。



## 4 张 NPU 卡的模板策略

**案例说明：** 本节沿用4张 NPU 的示例，仅在型号、容量和调度拓扑支持时采用相应档位；其他环境按实际设备清单与业务需求核对。

- 按同一模型版本与框架版本组合维护模板；1 卡、2 卡或 4 卡部署方案在部署时核对，不为同一组合重复创建模板。
- 4 卡模板应明确是单节点 4 卡还是多节点部署；不要仅凭总卡数判断可行。
- 模板发布前先用最小模型验证驱动、运行时、集合通信和健康检查。

## 完成检查

核对下表；任一项未满足时，先按“常见失败分支”排查。

| 检查项 | 通过标准 |
| --- | --- |
| 1 | 模型、框架、显存测算和模板记录可见且状态正常。 |
| 2 | 框架关联绑定的加速卡型号正确，部署时所选规格与目标卡数一致。 |
| 3 | 测试部署进入运行状态，并完成服务健康或最小调用核对；仅显示创建中不算验证通过。 |

## 常见失败分支

| 现象 | 优先检查 |
| --- | --- |
| 选不到框架或模型 | 状态、地域、兼容性和模板前置项 |
| 4 卡实例无法启动 | 资源规格、分布式参数、空闲卡数、端口和存储 |
| 模板一直不可用 | 模型或框架状态、加速卡关联、显存系数、必填项，以及列表可部署状态和各框架关联状态 |
| Extra parameters 导致启动失败 | 参数名称、值格式、框架支持情况，以及该参数是否需要专业服务校验 |

## 操作手册

- [模型配置](/zh-CN/usermanual/ai-infra-on-prem/operator/templates/models/)
- [框架配置](/zh-CN/usermanual/ai-infra-on-prem/operator/templates/frames/)
- [显存测算配置](/zh-CN/usermanual/ai-infra-on-prem/operator/templates/vram-config/)
- [用户侧部署模板](/zh-CN/usermanual/ai-infra-on-prem/user/model-deployment/templates/)
