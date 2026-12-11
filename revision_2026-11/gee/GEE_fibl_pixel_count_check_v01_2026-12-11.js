// =====================================================
// FiBL DOK - PlanetScope - pixel-count check v01 (2026-12-11)
// Purpose: explain the "valid pixel count" of the plot-level dataset
// (FIBL_PS_TOAref_2017_2019_v01.csv, produced by GEE_fibl_2026_review_v01.js).
//
// Result of the check (run 10 Dec 2026, first plot of the asset):
//   A. plot area 103 m2; after the 0.5 m inward buffer 78.8 m2 (5 m x 20 m plots)
//   B. native projection EPSG:32632, 3 m pixels
//   C. the daily median composite has no native projection (default WGS84),
//      so reduceRegions with scale: 3 works on a 3 m grid in geographic
//      coordinates instead of the native PlanetScope grid
//   E. pixels with their centre inside the buffered plot: 9 (native grid)
//   F. count of the combined reducer used in the export (mean + stdDev + count):
//      23 on the composite grid (= the value in the CSV for this plot),
//      20 on the native grid. With a weighted mean, the count includes every
//      grid cell that overlaps the plot, also partially covered cells.
//      Band means: 6646.5 (composite grid) vs 6629.2 (native grid), 0.26%.
//   D. UDM2 of a 2017 scene: all pixels over the plots are clear; in the CSV
//      every plot has the same count on all dates (no pixel was masked).
// Conclusion: the "20 to 26 valid pixels (median 24)" are grid cells that
// overlap the buffered plot, about nine native pixels; the plot means are
// area-weighted and practically unchanged. Only the description in the
// manuscript was corrected (revision v09, 10 Dec 2026).
// =====================================================

var plots = ee.FeatureCollection('projects/polar-plate-334604/assets/fibl_dok_plots');
var f  = ee.Feature(plots.first());
var fb = ee.Feature(f.geometry().buffer(-0.5));

// A. Plot area
print('A1 area raw (m2):', f.geometry().area(1));
print('A2 area buffered -0.5 m (m2):', fb.geometry().area(1));

// B. Native projection of one scene
var img = ee.Image('projects/polar-plate-334604/assets/planetscope_2016_2019/20180616_095337_1011_3B_AnalyticMS_clip').select(0);
print('B1 native crs:', img.projection().crs());
print('B2 native scale (m):', img.projection().nominalScale());

// C. Projection of a composite, as in the daily median composite of the export script
var comp = ee.ImageCollection([img]).median();
print('C1 composite projection scale (m):', comp.projection().nominalScale());

// D. UDM2 of a 2017 scene: histogram of the clear band over all plots
var u = ee.Image('projects/polar-plate-334604/assets/planetscope_2016_2019/20170611_093720_103d_3B_udm2_clip');
print('D1 UDM2 2017 bands:', u.bandNames());
print('D2 UDM2 2017 clear-band histogram:', ee.Dictionary(u.select('b1').reduceRegion({
  reducer: ee.Reducer.frequencyHistogram(), geometry: plots.geometry(), scale: 3}).get('b1')));

// E. Simple counts (pixel centres inside the buffered plot)
print('E1 count, native grid   :', img.reduceRegion({reducer: ee.Reducer.count(), geometry: fb.geometry(), scale: 3}).values());
print('E2 count, composite grid:', comp.reduceRegion({reducer: ee.Reducer.count(), geometry: fb.geometry(), scale: 3}).values());

// F. Same combined reducer as the export script
var plotReducer = ee.Reducer.mean().combine({reducer2: ee.Reducer.stdDev(), sharedInputs: true})
                                   .combine({reducer2: ee.Reducer.count(), sharedInputs: true});
print('F1 combined reducer, composite grid:', comp.reduceRegion({reducer: plotReducer, geometry: fb.geometry(), scale: 3}));
print('F2 combined reducer, native grid   :', img.reduceRegion({reducer: plotReducer, geometry: fb.geometry(), scale: 3}));

Map.centerObject(fb, 20);
Map.addLayer(img, {min: 0, max: 3000}, 'scene band 1');
Map.addLayer(ee.FeatureCollection([f]).style({color: 'yellow', fillColor: '00000000'}), {}, 'plot');
Map.addLayer(ee.FeatureCollection([fb]).style({color: 'red', fillColor: '00000000'}), {}, 'plot -0.5 m');
