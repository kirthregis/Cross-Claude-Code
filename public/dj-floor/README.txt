FLOOR / DJ ROOM READER
======================
Standalone DDJ-800-inspired DJ mixing and crowd-reading simulation.
No account, cloud runtime, libraries, external assets, or network connection required.
Audio is generated locally by the browser's Web Audio API. All included track names/music are original synthetic game content; no commercial recordings are bundled.

PLAY ON A LAPTOP
1. Download floor-dj-offline.zip and extract the folder.
2. Open dj-floor/index.html in a current Chrome, Edge, Firefox, or Safari browser.
3. Select a gig, set length, and skill tier. Press AUDIO ON to enable generated sound (optional).
4. The whole game works from local files. Your progress/high score is stored in that browser's local storage.

PLAY ON ANDROID
1. Transfer the ZIP to your phone (USB, Bluetooth, or any file transfer you prefer) and extract it with Files.
2. Open dj-floor/index.html using Chrome or another modern browser. If your phone's file manager blocks local HTML, open it from a local-only static file server or use the hosted game once, then Add to Home screen; the PWA caches all game files for subsequent offline play. No internet is used by the game itself.
3. Rotate to landscape for a controller-wide view; portrait is supported. Use touch for the jogs, knobs and faders. Two fingers can operate separate controls concurrently.

OPTIONAL INSTALLABLE PWA (when hosted over HTTP(S))
The service worker caches the complete app shell. Visit once while online and use the browser's Install / Add to Home Screen action. This is optional; the downloaded folder is the full standalone product.

CONTROLS
- Load buttons: choose a track; Play/Pause: start/stop a deck; CUE: headphone preview.
- SYNC / BEATMATCH aligns tempo; jog wheels nudge the play position; tempo slider adjusts BPM.
- EQ: High / Mid / Low; Color FX: high-/low-pass filter; channel fader and crossfader blend decks.
- Master, Sub Balance, and Headphone Mix teach gain/headroom, room bass and cue levels.
- Keyboard: Space play/pause, Left/Right crossfade, Q/W raise channel faders A/B, 1/2 cue decks, M audio toggle.

EXPAND THE GAME
- game-data.js: add original tracks, events, skill rules, and inert future service adapters.
- app.js: simulation, scoring and locally synthesized Web Audio engine.
- styles.css and index.html: responsive visual layout and controls.
The service adapters (leaderboards, downloadable packs, multiplayer) are disabled placeholders; the simulation does not make network requests. Save data stays in localStorage on this device/browser.

DEVICE NOTES
Web Audio requires a user gesture; press AUDIO ON once to enable. Keep playback at a safe volume. Browser file:// support varies on Android, so the local-only server/PWA route above is a fallback, not a dependency of the game. No third-party engine or remote asset is required.
