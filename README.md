# GGWordle

A daily five-letter word game for GG, in the style of [The GG Mini](https://github.com/baxterjamie-source/GGMini).

It is a plain web page with no build step: open `index.html`, or serve the folder with GitHub Pages.

| File | What it holds |
| --- | --- |
| `index.html` | The game, archive, stats and styles |
| `puzzles.js` | The start date, the everyday words and the personal words (spoilers) |
| `dictionary.js` | The words accepted as guesses |
| `scores.js` | The shared leaderboard (Firestore) |
| `firestore-rule.txt` | The rule the leaderboard needs in the Firebase console |
| `scenes.js` | Win animations made for one word each (spoilers): all of January 2027 has one |
| `wins.js` | Three win animations from The GG Mini, for words with none of their own |

## Add a personal word

In `puzzles.js`, add a line to `GG_PERSONAL` with the date, the word and an optional note:

    '2027-02-14': { word: 'heart', note: 'Happy Valentine\'s Day!' },

Progress and stats are saved in each player's own browser. 

## Leaderboard

Anyone who solves a puzzle can save three initials. Fewest guesses comes first, and equal guesses share a place.
Scores live in the `wordleScores` collection of GG Mini's Firebase project, `gg-mini-crossword`, one per device per puzzle.
The rule in `firestore-rule.txt` has to be added to that project's Firestore rules, beside the GG Mini ones.
