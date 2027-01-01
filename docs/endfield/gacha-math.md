# Arknights: Endfield (*明日方舟：终末地*) — Gacha Probability Math & Backing Evidence

> **Scope:** Standalone mathematical specification and multilingual backing evidence (EN / 中文 / 日本語 / 한국어) for **Arknights: Endfield (*明日方舟：终末地*)** (Americas/Europe Global v1.7, Dec 2026).

**Quick Jump:**
[TL;DR](#tldr-quick-reference) ·
[1. What "Overall Rate (综合概率)" Means](#1-what-overall-rate-综合概率-means) ·
[2. Operator Banners & `6★` Overrides `5★`](#2-operator-banners-chartered-headhunting--特许寻访) ·
[3. Featured Operator & 120 Spark](#3-featured-operator-cost--bonus-mechanics) ·
[4. Weapon Banner (*Arsenal Issue / 武库申领*)](#4-weapon-banner-arsenal-issue--武库申领) ·
[5. Side Outputs & Pull Rebates (*配额兑换所*)](#5-side-outputs--pull-rebates-quota-exchange--配额兑换所) ·
[6. Backing Evidence & Open Audits](#6-backing-evidence--multilingual-cross-check)

---

## TL;DR Quick Reference

| Banner | Base Top Rate | Soft Pity (*软保底*) | Hard Pity (*硬保底*) | Featured Guarantee | Exact Mean / Overall Rate (*综合概率*) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Chartered Headhunting (*特许寻访*)** — Any `6★` | `0.8%` | Pull `66+` (`+5.0%`/pull) | Pull `80` (`100%`) | `50/50` *(carries `80`-pity)* | **`53.90` pulls** (`1.855%`) |
| **Chartered Headhunting (*特许寻访*)** — Featured `6★` | `0.4%` | Same `80`-pity counter | `120` Spark *(no carryover)* | 1× per banner (`240` token) | **`79.29` gross / `71.71` net**\* (`65.71` w/ *保障配额*) |
| **Arsenal Issue (*武库申领*)** — Any `6★` Weapon | `4.0%` | **None** | `4` Issues (`40` weapons) | `25/75` *(no carryover)* | **`2.08` Issues** (`4.814%`) |
| **Arsenal Issue (*武库申领*)** — Featured `6★` Weapon | `1.0%` | **None** | `8` Issues (`80` weapons) | 1× per banner (`15,840` AT) | **`5.55` Issues** (`10,984` AT) |

*\*`79.29` gross and `71.71` net (with 60-pull Dossier) are **pre-rebate**; factoring in uncapped **Bond Quota (保障配额)** cashback lowers steady-state net cost to **`65.71` pulls** (see [Section 5](#5-side-outputs--pull-rebates-quota-exchange--配额兑换所)).*

<details>
<summary><strong>Bilingual Glossary (EN / 中文 / 日本語 / 한국어)</strong></summary>

| Concept | English (Americas/Europe) | Chinese (简体中文) | Japanese (日本語) | Korean (한국어) |
| :--- | :--- | :--- | :--- | :--- |
| Limited Character Banner | Chartered Headhunting | 特许寻访 | 特別スカウト | 특별 허가 헤드헌팅 |
| Rerun Character Banner | RE-Factor Headhunting | 重构寻访 | 再構築スカウト | 재구축 헤드헌팅 |
| Standard Character Banner | Basic Headhunting | 基础寻访 | 通常スカウト | 기초 헤드헌팅 |
| Beginner Banner (40 pulls) | New Horizons Headhunting | 启程寻访 | 旅立ちスカウト | 여정의 시작 헤드헌팅 |
| Weapon Banner (10x only) | Arsenal Issue | 武库申领 | 武庫申請 | 무기고 신청 |
| Paid Premium Currency | Origeometry (`1` = `75` Oroberyl / `25` AT) | 衍质源石 | 展延源石 | 오리지오메트리 |
| Standard Pull Currency | Oroberyl (`500`/pull) | 嵌晶玉 (`500`/抽) | 赤晶玉 (`500`/回) | 오로베릴 (`500`/회) |
| Weapon Pull Currency | Arsenal Tickets / AT (`1,980`/10× Issue) | 武库配额 (`1,980`/十连) | 武庫配給 | 무기고 징표 |
| 30-Pull Free 10x Bonus | Urgent Recruitment | 加急招募 | 緊急招集 | 긴급 모집 |
| 60-Pull Next-Banner 10x | Headhunting Dossier | 寻访情报书 | スカウト情報ファイル | 헤드헌팅 정보서 |
| Dupe Shop (Acquisition Center) | Quota Exchange | 配额兑换所 | 配給交換所 | 징표 교환소 |
| Uncapped Pull Rebate Currency | Bond Quota | 保障配额 | 保証配給 | 보장 징표 |
| Capped Banner-Permit Currency | AIC Quota | 集成配额 | 集成配給 | 통합 징표 |
| Excess `6★` Weapon Currency | Endpoint Quota | 终点配额 | 高級配給 | 최후의 징표 |

</details>

---

## 1. What "Overall Rate (*综合概率*)" Means

**Short answer: Yes — it is literally the inverse of the expected pulls per hit as total pulls go to infinity ($T \to \infty$).**

Because pulling resets your pity counter to `0` every time you get a `6★`, each cycle is an independent renewal taking $N$ pulls with mathematical expectation $E[N]$. By the **Elementary Renewal Theorem**:

$$
\text{Overall Rate (综合概率)} = \lim_{T \to \infty} \frac{\text{Total } 6\star \text{ obtained in } T \text{ pulls}}{T} = \frac{1}{E[N]}
$$

For Endfield's operator banners: $E[N_6] = 53.8993 \implies \frac{1}{53.8993} = \mathbf{1.8553\%}$.

> [!NOTE]
> **Two practical caveats:**
> 1. **Conservative rounding:** Publishers typically round down slightly (e.g., to `1.8%`) for regulatory safety.
> 2. **Infinite stream vs. finite session:** $1 / E[N]$ assumes leftover pity is never abandoned. If you do `60` pulls on a banner and stop playing, your realized rate is closer to the `0.8%` base rate, not `1.855%`. On *Chartered Headhunting (特许寻访)*, the `120`-pull spark also nudges the *effective* featured rate above `1.855% / 2`.

---

## 2. Operator Banners (*Chartered Headhunting / 特许寻访*)

Applies to **Chartered Headhunting (*特许寻访*)**, **RE-Factor Headhunting (*重构寻访*)**, and **Basic Headhunting (*基础寻访*)**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/operator-pity-curve-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/operator-pity-curve-light.svg">
  <img alt="Arknights: Endfield 6-Star Operator Per-Pull Probability Curve" src="./assets/operator-pity-curve-dark.svg">
</picture>

### 2.1 How to Read the Graph (Per-Pull Formula)

Let $k \in \{1, \dots, 80\}$ be the pull index since the last `6★`:

$$
h_6(k) = P(6\star \text{ on pull } k \mid \text{no } 6\star \text{ in pulls } 1 \dots k-1) =
\begin{cases}
0.008 & 1 \le k \le 65 \\
0.008 + 0.05\,(k - 65) & 66 \le k \le 79 \\
1.00 & k = 80
\end{cases}
$$

- **Panel A (Per-pull conditional chance):** Flat at `0.8%` through pull `65`, climbs linearly by `+5.0%`/pull from pull `66` (`5.8%`) to pull `79` (`70.8%`), then jumps to `100%` at pull `80`.
- **Panel B (Where hits actually land):** **`40.7%`** of `6★` hits occur early (`≤ 65`). The remaining `59.3%` pile up sharply at pulls **`66–72`** (**Median: `67`**, **Mode: `69`** at `8.73%`), so reaching pull `80` happens only **`0.03%`** of the time (**1 in 3,341**).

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

### 2.2 Exact `6★` Overrides `5★` Transition Rule

Every `10` pulls guarantees *"at least one `5★` or higher"*. Track the 2D state $(p_6, p_5)$ where $p_6 \in \{0,\dots,79\}$ and $p_5 \in \{0,\dots,9\}$, with $q_6 = h_6(p_6 + 1)$:

1. **Resolve `6★` first:** $P(6\star) = q_6$. On hit, **both counters reset** → $(0, 0)$.
2. **If `p5 = 9` (10th pull without `5★+`):** `6★` overrides `5★`, so $P(5\star) = 1 - q_6$ and $P(4\star) = 0$. At simultaneous hard pity $(79, 9)$, $P(6\star) = 100\%$ and $P(5\star) = 0\%$.
3. **If `p5 < 9`:** Primary model (`trunc_reset`) uses $P(5\star) = \min(0.08,\, 1 - q_6)$ and $P(4\star) = \max(0,\, 1 - q_6 - P(5\star))$.

<details>
<summary><strong>Click to expand 6★-Overrides-5★ Variant Sensitivity & Raw Arsenal Ticket Yield</strong></summary>

| Override Variant | Rule Summary | Overall `6★` | Overall `5★` | Overall `4★` | Raw *Arsenal Tickets (武库配额)* / Pull |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`trunc_reset` (Primary)** | `6★` overrides `5★`, resets `p5 → 0`, `p5 = min(0.08, 1 - q6)` | **`1.8553%`** (`1/53.90`) | **`13.4113%`** (`1/7.46`) | **`84.7334%`** | **`80.88` AT** |
| `prop_reset` | `6★` overrides `5★`, resets `p5 → 0`, `p5 = (1 - q6) × 8/99.2` | `1.8553%` (`1/53.90`) | `13.3409%` (`1/7.50`) | `84.8038%` | `80.75` AT |
| `trunc_defer` | `6★` overrides `5★`, does **not** reset `p5` (defers guarantee) | `1.8553%` (`1/53.90`) | `14.1271%` (`1/7.08`) | `84.0176%` | `82.16` AT |

*Byproduct yields per operator pull: `6★` = `2,000` AT, `5★` = `200` AT, `4★` = `20` AT.*

</details>

---

## 3. Featured Operator Cost & Bonus Mechanics

On **Chartered Headhunting (*特许寻访*)**, every `6★` before the `120` spark is an independent `50/50` (losing does **not** guarantee the next `6★`). Instead, pull `120` is a one-time featured guarantee (no carryover).

| Pulling Strategy (Start at `0` Pity, Stop at Featured `6★`) | Expected Pulls | Hit `≤ 80` | Hit `120` Spark | Total `6★` Obtained | Expected *Arsenal Tickets (武库配额)* |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Baseline (ignoring 30/60 bonuses & rebates)** | `81.38` | `55.85%` | `34.10%` | `1.659` | `6,873` AT (`3.47` Issues) |
| **With 30-Pull *Urgent Recruitment (加急招募)*** *(gross, pre-rebate)* | **`79.29`** | **`57.59%`** | **`32.76%`** | **`1.674`** | **`7,170` AT** (`3.62` Issues) |
| **Consecutive Banners (+ 60-Pull *Dossier / 寻访情报书*)** *(net, pre-rebate)* | **`71.71`** | `57.59%` | `32.76%` | `1.674` | `7,170` AT (`100.0` AT/net pull) |
| **Consecutive Banners (+ *Dossier* + *Bond Quota / 保障配额* rebate)** *(mature acct)* | **`65.71`** | `57.59%` | `32.76%` | `1.674` | `7,170` AT (`109.1` AT/net pull) |

<details>
<summary><strong>Click to expand Carryover Matrix, Urgent Recruitment & 3-Banner Relay Rules</strong></summary>

- **80-Pull `6★` Pity (`50/50`):** **Carries over** between *Chartered Headhunting (特许寻访)* banners. Triggering the `120` spark resets this counter to `0`.
- **120-Pull Spark & 240-Pull Token:** **Do NOT carry over** between Chartered banners. The `120` spark disappears if you pull the featured operator earlier via regular pulls; every `240` pulls grants a bonus Potential Token.
- **30-Pull *Urgent Recruitment (加急招募)*:** Triggered `89.03%` of the time. Grants a free 10-pull on the current banner with **flat base rates** (`0.8%` `6★`, `8%` `5★` + 10-pull `5★+` pity; avg `574.05` AT). Does **not** touch `80`/`120`/`60`/`240` counters, and even pulling the featured operator inside it does not consume the `120` spark.
- **60-Pull *Headhunting Dossier (寻访情报书)*:** Triggered `75.84%` of the time (with UR). Converts into **10 normal, pity-counting permits** usable *only* on the immediately following Chartered banner (expires when that banner ends).
- **3-Banner Off-Rate Relay (*除外规则*):** Newly released Chartered `6★` operators stay in the `50%` off-rate pool for the **next 2 Chartered banners**, then exit (not added to *Basic Headhunting / 基础寻访*).
- **RE-Factor Headhunting (*重构寻访*, Reruns):** Same `65/80/120` curve, pool reduced to `1` rerun + `5` standards, *Urgent Recruitment* triggers 3× (`30`/`60`/`90`), no Dossier, and `120`/`240` progress **carries over across same-series RE-Factor banners**.

</details>

---

## 4. Weapon Banner (*Arsenal Issue / 武库申领*)

- **Forced 10-Pull Unit ("1 Issue"):** `1,980` *Arsenal Tickets (武库配额)* per 10 weapons (no single pulls).
- **Flat Rates (No Soft Pity):** `6★` = **`4.0%`** (`25%` featured → **`1.0%`** featured, `3.0%` off-rate), `5★` = `15.0%`, `4★` = `81.0%`.
- **Pity & Milestones:** Every Issue guarantees `≥1` `5★+` (`6★` overrides `5★`). **4-Issue (`40`w) `6★` pity** (`25/75`, no carryover); **8-Issue (`80`w) one-time featured spark** (`15,840` AT, carries over only on same-weapon *RE-Factor Issues*). Milestones at Issue `10` (selector), `18` (featured copy), alternating every `8` Issues.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/weapon-issue-dist-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/weapon-issue-dist-light.svg">
  <img alt="Arknights: Endfield Arsenal Issue Featured 6-Star Weapon Distribution" src="./assets/weapon-issue-dist-dark.svg">
</picture>

### 4.1 40-Weapon Pity: Confirmed Issue-Level 40th-Slot Mechanism

**Confirmed mechanism (*按申领次数计数的第40格硬保底*):** The official rule (*武库申领 — 申领详情*) states: *"如果连续3次申领均没有获取6星武器，则第4次申领必定能获取6星武器"* (*"If 3 consecutive Issues yield no `6★` weapon, the 4th Issue is guaranteed to yield a `6★` weapon"*). Because Hypergryph does not specify the internal slot order on a 4th dry Issue, community models split between two interpretations:

- **Conditional 40th-slot override (Confirmed):** Tracks **consecutive dry Issues** (`0..3`). On a 4th dry Issue, slots `1–9` roll normally at `4%` (`1%` featured); **slot `10` forces a `6★` (`25%` featured) only if slots `1–9` all missed**. If any slot `1–9` rolls a natural `6★`, slot `10` rolls normally at `4%` and the dry-Issue counter resets to `0`.
- **Unconditional 1-slot reservation (Rejected `> 25σ`):** On a 4th dry Issue, `1` slot is unconditionally reserved as a `6★` (`25%` featured) and the other `9` slots still roll independently at `4%` (causing `30.75%` of 4th dry Issues to drop `≥2` `6★` weapons instead of `5.82%`).

**Headline numbers (confirmed conditional override):** `s_pity = 26.18%` featured chance on a 4th dry Issue · **`5.547` Issues (`10,984` AT)** expected cost for 1st featured weapon · **`43.00%`** hit the Issue-8 spark · **`4.814%`** long-run `6★` rate (`5.21%–5.26%` with Issue-8 spark banner mix).

> [!IMPORTANT]
> **Sub-detail discovered — why pull-to-pull gaps reach `Pity 41–49`:** Because the pity counter resets on **Issue boundaries** (`3` consecutive dry `10×` Issues) rather than per individual weapon (`1..40`), hitting a `6★` in **slots `1–9`** of an Issue leaves `1–9` dry weapons at the tail of that Issue. If the next `3` Issues are completely dry (`30` weapons), the guaranteed `6★` at slot `10` of the 4th dry Issue lands **`41–49` individual weapons** after your previous `6★`.
>
> - **Predicted vs. observed (`TrackMyPulls`):** An Issue-level counter predicts **`8.82%`** of `6★`s at exact `Pity 40` + **`5.81%`** at **`Pity 41–49`** (`14.64%` combined), plus a small upward bump at exact **`Pity 10`** over `Pity 9` (`+6%` to `+14%`) from the Issue-8 spark. `TrackMyPulls` observes **`9.14%`** at exact `Pity 40` + **`5.70%`** at **`Pity > 40`** (`14.84%` combined) and a **`+6.4%` bump at `Pity 10`** — directly ruling out a pure per-pull `40`-weapon counter (`0.00%` above `40`).
> - **Impact on featured-weapon cost:** Negligible (`5.547` vs. `5.542` Issues, a `10` AT difference); the distinction matters for individual pull-gap histograms and tracker pity charts.

#### Empirical Verification (`4,218,046` Unscaled Weapon Pulls, `218,451` `6★` Weapons)

| Tracker (Unscaled Event Weapon Banners) | Pulls | `6★` Weapons | Observed `6★` Rate | Key Diagnostic |
| :--- | :---: | :---: | :---: | :--- |
| **TrackMyPulls** *(Global, Dec 2026)* | `2,529,231` | `131,446` | **`5.197%`** | `Pity 1–9` = `35.22%`; `Pity 40` = `9.14%`; **`Pity > 40` = `5.70%`**; `Pity 10 > 9` (`+6.4%`) |
| **Goyfield.moe** *(16 Event Banners)* | `1,510,525` | `77,762` | **`5.148%`** | `Smelting Forge` (`256k` pulls): `15×` spike at `Pity 40` (`13.66%`); `25:75` win = `~25.0%` |
| **EndfieldPlus** *(10 Event Banners, unscaled `/11`\*)* | `178,290` | `9,243` | **`5.184%`** | Smooth `Pity 31–39` decay + `22.2×` spike at `Pity 40`; 40-bin $\chi^2 = 39.6$ (**`p = 0.44`**) |
| **Combined 3-Tracker Total** | **`4,218,046`** | **`218,451`** | **`5.179%`** | **Conditional override (`4.81%–5.26%`) confirmed; 1-slot reservation (`5.51%–5.56%`) rejected (`> 25σ`)** |

**Four independent proofs confirming Issue-level conditional override (and rejecting unconditional 1-slot reservation):**

1. **Overall `6★` Rate (`> 25σ`):** Every tracker clusters tightly around **`5.15%–5.20%`** (combined **`5.179%`**), squarely inside conditional override's spark-mixed **`4.81%–5.26%`** band (`4.900%` on `Basic Weapon` with no Issue-8 spark) and `> 25σ` below unconditional reservation's **`5.51%–5.56%`** (`p < 10⁻¹⁰⁰`).
2. **`Pity 1–9` Share Rejects Slot-10 Reservation (`> 35σ`):** If the server unconditionally forced a `6★` at slot `10` of a 4th dry Issue, any natural `6★` in slots `1–9` (`30.75%` of dry-4 Issues) would be followed by that forced slot-10 `6★` `1–9` weapons later, inflating `Pity 1–9` to **`39.8%–40.3%`**. `TrackMyPulls` observes **`35.22%`** (`46,295 / 131,446`), matching conditional override (`35.7%–36.3%`) and rejecting slot-10 reservation by **`> 35σ`**.
3. **`Pity 40` Spike + `Pity 41–49` Overflow Rejects Random-Slot Reservation (`> 100σ`):** Randomly placing an unconditionally reserved `6★` across slots `31–40` would flatten `Pity 31–39` (`16.7%`) and cut `Pity 40` to `4.9%`. Instead, `EndfieldPlus` (`22.2×` spike at `40`, `p = 0.44`) and `Goyfield.moe` (`15×` spike at `40`) show pure exponential decay across `31–39` followed by a sharp spike at `40` — and `TrackMyPulls` shows the **`5.70%` overflow at `Pity > 40`** unique to the **Issue-level** counter.
4. **Same-Banner `5★` Weapon Pity Cross-Check (`> 150σ`):** On the exact same `2.53M` `TrackMyPulls` weapon pulls (`433,682` `5★` weapons), the observed `5★` profile (**`17.15%`** rate · **`4.7`** avg pity · **`66.6%`** by pity 5 · **`14.4%`** at pity 10) matches **conditional override** (`17.04%` · `4.56` · `66.2%` · `15.6%`) and rejects unconditional slot reservation (`21.83%` · `3.69` · `77.4%` · `5.5%`) by **`> 150σ`**.

*\*Data hygiene note: Every displayed weapon count on `endfieldplus.com` is an exact multiple of `11`; all `EndfieldPlus` counts above were divided by `11` before computing totals and $\chi^2$ statistics so statistical power is never inflated. No public tracker currently exposes raw per-player `seqId` weapon pull dumps, so verification relies on cross-tracker aggregated histograms.*

<details>
<summary><strong>Click to expand Confirmed vs. Rejected Mechanism Comparison &amp; Issue-by-Issue Table (Issues 1..8)</strong></summary>

Before empirical confirmation, some batch-level `10`-pull Markov analyses (e.g., `r/Endfield`) modeled the 4th dry Issue via **unconditional 1-slot reservation** (`s_pity = 31.49%`). That hypothesis is rejected by `> 25σ` across all four tests above and is excluded from the interactive calculator; its theoretical values are retained below for reference:

| Metric | **Confirmed (`Conditional 40th-slot override`)** | **Rejected (`Unconditional 1-slot reservation`)** |
| :--- | :---: | :---: |
| Featured hit chance on 4th dry Issue (`s_pity`) | **`26.18%`** | `31.49%` |
| Expected cost for 1st featured weapon | **`5.547` Issues (`10,984` AT)** | `5.474` Issues (`10,838` AT) |
| Probability of hitting Issue 8 spark (`15,840` AT) | **`43.00%`** | `40.93%` |
| Long-run `6★` rate *(no Issue-8 spark)* | **`4.814%`** (`1` per `2.08` Issues) | `5.175%` (`1` per `1.93` Issues) |
| Banner `6★` rate *(spark-mixed / stop at 1st featured)* | **`5.21%–5.27%`** *(obs. `5.18%`)* | `5.51%–5.58%` *(rejected `> 25σ`)* |
| `P(≥2 6★)` inside a 4th dry Issue | **`5.82%`** *(same as a normal 10-pull)* | `30.75%` *(`1 - 0.96^9`, `5.3×` higher)* |

| Issue (Weapons) | Cost (*Arsenal Tickets / 武库配额*) | Confirmed: Exact PMF | Confirmed: Cum. | Rejected: PMF | Rejected: Cum. |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 1 (`10`) | `1,980` | `9.56%` | `9.56%` | `9.56%` | `9.56%` |
| 2 (`20`) | `3,960` | `8.65%` | `18.21%` | `8.65%` | `18.21%` |
| 3 (`30`) | `5,940` | `7.82%` | `26.03%` | `7.82%` | `26.03%` |
| 4 (`40`, `6★` pity) | `7,920` | `11.96%` | `37.99%` | `13.52%` | `39.55%` |
| 5 (`50`) | `9,900` | `7.10%` | `45.09%` | `7.32%` | `46.87%` |
| 6 (`60`) | `11,880` | `6.31%` | `51.40%` | `6.48%` | `53.35%` |
| 7 (`70`) | `13,860` | `5.60%` | `57.00%` | `5.72%` | `59.07%` |
| 8 (`80`, Spark) | `15,840` | **`43.00%`** | `100.00%` | `40.93%` | `100.00%` |

</details>

---

## 5. Side Outputs & Pull Rebates (*Quota Exchange / 配额兑换所*)

In the **Quota Exchange (*配额兑换所*)**, **only Bond Quota (*保障配额*) acts as a true per-pull rebate** (scaling with pull count). **AIC Quota (*集成配额*)** is **excluded from per-pull rebate math** because its `5`-permit/banner cap (`350` *集成配额*) is always saturated in normal play — making those `5` permits **fixed free per-banner income** (like login tickets), not a rebate proportional to pulls spent.

| Side Output Currency (EN / 中文) | From Operator Pulls (*寻访*) | From Weapon Pulls (*武库申领*) | Role in Pull Math | Pull Shop Price & Cap |
| :--- | :--- | :--- | :--- | :--- |
| **Bond Quota (*保障配额*)** *(red)* | `6★` dupe: **`50`** · `5★` dupe: **`10`** · `4★`: **`0`** *(2nd+ copy)* | **No (`0`)** | **Counted as per-pull rebate** (`5.36%–9.08%`) | **`25` each · Unlimited** (*Chartered HH Permit / 特许寻访凭证*) |
| **AIC Quota (*集成配额*)** *(blue)* | New op (v1.1+): **`30`** · Excess max-pot token: `5★` **`20`**, `4★` **`5`** | **Yes:** `6★`w **`50`** · `5★`w **`10`** · `4★`w **`0`** *(also direct buys)* | **Ignored as pull rebate** *(fixed `+5` free pulls/banner; excess buys mats only)* | **`70` each · Max `5` / banner** (`350` cap, banner-locked) |
| **Endpoint Quota (*终点配额*)** | Excess max-pot `6★` token: **`10`** | **No (`0`)** | **No pull value** *(standard `6★` weapon = `20`)* | — |
| **Arsenal Tickets (*武库配额*)** | `6★`: **`2,000`** · `5★`: **`200`** · `4★`: **`20`** *(every copy)* | **No (`0`)** | **Weapon funding byproduct** *(valued via weight $w$ in optimizer)* | `1,980` per 10x Issue |

> [!IMPORTANT]
> **Valuation rule:** Because **AIC Quota (*集成配额*)** is always over-capped for pulls (`350`/banner), extra AIC Quota from weapon pulls or extra character pulls adds **zero marginal character pulls**. Only **Bond Quota (*保障配额*)** scales with pull count — and **weapon pulls produce ZERO Bond Quota**, giving character pulls an extra `5.36%–9.08%` pull rebate that weapon pulls do not have.

### 5.1 Per-Pull Refund Expectation & Confidence Intervals

**Currency & potential baseline:** `1` **Origeometry (*衍质源石*)** = `75` **Oroberyl (*嵌晶玉*)** (`0.15` char pull at `500`/pull) = `25` **Arsenal Tickets (*武库配额*)** (`79.2` Orig = `1,980` AT = `1` `10×` *Arsenal Issue*). Both operators and weapons max at **`P5` (`5/5` Potential / *潜能*) = `6` total copies** (`1` base + `5` dupes); *Bond Quota (保障配额)* starts on the **2nd copy (`P1`)**, while excess *Endpoint / AIC Quota* starts after `P5` (`7th+` copy). *(For US USD top-up & shop pack rankings, see [US USD Shop & Pack Value Analysis](./usd-value.md).)*

Per **1 character pull** (steady-state `trunc_reset`, excluding 30/60 banner milestones and capped *AIC Quota*):
- **Character pull refund** (*Bond Quota / 保障配额*, `25` = `1` pull):
  - **Realistic non-dupe UP (Year-1 saver: `~96%` `5★` dupes, `~50%` off-rate `6★` dupes, UP `6★` new):** **`~0.061`** per raw pull (**`~0.064–0.068`** per paid Chartered pull once free 30-pull *Urgent Recruitment* drops are credited).
  - **Veteran non-dupe UP (all `5★` + all off-rate `6★` owned, UP `6★` new):** **`0.072`** per raw pull.
  - **Floor (`5★` dupes only, `0` `6★` dupes):** **`0.054`** per raw pull.
  - **Whale / dupe-pulling ceiling (UP `6★` also a dupe):** **`0.091`** per raw pull (**`0.100`** if reinvested).
- **Weapon Issue equivalent** (*Arsenal Tickets / 武库配额*, `1,980` AT = `1` `10×` Issue; unaffected by dupe status): **`0.0408` Issues** per raw pull (`80.88` AT/pull, `1` Issue per `24.5` pulls; **`0.046` Issues** per paid Chartered pull incl. 30-pull *Urgent Recruitment* + `120` spark).
- **From weapon Issues:** **`0`** marginal character pulls (`0` *Bond Quota*; `40.0` *AIC Quota* per `10×` Issue is absorbed by the `350`/banner cap).

Over real pulling batches ($N$ pulls; 200,000-trial exact 2D Markov simulation, **realistic Year-1 non-dupe-UP baseline**, stationary start):

| Batch Size $N$ | Char Pull Refund / Pull — **50% CI (IQR)** | Char Pull Refund / Pull — **90% CI** | `10×` Weapon Issue Eq. / Pull — **50% CI (IQR)** | `10×` Weapon Issue Eq. / Pull — **90% CI** |
| :---: | :---: | :---: | :---: | :---: |
| **10 pulls** | `0.040 – 0.080` | `0.000 – 0.160` | `0.019 – 0.028` | `0.019 – 0.119` |
| **60 pulls** | `0.047 – 0.073` | `0.040 – 0.093` | `0.037 – 0.042` | `0.022 – 0.059` |
| **120 pulls** *(1 spark)* | `0.050 – 0.070` | `0.043 – 0.083` | `0.037 – 0.046` | `0.031 – 0.054` |
| **300 pulls** | `0.055 – 0.067` | `0.048 – 0.075` | `0.038 – 0.043` | `0.035 – 0.048` |

*(Single-pull discrete outcomes: `84.7%` `4★` → `0` char, `0.010` Issue; `13.4%` `5★` → `0.40` char if dupe, `0.101` Issue; `1.86%` `6★` → `2.00` char if dupe, `1.01` Issues. For a Veteran who already owns all off-rate `6★`s (`0.072` mean), the `N = 120` Char Refund 90% CI shifts to `0.047 – 0.100`; for a whale pulling UP dupes (`0.091` mean), `0.070 – 0.117`.)*

<details>
<summary><strong>Click to expand Day-1 F2P Conservative 120-Saver Simulation (Why Real Refunds Stay ~0.060–0.068 in Year 1)</strong></summary>

40,000 simulated Day-1 F2P accounts (`2` starter `5★`s + `40` *New Horizons* + `98` launch Basic + `8`/banner Basic + 300-pull std selector; `150` launch Chartered + `40`/banner; **pull only when savings `≥ 120`**, stop at 1 UP copy, exact 3-Banner Relay `5` std + `2` previous limiteds):

| Milestone (Year 1 = 16 Banners) | `5★` Dupe Rate | Std `6★` Owned (All `5`?) | Off-Rate `6★` Dupe Rate | Char Refund / Raw Pull *(90% CI)* | Char Refund / Paid Pull *(incl. 30-UR, 90% CI)* |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Banner 1 (~1 mo)** | `95.0%` | `2.48 / 5` (`0.7%`) | `45.9%` | `0.054` (`0.029–0.080`) | `0.060` (`0.030–0.089`) |
| **6 mo — Active 120-Saver** | `96.6%` | `3.69 / 5` (`16.1%`) | `58.3%` | `0.060` (`0.050–0.071`) | `0.067` (`0.056–0.079`) |
| **6 mo — Selective (1 in 3)** | `95.5%` | `3.36 / 5` (`8.4%`) | `44.3%` | `0.056` (`0.044–0.070`) | `0.063` (`0.049–0.078`) |
| **12 mo — Active 120-Saver** | `96.7%` | `4.36 / 5` (`47.0%`) | `65.2%` | `0.061` (`0.054–0.069`) | `0.068` (`0.060–0.077`) |
| **12 mo — Selective (1 in 3)** | `94.9%` | `4.05 / 5` (`30.1%`) | `49.4%` | `0.057` (`0.048–0.067`) | `0.064` (`0.054–0.074`) |

- **`5★`s saturate in Month 1 (`95%–97%` dupes)**, so the `5★` floor (`0.054`) kicks in almost immediately.
- **Standard `6★`s stay incomplete all year** (`53%–70%` of F2P savers still lack at least one standard `6★` at 12 months), and skipping banners leaves the `2` recent limiteds in the 3-Banner Relay unowned — keeping overall `6★` dupes at just `18%–26%` of all `6★` hits.

</details>

<details>
<summary><strong>Click to expand Exact Bond Quota (保障配额) Rebate Math & Why AIC Quota (集成配额) Is Always Saturated</strong></summary>

#### 1. Bond Quota (*保障配额*) Uncapped Rebate (`25` = 1 Chartered Pull)
Using our exact `trunc_reset` stationary rates (`6★ = 1.8553%`, `5★ = 13.4113%`, `4★ = 84.7334%`):

- **Steady-state per operator pull (all `6★` & `5★` are dupes):** $0.018553 \times 50 + 0.134113 \times 10 = \mathbf{2.269}$ Bond Quota / pull $\implies \frac{2.269}{25} = \mathbf{9.08\%}$ pull cashback (geometric multiplier $\frac{1}{1 - 0.09075} = \mathbf{1.100\times}$ total pulls).
- **Conservative floor (`5★` dupes only, `6★` is new):** $0.134113 \times 10 = \mathbf{1.341}$ Bond Quota / pull $\implies \frac{1.341}{25} = \mathbf{5.36\%}$ pull cashback.
- **Impact on Featured `6★` Chartered Banner cost** (exact 2D DP, start pity `0`, incl. `30`-pull *加急招募*; `E[6★ off-rate] = 0.673`, `E[5★] = 11.62`):
  - **Mature account (off-rate `6★` + all `5★` are dupes, featured `6★` is new):** `0.673 × 50 + 11.62 × 10 = 149.9` Bond Quota = **`5.99` pulls back** → lowers net cost from `71.71` to **`65.71` pulls** (or gross `79.29 → 73.30` without Dossier).
  - **Newer account (`5★` dupes only, off-rate `6★` is new):** `116.2` Bond Quota = **`4.65` pulls back** → lowers net cost from `71.71` to **`67.06` pulls**.

*(Note: A special `×1` Bond Quota per pull bonus existed only on the v1.2 celebration rerun「辉光庆典」and does not apply to normal Chartered banners.)*

#### 2. Why AIC Quota (*集成配额*) Is Excluded From Per-Pull Rebates
- A single featured Chartered banner generates **`404.5` AIC Quota** once `4★`s are max-potential (or **`636.9`** with max-potential `5★`s), plus **`40.0` AIC Quota per 10x *Arsenal Issue*** (`+145` from free AT alone) — routinely clearing the `350`/banner (`5`-permit) cap even for F2P players.
- Therefore, in all probability and USD-value models, those `5` banner-locked permits are treated as **fixed free per-banner income** (independent of how many pulls you buy), and marginal AIC Quota contributes `0` extra pulls.

</details>

---

## 6. Backing Evidence & Multilingual Cross-Check

| Benchmark | Our Exact Calculation | Independent Cross-Checks (EN / 中文 / 日本語 / 한국어) | Status |
| :--- | :---: | :--- | :---: |
| Single `6★` mean / overall rate | `53.90` / `1.855%` | EN Reddit 10M-sim (`1.855%` / `53.89`), EndfieldTools (`~54`, `4/10` before 66) | **Exact match** |
| Hard pity `80` frequency | `1 in 3,341` | EN Steam math guide (`1 in 3,341`) | **Exact match** |
| Featured `6★` (no 30/60 bonuses) | `81.38` pulls | EN Reddit 20M-sim (`81.36`), Reddit 1B-sim (`81.7`) | **Exact match** |
| Featured `6★` (with 30-pull UR) | `79.29` (`32.76%` spark) | EN Reddit (`79`), JP Wikiru (`80`, `33%` spark), KR Arca.live (`79–80.1`) | **Exact match** |
| Featured `6★` (net w/ 60-pull Dossier) | `71.71` pulls | EN Reddit 1B-sim (`71.61–72.35`), ZH NGA (`tid=46012675`) | **Exact match** |
| Featured `6★` Weapon (*Arsenal Issue*) | `5.55` Issues (`43.0%` hit 8) | EN Reddit (`55.47` pulls), OneBST release video (`~42%` hit 80) | **Exact match** |
| Quota Exchange rules (v1.0–v1.7) | *保障* `50/10/0`; *集成* op + wpn `50/10/0` | Official Dev Comm (`news/4499`), EndfieldTools Shops, GameKee CN Wiki (`691546`) | **Verified** |

<details>
<summary><strong>Click to expand Multilingual Sources (EN / 中文 / 日本語 / 한국어)</strong></summary>

- **Official & English (EN):**
  - [Official Gryphline Dev Comm — Release Preview Quota Exchange & Arsenal Issue Adjustments (`news/4499`)](https://endfield.gryphline.com/en-us/news/4499)
  - [EndfieldTools — Gacha, Pull Rates & Pity Systems (v1.7)](https://endfieldtools.dev/guides/gacha-rates-pity/) & [Shops / Quota Exchange Database](https://endfieldtools.dev/shops/)
  - [Kaption — Arknights: Endfield Pity Explained](https://kaption.one/news/arknights-endfield-headhunting-pity-guide/)
  - [r/Endfield — 1B-pull Simulation & Economy (`1rparci`)](https://www.reddit.com/r/Endfield/comments/1rparci/endfield_10_gacha_system_with_math_and_simulations/)
  - [r/Endfield — First Featured Weapon Acquisition Analysis (`1s7t975`)](https://www.reddit.com/r/Endfield/comments/1s7t975/an_analysis_of_first_featured_weapon_acquisition/)
  - [r/Endfield — Statistical Comparison Across Gachas (`1phygiz`)](https://www.reddit.com/r/Endfield/comments/1phygiz/statistical_analysis_of_endfield_and_other_gacha/)
  - [Steam Guide — Pulling with Warfarin: Mathematical Analysis](https://steamcommunity.com/sharedfiles/filedetails/?id=3820006597)
- **Chinese (中文):**
  - [GameKee 终末地 Wiki — 卡池资源与配额兑换所规则 (`zmd/691546`)](https://www.gamekee.com/zmd/691546.html)
  - [NGA — 终末地期望抽数与概率分布 (`tid=46012675`)](https://bbs.nga.cn/read.php?tid=46012675)
  - [NGA — 10W次模拟一年内5种抽卡策略对比 (`tid=46032396`)](https://bbs.nga.cn/read.php?tid=46032396)
  - [Bilibili — 终末地抽卡算法模拟与期望计算](https://www.bilibili.com/opus/1148888590502068279)
- **Japanese (日本語):**
  - [Wikiru — アークナイツ：エンドフィールド 人材発掘解説](https://arknights-endfield.wikiru.jp/?%E4%BA%BA%E6%9D%90%E7%99%BA%E6%8E%98)
  - [Game8 — エンドフィールド ガチャ仕様・天井・確率](https://game8.jp/arknights-endfield/757211)
- **Korean (한국어):**
  - [Namuwiki — 명일방주: 엔드필드/헤드헌팅](https://namu.wiki/w/%EB%AA%85%EC%9D%BC%EB%B0%A9%EC%A3%BC:%20%EC%97%94%EB%93%9C%ED%95%84%EB%93%9C/%ED%97%A4%EB%93%9C%ED%97%8C%ED%8C%85)
  - [Arca.live — 엔드필드 가챠 기댓값 분석 (`160778058`, `163535512`)](https://arca.live/b/akendfield/163535512)

</details>

<details>
<summary><strong>Click to expand Open Empirical Audits (To Test on Real Contiguous Pull Logs)</strong></summary>

Because Endfield still lacks a large-scale, bias-filtered empirical pull-log audit (lower tracker adoption after the Mar 2026 `endfieldrecords.com` incident), three fine-grained behaviors are flagged for verification once sufficient contiguous (`seqId`) logs are analyzed:

1. **Disclosed `+5%` Ramp Audit:** Kaplan-Meier hazard check across `k = 66..80` (filtering accounts with `N ≥ 500` pulls to remove early-reroll upload bias).
2. **`5★` Rate Inside `6★` Soft Pity:** Distinguish `trunc_reset` (`13.41%` `5★`) vs. `prop_reset` (`13.34%`) vs. `trunc_defer` (`14.13%`) on pulls `k = 66..79` and on `p5 = 9` collisions.
3. **Weapon 4-Issue Pity Slot Behavior *(Resolved — see [§4.1](#41-40-weapon-pity-confirmed-issue-level-40th-slot-mechanism))*:** Issue-level conditional 40th-slot override (`43.00%` hit Issue 8, `Pity 41–49` pull gaps) is confirmed across `4.22M` unscaled pulls from 3 independent trackers (unconditional 1-slot reservation rejected `> 25σ`); raw `seqId` in-block position logs remain a secondary future check if published.

</details>
