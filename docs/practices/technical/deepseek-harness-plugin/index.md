# Use the AGIOne Plugin in DeepSeek Harness

Use one model key with the **AGIOne models and usage** plugin to list and import models you can access. In a Harness session you can check key quota and local usage. If you prefer manual setup or cannot install plugins, see [Add AGIOne as a Model Provider in DeepSeek Harness](../deepseek-harness/).

## Before You Start

1. Install and open [DeepSeek Harness](https://www.deepseek.com/en/harness/).
2. Sign in to your [AGIOne site](https://agione.pro/) and get a **Model API Key** with access to the models you need. Importing models and checking key quota do not require System API credentials. Never put a real key in a conversation, document, or screenshot.

## Install the Plugin

1. Open the [installation guide on GitHub](https://github.com/agione-ai/agione-dsh/blob/main/INSTALL.md) and follow its download link to get the `.tgz` package. For compatibility, check the release notes or `engines.dsh` in `package.json` at the matching tag. Do not use a source archive or extract the `.tgz`.
2. In Harness, open **Plugins** and click **Add plugin** to select the package. To paste its path instead, open the menu next to **Add plugin** and choose **Install a third-party plugin**.

   ![The menu next to Add plugin shows Install a third-party plugin](./images/deepseek-harness-install-entry.png)

   In the **Add plugin** dialog, paste the full local path to the `.tgz` package into **Package name or address**, then click **Install**.

   ![The Add plugin dialog with an empty path field and the Install button](./images/deepseek-harness-install-dialog.png)

3. When installation finishes, click **Enable now**. Under **Installed plugins**, check that the switch next to **AGIOne models and usage** is on.

   ![The switch next to AGIOne models and usage is on](./images/deepseek-harness-plugin-enabled.png)

## Import AGIOne Models

1. Open **Plugins → AGIOne models and usage** and check **Current site**. The plugin defaults to `https://agione.pro`. If a different site issued your key, open **Advanced settings (optional)**. In **AGIOne site**, enter the trusted HTTPS address of the site that issued the key, then click **Save site**. Confirm that **Current site** shows that address before entering the key. Switching sites does not move saved keys or imported models.
2. Under **Models**, enter your **Model API Key** and click **Save key and refresh models**. If the key is already saved for this site, click **Refresh models**.

   ![The Models section after switching sites, with an empty Model API Key field and the Save key and refresh models button](./images/deepseek-harness-model-key.png)
3. Select your models and click **Add to native model settings**. The plugin uses the first protocol AGIOne lists for each model. If it cannot confirm or support that protocol, it does not import the selection.

## Verify the Connection and Check Usage

1. Check that the session's model selector lists the AGIOne model you imported.
2. Select it, open the **AGIOne** tab, and click **Refresh Key quota**. Check the remaining quota and any limits reported for that model's key. This does not send a model message.
3. To test the connection, send the selected model a short message and check for a complete reply. To verify the platform record, find the request in the AGIOne call logs. The test makes a real model call and may consume quota. A model list or quota lookup alone does not prove the model can reply.

::: tip Keep These Three Measures Separate
**Current key quota** comes from the platform and applies to the model key. **Session usage** is the token and cache data Harness records locally for the session, not the amount charged. **Personal Credits** belong to the account linked to the System API credentials. Check them separately in Advanced settings.
:::

## Configuration Checks

- **The model directory is empty or access is denied:** Check that the current site issued the Model API Key and that it grants access to your model. Then refresh the models.
- **The model is listed but its protocol could not be confirmed:** Check whether AGIOne has published a protocol for that exact model. If the model is non-public and the interface offers a signed lookup, you can use authorized System API credentials to approve it for this import only. This does not replace the Model API Key or bypass an unsupported protocol.
- **The old interface is still visible after an upgrade:** Add the new package without uninstalling the old one. If the old interface remains, save your work, quit Harness completely, and reopen it.
