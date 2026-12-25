---
layout: single
title: "Learning Temporal Boundaries from One Point: Understanding COTEL"
lang: en
alternate_url: /zh/blog/cotel-explained/
permalink: /blog/cotel-explained/
date: 2026-07-11 02:00:00 +0800
excerpt: "A visual introduction to COTEL, which lets frame-level saliency and segment-level localization teach each other under point supervision."
categories: [Research Notes]
tags: [natural language video localization, point supervision, temporal consistency, multimodal alignment]
header:
  teaser: /images/papers/cotel/card-post.webp
teaser_alt: "Figure from the COTEL paper: for the query “Person opens up the window.”, full supervision marks 7.5s to 17.2s, while point supervision marks only 16.1s"
teaser_size: "880x442"
toc: true
toc_sticky: true
---

Temporal boundary annotation is expensive. For every sentence–video pair, an annotator must watch the video and mark both the start and end of the described event. Point-supervised natural language video localization asks whether a much weaker signal—a single annotated frame inside the target moment (Figure 1a)—can still support accurate boundary prediction.

Our paper **COTEL** approaches this problem by connecting two related views of time: frame-level saliency and segment-level moment localization. Each view is incomplete on its own, but their temporal predictions should agree. COTEL turns that agreement into a learning signal.

{% include paper-figure.html src="/images/papers/cotel/intro.png" width="2105" height="2044"
   number="1" alt="Three stacked panels: video frames for the query “Person opens up the window” with a blue dashed box from 7.5s to 17.2s and a green line at 16.1s; a P-MIL model whose training and testing stages are linked by an arrow marked “Inconsistent”; and a frame saliency curve under the target moment."
   caption="(a) Point supervision marks one frame instead of both boundaries, and (b) earlier P-MIL (proposal-based multi-instance learning) methods train on coarse proposals but must score fine-grained ones at test time. (c) COTEL starts from the observation that high-saliency frames roughly coincide with the target moment." %}

## Paper information

