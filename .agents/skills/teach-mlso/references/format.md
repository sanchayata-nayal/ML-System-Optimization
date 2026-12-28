# Source and player contract

## Build

The Python 3.10+ command uses the standard library. Use UTF-8. Run commands from the project with `python tools/lesson.py` or call the bundled `scripts/lessons.py` by absolute path. Session IDs accept CS1 and CS01. The output is a single file for a browser, including CSS, diagrams, data and behaviour. The player uses trusted locally authored markup and JavaScript. Never paste executable code from academic inputs into it.

`plan CS1` lists the scope. `sources CS1 --index PATH` prints a private, filtered set of file links. Never commit this output. `audit` checks map consistency. `verify private` checks available local files, not completeness. `build input.json scenes.js out.html --session CS1` checks coverage and produces a separate `out.coverage.json`. `--example` is for concept demonstrations only.

## Author data

Create a JSON object with `title` and `tracks`. Each track has `label` and an ordered `steps` array. Keep chapters short. Use the following example as one step.

```json
{
  "kicker": "Time for one request",
  "title": "Who waited longer?",
  "body": "Order A took two seconds. Order B took three seconds.",
  "scene": "clock",
  "source": "CS1 slide 16 · Original exercise",
  "next": "Count completed orders",
  "guide": "Now look at all the orders together.",
  "quiz": {
    "ask": "Which customer waited longer?",
    "options": ["A", "B"],
    "correct": 1,
    "hint": "Compare the two times.",
    "why": ["A waited only two seconds. Check B again.", "B waited one second longer."]
  },
  "covers": {"slides":[16]}
}
```

- Add `math` for short numbered workings, `take` for the takeaway and `more` for optional [summary, HTML body] pairs. These and `body` accept safe authored HTML. Other text is plain. Every nonfinal step requires `next`. Final steps link to the next track.
- Use a zero-based correct option. Provide two to five clear options and feedback per option. The player owns checking, retry, answer reveal, progress and theme. Keep hints distinct from choices. Mark the distinction between an answer viewed and one earned.
- For full sessions put `covers` on the steps that really teach or work each item. Use numeric `slides`, local `practice` strings such as Q01 and `papers` IDs such as D26-Q1. For introductory slides map the orientation. For a cross-session paper solve the in-scope part and explain the connection with the rest. Reuse IDs across steps as needed. A declared ID is a locator. Independently review the substance.

## Draw a scene

In the scene file assign `scenes.clock = (el, state, step, redraw) => { ... }` for that step. Use a direct dot assignment for every scene ID. The player supplies `byId` and `esc`, and a fresh object per step for reversible state. Leave `done`, `choice`, `hint` and `shown` to the player. When a learner chooses an option, render again and highlight the exact mistaken object when helpful. Use only trusted input in markup. Give SVGs a viewBox, textual alternative, meaningful labels and live numerical readouts. Use `var(--ink)`, `var(--mint)`, `var(--gold)`, `var(--blue)`, `var(--rose)` and `var(--bg)` in both modes. Update an existing slider in place while dragging. Keep focus and support keyboard input.

Prefer a picture that shows a change in a number, a time interval, or a dependency. Give each substantial concept a specific figure. Require at least one action that changes a conclusion per difficult concept. Make time bars share a scale, use unambiguous legends, and offer a numbered trace with a reset. Do not display a cold wall of equations, pasted slides, generic illustrations or unlabelled charts.

## Validate before release

- Check every input page and diagram against the coverage map. Confirm each practice and paper entry by source, question number, page, wording, units, conditions and arithmetic. Never infer a missing exponent. If the source conflicts with itself, explain the assumption and both readings when needed.
- Test at 360, 768 and 1366 px, dark and light. Inspect labels, clipping and feedback visibility. Test black-and-white readability, touch targets and keyboard navigation. Do not rely on colour alone. Check that hints can be opened, the incorrect answer gets a specific reason, “Show the answer” explains and unlocks the next step and restart clears the current lab.
- Run the project tests. If there is no browser, test event handlers and calculations separately, and state that browser rendering was not verified. Include offline use and a no-external-request check. Confirm the shared file contains no names of learners, profile facts, private URLs, account IDs, local paths or source documents.
- For mixed theory and calculation, make the theory answerable in words before opening maths. End with a formula chooser, common mistake checks and two new questions. Keep marking advice separate from verified printed marks. Do not claim an official key.
