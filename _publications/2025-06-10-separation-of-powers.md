---
layout: project-page
project_theme: cobalt
title: "Separation of Powers: On Segregating Knowledge from Observation in LLM-enabled Knowledge-based Visual Question Answering"
subtitle: "A lightweight, plug-and-play Question-Aware Captioner (QACap) that isolates visual observation from LLM world knowledge and reasoning."
collection: publications
category: conferences
lang: en
selected: true
equal_contribution: true
filter_group: vqa
permalink: /publication/2025-separation-of-powers/
alternate_url: /zh/publication/2025-separation-of-powers/
redirect_from:
  - /QACap/
  - /qacap/
date: 2025-06-10
venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)"
venue_short: "CVPR"
venue_full_label: "IEEE/CVF Conference on Computer Vision and Pattern Recognition, pp. 24753–24762"
method: "QACap"
research_area: "Visual reasoning"
teaser: "/images/papers/qacap/pipeline.png"
card_image: "/images/papers/qacap/card-paper.webp"
card_image_size: "880x275"
teaser_alt: "Overview of QACap: a question-aware captioner extracts relevant visual evidence for an off-the-shelf LLM to perform knowledge-based reasoning."
authors: 'Zhen Yang*, <strong>Zhuo Tao*</strong>, Qi Chen, Liang Li, Yuankai Qi, Anton van den Hengel, and Qingming Huang'
authors_html: 'Zhen Yang<sup>1,2*</sup>, <strong>Zhuo Tao<sup>1,2*</sup></strong>, Qi Chen<sup>3</sup>, Liang Li<sup>1†</sup>, Yuankai Qi<sup>4†</sup>, Anton van den Hengel<sup>3</sup>, Qingming Huang<sup>1,2</sup>'
affiliations: '<sup>1</sup>Institute of Computing Technology, Chinese Academy of Sciences &nbsp;·&nbsp; <sup>2</sup>University of Chinese Academy of Sciences &nbsp;·&nbsp; <sup>3</sup>University of Adelaide &nbsp;·&nbsp; <sup>4</sup>Macquarie University'
author_notes: '* Equal contribution. &nbsp; † Corresponding author.'
note: "* Equal contribution"
summary: "Question-aware captions isolate visual evidence, giving an off-the-shelf LLM a clean, inspectable interface for zero-shot knowledge-based visual question answering."
paperurl: "https://openaccess.thecvf.com/content/CVPR2025/papers/Yang_Separation_of_Powers_On_Segregating_Knowledge_from_Observation_in_LLM-enabled_CVPR_2025_paper.pdf"
doiurl: "https://doi.org/10.1109/CVPR52734.2025.02305"
dblpurl: "https://dblp.org/rec/conf/cvpr/YangT00QHH25"
blogurl: "/blog/qacap-explained/"
citation: 'Zhen Yang*, <strong>Zhuo Tao*</strong>, Qi Chen, Liang Li, Yuankai Qi, Anton van den Hengel, and Qingming Huang. &quot;Separation of Powers: On Segregating Knowledge from Observation in LLM-enabled Knowledge-based Visual Question Answering.&quot; <i>CVPR</i>, 2025.'
---

