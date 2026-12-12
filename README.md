<div align="center">

# T3 Code Enhanced

**A Catppuccin Mocha theme and a set of patches for T3 Code on Windows, with its own updater.**

<h6>
  <a href="#install">Install</a>
  ·
  <a href="#features">Features</a>
  ·
  <a href="https://discord.gg/PETWgTfS9x">Discord</a>
  ·
  <a href="https://github.com/DavidHiFi/t3-code-enhanced/releases">Releases</a>
</h6>

<img src="https://raw.githubusercontent.com/DavidHiFi/.github/main/assets/mocha-bar.svg" width="100%" height="6" alt="">

<br><br>

<a href="https://github.com/DavidHiFi/t3-code-enhanced/stargazers"><img src="https://img.shields.io/github/stars/DavidHiFi/t3-code-enhanced?style=for-the-badge&label=stars&colorA=313244&colorB=b4befe&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBkPSJNMjM1LjI0LDg0LjM4bC0yOC4wNiwyMy42OCw4LjU2LDM1LjM5YTEzLjM0LDEzLjM0LDAsMCwxLTUuMDksMTMuOTEsMTMuNTQwLDEzLjU0MCwwLDAsMS0xNSwuNjlMMTY0LDEzOWwtMzEuNjUsMTkuMDZhMTMuNTEsMTMuNTEsMCwwLDEtMTUtLjY5LDEzLjMyLDEzLjMyMCwwLDAsMS01LjEtMTMuOTFsOC41Ni0zNS4zOUw5Mi43Niw4NC4zOGExMy4zOSwxMy4zOSwwLDAsMSw3LjY2LTIzLjU4bDM2Ljk0LTIuOTIwLDE0LjIxLTMzLjY2YTEzLjUxLDEzLjUxLDAsMCwxLDI0Ljg2LDBsMTQuMjEsMzMuNjYsMzYuOTQsMi45MmExMy4zOSwxMy4zOSwwLDAsMSw3LjY2LDIzLjU4Wk04OC4xMSwxMTEuODlhOCw4LDAsMCwwLTExLjMyLDBMMTguMzQsMTcwLjM0YTgsOCwwLDAsMCwxMS4zMiwxMS4zMmw1OC40NS01OC40NUE4LDgsMCwwLDAsODguMTEsMTExLjg5Wm0tLjUsNjEuMTlMMzQuMzQsMjI2LjM0YTgsOCwwLDAsMCwxMS4zMiwxMS4zMmw1My4yNi01My4yN2E4LDgsMCwwLDAtMTEuMzEtMTEuMzFabTczLTEtNTQuMjksNTQuMjhhOCw4LDAsMCwwLDExLjMyLDExLjMyMGw1NC4yOC01NC4yOGE4LDgsMCwwLDAtMTEuMzEtMTEuMzJaIiBzdHlsZT0iZmlsbDojQ0RENkY0OyIvPjwvc3ZnPg==" alt="GitHub stars"></a>
<a href="https://github.com/DavidHiFi/t3-code-enhanced/releases/latest"><img src="https://img.shields.io/github/v/release/DavidHiFi/t3-code-enhanced?style=for-the-badge&label=release&colorA=313244&colorB=a6e3a1&logo=github&logoColor=cdd6f4" alt="Latest release"></a>
<a href="https://github.com/DavidHiFi/t3-code-enhanced/releases"><img src="https://img.shields.io/github/downloads/DavidHiFi/t3-code-enhanced/total?style=for-the-badge&label=downloads&colorA=313244&colorB=89b4fa&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBkPSJNMjI0LDE0NHY2NGE4LDgsMCwwLDEtOCw4SDQwYTgsOCwwLDAsMS04LThWMTQ0YTgsOCwwLDAsMSwxNiwwdjU2SDIwOFYxNDRhOCw4LDAsMCwxLDE2LDBabS0xMDEuNjYsNS42NmE4LDgsMCwwLDAsMTEuMzIsMGw0MC00MGE4LDgsMCwwLDAtMTEuMzItMTEuMzJMMTM2LDEyNC42OVYzMmE4LDgsMCwwLDAtMTYsMHY5Mi42OUw5My42Niw5OC4zNGE4LDgsMCwwLDAtMTEuMzIsMTEuMzJaIiBzdHlsZT0iZmlsbDojQ0RENkY0OyIvPjwvc3ZnPg==" alt="Total downloads"></a>
<br>
<a href="https://discord.gg/PETWgTfS9x"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdiscord.com%2Fapi%2Fv10%2Finvites%2FPETWgTfS9x%3Fwith_counts%3Dtrue&query=%24.approximate_presence_count&suffix=%20online&label=chat&style=for-the-badge&colorA=313244&color=cba6f7&logo=discord&logoColor=cdd6f4" alt="People online in the Discord server"></a>
<img src="https://img.shields.io/badge/platform-Windows-fab387?style=for-the-badge&colorA=313244&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI0NERDZGNCIgZD0iTTMgM2g4LjV2OC41SDN6TTEyLjUgM0gyMXY4LjVoLTguNXpNMyAxMi41aDguNVYyMUgzek0xMi41IDEyLjVIMjFWMjFoLTguNXoiLz48L3N2Zz4=" alt="Platform: Windows">
<a href="https://github.com/DavidHiFi/t3-code-enhanced/releases/latest"><img src="https://img.shields.io/badge/scanned-VirusTotal-94e2d5?style=for-the-badge&colorA=313244&logo=virustotal&logoColor=cdd6f4" alt="Every release file is scanned on VirusTotal and listed with its SHA-256 checksum"></a>

