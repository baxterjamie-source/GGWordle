// The shared leaderboard. Scores are kept in Firestore, in GG Mini's Firebase project, in their own collection.
// The matching security rule is in firestore-rule.txt. A score can be added once per device per puzzle, and never changed.
window.GG_SCORES = (() => {
  const ROOT = 'projects/gg-mini-crossword/databases/(default)/documents', API = 'https://firestore.googleapis.com/v1/' + ROOT, COL = 'wordleScores';
  const call = async (path, body) => {
    const r = await fetch(API + path, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error('Firestore answered ' + r.status);
    return r.json();
  };
  return {
    // Every score for one puzzle: fewest guesses first, then whoever saved first.
    async top(puzzleId) {
      const res = await call(':runQuery', { structuredQuery: { from: [{ collectionId: COL }], where: { fieldFilter: { field: { fieldPath: 'puzzleId' }, op: 'EQUAL', value: { stringValue: puzzleId } } } } });
      return res.filter(r => r.document).map(({ document: d }) => ({ id: d.name.split('/').pop(), initials: d.fields.initials.stringValue, guesses: +d.fields.guesses.integerValue, at: d.fields.createdAt.timestampValue }))
        .sort((a, b) => a.guesses - b.guesses || (a.at < b.at ? -1 : 1));
    },
    async add(puzzleId, token, initials, guesses) {
      const doc = `${COL}/${puzzleId}::${token}`;
      try {
        await call(':commit', { writes: [{
          update: { name: `${ROOT}/${doc}`, fields: { puzzleId: { stringValue: puzzleId }, initials: { stringValue: initials }, guesses: { integerValue: String(guesses) } } },
          updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }], currentDocument: { exists: false } }] });
      } catch (e) { await call('/' + doc); } // Already there, from a try whose answer got lost: that counts as saved.
    },
  };
})();
