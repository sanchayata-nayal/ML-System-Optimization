# Session and exam map

The original presentations set the order for CS1–6. CS7–8 use additional session PDFs. CS9–16 follow an earlier handout and need current decks. Question links describe useful connections, including topics needed in more than one session.

For each source, the project stores a filename and a local alias. The author index resolves them to private file links. The numbers below count mapped items. A map by itself does not establish that the material has been taught.

| Session | Guiding question or topic | Evidence | Slides | Practice |
| --- | --- | --- | ---: | ---: |
| CS1 | How long will the job take? | original + PDF | 36 | 11 |
| CS2 | Which jobs can run together? | original + PDF | 29 | 14 |
| CS3 | Why do chips wait? | original + PDF | 45 | 26 |
| CS4 | When does moving data cost more than computing? | original + PDF | 45 | 12 |
| CS5 | Which branches can grow together? | original + PDF | 26 | 16 |
| CS6 | What can a training step share? | original + PDF | 30 | 19 |
| CS7 | Where should a depot go? | supplementary session PDF | 35 | 18 |
| CS8 | What should each machine keep? | supplementary session PDF | 36 | 20 |
| CS9 | Parameter servers and tuning | outline only | — | — |
| CS10 | Synchronisation strategies and frameworks | outline only | — | — |
| CS11 | Decentralised SGD and all-reduce | outline only | — | — |
| CS12 | Asynchronous training and large networks | outline only | — | — |
| CS13 | Distributed convolution and halo exchange | outline only | — | — |
| CS14 | Model compression and pruning | outline only | — | — |
| CS15 | Quantisation, edge inference and trade-offs | outline only | — | — |
| CS16 | Generative AI systems and revision | outline only | — | — |

## Session details

### CS1 · How long will the job take?

Use `MLSO_Session_1.pptx` and `MLSO - Session 01 - Performance Metrics and Complexity Analysis.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–5 | Why performance matters. Doubling the input, capacity, response time, limits of scaling |
| 6–9 | Time complexity. Growth, O, Ω, Θ, best/average/worst cases, searches and sorting |
| 10–13 | Input, auxiliary and stack space. Scalars, arrays, tables, recursion and memory limits |
| 14–16 | Batch size, throughput and latency. Counts, clocks and overlapping requests |
| 17–19 | Little’s law, steady flow, mean vs percentile, queue vs system, units and comparisons |
| 20–22 | Measured speedup, ideal speedup, worker count and what cannot be shared |
| 23–29 | Fixed-work Amdahl model. Fractions, stage times, video rendering and serial bottlenecks |
| 30–31 | Limiting speedup and infeasible goals |
| 32–34 | Efficiency, wasted capacity, sensitivity to serial work and overhead |
| 35–36 | Real ML examples. Link runtime, memory and user experience |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 1 | 4 |
| Q02 | 1 | 8 |
| Q03 | 1 | 11 |
| Q04 | 1 | 14 |
| Q05 | 1 | 15 |
| Q06 | 1 | 16 |
| Q07 | 2 | 20 |
| Q08 | 2 | 21, 22 |
| Q09 | 2 | 24 |
| Q10 | 2 | 25, 26, 31, 33 |
| Q11 | 2 | 27, 28, 29 |

**Related questions**

D26-Q1, D26-Q5a, M26-Q2, M26-Q5a, J25-Q1, E26-Q3.

### CS2 · Which jobs can run together?

Use `MLSO_Session_2.pptx` and `MLSO - Session 02 - Parallelization Paradigms.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–4 | A job, a worker, a dependency. Same job vs different jobs |
| 5–7 | Decomposition, serial floor, coordination, finite differences, derivative and integer optimum |
| 8–10 | Data-level parallelism. Array kernels, uneven loads, ideal time and bandwidth cap |
| 11–12 | Local sums and tree reduction. Work, depth, efficiency and data examples |
| 13–15 | Task parallelism. Sum vs maximum, critical path, imbalance and idle time |
| 16–18 | Round robin, longest job first, lower and greedy upper bounds, overhead and granularity |
| 19–22 | Algorithm-specific parallelism. Merge sort, recurrence, dependency graph, work, span and Brent bounds |
| 23–25 | Block products, accumulation, Strassen’s seven products, recursion and work trade-offs |
| 26–29 | Split and combine, examples, compare paradigms and choose a strategy |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 3 | 5, 6, 7 |
| Q02 | 3 | 8 |
| Q03 | 3 | 9 |
| Q04 | 3 | 10 |
| Q05 | 3 | 11 |
| Q06 | 3 | 14, 18 |
| Q07 | 3 | 15 |
| Q08 | 4 | 16, 17 |
| Q09 | 4 | 18 |
| Q10 | 4 | 20 |
| Q11 | 4 | 21, 22 |
| Q12 | 4 | 22 |
| Q13 | 4 | 23 |
| Q14 | 4 | 24, 25 |

