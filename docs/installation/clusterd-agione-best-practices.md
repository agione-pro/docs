---
next:
  text: Prepare for Compute Onboarding
  link: /installation/deployment-requirements-for-managing-compute-nodes
---

# Install AGIOne

## Introduction

Use the ClusterD web wizard for new AGIOne deployments. This guide walks through a single-node offline installation on an Ubuntu 22.04 x86_64 host. The same wizard supports multi-node deployment: check connectivity, storage, and scheduling capacity for each node in the selected topology. Read the [Deployment Guide](./agione-deployment-requirements) before requesting hosts.

**Where should you start?**

| Your situation | Start here |
| --- | --- |
| You have not chosen hosts or disks | Read [2. Prerequisites](#_2-prerequisites) and [3. Network Configuration](#_3-network-configuration) |
| ClusterD is not installed | Start with [4.1 Obtain and Verify the Package](#_4-1-obtain-and-verify-the-package) |
| ClusterD is ready | Go to [4.3 Create an Account and Open the Wizard](#_4-3-create-an-account-and-open-the-wizard); sign in directly if you already have an account |
| A target node already has a mounted data disk | Read [Reuse an Existing Filesystem](#reuse-existing-filesystem) and check what actually backs the data root. Do not authorize initialization of a disk that holds data |

To learn about ClusterD or maintain it later, see [What Is ClusterD?](./clusterd-overview) and [Install, Upgrade, and Uninstall](./clusterd/).

## Deployment Timeline

| Stage | Action | Continue when |
| --- | --- | --- |
| 1. Plan | Confirm architecture, node count, disks, SSH, and access addresses | Target inventory and network plan are agreed |
| 2. Install ClusterD | Download, verify twice, install, and check the web page | Service is `active` and the web page opens |
| 3. Open the wizard | Sign in to ClusterD and open AGIOne Deployment → Deployment Wizard | Step 1, Deployment setup, opens |
| 4. Configure deployment | In step 1, enter basic settings, the maintenance and cluster nodes, network, storage, and logging | Check the node addresses and storage mode, then select Save and run check |
| 5. Check and confirm | Read the environment check in step 2; review configuration and delivered services in step 3 | No technical blockers remain; targets, storage actions, and required risk acknowledgments have been reviewed |
| 6. Deploy and verify | Wait for verification in step 4; check the platform overview and AGIOne URL in step 5 | Installation and runtime verification pass; sign-in and licensing are checked separately |
| 7. Finish | Record the handover; clean up test resources only when needed | Cleanup scope matches actual resource state |

## Terminology Quick Reference

| Term | Plain-language explanation |
| --- | --- |
| ClusterD control host | Runs the installation web page and stores tasks and deployment resources; it is not the AGIOne business service itself |
| Maintenance node | Receives deployment instructions from ClusterD, checks the environment, prepares resources, and runs installation. It can be the first cluster node |
| Target node | Runs Kubernetes, middleware, and AGIOne; it may be the same machine as the ClusterD control host |
| Topology | How services are distributed across machines and what failures the arrangement can tolerate |
| Bundle / Manifest | A Bundle contains deployment resources; its Manifest describes versions, files, and digests. Use a matching pair |
| CPU architecture | `x86_64` and `arm64` are different processor architectures. Programs and images must match the target architecture |
| CIDR | A network range such as `10.68.0.0/16`; Service and Pod ranges must not conflict with nodes or existing networks |
| NodePort | Kubernetes service ports reserved on nodes; not the ClusterD login port or the console HTTPS port |
| Dedicated data device | A whole disk reserved for AGIOne. Prefer a blank disk; any automatic cleanup requires explicit authorization |
| Existing filesystem reuse | Stores persistent data at `/var/lib/agione/local-path` on the filesystem that already backs it, without formatting a disk |
| PVC / PV | An application's persistent-storage claim and its backing storage resource; healthy Pods alone do not prove correct disk placement |
| NAS / NFS | Network-shared storage; log sharing here uses NFS, not SMB/CIFS |
| Runtime verified | Actual node and service state has been checked, beyond a successful installer exit |

## 1. About This Guide

| Item | Example scope |
| --- | --- |
| Installation method | ClusterD, the maintenance node, and the first cluster node share one host. The deployment uses All in One, offline assets, and an existing filesystem. |
| Live verification | ClusterD `v2.68-202612261004` x86_64 full package in a low-resource lab. No dedicated disk was initialized. |
| Screenshots | Step 1 shows an unsaved form from the same release. Verification screenshots come from the actual deployment record. Addresses and the deployment name have been replaced with example values. |
| Other scenarios | Verify ARM64, multiple nodes, online installation, NAS, and dedicated disks separately against the release being delivered. |

::: warning Lab results are not production sizing
This deployment reuses the system filesystem and verifies the workflow in a low-resource lab. For production delivery, request the resources below and run the environment check for the release you will deploy.
:::

## 2. Prerequisites

Target nodes need Ubuntu 22.04, a common CPU architecture, working SSH, and privilege elevation. For production, request **16 vCPUs and 32 GiB of memory per target node**. A standard fresh installation also needs **at least 160 GiB of data storage per node**; for a mounted filesystem, check free space rather than advertised capacity. Budget for ClusterD control-host storage separately; see the [Deployment Guide](./agione-deployment-requirements). The selected topology must still pass scheduling capacity precheck.

### 2.1 Example Host and Access Plan

| Item | Example value or resource | What to confirm |
| --- | --- | --- |
| OS and architecture | Ubuntu 22.04 LTS, `x86_64` | Match the ClusterD package to the control host and the deployment resources to the cluster nodes |
| CPU / memory | 16 vCPU / 32 GiB recommended for production | Request this per target node; the selected topology and workload must still pass precheck |
| System disk | Size for actual control-host and target-node use | Budget for the archive, extracted files, offline resources, and temporary files, not just the archive size |
| AGIOne data storage | This example reuses the system filesystem; use standard sizing for production | A standard fresh install needs at least 160 GiB: total capacity for a dedicated device, free capacity for an existing filesystem |
| Maintenance node / first cluster node | Both use `10.10.0.11` in the example | Use reachable site addresses. Reuse the first node's connection only when the maintenance and first nodes have the same address and authentication |
| ClusterD web page | `http://<ClusterD-IP>:18093/` | Restrict access to trusted operations sources, not an unrestricted public network |
| AGIOne web page | HTTPS `18090` | Separate from the ClusterD port; client routing, firewall, security groups, and DNS must agree |
| SSH | `22`, password or public-key authentication | ClusterD can reach the maintenance node, and the maintenance node can reach the cluster nodes |

Prepare physical or cloud hosts for the same roles. Cloud provisioning, security groups, and access-key management are outside the deployment wizard. SSH authentication fields do not take cloud access keys.

### 2.2 Separate Program Directories from the Data Disk

| Path | Location | Purpose |
| --- | --- | --- |
| `/opt/clusterd-packages` | ClusterD control host | Downloaded packages and extracted directories, not the runtime data root |
| `/opt/agione-clusterd` | ClusterD control host | ClusterD program and bundled execution engine |
| `/etc/agione-clusterd` | ClusterD control host | ClusterD configuration; private-key files are placed under the site's controlled policy |
| `/var/lib/agione-clusterd` | ClusterD control host | Accounts, task records, cache, and offline resources |
| `/var/lib/agione/local-path` | Each AGIOne target node | AGIOne persistent-storage root; reuse uses an existing filesystem, while dedicated-device mode mounts the selected device here |
| `/var/lib/agione/local-path/runtime` | AGIOne target node | Application runtime root derived from the storage plan, not another ClusterD program directory |

For this same-host example, enter the machine's reachable address as the maintenance node and reuse that address and SSH authentication for the first node. Do not enter `127.0.0.1` from the computer running the browser. Installing ClusterD does not select the AGIOne data disk; check the actual mode under Storage configuration.

### 2.3 Single Node, Multiple Nodes, and Architectures

- This example uses one node. For multiple nodes, prepare SSH information and an independent storage probe for every node; install ClusterD on the control host only once.
- Select the ClusterD package for the **control host's architecture**. Select the wizard's CPU architecture for the **AGIOne targets**. Nodes in one AGIOne cluster should use the same architecture.
- Choose the published ARM package and matching digest for an ARM64 host. Renaming a file or editing the URL does not change its architecture.
- A control-host/target cross-architecture combination needs complete target-architecture resources. It is not included in this example's live acceptance. See [Deployment Overview](./agione-deployment-requirements) for production sizing and availability planning.

## 3. Network Configuration

Confirm that installers can reach ClusterD (TCP `18093` by default), ClusterD can reach the maintenance node over SSH, and the maintenance node can reach the cluster nodes over SSH. For multiple nodes, confirm private connectivity and plan non-overlapping Pod and Service networks. AGIOne uses a separate user-facing endpoint (HTTPS `18090` in this example). See [Network configuration](#wizard-network).

## 4. Product Installation

### 4.1 Obtain and Verify the Package

The package and commands for this example follow. Installation, upgrade, and removal for other releases are in [Install, Upgrade, and Uninstall](./clusterd/).

**ClusterD release download page:**

[Open the AGIOne and ClusterD release download page]({{DOCS_RELEASE_PAGE_URL_EN}})

The download page provides graphical deployment packages only. On desktop, X86 is on the left and ARM is on the right; on narrow screens, X86 is above ARM. Both have a light package, a full package, and matching SHA-256 files. Use `uname -m` on the control host to select the architecture. Choose the full package to use its bundled offline resources.

The live example used `agione-clusterd-full-x86-release-v2.68-202612261004.tar.gz`. For delivery, use the agreed release and copy its **exact filename and download URL**. Open the corresponding `.sha256` file and copy **the 64 hexadecimal characters at the start of the line**, not the link or the filename after the digest.

Run these commands on the **ClusterD control host**. For an air-gapped host, transfer the same archive using delivery media or `scp`, skip `curl`, and retain both verification steps.

```bash
sudo -i
bash
set -e
mkdir -p /opt/clusterd-packages
cd /opt/clusterd-packages

CLUSTERD_PACKAGE_NAME="<DOWNLOADED_PACKAGE_FILENAME.tar.gz>"
# Copy the package URL and matching SHA-256 value from the release download page.
CLUSTERD_PACKAGE_URL="<CLUSTERD_PACKAGE_URL_FROM_DOWNLOAD_PAGE>"
CLUSTERD_PACKAGE_SHA256="<TRUSTED_OUTER_ARCHIVE_SHA256>"

curl --fail --location --output "$CLUSTERD_PACKAGE_NAME" "$CLUSTERD_PACKAGE_URL"
printf '%s  %s\n' "$CLUSTERD_PACKAGE_SHA256" "$CLUSTERD_PACKAGE_NAME" | sha256sum -c -
tar -xzf "$CLUSTERD_PACKAGE_NAME"
cd "${CLUSTERD_PACKAGE_NAME%.tar.gz}"
bash verify.sh
```

**Continue when:** the archive reports `OK` and the entire `verify.sh` command exits successfully. SHA-256 is not MD5. A digest calculated from the newly downloaded file is not its trusted reference. Stop on any failure, check release and integrity, and never edit manifests to bypass verification.

### 4.2 Install and Open ClusterD

This step starts the installation web page; it does not deploy AGIOne yet. Initial verification still needs system `python3`; the full package's embedded Python cannot replace it. See [ClusterD Installation, Upgrade, and Uninstallation](./clusterd/) for prerequisites, architecture checks, and complete upgrade/removal instructions.

![Workflow diagram from package verification to an available ClusterD web page](./images/clusterd-best-practices/01-install.svg)

Continue in the extracted directory, in the same root Bash. Store the complete log outside that directory so package contents remain unchanged.

```bash
bash install.sh install --dry-run
CLUSTERD_INSTALL_LOG=/var/log/agione-clusterd-install.log
if bash install.sh install > "$CLUSTERD_INSTALL_LOG" 2>&1; then
  tail -n 20 "$CLUSTERD_INSTALL_LOG"
else
  tail -n 100 "$CLUSTERD_INSTALL_LOG"
  false
fi
systemctl is-active agione-clusterd
curl --fail --silent --show-error --output /dev/null \
  --write-out 'HTTP %{http_code}\n' http://127.0.0.1:18093/
```

**Success:** dry-run passes, installation reports `agione-clusterd-install-ok`, the service is `active`, and the web page returns `HTTP 200`. Open `http://<ClusterD-IP>:18093/`. **Failure:** inspect the log first. If local access works but remote access fails, check listening address, routing, and security groups instead of reinstalling. Processing a multi-GB full package can take time; wait for the current command to finish.

### 4.3 Create an Account and Open the Wizard

First access creates a **ClusterD login account**, not the target host's SSH account or the AGIOne account supplied after deployment.

| Field or action | Example | Meaning and requirement |
| --- | --- | --- |
| Username | `deploy-user` | ClusterD login name; follow the site's account naming policy |
| Password | Enter a separate strong password in the page | Do not reuse SSH passwords or put it in documentation, command history, or tickets. Follow the current page's length validation |
| Create account | Click on first initialization | Creates the ClusterD login account, not an AGIOne cluster |
| Login | Click on subsequent visits | Use the same ClusterD username and password already created |

After login, open **AGIOne Deployment → Deployment Wizard**. Start with step 1, **Deployment setup**. If you remain on the login page, inspect the error and account inputs; do not reinitialize an existing instance.

### 4.4 Step 1: Choose the Topology and Installation Resources

Open **Deployment setup**. Start with **Basic configuration**, then scroll to the maintenance node, cluster nodes, network, and storage. These are sections of the same step, not separate topology or service selection pages.

![Basic configuration in Deployment setup: architecture, topology, offline mode, and cluster name](./images/clusterd-best-practices/wizard-basic-configuration.png)

| Field | Example and guidance |
| --- | --- |
| Architecture | This example uses `x86_64`. Choose `x86_64` or `arm64` for the AGIOne targets, not for the computer running the browser |
| Cluster topology | This example chooses **All in One** for one host. **Primary/Standby** uses two. **Multi-node deployment (3+ nodes)** also requires planning failure domains, capacity, and connectivity |
| Network mode | Choose **Offline maintenance** for this example. Before selecting **Internet access**, check connectivity to the release source and resource availability for the selected architecture. Investigate an unavailable option instead of bypassing it |
| Cluster name | Example: `agione-single-node`. Use a name that identifies the environment so you can find its tasks and details later |

**Prepare offline resources:** Prefer the ClusterD full package for your architecture. The maintenance node looks for resources in its offline directory first. ClusterD can supply missing categories from resources it has already imported. If the page asks for more resources, copy the matching archive and Manifest from the same release to the directory shown on the maintenance node. The environment check verifies these resources; passing the outer archive checksum alone is not enough.

### 4.5 Step 1: Enter the Maintenance and Cluster Nodes

![Maintenance-node SSH fields and the option to reuse its connection for the first node](./images/clusterd-best-practices/wizard-node-connections.png)

1. Under **Maintenance node**, enter the IP address or hostname reachable from ClusterD, the SSH port, login identity, and authentication method. Use **Test connectivity** in this section to test SSH; it is not the full environment check.
2. Under **Cluster nodes**, enter the private address used for communication between nodes. Select **The first node shares the maintenance node’s IP address and SSH credentials** only if both match. They share one host in this example.
3. Give each node a unique private IP address reachable from the maintenance node. If the maintenance SSH endpoint differs from the first node's private IP, clear the option and enter the addresses separately. Reuse SSH settings only if the nodes use the same port, login method, and credentials.

Enter SSH passwords only in the form. For key authentication, specify a key path that ClusterD can read under your delivery policy; do not upload or publish the private key. For `sudo`, use a non-root user that can elevate privileges, and configure a sudo password or passwordless sudo according to site policy. Verify again after changing the address, port, or authentication.

### 4.6 Step 1: Plan Networking and Console Access {#wizard-network}

![Network configuration showing the HTTPS port and advanced network settings](./images/clusterd-best-practices/wizard-network.png)

| Where | Example or what to check |
| --- | --- |
| External access address | Optional IP address or hostname to add to the Kubernetes API TLS certificate. This does not open network access. Omit the scheme, port, and path. Use Platform overview for the final AGIOne URL |
| Console protocol and port | This example uses **HTTPS** on `18090`, separate from ClusterD's `18093`. HTTP or dual protocol requires acknowledgment of plaintext risks; prefer HTTPS for production |
| Advanced options → Service CIDR and Cluster CIDR | Example: Service `10.68.0.0/16` and Pod (Cluster CIDR) `172.20.0.0/16`. Keep them separate from each other, node networks, VPCs, and existing ranges |
| Advanced options → NodePort, max Pods, DNS domain | Example: `30000-32767`, `110`, and `cluster.local`. Check ports and capacity for this topology after making changes |
| Advanced options → NTP | By default the first cluster node is the time source for other nodes. You can specify a different NTP server. Confirm that UDP `123` is reachable on the time source |

Align firewalls, security groups, and DNS with the actual endpoints. If the browser does not trust the example's self-signed certificate, configure trust according to site policy or use a trusted certificate that matches the production hostname.

### 4.7 Step 1: Choose Storage and Logging

![Storage configuration using an existing filesystem and structured log persistence](./images/clusterd-best-practices/wizard-storage-logging.png)

#### Reuse an Existing Filesystem {#reuse-existing-filesystem}

This example chooses **Use existing filesystem**. The installer uses `/var/lib/agione/local-path` without formatting or initializing a device. The application runtime root is derived as `/var/lib/agione/local-path/runtime`.

- This mode does not show a mounted-disk picker. If you have an existing `/data` mount, confirm which filesystem actually backs the AGIOne data root under your site's storage plan. Selecting reuse does not automatically place data on `/data`.
- Use `findmnt -T /var/lib/agione/local-path` to identify the backing mount and `df -h /var/lib/agione/local-path` to check free space. If the path does not exist yet, check the planned mount point. On the system disk, the OS and AGIOne data share a storage failure domain.

#### Specify a Dedicated Data Device

For production, you can prepare a dedicated device for each node. Under **Dedicated data device**, click **Detect disks** for each node. Choose a whole device after checking its name, mount, capacity, and eligibility in the current result. Do not reuse a sample device name or enter a partition or mount path.

::: warning Dedicated-disk preparation can erase old signatures and partitions
The current installer prepares explicitly selected, eligible disks and can remove old filesystem signatures or partitions. **Auto-clean eligible** does not establish that a disk is empty. Do not use a disk that holds business data. System disks, active mounts, swap devices, and ambiguous devices remain blocked. Check the device and confirm authorization before submitting the deployment.
:::

#### Choose Where Logs Are Stored

In the runtime log storage section, this example selects **Cluster local storage**. Check the local directory and archive node. Leave the archive node blank to use the first core node. The log path is separate from the application data root; verify both mounts if they should use the same disk.

For **Shared NAS**, prepare an existing NFS export and confirm that the archive node has an NFS client, can reach the export, and has write access. A failed mount does not fall back to local storage.

### 4.8 Step 2: Run the Environment Check

After step 1, click **Save and run check**. ClusterD checks the **operating system**, **node resources and software**, then **installation configuration**. A failed stage can prevent later checks from running.

| Result | What to do |
| --- | --- |
| Technical blockers | Check the affected node, stage, and task log. Fix the OS version, SSH access, capacity, disk, network, or other reported issue, then check again. Do not skip blockers |
| No blockers, but precheck notices | Review the impact and check it again at confirmation. This example had three notices: low-resource test mode, memory below the recommendation, and existing-filesystem reuse |
| Ready to continue | Confirm the checks apply to the current configuration, then select **Review deployment**. Recheck after changing topology, addresses, resources, or storage |

![The completed environment-check log in Operation history: zero technical blockers and three non-blocking risks](./images/clusterd-best-practices/precheck-record.png)

To find the record later, open **View detail → Operation history**, find the environment-check task, then select **View logs**. The screenshot shows this lab's result only. For production, use the environment check for your deployment.

### 4.9 Step 3: Review the Deployment

In **Review deployment**, check **Deployment configuration**, **Cluster nodes**, and **Service delivery**. The included services are Platform foundation, On-Prem, and On-Cloud. ISync is marked as not included. Correct configuration errors before proceeding; confirmation does not override the check.

1. Verify the cluster name, architecture, topology, installation mode, node addresses, network, and storage.
2. Click **Start deployment**. In the dialog, verify **Filesystem reuse scope** and **No formatting** for reuse. For dedicated storage, check each device listed under **Disk initialization scope**.
3. Read the precheck notices. When their impact is acceptable, choose **Confirm and install**. Do not submit again if the page takes time to update.

After installation starts, use Deployment progress and, when it is ready, Platform overview. The earlier confirmation dialog cannot be reopened for a completed deployment.

### 4.10 Step 4: Follow Deployment Progress

**Deployment progress** shows the current state. Leaving the page does not cancel the task. Reopen the same deployment and use **Live logs** for the current task, or go to **View detail → Operation history** and select **View logs** for the installation task. If the wizard cannot read the latest status, let it retry instead of starting another deployment. If the task fails, identify the stage in its log before making changes.

![Step 4 Deployment progress with a verified result and links to logs and Platform overview](./images/clusterd-best-practices/deployment-progress.png)

![Actual task record showing completed installation stages and the success status](./images/clusterd-best-practices/deployment-task.png)

This image shows the completed task record, not an in-progress screen. The operation history shows about **35 minutes** for this installation. Resource preparation time, node count, and environment affect duration; do not treat it as a delivery target.

## 5. Verify the Result

### 5.1 Step 5: Check the Platform Overview and Actual Storage

When the wizard shows **Deployment verified**, open **Platform overview**. Check the state, access URL, basic information, resources, and network. Use **View detail** to inspect nodes and services.

![Step 5 Platform overview: deployment verified, with the AGIOne URL and cluster information](./images/clusterd-best-practices/deployment-overview.png)

The resource figures shown above describe the lab host. Use the [production sizing](#_2-prerequisites) for resource requests, and check actual free storage during acceptance.

| Check | This single-node result | How to verify at your site |
| --- | --- | --- |
| Installation task and cluster | Installation succeeded; cluster state was `ready` | Confirm this is your task and check the runtime verification result |
| Kubernetes | One node; all 29 running Pods were Ready | Counts depend on topology and release. Check the node, platform components, and application Pods |
| Data storage | `/var/lib/agione/local-path` was on the existing system filesystem; no dedicated disk was initialized | Check the backing mount, free space, and persistent volumes, not just the directory name |
| AGIOne access | The HTTPS root endpoint on `18090` returned HTTP `200` | Use the URL shown to check TLS, sign-in, and business access. HTTP `200` does not verify licensing |

Run these read-only checks on the target node:

```bash
findmnt -T /var/lib/agione/local-path
findmnt -T /var/lib/agione/local-path/runtime
df -h /var/lib/agione/local-path
sudo k3s kubectl get nodes -o wide
sudo k3s kubectl get pods -A
sudo k3s kubectl get pv,pvc -A
```

Nodes should be `Ready`, long-running Pods should be ready, initialization Jobs can be `Completed`, and required PVCs should be `Bound`. If logging is enabled, verify the actual log mount and check for writes separately.

### 5.2 Obtain the Account and Open AGIOne

Use the AGIOne **Web access URL** shown in Platform overview or deployment details, not ClusterD's `18093`. Follow site policy for viewing or downloading the account credentials and handling them securely. Keep plaintext credentials out of screenshots, commands, URLs, Git, chat, and tickets.

The technical check in this example used the root endpoint, in the form `https://<node-or-external-address>:18090/`. To sign in, use the address shown in the interface and the corresponding account.

### 5.3 Verify Licensing and Business Access

A working deployment and authorized business access are separate checks. Complete the applicable [purchase and activation](../license/activation-code-activation) steps, then sign in with the delivered account and check the business pages. Do not mark sign-in or licensing as passed if you did not verify it. If you see `platform_license_expired`, check the subscription before taking any action on the deployment.

## 6. Troubleshooting and Next Steps

| Symptom | Check first | Do not |
| --- | --- | --- |
| ClusterD works locally but not from another computer | Listening address, routing, firewall, and security groups for `18093` | Reinstall AGIOne |
| Online mode unavailable | Connectivity test, release-source configuration, target-architecture Release, signatures, and digests | Force it merely because the browser has internet access |
| Offline assets not ready | Matching Bundle/Manifest, architecture, completed import, and verification | Mix Releases or rename files to imitate compatibility |
| A dedicated device is blocked | Actual device, partitions, filesystem, mounts, and swap state; use Detect disks again | Force an erase or bypass the check |
| You want to reuse an existing `/data` mount | Whether it actually backs the AGIOne data root and has enough free space | Assume reuse auto-selects `/data`, or initialize a disk holding data as an empty disk |
| System disk runs out of space | Separate ClusterD download/extraction/cache usage from AGIOne storage and inspect actual mounts | Assume choosing an application disk moved ClusterD caches |
| NAS mount or writes fail | NFS client, routing, export, and write permissions on the archive node | Assume a failed mount will fall back to local storage |
| Task succeeded but runtime is pending | Reverification, node/Pod/component state, and detailed report | Treat the task exit code as complete acceptance |
| Account cannot log in | Entry URL, account file, time, product auth logs; distinguish credentials from subscription expiry | Paste passwords into tickets or invent plaintext auth requests |
| `platform_license_expired` | Effective subscription and authorization state | Delete the cluster or reinstall its database |

The installation wizard covers topology, resources, networking, nodes, services, and precheck. **Resource sync**, **Delivery rollout**, and **middleware external access** are later maintenance operations. Do not run synchronization/redeployment or expose middleware ports simply to solve login, licensing, or entry issues. Upgrading ClusterD does not upgrade AGIOne business services; see [ClusterD Upgrade](./clusterd/#_6-upgrade-clusterd).

## 7. Clean Up a Test Environment

Use this section only when the environment is no longer needed. It is not a mandatory post-installation step. **Reading this page does not clean any host automatically.**

![Diagram distinguishing environment removal from record-only deletion](./images/clusterd-best-practices/10-cleanup.svg)

| Goal | Correct scope and action |
| --- | --- |
| Temporarily stop using ClusterD | Stopping ClusterD does not uninstall remote AGIOne; act on the intended service |
| Uninstall AGIOne | In that deployment's delete/uninstall entry, select “Uninstall environment & delete record.” Review impact first, including nodes, data deletion, blockers, and deployment name, before explicit execution |
| Delete the ClusterD record only | Removes local tracking, not remote Kubernetes, services, or data; not a substitute for environment removal |
| Remove the ClusterD program | Complete and verify any required remote cleanup first, then follow [ClusterD Uninstallation](./clusterd/#_7-uninstall-clusterd) |
| Release test cloud resources | Check ownership of ECS, data disks, EIPs, and other resources in the cloud console. Remove only dedicated test resources, not shared VPCs/subnets or unrelated workloads |

Environment removal is destructive; the data owner must decide retention/deletion beforehand. Resolve blocked previews instead of running `rm -rf` on the runtime root, deleting PVCs, or formatting disks. After cleanup, inspect the task, target hosts, and cloud inventory. An unavailable web page, missing record, or successful command exit alone is not proof of remote cleanup.

## 8. Delivery Checklist

- [ ] Record package version, architecture, and trusted SHA-256; both outer-archive and internal verification pass.
- [ ] ClusterD login works; targets, networking, and storage agree with the wizard.
- [ ] SSH and the storage mode are verified. For dedicated disks, check each node's probe and initialization scope.
- [ ] The environment check has no technical blockers; notices and scope were reviewed before deployment.
- [ ] Installation succeeds, nodes/components/services match this Release, and runtime verification is complete.
- [ ] Check actual mounts for runtime root, persistent volumes, and logs, not only directory names.
- [ ] Verify AGIOne URL, TLS, account file, and login; no sensitive file enters the documentation repository.
- [ ] Record subscription and business availability separately; unverified items are not marked passed.
- [ ] When releasing a test environment, record actual cleanup scope and final resource state.

**Verified in this example:** offline single-node installation using the new x86 full package, reuse of the system filesystem, successful installation, Ready Pods, and a reachable HTTPS endpoint. **Not covered:** dedicated disk initialization, reuse of a separately mounted data disk, ARM64, multiple nodes, online releases, NAS, production TLS, or business licensing. Verify those separately for the topology, configuration, and release being delivered.
