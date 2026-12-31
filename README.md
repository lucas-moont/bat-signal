# Bat-Signal

> A small signal in the corner of your screen that lights up when your **Claude Code** sessions need you, with a Bat-Computer panel one click away.

<p align="center">
  <img src="docs/screenshots/demo.gif" width="480" alt="The Bat-Signal disc lights and sends a permission notice up its beam; then the panel opens on Needs you, a case opens, and its Terminal button lights up">
</p>

**Status:** v1.3 for Windows 10/11, and an AppImage for Linux, at its best on Hyprland. [Download it](#install) (on Linux, see [Linux](#linux)), or see the [roadmap](docs/ROADMAP.md).

Bat-Signal rests in a corner of your screen as a small signal disc. When something happens, the disc lights up and a notice card rises from it; click it to open the full panel right on that case. It:

- tells you when a Claude Code session finishes replying;
- shows which sessions are active and what each one is doing (tasks, subagents, background commands);
- tells you when tasks finish;
- gathers everything that **needs you** in one place (permission prompts, Claude waiting for input, errors);
- takes you **to the session's terminal** in one click, bringing its Windows Terminal window and tab to the front;
- shrinks to a **watch strip**, one line per session, to follow the work from the corner;
- has a mascot: **Bat-Clawd**, Claude Code's Clawd in a cowl and cape. He sleeps wrapped in his cape when all is quiet, takes off with it streaming behind him when a session is working, and throws it open when something needs you: black inside too, but for a thin red thread along its hem.

The look is inspired by the reds and blacks of *The Batman* (2022): every session is a case file, every alert a red ink stamp, with rain falling behind it all. That is the default Theme, VENGEANCE; Settings → Look dresses Bat-Signal as another version of Batman.

## Themes

| VENGEANCE<br><sub>after <i>The Batman</i><br>(2022)</sub> | PALE MOONLIGHT<br><sub>after Tim Burton's<br><i>Batman</i> (1989)</sub> | WATCHFUL<br>PROTECTOR<br><sub>after Christopher Nolan's<br><i>Dark Knight</i> trilogy</sub> | KNIGHTMARE<br><sub>after Zack Snyder's<br><i>Batman v Superman</i><br>and <i>Justice League</i></sub> |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/needs-you.png" width="170" alt="VENGEANCE: the needs-you list on pure black, each request stamped in red"> | <img src="docs/screenshots/moonlight-needs-you.png" width="170" alt="PALE MOONLIGHT: the same requests on a smoggy brown-black, stamped in gold as APPROVAL, TROUBLE, QUESTION and JUST IN on Your desk"> | <img src="docs/screenshots/protector-needs-you.png" width="170" alt="WATCHFUL PROTECTOR: the same requests on a blue-black, stencilled CLEARANCE and FAULT in blue and YOUR MOVE and CHECKED IN in sodium amber, On you"> | <img src="docs/screenshots/knightmare-needs-you.png" width="170" alt="KNIGHTMARE: the same requests on a brown-black desert night, AUTHORIZE and DAMAGED in crimson, ORDERS? and NEW INTEL in sand, Your call"> |
| <img src="docs/screenshots/night-report.png" width="170" alt="VENGEANCE's night report, typed, with a red pen under each request"> | <img src="docs/screenshots/moonlight-night-report.png" width="170" alt="PALE MOONLIGHT's Late edition: Above the fold, gold stamps in the margin and a gold pen under each request"> | <img src="docs/screenshots/protector-night-report.png" width="170" alt="WATCHFUL PROTECTOR's Sitrep from Gotham, printed in mono: Waiting on you, stencilled stamps in the margin, a blue or amber pen under each request, and lit windows behind"> | <img src="docs/screenshots/knightmare-night-report.png" width="170" alt="KNIGHTMARE's report, Still standing: Yours to decide, crimson and sand stamps in the margin, ash blowing behind"> |
| <img src="docs/screenshots/clawd-alarmed.png" width="170" alt="VENGEANCE's Bat-Clawd raising a red flare, his cape open"> | <img src="docs/screenshots/moonlight-clawd-alarmed.png" width="170" alt="PALE MOONLIGHT's Bat-Clawd as the giant bat, his cape held up in two wings, the oval on his chest lit gold"> | <img src="docs/screenshots/protector-clawd-alarmed.png" width="170" alt="WATCHFUL PROTECTOR's Bat-Clawd in a black plated suit with a bronze belt and a lit chest bat, his matte cape flung open in a blue glow"> | <img src="docs/screenshots/knightmare-clawd-alarmed.png" width="170" alt="KNIGHTMARE's Bat-Clawd in the Knightmare's desert gear, goggles up on the cowl, a rust scarf, his brown duster swung open in a crimson glow"> |

| BECOME A BAT<br><sub>after Frank Miller and<br>David Mazzucchelli's<br><i>Batman: Year One</i> (1987)</sub> | ANCIENT GRACE<br><sub>after Frank Miller's<br><i>The Dark Knight Returns</i><br>(1986)</sub> | BLUE COLLAR<br><sub>after Scott Snyder and<br>Nick Dragotta's<br><i>Absolute Batman</i> (2024)</sub> |
|:---:|:---:|:---:|
| <img src="docs/screenshots/yearone-needs-you.png" width="170" alt="BECOME A BAT: the same requests on an olive-khaki grime, SIGN HERE and GONE WRONG in the red of the collected edition's cover, SEE ME and MEMO in Gordon's canary"> | <img src="docs/screenshots/grace-needs-you.png" width="170" alt="ANCIENT GRACE: the same requests on the icy night blue of the comic's storm pages, OK TO AIR? and DEAD AIR in Lightning Cyan, YOU'RE ON and LATEST in the storm sky's blue, lettered like a comic cover, Your cue"> | <img src="docs/screenshots/collar-needs-you.png" width="170" alt="BLUE COLLAR: the same requests on a violet night, PERMIT? and BLOWN in the comic's sound-effect lemon, ASKING and NEW REPLY in mauve, JAMMED in grey, in blocky sign lettering, bats crossing under the masthead"> |
| <img src="docs/screenshots/yearone-night-report.png" width="170" alt="BECOME A BAT's Notebook, dated October 15 as Year One dates a scene: its headings in canary caption boxes, written in an upright printed hand, a red pen under each request"> | <img src="docs/screenshots/grace-night-report.png" width="170" alt="ANCIENT GRACE's Bulletin, dated LIVE with the time: Your segment, cyan and blue stamps in the margin, a cyan or blue pen under each request"> | <img src="docs/screenshots/collar-night-report.png" width="170" alt="BLUE COLLAR's Shift notes, dated NIGHT SHIFT with the time, written in a designed hand: Needs your hands, lemon and mauve stamps in the margin, a straight lemon or mauve pen under each request"> |
| <img src="docs/screenshots/yearone-clawd-alarmed.png" width="170" alt="BECOME A BAT's Bat-Clawd in the first suit, grey with a black collar, a canary belt and a small black bat, his cape flung open in a red glow"> | <img src="docs/screenshots/grace-clawd-alarmed.png" width="170" alt="ANCIENT GRACE's Bat-Clawd as the old man, huge shoulders rising to his jaw, in the grey second suit with its wide black bat, his black cape over his shoulders and open in front, in a cyan glow"> | <img src="docs/screenshots/collar-clawd-alarmed.png" width="170" alt="BLUE COLLAR's Bat-Clawd in the teal working suit, black spiked shoulder pads, striped forearms, an olive belt and black trunks, the chest block raised over his shoulder as an axe, in a lemon glow"> |

| HOLIDAY<br><sub>after Jeph Loeb and<br>Tim Sale's<br><i>The Long Halloween</i> (1996)</sub> | DARK DECO<br><sub>after Bruce Timm and<br>Eric Radomski's<br><i>Batman: The Animated Series</i> (1992)</sub> | SILENT PREDATOR<br><sub>after Rocksteady's<br><i>Batman: Arkham</i> games<br>(2009–2015)</sub> |
|:---:|:---:|:---:|
| <img src="docs/screenshots/holiday-needs-you.png" width="170" alt="HOLIDAY: the same requests on a wine-black night, BLESSING? and BOTCHED in jack-o'-lantern orange, A WORD? and MESSAGE in the Signal lens's grey, a pumpkin moon behind the tabs and a calendar's torn pages falling"> | <img src="docs/screenshots/deco-needs-you.png" width="170" alt="DARK DECO: the same requests under the opening's red sky, black cloud shadows in it and black Deco towers below, police blimps hovering with their beams, GO AHEAD? and BUSTED in the searchlight's yellow, ANSWER ME and NEW LEAD in the rim's blue, in flared roman caps"> | <img src="docs/screenshots/predator-needs-you.png" width="170" alt="SILENT PREDATOR: the same requests after Arkham Asylum's menus, each card a grimy black panel with a torn, rust-stained edge, each stamp its tilted title tab, ACCESS? chained and padlocked, ACCESS? and FAILED in the menus' amber with an arrow on a grey hatch, RESPOND and INCOMING in the asylum's pale green, rain falling straight on a green-black night streaked with rust and mould, an iron fence along the foot"> |
| <img src="docs/screenshots/holiday-night-report.png" width="170" alt="HOLIDAY's Calendar, dated by the next holiday (HALLOWEEN IN 8 DAYS): Waiting on your word, orange and grey stamps in the margin"> | <img src="docs/screenshots/deco-night-report.png" width="170" alt="DARK DECO's report, Tonight's episode: On hold for you, yellow and blue stamps in the margin, the red sky behind it veiled only where it lights"> | <img src="docs/screenshots/predator-night-report.png" width="170" alt="SILENT PREDATOR's Field log, dated SURVEILLANCE: Standing by for you in a white-edged title tab, amber and pale green stamps in the margin, in condensed capitals"> |
| <img src="docs/screenshots/holiday-clawd-alarmed.png" width="170" alt="HOLIDAY's Bat-Clawd in Sale's suit, a blue cowl with long ears, a blue mantle, the Signal's bat on his blue-grey chest, a gold belt, his blue cape thrown open, a jack-o'-lantern lit at his foot, in an orange glow"> | <img src="docs/screenshots/deco-clawd-alarmed.png" width="170" alt="DARK DECO's Bat-Clawd in Timm's suit, a black cowl with taller ears, the blue-grey suit with the yellow oval and its black bat, a gold belt, black gloves and boots, his arms out and his black cape lit navy and flung open, in a yellow glow"> | <img src="docs/screenshots/predator-clawd-alarmed.png" width="170" alt="SILENT PREDATOR's Bat-Clawd in Asylum's armour, a black cowl with tall ears, the cape over his shoulders, the Arkham bat on his dark-grey chest, a brass-khaki pouch belt, one forearm thrust out with its three fins, in an amber glow"> |


| SAME BAT-TIME<br><sub>after the 1966<br><i>Batman</i> series</sub> | VERY DARK GREY<br><sub>after <i>The LEGO®<br>Batman Movie</i> (2017)</sub> |
|:---:|:---:|
| <img src="docs/screenshots/batusi-needs-you.png" width="170" alt="SAME BAT-TIME: the same requests on dark navy cards over the animated opening's flat fields of cel blue, green and teal, a black skyline with two henchmen in fedoras rising behind it and the series' Bat-Signal glowing over the city, MAY I? and FIASCO in the satin's violet, WHAT NOW? and NEW CLUE in the fight cards' green, in round cartoon capitals, the tab reading HOTLINE"> | <img src="docs/screenshots/brick-needs-you.png" width="170" alt="VERY DARK GREY: the same requests on the Batcomputer's screens in black studded pieces, inside the film's Batcave lit red, its gate of wine-red blocks with a bat cut out of it on the left and Bat-Clawd on the red gantry on the right, AUTOGRAPH? and EPIC FAIL on red screens beside a red brick, ANY DAY NOW and FAN MAIL on blue ones beside round plates, the gate's railed lane running on behind them, the tab reading CAPE UP"> |
| <img src="docs/screenshots/batusi-night-report.png" width="170" alt="SAME BAT-TIME's report, Tonight's adventure, dated MEANWHILE: Will Claude get an answer? on a yellow label plate, violet and green stamps in the margin, the opening's fields, the henchmen and the glowing Signal behind it"> | <img src="docs/screenshots/brick-night-report.png" width="170" alt="VERY DARK GREY's report, Highlights, dated STARRING BATMAN: These pieces still need you, red and blue stamps in the margin, on one of the Batcomputer's blue screens under the cave lit red"> |
| <img src="docs/screenshots/batusi-clawd-alarmed.png" width="170" alt="SAME BAT-TIME's Bat-Clawd in the 1966 satin suit, a violet cowl with painted brows, a lavender suit with the yellow oval and its black bat, a yellow belt with a square buckle, both fists up and his cape flung back over a violet fight burst, in a violet glow"> | <img src="docs/screenshots/brick-clawd-alarmed.png" width="170" alt="VERY DARK GREY's Bat-Clawd in plain black plastic over his own body, tall ears, white eyes lit ice blue, the yellow oval on his chest and a belt of yellow blocks, stomping at you with his arms out and his stiff cape thrown open, in a red glow"> |

## A closer look

| Needs you | A case | A notice from the disc |
|---|---|---|
| <img src="docs/screenshots/needs-you.png" width="240" alt="The needs-you list: a permission prompt, an error, a wait, a new reply and a stalled task, each stamped in red"> | <img src="docs/screenshots/case-detail.png" width="240" alt="A case: its tasks, subagents, background commands and last words"> | <img src="docs/screenshots/signal-notice.png" width="240" alt="The Bat-Signal disc lit red, sending a permission notice up its beam"> |

| Cases | Task drawer | All quiet |
|---|---|---|
| <img src="docs/screenshots/cases.png" width="240" alt="Case cards with case numbers, status and task progress, each with a terminal button"> | <img src="docs/screenshots/task-drawer.png" width="240" alt="A drawer with a task's brief and timeline"> | <img src="docs/screenshots/all-quiet.png" width="240" alt="Nothing pending: two quiet cases, Bat-Clawd asleep in the header"> |

| Watch strip | The night report layout | A case opened in the report |
|---|---|---|
| <img src="docs/screenshots/watch.png" width="240" alt="The watch strip: one row per session with its stamp, title, progress and pending request"> | <img src="docs/screenshots/night-report.png" width="240" alt="The night report: what awaits your signature, typed, with stamps in the margin and a red pen under each request"> | <img src="docs/screenshots/night-report-case.png" width="240" alt="Case notes with one case opened in place: its file line, a terminal button and typed task boxes"> |

| Settings | Comfort, notifications and sound | The Bat-Signal at rest |
|---|---|---|
| <img src="docs/screenshots/settings.png" width="240" alt="Settings: the Theme picker with the folders of VENGEANCE, PALE MOONLIGHT, WATCHFUL PROTECTOR, KNIGHTMARE, BECOME A BAT, ANCIENT GRACE and BLUE COLLAR, then animations, rain, Theme words, night report, always on top, opacity"> | <img src="docs/screenshots/settings-comfort.png" width="240" alt="Settings further down: the global shortcut, start with Windows, an All notifications switch over one Windows notification switch per kind of news, and sound with its volume and a Test button"> | <img src="docs/screenshots/signal.png" width="96" alt="The Bat-Signal disc, lit, with five cases needing you"> |

| The tray icon, at rest and lit |
|---|
| <img src="docs/screenshots/tray.png" width="112" alt="The tray icon: a dark disc with a pale bat at rest, a red disc with a black bat when something needs you"> |

| Bat-Clawd asleep | On patrol | Needs you |
|---|---|---|
| <img src="docs/screenshots/clawd-sleeping.png" width="190" alt="Bat-Clawd asleep in his suit, sitting wrapped in his cape"> | <img src="docs/screenshots/clawd-flying.png" width="190" alt="Bat-Clawd gliding in the wingsuit, arms out"> | <img src="docs/screenshots/clawd-alarmed.png" width="190" alt="Bat-Clawd alarmed, his cape flung open and a red flare raised"> |

Screenshots use made-up data (`npm run shots`), never real sessions.

## Install

1. **Download** `Bat-Signal-Setup-<version>.exe` from the [Releases page](https://github.com/lucas-moont/bat-signal/releases) and run it. It installs for you alone, with no admin prompt, adds Bat-Signal to the Start menu and opens it.
2. **Install the plugin** in Claude Code, for instant alerts:

```bash
claude plugin marketplace add lucas-moont/bat-signal
claude plugin install bat-signal@bat-signal
```

Without the plugin, Bat-Signal still works from the files Claude Code writes: it lists sessions, their tasks and progress, and notices when a turn ends; with it, it also shows **permission prompts**, **Claude waiting for you** and **errors** the moment they happen. Needs you says so when the plugin is silent.

The plugin is observe-only and does nothing when the app is closed. Details in [docs/plugin.md](docs/plugin.md). Coming from Batcave? See [upgrading](docs/plugin.md#upgrading-from-batcave): the old plugin must be removed first.

### "Windows protected your PC"

The installer is not code-signed yet: a signing certificate costs money and identity paperwork, and this is a one-person open-source project (see [docs/research/code-signing.md](docs/research/code-signing.md)). Windows SmartScreen warns about any new, unsigned download; the warning says nothing about what the app does.

1. Download the installer only from this repository's [Releases page](https://github.com/lucas-moont/bat-signal/releases).
2. Optionally, check it against `SHA256SUMS.txt` from the same release: `Get-FileHash .\Bat-Signal-Setup-<version>.exe -Algorithm SHA256` prints its hash in capitals and `SHA256SUMS.txt` has it in lowercase: they must match, letter for letter.
3. If your browser says the file isn't commonly downloaded, choose to keep it.
4. When Windows shows "Windows protected your PC", click **More info**, check the app name, then **Run anyway**.

If **Smart App Control** is on (Windows 11, under Windows Security → App & browser control), Windows blocks unsigned apps and offers no "Run anyway", nor any exception for one app. We'd rather you wait for a signed release than turn off a security feature for us.

### Uninstall

From Windows Settings → Apps. Uninstalling also removes Bat-Signal from the apps that start with Windows, and keeps your settings in `%APPDATA%\Bat-Signal` for the next install.

### Linux

1. **Download** `Bat-Signal-<version>.AppImage` from the [Releases page](https://github.com/lucas-moont/bat-signal/releases) (1.3.0 and later have one). Optionally, check it against `SHA256SUMS.txt` from the same release: in the folder holding both, `sha256sum --check --ignore-missing SHA256SUMS.txt` must print `Bat-Signal-<version>.AppImage: OK`.
2. **Move it** where it can stay (the examples below use `~/Applications/Bat-Signal.AppImage`), make it executable with `chmod +x`, and run it. It keeps its settings in `~/.config/Bat-Signal`.
3. **Install the plugin** as above.

The AppImage needs FUSE 2 (`libfuse.so.2`: the `libfuse2` package, `libfuse2t64` on Ubuntu 24.04, `fuse2` on Arch). Without it, run it with `--appimage-extract-and-run`.

To build it yourself instead, see [On Linux](CONTRIBUTING.md#on-linux).

How much of Bat-Signal works depends on the desktop, because on Wayland only the compositor may place a window or bring another one forward:

| | Hyprland 0.55+ | Other Wayland desktops | X11 |
|---|---|---|---|
| The disc in its corner, the panel and the strip hanging from it | Yes | The compositor places them | Yes |
| Above other windows, on every workspace | Yes (floating and pinned) | Depends on the compositor | Yes |
| Terminal button | Brings the terminal's window forward | Copies `claude --resume <id>` | Copies `claude --resume <id>` |
| No sound while something is full screen | Yes | No | No |

The tray icon needs a bar with a system tray (StatusNotifierItem: Waybar, KDE, GNOME with the AppIndicator extension), and notifications need a notification daemon (mako, dunst, the desktop's own).

**The shortcut on Wayland.** A Wayland app cannot listen for keys while another app has the focus, so bind one in your desktop to launch Bat-Signal with `--toggle`, which does what the shortcut does. In Hyprland's `hyprland.lua`:

```lua
hl.bind("CTRL + ALT + B", hl.dsp.exec_cmd("~/Applications/Bat-Signal.AppImage --toggle"))
```

**Start at sign-in** (Settings → Comfort) writes `~/.config/autostart/com.lucasmoont.bat-signal.desktop`. GNOME, KDE and uwsm run it as your session starts; a Hyprland started without uwsm doesn't, so start Bat-Signal with `--hidden` from its autostart instead.

## Using it

Bat-Signal starts as the signal disc in the bottom-right corner: drag it anywhere, click it to open the panel. The strip button shrinks the panel to the watch strip, and the disc reopens whichever you used last. Drag the panel by its header and resize it from any edge; Esc or the fold button folds it back into the signal. The night report layout is in Settings.

The bat by the clock is Bat-Signal's tray icon, lit red while something needs you. Click it to open or fold the panel; its menu switches between the disc, the panel and the watch strip, hides everything, opens Settings, and quits. Closing the disc or the panel's close button hides Bat-Signal to the tray instead of quitting, and launching it again brings it back.

**Ctrl+Alt+B**, from any app, does what a click on the disc does: it opens the panel or the watch strip (whichever you used last) and folds it back, and it brings a hidden Bat-Signal back. Change it under Settings → Comfort: click the keys and press new ones (Esc cancels, Backspace turns it off). If another app already holds the combination, Settings says so in red. On keyboards where Ctrl+Alt acts as AltGr (Portuguese ABNT2, German, French), a combination that types a character is refused, so typing keeps it.

**Start with Windows** (Settings → Comfort) has Bat-Signal wake as the disc when you sign in, without taking the focus. The switch shows what Windows will do: turn the entry off in Task Manager's Startup apps and the switch says so.

**Windows notifications** (Settings → Windows notifications, all off at first) add a Windows toast to the Bat-Signal for the kinds of news you pick: Claude needs you, a reply is ready, a task is done, a case opened or closed. **All notifications** turns them all on or off at once. A burst of news is one toast (the most urgent, with a count of the rest), the same news never comes twice, and none come while the panel is the window in front. Click one to open its case.

**Sound** (Settings → Sound, off at first) gives news a voice: a spotlight coming on when Claude needs you or replies. A burst of news is one sound, at most one every four seconds, at the volume you set (Test plays it). It keeps quiet while the panel is in front, while something runs full screen or a presentation is on, and still plays while Bat-Signal is hidden in the tray. Windows 11's Do Not Disturb is not reported to apps, so it does not hush the sound; the toasts do follow it. To ask Windows quickly, Bat-Signal keeps one PowerShell open while sound is on (the terminal button shares it). The sound is made from CC0 recordings, credited in [`app/src/renderer/src/assets/sounds/`](app/src/renderer/src/assets/sounds/LICENSE.md).

## Light on resources

A window parked in a corner all day has to be cheap. Every looping effect runs off one clock ticking eight times a second instead of 60 fps CSS animations, Bat-Clawd is a flip-book of finished poses, and the rain only falls while you are looking. Measured on the real windows (all Bat-Signal processes, GPU included, 30-second samples):

| | At rest | Something needs you |
|---|---|---|
| The disc | 0.1–0.2% of one core | 0.1–0.8% |
| The watch strip, Bat-Clawd on the perch | 0.4–0.8% | 0.2–0.5% |
| The panel open | | 0.7–2.0% |

The disc only pulses for the few seconds an urgent notice is out, and Bat-Clawd keeps watch from the perch mostly still.

## How it works

Bat-Signal reads what Claude Code already writes under `~/.claude/` (never the `*.key` files beside your sessions, which hold secrets) and, with the plugin, what Claude Code's hooks report. It only watches: nothing leaves your PC (it listens only on `127.0.0.1` and opens no outgoing connection), and the plugin can't approve or change anything.

- [Architecture](docs/architecture.md): how files and hooks become one snapshot, and where it goes
- [What it reads and writes](docs/data-format.md)
- [The plugin](docs/plugin.md): what it sends, and why it is safe
- [Design](docs/design.md): the design system and the promise every change keeps
- [Changelog](CHANGELOG.md)

## Contributing

Running it from source, the checks, building the installer and releasing are in [CONTRIBUTING.md](CONTRIBUTING.md).

---

Fan project. Not affiliated with Warner Bros., DC Comics, the LEGO Group or Anthropic. LEGO® is a trademark of the LEGO Group of companies, which does not sponsor, authorize or endorse this project; VERY DARK GREY follows *The LEGO® Batman Movie* (2017) with our own renders of plain, unmarked bricks, and draws no LEGO logo or minifigure. The bat symbols from *The Batman* (2022), Tim Burton's *Batman* (1989), Christopher Nolan's *Dark Knight* trilogy, Zack Snyder's *Batman v Superman*, Frank Miller and David Mazzucchelli's *Batman: Year One*, Frank Miller's *The Dark Knight Returns* and Scott Snyder and Nick Dragotta's *Absolute Batman*, and those of the later Themes, are trademarks of DC Comics, used here as fan art (BLUE COLLAR also owes its palette to Frank Martin's colours); see [NOTICE](NOTICE) for them and for the fonts' licences.

License: [MIT](LICENSE), except the bat emblems and the bundled fonts, which keep their own terms: see [NOTICE](NOTICE).