**Related questions**

D26-Q5a, D26-Q5b, M26-Q3, M26-Q5b, J25-Q2, J25-Q4.

### CS3 · Why do chips wait?

Use `MLSO_Session_3.pptx` and `MLSO - Session 03 - Multicore CPU and GPU Architectures.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–8 | CPU, cores, power limits, compute and memory units |
| 9–15 | Caches, locality, shared DRAM, controller, bandwidth, interconnects, coherence and false sharing |
| 16–19 | Processes, threads, life cycle, mapping and scheduling |
| 20–24 | Five pipeline stages, cycles, registers, clock, hazards, latency and throughput |
| 25–30 | Scalar, SIMD, MIMD, vector addition and the multi-core model |
| 31–36 | GPU, SIMT, divergence, memory levels, coalescing, banks, occupancy and latency hiding |
| 37–39 | Bandwidth limits, transfers, memory optimisation and when acceleration pays off |
| 40–45 | Cluster types, communication, sharing, scheduling and hardware choice |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 5 | 6 |
| Q02 | 5 | 10 |
| Q03 | 5 | 11 |
| Q04 | 5 | 13 |
| Q05 | 5 | 14 |
| Q06 | 5 | 15 |
| Q07 | 5 | 19 |
| Q08 | 5 | 21, 22 |
| Q09 | 6 | 23 |
| Q10 | 6 | 24 |
| Q11 | 6 | 24 |
| Q12 | 6 | 26 |
| Q13 | 6 | 30 |
| Q14 | 6 | 32 |
| Q15 | 6 | 32 |
| Q16 | 6 | 34 |
| Q17 | 6 | 35 |
| Q18 | 7 | 35 |
| Q19 | 7 | 36 |
| Q20 | 7 | 37 |
| Q21 | 7 | 38 |
| Q22 | 8 | 39 |
| Q23 | 8 | 41 |
| Q24 | 8 | 42 |
| Q25 | 8 | 43 |
| Q26 | 8 | 44 |

**Related questions**

D26-Q2, D26-Q3, M26-Q1, J25-Q4, S25-Q4, S25-Q6b, SM25-Q6b.

### CS4 · When does moving data cost more than computing?

Use `MLSO_Session_4.pptx` and `MLSO - Session 04 - Clusters, AI Accelerators and Parallel kNN.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–10 | Distributed memory, startup plus bytes, strong and weak scaling, efficiency and cluster costs |
| 11–17 | TPU motivation, specialisation, systolic array, memory and processor comparison |
| 18–26 | TPU generations, units, trends, edge devices and the limits of peak specifications |
| 27–35 | Emerging CPU designs, SoCs, NPU, energy, buses, data movement and resource allocation |
| 36–39 | Distance, nearest neighbours, votes, regression and tie handling |
| 40–45 | Work, data partition, local top k, merging, communication, latency and hardware choice |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 9 | 6 |
| Q02 | 9 | 7, 9 |
| Q03 | 9 | 8 |
| Q04 | 9 | 10 |
| Q05 | 9 | 13 |
| Q06 | 9 | 15, 18 |
| Q07 | 10 | 23, 24 |
| Q08 | 10 | 29 |
| Q09 | 10 | 31 |
| Q10 | 10 | 41 |
| Q11 | 10 | 42 |
| Q12 | 10 | 43 |

**Related questions**

D26-Q3, D26-Q5b, M26-Q3, M26-Q5b, E26-Q4.

### CS5 · Which branches can grow together?

