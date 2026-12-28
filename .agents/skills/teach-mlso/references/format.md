# Source and player contract

## Build

The Python 3.10+ command uses the standard library. Use UTF-8. Run commands from the project with `python tools/lesson.py` or call the bundled `scripts/lessons.py` by absolute path. Session IDs accept CS1 and CS01. The output is a single file for a browser, including CSS, diagrams, data and behaviour. The player uses trusted locally authored markup and JavaScript. Never paste executable code from academic inputs into it.

`plan CS1` lists the scope. `sources CS1 --index PATH` prints a private, filtered set of file links. Never commit this output. `audit` checks map consistency. `verify private` checks available local files, not completeness. `build input.json scenes.js out.html --session CS1` checks coverage and produces a separate `out.coverage.json`. `--example` is for concept demonstrations only.

## Author a full lesson

Give the session a `thread` object. Use `title` for the story name, `goal` for the opening decision with its real constraint and `question` for the short question the lesson revisits. Write these as plain text.

Each step carries a `story` object. `picture` directs the eye, `meaning` maps the picture to the mechanism, `move` names the new ability, and `impact` gives a concrete consequence. Use the same consequence for `take`. `art` selects a drawing. `hook` asks a question answered in the next step. The player repeats that question on arrival. `nextScene` must be the following scene ID, including across chapters. Use an empty string only on the last step and ask the learner to transfer the idea once more. An optional `link` names an earlier scene to revisit. Draw every step with `drawStory(step)`, a pure function returning a self-contained accessible SVG with class `sceneArt`, a 360 by 150 viewBox, a meaningful text alternative and no IDs shared between drawings. The player may show all of them at once. The interactive figure remains separate.

The report lists both the course references and each transition. Test the actual meaning of the transitions by reading them in order. Open “Read the story”, jump to a new lab, check “Find my step” and “From the start”, then return to a partially solved step. The reading view never adds to completion.

Use `--session` with the player in `assets/session/`. The compact three-lab sample demonstrates `--example` only. It has a different interface. For a full lesson use a JSON object with `title`, `subject`, `revision`, `thread`, `glossary` and `tracks`. Use a short storage version such as `guided.1`. Change it when old quiz answers or step positions no longer apply. The build sets a session code and derives practice, chapter and step counts. Each track has a `label`, a short `sub`, a `power` written as a concrete ability and an ordered `steps` array. Define every glossary key as a plain-language string with a concrete example.

For paired examples, order the visible `route` as all rows of the first case, the same rows for the second case, then any final comparisons. Add `"pair":{"groups":["4 people","5 people"],"labels":["Helpers","Teach","Pack","Total"]}` for a two-column table with four labelled rows. To keep another slide case or a table of costs visible below the main pair of panels, use `supplement` as [heading, list of [label, value] rows]. Put the most important arithmetic in the main route.

### Example step

Use this shape inside a complete session. Give each scene a unique name.

```json
{
  "title": "Three checkout lanes",
  "kicker": "A busy shop",
  "body": "<p>One cashier serves one shopper each minute.</p>",
  "facts": ["Seven shoppers arrive together.", "Three cashiers work at once. Each shopper stays at one till."],
  "terms": ["Round", "Ceiling"],
  "scene": "checkout",
  "story": {
    "picture": "Look at the two empty tills in the third minute.",
    "meaning": "Each worker takes a whole job. Even a partly filled row needs a full minute.",
    "move": "Count whole rounds",
    "impact": "The last shopper sets the finish time.",
    "art": "tills",
    "hook": "How many more shoppers could we serve in those three minutes?",
    "nextScene": "emptyPlaces"
  },
  "action": "Add a shopper and follow the last row.",
  "routeTitle": "Seven shoppers at three tills",
  "route": [["First two rounds", "3 × 2 = 6 shoppers"], ["Still waiting", "7 − 6 = 1 shopper"], ["Time for everyone", "2 + 1 = 3 minutes"]],
  "slow": ["Minute 1 serves three people. Four remain.", "Minute 2 serves three more. One remains.", "That last shopper still takes a whole minute."],
  "quantitative": true,
  "take": "The last shopper sets the finish time.",
  "source": "CS2 · Slide 9 · Original practice",
  "next": "Count the empty places",
  "quiz": {
    "ask": "Would an eighth shopper need a fourth minute?",
    "options": ["Yes", "No"],
    "correct": 1,
    "hint": "Count the free tills in minute 3.",
    "why": ["Only one till is busy in minute 3. Try the other tills.", "Three tills can serve nine shoppers in three minutes."]
  },
  "covers": {"slides":[9], "practice":[], "papers":[]}
}
```

