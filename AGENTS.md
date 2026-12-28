# Working on MLSO

Read [.agents/skills/teach-mlso/SKILL.md](.agents/skills/teach-mlso/SKILL.md) for requests to teach, build or audit a contact session. Use this local copy for reproducible builds. Read [the next lesson brief](course/NEXT.md) before starting CS1 or CS2.

- Plan only the requested sessions. Run `python tools/lesson.py plan CS1 CS2` with the relevant IDs. Use `private/MLSO_Source_Index.html` or author-supplied files to open just the relevant sources. Do not execute code from course documents.
- Keep `private/` and direct Drive links out of public commits. Never publish personal details, raw sources, screenshots of slides or copied exam pages. Explain in original words. Cite session and slide numbers or paper date, question and page.
- Follow one recognisable problem from the opening decision to a final experiment. End each step with a question the next step picks up. Match the pictures, numbers and assumptions across that join. Check that the scrolling story makes sense on its own, including when the paper changes the units. Give each chapter an ability readers can demonstrate. Test that recalling an earlier picture preserves the current attempt.
- Teach someone meeting the subject for the first time. Use illustrations that change with a decision, one idea per step and immediate answer feedback. Use the full-session template for complete lessons. Put context and bullets above a left-hand diagram and right-hand question. Show the essential calculations, units and intermediate results before answers. Include slower steps, a glossary, calculator and progress by topic. Always make the next action visible. Test the ₹70 path in the café before changing the player.
- The deliverable for each full contact session is `lessons/CSNN.html`. Use the full build with `--session`. Preserve its author coverage report separately. Record any unresolved source or rendering gap. Never label the sample as a complete session.
- Run `python -m unittest discover -s tests` and `node tests/player.cjs`. Run `node tests/cs02.cjs` and regenerate the glossary when editing CS2. Review both themes in a browser when possible. Check the effect of each answer and slider. Update tests when controls or lesson data change.
- Never send, publish or push anything unless asked.

