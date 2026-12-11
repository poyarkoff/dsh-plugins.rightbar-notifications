# dsh-plugin-rightbar-notifications

**English** · [中文](README.zh.md)

[![GitHub release](https://img.shields.io/github/v/release/poyarkoff/dsh-plugins.rightbar-notifications?style=flat-square)](https://github.com/poyarkoff/dsh-plugins.rightbar-notifications/releases/latest)
[![npm](https://img.shields.io/npm/v/dsh-plugin-rightbar-notifications?style=flat-square)](https://www.npmjs.com/package/dsh-plugin-rightbar-notifications)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.2--rc.5-4d6bfe.svg?style=flat-square)](https://github.com/deepseek-ai/deepseek-harness)
[![DSH Market](https://raw.githubusercontent.com/2BingLing/dsh-market/master/assets/readme/badge-listed-en.svg)](https://dsh.market/)

![Notifications panel in the right sidebar of DeepSeek Harness](https://raw.githubusercontent.com/poyarkoff/dsh-plugins.rightbar-notifications/main/assets/preview.png)

Right-Sidebar notification panel for DeepSeek Harness. It lists Sessions that are
waiting for you — approvals, questions and plan reviews — plus Sessions whose
turn finished while you were elsewhere, and Sessions you pinned natively from the
conversation header. One click opens the Session.

Approvals can be answered right in the panel (`Allow once` / `Reject`); the
decision goes through DSH's own approval waterfall, exactly like the composer
card. Pending requests also show as a bell with a count in the conversation header and
at the left Sidebar foot, so they are not hidden inside the right panel.

The header pin button uses DSH's **native Session pin** (`uiWorkspace.pinSession` /
`unpinSession`). The panel gets a **Pinned** section above pending, and a separate
green pinned counter sits next to the blue pending counter on both bells. A pinned
Session that is still pending stays in Pending with a pin badge; pinned completed
or archived Sessions stay in Pinned. Opening/reading does not change pin state.

When another Session starts waiting, the panel opens itself unless you are
already looking at that Session or the window is focused.

## Install

Plugin Manager: **Settings → Plugins → Add plugin** and paste
`git+https://github.com/poyarkoff/dsh-plugins.rightbar-notifications.git`
(or an absolute local path). Reload the page after install.

CLI (npm):

```sh
dsh plugin --profile <profile> add dsh-plugin-rightbar-notifications
```

CLI (Git source):

```sh
dsh plugin --profile <profile> add github:poyarkoff/dsh-plugins.rightbar-notifications
```

The bundle inserts the row `rightbar-notifications`; no other profile change is
needed.

## Languages

The panel copy follows the DSH UI language: English, Russian, Chinese, Japanese,
Spanish, French, German and Portuguese; other languages fall back to English.

## Use

Open the right Sidebar from the conversation header and pick **Notifications**,
click the bell in the conversation header or at the left Sidebar foot, or wait
for it to open on a pending request. Click a row to focus its Session; clicking a finished Session clears
its unread mark.

The panel header adjusts the row text size (`A−`/`A+`) and row padding
(`S`/`M`/`L`), and toggles pinning the tab open. Every control writes the
plugin's config, so the choice survives reloads and can also be set in YAML.
The header pin button changes only the native pin state; the plugin stores no
separate pinned data.

## Config

Override the row in the profile's `cordis.patch.yml`:

```yaml
- id: rightbar-notifications
  config:
    autoOpen: true        # expand the right Sidebar when another Session starts waiting
    showCompleted: true   # list Sessions that finished unread
    pinOpen: false        # keep the Notifications tab open for the on-screen Session
    fontSize: 14          # row text size in px (10-20)
    rowPadding: 10        # row vertical padding in px (4-16)
```

## How it works

| File | Role |
| --- | --- |
| `lib/client.js` | Browser half: registers the `rightbar-notifications` tab type, the header pin button and both bells; reads Session state through `useSessionStatus` / `useSessions`, pin state through `useWorkspaces`, answers approvals, and opens a Session through `ctx.uiWorkspace.openSession`. |
| `lib/index.js` | Host half: empty `apply` plus the volatile `Config` schema read by the browser. |
| `cordis.patch.yml` | Bundle patch: inserts the `rightbar-notifications` row. |

Pending interactions come from DSH's own Session status projection, so the
plugin answers nothing and never changes an approval outcome.

## Limitations

- The right Sidebar exists only while a Session is open and is anchored to the
  right column by DSH; the left-Sidebar bell and badge are the persistent entry
  points instead of moving the panel.
- Inline approval offers the same single-request scope as the composer card;
  persistent "always allow" grants stay with the permission preset UI.
- Subagent Sessions are listed too; their title comes from the Session catalog.
- Pinned archived Sessions are shown in Pinned but remain archived; opening one
  follows DSH's archived-Session behavior.
- Pin/unpin uses the native workspace API; the panel does not keep a duplicate
  pin list.
- Rows disappear when the underlying pending request is answered or the Session
  is opened; there is no separate read state for pending items.

## License

MIT
