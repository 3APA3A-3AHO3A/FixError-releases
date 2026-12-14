# Split tunnelling

Split tunnelling decides which apps go through the VPN and which go direct. Open **Settings → Split tunnelling**.

## Modes

| Mode | What happens |
| --- | --- |
| **All** | All traffic goes through the VPN. The default. |
| **Except** | Checked apps go direct, the rest through the VPN. Good for banking and government apps. |
| **Only** | Only checked apps go through the VPN. Handy when you need it for a couple of services. |

## Setting it up

1. Choose "Except" or "Only".
2. Check the apps. Search works by name and package name.
3. System apps are hidden; show them with the icon in the top right.

Changes apply on the next connection. If the VPN is on, turn it off and on again.

::: tip This works on top of your provider's rules
Even in "All" mode your provider may route some sites direct with its own routing rules. Split tunnelling works per app, on top of that.
:::
