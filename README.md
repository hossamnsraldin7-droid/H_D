# Dodo — Keepsake Edition

## Flow
1. Tap the heart to open the envelope card.
2. Enter password one to reveal your personal letter.
3. Press **There is more** to transition to the second password.
4. Enter password two to reveal the lyrics line by line.

## Customize in `script.js`
- `letterPassword`: password for the personal letter.
- `lyricsPassword`: password for the lyrics.
- `message`: your own letter. Use `\n` for a new line.
- `signature`: sign-off under your letter.
- `lyrics`: array of `{ text, delay }` objects.
- `firstLineDelay`: wait in milliseconds before the first lyric appears.

Each lyric's `delay` is the pause **after that line appears and before the next line appears**.
1000 milliseconds = 1 second.

## Run
Open `index.html` in a modern browser, or use VS Code Live Server.

## Security note
These passwords are front-end presentation gates only. Anyone with access to the files can inspect `script.js` and read them. Do not use this to protect confidential information.


## Deluxe animations
- The envelope flap flips open after the first password is accepted.
- The personal message is typed character by character; adjust the `speed` value inside `typeLetter()` in `script.js` (24 ms per character by default).
- Lyrics scroll into the center one line at a time. Older lines fade and soften to keep focus on the current line.
