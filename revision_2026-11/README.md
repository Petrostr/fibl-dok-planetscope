# Revision (November–December 2026)

Code and data for the revised manuscript (Precision Agriculture, major revision, Nov–Dec 2026).
The submitted version is kept unchanged at the repository root and under the git tag `v1.0-submitted`.
What changed and why is listed in [`CHANGELOG.md`](CHANGELOG.md).

## Contents
| Folder | File | What it is |
|---|---|---|
| `data/` | `FIBL_PS_TOAref_2017_2019_v01.csv` | Main dataset: TOA reflectance, daily median composites, inward buffer 0.5 m; 4992 plot-date records (96 plots x 52 dates) |
| `data/` | `FIBL_PS_TOAref_2017_2019_v02*.csv` | Same processing with inward buffers of 0.5, 1.0 and 1.5 m (buffer sensitivity) |
| `data/` | `dok_plot_replicates_v01_2026-11-12.csv` | Replicate of each plot, used for grouped cross-validation |
| `notebooks/` | `FIBL_revision_analysis_v08_RUN_2026-12-13.ipynb` | **Final analysis of the revised manuscript**: full run (QUICK = False) of notebook v08 on 13 Dec 2026, saved with all outputs; reproduces every number, table and figure of the revised manuscript (v10) and the Supplementary Information (v06). v08 computes the permutation test and the bootstrap CI for the mean of the same 20 runs and fits the model over all crops with nested random effects (CHANGELOG) |
| `notebooks/` | `FIBL_revision_analysis_v07_2026-12-10.ipynb` | Previous version, kept for the record. Sections 0-11 = v04, 12-15 = v05, 16-17 = v06, 18 new in v07 |
| `notebooks/` | `FIBL_revision_analysis_v07_RUN_2026-12-11.ipynb` | Full run of notebook v07 on 11 Dec 2026, kept for the record (superseded by v08) |
| `notebooks/` | `FIBL_revision_analysis_v06_2026-12-10.ipynb` | Adds mixed model over all crops and record counts (sections 16-17) |
| `notebooks/` | `FIBL_revision_analysis_v04_2026-11-24_FULLRUN.ipynb` | Full run (QUICK = False) of 24 Nov 2026, saved with its outputs: source of the classification, month-importance, sensitivity and mixed-model numbers in the manuscript |
| `notebooks/` | `FIBL_revision_analysis_v05_2026-11-26.ipynb` | Adds system x month interaction, 95% CIs, fold standard deviations, profiles of other indices (sections 12-14) |
| `notebooks/` | `FIBL_revision_analysis_v03_2026-11-22.ipynb` | Earlier version, kept for the record |
| `notebooks/` | `FIBL_revision_analysis_v02_2026-11-21.ipynb` | Earlier version (main analysis only), kept for the record |
| `gee/` | `GEE_fibl_2026_review_v01.js` | Google Earth Engine script that produced the main dataset |
| `gee/` | `GEE_fibl_2026_review_v02.js` | Same, for the three buffers |
| `gee/` | `fibl_reflectance_coefficients_GEE.js` | Per-scene reflectance coefficients from the Planet metadata |
| `gee/` | `GEE_fibl_pixel_count_check_v01_2026-12-11.js` | Check of the pixel count per plot (grid cells vs native pixels; CHANGELOG item 15) |
| `code/` | `svm_vs_rf_v01_2026-11-22.py` | Stand-alone SVM check (same as notebook v03, section 7e) |
| `code/` | `gc_cumulative_cuts_v02_2026-11-22.py` | Stand-alone grass-clover analysis by cutting period (notebook v03, section 7f) |
| `code/` | `reproduce_submitted_84_4_and_gapfill_bug.py` | Reproduces the submitted 84.4% result and shows the effect of the gap-filling error |
| `results/` | `results_v04_2026-11-24_1034_FULL/` | Output tables and figures of the full run of notebook v04 |
| `results/` | `results_v05_2026-11-26_1633_FULL/` | Output of sections 12-14 (notebook v05): interaction test, CIs, fold SD, Supplementary Figures S1-S4 |
| `results/` | `results_v06_2026-12-10/` | Output of sections 16-17 (notebook v06): mixed model over all crops (Table 6, row "All crops"), sample sizes per crop (Supplementary Table S5) |
| `results/` | `results_v07_2026-12-10/` | Output of section 18 (notebook v07): Jeffries-Matusita distance between systems (Supplementary Table S6) |
| `results/` | `run_2026-12-11_FULL/` | All outputs of the full run of notebook v07 on 11 Dec 2026, kept for the record |
| `results/` | `run_2026-12-13_v08_FINAL/` | **All outputs of the final run of notebook v08 on 13 Dec 2026** (four subfolders; see the README in the folder for which file gives which table) |

The GEE scripts read the PlanetScope scenes and plot polygons from the authors' Earth Engine assets, which are not public (Planet licence); they document the processing exactly.

## Run the analysis
```bash
pip install -r requirements.txt
cd notebooks
jupyter notebook FIBL_revision_analysis_v08_RUN_2026-12-13.ipynb
```
Copy the CSVs from `data/` next to the notebook, or change `DATA` and `BUFFER_FILES` in the first code cell.
The notebook can also download the CSVs from this branch itself (cell "Download the data from GitHub"). `QUICK = True` gives a check run; `QUICK = False` (20 runs, 199 permutations, 20 runs per permutation) reproduces the numbers of the manuscript and takes several hours on Google Colab.
