# Wuthering Waves (*鸣潮*) — Gacha Probability Math & Backing Evidence

> **Scope:** Standalone mathematical specification and empirical backing evidence for **Wuthering Waves (*鸣潮*)** (post-1.0 Convene mechanics), cross-checked against **`79.56M` live limited pulls** (`WuWaTracker` + `TrackMyPulls`) and OneBST's 15M-pull baseline. See [US USD Shop & Pack Value Analysis](./usd-value.md) for Lunite top-up tiers, recurring bundles, and debut-USD vs. Astrite accessory pricing in `$/pull`.

**Quick Jump:**
[TL;DR](#tldr-quick-reference) ·
[1. What "Overall Rate (综合概率)" Means](#1-what-overall-rate-综合概率-means) ·
[2. Per-Pull `5★` Curve & `5★` Overrides `4★`](#2-per-pull-5-convene-curve--5-overrides-4) ·
[3. Featured Resonator & Weapon Banners](#3-featured-resonator--weapon-banner-mechanics) ·
[4. Side Outputs & *Afterglow Coral (余波珊瑚)* Waveband Math](#4-side-outputs--afterglow-coral-余波珊瑚-waveband-math) ·
[5. Backing Evidence & Empirical Audit](#5-backing-evidence--empirical-audit) ·
[US USD Shop Value →](./usd-value.md)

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
| High-Tier Side Output | Afterglow Coral | 余波珊瑚 | 余波珊瑚 | 여파의 산호 |
| Low-Tier Side Output (`3★`) | Oscillated Coral | 残振珊瑚 | 残振珊瑚 | 잔진의 산호 |
| Shop Resonance Chain Dupe | Waveband (`360` Coral) | 回音频段 / 共鸣链 (`360`珊瑚) | 周波数帯 (`360`珊瑚) | 울림의 주파수 대역 (`360`산호) |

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
> **Why `1.8%` proves soft pity exists:** Without soft pity (flat `0.8%` for pulls `1–79`, `100%` at `80`), the exact mean would be `59.26` pulls (`1.688%`), which is strictly below the published `1.8%` overall rate. Soft pity is mathematically required to reach `≥ 1.8%`.

---

## 2. Per-Pull `5★` Convene Curve & `5★` Overrides `4★`

All non-beginner Convene (*唤取*) banners in *Wuthering Waves (鸣潮)* share the same 3-stage piecewise soft-pity curve (post-1.0, empirically reverse-engineered by OneBST from ~15M WuWaTracker pulls).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/convene-pity-curve-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/convene-pity-curve-light.svg">
  <img alt="Wuthering Waves 5-Star Convene Per-Pull Probability Curve" src="./assets/convene-pity-curve-dark.svg">
</picture>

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

### 2.2 Post-1.0 `5★` Overrides `4★` Priority & Zero `4★` Soft Pity

- **Flat `6.0%` `4★` rate — NO `4★` soft pity (not even on pull `9`):** Unlike *Genshin Impact* (where `4★` rate jumps from `5.1%` to `56.1%` on pull `9`), WuWa keeps a **flat `6.0%` `4★` rate across pulls `1–9`** and jumps straight to **`100%` on pull `10`** (`p4 = 9`). Across `8.65M` `4★` drops (`WuWaTracker` + `TrackMyPulls`), pull `9` shows zero spike (`6.32%` / `6.45%` conditional rate) and **`53.6%`** of all `4★` drops land directly on pull `10`.
- **Priority (changed after v1.0):** `5★` takes strict priority over `4★`, and **obtaining a `5★` resets the `4★` counter (`p4 → 0`)**. Because `5★` hits interrupt and censor later `4★` pulls before pull `10`, naive tracker `4★` conditional hazards slope *downward* from **`7.04%` (`k=1`) to `6.32%` (`k=9`)** — matching our exact 2D Markov prediction (`6.91% → 6.23%`; see [§5](#5-backing-evidence--empirical-audit)).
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
- **Shared *Astrite (星声)* Economy (No Cross-Banner Exchange Friction):**
  - Both Resonator and Weapon banners pull directly from the same *Astrite (星声)* (`160`/pull) pool (`Radiant Tide / 浮金波纹` and `Forging Tide / 铸潮波纹` are 1:1 in cost). There is no separate character-to-weapon currency bottleneck.

---

## 4. Side Outputs & *Afterglow Coral (余波珊瑚)* Waveband Math

Convene pulls generate two coral currencies — **neither is modeled as a per-pull tide rebate**:

| Currency (EN / 中文) | Drop Rules (Official In-Game Spec) | Role in Pull Math |
| :--- | :--- | :--- |
| **Afterglow Coral (*余波珊瑚*)** | **`5★` Resonator:** `15` (copies 1–7, incl. 1st copy) → `40` (8th+); **plus `+30` on any 50/50 loss** (`45` total, or `70` if standard `5★` is S6).<br>**`4★` Resonator:** `3` (copies 1–7) → `8` (8th+, post-S6).<br>**`5★` Weapon:** `15` · **`4★` Weapon:** `3` *(always; no 50/50 bonus)*. | **Saved for Resonance Chain *Wavebands (回音频段)* — NOT counted as a pull rebate.** One Waveband costs `360` coral (`= 45` pulls at `8`/Tide vs. `81.15` avg pulls on banner, limit `2` per featured `5★` = `720` coral). |
| **Oscillated Coral (*残振珊瑚*)** | **`3★` Weapon:** `15` per pull (`85.95%` of all pulls). | **Excluded from per-pull math.** Capped per patch (`7` Radiant + `7` Forging + `7` Lustrous = `1,470`/patch) — saturated in active play, so treated as fixed per-patch free income. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/afterglow-coral-s4-dist-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/afterglow-coral-s4-dist-light.svg">
  <img alt="Wuthering Waves Afterglow Coral and 4+1 to 6+1 Distribution" src="./assets/afterglow-coral-s4-dist-dark.svg">
</picture>

### 4.1 Pulls Needed for 1 Waveband (`360`) & 2 Wavebands (`720`)

Exact 1,000,000-trial post-1.0 2D Markov simulation (start pity `0`, `50/50`, empirically verified **`50/50` off-rate `4★` Resonator vs. Weapon category split** → **`5/6`** `4★` Resonators on Character banners, **`1/6`** on Weapon banners; see [§5](#5-backing-evidence--empirical-audit)):

| Account Tier / Banner | Mean Coral / Pull | **1 Chain (`360`)** Mean *(90% CI)* | **2 Chains (`720`)** Mean ± SD | **2 Chains (`720`)** Median | **80% CI** *(P10–P90)* | **90% CI** *(P5–P95)* | **95% CI** *(P2.5–P97.5)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Veteran** *(all `4★` S6, std `5★` < S6)* | **`1.34`** | `277` *(231–322)* | **`546.0 ± 37.9`** | `546` | `498 – 594` | **`484 – 608`** | `471 – 620` |
| **Whale** *(all `4★` & all std `5★` S6)* | **`1.49`** | `249` *(197–304)* | **`490.9 ± 45.9`** | `490` | `432 – 550` | **`416 – 568`** | `403 – 583` |
| **Mid** *(only 3 featured `4★` S6)* | `1.24` | `300` *(250–349)* | `591.0 ± 41.1` | `591` | `538 – 643` | `523 – 658` | `510 – 671` |
| **New** *(no S6 `4★` or std `5★`)* | `0.83` | `444` *(363–523)* | `879.0 ± 66.9` | `879` | `793 – 964` | `768 – 988` | `747 – 1,009` |
| **Weapon Convene** *(all `4★` S6)* | `0.75` | `493` *(435–548)* | `975.7 ± 47.9` | `976` | `914 – 1,037` | `896 – 1,053` | `880 – 1,068` |

### 4.2 Testing the "`4+1` (`S4R1`) → Buy 2 Chains → `6+1` (`S6R1`)" Hypothesis

> [!IMPORTANT]
> **Verdict: Still disproved on average starting from `0` coral — even with the signature weapon (`4+1`) and verified `50/50` off-rate `4★` split, pulling `4+1` falls short of `720` coral `86.3%` of the time for a Veteran (and `69.0%` even for a Whale).**
> - Pulling **`4+1`** (`5` featured Resonators + `1` signature weapon) averages **`459.9` pulls** (`90% CI: 311–610`), yielding **`582.8 ± 122.6` *Afterglow Coral*** (`90% CI: 383–788`) — an average shortfall of **`~139` coral** at median (`R1` weapon pulls only add `~40` coral because `5/6` of weapon-banner `4★`s are `4★` weapons giving `3` coral, with no `+30` 50/50-loss bonus).
> - **When `4+1 → 6+1` *does* self-fund:** Losing 50/50s adds both `~54` pulls of `4★` coral and `+45` (`+70` Whale) `5★` coral (`~+93` coral/loss). You hit `≥ 720` coral mainly when you **lose 4–5 of your 50/50s** (`52.1%` / `88.9%` Veteran; `91.7%` / `99.8%` Whale).
> - **Practical rule:** Starting from `0` coral, reaching `6+1` optimally (buying 1 chain + pulling `5+1` when coral < `720`, or buying 2 chains on unlucky runs) averages **`518.7` pulls** (`90% CI: 379–623`). Or if you enter the banner with **`~139` pre-saved coral** (median; `295` coral for 90% confidence), pulling `4+1` lands cleanly at `6+1`.

<details>
<summary><strong>Click to expand Full 4+1 → 6+1 Distribution, Pre-Saved Coral Buffer &amp; 50/50-Loss Breakdown</strong></summary>

#### Coral Earned by `4+1` (`S4R1`: `5` Featured Chars + `1` Sig Weapon, Start Pity `0`, `50/50`, `0` Coral)

| Account Tier | `4+1` Pulls *(90% CI)* | Coral Mean ± SD | Coral **90% CI** *(95% CI)* | **`P(≥ 720)`** *(instant `6+1`)* | **`P(360–719)`** *(`5+1` only)* | **Pre-Saved Coral Needed** *Med (P90)* | **Optimal `6+1` Pulls** *(90% CI)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Veteran** *(all `4★` S6, std `5★` < S6)* | `459.9` *(311–610)* | **`582.8 ± 122.6`** | **`383 – 788`** *(349–825)* | **`13.73%`** | `83.16%` | **`139`** *(295)* | **`518.7`** *(379–623)* |
| **Whale** *(all `4★` + all std `5★` S6)* | `459.8` *(311–610)* | **`645.1 ± 146.8`** | **`406 – 891`** *(364–934)* | **`30.99%`** | `66.72%` | **`77`** *(265)* | **`502.6`** *(378–612)* |
| **Mid** *(only 3 featured `4★` S6)* | `459.9` *(311–610)* | `535.5 ± 113.0` | `352 – 725` *(320–759)* | `5.48%` | `88.67%` | `186` *(330)* | `529.6` *(380–647)* |
| **New** *(no S6 `4★` or std `5★`)* | `459.9` *(311–610)* | `370.9 ± 77.9` | `243 – 501` *(219–522)* | `0.00%` | `55.52%` | `351` *(450)* | `549.9` *(417–704)* |

*(Without the signature weapon — pure `S4` (`4+0`) — Veteran averages `405.8` pulls and `542.2 ± 121.8` coral, with `P(≥ 720) = 7.66%` and optimal S6 = `472.3` pulls.)*

#### Breakdown by Number of 50/50 Losses During `4+1` (`S4R1`)

| 50/50 Losses | Probability | Avg Pulls to `4+1` | Veteran Avg Coral | Veteran `P(≥ 720)` | Whale Avg Coral | Whale `P(≥ 720)` |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `0` losses | `3.11%` | `325.0` | `352.2` | `0.00%` | `352.5` | `0.00%` |
| `1` loss | `15.66%` | `378.5` | `444.1` | `0.00%` | `469.2` | `0.00%` |
| `2` losses | `31.21%` | `432.9` | `536.7` | `0.03%` | `586.6` | `1.19%` |
| `3` losses | `31.20%` | `487.0` | `629.0` | `8.91%` | `703.9` | `42.26%` |
| `4` losses | `15.70%` | `540.8` | **`721.1`** | **`52.05%`** | **`821.2`** | **`91.67%`** |
| `5` losses | `3.11%` | `595.6` | **`814.0`** | **`88.90%`** | **`939.2`** | **`99.77%`** |

</details>

---

## 5. Backing Evidence & Empirical Audit

Every core parameter above was independently audited against **`79,555,026` live limited pulls** (`82.03M` incl. Standard) across two global trackers (`WuWaTracker`: `68,976,369` pulls across 4 Featured Resonator + 4 Weapon banners; `TrackMyPulls`: `10,578,657` limited pulls across all 45 phases through Dec 2026):

| Metric | Theoretical Model (Post-1.0) | Observed (`79.56M` Limited Pulls) | Audit Verdict |
| :--- | :---: | :---: | :--- |
| `5★` Overall Rate (*综合概率*) | **`1.848%`** (`54.10` pulls) | **`1.840%`** (`1.877%` WT Char / `1.747%` WT Wpn / `1.881%` TMP Char) | **Confirmed** *(published `1.8%`)* |
| `4★` Overall Rate (*综合概率*) | **`12.206%`** (`8.19` pulls) | **`12.126%`** (`12.13%` WT / `12.24%` TMP Char / `12.39%` TMP Wpn) | **Confirmed** *(published `12.0%`)* |
| `5★` Soft-Pity Curve (`k = 66–79`) | `+4%` (`66–70`), `+8%` (`71–75`), `+10%` (`76–78`), `100%` (`79`) | Exact kink at `71` (`28.81%` Char / `28.51%` Wpn); `h(76) = 71.47%` on clean pools | **Confirmed** on both Char & Weapon |
| `4★` Soft Pity & `5★ > 4★` Reset | Flat `6.0%` (`1–9`), `100%` (`10`); `5★` resets `p4 → 0` | Zero pull-9 boost (`6.32%` WT / `6.45%` TMP); downward `7.04% → 6.32%` matches `6.91% → 6.23%` | **Confirmed** across `8.65M` `4★` drops |
| Off-Rate `4★` Category Split | **`50%` Resonator / `50%` Weapon** *(both banners)* | **`50.043%`** Char banners (`p = 0.23`) · **`49.853%`** Wpn banners (`2.80M` drops) | **Confirmed** *(rejects uniform `35.5%` by `> 400σ`)* |
| Featured `5★` `50/50` + Guarantee | `66.67%` stationary featured share | **`67.02%`** across `866,278` `5★` drops (`65.11%–67.74%` per banner) | **Confirmed** *(pure `50/50`, no hidden boost)* |

**Four key empirical takeaways:**
1. **Identical `5★` curve on Resonator & Weapon banners (and why tiny `Pity 80` counts appear on `WuWaTracker`):** Pulls `66–75` match `4.8% → 60.8%` to within `~0.1%–0.3%` on both banner types, with the `+4% → +8%` kink hitting pull `71` cleanly. On the 3 cleanest datasets without 6-month carryover misalignment (`Collab 1100001` fresh pity pool, `TrackMyPulls Char+Wpn`, and `WT 100047`; `S76 = 4,830`), `h(76) = 71.47%` matches the Stage-3 `+10%` ramp (`70.8%`, `p = 0.31`) and rejects continuing `+8%` (`68.8%`, `z = +4.01`). `TrackMyPulls` Featured Resonator (`146,985` `5★`s) records **`0`** hits at `Pity 80`, and the fresh-pool Collab banner `1100001` drops `10×` to `4 / 134,987` (`0.003%`), indicating `WuWaTracker`'s `0.014%` (`183 / 1.27M`) `Pity 80` count stems from rare cross-banner import/6-month-cutoff misalignments (~1 in 6,000 accounts). Even under a hypothetical `+8%` cap-80 tail, `E[N]` changes by only `0.0006` pulls (`54.1027` vs. `54.1033`).
2. **Zero `4★` soft pity + smoking-gun proof that `5★` resets `4★`:** Across `8.65M` `4★` drops, conditional hazard slopes monotonically *downward* from `7.04%` (`k=1`) to `6.32%` (`k=9`) with zero jump at pull `9` and `53.6%` landing on pull `10`. That downward slope is the exact mathematical signature of a flat `6.0%` `4★` base rate interrupted by `5★` resets (which censor `Pity 10` more heavily than `Pity 1`, matching our 2D Markov chain's `6.91% → 6.23%`).
3. **Off-rate `4★` drops split `50/50` by category first:** Across `2,803,098` off-rate `4★` drops (`1.87M` on Resonator banners, `932k` on Weapon banners), Resonators and Weapons split `50.0% / 50.0%` regardless of pool size (`8–12` `4★` Resonators vs. `17–20` `4★` Weapons). Thus each off-rate `4★` Resonator drops `2.22×` as often as each `4★` Weapon on Character banners (`1.86%` vs. `0.84%`) and `1.42×` on Weapon banners (`1.45%` vs. `1.02%`), giving exact **`5/6` (`83.33%`)** `4★` Resonators on Character banners and **`1/6` (`16.67%`)** on Weapon banners.
4. **Data hygiene note:** Neither `WuWaTracker` (closed-source since PR #63) nor `TrackMyPulls` exposes multi-player raw pull-log dumps (`astrite.gg` is defunct), so verification uses exact per-pity and per-item integer histograms extracted directly from both trackers.

<details>
<summary><strong>Click to expand Pull-by-Pull Verification Tables (5★ k = 65..80 &amp; 4★ k = 1..10)</strong></summary>

#### A. `5★` Conditional Hazard `h_5(k)` Across `1.46M` `5★` Drops (`k = 65..80`)

| Pull `k` | Model `h_5(k)` | `WuWaTracker` Char (`46.2M`) | `WuWaTracker` Wpn (`22.8M`) | Collab `1100001` *(Fresh Pool)* | `TrackMyPulls` Char (`7.8M`) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 65 | `0.80%` | `1.03%` | `1.16%` | `0.90%` | `1.20%` |
| 66 | `4.80%` | `4.97%` | `5.20%` | `4.78%` | `5.22%` |
| 67 | `8.80%` | `8.86%` | `8.98%` | `8.92%` | `9.41%` |
| 68 | `12.80%` | `12.91%` | `13.13%` | `12.84%` | `13.23%` |
| 69 | `16.80%` | `16.87%` | `16.94%` | `16.87%` | `16.86%` |
| 70 | `20.80%` | `20.84%` | `20.72%` | `20.84%` | `21.00%` |
| **71** *(kink)* | **`28.80%`** | **`28.81%`** | **`28.51%`** | **`28.62%`** | **`29.80%`** |
| 72 | `36.80%` | `36.43%` | `36.70%` | `37.42%` | `35.90%` |
| 73 | `44.80%` | `44.56%` | `44.29%` | `44.60%` | `45.02%` |
| 74 | `52.80%` | `52.59%` | `52.12%` | `52.79%` | `53.17%` |
| 75 | `60.80%` | `59.44%` | `58.69%` | `60.68%` | `60.91%` |
| 76 | `70.80%` | `67.93%` | `67.57%` | **`71.48%`** | **`72.54%`** |
| 77 | `80.80%` | `73.03%` | `69.48%` | `78.72%` | `76.24%` |
| 78 | `90.80%` | `70.16%` | `66.67%` | `87.00%` | `96.36%` |
| 79 | `100.00%` | `170` hits | `102` hits | `9` hits | `4` hits (`100%`) |
| 80 | `0` hits | `120` hits *(carryover noise)* | `63` hits *(carryover noise)* | `4` hits (`0.003%`) | **`0` hits** |

#### B. `4★` Conditional Hazard `h_4(k)` Across `8.65M` `4★` Drops (`k = 1..10`)

| Pull `k` | Exact 2D Markov (`6.0%` + `5★` Reset) | `WuWaTracker` Obs (`7.35M` `4★`s) | `TrackMyPulls` Obs (`1.30M` `4★`s) |
| :---: | :---: | :---: | :---: |
| 1 | `6.91%` | `7.04%` | `7.08%` |
| 2 | `6.84%` | `6.95%` | `7.09%` |
| 3 | `6.76%` | `6.87%` | `6.94%` |
| 4 | `6.69%` | `6.81%` | `6.98%` |
| 5 | `6.60%` | `6.72%` | `6.90%` |
| 6 | `6.52%` | `6.63%` | `6.69%` |
| 7 | `6.43%` | `6.51%` | `6.60%` |
| 8 | `6.33%` | `6.41%` | `6.62%` |
| **9** *(no soft pity)* | **`6.23%`** | **`6.32%`** | **`6.45%`** |
| **10** *(hard pity)* | `100.00%` (`54.14%` PMF) | `100.00%` (`53.60%` PMF) | `100.00%` (`52.96%` PMF) |

</details>

<details>
<summary><strong>Click to expand Sources &amp; References</strong></summary>

- **Official Kuro Games Convene &amp; Coral Rules (CN):** [鸣潮官方唤取详情 — 余波珊瑚与残振珊瑚规则 (`mc.kurogame.com` archive)](https://wiki.bittopup.com/zh-CN/wuthering/news/757)
- **Live Cross-Tracker Global Stats (`79.56M` Limited Pulls):** [WuWaTracker Global Statistics](https://wuwatracker.com/tracker/stats) (`100030`, `100022`, `100029`, `100047`, `1100001`, `200030`, `200025`, `200023`) &amp; [TrackMyPulls WuWa Global Stats](https://trackmypulls.com/en/wuwa/global-stats) (`45` phases, `13.05M` total pulls).
- **Empirical 15M-Pull Baseline (OneBST):** [Breakdown of WuWa Gacha System (`r/WutheringWaves`, `1fw3fsi`)](https://www.reddit.com/r/WutheringWaves/comments/1fw3fsi/breakdown_of_wuwa_gacha_system/) — bias-filtered analysis (`>1,000` pulls per account) establishing the `66–70 (+4%)`, `71–75 (+8%)`, `76–78 (+10%)`, `79 (100%)` piecewise curve and post-1.0 `4★` priority change.
- **Reference Implementation:** [OneBST / GGanalysis (GitHub)](https://github.com/OneBST/GGanalysis) — open-source Markov / convolution gacha probability library.
- **Community Coral Cross-Checks:** [Bahamut — 鳴潮抽卡規劃：珊瑚推算篇 v2.0 (`snA=14182`)](https://forum.gamer.com.tw/C.php?bsn=74934&snA=14182) &amp; [NGA — 满链常驻歪出70余波珊瑚确认 (`tid=45951120`)](https://bbs.nga.cn/read.php?tid=45951120).
- **Pull History &amp; Tracker Architecture:** [WuWaTracker — Pull History &amp; Retention Documentation](https://wuwatracker.com/articles/how-to-fix-wuthering-waves-pull-history-issues) — documents `record_id` Convene URL expiration and 6-month server retention.

</details>