<!-- Overview & Teaser -->
<section class="pp-section" id="overview">
  <div class="pp-container pp-narrow">
    <div class="pp-tldr">
      <strong>TL;DR:</strong> Instead of letting an image captioner either omit question-critical visual details or prematurely guess the final answer, <strong>QACap</strong> enforces a clean <em>separation of powers</em>—a lightweight BLIP-based captioner extracts <strong>question-aware visual evidence</strong>, while any off-the-shelf LLM applies world knowledge and reasoning with <strong>zero in-context examples</strong> and <strong>no external knowledge base</strong>.
    </div>

    <figure class="pp-figure">
      <button type="button" class="pp-figure-zoom" aria-label="Zoom Figure 1: QACap Pipeline">
        <img src="{{ '/images/papers/qacap/pipeline.png' | relative_url }}" alt="Pipeline of QACap: image and question produce a question-aware caption, which is combined with task instruction and question for an off-the-shelf LLM." loading="eager">
        <span class="pp-zoom-hint">Click to zoom</span>
      </button>
      <figcaption><strong>Figure 1 (Paper Fig. 2) — Overall Pipeline.</strong> QACap converts the image and question into a focused visual context caption. Prompted with only the task instruction, context, and question, an off-the-shelf LLM integrates visual evidence with its internal world knowledge to produce an interpretable answer.</figcaption>
    </figure>

    <div class="pp-stats">
      <div class="pp-stat">
        <span class="pp-stat__val">68.2%</span>
        <span class="pp-stat__label">OKVQA Val Accuracy</span>
        <span class="pp-stat__sub">Caption-only · 0-shot · Claude 3.5</span>
      </div>
      <div class="pp-stat">
        <span class="pp-stat__val">71.5%</span>
        <span class="pp-stat__label">A-OKVQA Val Avg</span>
        <span class="pp-stat__sub">66.3% DA · 76.7% MC (Table 2)</span>
      </div>
      <div class="pp-stat">
        <span class="pp-stat__val">29,569</span>
        <span class="pp-stat__label">QACap Triplets</span>
        <span class="pp-stat__sub">Refined OKVQA + A-OKVQA + FVQA</span>
      </div>
      <div class="pp-stat">
        <span class="pp-stat__val">0-Shot</span>
        <span class="pp-stat__label">Plug-and-Play LLMs</span>
        <span class="pp-stat__sub">No external KB · No ICL shots</span>
      </div>
    </div>

    <div class="pp-section__head">
      <p class="pp-eyebrow">Abstract &amp; Motivation</p>
      <h2>Why Separate Observation from Knowledge?</h2>
    </div>
    <div class="pp-split">
      <div class="pp-prose">
        <p>Knowledge-based Visual Question Answering (KBVQA) couples two fundamentally distinct abilities: <strong>visual observation</strong> (identifying question-relevant details in pixels) and <strong>knowledge reasoning</strong> (retrieving world facts not depicted in the image). End-to-end multimodal training is compute-intensive and often erodes LLM reasoning, whereas generic captions omit the fine visual cues a specific question requires.</p>
        <p>Prior question-guided captioners (e.g., PromptCap) frequently leak or infer the final answer directly inside the caption—turning the downstream LLM into a rubber stamp. <strong>QACap</strong> restores an explicit boundary: the visual module reports only observable evidence relevant to the question, letting any modern LLM perform clean, diagnosable reasoning.</p>
      </div>
      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="Zoom Figure 2: Grad-CAM comparison">
          <img src="{{ '/images/papers/qacap/gradcam-comparison.png' | relative_url }}" alt="Grad-CAM comparison between BLIP and QACap on two OKVQA examples: in the first, the toy in a boy's backpack appears in cool colors for BLIP and warm ones for QACap; in the second, only the QACap caption names the carrots." loading="lazy">
          <span class="pp-zoom-hint">Click to zoom</span>
        </button>
        <figcaption><strong>Figure 2 (Paper Fig. 1) — Visual Focus via Grad-CAM.</strong> Standard BLIP produces generic scene summaries (<em>"eating food"</em>), whereas QACap names the question-relevant objects (<em>"stuffed animal"</em>, <em>"carrots"</em>). In the first example's heat maps, the toy appears in cool colors for BLIP and warm ones for QACap.</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- Method & Dataset -->
