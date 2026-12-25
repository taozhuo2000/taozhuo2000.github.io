---
layout: single
title: "Beyond Fixed Queries: Understanding DQR-DETR"
lang: en
alternate_url: /zh/blog/dqr-detr-explained/
permalink: /blog/dqr-detr-explained/
date: 2026-07-11 03:00:00 +0800
excerpt: "A visual walkthrough of DQR-DETR and its central question: how can video temporal localization generalize beyond the moment patterns seen during training?"
categories: [Research Notes]
tags: [video temporal localization, multimodal learning, out-of-distribution generalization, DETR]
header:
  teaser: /images/papers/dqr-detr/card-post.webp
teaser_alt: "Localization example from the DQR-DETR paper: the true span runs from 46 to 150 s; EaTR, MomentDiff and QD-DETR all miss part or all of it, while DQR-DETR predicts it exactly"
teaser_size: "880x356"
toc: true
toc_sticky: true
---

Video temporal localization asks a deceptively simple question: given an untrimmed video and a sentence, where does the described event begin and end? A model may perform well when test examples resemble its training data, yet the more revealing question is whether it can still localize the event when temporal patterns change.

Our paper **DQR-DETR** studies this out-of-distribution setting. Its main idea is to reduce reliance on a fixed bank of learned moment queries and instead build queries that adapt to the current video and sentence (Figure 1).

{% include paper-figure.html src="/images/papers/dqr-detr/intro.png" width="2200" height="988"
   number="1" alt="Three small pipelines for Moment-DETR, EaTR, and MomentDiff sit above a larger DQR-DETR pipeline that runs from a sentence and an airport video through query generation, selection, coarse query activating, and fine query reasoning to a segment on a timeline."
   caption="Earlier methods start from (a) learnable queries, (b) learnable slots updated by the video, or (c) random spans. In (d), DQR-DETR generates multi-scale queries from the current video and sentence, then selects the relevant ones and recalibrates them." %}

## Paper information

