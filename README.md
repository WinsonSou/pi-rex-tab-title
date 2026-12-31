# pi-rex-tab-title

Names each interactive Pi session, and its Rex tab, from the conversation. The naming call uses a model already configured in Pi (`~/.pi/agent/models.json`), so there is no extra key and no hosted service.

## Install

```sh
pi install git:github.com/WinsonSou/pi-rex-tab-title
```

Then restart Pi or run `/reload`. Requires Pi and the Rex CLI on `PATH`; run inside a Rex terminal (the extension reads `REX_BLOCK`).

## What it does

- Names the session and the Rex tab from the first prompt, then re-checks after each settled turn. The model may answer `keep` to leave the topic alone.
- `/name Custom Title` locks auto-naming for the session and renames the Rex tab to your title.
- `/autoname regen` renames from the conversation so far, even if the session was named by hand.
- `/autoname status` shows the current name and the model in use.

The Rex tab rename runs `rex whoami --json` first and only proceeds when `block_id` matches `REX_BLOCK`, so a moved or closed pane never renames another tab. The workspace is never renamed.

## Naming model

`PROVIDER` and `MODEL_ID` at the top of `extensions/rex-tab-title.ts` default to `Nutanix Enterprise AI/flash`. If that model is not configured on this instance, the extension falls back to the session's current model. Thinking is explicitly `off` for the naming call.

## Privacy

On each naming check, a truncated excerpt of the conversation (first request, last 3 requests, last assistant reply) is sent to the configured provider.

## Develop

```sh
node --test tests/*.test.ts
pi -e ./extensions/rex-tab-title.ts
```
