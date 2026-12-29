---
prev: false
next: true
---

# Deployment & Configuration

This section contains deployment, configuration, and acceptance documentation for AGIOne products.

## Documents

Read the [Overview](./agione-deployment-requirements) first, then follow the deployment path that applies to you. New AGIOne deployments use the ClusterD graphical installation path below.

| Document | Purpose |
| --- | --- |
| [Overview](./agione-deployment-requirements) | Deployment shape, capacity, and network planning |

### Install AGIOne Graphically

| Document | Purpose |
| --- | --- |
| [Install AGIOne with ClusterD](./clusterd-agione-best-practices) | The only supported path for new AGIOne deployments: install, precheck, and accept AGIOne through the Web wizard |

### Historical Command-Line Reference

The production download page no longer provides the AGIOne command-line installer. Do not use the documents below for a new deployment. They are retained only for existing environments that already use `./agione` and need to complete maintenance or review historical configuration.

| Document | Purpose |
| --- | --- |
| [Pre-install Check](./agione-precheck-environment-check) | Historical environment check for an existing `./agione` deployment |
| [Single-Node Install](./agione-quick-install) | Historical single-node command-line installation reference |
| [Multi-Node Install](./agione-multi-node-install) | Historical host-mode multi-node reference |
| [Configuration Fields](./agione-install-config-reference) | Historical `/root/agione-install.yml` field reference |

### Onboard Compute

| Document | Purpose |
| --- | --- |
| [Before You Start](./deployment-requirements-for-managing-compute-nodes) | Whether accelerators, operating systems, capacity, and network are ready |
| [Install Compute](./quick-install-with-agione-clusterd) | Onboard GPU / NPU nodes and activate components from the Web interface |
| [Compute Cluster CLI](./quick-install-for-managing-compute-nodes) | Prepare a Kubernetes compute cluster and its components; this does not install the AGIOne platform |

### After Deployment

| Document | Purpose |
| --- | --- |
| [Operations Edition](./post-deployment/operation-edition) | Business configuration and go-live checks for the Operations Edition |
| [Enterprise Internal Edition](./post-deployment/enterprise-internal-edition) | Initialization, confirmation, and go-live checks for internal enterprise use |

### ClusterD

ClusterD is the Web program used during installation. It runs on the control host. If the control host does not have ClusterD yet, start with the quick install.

| Document | Purpose |
| --- | --- |
| [What ClusterD Does](./clusterd-overview) | What ClusterD is, and how it relates to AGIOne |
| [Install, Upgrade, and Uninstall](./clusterd/) | Quick install, full installation, upgrade, and removal |