<section class="pp-section pp-section--soft" id="method">
  <div class="pp-container">
    <div class="pp-section__head pp-section__head--center">
      <p class="pp-eyebrow">Methodology</p>
      <h2>QACap Architecture &amp; Leak-Free Dataset Curation</h2>
      <p class="pp-section__lead">Three synergistic mechanisms keep visual feature extraction, caption decoding, and training data faithful to observable question-relevant evidence.</p>
    </div>

    <div class="pp-pillar-grid">
      <article class="pp-pillar pp-pillar--c1">
        <div class="pp-pillar__head">
          <span class="pp-pillar__badge">01</span>
          <h3>Question-Aware Feature Distilling (QAFD)</h3>
        </div>
        <p>Combines token-wise max cross-attention relevance and sentence-wise cosine similarity to reweight ViT image patches, amplifying question-relevant visual regions while suppressing background clutter via a residual weighted sum.</p>
      </article>
      <article class="pp-pillar pp-pillar--c2">
        <div class="pp-pillar__head">
          <span class="pp-pillar__badge">02</span>
          <h3>Regional Consistency (QARCL) &amp; PET</h3>
        </div>
        <p>Pairs Prompt-Enhanced Tuning (PET) with a training-time Jensen–Shannon divergence loss between QAFD and decoder cross-attention maps—aligning where the model looks when reading the question and when writing the caption.</p>
      </article>
      <article class="pp-pillar pp-pillar--c3">
        <div class="pp-pillar__head">
          <span class="pp-pillar__badge">03</span>
          <h3>Refined 29.5K QACap Dataset</h3>
        </div>
        <p>Synthesizes candidate captions over OKVQA, A-OKVQA, and FVQA with GPT-4, filters &amp; regenerates captions with answer leakage or unnatural phrasing, and selects the best training caption jointly by LLM helpfulness and CLIP truthfulness.</p>
      </article>
    </div>

    <figure class="pp-figure">
      <button type="button" class="pp-figure-zoom" aria-label="Zoom Figure 3: QACap Model Architecture">
        <img src="{{ '/images/papers/qacap/architecture.png' | relative_url }}" alt="Detailed architecture of QACap showing Image Text Encoding, Question-aware Feature Distilling, Caption Generation with PET, and Question-aware Regional Consistency Learning." loading="lazy">
        <span class="pp-zoom-hint">Click to zoom</span>
      </button>
      <figcaption><strong>Figure 3 (Paper Fig. 5) — QACap Architecture.</strong> Given image tokens and question tokens, QAFD distills question-relevant patch representations; the PET-guided decoder generates the visual context caption while QARCL aligns cross-attention maps via JS divergence during training (zero extra cost at inference).</figcaption>
    </figure>

    <div class="pp-split pp-split--even" style="margin-top: 32px;">
      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="Zoom Figure 4: Caption refinement">
          <img src="{{ '/images/papers/qacap/refinement.png' | relative_url }}" alt="Two caption refinement examples contrasting original leaked GPT-4 captions with regenerated captions that no longer state the answer." loading="lazy">
          <span class="pp-zoom-hint">Click to zoom</span>
        </button>
        <figcaption><strong>Figure 4 (Paper Fig. 3) — Eliminating Answer Leakage.</strong> Original synthesized captions (OC) inject non-visual knowledge like <em>"at least 18 years of age"</em>; regenerated captions (MC) leave the answer out and describe the scene (<em>"holding a martini with olives"</em>).</figcaption>
      </figure>

      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="Zoom Figure 5: Helpfulness and Truthness Selection">
          <img src="{{ '/images/papers/qacap/selection.png' | relative_url }}" alt="Training sample selection pipeline combining LLM answer score for helpfulness and CLIP similarity score for truthness." loading="lazy">
          <span class="pp-zoom-hint">Click to zoom</span>
        </button>
        <figcaption><strong>Figure 5 (Paper Fig. 4) — Helpfulness &amp; Truthfulness Selection.</strong> Among three GPT-4 candidates per sample, we evaluate QA utility via LLM Answer Score and image grounding via CLIP Score, selecting the highest-CLIP candidate among top-scoring options.</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- Quantitative Results -->
