---
prev: false
next: true
---

# 部署与配置

本章节包含 AGIOne 产品的部署、配置和验收相关文档。

## 文档目录

先完成 [部署综述](./agione-deployment-requirements)，再按实际任务阅读。AGIOne 新部署统一使用下面的 ClusterD 图形化安装路径。

| 文档 | 说明 |
| --- | --- |
| [部署综述](./agione-deployment-requirements) | 部署形态、资源和网络规划 |

### 图形化安装 AGIOne

| 文档 | 说明 |
| --- | --- |
| [使用 ClusterD 安装 AGIOne](./clusterd-agione-best-practices) | AGIOne 新部署唯一支持的路径：使用网页向导完成安装、预检和验收 |

### 历史命令行参考

生产下载页已不再提供 AGIOne 命令行安装器。下面文档不适用于新部署，仅供已经使用 `./agione` 的既有环境进行维护或查阅历史配置。

| 文档 | 说明 |
| --- | --- |
| [安装前预检](./agione-precheck-environment-check) | 既有 `./agione` 环境的历史安装前检查 |
| [单节点安装](./agione-quick-install) | 既有环境的单节点命令行安装参考 |
| [多节点安装](./agione-multi-node-install) | 既有环境的 host-mode 多节点参考 |
| [配置字段](./agione-install-config-reference) | 既有环境的 `/root/agione-install.yml` 字段参考 |

### 纳管算力

| 文档 | 说明 |
| --- | --- |
| [纳管前准备](./deployment-requirements-for-managing-compute-nodes) | 加速卡、操作系统、资源和网络是否具备纳管条件 |
| [安装算力](./quick-install-with-agione-clusterd) | 用网页纳管 GPU / NPU 节点并激活组件 |
| [算力集群命令行](./quick-install-for-managing-compute-nodes) | 准备 Kubernetes 算力集群及其组件，不用于安装 AGIOne 平台 |

### 部署后配置

| 文档 | 说明 |
| --- | --- |
| [运营版](./post-deployment/operation-edition) | 运营版上线前的业务配置和验收检查 |
| [企业自用版](./post-deployment/enterprise-internal-edition) | 企业自用场景的初始化、配置确认和上线验收 |

### ClusterD

ClusterD 是安装时使用的网页程序，安装在控制端。控制端还没有 ClusterD 时，先看快捷安装。

| 文档 | 说明 |
| --- | --- |
| [ClusterD 是什么](./clusterd-overview) | ClusterD 的作用，以及它和 AGIOne 的关系 |
| [安装、升级与卸载](./clusterd/) | 快捷安装、完整安装、升级和卸载 |
