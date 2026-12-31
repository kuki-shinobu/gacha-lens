# Wuthering Waves (*鸣潮*) — Gacha Probability Math & Backing Evidence

> **Scope:** Standalone mathematical specification and empirical backing evidence for **Wuthering Waves (*鸣潮*)** (post-1.0 Convene mechanics). Built independently around WuWa's own rules and 15M-pull empirical reverse-engineering.

**Quick Jump:**
[TL;DR](#tldr-quick-reference) ·
[1. What "Overall Rate (综合概率)" Means](#1-what-overall-rate-综合概率-means) ·
[2. Per-Pull `5★` Curve & `5★` Overrides `4★`](#2-per-pull-5-convene-curve--5-overrides-4) ·
[3. Featured Resonator & Weapon Banners](#3-featured-resonator--weapon-banner-mechanics) ·
[4. Backing Evidence & Empirical Audit](#4-backing-evidence--empirical-audit)

---

## TL;DR Quick Reference

| Banner | Base Top Rate | Soft Pity (*软保底*, Empirical) | Effective Hard Cap | Featured Guarantee | Exact Mean / Overall Rate (*综合概率*) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Featured Resonator (*角色活动唤取*)** — Any `5★` | `0.8%` | Pull `66+` (`+4%` / `+8%` / `+10%`) | Pull `79` *(listed 80)* | `50/50` + Guarantee *(carries over)* | **`54.10` pulls** (`1.848%` / pub. `1.8%`) |
| **Featured Resonator (*角色活动唤取*)** — Featured `5★` | `0.4%` *(or `0.8%` guar.)* | Same counter | `158` *(2 × 79)* | Next `5★` guaranteed after loss | **`81.15` pulls** *(1.50× `54.10`)* |
| **Featured Weapon (*武器活动唤取*)** — Featured `5★` | `0.8%` | Same `66+` curve | Pull `79` *(listed 80)* | **`100%` Featured** *(carries over)* | **`54.10` pulls** (`1.848%` / pub. `1.8%`) |
| **Standard Convene (*常驻唤取*)** — Any `5★` | `0.8%` | Same `66+` curve | Pull `79` *(listed 80)* | Selectable target on weapon banner | **`54.10` pulls** (`1.848%` / pub. `1.8%`) |

<details>
<summary><strong>Bilingual Glossary (EN / 中文 / 日本語 / 한국어)</strong></summary>

| Concept | English | Chinese (简体中文) | Japanese (日本語) | Korean (한국어) |
| :--- | :--- | :--- | :--- | :--- |
| Gacha System | Convene | 唤取 | 集音 | 튜닝 |
| Featured Character Banner | Featured Resonator Convene | 角色活动唤取 | イベント集音・キャラクター | 캐릭터 이벤트 튜닝 |
| Featured Weapon Banner | Featured Weapon Convene | 武器活动唤取 | イベント集音・武器 | 무기 이벤트 튜닝 |
| Paid Premium Currency | Lunite | 月相 | 月相 | 달빛 |
| Standard Pull Currency | Astrite (`160`/pull) | 星声 (`160`/抽) | 星声 (`160`/回) | 별의 소리 (`160`/회) |
| Character / Weapon Tickets | Radiant / Forging Tide | 浮金 / 铸潮波纹 | 金髄 / 鍛潮の波紋 | 금빛 / 울림의 파도 무늬 |
| Dupe Shop Currency | Afterglow Coral | 余波珊瑚 | 余波珊瑚 | 여파의 산호 |

</details>

---

## 1. What "Overall Rate (*综合概率*)" Means

**Short answer: It is the inverse of the expected pulls per `5★` (or `4★`) over an infinite stream of pulls ($T \to \infty$).**

Because pulling resets your pity counter to `0` after every `5★`, each cycle is an independent renewal taking $N$ pulls with expected value $E[N]$. By the **Elementary Renewal Theorem**:

$$
\text{Overall Rate (综合概率)} = \lim_{T \to \infty} \frac{\text{Total } 5\star \text{ obtained in } T \text{ pulls}}{T} = \frac{1}{E[N]}
$$

- **Kuro Games publishes:** `0.8%` base `5★` rate, **`1.8%` overall `5★` rate**, and **`12.0%` overall `4★` rate** — without disclosing the exact soft-pity formula.
- **Exact empirical model gives:** $E[N_5] = 54.1027 \implies \frac{1}{54.1027} = \mathbf{1.8483\%}$ (rounded conservatively to `1.8%`), and $E[N_4] = 8.1927 \implies \mathbf{12.2060\%}$ (rounded conservatively to `12.0%`).

> [!NOTE]
> **Why `1.8%` proves soft pity exists:** Without soft pity (flat `0.8%` for pulls `1–79`, `100%` at `80`), the exact mean would be `59.09` pulls (`1.692%`), which is strictly below the published `1.8%` overall rate. Soft pity is mathematically required to reach `≥ 1.8%`.

---

## 2. Per-Pull `5★` Convene Curve & `5★` Overrides `4★`

All non-beginner Convene (*唤取*) banners in *Wuthering Waves (鸣潮)* share the same 3-stage piecewise soft-pity curve (post-1.0, empirically reverse-engineered by OneBST from ~15M WuWaTracker pulls).

![Wuthering Waves 5-Star Convene Per-Pull Probability Curve](./assets/convene-pity-curve.svg)

### 2.1 Piecewise Per-Pull Hazard Function $h_5(k)$

Let $k \in \{1, \dots, 79\}$ be the pull index since the last `5★`:

$$
h_5(k) = P(5\star \text{ on pull } k \mid \text{no } 5\star \text{ in pulls } 1 \dots k-1) =
\begin{cases}
0.008 & 1 \le k \le 65 \\
0.008 + 0.04\,(k - 65) & 66 \le k \le 70 \quad (+4\%/\text{pull}) \\
0.208 + 0.08\,(k - 70) & 71 \le k \le 75 \quad (+8\%/\text{pull}) \\
0.608 + 0.10\,(k - 75) & 76 \le k \le 78 \quad (+10\%/\text{pull}) \\
1.00 & k = 79 \quad (\text{clips } 100.8\% \to 100\%)
\end{cases}
$$

- **Why the effective hard cap is pull `79` (not `80`):** Starting at `60.8%` on pull `75` and adding `+10%`/pull yields `70.8%` (`76`), `80.8%` (`77`), `90.8%` (`78`), and `100.8% → 100%` on pull `79`. Post-1.0 empirical logs show `5★` drops ending at pull `79` (no valid `80` hits).
- **Panel B (Where hits actually land):** **`40.7%`** of `5★` hits occur early (`≤ 65`). The soft-pity wave peaks at **pull `71`** (**Mode: `8.52%`**) with **Median: pull `68`** (`55.1%` cumulative). Reaching pull `79` occurs only **`0.0070%`** of the time (**1 in 14,253**).

<details>
<summary><strong>Click to expand Full Soft-Pity Pull-by-Pull Table (k = 65..79)</strong></summary>

*(Pulls `1–64` stay flat at `0.8%` per pull, accumulating to `40.67%` by pull `65`.)*

| Pull $k$ | Ramp Stage | Per-Pull Chance $h_5(k)$ | Exact Hit PMF $P(N=k)$ | Cumulative $P(N \le k)$ | Still Dry $P(N > k)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 65 | Base | `0.8%` | `0.4785%` | `40.67%` | `59.3279%` |
| 66 | Stage 1 (`+4%`) | `4.8%` | `2.8477%` | `43.52%` | `56.4801%` |
| 67 | Stage 1 (`+4%`) | `8.8%` | `4.9703%` | `48.49%` | `51.5099%` |
| 68 | Stage 1 (`+4%`) | `12.8%` | `6.5933%` | **`55.08%`** *(Median)* | `44.9166%` |
| 69 | Stage 1 (`+4%`) | `16.8%` | `7.5460%` | `62.63%` | `37.3706%` |
| 70 | Stage 1 (`+4%`) | `20.8%` | `7.7731%` | `70.40%` | `29.5975%` |
| 71 | Stage 2 (`+8%`) | `28.8%` | **`8.5241%`** *(Mode)* | `78.93%` | `21.0734%` |
| 72 | Stage 2 (`+8%`) | `36.8%` | `7.7550%` | `86.68%` | `13.3184%` |
| 73 | Stage 2 (`+8%`) | `44.8%` | `5.9666%` | `92.65%` | `7.3518%` |
| 74 | Stage 2 (`+8%`) | `52.8%` | `3.8817%` | `96.53%` | `3.4700%` |
| 75 | Stage 2 (`+8%`) | `60.8%` | `2.1098%` | `98.64%` | `1.3603%` |
| 76 | Stage 3 (`+10%`) | `70.8%` | `0.9631%` | `99.60%` | `0.3972%` |
| 77 | Stage 3 (`+10%`) | `80.8%` | `0.3209%` | `99.92%` | `0.0763%` |
| 78 | Stage 3 (`+10%`) | `90.8%` | `0.0692%` | `99.99%` | `0.0070%` |
| 79 | Hard Cap | `100.0%` | `0.0070%` *(1 in 14,253)* | `100.00%` | `0.0000%` |

</details>

### 2.2 Post-1.0 `5★` Overrides `4★` Priority

- **Base `4★` rate:** `6.0%` with **no soft pity**, plus a hard guarantee on pull `10` (`p4 = 9`) since the last `4★` or `5★`.
- **Priority (changed after v1.0):** `5★` takes strict priority over `4★`, and **obtaining a `5★` resets the `4★` counter (`p4 → 0`)**.
- **Exact stationary check (790-state 2D Markov chain):**
  - `5★`: **`1.8483%`** (`1` every `54.10` pulls) — published `1.8%`
  - `4★`: **`12.2060%`** (`1` every `8.19` pulls) — published `12.0%`
  - `3★`: **`85.9457%`**

---

## 3. Featured Resonator & Weapon Banner Mechanics

- **Featured Resonator Convene (*角色活动唤取*):**
  - `50/50` on the first `5★`; losing guarantees the next `5★` is the featured Resonator.
  - Both pity count (`0–78`) and guarantee status **carry over indefinitely** across Featured Resonator banners.
  - Expected `5★` drops per featured Resonator = `1.50` (`0.50` off-rate + `1.00` featured) → **$E[\text{Featured } 5\star] = 1.5 \times 54.1027 = \mathbf{81.15\text{ pulls}}$**, worst-case cap = `158` pulls (`2 × 79`).
- **Featured Weapon Convene (*武器活动唤取*):**
  - **`100%` guaranteed featured `5★` weapon** (no `50/50` loss). Pity carries over across Featured Weapon banners.
  - **$E[\text{Featured } 5\star \text{ Weapon}] = \mathbf{54.10\text{ pulls}}$**, worst-case cap = `79` pulls.
- **Shared Pull Economy & *Afterglow Coral (余波珊瑚)* Shop:**
  - Character and weapon banners share the same *Astrite (星声)* (`160`/pull) economy (`Radiant Tide` / `Forging Tide` tickets).
  - Players can exchange **`360` *Afterglow Coral (余波珊瑚)*** (= `45` pulls' worth of corals at `8` corals/pull) for up to **2 Resonance Chain dupes** of an owned featured Resonator directly in the shop, dramatically lowering high-sequence (S2–S6) costs.

---

## 4. Backing Evidence & Empirical Audit

| Metric | Empirical Model (Post-1.0) | Official Published Rate | Backing Evidence |
| :--- | :---: | :---: | :--- |
| `5★` Overall Rate (*综合概率*) | `1.848%` (`54.10` pulls) | `1.8%` | OneBST analysis of ~15M WuWaTracker pulls (v1.0–1.2, filtered `N > 1,000` pulls/account) |
| `4★` Overall Rate (*综合概率*) | `12.21%` (`8.19` pulls) | `12.0%` | Same 15M-pull WuWaTracker audit confirming post-1.0 `5★ > 4★` priority & reset |
| Featured `5★` Resonator Mean | `81.15` pulls | — | Exact $1.5 \times 54.1027$; matches WuWaTracker global averages (`~81`) |
| Featured `5★` Weapon Mean | `54.10` pulls | — | Exact $1.0 \times 54.1027$ (`100%` guaranteed featured) |

<details>
<summary><strong>Click to expand Sources & References</strong></summary>

- **Empirical 15M-Pull Reverse-Engineering (OneBST):** [Breakdown of WuWa Gacha System (`r/WutheringWaves`, `1fw3fsi`)](https://www.reddit.com/r/WutheringWaves/comments/1fw3fsi/breakdown_of_wuwa_gacha_system/) — bias-filtered analysis (`>1,000` pulls per account) establishing the `66–70 (+4%)`, `71–75 (+8%)`, `76–78 (+10%)`, `79 (100%)` piecewise curve and post-1.0 `4★` priority change.
- **Reference Implementation:** [OneBST / GGanalysis (GitHub)](https://github.com/OneBST/GGanalysis) — open-source Markov / convolution gacha probability library.
- **Pull History & Tracker Architecture:** [WuWaTracker — Pull History & Retention Documentation](https://wuwatracker.com/articles/how-to-fix-wuthering-waves-pull-history-issues) — documents `record_id` Convene URL expiration and 6-month server retention.

</details>