<br><br>

<p>A Mocha theme and a set of patches for T3 Code on Windows, with its own updater. Install it once: it keeps itself up to date and puts its patches back after every T3 Code update.</p>

<a href="https://github.com/DavidHiFi/t3-code-enhanced/releases/latest"><img src="https://img.shields.io/badge/download-latest%20release-a6e3a1?style=for-the-badge&colorA=313244&logo=github&logoColor=cdd6f4" alt="Download the latest release" height="40"></a>
<a href="https://discord.gg/PETWgTfS9x"><img src="https://img.shields.io/badge/join%20the%20discord-Davey%20Jones'%20Locker-b4befe?style=for-the-badge&colorA=313244&logo=discord&logoColor=cdd6f4" alt="Join the Discord server" height="40"></a>

<br><br>

<img src="docs/images/preview.png" alt="T3 Code Enhanced on Windows: the updates card in Settings next to the Mocha model picker, with the provider rail, model list and Reasoning list in their own panels" width="100%">

</div>

## Install

1. Install [T3 Code](https://github.com/pingdotgg/t3code) for your Windows user. Nightly and Beta both work.
2. Download `T3-Code-Enhanced-<version>.zip` from the latest release and unzip it anywhere.
3. Double-click `install.cmd`. If PowerShell 7 is missing, it offers to install it with winget first.
4. Restart T3 Code.

That is the last time you need the zip: new releases show up as a button in T3 Code and install themselves. To remove everything, run `uninstall.cmd`. Your `~/.t3/local-patches.json` and your own `local-ui.css` stay.

## Features

- Catppuccin Mocha across the whole app, with blue and mauve accents.
- Frosted chat box, menus, tooltips and dialogs, so text never shows through.
- A grey edge at rest, and a blue to mauve frame on hover.
- The provider rail, model list and Reasoning list each sit in their own panel.
- An Enhanced update button and a Settings card with auto-check and auto-install switches.
- Every release zip is checked against its SHA-256 before anything runs.
- Project scripts get one button each and never open the bottom terminal.
- A guard task re-applies every patch seconds after a T3 Code update.

> [!IMPORTANT]
> Checked against T3 Code `0.1.12-nightly.20261122.5071`, where every patch applies. On a build with changed internals the affected patch is skipped and reported, and the rest still apply.

> [!WARNING]
> This modifies installed files: the patchers rewrite `app.asar` and `server.asar`, and the Riced icon is written into `T3 Code.exe` after T3 closes. The originals are backed up in `%LOCALAPPDATA%\T3CodeEnhanced\backups`, and `uninstall.cmd` puts them back byte for byte. Some antivirus software flags asar edits.

<details>
<summary><b>Settings file and installer options</b></summary>

<br>

Everything lives in `~/.t3/local-patches.json`. The updater reads its part from `enhancedUpdates`:

```json
"enhancedUpdates": { "check": true, "install": true, "intervalHours": 6 }
```

`install.ps1` is safe to run again at any time. Options:

```
-Reset     put every add-on and setting back to the release defaults (backed up first)
-NoTask    skip the guard task (patches then stop after the next T3 Code update)
-Quiet     plain output, used by the updater
```

</details>

<details>
<summary><b>Build from source</b></summary>

<br>

Requirements: PowerShell 7 and Node.js for the syntax checks. The `upstream/` submodule is pinned to the T3 Code source these patches were checked against.

```
git clone --recurse-submodules https://github.com/DavidHiFi/t3-code-enhanced.git
node --check src/addons/local-main.cjs
```

Test the patchers on a copy, never your live install:

```
pwsh -File src/lib/patch-server-asar.ps1 -Status -AsarPath C:\temp\server.asar -ConfigPath src/addons/local-patches.json -BackupDir C:\temp\backups
pwsh -File src/lib/patch-server-asar.ps1 -Apply  -AsarPath C:\temp\server.asar -ConfigPath src/addons/local-patches.json -BackupDir C:\temp\backups
pwsh -File src/lib/patch-server-asar.ps1 -Revert -AsarPath C:\temp\server.asar -ConfigPath src/addons/local-patches.json -BackupDir C:\temp\backups
```

</details>

## Contributing

Bug reports help most when they include your T3 Code version, the guard log from `%LOCALAPPDATA%\T3CodeEnhanced\guard.log`, and the installer output.

<a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/how%20to%20contribute-f5c2e7?style=for-the-badge&colorA=313244&logo=github&logoColor=cdd6f4" alt="How to contribute" height="32"></a>

## Star history

Thank you for every star.

<a href="https://www.star-history.com/?repos=DavidHiFi%2Ft3-code-enhanced&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=DavidHiFi/t3-code-enhanced&amp;type=date&amp;theme=dark&amp;legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=DavidHiFi/t3-code-enhanced&amp;type=date" />
    <img alt="DavidHiFi/t3-code-enhanced GitHub star history" src="https://api.star-history.com/chart?repos=DavidHiFi/t3-code-enhanced&amp;type=date" />
  </picture>
</a>

## Credits

- **Author:** Myself, [DavidHiFi](https://github.com/DavidHiFi)

<!-- contributors:start -->
- **AI coding agents:** [Claude Code](https://github.com/anthropics/claude-code) and Halo Sparks

<p>
  <a href="https://github.com/DavidHiFi"><img src="https://github.com/DavidHiFi.png?size=96" width="48" height="48" alt="DavidHiFi" title="DavidHiFi"></a>
  <a href="https://github.com/anthropics/claude-code"><img src="https://github.com/claude.png?size=96" width="48" height="48" alt="Claude Code" title="Claude Code"></a>
</p>

<sub>GitHub's contributor list also shows openhands-agent. Our machines had the wrong git name set from late October to November 26, 2026, so some commits by the agents above carry that name. OpenHands did not work on this project.</sub>
<!-- contributors:end -->

| Who | What |
|---|---|
| **[pingdotgg](https://github.com/pingdotgg)** ([T3 Code](https://github.com/pingdotgg/t3code)) | The app this patches. Pinned unmodified as the `upstream` submodule under its MIT license. |
| **[Catppuccin](https://github.com/catppuccin/catppuccin)** | The Mocha palette the whole theme is built from. |
| **[m417z](https://github.com/m417z)** ([Translucent Windows](https://windhawk.net/mods/translucent-windows)) | Paints the backdrop on the optional `windhawk` material route. |
| **[ramensoftware](https://github.com/ramensoftware)** ([Windhawk](https://windhawk.net/)) | The mod engine that route runs on. |
| **[Electron](https://github.com/electron)** ([rcedit](https://github.com/electron/rcedit)) | Writes the chosen icon into the program file. Shipped unmodified as `bin/rcedit-x64.exe` under its MIT license. |

Built on [T3 Code](https://github.com/pingdotgg/t3code), with [PowerShell 7](https://github.com/PowerShell/PowerShell) and [Node.js](https://nodejs.org) for the installer, patchers and checks.

> Missing or wrong credit? [Open an issue](https://github.com/DavidHiFi/t3-code-enhanced/issues/new) and I'll fix it.

## Disclaimers

I build this with AI coding agents (Claude Code), checking every change on a real T3 Code install. The updater is the only part that goes online: it reads GitHub for the latest release and downloads the zip you install. Turn off automatic checks in Settings > About, and nothing else is sent anywhere.

<div align="center">

<br>

<img src="https://raw.githubusercontent.com/DavidHiFi/.github/main/assets/mocha-bar.svg" width="100%" height="6" alt="">

<sub>Made by <a href="https://github.com/DavidHiFi">DavidHiFi</a> · <a href="LICENSE">MIT</a> · Not affiliated with pingdotgg. Needs T3 Code on Windows.</sub>

</div>
