# Parallelization paradigms · CS2 glossary

101 terms for the interactive lesson

In the lesson, select **Glossary** to search or choose a term under the setup. Close it to return to the same question.

[A](#a) · [B](#b) · [C](#c) · [D](#d) · [E](#e) · [F](#f) · [G](#g) · [H](#h) · [I](#i) · [K](#k) · [L](#l) · [M](#m) · [N](#n) · [O](#o) · [P](#p) · [R](#r) · [S](#s) · [T](#t) · [U](#u) · [W](#w)

## A

**All-reduce**

Combine values from many workers and give the result to every worker. Two workers sending 3 and 7 can both receive the sum 10.

**Amdahl’s law**

For a fixed job, the part that remains serial limits speedup. If 20% stays serial, the ideal limit is 1 ÷ 0.20 = 5×.

**Array**

An ordered list of values. The values 10, 30 and 50 can form a three-item array.

**ASP**

Algorithm-specific parallelism. Use the structure of a recipe to decide what can run together and how results must join. Merge sort is one example.

**Asynchronous**

Workers can proceed as results arrive. Some results may be based on older versions of the model.

**Average**

Also called the arithmetic mean. Add the values, then divide by how many there are. For 10 and 30, (10 + 30) ÷ 2 = 20.

## B

**Bandwidth**

How much data can move in a given time. A link carrying 1,000 bytes each second has bandwidth 1,000 bytes/s.

**Batch**

A group of examples handled together. A GPU might process 32 photos in one batch.

**Binary tree**

A branching structure. In a pairwise sum each parent joins two child results. Four starting numbers become two, then one.

**Block**

Also called a tile. A rectangular piece of a larger matrix. A square can be split into four smaller squares.

**Boosting**

Build a predictor in stages. Each stage uses the previous model’s errors or loss information to improve the next prediction. XGBoost uses this idea.

**Bootstrap sample**

A group of training examples drawn with replacement. One row might be drawn more than once.

**Bottleneck**

The part that limits the whole job. A narrow supply hatch can keep even fast cooks waiting.

**Brent’s theorem**

For the model used here, a greedy schedule on p processors takes at most W/p + D time. W is all the work and D is the longest chain.

**Butterfly**

A small FFT step that combines two intermediate answers. A weighted value from one branch is added and subtracted to make two outputs.

**Byte**

A unit for measuring data. A byte holds 8 bits. A bit is a zero or a one.

## C

**Ceiling**

⌈x⌉. The smallest whole number at least as large as x. ⌈2.5⌉ = 3, while ⌈3⌉ = 3.

**Communication**

Moving information between workers. A message can have a start-up cost plus a cost per byte.

**Complexity**

How the work or memory needed grows with input size. Big O gives an upper growth bound. It does not directly give time in seconds.

**Coordinator**

The worker that collects the partial answers. It can sort the candidates sent by all machines to find the final winners.

**Core**

A working part of a processor that can run instructions. A chip can contain several cores.

**CPU**

Central processing unit. A chip that follows instructions, makes decisions and organises work. It might load a group of photos.

**Critical path**

The dependent chain that sets the minimum finish time. Its duration is the span.

## D

**DAG**

Directed acyclic graph. Arrows show the order of dependencies and there is no path following arrows back to the start.

**Decision tree**

A collection of branching questions. Follow the answers to a final prediction.

**Dependency**

A step needs an earlier answer before it can start. A bill must be ready before you can charge it.

**Derivative**

The slope of a smooth curve. Negative means the time is falling, positive means it is rising. A change from negative to positive marks a low point.

**DLP**

Data-level parallelism. Apply the same operation to different inputs together, such as adding brightness to many pixels.

**Domain decomposition**

Give each worker a different region of a problem. A worker handling part of a hot plate may need temperatures along the shared edge.

**Dot product**

Multiply matching entries and add the products. For quantities 2, 1 and prices 3, 5 the result is 2 × 3 + 1 × 5 = 11.

## E

**Efficiency**

E. Speedup divided by the number of workers. With 3× speedup on 4 workers, 3 ÷ 4 = 0.75, or 75%.

## F

**FFT**

Fast Fourier transform. A fast way to find frequency information in a signal. A common version splits even and odd positions and recombines their results.

**Finite difference**

The difference between two nearby results. With one extra GPU, subtract the old time from the new time. A negative change means less waiting.

## G

**GPU**

Graphics processing unit. A chip with many lanes that can apply similar instructions to lots of numbers. For example, brighten a million pixels.

**GPU-ms**

One GPU available for one millisecond. Three GPUs waiting for two milliseconds waste 3 × 2 = 6 GPU-ms, even though only 2 ms pass on the clock.

**Gradient**

A list of numbers describing how a model’s error changes when its settings move. Workers combine their gradient contributions before a shared update.

**Granularity**

How big each piece of work is. Tiny tasks are easy to spread out but can take a long time to create.

**Greedy**

Choose using the current situation. A greedy scheduler can give the next waiting job to a free worker immediately. It may miss a better plan.

## H

**Heap**

A structure that keeps one extreme value easy to reach. A min-heap makes the lowest of the current winners quick to replace.

## I

**Idle time**

Time when a worker could work but is waiting. A worker finishing at second 3 waits 2 s for a team that finishes at second 5.

**Index**

The position of an item in a list. Some examples start counting at 1. The FFT example starts at 0.

**Inference**

Using a trained model to make a prediction, such as naming the food in a new photo.

## K

**KB and KiB**

Decimal kB means 1,000 bytes. A binary KiB means 1,024 bytes. Exam questions may use KB for either. State the conversion before multiplying.

**Kernel**

A small routine that runs on data. On a GPU many lanes can run the same kernel on different values.

## L

**Latency**

How long one task takes from start to finish. A single checkout can still take 0.2 s per customer after more tills open.

**LBR**

Load-balance ratio in this course. Divide the largest worker time by the mean. 150 ÷ 100 = 1.5. A ratio of 1 means equal times.

**Load balance**

How evenly work is shared. Three similar GPUs with 100, 100 and 100 equal jobs have perfect balance.

**Local sum**

The total made by one worker from its own numbers, before talking to other workers.

**Logarithm**

log₂ asks how many factors of 2 produce a number. For powers of two it counts halvings down to 1. The three moves 8 → 4 → 2 → 1 mean log₂ 8 = 3.

**Lower bound**

A number the answer cannot be smaller than. If one indivisible job takes 4 hours, the whole set needs at least 4 hours.

**LPT**

Longest processing time first. Sort jobs from longest to shortest. Give each next job to the worker whose assigned time is smallest.

## M

**Makespan**

Time from the start of a set of jobs until the last one finishes. If all start at zero and the last finishes at hour 7, the makespan is 7 hours.

**Matrix**

A grid of numbers arranged in rows and columns. C₁₂ is the entry in row 1, column 2.

**Memory**

Where a computer keeps numbers and instructions it needs. A processor reads a pixel value from memory and can write a new value back.

**Merge**

Combine sorted lists into one sorted list. Compare the first remaining item in each list and take the smaller one.

**Merge sort**

Split the list into halves, sort each half, then merge the sorted halves in order.

**Microsecond**

µs or μs. One millionth of a second. 1 ms = 1,000 µs. One µs equals 1,000 ns.

**Millisecond**

ms. One thousandth of a second. 1 second = 1,000 ms.

**Model**

A rule with adjustable numbers. A photo model can use them to predict which food is in a picture.

## N

**Nanosecond**

ns. One billionth of a second. Divide 8,000 ns by 1,000 to get 8 µs.

**Notation**

Σ means add the terms. ≈ means approximately equal. ≤ means at most. ≥ means at least. max picks the largest number and min picks the smallest.

## O

**Operation**

One small action, such as adding 20 to 45.

**Optimum**

The best value for a goal. For the shortest time, look for the lowest point. A worker count must be a whole number.

**Overhead**

Extra work needed to organise a job. Teaching helpers or sending messages takes time even though it packs no lunches.

## P

**Parallel work**

Work that takes place at the same time. Four people packing four different boxes can work in parallel.

**Parallelism**

Doing pieces of work at the same time. To make a job faster the saving must exceed the cost of coordinating the pieces.

**Pipeline**

Several stages working on different items at once. Load batch 3 while training on batch 2.

**Pixel**

One small square in an image. A grey pixel can be stored as a single brightness number.

**Power**

An exponent says how often to multiply a number by itself. 2³ = 2 × 2 × 2 = 8.

**Process**

A running program with its own workspace. One process can contain multiple threads.

**Processor**

Hardware that carries out instructions. A model may count a whole chip or one of its cores as a worker. Check the question.

## R

**Recursion**

Solving a smaller version of the same problem until reaching an easy case. A one-card list is already sorted.

**Reduction**

Combine a list into one result using a rule. Adding several bills to get one total is a sum reduction.

**ReLU**

Rectified linear unit. Keep a positive number and replace a negative one with 0. The rule is max(0, x).

**Roofline**

A model for a performance limit. Compare how fast a chip can calculate with how fast memory can deliver the needed data. The lower limit wins.

**Round**

One wave of tasks that can run together. Four people move up to four boxes per round.

**Round-robin**

Give the next job to the next worker in a repeating order. For three workers the order is 1, 2, 3, 1, 2, 3 and so on.

**Rounding**

Writing a nearby number with fewer digits. 2 ÷ 3 ≈ 0.67. Keep more digits during the calculation, then round the answer.

## S

**Scalar**

One number. A scalar multiplication multiplies two individual numbers.

**Serial work**

Work done in sequence. Teaching one new helper at a time is serial.

**SGD**

Stochastic gradient descent. Use a small random group of examples to estimate a change to a model’s settings. A learning rate controls the size of the change.

**Shard**

One part of a larger dataset. Each of three machines might store a different part of an order log.

**SIMD**

Single instruction, multiple data. One instruction tells several lanes to do the same thing on different numbers.

**Span**

D. The time on the longest chain of dependent steps, even if every ready job has its own worker.

**Speedup**

S. Old time divided by new time for the same job. A fall from 10 s to 5 s gives 10 ÷ 5 = 2×.

**Square root**

√ asks which non-negative number multiplied by itself gives the input. √25 is 5 because 5 × 5 = 25.

**Strassen**

A matrix multiplication method that replaces eight smaller products with seven and uses more additions and subtractions.

**Symbols**

Small n counts items or a side length. N or p often counts workers. P can mean the shareable fraction. T means time, S speedup, E efficiency, W work and D span. Check each formula’s units.

**Synchronous**

Workers wait for all needed results before the next step. A slower worker can delay everyone at that meeting point, called a barrier.

## T

**Tensor**

A collection of numbers arranged along one or more directions. A row, a matrix and a stack of images are examples.

**Theta**

Θ describes an order of growth that bounds a cost above and below up to constant factors for large inputs. Θ(n²) grows like the number of cells in an n by n grid.

**Thread**

One sequence of instructions in a running program. Threads can share memory. A core can run a thread.

**Throughput**

How many tasks finish per unit of time. Finishing 30 tasks in one second gives 30 tasks/s.

**Tick**

One unit of time in a model. In the sum example a tick is the time for one addition. Its real length depends on the machine.

**TLP**

Task-level parallelism. Let different ready jobs run at once, such as testing a model and saving it.

**Top k**

Keep the k highest-scoring records. With k = 2, keep the best two.

**Training**

Changing a model’s adjustable numbers using examples so its predictions improve. One training step makes one update.

## U

**Upper bound**

A number the answer cannot be larger than under the stated assumptions. An upper time of 9 hours still allows a finish in 6.

## W

**Weak learner**

A simple predictor, often a small tree. Boosting combines several of them to make a stronger model.

**Work**

W. All the operations added together. Four simultaneous additions still count as four additions.

**Worker**

A person or part of a computer doing a piece of work. Four people packing lunches are four workers.
