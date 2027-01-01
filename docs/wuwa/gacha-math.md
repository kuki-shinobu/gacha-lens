# Wuthering Waves (*鸣潮*) — Gacha Probability Math & Backing Evidence

> **Scope:** Standalone mathematical specification and empirical backing evidence for **Wuthering Waves (*鸣潮*)** (post-1.0 Convene mechanics). Built independently around WuWa's own rules and 15M-pull empirical reverse-engineering. See [US USD Shop & Pack Value Analysis](./usd-value.md) for Lunite top-up tiers, recurring bundles, and debut-USD vs. Astrite accessory pricing in `$/pull`.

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

Exact 1,000,000-trial post-1.0 2D Markov simulation (start pity `0`, `50/50`, uniform off-rate `4★` pool `~35.5%` Resonators / `64.5%` Weapons):

| Account Tier / Banner | Mean Coral / Pull | **1 Chain (`360`)** Mean *(90% CI)* | **2 Chains (`720`)** Mean ± SD | **2 Chains (`720`)** Median | **80% CI** *(P10–P90)* | **90% CI** *(P5–P95)* | **95% CI** *(P2.5–P97.5)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Veteran** *(all `4★` S6, std `5★` < S6)* | **`1.31`** | `283` *(236–330)* | **`558.4 ± 38.9`** | `559` | `509 – 608` | **`494 – 622`** | `482 – 634` |
| **Whale** *(all `4★` & all std `5★` S6)* | **`1.46`** | `254` *(201–311)* | **`500.8 ± 47.2`** | `500` | `441 – 562` | **`425 – 580`** | `411 – 595` |
| **Mid** *(only 3 featured `4★` S6)* | `1.24` | `300` *(250–349)* | `591.1 ± 41.1` | `591` | `538 – 643` | `523 – 658` | `510 – 671` |
| **New** *(no S6 `4★` or std `5★`)* | `0.83` | `444` *(363–523)* | `879.0 ± 67.0` | `879` | `793 – 964` | `768 – 989` | `746 – 1,010` |
| **Weapon Convene** *(all `4★` S6)* | `0.72` | `513` *(454–569)* | `1,016.0 ± 49.2` | `1,017` | `952 – 1,078` | `934 – 1,095` | `917 – 1,110` |

### 4.2 Testing the "`4+1` (`S4R1`) → Buy 2 Chains → `6+1` (`S6R1`)" Hypothesis

> [!IMPORTANT]
> **Verdict: Still disproved on average starting from `0` coral — even including the signature weapon (`4+1`), pulling `4+1` falls short of `720` coral `89.0%` of the time for a Veteran (and `72.4%` even for a Whale).**
> - Pulling **`4+1`** (`5` featured Resonators + `1` signature weapon) averages **`459.9` pulls** (`90% CI: 311–610`), yielding **`569.0 ± 119.9` *Afterglow Coral*** (`90% CI: 374–770`) — an average shortfall of **`~153` coral** at median (`R1` weapon pulls only add `~39` coral because `2/3` of weapon-banner `4★`s are `4★` weapons giving `3` coral, with no `+30` 50/50-loss bonus).
> - **When `4+1 → 6+1` *does* self-fund:** Losing 50/50s adds both `~54` pulls of `4★` coral and `+45` (`+70` Whale) `5★` coral (`~+91` coral/loss). You hit `≥ 720` coral mainly when you **lose 4–5 of your 50/50s** (`43.2%` / `84.9%` Veteran; `88.6%` / `99.6%` Whale).
> - **Practical rule:** Starting from `0` coral, reaching `6+1` optimally (buying 1 chain + pulling `5+1` when coral < `720`, or buying 2 chains on unlucky runs) averages **`522.1` pulls** (`90% CI: 379–630`). Or if you enter the banner with **`~153` pre-saved coral** (median; `306` coral for 90% confidence), pulling `4+1` lands cleanly at `6+1`.

<details>
<summary><strong>Click to expand Full 4+1 → 6+1 Distribution, Pre-Saved Coral Buffer & 50/50-Loss Breakdown</strong></summary>

#### Coral Earned by `4+1` (`S4R1`: `5` Featured Chars + `1` Sig Weapon, Start Pity `0`, `50/50`, `0` Coral)