- **Title:** [Collaborative Temporal Consistency Learning for Point-supervised Natural Language Video Localization](https://link.springer.com/article/10.1007/s11263-026-02777-4)
- **Authors:** **Zhuo Tao**, Liang Li, Qi Chen, Yunbin Tu, Zheng-Jun Zha, Amin Beheshti, Qingming Huang, Yuankai Qi, and Ming-Hsuan Yang
- **Venue:** *International Journal of Computer Vision (IJCV)*, 2026
- **Links:** [Paper](https://link.springer.com/article/10.1007/s11263-026-02777-4) · [DOI](https://doi.org/10.1007/s11263-026-02777-4)
- **Figures:** All figures here come from the paper. Click one to see the original.
{: .paper-facts}

## From interval supervision to point supervision

Natural language video localization takes a video and a sentence as input and predicts the temporal interval described by the sentence. In the fully supervised setting, training data provides the complete interval. Point supervision provides only one timestamp known to lie inside that interval.

The annotation is cheaper, but it creates a mismatch:

- during training, the model sees one annotated point;
- during inference, it must recover two precise boundaries.

Existing point-supervised approaches can treat proposals containing the annotation point as positive and other proposals as negative. Yet a proposal that contains the point may still be much wider than the true event. The resulting coarse training signal does not directly explain where the event starts or ends, making fine-grained video–language alignment difficult.

## Core observation: two temporal views should agree

COTEL begins with a simple observation. A frame-level saliency model estimates which individual frames are relevant to the sentence. A segment-level localization model scores candidate temporal proposals. Although they operate at different granularities, the high-saliency frames and high-scoring proposals should overlap in time. Figure 2 is a measurement from the paper on Charades-STA: the horizontal axis is how well a proposal overlaps the ground truth, and the vertical axis is how much higher the frame saliency is inside the proposal than outside it.

{% include paper-figure.html src="/images/papers/cotel/correspondence.png" width="1679" height="1305"
   number="2" alt="Line chart of inside-minus-outside saliency score against IoU from 0 to 1, with 20 blue mean points running from just above −0.2 to just below 0.4, standard deviation bars, a light blue band, and a red dashed regression line."
   caption="On Charades-STA, the higher a proposal's IoU with the ground truth, the more the saliency inside it tends to exceed that outside (PCC = 0.45). The mean levels off above an IoU of about 0.6, and the standard deviation is large throughout." %}

This relationship creates supervision that is not explicitly present in the single annotated point. If frame-level evidence identifies a compact relevant region, it can help refine the segment branch. If the segment branch finds a semantically coherent proposal, it can help correct noisy frame scores.

COTEL therefore learns the two paths collaboratively rather than optimizing them as isolated predictions. Figure 3 shows the full framework from the paper; the sections below go through its parts.

{% include paper-figure.html src="/images/papers/cotel/architecture.png" width="2200" height="1271"
   number="3" alt="Block diagram of COTEL: the top row runs from video and text encoders through fusion, two stacked temporal consistency modules, and cross-consistency guidance to the Soft CE and HCAL losses, and the bottom row shows the inside of SCG, FCG, and HCAL."
   caption="(a) The frame-level (green) and segment-level (yellow) branches each produce scores, then guide each other through masks: (b) segment scores guide the frame branch, and (c) frame scores guide the segment branch. (d) HCAL is the contrastive loss on the segment branch." %}

## Frame-level temporal consistency learning

The **frame-level TCL** branch models the correspondence between individual video frames and the sentence. It produces a sequence of saliency scores along the video timeline.

This path supplies fine temporal resolution. It can indicate that relevance rises near one part of the video and drops outside it, even though the training annotation provides only a single point. Its weakness is that independent frame scores may be noisy or fail to form one semantically complete event.

## Segment-level temporal consistency learning

The **segment-level TCL** branch builds temporal proposals and scores their similarity to the sentence. A proposal represents a candidate moment rather than an isolated frame, so this path reasons about event completeness and boundaries more directly.

Its challenge is the ambiguity created by point supervision: many proposals of different lengths can contain the same annotated point. Segment-level learning therefore benefits from the finer temporal evidence produced by the frame branch.

## Cross-consistency guidance

COTEL lets the two branches guide each other through two complementary mechanisms.

### Frame-level consistency guidance

Frame saliency scores are processed by a saliency-aware mask generator. The resulting mask emphasizes video–text features in temporally relevant regions before those features are sent back to the segment-level branch.

In intuitive terms, the frame branch tells the segment branch: “look more carefully here.”

### Segment-level consistency guidance

Proposal scores are transformed by a semantic-aware mask generator. This mask enhances the features used by the frame-level branch, supplying a more structured view of which frames belong to a coherent sentence-matched event.

The segment branch therefore replies: “these frames make sense together as a moment.” The exchange is collaborative rather than a one-way teacher–student relationship.

## Hierarchical contrastive alignment

The **Hierarchical Contrastive Alignment Loss (HCAL)** improves alignment at two levels.

- **Intra-video selective alignment** identifies key positive samples within the same video, encouraging the model to understand the event and perceive its boundaries more precisely.
- **Inter-video contrastive mining** introduces negative examples from other videos, helping distinguish the paired sentence–moment relationship from semantically different content.

The hierarchy matters because temporal localization requires both local discrimination within one video and broader semantic discrimination across videos.

## What the experiments support

The journal version evaluates COTEL on three widely used benchmarks: **Charades-STA, TACoS, and ActivityNet Captions**. The paper reports favorable performance against state-of-the-art approaches under point supervision.

That wording is deliberate. The result supports the effectiveness of collaborative temporal consistency on the evaluated datasets; it should not be expanded into a claim that one point always recovers perfect boundaries or that the method is best under every metric and configuration.

Figure 4 shows four localization examples on Charades-STA.

{% include paper-figure.html src="/images/papers/cotel/qualitative.png" width="2200" height="1645"
   number="4" alt="Two-by-two grid of examples about opening cabinets, opening a door, running to a door, and closing a laptop while sitting on a bed, each with video frames, time bars for GT, ViGA, D3G, and Ours, and a blue frame score curve over time."
   caption="In all four Charades-STA examples, COTEL (Ours) comes closer to the ground truth (GT) than ViGA and D3G do, but its interval ends late each time. The frame scores plotted below also stay high past the end of GT." %}

The official journal abstract says that the source code **will be released**. This article therefore does not claim that a public implementation is currently available.

## Connection to my research trajectory

COTEL represents one axis of my research on multimodal temporal understanding: **learning useful alignment from limited supervision**. Rather than treating missing boundaries only as lost information, the method asks what additional structure can be recovered from relationships already present in the task.

Viewed alongside DQR-DETR, the two works study complementary forms of robustness. COTEL reduces dependence on dense annotations; DQR-DETR reduces dependence on temporal patterns learned from the training distribution. Together, they suggest that stronger video–language systems should rely less on expensive labels and dataset-specific shortcuts, and more on agreement between modalities, scales, and observations.

This principle also extends beyond temporal localization. In vision–language models and agents, multiple imperfect signals can often supervise one another when their predictions are expected to be consistent. Designing those consistency relationships is an important route toward more data-efficient and adaptable systems.

## Limitations and open questions

COTEL does not remove supervision altogether, and its conclusions have a clear scope.

- The annotated point must lie inside the target event. Incorrect or systematically biased points can still mislead the model.
- A single point contains no direct boundary information, so ambiguity remains when several plausible events surround the annotation.
- Performance on three established benchmarks does not by itself establish transfer to every video domain, very long videos, or highly ambiguous language.
- Collaboration between branches is useful only when their errors are not perfectly correlated. Understanding when one branch reinforces the other—and when it may reinforce a mistake—is an important question.
- The journal paper is the canonical record. An earlier preprint has a different author list and experimental scope, so metadata and claims should be taken from the published version.

## Takeaway

COTEL’s central lesson is that weak supervision does not have to be used in isolation. Frame saliency and segment localization describe the same target at different temporal resolutions. By making them exchange evidence and regularizing video–text alignment within and across videos, the model can learn more from a single annotated point than that point directly contains.

The broader research idea is simple: when labels are sparse, look for predictions that should agree and turn their consistency into supervision.
