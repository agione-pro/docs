# Use the AGIOne Plugin in DeepSeek Harness

Use one model key with the **AGIOne models and usage** plugin to list and import models you can access. In a Harness session you can check key quota and local usage. If you prefer manual setup or cannot install plugins, see [Add AGIOne as a Model Provider in DeepSeek Harness](../deepseek-harness/).

## Before You Start

1. Install and open [DeepSeek Harness](https://www.deepseek.com/en/harness/).
2. Sign in to your [AGIOne site](https://agione.pro/) and get a **Model API Key** with access to the models you need. Never put a real key in a conversation, document, or screenshot.

A Model API Key is all you need for standard model imports and checking the quota for that key. You need a separate **System API AK/SK pair** only to check personal Credits or to run a signed lookup when the public catalog cannot confirm a non-public model's protocol.

::: warning Check the plugin version before downloading
AGIOne plugin `0.14.1` has been verified to load in DeepSeek Harness `0.3.0-rc.2`. Plugin `0.14.0` supports only Harness `0.2.2-rc.5`. After you upgrade to `0.3.0-rc.2`, Harness won't load the old plugin even if its switch is on.

If the release page lists only the old package, [set up AGIOne manually](../deepseek-harness/). Don't substitute the old package or bypass the compatibility check. For other Harness versions, check the applicable plugin release notes.
:::

## Install the Plugin

1. Download a compatible `.tgz` package from [AtomGit Releases](https://atomgit.com/agione-ai/agione-dsh/releases). Check the release notes or `engines.dsh` in `package.json` at the matching tag for compatibility. Do not use a source archive or extract the `.tgz`.
2. For a first-time installation, open **Plugins** in Harness. Open the menu next to **Add plugin** and choose **Install a third-party plugin**. If you are upgrading from `0.14.0` to `0.14.1`, see the upgrade steps below first.

   ![The menu next to Add plugin shows Install a third-party plugin](./images/deepseek-harness-install-entry.png)

   In the **Add plugin** dialog, paste the full local path to the `.tgz` package into **Package name or address**, then click **Install**.

   ![The Add plugin dialog with an empty path field and the Install button](./images/deepseek-harness-install-dialog.png)

3. If **Enable now** appears after installation, click it. Under **Installed plugins**, check that the switch next to **AGIOne models and usage** is on. Open the plugin entry, check its version, and confirm that its component shows **Running**.

   ![The switch next to AGIOne models and usage is on](./images/deepseek-harness-plugin-enabled.png)

### Upgrade from 0.14.0 to 0.14.1

Get a compatible `0.14.1` package first. Then open **AGIOne models and usage** under **Installed plugins** and click **Uninstall**. Follow the steps above to install and enable the new version. If Harness prompts you to restart, follow the prompt.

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
- **Current key quota**: The model key quota reported by the platform.
- **Session usage**: Token and cache data Harness records locally for the session. This is not the amount charged.
- **Personal Credits**: The quota for the account linked to the System API credentials. Check it separately in Advanced settings.
:::

## Optional: Configure System API Credentials and Check Personal Credits

Skip this section if you only need to install the plugin, import models through the standard flow, or check the quota for the current Model API Key.

1. Sign in to the AGIOne console for the plugin's **Current site**. Go to **Settings → Personal → My Keys → System API AK/SK Pairs → Create Key**.
2. Select **Expire Time**, enter a **Key Name**, and click **Create**. Copy and securely store the AK and SK from the success dialog. You cannot view the SK in plain text again after closing the dialog.
3. Back in Harness, open **Plugins → AGIOne models and usage** and expand **Advanced settings (optional)**. Under **Personal Credits**, click **Configure System API credentials**, enter the AK and SK, and click **Verify and save**.
4. Click **Refresh Credits**. The check succeeds when AGIOne returns quota data, such as **Remaining**. **Configured** only means the credentials are saved, not that the current lookup succeeded.

## Configuration Checks

- **The model directory is empty or access is denied:** Check that the current site issued the Model API Key and that it grants access to your model. Then refresh the models.
- **The model is listed, but the plugin says “Could not verify a supported first protocol for every selected model. Nothing was imported.”** Check whether AGIOne has published a protocol for that exact model. If the public catalog cannot confirm a non-public model's protocol and the plugin offers a signed lookup, make sure you have saved System API credentials with the necessary permissions for the current site. Expand **Advanced settings (optional)**, select **Use saved System API credentials for this protocol lookup (for non-public models)**, then click **Authorize signed lookup and retry**. This authorization applies only to this retry for the currently selected models and is not saved. It does not replace the Model API Key or bypass a protocol the plugin does not support.
- **The plugin shows “Problem” or “Not running” after you upgrade Harness:** Open the plugin entry to see why. If it reports a version incompatibility, get a compatible package before upgrading. Turning on the switch won't make an incompatible plugin run.