| Account Tier | `4+1` Pulls *(90% CI)* | Coral Mean ± SD | Coral **90% CI** *(95% CI)* | **`P(≥ 720)`** *(instant `6+1`)* | **`P(360–719)`** *(`5+1` only)* | **Pre-Saved Coral Needed** *Med (P90)* | **Optimal `6+1` Pulls** *(90% CI)* |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Veteran** *(all `4★` S6, std `5★` < S6)* | `459.9` *(311–610)* | **`569.0 ± 119.9`** | **`374 – 770`** *(341–807)* | **`10.95%`** | `85.32%` | **`153`** *(306)* | **`522.1`** *(379–630)* |
| **Whale** *(all `4★` + all std `5★` S6)* | `459.9` *(311–610)* | **`631.6 ± 144.4`** | **`396 – 873`** *(356–916)* | **`27.62%`** | `69.69%` | **`90`** *(275)* | **`505.7`** *(378–614)* |
| **Mid** *(only 3 featured `4★` S6)* | `459.9` *(311–610)* | `535.4 ± 113.0` | `352 – 725` *(320–759)* | `5.49%` | `88.66%` | `186` *(330)* | `529.6` *(380–648)* |
| **New** *(no S6 `4★` or std `5★`)* | `459.9` *(311–610)* | `370.9 ± 77.8` | `243 – 501` *(222–522)* | `0.00%` | `55.42%` | `351` *(450)* | `549.9` *(417–704)* |
| *Sensitivity: Veteran w/ 50/50 off-rate `4★`* | `459.9` *(311–610)* | `582.8 ± 122.5` | `384 – 788` *(350–825)* | `13.71%` | `83.19%` | `139` *(295)* | `518.7` *(379–623)* |

*(Without the signature weapon — pure `S4` (`4+0`) — Veteran averages `405.7` pulls and `530.0` coral, with `P(≥ 720) = 5.93%` and optimal S6 = `474.7` pulls.)*

#### Breakdown by Number of 50/50 Losses During `4+1` (`S4R1`)

| 50/50 Losses | Probability | Avg Pulls to `4+1` | Veteran Avg Coral | Veteran `P(≥ 720)` | Whale Avg Coral | Whale `P(≥ 720)` |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `0` losses | `3.12%` | `324.7` | `342.4` | `0.00%` | `342.4` | `0.00%` |
| `1` loss | `15.67%` | `378.6` | `433.0` | `0.00%` | `457.8` | `0.00%` |
| `2` losses | `31.24%` | `432.9` | `523.7` | `0.01%` | `573.6` | `0.44%` |
| `3` losses | `31.23%` | `487.0` | `614.4` | `4.93%` | `689.5` | `33.61%` |
| `4` losses | `15.60%` | `541.1` | `705.2` | **`43.16%`** | **`805.0`** | **`88.62%`** |
| `5` losses | `3.15%` | `594.8` | **`795.8`** | **`84.89%`** | **`921.3`** | **`99.60%`** |

</details>

---

## 5. Backing Evidence & Empirical Audit

| Metric | Empirical Model (Post-1.0) | Official Published Rate | Backing Evidence |
| :--- | :---: | :---: | :--- |
| `5★` Overall Rate (*综合概率*) | `1.848%` (`54.10` pulls) | `1.8%` | OneBST analysis of ~15M WuWaTracker pulls (v1.0–1.2, filtered `N > 1,000` pulls/account) |
| `4★` Overall Rate (*综合概率*) | `12.21%` (`8.19` pulls) | `12.0%` | Same 15M-pull WuWaTracker audit confirming post-1.0 `5★ > 4★` priority & reset |
| Featured `5★` Resonator Mean | `81.15` pulls | — | Exact $1.5 \times 54.1027$; matches WuWaTracker global averages (`~81`) |
| Featured `5★` Weapon Mean | `54.10` pulls | — | Exact $1.0 \times 54.1027$ (`100%` guaranteed featured) |
| *Afterglow Coral (余波珊瑚)* Drop Rules | `15/40` (`+30` loss), `3/8` (`4★`), `15/3` (wpn) | Official Convene text | Kuro Games CN official Convene details (`mc.kurogame.com`), NGA (`tid=45951120`), Bahamut (`snA=14182`) |

<details>
<summary><strong>Click to expand Sources & References</strong></summary>

- **Official Kuro Games Convene & Coral Rules (CN):** [鸣潮官方唤取详情 — 余波珊瑚与残振珊瑚规则 (`mc.kurogame.com` archive)](https://wiki.bittopup.com/zh-CN/wuthering/news/757)
- **Empirical 15M-Pull Reverse-Engineering (OneBST):** [Breakdown of WuWa Gacha System (`r/WutheringWaves`, `1fw3fsi`)](https://www.reddit.com/r/WutheringWaves/comments/1fw3fsi/breakdown_of_wuwa_gacha_system/) — bias-filtered analysis (`>1,000` pulls per account) establishing the `66–70 (+4%)`, `71–75 (+8%)`, `76–78 (+10%)`, `79 (100%)` piecewise curve and post-1.0 `4★` priority change.
- **Reference Implementation:** [OneBST / GGanalysis (GitHub)](https://github.com/OneBST/GGanalysis) — open-source Markov / convolution gacha probability library.
- **Community Coral Cross-Checks:** [Bahamut — 鳴潮抽卡規劃：珊瑚推算篇 v2.0 (`snA=14182`)](https://forum.gamer.com.tw/C.php?bsn=74934&snA=14182) & [NGA — 满链常驻歪出70余波珊瑚确认 (`tid=45951120`)](https://bbs.nga.cn/read.php?tid=45951120).
- **Pull History & Tracker Architecture:** [WuWaTracker — Pull History & Retention Documentation](https://wuwatracker.com/articles/how-to-fix-wuthering-waves-pull-history-issues) — documents `record_id` Convene URL expiration and 6-month server retention.

</details>
