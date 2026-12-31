# Arknights: Endfield (*明日方舟：终末地*) — Gacha Probability Math & Backing Evidence

> **Scope:** Exact per-pull probability definitions, `6★`-overrides-`5★` interaction, full banner distributions, comparison with *Wuthering Waves (鸣潮)*, and multilingual verification evidence (EN / 中文 / 日本語 / 한국어).  
> **Version verified against:** Global Americas/Europe v1.7 (Dec 2026).

**Quick Jump:**
[TL;DR](#tldr-quick-reference) ·
[1. Glossary (EN/中文)](#1-bilingual-glossary) ·
[2. Operator Per-Pull Math & 6★ Overrides 5★](#2-operator-per-pull-probability--6-overrides-5) ·
[3. Featured Operator & Bonus Mechanics](#3-featured-operator-cost--bonus-mechanics) ·
[4. Weapon Banner (*Arsenal Issue / 武库申领*)](#4-weapon-banner-arsenal-issue--武库申领) ·
[5. Comparison vs. *Wuthering Waves (鸣潮)*](#5-comparison-vs-wuthering-waves-鸣潮) ·
[6. Backing Evidence & Cross-Check](#6-backing-evidence--multilingual-cross-check)

---

## TL;DR Quick Reference

| Banner | Base Top Rate | Soft Pity (*软保底*) | Hard Pity (*硬保底*) | Featured Guarantee | Exact Mean |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Chartered Headhunting (*特许寻访*)** — Any `6★` | `0.8%` | Pull `66+` (`+5.0%`/pull) | Pull `80` (`100%`) | `50/50` *(carries `80`-pity)* | **`53.90` pulls** (`1.855%`) |
| **Chartered Headhunting (*特许寻访*)** — Featured `6★` | `0.4%` | Same `80`-pity counter | `120` Spark *(no carryover)* | 1× per banner (`240` token) | **`79.29` gross / `71.71` net** |
| **Arsenal Issue (*武库申领*)** — Any `6★` Weapon | `4.0%` | **None** | `4` Issues (`40` weapons) | `25/75` *(no carryover)* | **`2.08` Issues** (`20.8` weaps) |
| **Arsenal Issue (*武库申领*)** — Featured `6★` Weapon | `1.0%` | **None** | `8` Issues (`80` weapons) | 1× per banner (`15,840` AT) | **`5.55` Issues** (`10,984` AT) |

> [!IMPORTANT]
> **`6★` Strictly Overrides `5★`:** On operator banners, the 10-pull rule guarantees *"at least one `5★` or higher"*. Whenever `6★` pity and `5★` pity coincide (or during `6★` soft pity `66–80`), the `6★` roll resolves first, overrides `5★`, and resets both counters (`p6 → 0`, `p5 → 0`).

---

## 1. Bilingual Glossary

<details>
<summary><strong>Click to expand EN / 中文 / 日本語 / 한국어 Terminology Table</strong></summary>

| Concept | English (Americas/Europe) | Chinese (简体中文) | Japanese (日本語) | Korean (한국어) |
| :--- | :--- | :--- | :--- | :--- |
| Limited Character Banner | Chartered Headhunting | 特许寻访 | 特別スカウト | 특별 허가 헤드헌팅 |
| Rerun Character Banner | RE-Factor Headhunting | 重构寻访 | 再構築スカウト | 재구축 헤드헌팅 |
| Standard Character Banner | Basic Headhunting | 基础寻访 | 通常スカウト | 기초 헤드헌팅 |
| Beginner Banner (40 pulls) | New Horizons Headhunting | 启程寻访 | 旅立ちスカウト | 여정의 시작 헤드헌팅 |
| Weapon Banner (10x only) | Arsenal Issue | 武库申领 | 武庫申請 | 무기고 신청 |
| Paid Premium Currency | Origeometry | 衍质源石 | 展延源石 | 오리지오메트리 |
| Standard Pull Currency | Oroberyl | 嵌晶玉 | 赤晶玉 | 오로베릴 |
| Weapon Pull Currency | Arsenal Tickets (AT) | 武库配额 | 武庫配給 | 무기고 징표 |
| 30-Pull Free 10x Bonus | Urgent Recruitment | 紧急招募 | 緊急招集 | 긴급 모집 |
| 60-Pull Next-Banner 10x | Headhunting Dossier | 寻访情报书 | スカウト情報ファイル | 헤드헌팅 정보서 |
| Dupe Shop Currencies | Bond / AIC / Endpoint Quota | 保障 / 集成 / 终末配额 | 保証 / 集成 / 高級配給 | 보장 / 통합 / 최후의 징표 |

</details>

---

## 2. Operator Per-Pull Probability & `6★` Overrides `5★`

Applies to **Chartered Headhunting (*特许寻访*)**, **RE-Factor Headhunting (*重构寻访*)**, and **Basic Headhunting (*基础寻访*)**.

### 2.1 `6★` Conditional Per-Pull Hazard $h_6(k)$

Let $k \in \{1, \dots, 80\}$ be the pull index since the last `6★` (so $k=1$ right after a `6★`, and $k=66$ after 65 consecutive misses):

$$
h_6(k) = P(6\star \text{ on pull } k \mid \text{no } 6\star \text{ in pulls } 1 \dots k-1) =
\begin{cases}
0.008 & 1 \le k \le 65 \\
0.008 + 0.05\,(k - 65) & 66 \le k \le 79 \\
1.00 & k = 80
\end{cases}
$$

- **Exact mean pulls per `6★`:** $E[N_6] = \mathbf{53.8993}$ → consolidated rate **`1.8553%`**.
- **Median:** pull **`67`** (`50.15%` cumulative). **Mode (peak pull):** pull **`69`** (`8.73%`).
- **Pre-soft-pity hit rate ($k \le 65$):** **`40.67%`**.
- **Exact hard-pity rate ($k = 80$):** **`0.02993%`** (**1 in 3,341**).

<details>
<summary><strong>Click to expand Full Pull-by-Pull Table (k = 1..65 checkpoints & every pull k = 66..80)</strong></summary>

#### Flat Base-Rate Zone ($1 \le k \le 65$, constant $h_6(k) = 0.8\%$)

| Pull $k$ | Per-Pull Chance $h_6(k)$ | Exact Hit PMF $P(N=k)$ | Cumulative $P(N \le k)$ | Still Dry $P(N > k)$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 | `0.8%` | `0.8000%` | `0.80%` | `99.20%` |
| 10 | `0.8%` | `0.7442%` | `7.72%` | `92.28%` |
| 20 | `0.8%` | `0.6868%` | `14.84%` | `85.16%` |
| 30 | `0.8%` | `0.6338%` | `21.41%` | `78.59%` |
| 40 | `0.8%` | `0.5849%` | `27.48%` | `72.52%` |
| 50 | `0.8%` | `0.5397%` | `33.08%` | `66.92%` |
| 60 | `0.8%` | `0.4981%` | `38.24%` | `61.76%` |
| 65 | `0.8%` | `0.4785%` | `40.67%` | `59.33%` |

#### Soft Pity Ramp ($66 \le k \le 80$, `+5.0%` per pull, hard cap at 80)

| Pull $k$ | Per-Pull Chance $h_6(k)$ | Exact Hit PMF $P(N=k)$ | Cumulative $P(N \le k)$ | Still Dry $P(N > k)$ |
| :---: | :---: | :---: | :---: | :---: |
| 66 | `5.8%` | `3.4410%` | `44.11%` | `55.8868%` |
| 67 | `10.8%` | `6.0358%` | **`50.15%`** *(Median)* | `49.8511%` |
| 68 | `15.8%` | `7.8765%` | `58.03%` | `41.9746%` |
| 69 | `20.8%` | **`8.7307%`** *(Mode)* | `66.76%` | `33.2439%` |
| 70 | `25.8%` | `8.5769%` | `75.33%` | `24.6670%` |
| 71 | `30.8%` | `7.5974%` | `82.93%` | `17.0695%` |
| 72 | `35.8%` | `6.1109%` | `89.04%` | `10.9586%` |
| 73 | `40.8%` | `4.4711%` | `93.51%` | `6.4875%` |
| 74 | `45.8%` | `2.9713%` | `96.48%` | `3.5162%` |
| 75 | `50.8%` | `1.7862%` | `98.27%` | `1.7300%` |
| 76 | `55.8%` | `0.9653%` | `99.24%` | `0.7647%` |
| 77 | `60.8%` | `0.4649%` | `99.70%` | `0.2997%` |
| 78 | `65.8%` | `0.1972%` | `99.90%` | `0.1025%` |
| 79 | `70.8%` | `0.0726%` | `99.97%` | `0.0299%` |
| 80 | `100.0%` | `0.0299%` *(1 in 3,341)* | `100.00%` | `0.0000%` |

</details>

---

### 2.2 Exact `6★` Overrides `5★` State Transition

Track the 2D state $(p_6, p_5)$ where $p_6 \in \{0,\dots,79\}$ is pulls since last `6★` and $p_5 \in \{0,\dots,9\}$ is pulls since last `5★` or `6★`. Let $q_6 = h_6(p_6 + 1)$:

1. **Roll `6★` first:** $P(6\star) = q_6$. On hit, transition to $(0, 0)$ (both counters reset because `6★` satisfies *"5★ or higher"*).
2. **If `p5 = 9` (10th pull without `5★+`):** `6★` overrides `5★`, leaving $P(5\star) = 1 - q_6$ and $P(4\star) = 0$. At simultaneous hard pity $(p_6=79, p_5=9)$, $P(6\star) = 100\%$ and $P(5\star) = 0\%$.
3. **If `p5 < 9`:** Primary model (`trunc_reset`) keeps $P(5\star) = \min(0.08,\, 1 - q_6)$ and $P(4\star) = \max(0,\, 1 - q_6 - P(5\star))$.

<details>
<summary><strong>Click to expand 6★-Overrides-5★ Variant Sensitivity & Raw Arsenal Ticket Yield</strong></summary>

Because official rules disclose the `5★` base rate (`8%`) and 10-pull guarantee (`5★+`) but not the sub-percentage behavior inside `6★` soft pity, our engine models the primary rule (`trunc_reset`) and retains two alternative flags for future empirical testing on real pull logs:

| Override Variant | Rule Summary | Stationary `6★` | Stationary `5★` | Stationary `4★` | Raw *Arsenal Tickets (武库配额)* / Pull |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`trunc_reset` (Primary)** | `6★` overrides `5★`, resets `p5 → 0`, `p5 = min(0.08, 1 - q6)` | **`1.8553%`** (`1/53.90`) | **`13.4113%`** (`1/7.46`) | **`84.7334%`** | **`80.88` AT** |
| `prop_reset` | `6★` overrides `5★`, resets `p5 → 0`, `p5 = (1 - q6) × 8/99.2` | `1.8553%` (`1/53.90`) | `13.3409%` (`1/7.50`) | `84.8038%` | `80.75` AT |
| `trunc_defer` *(GI-style)* | `6★` overrides `5★`, does **not** reset `p5` (defers guarantee) | `1.8553%` (`1/53.90`) | `14.1271%` (`1/7.08`) | `84.0176%` | `82.16` AT |

*Byproduct rates per pull: `6★` = `2,000` AT, `5★` = `200` AT, `4★` = `20` AT.*

</details>

---

## 3. Featured Operator Cost & Bonus Mechanics

On **Chartered Headhunting (*特许寻访*)**, losing a `50/50` does **not** guarantee the next `6★` is featured. Instead, the safety net is a **one-time `120`-pull Spark** (resets per banner; does not carry over).

| Pulling Strategy (Starting at `0` Pity, Stopping at Featured `6★`) | Expected Pulls | Hit `≤ 80` | Hit `120` Spark | Total `6★` Obtained | Expected *Arsenal Tickets (武库配额)* |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Baseline (ignoring 30/60 bonuses)** | `81.38` | `55.85%` | `34.10%` | `1.659` | `6,873` AT (`3.47` Issues) |
| **With 30-Pull *Urgent Recruitment (紧急招募)*** *(gross pulls)* | **`79.29`** | **`57.59%`** | **`32.76%`** | **`1.674`** | **`7,181` AT** (`3.63` Issues) |
| **Consecutive Banners (crediting 60-Pull *Dossier / 寻访情报书*)** *(net pulls)* | **`71.71`** | `57.59%` | `32.76%` | `1.674` | `7,181` AT (`100.15` AT/net pull) |

<details>
<summary><strong>Click to expand Full Carryover Matrix, Urgent Recruitment & Off-Rate Relay Rules</strong></summary>

- **80-Pull `6★` Pity (`50/50`):** **Carries over** between *Chartered Headhunting (特许寻访)* banners. Triggering the `120` spark resets this counter to `0`.
- **120-Pull Featured Spark & 240-Pull Token Milestone:** **Do NOT carry over** between Chartered banners. The `120` spark is consumed if you pull the featured operator earlier via normal pulls; every `240` pulls grants a bonus Potential Token of the featured operator.
- **30-Pull *Urgent Recruitment (紧急招募)*:** Triggered `89.03%` of the time when chasing a featured operator. Grants a free 10-pull on the current banner with **flat base rates** (`0.8%` `6★` / `8%` `5★` + 10-pull `5★+` guarantee; yields `574.05` AT on average). It **does not touch** the `80`, `120`, `60`, or `240` counters, and even pulling the featured operator inside it does not consume the `120` spark.
- **60-Pull *Headhunting Dossier (寻访情报书)*:** Triggered `75.84%` of the time (with UR). Converts into **10 normal, pity-counting permits** usable *only* on the immediately following Chartered banner (expires when that banner ends).
- **3-Banner Off-Rate Relay (*除外规则*):** Newly released Chartered `6★` operators stay in the off-rate `50%` pool for the **next 2 Chartered banners**, then exit (not added to *Basic Headhunting / 基础寻访*).
- **RE-Factor Headhunting (*重构寻访*, Reruns):** Same `65/80/120` curve, pool reduced to `1` rerun + `5` standards, *Urgent Recruitment* triggers 3× (`30`/`60`/`90`), no Dossier, and `120`/`240` progress **carries over across same-series RE-Factor banners**.

</details>

---

## 4. Weapon Banner (*Arsenal Issue / 武库申领*)

- **Forced 10-Pull Unit ("1 Issue"):** `1,980` *Arsenal Tickets (武库配额)* per 10 weapons (no single pulls).
- **Flat Rates (No Soft Pity):** `6★` = **`4.0%`** (`25%` featured → **`1.0%`** featured, `3.0%` off-rate), `5★` = `15.0%`, `4★` = `81.0%`.
- **Pity & Milestones:**
  - Every Issue: at least one `5★+` (`6★` overrides `5★`).
  - **4-Issue (`40`-weapon) `6★` Pity:** Guaranteed `6★` weapon on the 4th consecutive dry Issue (`25%` featured / `75%` off-rate). Resets per banner.
  - **8-Issue (`80`-weapon) Featured Spark:** One-time guaranteed featured `6★` weapon (`15,840` AT). No carryover on regular banners (carries over only on same-weapon *RE-Factor Issues*).
  - **Cumulative Milestones:** Issue `10` → non-rate-up `6★` Selector Box; Issue `18` → bonus Featured `6★` Weapon; alternates every `8` Issues thereafter.

> [!NOTE]
> **Why `80` Weapon Pulls Feels Common:** Because there is **no soft pity** and featured chance per `6★` is `25%`, **`41%–43%` of players reach the 8th Issue (`15,840` AT)**—making `8` Issues a routine planning target, not a rare worst case.

<details>
<summary><strong>Click to expand Issue-by-Issue Weapon Distribution (Issues 1..8, Two 40-Pity Interpretations)</strong></summary>

Two minor implementation models exist for the 4th-Issue `6★` guarantee:
- **Model A (`40th-slot hard pity`, conservative default):** Slots `1–9` roll normally (`4%`); slot `10` forces a `6★` only if all `39` prior weapons missed `6★` → `s_pity = 26.18%`, **`E = 5.547` Issues (`10,984` AT)**, **`43.00%`** hit Issue 8.
- **Model B (`1-slot forced 6★ in 4th 10-pull`):** One slot in Issue 4 is unconditionally a `6★` (`25%` featured) + 9 normal slots → `s_pity = 31.49%`, **`E = 5.474` Issues (`10,838` AT)**, **`40.93%`** hit Issue 8.

| Issue (Weapons) | Cost (*Arsenal Tickets / 武库配额*) | Model A: Exact PMF | Model A: Cum. | Model B: Exact PMF | Model B: Cum. |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`10`) | `1,980` | `9.56%` | `9.56%` | `9.56%` | `9.56%` |
| 2 (`20`) | `3,960` | `8.65%` | `18.21%` | `8.65%` | `18.21%` |
| 3 (`30`) | `5,940` | `7.82%` | `26.03%` | `7.82%` | `26.03%` |
| 4 (`40`, `6★` pity) | `7,920` | `11.96%` | `37.99%` | `13.52%` | `39.55%` |
| 5 (`50`) | `9,900` | `7.10%` | `45.09%` | `7.32%` | `46.87%` |
| 6 (`60`) | `11,880` | `6.31%` | `51.40%` | `6.48%` | `53.35%` |
| 7 (`70`) | `13,860` | `5.60%` | `57.00%` | `5.72%` | `59.07%` |
| 8 (`80`, Spark) | `15,840` | **`43.00%`** | `100.00%` | **`40.93%`** | `100.00%` |

*Long-run `6★` weapon rate with 4-Issue pity (excl. milestones): `0.4814` `6★`/Issue (`4.814%` consolidated, 1 every `2.08` Issues).*

</details>

---

## 5. Comparison vs. *Wuthering Waves (鸣潮)*

Endfield and *Wuthering Waves (鸣潮)* share the **exact same base rate (`0.8%`)** and **soft-pity start (pull `66`)**, producing nearly identical average pulls per top-rarity (`53.90` vs `54.10`), but their curves and guarantees behave very differently:

| Metric | Arknights: Endfield (*终末地*) | Wuthering Waves (*鸣潮*, post-1.0) | Genshin / HSR (*原神 / 星铁*) |
| :--- | :---: | :---: | :---: |
| Base Rate / Soft Pity Start | `0.8%` / Pull `66` *(disclosed)* | `0.8%` / Pull `66` *(empirical)* | `0.6%` / Pull `74` *(empirical)* |
| Soft Pity Ramp | Linear **`+5.0%`/pull** | 3-stage **`+4%` / `+8%` / `+10%`** | Linear **`+6.0%`/pull** |
| Effective Hard Pity | Pull `80` (`1 in 3,341`) | Pull `79` (`1 in 14,253`) | Pull `90` (`1 in 13.8M`) |
| Exact Mean / Any Top-Rarity | **`53.90`** (`1.855%`) | **`54.10`** (`1.848%`) | **`62.30`** (`1.605%`) |
| Mean / Featured Character | **`79.29`** gross (`71.71` net) | **`81.15`** | **`~87–94`** |
| Worst-Case Featured Cap | **`120`** *(no carryover)* | **`158`** *(carries over)* | **`180`** *(carries over)* |
| Weapon Banner Guarantee | `80` pulls (`25/75`, coupled AT) | **`80` pulls (`100%` featured, shared Astrite)** | `160` pulls (Epitomized Path) |

<details>
<summary><strong>Click to expand Pull-by-Pull Soft Pity Curve: Endfield vs. Wuthering Waves (k = 65..80)</strong></summary>

Endfield ramps faster at `66–71`, then *Wuthering Waves (鸣潮)* accelerates sharply (`+8%` at `71–75`, `+10%` at `76–78`, capping at `100%` on pull `79`) and overtakes Endfield's cumulative probability at pull `74`:

| Pull $k$ | Endfield $h_6(k)$ | Endfield PMF | Endfield Cum. | WuWa $h_5(k)$ *(post-1.0)* | WuWa PMF | WuWa Cum. |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 65 | `0.8%` | `0.478%` | `40.67%` | `0.8%` | `0.478%` | `40.67%` |
| 66 | `5.8%` | `3.441%` | `44.11%` | `4.8%` | `2.848%` | `43.52%` |
| 67 | `10.8%` | `6.036%` | `50.15%` | `8.8%` | `4.970%` | `48.49%` |
| 68 | `15.8%` | `7.876%` | `58.03%` | `12.8%` | `6.593%` | `55.08%` |
| 69 | `20.8%` | `8.731%` | `66.76%` | `16.8%` | `7.546%` | `62.63%` |
| 70 | `25.8%` | `8.577%` | `75.33%` | `20.8%` | `7.773%` | `70.40%` |
| 71 | `30.8%` | `7.597%` | `82.93%` | `28.8%` | `8.524%` | `78.93%` |
| 72 | `35.8%` | `6.111%` | `89.04%` | `36.8%` | `7.755%` | `86.68%` |
| 73 | `40.8%` | `4.471%` | `93.51%` | `44.8%` | `5.967%` | `92.65%` |
| 74 | `45.8%` | `2.971%` | `96.48%` | `52.8%` | `3.882%` | **`96.53%`** |
| 75 | `50.8%` | `1.786%` | `98.27%` | `60.8%` | `2.110%` | `98.64%` |
| 76 | `55.8%` | `0.965%` | `99.24%` | `70.8%` | `0.963%` | `99.60%` |
| 77 | `60.8%` | `0.465%` | `99.70%` | `80.8%` | `0.321%` | `99.92%` |
| 78 | `65.8%` | `0.197%` | `99.90%` | `90.8%` | `0.069%` | `99.99%` |
| 79 | `70.8%` | `0.073%` | `99.97%` | `100.0%` | `0.007%` | `100.00%` |
| 80 | `100.0%` | `0.030%` | `100.00%` | — | — | `100.00%` |

</details>

---

## 6. Backing Evidence & Multilingual Cross-Check

### 6.1 Exact Model vs. Independent Community Studies

| Benchmark | Our Exact Calculation | Independent Cross-Checks (EN / 中文 / 日本語 / 한국어) | Status |
| :--- | :---: | :--- | :---: |
| Single `6★` mean / consolidated rate | `53.90` / `1.855%` | EN Reddit 10M-sim (`1.855%` / `53.89`), EndfieldTools (`~54`, `4/10` before 66) | **Exact match** |
| Hard pity `80` frequency | `1 in 3,341` | EN Steam math guide (`1 in 3,341`) | **Exact match** |
| Featured `6★` (no 30/60 bonuses) | `81.38` pulls | EN Reddit 20M-sim (`81.36`), Reddit 1B-sim (`81.7`) | **Exact match** |
| Featured `6★` (with 30-pull UR) | `79.29` (`32.76%` spark) | EN Reddit (`79`), JP Wikiru (`80`, `33%` spark), KR Arca.live (`79–80.1`) | **Exact match** |
| Featured `6★` (net w/ 60-pull Dossier) | `71.71` pulls | EN Reddit 1B-sim (`71.61–72.35`), ZH NGA (`tid=46012675`) | **Exact match** |
| Featured `6★` Weapon (*Arsenal Issue*) | `5.55` Issues (`43.0%` hit 8) | EN Reddit (`55.47` pulls), OneBST release video (`~42%` hit 80) | **Exact match** |
| *Wuthering Waves (鸣潮)* post-1.0 `5★` | `54.10` (`1.848%`, `81.15` UP) | OneBST 15M-pull WuWaTracker audit (`54.1`, `1.848%`, `81.15` UP) | **Exact match** |

<details>
<summary><strong>Click to expand Multilingual Sources & References (EN / 中文 / 日本語 / 한국어)</strong></summary>

- **English (EN):**
  - [EndfieldTools — Gacha, Pull Rates & Pity Systems (v1.7)](https://endfieldtools.dev/guides/gacha-rates-pity/) — official rate summary, carryover matrix, currency tables.
  - [Kaption — Arknights: Endfield Pity Explained](https://kaption.one/news/arknights-endfield-headhunting-pity-guide/) — weapon milestones & RE-Factor carryover rules.
  - [r/Endfield — 1B-pull Simulation & Economy (`1rparci`)](https://www.reddit.com/r/Endfield/comments/1rparci/endfield_10_gacha_system_with_math_and_simulations/) — UR/Dossier net pull averages & AT yields.
  - [r/Endfield — First Featured Weapon Acquisition Analysis (`1s7t975`)](https://www.reddit.com/r/Endfield/comments/1s7t975/an_analysis_of_first_featured_weapon_acquisition/) — exact 10-pull block Markov derivation for *Arsenal Issue*.
  - [r/Endfield — Statistical Comparison Across Gachas (`1phygiz`)](https://www.reddit.com/r/Endfield/comments/1phygiz/statistical_analysis_of_endfield_and_other_gacha/) — 20M-pull Endfield vs. WuWa vs. Genshin benchmarks.
  - [Steam Guide — Pulling with Warfarin: Mathematical Analysis](https://steamcommunity.com/sharedfiles/filedetails/?id=3820006597) — `1 in 3,341` hard-pity & budget-planning verification.
  - [r/WutheringWaves — Breakdown of WuWa Gacha System by OneBST (`1fw3fsi`)](https://www.reddit.com/r/WutheringWaves/comments/1fw3fsi/breakdown_of_wuwa_gacha_system/) — 15M-pull empirical reverse-engineering of WuWa's `66/71/76/79` piecewise curve.
- **Chinese (中文):**
  - [OneBST / GGanalysis (GitHub)](https://github.com/OneBST/GGanalysis) — reference Markov/convolution gacha math framework.
  - [NGA — 终末地期望抽数与概率分布 (`tid=46012675`)](https://bbs.nga.cn/read.php?tid=46012675) — expected pulls & 101–120 spark distribution.
  - [NGA — 10W次模拟一年内5种抽卡策略对比 (`tid=46032396`)](https://bbs.nga.cn/read.php?tid=46032396) — long-horizon strategy simulations.
  - [Bilibili — 终末地抽卡算法模拟与期望计算](https://www.bilibili.com/opus/1148888590502068279) — 120/240 simulation verification.
- **Japanese (日本語):**
  - [Wikiru — アークナイツ：エンドフィールド 人材発掘解説](https://arknights-endfield.wikiru.jp/?%E4%BA%BA%E6%9D%90%E7%99%BA%E6%8E%98) — official `+5%` table (`66–80`), Urgent Recruitment 120-spark preservation, 3-banner exclusion rule.
  - [Game8 — エンドフィールド ガチャ仕様・天井・確率](https://game8.jp/arknights-endfield/757211) — consolidated banner rules & milestones.
- **Korean (한국어):**
  - [Namuwiki — 명일방주: 엔드필드/헤드헌팅](https://namu.wiki/w/%EB%AA%85%EC%9D%BC%EB%B0%A9%EC%A3%BC:%20%EC%97%94%EB%93%9C%ED%95%84%EB%93%9C/%ED%97%A4%EB%93%9C%ED%97%8C%ED%8C%85) — full mechanics, *RE-Factor (재구축)*, *Urgent Recruitment (긴급 모집)*, byproduct quotas.
  - [Arca.live — 엔드필드 가챠 기댓값 분석 (`160778058`, `163535512`)](https://arca.live/b/akendfield/163535512) — 10M-run simulation confirming `79–80.1` featured operator mean.

</details>

<details>
<summary><strong>Click to expand Open Empirical Questions (To Verify Once Pull Logs Are Analyzed)</strong></summary>

Unlike *Wuthering Waves (鸣潮)* (which has OneBST's 15M-pull bias-filtered audit), Endfield still lacks a large-scale empirical hazard-curve audit due to lower tracker adoption after the Mar 2026 `endfieldrecords.com` incident. Three fine-grained mechanics should be tested directly against contiguous (`seqId`) player logs:

1. **Disclosed `+5%` Ramp Audit:** Verify via Kaplan-Meier hazard estimation (filtering accounts with `N ≥ 500` pulls to remove early-reroll upload bias) that observed empirical rates match `0.8% + 5%(k - 65)` at every index `k = 66..80`.
2. **`5★` Rate Inside `6★` Soft Pity:** Distinguish `trunc_reset` (`13.41%` `5★`) vs. `prop_reset` (`13.34%`) vs. `trunc_defer` (`14.13%`) on pulls `k = 66..79` and on `p5 = 9` collisions.
3. **Weapon 4-Issue Pity Slot Behavior:** Distinguish Model A (`40th-slot hard pity`, `43.00%` hit Issue 8) vs. Model B (`1-slot forced 6★ in 4th 10-pull`, `40.93%` hit Issue 8) using the exact in-block slot positions of `6★` weapons on 4th dry Issues.

</details>