- In `body` put one short introduction, followed by plain `facts` bullets for the numbers and conditions. `terms` links to glossary keys. Populate `route` as a list of [what to find, calculation with units] pairs. These numbered lines are always visible beside the diagram before choices. Use reasoning pairs for qualitative questions. Provide `slow` as plain small steps available without revealing the answer. Use `slowTitle` for a useful label.
- Use a zero-based correct option. Give each option specific feedback and provide a hint. On a reading step omit `quiz` and set `reflect` to one concrete question. Every step needs `take`, a source and an action. Use a short, specific `next` button label even when entering another track.
- Use `math` or `worked` for the full answer key. Opening the key marks an unanswered quiz as reviewed. Keep every essential step in `route`. Optional `more` items are [summary, HTML] pairs. For `eq` use a string like `"3, 5–7"` and fill `rule` with the meaning, units, assumptions and derivation. For CS2 cover 1–42. Include a `compass` scene for choosing the right formula. Use `exercise` for a fresh attempt with `ask`, numeric `target`, `unit` and `why` including every calculation. Optional `tolerance` is absolute.
- Map `covers.slides` to page numbers, `covers.practice` to Q01-style IDs and `covers.papers` to the verified IDs. For a paper include `exam` with page and marks, `worked` with the complete answer and one changed case. Keep one primary exam reference per step. Use only actual locators. Add optional cross-session entries in `related` with `label`, `ref`, `title`, `question`, `reason`, `solve` (list of lines) and `variation`. Avoid hiding main-route content in those entries.
- Only `body`, `math`, `worked`, `rule` and the bodies of `more` accept trusted authored HTML. Escape all other text. Confirm the reader can calculate every result in a fixed or moving diagram from what they see before answering.

## Draw a scene

In the scene file assign `scenes.checkout = (el, state, step, redraw) => { ... }` for that step. Use a direct dot assignment for every scene ID. The player supplies `byId`, `esc`, `fmt(value, decimals)` and `save()`, and a fresh object per step for reversible state. Leave `done`, `choice`, `hint` and `shown` to the player. When a learner chooses an option, render again and highlight the exact mistaken object when helpful. Use only trusted input in markup. Render an accessible diagram heading labelled “02 · Explore”, a picture, the action in `step.action` and clearly labelled controls inside the given container. Put arithmetic for the current settings under the controls. Give SVGs a viewBox, textual alternative, meaningful labels and live numerical readouts. Use `var(--ink)`, `var(--mint)`, `var(--gold)`, `var(--blue)`, `var(--rose)` and `var(--bg)` in both modes. Update an existing slider in place while dragging. Keep focus and support keyboard input.

Prefer a picture that shows a change in a number, a time interval, or a dependency. Give each substantial concept a specific figure. Require at least one action that changes a conclusion per difficult concept. Make time bars share a scale, use unambiguous legends, and offer a numbered trace with a reset. Do not display a cold wall of equations, pasted slides, generic illustrations or unlabelled charts.

## Validate before release

- Load the first step with no saved state. The setup bullets must precede the visual, then the question and visible working, then choices in document order. At 768 and 1366 px inspect left diagram and right question alignment. At 360 px ensure the stack stays readable. Change each input and compare its live arithmetic with the picture. Search a term, clear the search, close the glossary and calculate a decimal. Confirm no change in progress. Check the exam and formula indexes and resume after reload.

- Check every input page and diagram against the coverage map. Confirm each practice and paper entry by source, question number, page, wording, units, conditions and arithmetic. Never infer a missing exponent. If the source conflicts with itself, explain the assumption and both readings when needed.
- Test at 360, 768 and 1366 px, dark and light. Inspect labels, clipping and feedback visibility. Test black-and-white readability, touch targets and keyboard navigation. Do not rely on colour alone. Check that hints can be opened, the incorrect answer gets a specific reason, “Show the answer” explains and unlocks the next step and restart clears the current lab.
- Run the project tests. If there is no browser, test event handlers and calculations separately, and state that browser rendering was not verified. Include offline use and a no-external-request check. Confirm the shared file contains no names of learners, profile facts, private URLs, account IDs, local paths or source documents.
- For mixed theory and calculation, make the theory answerable in words before opening maths. End with a formula chooser, common mistake checks and two new questions. Keep marking advice separate from verified printed marks. Do not claim an official key.
