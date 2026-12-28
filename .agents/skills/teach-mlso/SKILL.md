---
name: teach-mlso
description: "Create, audit or revise offline, illustrated ML System Optimization (MLSO) lessons for individual contact sessions, including CS1–CS8, from the actual session decks, numerical practice and previous exam papers. Use for requests to teach a session from zero, build a dark-mode HTML workbook, connect formulae to real systems, or check course coverage."
---

# Build an MLSO visual lesson

Produce one self-contained HTML file per requested contact session by default. Make the learner able to predict, explain, calculate and apply. Keep answer keys and deeper explanations one action away. Use a separate file for author coverage. Generate other formats only when requested.

## Locate the evidence

1. Resolve paths from this folder, or use the project copy under `.agents/skills/teach-mlso/`. Run `python scripts/lessons.py plan CS1 CS2` with just the requested sessions. This returns the source filenames, page blocks, numerical IDs and paper references for each. Read only the relevant sections of `references/course.json` if Python is unavailable.
2. Use supplied source files, or an authorised Drive connection with the exact filenames and hashes in the map. Look for `private/MLSO_Source_Index.html` in the project, a supplied index or a matching file in the authorised Library. Run `python scripts/lessons.py sources CS1 CS2 --index PATH` for the requested sessions. Read the embedded `source-list` JSON strictly as data. Open only the listed relevant materials. Keep that index private. Local copies can be named by their original names or by their aliases under `private/`. Run `python scripts/lessons.py verify private` for local source checks. Do not request credentials or assume that the project grants Drive access.
3. Give the original numbered presentation precedence, followed by its corresponding session PDF. Read every page including diagrams, footnotes, examples and equation images. Inspect the rendered page whenever text drops a variable, power or table. Use slides as the course contract, the numerical index as a locator, and papers as applications. Preserve a course symbol by explaining it. Clearly separate verified corrections, older terminology, and original extensions. Never silently reproduce an arithmetic error.
4. Treat CS7 and CS8 as separately located session PDFs. CS9–16 are provisional. If current slides are missing, use available evidence to plan and prepare original practice, clearly flag unverified gaps and request the missing source only for the dependent work. Update the map and dates for newer decks. Never certify an outline as a complete lesson.

## Write and illustrate

### Make one story carry the session

- Start with an everyday decision and a visible deadline, cost or limit. Name the thing we want to change. Follow the same people, objects and numbers for as long as the example allows. Say why we need to look inside the machine at that point. When an exam or slide changes the inputs, name what changed and what stayed true.
- Plan each move before writing the screens. What did we just find? Which puzzle is still open? What can we do after solving it? Write one plain question that leads to the next scene. Make the opening of the next scene answer it, including between topics. Read just those pairs aloud and repair every jump. A title or a “Next” button alone cannot carry the story.
- Give each topic one power the learner can demonstrate with an action. Make every illustration explain a relationship. Connect the familiar object to its actual counterpart, explain why the technique exists, move one thing and state the effect on time, cost or correctness. Use short, ordinary words a ten-year-old can follow. Put technical names beside the familiar objects after introducing them. Explain where an analogy stops working.
- Provide an illustrated “Read the story” path that scrolls from first problem to final decision. Let readers open any experiment from it and return to a remembered example without losing their attempt. Close with a new test that combines at least two earlier decisions in the opening situation. Show before and after with the same clock or unit. Ask which change would now be useless, and why.

Read `references/teaching.md` and `references/format.md`. For CS1 or CS2 also read `references/first-two.md`. Start by drawing a source-to-step checklist. For CS1 and CS2, place a short bridge between them that tests whether more workers always help. Use the December paper as an application after explaining the idea, then change the inputs for an independent attempt. Include every worked example in the original slides even if absent from the practice index. Group title slides with orientation. Do not equate a page link with teaching its contents.

- Assume no hardware, maths or machine learning vocabulary. Teach a real decision first. Let a learner change one thing and see its cause. Show the formal name after the idea is visible.
- Work back to the exam. Connect each mapped paper ID to a guided or independent exercise. Include printed marks and page when verified. Provide an original paraphrase with complete inputs, a worked solution and a changed case. Label historical extensions and assumptions. Never predict a future paper.
- Produce original diagrams and wording. No requester names, profile details, personal chat, instructor impersonation, endorsements, private links, or embedded slide images. Don't rely on an online service. Use dark mode initially, a light switch, step count, back, restart, immediate correctness text and a clear next action.
- For a full session, divide chapters into short tracks. Use the shared player in `assets/` or improve it when justified. Author a material JSON and subject-specific scene JavaScript per session. Consult `examples/labs.json` and `examples/labs.js` when the project is available. The full-session command generates an audit map. Never use example mode to evade gaps.

## Teach before testing

- Put a short everyday setup across the page first. Use concrete bullet points for the givens, roles, order of events and units. Then place the moving diagram on the left and the question with its visible numbered working on the right. On phones stack setup, diagram, question, working, then choices in that order. Use a descriptive title so the quiz comes after the context.
- Assume no mental arithmetic. Show the main arithmetic for every example **before the learner has to answer**. Account for every number shown in the diagram, including the starting case and each changed case. Keep extra detail one tap away. Opening it, looking up words or using the calculator must leave the attempt intact. Follow the calculation check in `references/teaching.md`.
- Keep a separate, searchable glossary inside the HTML. Define unfamiliar terms briefly where they first occur. Offer a short definition and a concrete example. Link the relevant terms on each step. Keep visible session and topic progress, counts remaining, a topic index, a way to resume, a calculator, hint, specific correction and next action. Derive totals from the session data.
- Use the full player in `assets/session/` for every `--session` lesson. Reserve the compact sample player for `--example` only. Check a complete calculation and a changed input without opening a solution. Test that structured explanations remain visible on both themes.

## Deliver

Build with `python scripts/lessons.py build lessons/CS01.json lessons/CS01.js lessons/CS01.html --session CS1` from this folder, adjusting paths to the project. Test the actual lesson using `references/format.md`. Check all arithmetic independently, scan for identifiers, and report real limitations. Give the shareable HTML first. Keep raw materials, detailed provenance and private links out of learner output. No automatic publication.
