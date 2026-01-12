var wms_layers = [];

var format_jalanDesacalaca_0 = new ol.format.GeoJSON();
var features_jalanDesacalaca_0 = format_jalanDesacalaca_0.readFeatures(json_jalanDesacalaca_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanDesacalaca_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanDesacalaca_0.addFeatures(features_jalanDesacalaca_0);
var lyr_jalanDesacalaca_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanDesacalaca_0, 
                style: style_jalanDesacalaca_0,
                popuplayertitle: 'jalan Desa calaca',
                interactive: true,
                title: '<img src="styles/legend/jalanDesacalaca_0.png" /> jalan Desa calaca'
            });
var format_DesaIndonesia_1 = new ol.format.GeoJSON();
var features_DesaIndonesia_1 = format_DesaIndonesia_1.readFeatures(json_DesaIndonesia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_1.addFeatures(features_DesaIndonesia_1);
var lyr_DesaIndonesia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_1, 
                style: style_DesaIndonesia_1,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_1.png" /> Desa Indonesia'
            });
var format_jalanProtokol_2 = new ol.format.GeoJSON();
var features_jalanProtokol_2 = format_jalanProtokol_2.readFeatures(json_jalanProtokol_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalanProtokol_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalanProtokol_2.addFeatures(features_jalanProtokol_2);
var lyr_jalanProtokol_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalanProtokol_2, 
                style: style_jalanProtokol_2,
                popuplayertitle: 'jalan Protokol',
                interactive: true,
                title: '<img src="styles/legend/jalanProtokol_2.png" /> jalan Protokol'
            });
var format_tempat_3 = new ol.format.GeoJSON();
var features_tempat_3 = format_tempat_3.readFeatures(json_tempat_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tempat_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tempat_3.addFeatures(features_tempat_3);
var lyr_tempat_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tempat_3, 
                style: style_tempat_3,
                popuplayertitle: 'tempat',
                interactive: true,
                title: '<img src="styles/legend/tempat_3.png" /> tempat'
            });
var format_Bangunan_4 = new ol.format.GeoJSON();
var features_Bangunan_4 = format_Bangunan_4.readFeatures(json_Bangunan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunan_4.addFeatures(features_Bangunan_4);
var lyr_Bangunan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunan_4, 
                style: style_Bangunan_4,
                popuplayertitle: 'Bangunan',
                interactive: true,
                title: '<img src="styles/legend/Bangunan_4.png" /> Bangunan'
            });

lyr_jalanDesacalaca_0.setVisible(true);lyr_DesaIndonesia_1.setVisible(true);lyr_jalanProtokol_2.setVisible(true);lyr_tempat_3.setVisible(true);lyr_Bangunan_4.setVisible(true);
var layersList = [lyr_jalanDesacalaca_0,lyr_DesaIndonesia_1,lyr_jalanProtokol_2,lyr_tempat_3,lyr_Bangunan_4];
lyr_jalanDesacalaca_0.set('fieldAliases', {'id': 'id', 'Nama_JLN': 'Nama_JLN', });
lyr_DesaIndonesia_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalanProtokol_2.set('fieldAliases', {'id': 'id', });
lyr_tempat_3.set('fieldAliases', {'id': 'id', 'Nama_TMPT': 'Nama_TMPT', });
lyr_Bangunan_4.set('fieldAliases', {'id': 'id', 'Nama_BGN': 'Nama_BGN', 'Foto': 'Foto', });
lyr_jalanDesacalaca_0.set('fieldImages', {'id': 'TextEdit', 'Nama_JLN': 'TextEdit', });
lyr_DesaIndonesia_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalanProtokol_2.set('fieldImages', {'id': 'TextEdit', });
lyr_tempat_3.set('fieldImages', {'id': 'TextEdit', 'Nama_TMPT': 'TextEdit', });
lyr_Bangunan_4.set('fieldImages', {'id': 'TextEdit', 'Nama_BGN': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_jalanDesacalaca_0.set('fieldLabels', {'id': 'no label', 'Nama_JLN': 'no label', });
lyr_DesaIndonesia_1.set('fieldLabels', {'OBJECTID': 'header label - visible with data', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalanProtokol_2.set('fieldLabels', {'id': 'no label', });
lyr_tempat_3.set('fieldLabels', {'id': 'no label', 'Nama_TMPT': 'no label', });
lyr_Bangunan_4.set('fieldLabels', {'id': 'no label', 'Nama_BGN': 'no label', 'Foto': 'no label', });
lyr_Bangunan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});