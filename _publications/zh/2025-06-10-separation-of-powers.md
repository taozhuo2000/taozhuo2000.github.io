---
layout: project-page
project_theme: cobalt
title: "Separation of Powers: On Segregating Knowledge from Observation in LLM-enabled Knowledge-based Visual Question Answering"
subtitle: "轻量、即插即用的问题感知图像描述器（QACap）：将视觉观察与大语言模型的世界知识推理清晰解耦。"
collection: publications
category: conferences
lang: zh
selected: true
equal_contribution: true
filter_group: vqa
permalink: /zh/publication/2025-separation-of-powers/
alternate_url: /publication/2025-separation-of-powers/
date: 2025-06-10
venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)"
venue_short: "CVPR"
venue_full_label: "IEEE/CVF 计算机视觉与模式识别会议 (CVPR 2025)，pp. 24753–24762"
method: "QACap"
research_area: "视觉推理"
teaser: "/images/papers/qacap/pipeline.png"
card_image: "/images/papers/qacap/card-paper.webp"
card_image_size: "880x275"
teaser_alt: "QACap 流程示意：提取与问题相关的视觉证据，再交由现成大语言模型完成知识推理。"
authors: 'Zhen Yang*, <strong>Zhuo Tao*</strong>, Qi Chen, Liang Li, Yuankai Qi, Anton van den Hengel, and Qingming Huang'
authors_html: 'Zhen Yang<sup>1,2*</sup>, <strong>Zhuo Tao<sup>1,2*</sup></strong>, Qi Chen<sup>3</sup>, Liang Li<sup>1†</sup>, Yuankai Qi<sup>4†</sup>, Anton van den Hengel<sup>3</sup>, Qingming Huang<sup>1,2</sup>'
affiliations: '<sup>1</sup>中国科学院计算技术研究所 &nbsp;·&nbsp; <sup>2</sup>中国科学院大学 &nbsp;·&nbsp; <sup>3</sup>阿德莱德大学 &nbsp;·&nbsp; <sup>4</sup>麦考瑞大学'
author_notes: '* 共同第一作者。 &nbsp; † 通讯作者。'
note: "* 共同一作"
summary: "面向知识型视觉问答：先针对问题，用一段文字描述图中看得见的相关内容，再由现成的大语言模型结合自身知识零样本作答；这段描述可以直接查看。"
paperurl: "https://openaccess.thecvf.com/content/CVPR2025/papers/Yang_Separation_of_Powers_On_Segregating_Knowledge_from_Observation_in_LLM-enabled_CVPR_2025_paper.pdf"
doiurl: "https://doi.org/10.1109/CVPR52734.2025.02305"
dblpurl: "https://dblp.org/rec/conf/cvpr/YangT00QHH25"
blogurl: "/zh/blog/qacap-explained/"
citation: 'Zhen Yang*, <strong>Zhuo Tao*</strong>, Qi Chen, Liang Li, Yuankai Qi, Anton van den Hengel, and Qingming Huang. &quot;Separation of Powers: On Segregating Knowledge from Observation in LLM-enabled Knowledge-based Visual Question Answering.&quot; <i>CVPR</i>, 2025.'
---

