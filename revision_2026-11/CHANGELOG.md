# Changelog: submitted version (v1.0-submitted, 30 June 2026) -> revision (Nov–Dec 2026)

## Corrections of errors in the submitted analysis
1. **Radiometric level.** The PlanetScope AnalyticMS products are top-of-atmosphere radiance. The submitted processing applied a fixed surface-reflectance scale factor. The revision converts each scene to TOA reflectance with its own `reflectanceCoefficient` from the Planet metadata (no atmospheric correction).
2. **Same-day duplicates.** The submitted dataset had 5403 records, including 411 duplicate plot-date records from dates with 2-3 scenes. The revision uses daily median composites: 4992 records (96 plots x 52 dates).
3. **Treatment coding.** CONMIN (mineral fertiliser) had been coded together with the unfertilised control. The revision codes five classes: BIODYN, BIOORG, CONFYM, CONMIN, NOFERT.
4. **Gap filling.** Missing values in the classification features had been filled across neighbouring plots. The revision interpolates only along the time series of the same plot.

## Changes of method (reviewer requests)
5. Kruskal-Wallis tests on plot-date samples -> linear mixed-effects models per crop (NDVI ~ system + date + replicate, random intercept per plot-year); LR test with Benjamini-Hochberg adjustment across crops; Holm-adjusted pairwise contrasts.
6. Cross-validation grouped by plot -> leave one replicate x year out.
7. Phenological windows chosen by accuracy -> windows fixed in advance from crop phenology; month-wise permutation importance.
8. Single run -> 20 runs, bootstrap 95% CI over groups, permutation test (199).
9. Three classification tasks reported side by side: five classes; organic vs CONFYM; organic vs CONFYM + CONMIN.
10. Random Forest as main classifier (300 trees, sqrt(p) features, balanced class weights, not tuned). SVM re-run on the corrected data as a check (RBF, C=1, gamma default, standardised features, balanced weights, not tuned): same pattern, slightly lower accuracy (Supplementary Table S2).
11. Sensitivity analyses: other indices (GNDVI, SAVI, MSAVI, EVI), plot buffers 0.5/1.0/1.5 m, date-centred NDVI.
12. Exploratory (defined after the main results): grass-clover from the start of the season to the 1st and 2nd apparent cut. Organic vs CONFYM was separable only in grass-clover 1 from the start of the season to the 1st cut (balanced accuracy 0.69, p = 0.03), not in the other three periods (0.48-0.68, p >= 0.06). Given the four periods examined, this single result is not interpreted as reliable separation.
13. Mixed models extended (Dec 2026): system x month interaction per crop; 95% Wald confidence intervals for the contrasts; one model over all crops with crop-specific date effects; Jeffries-Matusita distance between systems per crop (sample = plot-year, monthly mean NDVI, permutation test with 9999 permutations within replicate x year).
14. Uncertainty of classification: standard deviation and range of balanced accuracy across the validation folds, in addition to the bootstrap 95% CI.
15. Description of the pixel count (Dec 2026). The count reported per plot (20 to 26, median 24) is the number of 3 m grid cells that overlap the buffered plot, including partially covered cells: the daily median composite has no native projection, so the plot statistics were computed on a 3 m grid in geographic coordinates as area-weighted means. This corresponds to about nine native PlanetScope pixels per buffered plot (about 79 m2). Checked in Google Earth Engine (`gee/GEE_fibl_pixel_count_check_v01_2026-12-11.js`): on the native grid the plot means differ by about 0.3%. The UDM2 mask removed no pixel over the plots on any date. Only the description in the manuscript was corrected; data and results are unchanged.

## Notebook versions
- v01 (21 Nov 2026): revised analysis.
- v02 (21 Nov 2026): same results; adds version history, change table and run log.
- v03 (22 Nov 2026): same results for sections 1-7d; adds GEE processing description, SVM check, grass-clover by cutting period, figures and supplementary tables.
- v04 (24 Nov 2026): housekeeping only, no change in any analysis (QUICK = False by default, Google Drive cell, run log, download cell). Full run saved with outputs (`v04_2026-11-24_FULLRUN`); its tables are in `results/results_v04_2026-11-24_1034_FULL/`.
- v05 (26 Nov 2026): adds system x month interaction test and 95% confidence intervals for the mixed models (reviewer 1), standard deviation of balanced accuracy across validation folds (reviewer 2), temporal profiles of the other four indices (Supplementary Figures S1-S4). Sections 0-11 unchanged.
- v06 (10 Dec 2026): adds one mixed model over all crops together (Table 6, row "All crops": system effect LR = 116.29, df = 4, p < 0.001; system x crop LR = 11.92, df = 20, p = 0.92) and the record counts before (5472 plot-scene records) and after (4992 plot-date records) daily compositing, with sample sizes per crop (Supplementary Table S5). Sections 0-15 unchanged.
- v07 (10 Dec 2026): adds section 18, Jeffries-Matusita distance between farming systems (Supplementary Table S6): organic vs CONFYM JM 0.60, 0.23, 0.85 and 0.29 in winter wheat 1, winter wheat 2, soybeans and potatoes (Holm-adjusted permutation p <= 0.033), not significant in grass-clover; BIODYN vs BIOORG not separable except marginally in winter wheat 1. Sections 0-17 unchanged.
- Full run of v07 (11 Dec 2026): notebook saved with all outputs (`notebooks/FIBL_revision_analysis_v07_RUN_2026-12-11.ipynb`); tables and figures in `results/run_2026-12-11_FULL/`. Every number, table and figure of the manuscript and the Supplementary Information is reproduced. Run log: QUICK = False (20 seeds, 199 permutations, 2000 bootstrap resamples); Python 3.13.18, scikit-learn 1.6.1, statsmodels 0.15.0; data `FIBL_PS_TOAref_2017_2019_v01.csv`.

## Effect on the main results
The submitted headline of 84.4% is not reproduced. With the corrected data and methods: organic vs CONFYM balanced accuracy 0.69-0.81 in the arable crops (p = 0.005), 0.53 in grass-clover 1 (not significant) and 0.66 in grass-clover 2 (p = 0.045); five classes 0.39-0.52 (chance 0.20).
