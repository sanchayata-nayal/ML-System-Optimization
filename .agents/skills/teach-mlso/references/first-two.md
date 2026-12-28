# First two teaching briefs

Work to the exact page ranges and numerical locators returned by `plan`. Inspect the source pages as well. The values below are independent checks. They have no official status. Keep live charts consistent with the numbers. Write your own stories and illustrations. Preserve all the slide cases as worked exercises.

## CS1 · Will this job finish before the next one arrives?

Start from zero. A tiny photo is a grid of numbers. Follow one number from memory to a core and back. A CPU follows instructions. A GPU has many lanes for suitable jobs. A machine is not a single lane. Define bit, byte, operation, core, memory, time, rate, request and batch as needed. Build units from a second down to ms, µs and ns. Show why more jobs per second need not mean less time per customer.

Build short chapters, each with a concrete action and a question a learner can answer before seeing a formula.

- **Slides 1–9.** Double the rows, mark each comparison, then contrast finding a name in a list with searching an ordered list by halving. Count tiny inputs. Plot growth before notation. Explain O, Ω, Θ as upper, lower and tight asymptotic bounds. Slide 6 pairs them with cases. Clarify that best, average and worst are separate choices of case. Validate prerequisites for binary search and early-exit bubble sort.
- **10–13.** Fit 4-byte cells in memory. Show input storage, scratch space and a call stack separately. Trace a recursive call and return. Distinguish GB and GiB before deciding whether a table fits.
- **14–19.** Keep one customer highlighted while a shop makes a batch. Show their wait and total orders completed per second on the same timeline. Derive Little’s law by counting total customer-time. Use a stable observation window with consistent units. Separate time waiting from time in service, mean from p95. Show the saturation curve only with its model assumptions. Inspect the image-only summary.
- **20–34.** Run a fixed job. Freeze the part that helpers cannot share. Reconstruct speedup from two clocks. Then efficiency and the limiting case. Use P for the parallel fraction here. State when no overhead and perfect division are assumed. Slide 33 prints an inconsistent 2.54/4. The example gives 2.5/4 = 62.5%. Preserve the intended calculation and flag the typo.
- **35–36.** Revisit the opening decision in a real ML workload. Ask which intervention helps and which measurement would change the recommendation. Link to CS2 by letting every new helper add a coordination delay.

### CS1 arithmetic checkpoints

Use the 11 exercises on numerical bank pp. 1–2. In order, check doubling (2× vs 4×), million-item growth (about 19.93 ms vs 1000 s with the assumed operation rate, 100 s on the faster machine), 4-byte square arrays (0.4, 3.6, 10, 40 decimal GB), batching (100 vs 800 requests/s while latency rises from 10 to 40 ms), serial service (25 s, 4/s), overlapping requests (2 s each), kitchen (40 min and 2.5×), measured vs ideal (3.33× vs 4×), 90% shareable limit (10×), 80% shareable on four (40 s, 2.5×, 62.5%, 5× limit), video (60 + 17.5 = 77.5 min, 2.58×).

For the March 2026 Q2 application distinguish capacity from offered load. At 120,000 arrivals/s and 4 ms per task, 480 core-seconds per second are demanded. At 70% utilisation the simple bound is 686 cores. A 150 ms mean time gives 18,000 in the system. Only if 4 ms is the entire mean service time, waiting alone averages 17,520. Mean latency alone cannot establish a p95 guarantee.

## CS2 · When does one more helper slow us down?

Start at a school lunch stall with a twelve-minute deadline. Meet the extra helper before writing a variable. Follow a photo order into the app. Brighten one pixel to explain memory and a core. Train the app on more examples to motivate splitting the job and sharing updates. Point out which of the new clocks belong to machines and which still belong to the stall.

Trace orders through the serving hatch, the cashiers, the kitchen, the time-stamped queue and the price sheet. Reuse the cashiers to explain how machines combine partial results. Use the queue to explain why a parent needs two sorted lists. Bring the sheets back when a single answer depends on several products. Show the same decisions hidden in the words of the papers.

Finish with an original design challenge. Keep the same five packers. A separate desk team of four can start from the same order list. Ask the reader to choose how to teach, how to divide sixteen bills and when the teams should start. Add the walk only after both are ready. Prove the finish time for each setting and ask whether improving the quicker team would help. Label these extra timings as an invented example.