<section class="pp-section" id="results">
  <div class="pp-container">
    <div class="pp-section__head">
      <p class="pp-eyebrow">Experimental Results</p>
      <h2>State-of-the-Art Performance on KBVQA Benchmarks</h2>
      <p class="pp-section__lead">Switch tabs below to inspect full comparisons on OKVQA, A-OKVQA, module ablations, and dataset quality evaluations directly from the CVPR 2025 paper.</p>
    </div>

    <div data-pp-tabgroup>
      <div class="pp-tabs" role="tablist" aria-label="QACap Benchmark Tables">
        <button type="button" class="pp-tab-btn is-active" role="tab" aria-selected="true" data-tab="okvqa">OKVQA Val (Table 1)</button>
        <button type="button" class="pp-tab-btn" role="tab" aria-selected="false" data-tab="aokvqa">A-OKVQA Val (Table 2)</button>
        <button type="button" class="pp-tab-btn" role="tab" aria-selected="false" data-tab="ablation">Module Ablation (Table 3)</button>
        <button type="button" class="pp-tab-btn" role="tab" aria-selected="false" data-tab="dataset">Dataset Impact (Table 4)</button>
      </div>

      <!-- Tab 1: OKVQA -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="okvqa">
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>Image Representation</th>
                <th>Language Model</th>
                <th class="center">ICL Shots</th>
                <th class="num">Accuracy (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="pp-grp"><td colspan="5">End-to-End Multimodal Large Language Models (MLLMs)</td></tr>
              <tr><td>BLIP-2</td><td>Feature</td><td>FlanT5</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>45.9</span><span class="pp-bar"><i style="width:67%"></i></span></span></td></tr>
              <tr><td>Flamingo</td><td>Feature</td><td>Chinchilla</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>57.8</span><span class="pp-bar"><i style="width:85%"></i></span></span></td></tr>
              <tr><td>CogVLM</td><td>Feature</td><td>Vicuna-7B</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>58.9</span><span class="pp-bar"><i style="width:86%"></i></span></span></td></tr>
              <tr><td>CogAgent</td><td>Feature</td><td>Vicuna-7B</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>61.2</span><span class="pp-bar"><i style="width:90%"></i></span></span></td></tr>
              <tr><td>InstructBLIP</td><td>Feature</td><td>Vicuna-7B</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>62.1</span><span class="pp-bar"><i style="width:91%"></i></span></span></td></tr>
              <tr><td>KCKR</td><td>Feature</td><td>T5-XL</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>65.1</span><span class="pp-bar"><i style="width:95%"></i></span></span></td></tr>
              <tr><td>PaLI-X-VPD</td><td>Feature</td><td>PaLI-X</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>66.8</span><span class="pp-bar"><i style="width:98%"></i></span></span></td></tr>
              <tr class="pp-grp"><td colspan="5">Two-Stage Caption-to-LLM Approaches</td></tr>
              <tr><td>Img2LLM</td><td>Caption + Tags</td><td>OPT</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>45.6</span><span class="pp-bar"><i style="width:67%"></i></span></span></td></tr>
              <tr><td>PICa-Full</td><td>Caption + Tags</td><td>GPT-3</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>48.0</span><span class="pp-bar"><i style="width:70%"></i></span></span></td></tr>
              <tr><td>KAT</td><td>Caption + Tags + Feature</td><td>GPT-3 + Wikidata</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>54.4</span><span class="pp-bar"><i style="width:80%"></i></span></span></td></tr>
              <tr><td>REVIVE</td><td>Caption + Feature</td><td>GPT-3 + Wikidata</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>58.0</span><span class="pp-bar"><i style="width:85%"></i></span></span></td></tr>
              <tr><td>PromptCap</td><td>Caption</td><td>GPT-3</td><td class="center">32</td><td class="num"><span class="pp-bar-cell"><span>60.4</span><span class="pp-bar"><i style="width:89%"></i></span></span></td></tr>
              <tr><td>TOA</td><td>Caption + Visual Evidence</td><td>ChatGPT</td><td class="center">24</td><td class="num"><span class="pp-bar-cell"><span>60.6</span><span class="pp-bar"><i style="width:89%"></i></span></span></td></tr>
              <tr><td>Prophet</td><td>Caption + Answer Heuristics</td><td>GPT-3</td><td class="center">20</td><td class="num"><span class="pp-bar-cell"><span>61.1</span><span class="pp-bar"><i style="width:90%"></i></span></span></td></tr>
              <tr class="pp-ours">
                <td>QACap (Ours)</td>
                <td>Caption only</td>
                <td>Claude 3.5</td>
                <td class="center">0</td>
                <td class="num"><span class="pp-bar-cell"><span>68.2 <span class="pp-gain">+7.1 vs Prophet</span></span><span class="pp-bar"><i style="width:100%"></i></span></span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">Table 1 from CVPR 2025. Using only textual captions, zero in-context demonstrations, and no external knowledge base, QACap + Claude 3.5 surpasses both caption-based pipelines and large end-to-end MLLMs.</p>
      </div>

      <!-- Tab 2: A-OKVQA -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="aokvqa" hidden>
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>Method</th>
                <th class="num">Direct Answer (%)</th>
                <th class="num">Multiple Choice (%)</th>
                <th class="num">Average (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>ClipCap</td><td class="num">44.0</td><td class="num">18.1</td><td class="num">31.0</td></tr>
              <tr><td>Pythia</td><td class="num">49.0</td><td class="num">25.2</td><td class="num">37.1</td></tr>
              <tr><td>ViLBERT</td><td class="num">49.1</td><td class="num">30.6</td><td class="num">40.0</td></tr>
              <tr><td>LXMERT</td><td class="num">51.4</td><td class="num">30.7</td><td class="num">41.0</td></tr>
              <tr><td>KRISP</td><td class="num">51.9</td><td class="num">33.7</td><td class="num">42.8</td></tr>
              <tr><td>GPV-2</td><td class="num">60.3</td><td class="num">48.6</td><td class="num">54.5</td></tr>
              <tr><td>PromptCap + GPT-3</td><td class="num">56.3</td><td class="num">73.2</td><td class="num">64.8</td></tr>
              <tr class="pp-ours">
                <td>QACap + Claude 3.5 (Ours)</td>
                <td class="num">66.3 <span class="pp-gain">+10.0</span></td>
                <td class="num">76.7 <span class="pp-gain">+3.5</span></td>
                <td class="num">71.5 <span class="pp-gain">+6.7</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">Table 2 from CVPR 2025 on the A-OKVQA validation set. QACap achieves especially large gains in the open-ended Direct Answer setting where visual cues cannot be guessed from answer choices. With GPT-4 and InternLM2.5-20B (Fig. 6), QACap reaches 73.4% DA and 74.8% MC respectively.</p>
      </div>

      <!-- Tab 3: Module Ablations -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="ablation" hidden>
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>Setting</th>
                <th class="center">Baseline</th>
                <th class="center">QAFD</th>
                <th class="center">QARCL</th>
                <th class="center">PET</th>
                <th class="num">OKVQA (%)</th>
                <th class="num">A-OKVQA DA (%)</th>
                <th class="num">A-OKVQA MC (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>(a) Baseline (BLIP fine-tuned)</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="center pp-dash">—</td><td class="center pp-dash">—</td><td class="num">61.5</td><td class="num">52.4</td><td class="num">67.7</td></tr>
              <tr><td>(b) + QAFD</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="center pp-dash">—</td><td class="num">62.9</td><td class="num">53.8</td><td class="num">65.6</td></tr>
              <tr><td>(c) + QAFD + QARCL (w/o PET)</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="num">60.9</td><td class="num">52.9</td><td class="num">44.1</td></tr>
              <tr><td>(d) + QAFD + PET</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="center pp-check">✓</td><td class="num">66.1</td><td class="num">60.8</td><td class="num">54.7</td></tr>
              <tr class="pp-ours">
                <td>(e) Full QACap (QAFD + PET + QARCL)</td>
                <td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td>
                <td class="num">68.2 <span class="pp-gain">+6.7</span></td>
                <td class="num">66.2 <span class="pp-gain">+13.8</span></td>
                <td class="num">69.2 <span class="pp-gain">+1.5</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">Table 3 from CVPR 2025. Comparing (b)→(c) vs (d)→(e) reveals an insightful synergy: QARCL requires PET first so the decoder understands the question before enforcing cross-attention consistency (+2.1% on OKVQA, +5.4% on A-OKVQA DA).</p>
      </div>

      <!-- Tab 4: Dataset Ablation -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="dataset" hidden>
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>Training Dataset (with Claude 3.5)</th>
                <th class="num">OKVQA (%)</th>
                <th class="num">A-OKVQA DA (%)</th>
                <th class="num">A-OKVQA MC (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>PromptCap dataset</td><td class="num">65.3</td><td class="num">61.2</td><td class="num">69.0</td></tr>
              <tr class="pp-ours"><td>PromptCap + QACap dataset</td><td class="num">68.2 <span class="pp-gain">+2.9</span></td><td class="num">66.2 <span class="pp-gain">+5.0</span></td><td class="num">69.2 <span class="pp-gain">+0.2</span></td></tr>
              <tr class="pp-grp"><td colspan="4">Equal-Size Fair Comparison (29k samples)</td></tr>
              <tr><td>PromptCap (29k random subset)</td><td class="num">64.0</td><td class="num">56.7</td><td class="num">68.2</td></tr>
              <tr class="pp-ours"><td>QACap dataset alone (29.5k)</td><td class="num">67.5 <span class="pp-gain">+3.5</span></td><td class="num">61.5 <span class="pp-gain">+4.8</span></td><td class="num">69.7 <span class="pp-gain">+1.5</span></td></tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">Table 4 from CVPR 2025. Even at identical data scale (29k triplets), QACap's leak-free refinement and helpfulness-truthfulness selection consistently outperform PromptCap's training data across all three metrics.</p>
      </div>
    </div>
  </div>
</section>

<!-- Deep-Dive Analysis -->
<section class="pp-section pp-section--soft" id="qualitative">
  <div class="pp-container">
    <div class="pp-section__head">
      <p class="pp-eyebrow">Empirical Analysis</p>
      <h2>LLM Compatibility, Caption Conditioning &amp; Prompt Style</h2>
      <p class="pp-section__lead">Because QACap exposes an explicit natural-language visual interface, downstream reasoning models and answer formats can be swapped independently.</p>
    </div>

    <div class="pp-split pp-split--even">
      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="Zoom Figure 6: QACap across 6 LLMs">
          <img src="{{ '/images/papers/qacap/llm-comparison.png' | relative_url }}" alt="Accuracy comparison of QACap paired with Qwen2.5-72B, InternLM2.5-20B, GPT-4o, DeepSeek-V2.5, GPT-4, and Claude 3.5." loading="lazy">
          <span class="pp-zoom-hint">Click to zoom</span>
        </button>
        <figcaption><strong>Figure 6 (Paper Fig. 6) — Plug-and-Play Across 6 LLMs.</strong> Using identical QACap captions, Claude 3.5 leads OKVQA (68.2%), GPT-4 excels on A-OKVQA Direct Answer (73.4%), and compact open-source InternLM2.5-20B tops A-OKVQA Multiple Choice (74.8%).</figcaption>
      </figure>

      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="Zoom Figure 7: Caption Type and Prompt Style">
          <img src="{{ '/images/papers/qacap/caption-prompt-ablation.png' | relative_url }}" alt="Bar charts comparing General vs Question-aware captions and One-word vs Open-manner prompting on OKVQA and A-OKVQA." loading="lazy">
          <span class="pp-zoom-hint">Click to zoom</span>
        </button>
        <figcaption><strong>Figure 7 (Paper Fig. 7) — Caption Conditioning &amp; Answer Format.</strong> Question-aware captions dramatically outperform general BLIP captions in Direct Answer VQA, and open-manner reasoning prompts outperform terse one-word constraints on both benchmarks.</figcaption>
      </figure>
    </div>

    <div class="pp-callout-grid">
      <div class="pp-callout">
        <h4>Diagnosable Error Attribution</h4>
        <p>Unlike opaque end-to-end MLLM hidden states, QACap's textual evidence boundary lets practitioners directly inspect whether an error comes from missed visual perception or faulty LLM world knowledge.</p>
      </div>
      <div class="pp-callout pp-callout--green">
        <h4>Future-Proof Visual Interface</h4>
        <p>When stronger LLMs emerge—open-source or closed-source—QACap upgrades downstream KBVQA reasoning immediately without costly multimodal pre-training or fine-tuning.</p>
      </div>
    </div>
  </div>
</section>

<!-- Citation -->
<section class="pp-section" id="bibtex">
  <div class="pp-container pp-narrow">
    <div class="pp-cite-head">
      <div>
        <p class="pp-eyebrow">Citation</p>
        <h2>BibTeX</h2>
      </div>
      <button type="button" class="pp-copy-btn" data-copy-target="bibtex-qacap" data-label-default="Copy BibTeX" data-label-copied="Copied ✓">
        <i class="fas fa-copy" aria-hidden="true"></i>
        <span>Copy BibTeX</span>
      </button>
    </div>
    <pre class="pp-bibtex"><code id="bibtex-qacap">@inproceedings{yang2025separation,
  title     = {Separation of Powers: On Segregating Knowledge from Observation in LLM-enabled Knowledge-based Visual Question Answering},
  author    = {Yang, Zhen and Tao, Zhuo and Chen, Qi and Li, Liang and Qi, Yuankai and van den Hengel, Anton and Huang, Qingming},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages     = {24753--24762},
  year      = {2025},
  doi       = {10.1109/CVPR52734.2025.02305}
}</code></pre>
  </div>
</section>
