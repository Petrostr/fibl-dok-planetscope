<p align="center">
  <a href="https://www.survey.ntua.gr/en/departments-and-laboratories/department-of-topography/laboratory-of-remote-sensisng">
    <img src="assets/logo_rslab_ntua.png" height="90" alt="Remote Sensing Laboratory, National Technical University of Athens">
  </a>
</p>

<p align="center">
  <a href="https://www.survey.ntua.gr/en/departments-and-laboratories/department-of-topography/laboratory-of-remote-sensisng">Remote Sensing Laboratory</a> ·
  School of Rural, Surveying and Geoinformatics Engineering ·
  National Technical University of Athens
</p>

<p align="center">
  <a href="https://orcid.org/0009-0002-5954-1162"><img src="https://img.shields.io/badge/ORCID-P._Stratis-a6ce39" alt="ORCID P. Stratis"></a>
  <a href="https://orcid.org/0000-0002-5420-0900"><img src="https://img.shields.io/badge/ORCID-P._Kolokoussis-a6ce39" alt="ORCID P. Kolokoussis"></a>
  <a href="https://orcid.org/0000-0003-1699-6714"><img src="https://img.shields.io/badge/ORCID-V._Andronis-a6ce39" alt="ORCID V. Andronis"></a>
  <a href="https://orcid.org/0000-0001-8730-6245"><img src="https://img.shields.io/badge/ORCID-K._Karantzalos-a6ce39" alt="ORCID K. Karantzalos"></a>
  <a href="https://orcid.org/0000-0002-9757-3600"><img src="https://img.shields.io/badge/ORCID-D._Argialas-a6ce39" alt="ORCID D. Argialas"></a>
  <br>
  <a href="https://colab.research.google.com/github/Petrostr/fibl-dok-planetscope/blob/revision-2026-11/revision_2026-11/notebooks/FIBL_revision_analysis_v08_RUN_2026-12-13.ipynb"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open in Colab"></a>
</p>

<table>
  <tr>
    <td width="33%"><img src="assets/dok_photo_1.jpg" alt="General view of the DOK trial"></td>
    <td width="33%"><img src="assets/dok_photo_2.jpg" alt="Potatoes in the DOK trial"></td>
    <td width="33%"><img src="assets/dok_photo_3.jpg" alt="Winter wheat in the DOK trial"></td>
  </tr>
</table>
<p align="center"><sub>The <a href="https://www.fibl.org/en/locations/switzerland/departments/soil-sciences/bw-projekte/dok-trial">FiBL DOK long-term trial</a> near Therwil, Switzerland, field visit on 17 June 2026: general view, potatoes and winter wheat. Photos: Petros Stratis.</sub></p>

<p align="center">
  <img src="assets/dok_study_area_map.jpg" width="90%" alt="Study area: location of the FiBL DOK trial and its 96 plots by farming system">
</p>
<p align="center"><sub>Study area: (a) location of the FiBL DOK trial west of Therwil, Basel-Landschaft, Switzerland; (b) the 96 plots coloured by farming system. Base maps: (a) &copy; OpenStreetMap contributors; (b) SWISSIMAGE &copy; swisstopo. Plot boundaries digitised for this study.</sub></p>

# FiBL DOK PlanetScope Farming-System Classification

Code and data accompanying:

> Stratis, P., Kolokoussis, P., Andronis, V., Karantzalos, K., Argialas, D. (2026). *Remote Sensing Detection of Management-Related Spectral Patterns in a Long-Term Organic, Biodynamic and Conventional Farming Systems Experiment Using PlanetScope Time Series.* *Precision Agriculture* (Springer), PANGEOS special issue; revised manuscript (December 2026). The revised analysis is in [`revision_2026-11/`](revision_2026-11/).

## Overview

This repository contains the plot-level multi-temporal PlanetScope vegetation-index dataset and the analysis notebook used to evaluate whether biodynamic, organic, and conventional farming systems can be distinguished in the FiBL DOK long-term trial (Therwil, Switzerland) using four-band PlanetScope imagery (2017–2019).

