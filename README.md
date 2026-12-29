# Nursing Runner: files for GitHub Pages

Live address: https://play.nursingcbtng.com

## What is in this folder

| File | What it does |
|---|---|
| `index.html` | The whole game (code and the 500 questions) |
| `privacy.html` | The privacy page, linked from the game menu |
| `manifest.webmanifest` | Lets phones install the game with a name and icon |
| `sw.js` | Lets the game open offline and load fast |
| `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | The app icons |

Do not delete the `CNAME` file that GitHub created in your repository. It keeps `play.nursingcbtng.com` working. It is not in this folder on purpose.

## Upload to GitHub (first time)

1. Open your repository on github.com (use "Desktop site" on a phone).
2. Click **Add file**, then **Upload files**.
3. Drag in every file from this folder (all 8). Do not upload a zip, because GitHub does not unpack zips.
4. Click **Commit changes**.
5. Wait 1 to 3 minutes, then open https://play.nursingcbtng.com and refresh.

## Updating the game later

1. Upload the new `index.html` the same way (**Add file, Upload files**). GitHub replaces the old one.
2. Players get the new version the next time they open the game online.
3. If you also change icons, `privacy.html` or `sw.js`, open `sw.js` and change `const VERSION = "v1"` to `"v2"` (then `"v3"` and so on), so phones refresh their saved copies.

## ANALYTICS (GoatCounter): where to fix it later

Counting is switched OFF until you add your address. Until then the game works normally but no numbers are collected.

To switch it on:

1. Create a free account at goatcounter.com. Choose a site code (for example `nursingrunner`). Your counting address will look like `https://nursingrunner.goatcounter.com/count`.
2. On github.com, open `index.html` in your repository and click the pencil icon (Edit).
3. Press Ctrl+F and search for `GOATCOUNTER_URL`. It is in a box of settings at the very top of the code.
4. Put your address between the quotation marks, so the line reads:
   `const GOATCOUNTER_URL="https://nursingrunner.goatcounter.com/count";`
5. Click **Commit changes**. Wait a few minutes, open the game, then check your GoatCounter dashboard. You should see a visit.

What is counted (anonymous totals only):

- Page visits (automatic)
- `run-start`, `answer-correct`, `answer-wrong`
- `state-<name>` each time a player reaches a new state, and `journey-complete`
- `invite-tap` and `continue-after-invite`
- `cbt-install-click` (taps on the Nursing CBT NG install link)
- `pwa-installed` (Android) and `opened-installed-app` (opened from the home-screen icon, which is how iPhone installs show up)

If numbers look empty: check the address is exactly as GoatCounter shows it, check it starts with `https://` and ends with `/count`, and remember ad blockers hide some visits.

Licence note: GoatCounter's free plan is meant for non-commercial use. If you later sell sponsor slots, read their current terms, or switch to another counter. Only the line near `GOATCOUNTER_URL` and the `track()` function would change.

## Other settings you can change (top of the code in `index.html`)

Search for `SETTINGS YOU MAY EDIT`.

- `SITE_URL`: the address shared by the Invite button
- `INVITE_TEXT`: the invite message
- `CBT_LINK`: the Nursing CBT NG Play Store link (keep the `referrer=` part, which tags installs that came from the game)
- `REFC` (coins after sharing, 50), `AFRESH` (start afresh, 100), `MILE` (restart from a milestone, 50), `START_COINS` (new player, 100)

Coin rules for answers, obstacles and bombs are further down in the code (search for `addCoin(`).

The promo text on the wrong-answer card is in the function `cbtLink()`.

## Changing the questions

The questions are in the `const Q=[...]` list just below the settings box. Each one looks like:
`["question","option A","option B","option C",correctNumber,"explanation"]`
The correct number is 0 for A, 1 for B and 2 for C. Keep the commas and quotation marks exactly. States are filled in automatically: the questions are shared equally across the 37 states, so if you change the number of questions, the game adjusts.

## How the out-of-coins screen works

- The player taps **Invite a friend**. The phone's share menu opens (WhatsApp and so on).
- When the share menu closes, a **Continue (+50 coins)** button appears. If the phone has no share menu, or the player cancels it, the button appears after 15 seconds.
- There is no way to check that a message was really sent. It runs on trust.
- **Restart from milestone** (50 coins) and **Start afresh** (100 coins) are always free.

## Testing checklist before you tell students

1. Android, Chrome: open the address, see the **Install app** button, install, open from the icon.
2. iPhone, Safari: the menu shows the "Install on iPhone" line. Tap Share, then Add to Home Screen.
3. Play a few questions. Check the sound, the engine hum on Fast, the Pause button and the billboards.
4. Answer wrong: the card shows the answer, explanation and the install link with `www.NursingCBTng.com`.
5. Let your coins run to 0 and test Invite, Continue, restart from milestone and start afresh.
6. Switch on airplane mode and reopen the installed app. It should still open.
7. Open the Privacy link.
8. After switching on GoatCounter, check that visits and events appear.

## Troubleshooting

- **Old version still showing:** refresh twice, or close and reopen the app. If that fails, increase `VERSION` in `sw.js`.
- **No Install button on Android:** the page must be on `https://`, and Chrome decides when to offer it. Use the Chrome menu, then Install app or Add to Home screen.
- **Site not loading after a few hours:** in the repository, Settings, Pages, check the custom domain is `play.nursingcbtng.com` and that Enforce HTTPS is ticked.
- **A student lost their coins:** coins live in the browser on that phone. Clearing browser data, changing phones or switching between the browser and the installed app starts fresh.

## Things to know

- Anyone can read the questions by viewing the page code or your public repository. A free static site cannot hide them.
- Nothing is saved online. There are no accounts, and referrals are not tracked.
- The privacy page is a plain, honest summary and is not legal advice. Ask a lawyer if you need a formal policy.