<!-- 概述与核心示意 -->
<section class="pp-section" id="overview">
  <div class="pp-container pp-narrow">
    <div class="pp-tldr">
      <strong>核心摘要（TL;DR）：</strong>为了避免图像描述器遗漏问题所需的关键视觉细节，或越权在描述中提前泄露答案，<strong>QACap</strong> 倡导清晰的“<em>观察与知识分权（Separation of Powers）</em>”机制——轻量级 BLIP 描述器专注于提取<strong>问题感知的视觉证据</strong>，下游任意现成大语言模型（LLM）在<strong>零样本（0-shot）且不依赖外部知识库</strong>的条件下完成世界知识检索与推理。
    </div>

    <figure class="pp-figure">
      <button type="button" class="pp-figure-zoom" aria-label="放大查看图 1：QACap 整体推理流程">
        <img src="{{ '/images/papers/qacap/pipeline.png' | relative_url }}" alt="QACap 推理流程：输入图像与问题生成问题感知描述，与任务指令拼接后送入现成 LLM 生成答案。" loading="eager">
        <span class="pp-zoom-hint">点击放大原图</span>
      </button>
      <figcaption><strong>图 1（原论文 Fig. 2）— 整体框架流程。</strong>QACap 根据输入图像与问题生成问题相关的视觉上下文描述；随后将任务指令、视觉上下文与原始问题输入现成 LLM，由其结合自身世界知识给出可解释的答案。</figcaption>
    </figure>

    <div class="pp-stats">
      <div class="pp-stat">
        <span class="pp-stat__val">68.2%</span>
        <span class="pp-stat__label">OKVQA 验证集准确率</span>
        <span class="pp-stat__sub">仅用文本描述 · 0-shot · Claude 3.5</span>
      </div>
      <div class="pp-stat">
        <span class="pp-stat__val">71.5%</span>
        <span class="pp-stat__label">A-OKVQA 平均准确率</span>
        <span class="pp-stat__sub">DA 66.3% · MC 76.7%（表 2）</span>
      </div>
      <div class="pp-stat">
        <span class="pp-stat__val">29,569</span>
        <span class="pp-stat__label">高质量 QACap 数据集</span>
        <span class="pp-stat__sub">覆盖 OKVQA / A-OKVQA / FVQA</span>
      </div>
      <div class="pp-stat">
        <span class="pp-stat__val">0-Shot</span>
        <span class="pp-stat__label">即插即用大语言模型</span>
        <span class="pp-stat__sub">无外部知识库 · 无需上下文示例</span>
      </div>
    </div>

    <div class="pp-section__head">
      <p class="pp-eyebrow">研究背景与动机</p>
      <h2>为何要将“视觉观察”与“知识推理”分离？</h2>
    </div>
    <div class="pp-split">
      <div class="pp-prose">
        <p>知识型视觉问答（KBVQA）天然包含两类截然不同的能力：<strong>视觉观察</strong>（定位并准确描述图像中与问题相关的细节）与<strong>知识推理</strong>（调用图像像素之外的常识与世界知识）。端到端多模态大模型训练成本高昂，且容易削弱语言模型的推理能力；而通用图像描述则常常遗漏回答特定问题所需的细粒度视觉线索。</p>
        <p>另一方面，已有问题引导描述方法（如 PromptCap）在训练中容易直接把推断出的答案写进描述里，导致下游 LLM 退化为“复读确认器”。<strong>QACap</strong> 重新确立了模块边界：视觉模块只汇报与问题相关的可观察证据，语言模型专注于世界知识与多步推理。</p>
      </div>
      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="放大查看图 2：BLIP 与 QACap 的 Grad-CAM 注意力对比">
          <img src="{{ '/images/papers/qacap/gradcam-comparison.png' | relative_url }}" alt="BLIP 与 QACap 在两个 OKVQA 示例上的 Grad-CAM 对比图：第一例中，男孩背包里的玩具熊在 BLIP 中是冷色，在 QACap 中是暖色；第二例中，只有 QACap 的描述写出了胡萝卜。" loading="lazy">
          <span class="pp-zoom-hint">点击放大原图</span>
        </button>
        <figcaption><strong>图 2（原论文 Fig. 1）— Grad-CAM 视觉聚焦对比。</strong>通用 BLIP 仅输出笼统描述（如“吃食物”），而 QACap 在问题引导下写出了与问题直接相关的目标（如 <em>stuffed animal</em>、<em>carrots</em>）。第一例的热力图里，玩具熊在 BLIP 中是冷色，在 QACap 中是暖色。</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- 方法与数据集 -->
