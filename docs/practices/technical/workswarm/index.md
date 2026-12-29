# View AGIOne Models and Quotas in WorkSwarm

Install the **AGIOne Models and Quotas** system extension to look up available models, published protocols, and quotas in WorkSwarm **Settings**. The extension does not add models, run inference, or look up bills. Screenshots use sample data.

## Before You Begin

1. Install [openJiuwen WorkSwarm](https://openjiuwen.com/en/workswarm) for **Windows (personal desktop edition)**. These steps apply to WorkSwarm `0.2.10` with the AGIOne system extension `1.2.3`. They do not apply to WorkSwarm `0.2.9`, the team edition, remote hosts, or the legacy sidebar app.
2. Get a **model API key** from your AGIOne site. You do not need system access credentials to look up models or check the model key quota.
3. See the [new system extension's installation guide on GitHub](https://github.com/agione-ai/agione-jiuwen/blob/main/agione-system-extension/README_EN.md#install-and-open). Check [AtomGit Releases](https://atomgit.com/agione-ai/agione-jiuwen/releases) for a compatible **system extension ZIP** that supports English and Simplified Chinese. If you see only the legacy `1.1.2` sidebar package, ask the maintainer for the new system extension. Do not upload the legacy package or a source archive.

## Install and Open the System Extension

1. In WorkSwarm, open **Extensions** in the sidebar and choose **My Extensions → Create → Create from file**. Select the intact system extension ZIP and select **Confirm**. **Do not extract it or copy it to `application_plugins`.** If installation prompts about other enabled system extensions, cancel and check the impact before proceeding.

   ![Create from file dialog with a control for selecting the system extension ZIP](./images/workswarm-upload-package.png)
2. Under **My Extensions**, confirm that the AGIOne extension is enabled. Open **Settings → AGIOne Models and Quotas** instead of the legacy **AGIOne** item in the sidebar.
3. Select **English** in the extension. To switch back, select **Switch to Simplified Chinese**. The extension remembers your choice separately from the WorkSwarm language.
4. Select **Load local configuration**. Load it again after switching languages; you do not need to re-enter saved keys. Loading does not contact AGIOne or reveal the keys.

   ![AGIOne settings showing the language control and Load local configuration](./images/workswarm-settings-entry.png)

> When upgrading from the sidebar app, you can quit WorkSwarm, move the old `agione-workspace` folder out of `application_plugins` as a backup, and reopen WorkSwarm to install the new extension. The legacy plugin folder does not contain the credential store. The same Windows user on the same computer can reuse the saved site and keys.

## Configure the Key and Retrieve Available Models

1. Check **Current AGIOne site**. If it did not issue your key, enter the trusted HTTPS address and select **Switch site**. Sites store credentials separately.
2. Under **Model API key**, enter the key and select **Verify and save model API key**. If you see **Saved**, select **Look up available models**. Use **Replace model API key** only to change the key. Failed verification leaves the saved key unchanged.
3. To narrow the list, enter a model name or ID and select **Look up available models**. The extension shows up to 12 matches. Select **Look up public protocol** on a model card to check that model. If system credentials are configured, you can also select **Look up with system credentials**. An unverified protocol does not mean the model is unavailable; check the model's API instructions in AGIOne.

![Saved model key, lookup controls, and a sample model card](./images/workswarm-model-catalog.png)

## Check Quotas

### Model Key Quota

Select **Check model key quota**. Look for **Effective amount remaining**, then check which limit applies—the model key, member, or project—and the next reset time if provided. **Quota is separate from chat usage and billing.**

![Sample effective amount remaining, limiting layer, and next reset](./images/workswarm-key-quota.png)

### Personal Spending Quota

Select **Show advanced options**. On first use, enter a matching access key (AK) and signing key (SK) from the same site, then select **Verify and save system credentials**. When saved, select **Check personal spending quota**. The result shows the member's quota period, amount used, and amount remaining, not the tenant balance. The signing key stays on your computer and is used only to sign requests.

![Personal spending quota in Advanced options, with a sample period, amount used, and amount remaining](./images/workswarm-personal-quota.png)

## Verify the Results

- **Installation**: The AGIOne extension opens in Settings and shows **Load local configuration**.
- **Model catalog**: Check the match count and model cards. If no models match, clear the filter and check the key’s model permissions.
- **Model key quota**: The extension shows the effective amount remaining and the data timestamp. It also shows the next reset when the platform provides a reset schedule.

These checks do not add a model to WorkSwarm or verify inference. To use an AGIOne model in a conversation, configure it separately in WorkSwarm's own model settings.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| WorkSwarm rejects the package type | Check the WorkSwarm version and the release asset. Use a system extension ZIP, not a legacy sidebar app, ordinary plugin, or source archive. |
| The AGIOne extension is missing in Settings | Check that it is installed and enabled in **My Extensions**. The old sidebar item does not indicate that the new version is installed. |
| The key is rejected or lacks access | Check its site, type, expiration, and query permissions. System access credentials do not replace a model API key. |
| The catalog works, but there is no quota result | The catalog and quota use different queries. Check the message for availability or permissions. An error or missing quota record does not mean the quota is zero. |

[Source and maintenance](https://github.com/agione-ai/agione-jiuwen). Do not share keys in chats, screenshots, logs, or issue reports.