- **Title:** [Generalizing Beyond Patterns: Dynamic Moment Query Recalibrating for Out-of-Distribution Video Temporal Localization](https://ieeexplore.ieee.org/document/11481791)
- **Authors:** **Zhuo Tao**, Liang Li, Yunbin Tu, Jiong Yin, Beichen Zhang, Zheng-Jun Zha, and Qingming Huang
- **Venue:** *IEEE Transactions on Multimedia (TMM)*, 2026
- **Links:** [Paper](https://ieeexplore.ieee.org/document/11481791) · [DOI](https://doi.org/10.1109/TMM.2026.3684315)
- **Figures:** All figures here come from the paper. Click one to see the original.
{: .paper-facts}

## The problem behind the paper

In video temporal localization, the input contains two streams of information:

1. an untrimmed video with many potentially relevant and irrelevant events; and
2. a language query describing the event of interest.

The output is a temporal interval—its start and end timestamps—that best matches the query. DETR-style localization models commonly represent candidate moments with trainable queries and refine them through video–text interaction. This is effective, but a fixed set of queries can also absorb statistical regularities from training annotations.

Those regularities are useful in distribution. They become risky when the test set contains different temporal patterns (Figure 2). A model can then appear to understand the sentence while partly depending on where, how long, or at what scale target moments usually occurred during training. The paper therefore asks whether moment queries can be constructed from the current example rather than primarily inherited as fixed parameters.

{% include paper-figure.html src="/images/papers/dqr-detr/density-shift.png" width="1907" height="873"
   number="2" alt="Two density heatmaps side by side, with relative start position on the horizontal axis and relative duration on the vertical axis; the dark red area is at the lower left in the first panel and higher up on the left in the second, and the upper half of both panels is nearly empty."
   caption="An example of distribution shift: target moments cluster around a relative duration of 0.2 in the training set (a) but around 0.4 in the test set (b), while both main peaks sit near the start of the video." %}

## Core idea: make the queries adaptive

DQR-DETR replaces the same fixed query bank for every sample with a content-conditioned process: it dynamically generates multi-scale queries, selects the ones that are semantically relevant, and recalibrates them from coarse temporal evidence to a more precise target segment (Figure 3).

{% include paper-figure.html src="/images/papers/dqr-detr/architecture.png" width="2200" height="720"
   number="3" alt="Left-to-right flowchart with text and video encoders, two green loss boxes, and three feature interaction layers on the left; cascaded query generation and top-k selection in the middle; and coarse and fine query modules, a clip highlight score chart, and video frames with the target segment boxed in red on the right."
   caption="Overall architecture of DQR-DETR. From left to right are the three components discussed below: progressive semantic regularization (PMC and RSC losses), hierarchical query decoupling (generate, then filter), and coarse-to-fine query recalibration, which outputs the time span." %}

The design can be read as a three-stage reasoning process:

> cover plausible events first, identify the events related to the sentence next, and then refine their temporal boundaries.

This ordering matters. Asking a query to immediately predict an exact boundary can make it sensitive to patterns memorized from training. DQR-DETR first constructs a broader, context-aware search space and narrows it using both video and language evidence.

## Component 1: progressive semantic regularization

The first component strengthens video–language alignment at two semantic levels.

- A **primitive modality consensus loss** encourages broader agreement between the visual and textual modalities.
- A **refined semantic calibration loss** focuses on more fine-grained cross-modal associations.

This component is best understood as a training-side constraint rather than another inference box. It helps the joint representation preserve both global correspondence and local semantic detail before that representation is used to construct moment queries.

## Component 2: hierarchical query decoupling

The second component separates query construction into two steps.

First, it dynamically extracts **multi-scale, context-aware event queries** from the joint visual–language representation. These queries are intended to cover a wide range of plausible events in the video rather than starting from one narrow temporal assumption.

Second, it uses sentence semantics to select **sentence-aware queries**. The model therefore distinguishes between “an event may exist here” and “this is the event described by the current sentence.” This decoupling turns query generation into a content-conditioned process.

## Component 3: coarse-to-fine query recalibration

The selected queries are then recalibrated in two stages.

1. **Coarse query activating** uses video-highlight and sentence-semantic guidance together to activate the relevant queries and provides a coarse temporal focus.
2. **Fine query reasoning** further refines those queries against the video–text representations, toward the segment that best matches the language description.

The two guidance signals in the first stage have complementary roles. Video evidence helps avoid overlooking salient candidate regions, while sentence evidence resolves which of those regions expresses the requested event. The final queries are used to predict the start and end boundaries. Figure 4 shows the coarse query activating module.

{% include paper-figure.html src="/images/papers/dqr-detr/cqa.png" width="1352" height="1064"
   number="4" alt="Flowchart in which input queries U pass through self-attention and cross-attention to form U1 and U2, two orange weight curves on the left and right feed a central weighted summation, and a linear layer followed by adding U back gives the output queries."
   caption="Coarse query activating, the first of the two recalibration stages. The sentence token (yellow) yields semantic-aware weights and the highlight token (orange) yields highlight-aware weights; both act on the selected queries at the same time, giving the enhanced queries." %}

## What the experiments support

The paper evaluates DQR-DETR on **QVHighlights, Charades-STA, and TACoS**. It reports state-of-the-art performance, with particularly strong results in the evaluated out-of-distribution scenarios (Figure 5). Figure 6 shows two localization examples.

{% include paper-figure.html src="/images/papers/dqr-detr/ood-comparison.png" width="1818" height="720"
   number="5" alt="Grouped bar chart of R@0.5 on Charades-STA, Charades-STA-Len, and Charades-STA-Mom, reading in that order 47.31, 34.31, and 27.2 for MMN; 53.63, 34.39, and 22.16 for Moment-DETR; 51.94, 38.32, and 33.59 for MomentDiff; and 54.52, 60.03, and 44.03 for DQR-DETR."
   caption="R@0.5 when moving from in-distribution Charades-STA to splits that shift moment length (Len) or location (Mom). All three earlier methods drop on both, Moment-DETR the most; DQR-DETR (red) drops only on Mom." %}

{% include paper-figure.html src="/images/papers/dqr-detr/qualitative.png" width="2200" height="487"
   number="6" alt="Two strips of video frames with time bars: a person opening a kitchen cabinet to get detergent, where EaTR, MomentDiff, and QD-DETR predict 2.0 to 10.1, 0 to 3, and 6.7 to 12.5 s, and a woman talking to her camera, first in a hooded top and then in a black T-shirt, where they predict 112 to 150, 78 to 142, and 8 to 26 s."
   caption="Two individual examples, not averages, with ground truth in green, earlier methods in orange, and DQR-DETR in purple. In (a) it predicts 5.3 to 10.2 s against a ground truth of 5.3 to 10.8 s; in (b) both are 46 to 150 s." %}

The careful interpretation is not that dynamic queries solve every possible distribution shift. The evidence supports a more focused conclusion: within the tested benchmarks and OOD protocols, adapting and recalibrating moment queries is more robust than relying only on fixed learned query patterns.

I intentionally do not quote isolated percentage gains here. Exact comparisons depend on the dataset, split, metric, and baseline; readers interested in those details should consult the tables and evaluation protocol in the paper.

## Connection to my research trajectory

This work reflects one axis of my broader interest in trustworthy multimodal reasoning: **generalization beyond the training distribution**. A model should not only fit the annotation patterns it has already seen; it should use the current visual and linguistic evidence to decide what matters.

Viewed together with our work on COTEL, the two projects examine complementary weaknesses of temporal grounding systems. COTEL asks how to learn when temporal supervision is sparse, while DQR-DETR asks how to localize when test-time patterns differ from training. One focuses on supervision efficiency and the other on distribution robustness, but both move toward models that depend less on convenient dataset shortcuts.

This perspective also connects naturally to my current interests in multimodal foundation models, vision–language models, agents, and reinforcement learning: adaptive systems should respond to the present observation and objective rather than replaying a fixed pattern learned in a narrower environment.

## Limitations and open questions

DQR-DETR should be understood within the scope of its evidence.

- Out-of-distribution performance depends on how the distribution shift is defined. Success on the evaluated protocols does not establish robustness to every real-world shift.
- Dynamic queries reduce dependence on fixed moment priors, but they do not remove biases from video encoders, language encoders, datasets, or annotations.
- The method contains multiple interacting components. Its practical value should be assessed together with the paper’s ablations, computational requirements, and the needs of a particular application.
- Temporal localization is only one layer of video understanding. Explaining why an interval matches the query, handling ambiguous descriptions, and transferring to much longer videos remain important directions.

Figure 7 is a failure case reported in the paper.

{% include paper-figure.html src="/images/papers/dqr-detr/failure-case.png" width="1457" height="623"
   number="7" alt="A strip of kitchen video frames in which a man in a black-and-white striped top moves between the cupboards, the sink, and a cutting board, above a green bar and a purple bar whose dashed arrows mark the ground-truth span and a shorter predicted span."
   caption="A failure case in which the sentence chains four actions, from entering the kitchen to rinsing the garlic. The ground truth runs from 6.8 to 55.5 s, but the model returns only 24.2 to 46.4 s and misses both ends." %}

## Takeaway

The main lesson of DQR-DETR is architectural rather than benchmark-specific: when a prediction object may memorize the training distribution, construct it from the current input and recalibrate it with multiple sources of evidence.

For video temporal localization, this becomes a concrete pipeline: generate context-aware event queries, select them with language, activate them with video highlights and sentence semantics together, refine them toward the target moment, and predict the boundaries. That shift—from fixed query patterns to adaptive query formation—is the central idea behind the work.
