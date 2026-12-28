# ML System Optimization · Visual lessons

An offline HTML project for learning one idea at a time. Start with a situation you can picture. Make one prediction, try a change and see whether the explanation holds. Work through the formula after you know the question it answers.

## Study CS2

**[Open CS2 · Parallelization paradigms](lessons/CS02.html)** · [Browse the glossary](course/CS02_Glossary.md) · [Review coverage](lessons/CS02.coverage.json)

It’s school fair day. The lunch stall has twelve minutes. Will a fifth helper save time? Follow one order from a tray photo to the bill and the school gate. The clocks change as you change the plan. The last challenge brings the same people back.

- Choose **Read the story** to scroll through all 41 illustrated steps. Each picture leads to its experiment. Choose **Find my step** to get back to your place. Reading mode shows outcomes without changing your progress.
- To experiment first, start with **6 min** on the first clock. Check who is still teaching. Then try **12 min**. Follow the two columns of arithmetic, choose an answer and use the arrow to follow the photo. On a phone the question comes after the picture.
- Use **Show every small step**, a definition or the calculator whenever you want. These tools leave your attempt intact. **Recall** opens an earlier idea without moving your place.

- Use **Index** for the nine topics, the next unfinished step, the 14 numerical sets, the formula guide and the exam questions.
- The progress bar measures steps explored. A correct response, an answer reveal or moving on from a reading step completes that step. Answers shown are recorded separately. Optional questions add no progress requirement.
- The current step, answers and theme can be saved in local browser storage. This revision starts a new progress record. Moving the file or switching browsers can start another one. To share a lesson, send just the HTML.
- The author inputs are [CS02.json](lessons/CS02.json) and [CS02.js](lessons/CS02.js). The lesson maps all 29 slides and 42 equations. It includes six directly mapped exam questions and four related examples.

## Start here

Open [index.html](index.html) in a browser after extracting the project. It lists every session, the mapped practice items and the related paper questions. Open [the three visual labs](lessons/MLSO_Coffee_Labs.html) directly to learn. No installation, account, API key or web connection is needed to read a lesson. If a preview shows code or disables buttons, save the HTML and open it in a browser.

| Lab | What you can change | What to look for |
| --- | --- | --- |
| Inside a chip | Make a pixel brighter, trace it through memory, and add processing lanes. | Which values can change together? Try this first if hardware is new. |
| Café bills | Split four bills among two counters. Change who gets a vote. | Can the very same purchases point a model in opposite directions? |
| Lunch boxes | Change the packing team. Then change the serial share of a training job. | Why can 64 machines still miss the December 2026 target? |

Choose the lab at the top, then select an answer or use the labelled controls. A wrong choice gives a reason and a way to try again. A hint points to the detail to look at. Answer reveal shows the working. Use the labelled arrow at the bottom to move on. Restart clears the current lab. The theme setting is stored locally where the browser permits it.

The three labs are a sample. See [course/NEXT.md](course/NEXT.md) for the first two session briefs. The build command assembles authored material. A teaching assistant or author still needs to read the sources, create the content and check the results.

## What is mapped

[Course map](course/COURSE_MAP.md) contains 282 slide pages and 136 indexed numerical exercises across CS1–8. Six papers contribute 40 mapped entries, including some separate subquestions. They cover the December 2026, March 2026 and June 2025 midsems and the May 2026 and September 2025 endsems, including the September makeup.

- CS1–6 have an original presentation and matching PDF for each session.
- CS7–8 use additional session PDFs sourced separately. Check for a newer official deck when one is available.
- CS9–16 follow an earlier handout. The builder rejects a complete lesson claim for these sessions until the map has verified decks.
- The practice index helps locate problems. Always check the original slide, including diagrams, examples and formula images.
- The notes and exercises are independent study material. Verify printed marks and problem inputs against each paper.

## Start the next build

Open the extracted project in the coding workspace. Keep the hidden `.agents` directory with the rest of the project. [AGENTS.md](AGENTS.md) directs the assistant to [teach-mlso](.agents/skills/teach-mlso/SKILL.md). The [next request](course/NEXT.md) is ready to copy.

Keep the separately supplied author index at `private/MLSO_Source_Index.html` on the author’s computer, or attach it to an authorised authoring session. To work with files locally, put copies in `private/` using either their exact names or their short aliases from the plan. The index and raw course material are excluded from the shareable project. A link requires permission to open the corresponding course file.

With Python 3.10 or later, run these commands from the root. On Windows, `py` can replace `python`. No third-party Python package is required for the builder.

```sh
python tools/lesson.py plan CS1 CS2
python tools/lesson.py audit
```

The following optional commands use private sources. The first prints a filtered list of links. The second checks local copies against the source map.

```sh
python tools/lesson.py sources CS1 CS2
python tools/lesson.py verify private
```

Keep console output containing links private. A successful file match only confirms that the file is recognised. Check the plan for missing inputs. When slides change, inspect them before updating identifiers, page numbers and hashes in [course.json](.agents/skills/teach-mlso/references/course.json). Then regenerate the map.

## Build and verify

The [format guide](.agents/skills/teach-mlso/references/format.md) defines the lesson JSON, scene functions and coverage rules. The [teaching guide](.agents/skills/teach-mlso/references/teaching.md) gives a routine for building intuition and marking answers. The full-session player uses the structured input demonstrated by CS02. The compact sample keeps its own player.

```sh
python tools/lesson.py build examples/labs.json examples/labs.js lessons/MLSO_Coffee_Labs.html --example
python tools/lesson.py build lessons/CS02.json lessons/CS02.js lessons/CS02.html --session CS2
python tools/glossary.py CS02
python tools/course_map.py
python tools/home.py
python -m unittest discover -s tests
node tests/player.cjs
node tests/cs02.cjs
```

The two Node.js 18+ tests use a minimal document model. They test the built sample and CS2 without additional packages. Run `python tests/cs02_browser.py` on a machine with Playwright and Chromium to check both CS2 layouts. For layout checks, `python tests/browser_smoke.py` is an optional separate test for environments with Playwright and its Chromium browser installed. Use the manual review in the format guide as well.

After authoring a complete session use `--session CS1` or the matching session ID. The build writes one standalone HTML file plus an author coverage report. It checks for missing page, practice and paper references. Inspect the explanations and solutions separately. Run `python tools/home.py` again to include the newly built lesson on the home page.

## Sharing

- For classmates, share just the standalone lesson HTML or the home page together with its `lessons/` folder. The home page uses only relative links.
- For a source repository, include the hidden files and `.agents/skills/teach-mlso/`. Check the files before publishing. Keep the separate source index, course originals, recordings, transcripts, credentials and personal information private.
- The project runs locally. Nothing publishes automatically.