<section class="pp-section pp-section--soft" id="method">
  <div class="pp-container">
    <div class="pp-section__head pp-section__head--center">
      <p class="pp-eyebrow">方法架构</p>
      <h2>QACap 模型设计与无泄露高质量数据集构建</h2>
      <p class="pp-section__lead">通过特征蒸馏、区域注意力一致性学习与防答案泄露的数据筛选管线，让视觉描述既紧扣问题又忠实于图像事实。</p>
    </div>

    <div class="pp-pillar-grid">
      <article class="pp-pillar pp-pillar--c1">
        <div class="pp-pillar__head">
          <span class="pp-pillar__badge">01</span>
          <h3>问题感知特征蒸馏（QAFD）</h3>
        </div>
        <p>融合词元级最大交叉注意力相关性与句级余弦语义相似度，对 ViT 图像块特征进行动态重加权，强化问题相关区域并抑制无关背景噪声。</p>
      </article>
      <article class="pp-pillar pp-pillar--c2">
        <div class="pp-pillar__head">
          <span class="pp-pillar__badge">02</span>
          <h3>区域一致性学习（QARCL）与 PET</h3>
        </div>
        <p>结合提示增强微调（PET）与训练期 JS 散度一致性损失，对齐问题理解阶段（QAFD）与描述生成阶段（Decoder）的交叉注意力分布，推理阶段零额外开销。</p>
      </article>
      <article class="pp-pillar pp-pillar--c3">
        <div class="pp-pillar__head">
          <span class="pp-pillar__badge">03</span>
          <h3>29.5K QACap 高质量数据集</h3>
        </div>
        <p>基于 OKVQA、A-OKVQA 与 FVQA 借助 GPT-4 合成候选描述，通过规则过滤与重生成消除答案泄露及冗余表达，再按“有用性（LLM 答题分）+ 真实性（CLIP 分）”择优筛选。</p>
      </article>
    </div>

    <figure class="pp-figure">
      <button type="button" class="pp-figure-zoom" aria-label="放大查看图 3：QACap 模型结构图">
        <img src="{{ '/images/papers/qacap/architecture.png' | relative_url }}" alt="QACap 详细架构图，包含图像文本编码、问题感知特征蒸馏 QAFD、提示增强描述生成 PET 以及区域一致性学习 QARCL。" loading="lazy">
        <span class="pp-zoom-hint">点击放大原图</span>
      </button>
      <figcaption><strong>图 3（原论文 Fig. 5）— QACap 模型结构。</strong>(a) 图像与问题编码；(b) QAFD 根据词元级与句级相关性重加权图像特征；(c) 结合 PET 生成问题感知描述，同时在训练期通过 QARCL（JS 散度）保持问题理解与文本生成关注区域的一致性。</figcaption>
    </figure>

    <div class="pp-split pp-split--even" style="margin-top: 32px;">
      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="放大查看图 4：描述精炼与防答案泄露示例">
          <img src="{{ '/images/papers/qacap/refinement.png' | relative_url }}" alt="两个数据精炼前后对比示例：原始合成描述泄露了答案，重生成后的描述不再写出答案。" loading="lazy">
          <span class="pp-zoom-hint">点击放大原图</span>
        </button>
        <figcaption><strong>图 4（原论文 Fig. 3）— 消除答案泄露的数据精炼。</strong>原始合成描述（OC）常直接注入图像中不可见的外部常识（如“加拿大法定饮酒年龄 18 岁”），重生成后的描述（MC）不再写出答案，而是描述画面场景（“手持马提尼酒庆祝”）。</figcaption>
      </figure>

      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="放大查看图 5：有用性与真实性联合筛选流程">
          <img src="{{ '/images/papers/qacap/selection.png' | relative_url }}" alt="候选描述筛选流程：先用 LLM 评估答题有用性，再用 CLIP 分数评估图像真实性。" loading="lazy">
          <span class="pp-zoom-hint">点击放大原图</span>
        </button>
        <figcaption><strong>图 5（原论文 Fig. 4）— 有用性与真实性联合筛选。</strong>对每条样本的 3 条候选描述，先用 LLM 答题匹配度衡量有用性（Helpfulness），在最高答题分候选中按 CLIP 图文相似度衡量真实性（Truthness），选出最优训练样本。</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- 实验结果 -->