Carry forward the first lesson’s clock. Once the app is familiar, let the learner hire a 13th worker. Animate the time saved and time added separately. Give a route through the arithmetic without derivatives, then show why the derivative agrees. Track N for workers, n for input length and P for the shareable fraction. Clarify a notation change at its first use.

- **Slides 1–7.** Split work and add the cost of talking. Test 3, 4, 11, 12 and 13 workers. Derive the change for one additional worker. Then derive and test the continuous optimum. Compare neighbouring integers, with a minimum of one. Handle zero overhead separately.
- **8–12.** Distribute numbered array cells. Show leftovers and idle slots. Change bytes per item and sustained bandwidth. Let the learner reduce a small tree one round at a time. Contrast total additions, local additions per worker and dependent rounds. Work through the slide applications.
- **13–18.** Draw tasks on a shared time axis. Use serial sum, parallel maximum, longest dependency, load balance, scheduling and creation costs. Let the learner place jobs, then compare round robin and longest-processing-time first. Explain bounds without presenting them as actual runtimes.
- **19–25.** Split, sort and merge by hand. Mark which earlier results a parent needs. Count work and span using the same cost convention. Derive the recurrence before its order. Draw the four output blocks of a product. Show exactly which pair of products gets added. Unroll eight vs seven recursive products. Include additional additions and real crossover costs.
- **26–29.** Classify unfamiliar examples by data, tasks and algorithm structure. Accept a justified combination. Bring back the opening 13th worker. Preview why moving data can limit a CPU or GPU.

For the lunch bridge, include the organiser in the packing team. Trace both four and five people as in the calculation check in `teaching.md`. Show the teaching block before the packing block. End by changing one rule. With one 2-minute briefing, four people need 2 + 6 = 8 minutes and five need 2 + 4.8 = 6.8 minutes. This time the fifth person saves 1.2 minutes. Show the unit conversion. Apply the same visible reasoning to all 14 numerical sets, each subpart and the paper questions.

### CS2 arithmetic checkpoints

Use numerical bank pp. 3–4 for Q01–Q14. (1) T(N) = 15 + 285/N + 2(N−1) ms. T(3) = 114, T(4) = 92.25, T(12) = 60.75, T(13) ≈ 60.923. (2) Four indices per worker. (3) 1 ms vs 0.25 ms. Ten on four takes three rounds, 83.33% efficient. (4) Bandwidth cap ≈ 83.33×. (5) Sixteen on four needs 3 local + 2 tree steps, speedup 3×. With 1,024 inputs and 4/64/1,024 workers, speedups ≈ 3.98/48.71/102.3. (6) 10 s vs 5 s or 6 s with coordination. (7) 100 ms balanced vs 150 ms actual. (8) 7 h vs 6 h. Use the slide’s loose 9.33 h greedy upper bound. (9) Creating tasks costs 10 ms. (10) Two halves plus merge takes 16 vs 24 steps. (11) Span approximation 2n gives 10× upper bound and at least 20/7× by Brent on four. (12) Counting only merge outputs for eight items gives work 24, span 14. (13) Eight products, two terms for each of four blocks. (14) 8¹⁰ vs 7¹⁰ multiplications, factor ≈ 3.80.

## Exam bridges

December 2026 Q1 asks about the goal before a redesign. Compare the 3.24 h serial floor to the 1.2 h budget. At 64 nodes the run is 3.470625 h, or 5.19×. The limit is 5.56×. Give two concrete changes and state what must be measured again. Q5a is 5/s then 30/s for six ideal independent workers. Q5b gives 16 rounds × 4 µs = 64 µs. The one-message time is 46.384 µs if 16 KB means 16,384 bytes, or 46 µs if decimal. Do not silently sum the two answers.

March 2026 Q5 is partly embedded as an image on page 2. Q5a compares n log n and n² at n = 10,000. State the log base for estimates. Q5b uses 2²⁰ items, 2.5 µs per round, 8 KB, startup 50 µs and 2 ns per byte. The reduction takes 50 µs. One transfer takes 66.384 µs with 8192 bytes or 66 µs decimal. Connect the transport formula to CS4. Apply the June 2025 and other applicable problems listed in the map as well.
