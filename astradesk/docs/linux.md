# Linux and Omarchy

The Linux x64 build works with **X11** and has experimental support for **Omarchy with Hyprland**. On Hyprland, use one active display. AstraDesk can’t control other Wayland desktops yet. Run it as your regular user. Don’t grant root or raw input device access.

## 1. Install the desktop tools

**On Omarchy**, check the [wlrctl AUR package](https://aur.archlinux.org/packages/wlrctl) before installing it. You may already have some of these tools.

```sh
sudo pacman -S --needed grim wtype xorg-xwayland
yay -S --needed wlrctl
```

**On X11**, install `xdotool` instead.

For the tray icon, your desktop needs a status notifier host. To save an API key, unlock Secret Service or KWallet.

## 2. Install AstraDesk

Download the Linux x64 AppImage or tar.gz archive and `SHA256SUMS` from [AstraDesk 0.6.2](https://github.com/anilkumara9/astradesk/releases/tag/v0.6.2). From your downloads folder, verify the file you downloaded.

```sh
sha256sum --check --ignore-missing SHA256SUMS
```

Check that the exact filename you downloaded shows `OK`. Choose one installation method below.

### AppImage with in-app updates

Keep the AppImage in a writable directory. Run these commands from that directory.

```sh
chmod +x AstraDesk-0.6.2-linux-x64.AppImage
./AstraDesk-0.6.2-linux-x64.AppImage
```

Choose **Check for Updates** in the tray or **Settings → Preferences**. You can opt into daily checks on GitHub. AstraDesk asks before downloading and before restarting. For the Omarchy bindings below, use the full path to the AppImage in place of `astradesk`.

### tar.gz with manual updates

If your distribution can’t run AppImages, unpack the archive and link the executable. For each update, download the new archive and repeat the verification step. If `~/.local/bin/astradesk` already exists, check where it points before updating it.

```sh
mkdir -p ~/.local/opt ~/.local/bin
tar -xzf AstraDesk-0.6.2-linux-x64.tar.gz -C ~/.local/opt
ln -s ~/.local/opt/AstraDesk-0.6.2-linux-x64/astradesk ~/.local/bin/astradesk
~/.local/bin/astradesk
```

Keep the executable and its resources together. Add `~/.local/bin` to your desktop session’s `PATH` if needed. To build from source, run `npm ci && npm run dist:linux` in the repository.

## 3. Set up shortcuts on Omarchy

Hyprland can intercept Ctrl + Space and Esc. Run `omarchy menu keybindings --print` to check for conflicts, then copy the [AstraDesk shortcuts and window rules](../packaging/omarchy/astradesk.lua) into `~/.config/hypr/bindings.lua`. These rules use Omarchy’s Lua configuration and keep the bar floating.

| Shortcut | Terminal command | What it does |
| --- | --- | --- |
| Super + Alt + O | `astradesk` | Open AstraDesk or bring the bar back. |
| Super + Alt + Esc | `astradesk --stop` | End the session and hide the bar. |

If AstraDesk is outside your `PATH`, use the absolute path in both bindings. Try the stop shortcut before asking a model to control your desktop.

## 4. Check your setup

Close private windows and open a blank document. Try these commands in the AstraDesk bar.

| Type in the bar | What to check |
| --- | --- |
| `label Hello` | A temporary label appears on the desktop. |
| `screenshot` | Paste the captured image into a local image editor. |
| `type Hello` | The word “Hello” appears in the document when focus returns. |
| `scroll down` | Point at a scrollable page and check that it moves. |

If you use display scaling, check that the pointer lands where you expect. **Stop if a click is off target.** On Linux, AstraDesk can detect pointer movement during a task but can’t reliably detect when you start typing.

## If something doesn’t work

- **The bar or pointer is misplaced.** The bar uses XWayland for positioning. On Hyprland, AstraDesk reads the display size and cursor position with `hyprctl` and moves the pointer with the Lua dispatcher. See [Omarchy bindings](https://github.com/basecamp/omarchy/blob/master/config/hypr/bindings.lua) and [Hyprland dispatchers](https://wiki.hypr.land/configuring/core/dispatchers/).
- **Typing, clicking or capture fails.** On Hyprland, `wtype` sends keystrokes, `wlrctl` handles clicks and scrolling, and `grim` captures screenshots. Screen recording uses Electron and may require desktop portal support.
- **An app won’t open.** Check the [app mappings](../app/linux.js). For example, `open files` uses `xdg-open`, `open calculator` needs `gnome-calculator` and `open notes` needs Obsidian.