<section class="pp-section" id="results">
  <div class="pp-container">
    <div class="pp-section__head">
      <p class="pp-eyebrow">定量实验</p>
      <h2>主流知识型视觉问答基准全面领先</h2>
      <p class="pp-section__lead">点击下方标签切换查看 OKVQA、A-OKVQA 主实验结果，以及模块消融与数据集质量对比（数据均取自 CVPR 2025 原论文）。</p>
    </div>

    <div data-pp-tabgroup>
      <div class="pp-tabs" role="tablist" aria-label="QACap 实验结果表格">
        <button type="button" class="pp-tab-btn is-active" role="tab" aria-selected="true" data-tab="okvqa">OKVQA 验证集（表 1）</button>
        <button type="button" class="pp-tab-btn" role="tab" aria-selected="false" data-tab="aokvqa">A-OKVQA 验证集（表 2）</button>
        <button type="button" class="pp-tab-btn" role="tab" aria-selected="false" data-tab="ablation">模块消融实验（表 3）</button>
        <button type="button" class="pp-tab-btn" role="tab" aria-selected="false" data-tab="dataset">训练数据对比（表 4）</button>
      </div>

      <!-- Tab 1: OKVQA -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="okvqa">
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>方法</th>
                <th>视觉表征形式</th>
                <th>大语言模型</th>
                <th class="center">ICL 示例数</th>
                <th class="num">准确率 (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="pp-grp"><td colspan="5">端到端多模态大语言模型（MLLMs）</td></tr>
              <tr><td>BLIP-2</td><td>Feature</td><td>FlanT5</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>45.9</span><span class="pp-bar"><i style="width:67%"></i></span></span></td></tr>
              <tr><td>Flamingo</td><td>Feature</td><td>Chinchilla</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>57.8</span><span class="pp-bar"><i style="width:85%"></i></span></span></td></tr>
              <tr><td>CogVLM</td><td>Feature</td><td>Vicuna-7B</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>58.9</span><span class="pp-bar"><i style="width:86%"></i></span></span></td></tr>
              <tr><td>CogAgent</td><td>Feature</td><td>Vicuna-7B</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>61.2</span><span class="pp-bar"><i style="width:90%"></i></span></span></td></tr>
              <tr><td>InstructBLIP</td><td>Feature</td><td>Vicuna-7B</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>62.1</span><span class="pp-bar"><i style="width:91%"></i></span></span></td></tr>
              <tr><td>KCKR</td><td>Feature</td><td>T5-XL</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>65.1</span><span class="pp-bar"><i style="width:95%"></i></span></span></td></tr>
              <tr><td>PaLI-X-VPD</td><td>Feature</td><td>PaLI-X</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>66.8</span><span class="pp-bar"><i style="width:98%"></i></span></span></td></tr>
              <tr class="pp-grp"><td colspan="5">两阶段图像描述 + LLM 方法</td></tr>
              <tr><td>Img2LLM</td><td>Caption + Tags</td><td>OPT</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>45.6</span><span class="pp-bar"><i style="width:67%"></i></span></span></td></tr>
              <tr><td>PICa-Full</td><td>Caption + Tags</td><td>GPT-3</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>48.0</span><span class="pp-bar"><i style="width:70%"></i></span></span></td></tr>
              <tr><td>KAT</td><td>Caption + Tags + Feature</td><td>GPT-3 + Wikidata</td><td class="center">0</td><td class="num"><span class="pp-bar-cell"><span>54.4</span><span class="pp-bar"><i style="width:80%"></i></span></span></td></tr>
              <tr><td>REVIVE</td><td>Caption + Feature</td><td>GPT-3 + Wikidata</td><td class="center">16</td><td class="num"><span class="pp-bar-cell"><span>58.0</span><span class="pp-bar"><i style="width:85%"></i></span></span></td></tr>
              <tr><td>PromptCap</td><td>Caption</td><td>GPT-3</td><td class="center">32</td><td class="num"><span class="pp-bar-cell"><span>60.4</span><span class="pp-bar"><i style="width:89%"></i></span></span></td></tr>
              <tr><td>TOA</td><td>Caption + Visual Evidence</td><td>ChatGPT</td><td class="center">24</td><td class="num"><span class="pp-bar-cell"><span>60.6</span><span class="pp-bar"><i style="width:89%"></i></span></span></td></tr>
              <tr><td>Prophet</td><td>Caption + Answer Heuristics</td><td>GPT-3</td><td class="center">20</td><td class="num"><span class="pp-bar-cell"><span>61.1</span><span class="pp-bar"><i style="width:90%"></i></span></span></td></tr>
              <tr class="pp-ours">
                <td>QACap（本文方法）</td>
                <td>仅 Caption</td>
                <td>Claude 3.5</td>
                <td class="center">0</td>
                <td class="num"><span class="pp-bar-cell"><span>68.2 <span class="pp-gain">+7.1 vs Prophet</span></span><span class="pp-bar"><i style="width:100%"></i></span></span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">CVPR 2025 原论文 Table 1。仅依赖纯文本描述、零上下文示例且无外部知识库，QACap + Claude 3.5 取得 68.2% SOTA 准确率，超越所有两阶段与端到端多模态基线。</p>
      </div>

      <!-- Tab 2: A-OKVQA -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="aokvqa" hidden>
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>方法</th>
                <th class="num">直接问答 DA (%)</th>
                <th class="num">多项选择 MC (%)</th>
                <th class="num">平均 Avg (%)</th>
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
                <td>QACap + Claude 3.5（本文方法）</td>
                <td class="num">66.3 <span class="pp-gain">+10.0</span></td>
                <td class="num">76.7 <span class="pp-gain">+3.5</span></td>
                <td class="num">71.5 <span class="pp-gain">+6.7</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">CVPR 2025 原论文 Table 2。在无候选选项提示的开放式直接问答（DA）上，QACap 相比 PromptCap 提升 10.0 个百分点；在跨 LLM 评测（图 6）中，搭配 GPT-4 在 DA 上达到 73.4%，搭配 InternLM2.5-20B 在 MC 上达到 74.8%。</p>
      </div>

      <!-- Tab 3: Module Ablations -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="ablation" hidden>
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>实验配置</th>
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
              <tr><td>(a) 基线模型（微调 BLIP）</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="center pp-dash">—</td><td class="center pp-dash">—</td><td class="num">61.5</td><td class="num">52.4</td><td class="num">67.7</td></tr>
              <tr><td>(b) + QAFD</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="center pp-dash">—</td><td class="num">62.9</td><td class="num">53.8</td><td class="num">65.6</td></tr>
              <tr><td>(c) + QAFD + QARCL（无 PET）</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="num">60.9</td><td class="num">52.9</td><td class="num">44.1</td></tr>
              <tr><td>(d) + QAFD + PET</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-dash">—</td><td class="center pp-check">✓</td><td class="num">66.1</td><td class="num">60.8</td><td class="num">54.7</td></tr>
              <tr class="pp-ours">
                <td>(e) 完整 QACap（QAFD + PET + QARCL）</td>
                <td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td><td class="center pp-check">✓</td>
                <td class="num">68.2 <span class="pp-gain">+6.7</span></td>
                <td class="num">66.2 <span class="pp-gain">+13.8</span></td>
                <td class="num">69.2 <span class="pp-gain">+1.5</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">CVPR 2025 原论文 Table 3。对比 (b)→(c) 与 (d)→(e) 可见：需先由 PET 使解码器理解问题意图，QARCL 区域一致性约束才能发挥显著正向增益（OKVQA +2.1%、A-OKVQA DA +5.4%）。</p>
      </div>

      <!-- Tab 4: Dataset Ablation -->
      <div class="pp-tab-panel" role="tabpanel" data-panel="dataset" hidden>
        <div class="pp-table-wrap">
          <table class="pp-table">
            <thead>
              <tr>
                <th>训练数据集（搭配 Claude 3.5）</th>
                <th class="num">OKVQA (%)</th>
                <th class="num">A-OKVQA DA (%)</th>
                <th class="num">A-OKVQA MC (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>仅 PromptCap 数据集</td><td class="num">65.3</td><td class="num">61.2</td><td class="num">69.0</td></tr>
              <tr class="pp-ours"><td>PromptCap + QACap 数据集</td><td class="num">68.2 <span class="pp-gain">+2.9</span></td><td class="num">66.2 <span class="pp-gain">+5.0</span></td><td class="num">69.2 <span class="pp-gain">+0.2</span></td></tr>
              <tr class="pp-grp"><td colspan="4">等规模（29k 样本）公平对比</td></tr>
              <tr><td>PromptCap（随机采样 29k）</td><td class="num">64.0</td><td class="num">56.7</td><td class="num">68.2</td></tr>
              <tr class="pp-ours"><td>仅 QACap 数据集（29.5k）</td><td class="num">67.5 <span class="pp-gain">+3.5</span></td><td class="num">61.5 <span class="pp-gain">+4.8</span></td><td class="num">69.7 <span class="pp-gain">+1.5</span></td></tr>
            </tbody>
          </table>
        </div>
        <p class="pp-table-note">CVPR 2025 原论文 Table 4。在相同样本量（29k）下，经防泄露精炼与双指标筛选构建的 QACap 数据集在三项指标上均一致优于 PromptCap 数据集。</p>
      </div>
    </div>
  </div>
</section>

<!-- 深入分析 -->
<section class="pp-section pp-section--soft" id="qualitative">
  <div class="pp-container">
    <div class="pp-section__head">
      <p class="pp-eyebrow">可视化与消融分析</p>
      <h2>跨大语言模型通用性、描述类型与提示方式</h2>
      <p class="pp-section__lead">由于 QACap 采用清晰的自然语言视觉接口，下游可无缝替换不同开源/闭源 LLM，且易于诊断视觉与推理误差。</p>
    </div>

    <div class="pp-split pp-split--even">
      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="放大查看图 6：不同 LLM 表现对比">
          <img src="{{ '/images/papers/qacap/llm-comparison.png' | relative_url }}" alt="QACap 搭配 Qwen2.5-72B、InternLM2.5-20B、GPT-4o、DeepSeek-V2.5、GPT-4 和 Claude 3.5 的准确率折线图。" loading="lazy">
          <span class="pp-zoom-hint">点击放大原图</span>
        </button>
        <figcaption><strong>图 6（原论文 Fig. 6）— 6 款开源与闭源 LLM 即插即用评测。</strong>使用相同的 QACap 描述时，Claude 3.5 在 OKVQA 领先（68.2%），GPT-4 在 A-OKVQA 直接问答领先（73.4%），而 20B 参数开源模型 InternLM2.5 在多项选择任务上取得最高分（74.8%）。</figcaption>
      </figure>

      <figure class="pp-figure">
        <button type="button" class="pp-figure-zoom" aria-label="放大查看图 7：描述类型与回答格式消融">
          <img src="{{ '/images/papers/qacap/caption-prompt-ablation.png' | relative_url }}" alt="通用描述与问题感知描述对比柱状图，以及单词回答与开放式回答格式对比柱状图。" loading="lazy">
          <span class="pp-zoom-hint">点击放大原图</span>
        </button>
        <figcaption><strong>图 7（原论文 Fig. 7）— 描述条件化与提示形式消融。</strong>问题感知描述在直接问答设定下显著超越通用 BLIP 描述；同时，允许自然推理的开放式回答在两个数据集上的准确率都高于传统单词式回答。</figcaption>
      </figure>
    </div>

    <div class="pp-callout-grid">
      <div class="pp-callout">
        <h4>可诊断的误差归因</h4>
        <p>相比黑盒端到端多模态隐状态，QACap 显式的文本证据接口让研究者能够直观判断错误源自视觉漏看还是语言模型知识不足。</p>
      </div>
      <div class="pp-callout pp-callout--green">
        <h4>面向演进的模块化接口</h4>
        <p>当更强的开源或闭源大语言模型发布时，无需重新执行昂贵的多模态端到端训练，直接接入 QACap 即可同步享受推理能力升级。</p>
      </div>
    </div>
  </div>
</section>

<!-- 引用 -->
<section class="pp-section" id="bibtex">
  <div class="pp-container pp-narrow">
    <div class="pp-cite-head">
      <div>
        <p class="pp-eyebrow">论文引用</p>
        <h2>BibTeX</h2>
      </div>
      <button type="button" class="pp-copy-btn" data-copy-target="bibtex-qacap-zh" data-label-default="复制 BibTeX" data-label-copied="已复制 ✓">
        <i class="fas fa-copy" aria-hidden="true"></i>
        <span>复制 BibTeX</span>
      </button>
    </div>
    <pre class="pp-bibtex"><code id="bibtex-qacap-zh">@inproceedings{yang2025separation,
  title     = {Separation of Powers: On Segregating Knowledge from Observation in LLM-enabled Knowledge-based Visual Question Answering},
  author    = {Yang, Zhen and Tao, Zhuo and Chen, Qi and Li, Liang and Qi, Yuankai and van den Hengel, Anton and Huang, Qingming},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages     = {24753--24762},
  year      = {2025},
  doi       = {10.1109/CVPR52734.2025.02305}
}</code></pre>
  </div>
</section>
