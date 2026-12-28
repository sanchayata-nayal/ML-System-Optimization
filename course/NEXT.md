# The next two lessons

The aim is a reader who can explain **why** a formula applies before using it. This is a production brief. The [CS2 lesson](../lessons/CS02.html) is ready. Use it as a full-session example for CS1.

## Copy this request into the project

> Use $teach-mlso to build the full CS1 lesson. Follow the worked CS2 layout. Follow one everyday story across the whole session. Have each step ask the question that opens the next. Offer Read the story for continuous reading. Give each topic one new ability, then combine several of them to change the opening outcome. Use the private source index and the actual session slides. Follow the order in each deck and inspect the diagrams. Assume the reader has never met a CPU, a GPU, a byte, a logarithm or a training batch. Start with a small everyday decision. Let me make a guess, show what changed, build the maths with units and return to the decision. Give each topic an illustration I can use. Explain each wrong choice and let me try again or open the working. Teach all slide examples, the 11 indexed CS1 practice items and the related December 2026 and earlier exam questions. Mark original variations. Make one anonymous offline HTML file with dark mode, plain English, visible steps, a formula chooser and replayable practice. Keep links and raw material private. Provide a separate coverage report, verify the numerical results and test the controls. State any remaining gaps.

## Evidence to open first

Run the following from the project root. The second command needs the private index and prints links for the author only.

```sh
python tools/lesson.py plan CS1 CS2
python tools/lesson.py sources CS1 CS2
```

Read the [method](../.agents/skills/teach-mlso/references/teaching.md), [slide-by-slide brief and numerical checks](../.agents/skills/teach-mlso/references/first-two.md), [player format](../.agents/skills/teach-mlso/references/format.md) and [course map](COURSE_MAP.md). Check the original slides, speaker notes when present and the matching PDF images. Record slide numbers even for an opening recap. Verify cross-session material against the correct source before introducing it.

## One story, two decisions

### CS1 · Can the shop keep its promise?

Begin with a customer whose photo has to be brightened. Draw a single pixel, the memory that stores its value and the core that changes it. Add pixels, then add customers. Keep a dot on one customer throughout. The queue and the clock should answer different questions.

| Slides | What the learner changes | A question to make the idea stick |
| --- | --- | --- |
| 1–9 | Double the list and count the work of different searches and sorts. | Why might a faster machine still lose? |
| 10–13 | Fill a memory grid. Toggle temporary storage and a call stack. | How can a job run out of space before it runs out of time? |
| 14–19 | Change batch size. Watch one customer and all completions. | How can a café serve more people while one of them waits longer? |
| 20–34 | Hire helpers. Lock one stage. Try to reach the December target. | What time can no helper remove? |
| 35–36 | Choose a speed, memory or queue change. | What would you measure to know it worked? |

Cover Q01–Q11 on practice pages 1–2. Use D26-Q1 and Q5a, M26-Q2 and Q5a, J25-Q1 and the throughput and scaling parts of E26-Q3. Keep the k-means algorithm in its own chapter later. The correct result for the slide 33 efficiency case is 62.5%. Explain the slide inconsistency.

### CS2 · Can we beat the lunch bell?

Pick up the clock from CS1. Compare four and five packers. Follow a photo order into the app before comparing twelve and thirteen GPUs. Revisit the stall when the app needs to combine totals or order tickets by time. Finish with the food, the signed bill and a walk to the gate. Every helper saves time on a smaller share of the work. Every helper also takes time to coordinate. Show the two amounts on the same scale. Ask the reader to decide when to stop adding helpers.

| Slides | What the learner changes | A question to make the idea stick |
| --- | --- | --- |
| 1–7 | Add a worker and compare total time. | Why check the whole numbers near an optimum? |
| 8–12 | Split pixels, leave remainders, then combine partial sums. | Can more hands help when the door is too narrow? |
| 13–18 | Drag or assign short and long jobs to workers. | Who finishes last? Which delays are unavoidable? |
| 19–25 | Merge sorted cards and build one block of a matrix product. | What must finish before the next action is legal? |
| 26–29 | Change a real workload. Choose and defend a split. | Is the work limited by its data, its dependencies or the cost of splitting it? |

Cover Q01–Q14 on practice pages 3–4. Use D26-Q5a and Q5b, M26-Q3 and Q5b, J25-Q2 and Q4. Mark any deeper transport material as a CS4 preview. Explain why reduction levels, number of additions and message time are different. Check the original image on page 2 of March 2026 for exponents.

## Reading order

Show a short everyday setup with bullet points. Place the interactive diagram on the left and the question with numbered working on the right. On a narrow screen preserve that reading order in one column. Show intermediate values, units, totals and comparisons before any answer. Offer slower arithmetic on request. Include glossary terms, a calculator and a progress index. Test the starting case and one changed case before releasing the file.

## Acceptance checks

- [ ] Check that each closing question appears on arrival at the next step. Follow the illustrated story from beginning to end. Check every source change and every callback. Test the final plan under all eight combinations in CS2.
- [ ] Explain a pixel, number, operation, memory, core and worker before assuming them.
- [ ] For every new symbol, identify a meaning, a unit, a value in the picture and the decision it supports.
- [ ] Include a guided calculation and a changed case. For each common trap show how to recognise it next time.
- [ ] Test every wrong answer, hint, reveal, next step, back and reset. Review at 360, 768 and 1366 pixels, with keyboard and touch.
- [ ] Compare the coverage files with all 65 pages, 25 practice entries and 11 distinct exam references. Check the actual teaching manually. Keep both files independent even where the same exam item is revisited.
- [ ] End with a short closed-book question to retry tomorrow. Keep all user, account, instructor and private source details out of the shareable files.

## Output

After the authored JSON and scene JavaScript are complete, build and test each file.

```sh
python tools/lesson.py build lessons/CS01.json lessons/CS01.js lessons/CS01.html --session CS1
python tools/lesson.py build lessons/CS02.json lessons/CS02.js lessons/CS02.html --session CS2
```

Keep `CS01.coverage.json` and `CS02.coverage.json` for review. Publish only the HTML to classmates.

