# View AGIOne Models and Quotas in WorkSwarm

Open **AGIOne** in the WorkSwarm sidebar to see which models your model API key can access, check the key's quota, and look up published protocols. The app does not add models to WorkSwarm or run inference.

## Before You Begin

1. Install [openJiuwen WorkSwarm](https://openjiuwen.com/en/workswarm) for **Windows (personal desktop edition)**. This guide does not cover the team edition or remote hosts. The steps below use the app's Chinese labels.
2. Sign in to your AGIOne site and get a **model API key** from that site. You don't need a system access key to view models or check the model key's quota.
3. Follow the [AGIOne for WorkSwarm installation guide on GitHub](https://github.com/agione-ai/agione-jiuwen#install). Check the linked release notes for compatibility and download the installation package, not a source archive. Do not use the WorkSwarm Extensions marketplace.

## Install the Sidebar App

1. Quit WorkSwarm from the Windows system tray. Do not just close its window.
2. Press `Win + R` and open `%USERPROFILE%\.jiuwenswarm\application_plugins`. If you use a custom data directory, use that location. Create `application_plugins` under the data directory if it does not exist.
3. Extract the ZIP and copy the entire `agione-workspace` folder into `application_plugins`. The default manifest path is `%USERPROFILE%\.jiuwenswarm\application_plugins\agione-workspace\extension.yaml`. Do not add another folder level.
4. Restart WorkSwarm and select **AGIOne** in the sidebar. Check for **AGIOne 站点** (AGIOne site) and **可用模型** (Available models).

> Before upgrading, move the old `agione-workspace` folder outside `application_plugins` as a backup. Do not leave both versions in the scan folder. An upgrade can reuse the site and credentials saved for the current Windows user.

## Configure the Key and Retrieve Available Models

1. Check the **AGIOne 站点** (AGIOne site) at the top of the page. If it did not issue your key, expand **切换站点** (Switch site), enter the trusted AGIOne HTTPS address, and select **切换到此站点** (Switch to this site). Sites do not share credentials.
2. Under **可用模型** (Available models), expand **配置模型调用密钥** (Configure model API key). Enter the key and select **验证并保存模型密钥** (Verify and save model key). The catalog appears after verification. If a key is already configured, select **刷新模型** (Refresh models).
3. Use **筛选名称或标识** (Filter by name or ID) to find a model. To check protocols, select the models, select **查公开协议** (Check public protocols), and read the **发布协议** (Published protocol) column. An unverified protocol does not mean the model is unavailable. Follow the model's API instructions in AGIOne.

## Check Quotas

Below the catalog, select **查询模型密钥额度** (Check model key quota). The app queries with your saved model API key. Check **当前有效剩余** (Effective amount remaining), then see which limit applies and when it resets, if the platform provides that time. Quota is not current chat usage or an AGIOne bill.

To view the member quota for a system key, expand **高级选项 → 个人消费额度** (Advanced options → Personal spending quota). Under **配置系统访问密钥（AK/SK）** (Configure system access credentials), enter the matching access key (AK) and signing key (SK) from the same site. Select **验证并保存系统密钥** (Verify and save system credentials), then **刷新额度** (Refresh quota) to view the quota and its period. These credentials do not replace the model API key. The app uses the SK to sign requests locally and never sends it to the platform.

## Verify the Results

- **Installation**: The **AGIOne** sidebar item opens the app.
- **Model catalog**: The app shows an updated catalog or reports no visible models for the key. An empty catalog does not mean installation failed.
- **Quota**: The app confirms the update (**模型密钥额度已更新**) and shows the effective remaining amount and any quota details returned by the platform. If an earlier result remains visible, check the query status and data timestamp.

These checks verify installation and queries only. They do not show that a model is enabled, has completed a conversation, or has passed a tool-call test.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| **AGIOne** is missing from the sidebar | Confirm you use the Windows personal desktop edition, quit from the system tray before restarting, and placed `agione-workspace/extension.yaml` directly under the scan folder. If an application extension allowlist is enabled, it must include `AGIOne`. |
| The app cannot connect locally | Open it from the WorkSwarm sidebar, not from the extracted web page. Check that you fully quit and restarted WorkSwarm. |
| The catalog is empty or the key is rejected | Check the site, key type, and model permissions. Use a model API key, not a system access key. Do not rely on the key prefix. |
| The catalog works, but quota lookup is unavailable | Catalog and quota are separate queries. Ask your site administrator if model key quota lookup is supported. An error or missing record does not mean the quota is zero. |

To use an AGIOne model in a WorkSwarm conversation, configure and test it separately in WorkSwarm's model settings. The sidebar app does not change them.

Source code and maintenance: [GitHub repository](https://github.com/agione-ai/agione-jiuwen). Do not share credentials in chats, screenshots, logs, or issue reports.