Use `MLSO_Session_5.pptx` and `MLSO - Session 05 - Parallel Trees and Random Forests.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–6 | Tree work and span, depth, split dependencies |
| 7–11 | Prefix sums, growth order, row vs column partitions, histogram subtraction, level scheduling |
| 12–14 | Subtree balance, LPT schedule and GPU histograms |
| 15–19 | Forest parallelism, bootstrap weights, feature sampling, budget and data placement |
| 20–22 | Oblivious trees, CPU/GPU inference and out-of-bag predictions |
| 23–26 | Forest vs boosting, dependencies and strategy choice |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 11 | 5 |
| Q02 | 11 | 5, 6 |
| Q03 | 11 | 7 |
| Q04 | 11 | 8 |
| Q05 | 11 | 9 |
| Q06 | 11 | 10 |
| Q07 | 11 | 11 |
| Q08 | 12 | 13 |
| Q09 | 12 | 15 |
| Q10 | 12 | 16 |
| Q11 | 12 | 17 |
| Q12 | 12 | 18 |
| Q13 | 13 | 19 |
| Q14 | 13 | 21 |
| Q15 | 13 | 22 |
| Q16 | 13 | 23, 24 |

**Related questions**

M26-Q4, J25-Q4.

### CS6 · What can a training step share?

Use `MLSO_Session_6.pptx` and `MLSO - Session 06 - Parallel SVM and Gradient Descent.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–8 | SVM, margin, dual, kernels and a matrix that may not fit |
| 9–14 | Parallel kernels, training, SMO cache, cascade, random features and RBF scale |
| 15–18 | Objective, loss, gradient, learning rate, convergence and cost |
| 19–21 | Worker gradients, iteration time, parameter server vs ring all-reduce |
| 22–28 | SGD, batch choice, critical batch, synchronous and stale updates, communication and scale |
| 29–30 | Compare independent work and bottlenecks across algorithms |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 14 | 5 |
| Q02 | 14 | 7 |
| Q03 | 14 | 8 |
| Q04 | 14 | 9 |
| Q05 | 14 | 11 |
| Q06 | 14 | 12 |
| Q07 | 14 | 13 |
| Q08 | 15 | 14 |
| Q09 | 15 | 16 |
| Q10 | 15 | 17 |
| Q11 | 15 | 18, 20 |
| Q12 | 15 | 19 |
| Q13 | 15 | 20 |
| Q14 | 16 | 21 |
| Q15 | 16 | 22, 23 |
| Q16 | 16 | 24 |
| Q17 | 16 | 25, 26 |
| Q18 | 16 | 27 |
| Q19 | 16 | 28 |

**Related questions**

D26-Q4, J25-Q3, J25-Q5a, E26-Q1, E26-Q4, E26-Q5, SM25-Q6b.

### CS7 · Where should a depot go?

