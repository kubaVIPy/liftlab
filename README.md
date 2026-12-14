# LiftLab

A training log for a volume test, installable as an app, with an AI coach that runs on your own PC.

Plain HTML, CSS and JavaScript. There's no framework and no build step. Your data stays on your device, in IndexedDB.

Visit the site: https://kubavipy.github.io/liftlab/
## Install on Android

1. Open the app's URL in Chrome.
2. Open the ⋮ menu and tap **Install app** (or **Add to Home screen**).
3. Open LiftLab from the home screen. It works offline; only the coach needs a connection.

## Move your data over from the claude.ai version

1. In the old version, go to **Data → Copy backup text**.
2. In LiftLab, go to **Data → Restore**. Paste the text and tap **Restore pasted backup**.

Sessions, bodyweight, sleep, day logs, plan state and notes all transfer.

Progress photos stored on claude.ai don't transfer, so re-add them from your gallery.

## Backups

**Data → Export backup file** downloads a `.json` file. Tick **Include progress photos** to put the photos inside it. The Today tab reminds you when your last export is more than 7 days old.

Backups never contain the coach token or API keys.

## Connect the coach

On the PC:

1. Start LM Studio and load `gpt-oss-20b`.
2. Make sure the server is running with **CORS on**.
3. Keep Tailscale Serve running.

In LiftLab:

1. Open **Settings → Coach** and set **Base URL** to your Tailscale Serve address ending in `/v1`, e.g. `https://<your-pc>.<tailnet>.ts.net/v1`.
2. Paste your LM Studio API token. It's stored only on this device.
3. Tap **Load models**, pick `openai/gpt-oss-20b`, then tap **Test connection**.
4. The phone needs the Tailscale app switched on.
5. The first time the app contacts your PC, Chrome asks to allow **local network access**. Tap **Allow**. If you blocked it, go to ⋮ → App info → Permissions (or the icon left of the address bar) and set Local network access to Allow.

The first message after the PC has been idle can take up to a minute while LM Studio loads the model. The app shows "Waking the coach…" while that happens.

**Optional fallback:** add an Anthropic API key. The coach then uses Claude when the PC can't be reached. Your own key pays for those calls.

**Self-test:** **Settings → Self-test** asks the coach 15 questions with known answers (rules, citations, tool use) and shows pass/fail for each.

### What the coach can and can't do

- It reads your plan, history, body trend and notes.
- It searches a library of 39 study summaries (`evidence.json`) and cites only those.
- Swaps, short sessions, rest days, return phase and notes are **proposals**: nothing changes until you tap **Apply**. Every applied change goes into the change log with **Undo**.
- Changes to the volume-test rules are blocked unless you turn on **Allow rule edits**.

## Development

```
python3 -m http.server 8080
```

Then open http://localhost:8080.

When you release changed files, bump `VERSION` in `sw.js` so installed apps fetch the new version.

Files:

- `index.html`: markup and styles
- `app.js`: tracker, storage, backups
- `coach.js`: coach chat, tools, self-test
- `evidence.json`: study cards
- `sw.js`: offline cache
- `manifest.webmanifest`, `icons/`, `fonts/` (Barlow, SIL Open Font License)