The workflow covers:

- Loading and cleaning the plot-level vegetation index dataset (NDVI, GNDVI, EVI, SAVI, MSAVI; mean, standard deviation, valid pixel count)
- Crop-type classification baseline (season-long vs. monthly phenological features)
- Kruskal–Wallis non-parametric separability testing by treatment class and crop type
- Temporal NDVI profile analysis by farming system (2017–2019)
- Within-plot spectral heterogeneity analysis
- Random Forest and SVM classification of farming systems (5-class and organic-based vs. input-based 2-class grouping), using Leave-One-Group-Out cross-validation with plot identifier as the grouping variable
- Crop-specific phenological window optimization

PlanetScope image acquisition, cloud/quality masking (UDM2), and vegetation index calculation were performed upstream in Google Earth Engine; this repository covers the downstream plot-level statistical and machine-learning analysis in Python.

## Repository structure

```
.
├── data/
│   └── FIBL_PlanetScope_2017_2019_WITH_CROPS.csv   # plot-level vegetation index dataset (5403 records, 96 plots)
├── notebooks/
│   └── fibl_dok_classification.ipynb               # full analysis workflow
├── requirements.txt
├── LICENSE
└── README.md
```

## Data

`data/FIBL_PlanetScope_2017_2019_WITH_CROPS.csv` contains 5403 plot-level records across the 96 DOK experimental plots, February 2017 – September 2019, after compositing and quality filtering (minimum 3 valid pixels per plot). Key columns:

| Column | Description |
|---|---|
| `dok_plot_id`, `plot_id` | Plot identifiers |
| `system_class` | Farming system treatment (e.g. CONTROL, BIODYN, BIOORG, CONFYM, CONMIN) |
| `image_date`, `image_year` | PlanetScope acquisition date and year |
| `crop_type` | Crop grown in that plot for the given rotation year |
| `NDVI_mean`, `NDVI_stdDev`, `NDVI_count` | Plot-level NDVI statistics (analogous columns for GNDVI, EVI, SAVI, MSAVI) |

Access to the underlying FiBL DOK experimental design and plot metadata is subject to the data use conditions of the Research Institute of Organic Agriculture (FiBL); this CSV contains only the derived PlanetScope vegetation-index features used in the analysis.

## Usage

```bash
git clone https://github.com/<your-username>/fibl-dok-planetscope.git
cd fibl-dok-planetscope
pip install -r requirements.txt
jupyter notebook notebooks/fibl_dok_classification.ipynb
```

The notebook expects the CSV at `data/FIBL_PlanetScope_2017_2019_WITH_CROPS.csv` (update the path at the top of the notebook if running outside this repo structure, e.g. in Google Colab where the original development was done).

## Citation

If you use this code or data, please cite the manuscript above.

## Contact

Petros Stratis — stratisaua@mail.ntua.gr
Remote Sensing Laboratory, School of Rural, Surveying and Geoinformatics Engineering, National Technical University of Athens

## Funding and acknowledgements

<p>
  <a href="https://www.survey.ntua.gr/en/departments-and-laboratories/department-of-topography/laboratory-of-remote-sensisng"><img src="assets/logo_rslab_ntua.png" height="60" alt="Remote Sensing Laboratory, NTUA"></a>
  &nbsp;&nbsp;&nbsp;
  <img src="assets/logo_hfri.jpeg" height="60" alt="Hellenic Foundation for Research and Innovation (H.F.R.I.)">
</p>

This research was supported by the Hellenic Foundation for Research and Innovation (H.F.R.I.) under the 4th Call for H.F.R.I. PhD Fellowships (Fellowship Number: 011270).

The authors acknowledge the Research Institute of Organic Agriculture FiBL for the availability of information related to the [DOK long-term experiment](https://www.fibl.org/en/locations/switzerland/departments/soil-sciences/bw-projekte/dok-trial).