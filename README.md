# GGWordle

A daily five-letter word game for GG, in the style of [The GG Mini](https://github.com/baxterjamie-source/GGMini).

It is a plain web page with no build step: open `index.html`, or serve the folder with GitHub Pages.

| File | What it holds |
| --- | --- |
| `index.html` | The game, archive, stats and styles |
| `puzzles.js` | The start date, the everyday words and the personal words (spoilers) |
| `dictionary.js` | The words accepted as guesses |
| `wins.js` | The win animations, from The GG Mini |

## Add a personal word

In `puzzles.js`, add a line to `GG_PERSONAL` with the date, the word and an optional note:

    '2027-02-14': { word: 'heart', note: 'Happy Valentine\'s Day!' },

Progress and stats are saved in each player's own browser. There is no shared leaderboard yet.
