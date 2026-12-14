# Final analysis run, notebook v08 (13 Dec 2026)

Outputs of the full run of `FIBL_revision_analysis_v08_RUN_2026-12-13.ipynb` (in `../../notebooks/`). These are the numbers of the revised manuscript (v10) and the Supplementary Information (v06).

## Run settings

| | |
|---|---|
| Run at | 2026-12-13 06:42 UTC (Google Colab, CPU) |
| Mode | FULL: 20 Random Forest runs (seeds), 199 permutations, 20 runs per permutation, 2000 bootstrap resamples |
| Data | `FIBL_PS_TOAref_2017_2019_v01.csv` (4992 plot-date records, 96 plots, 52 dates) |
| Software | Python 3.13.18, scikit-learn 1.6.1, statsmodels 0.15.0 |
| Self-checks (section 3b) | all pass |

A first full run on 12 Dec 2026 gave identical results; the run was repeated to save the notebook with its outputs.

## Folders

The folder names (v05, v06, v07) show in which notebook version each section was added; all four folders come from this one run.

### `results_2026-12-13_0621_FULL` (main results)

| File | Content | Manuscript |
|---|---|---|
| `classification.csv` | Balanced accuracy, 95% CI and permutation p, 3 tasks x 6 crops | Table 7 |
| `lmm_global.csv` | Mixed model per crop: system effect (LR test, FDR) | Table 6 |
| `lmm_pairwise.csv` | Mixed model per crop: system contrasts (Holm) | Table 6 |
| `month_importance.csv`, `fig_month_importance.png` | Importance of each month (organic vs CONFYM) | Figure 6 |
| `confusion_5class_pooled.csv`, `fig_confusion_5class.png` | Pooled five-class confusion matrix | Figure 5 |
| `fig_profiles.png` | NDVI temporal profiles by system | Figure 4 |
| `heterogeneity.csv` | Within-plot NDVI standard deviation by system | Results |
| `centred.csv` | Date-centred NDVI (sensitivity) | Results |
| `other_indices.csv`, `tableS1_indices.csv` | GNDVI, SAVI, MSAVI, EVI | Table S1 |
| `buffer.csv` | Inward buffers of 0.5, 1.0 and 1.5 m | Results |
| `svm_vs_rf.csv`, `tableS2_svm.csv` | Support vector machine check | Table S2 |
| `grassclover_cuts.csv` | Grass-clover by cutting period (exploratory) | Results |

### `results_v05_2026-12-13_0639_FULL`

| File | Content | Manuscript |
|---|---|---|
| `lmm_interaction.csv` | System x month interaction per crop | Table 6 |
| `lmm_ci.csv` | System contrasts with 95% CI per crop | Table 6 |
| `fold_ba.csv` | Balanced accuracy per validation fold | Table S3 |
| `figS_profiles_*.png` | Temporal profiles of the other indices | Figures S1-S4 |

### `results_v06_2026-12-13_0640`

| File | Content | Manuscript |
|---|---|---|
| `lmm_all_crops.csv` | Mixed model over all crops (random intercepts for plot and plot-year within plot) | Table 6, row "All crops" |
| `tableS5_crop_samples.csv` | Plot-years and observations per crop | Table S5 |

### `results_v07_2026-12-13_0642`

| File | Content | Manuscript |
|---|---|---|
| `jm_max_month.csv` | Jeffries-Matusita distance, best month, permutation p (Holm) | Table S6 |
| `jm_by_month.csv` | Jeffries-Matusita distance per month | Table S6 |

## Note on record counts

Section 17 of the notebook prints 5472 plot-scene records before daily compositing (57 scenes x 96 plots). One of the three scenes of 15 October 2017 covers only 24 plots (checked in Google Earth Engine), so the actual number is 5400. After daily compositing there are 4992 plot-date records. The 15 October 2017 date lies outside all crop windows.