Use `MLSO - Session 07 - Parallel K-Means Clustering.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–10 | Features, assignment, centroids, squared objective, improvement and four variants |
| 11–13 | Lloyd steps, complexity, communication, empty clusters and seeding |
| 14–17 | Elkan bounds, pruning tests and updates |
| 18–21 | Mini-batch updates, noise, Hartigan–Wong moves and an example |
| 22–27 | Shared storage, byte layout, standardise, assign, recompute, convergence and undo scaling |
| 28–31 | Scalability, measured latency, inertia and distributed aggregation |
| 32–35 | Restarts, choosing k, comparing variants and selecting a strategy |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 17 | 5 |
| Q02 | 17 | 7 |
| Q03 | 17 | 9 |
| Q04 | 17 | 12 |
| Q05 | 17 | 13 |
| Q06 | 17 | 14 |
| Q07 | 18 | 16, 17 |
| Q08 | 18 | 18 |
| Q09 | 18 | 19 |
| Q10 | 18 | 21 |
| Q11 | 18 | 22, 23 |
| Q12 | 19 | 24, 25, 26, 27 |
| Q13 | 19 | 27 |
| Q14 | 20 | 28 |
| Q15 | 20 | 29, 30 |
| Q16 | 20 | 31 |
| Q17 | 20 | 32 |
| Q18 | 20 | 33 |

**Related questions**

J25-Q5b, J25-Q6, E26-Q3, S25-Q6b, SM25-Q5a.

### CS8 · What should each machine keep?

Use `MLSO - Session 08 - Distributed Training Strategies.pdf`.

| Slides | Ideas and worked cases |
| --- | --- |
| 1–9 | Data parallelism, weighted gradients, communication and four-worker example |
| 10–13 | Model split, forward and backward transfers, memory, time and comparison |
| 14–16 | Pipelines, microbatches, bubbles, throughput and balancing |
| 17–20 | Activations, checkpoint intervals, recomputation and backward pass |
| 21–26 | Training state, mixed precision, FP16, underflow, loss scaling and selecting a design |
| 27–36 | Integrated practice. Throughput, Little, Amdahl, efficiency, tasks, cache, growth, tree, message cost and arrays |

**Numerical practice**

| Exercise | Practice PDF page | Session slides |
| --- | ---: | --- |
| Q01 | 21 | 7 |
| Q02 | 21 | 8 |
| Q03 | 21 | 9 |
| Q04 | 21 | 11 |
| Q05 | 21 | 12 |
| Q06 | 21 | 14, 15 |
| Q07 | 21 | 16 |
| Q08 | 21 | 17 |
| Q09 | 22 | 18, 19 |
| Q10 | 22 | 21 |
| Q11 | 22 | 23, 24 |
| Q12 | 22 | 28 |
| Q13 | 22 | 29 |
| Q14 | 22 | 30 |
| Q15 | 23 | 31 |
| Q16 | 23 | 32 |
| Q17 | 23 | 33 |
| Q18 | 23 | 34 |
| Q19 | 23 | 35 |
| Q20 | 23 | 36 |

**Related questions**

D26-Q4, J25-Q3, E26-Q1, E26-Q4, E26-Q5, S25-Q1, SM25-Q2.

## Exam connections

Start with a decision or prediction. Use the question as a test after the underlying idea is clear. Use the printed paper for the wording, assumptions and marks.

### MLSO - Dec 2026 - Midsem Regular

| ID | Page | What to practise | Sessions |
| --- | --- | --- | --- |
| D26-Q1 | 1 | Fixed job, 64 nodes, 15× goal, limit and redesign | CS1 |
| D26-Q2 | 1 | Cache, last-level cache, occupancy and locality | CS3 |
| D26-Q3 | 1 | Choose a cluster for 80% training and 20% ETL. Defend cost and memory | CS3, CS4 |
| D26-Q4 | 2 | Distributed mini-batch SGD, aggregation, update and sync choice | CS6, CS8 |
| D26-Q5a | 2 | Throughput and ideal six-way parallel service | CS1, CS2 |
| D26-Q5b | 2 | Tree levels, reduction time and a separate message cost | CS2, CS4 |

### MLSO - Mar 2026 - Midsem Regular

| ID | Page | What to practise | Sessions |
| --- | --- | --- | --- |
| M26-Q1 | 1 | SIMD vs MIMD, divergence and bandwidth | CS3 |
| M26-Q2 | 1 | Capacity sizing, utilisation and Little’s law | CS1 |
| M26-Q3 | 1, 2 | Distributed top-k, local cost, candidate bytes and merge | CS2, CS4 |
| M26-Q4 | 2 | Parallel bootstrap models, aggregation and recovery | CS5 |
| M26-Q5a | 2 | Compare growth estimates. Inspect embedded maths | CS1 |
| M26-Q5b | 2 | Reduction stages, startup time and byte cost | CS2, CS4 |

### MLSO - Jun 2025 - Midsem Regular

| ID | Page | What to practise | Sessions |
| --- | --- | --- | --- |
| J25-Q1 | 1 | Amdahl, 20% serial and finite processors | CS1 |
| J25-Q2 | 1 | Data parallel vs task parallel with ML examples | CS2 |
| J25-Q3 | 1 | Parameter server and all-reduce | CS6, CS8, CS9, CS11 |
| J25-Q4 | 1 | Boosting dependencies and pipelining | CS2, CS3, CS5 |
| J25-Q5a | 1 | Kernel cost as n and dimension grow | CS6 |
| J25-Q5b | 1 | MapReduce k-means. State scaling assumptions | CS7 |
| J25-Q6 | 2 | Reducing k-means communication | CS7 |

### MLSO - May 2026 - Endsem Regular

| ID | Page | What to practise | Sessions |
| --- | --- | --- | --- |
| E26-Q1 | 1 | Stragglers, staleness, bottlenecks and ring choice | CS6, CS8, CS9, CS11 |
| E26-Q2 | 1 | Bounded stale iterations and blocking decisions | CS10 |
| E26-Q3 | 2 | K-means work, throughput, scaling and serial fraction | CS1, CS7 |
| E26-Q4 | 2 | Ring communication, bandwidth, throughput, PS assumptions | CS4, CS6, CS8, CS11 |
| E26-Q5 | 3 | Barrier, when gradient averages work, asynchronous update | CS6, CS8, CS9 |
| E26-Q6 | 3 | Decentralised update, consensus and heterogeneous all-reduce | CS11 |

### MLSO - Sep 2025 - Endsem Regular

| ID | Page | What to practise | Sessions |
| --- | --- | --- | --- |
| S25-Q1 | 1 | Push/pull protocols, failure recovery and scaling | CS8, CS9 |
| S25-Q2 | 1 | Graph scheduling and framework choice | CS10 |
| S25-Q3 | 1 | Quantisation, pruning and distillation | CS14, CS15 |
| S25-Q4 | 2 | GPU tiling and kernel fusion | CS3, CS13 |
| S25-Q5 | 2 | Convolution operations and effective rate | CS13 |
| S25-Q6a | 2 | Untiled convolution pseudocode | CS13 |
| S25-Q6b | 2 | K-means on GPU | CS3, CS7 |

### MLSO - Sep 2025 - Endsem Makeup

| ID | Page | What to practise | Sessions |
| --- | --- | --- | --- |
| SM25-Q1 | 1 | Distributed frameworks and fault tolerance | CS10 |
| SM25-Q2 | 1 | Ring vs tree latency and bandwidth | CS8, CS11 |
| SM25-Q3 | 1 | Non-IID federated learning. Historical extension only | CS12 |
| SM25-Q4 | 1 | Edge compression and quality recovery | CS14, CS15 |
| SM25-Q5a | 2 | K-means scaling with MapReduce | CS7 |
| SM25-Q5b | 2 | Convolution arithmetic | CS13 |
| SM25-Q6a | 2 | Knowledge distillation pseudocode | CS14, CS15 |
| SM25-Q6b | 2 | GPU work in one mini-batch | CS3, CS6 |
