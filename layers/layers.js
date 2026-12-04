ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3844").setExtent([412207.935885, 461466.003487, 432659.709615, 474611.189212]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelliteHybrid_2 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_LimitaUAT_3 = new ol.format.GeoJSON();
var features_LimitaUAT_3 = format_LimitaUAT_3.readFeatures(json_LimitaUAT_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_LimitaUAT_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitaUAT_3.addFeatures(features_LimitaUAT_3);
var lyr_LimitaUAT_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitaUAT_3, 
                style: style_LimitaUAT_3,
                popuplayertitle: 'Limita UAT',
                interactive: true,
                title: '<img src="styles/legend/LimitaUAT_3.png" /> Limita UAT'
            });
var format_Limitaintravilan_4 = new ol.format.GeoJSON();
var features_Limitaintravilan_4 = format_Limitaintravilan_4.readFeatures(json_Limitaintravilan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_Limitaintravilan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limitaintravilan_4.addFeatures(features_Limitaintravilan_4);
var lyr_Limitaintravilan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limitaintravilan_4, 
                style: style_Limitaintravilan_4,
                popuplayertitle: 'Limita intravilan',
                interactive: true,
                title: '<img src="styles/legend/Limitaintravilan_4.png" /> Limita intravilan'
            });
var format_SVDAliniamenteinfrastructura_5 = new ol.format.GeoJSON();
var features_SVDAliniamenteinfrastructura_5 = format_SVDAliniamenteinfrastructura_5.readFeatures(json_SVDAliniamenteinfrastructura_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVDAliniamenteinfrastructura_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVDAliniamenteinfrastructura_5.addFeatures(features_SVDAliniamenteinfrastructura_5);
var lyr_SVDAliniamenteinfrastructura_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVDAliniamenteinfrastructura_5, 
                style: style_SVDAliniamenteinfrastructura_5,
                popuplayertitle: 'SVD-Aliniamente infrastructura',
                interactive: true,
                title: '<img src="styles/legend/SVDAliniamenteinfrastructura_5.png" /> SVD-Aliniamente infrastructura'
            });
var format_SVAliniamenteinfrastructura_6 = new ol.format.GeoJSON();
var features_SVAliniamenteinfrastructura_6 = format_SVAliniamenteinfrastructura_6.readFeatures(json_SVAliniamenteinfrastructura_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_SVAliniamenteinfrastructura_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SVAliniamenteinfrastructura_6.addFeatures(features_SVAliniamenteinfrastructura_6);
var lyr_SVAliniamenteinfrastructura_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SVAliniamenteinfrastructura_6, 
                style: style_SVAliniamenteinfrastructura_6,
                popuplayertitle: 'SV-Aliniamente infrastructura',
                interactive: true,
                title: '<img src="styles/legend/SVAliniamenteinfrastructura_6.png" /> SV-Aliniamente infrastructura'
            });
var format_CopaciPoplaca_7 = new ol.format.GeoJSON();
var features_CopaciPoplaca_7 = format_CopaciPoplaca_7.readFeatures(json_CopaciPoplaca_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3844'});
var jsonSource_CopaciPoplaca_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CopaciPoplaca_7.addFeatures(features_CopaciPoplaca_7);
var lyr_CopaciPoplaca_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CopaciPoplaca_7, 
                style: style_CopaciPoplaca_7,
                popuplayertitle: 'Copaci Poplaca',
                interactive: true,
                title: '<img src="styles/legend/CopaciPoplaca_7.png" /> Copaci Poplaca'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_GoogleSatelliteHybrid_2.setVisible(true);lyr_LimitaUAT_3.setVisible(true);lyr_Limitaintravilan_4.setVisible(true);lyr_SVDAliniamenteinfrastructura_5.setVisible(true);lyr_SVAliniamenteinfrastructura_6.setVisible(true);lyr_CopaciPoplaca_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleMaps_1,lyr_GoogleSatelliteHybrid_2,lyr_LimitaUAT_3,lyr_Limitaintravilan_4,lyr_SVDAliniamenteinfrastructura_5,lyr_SVAliniamenteinfrastructura_6,lyr_CopaciPoplaca_7];
lyr_LimitaUAT_3.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'UAT': 'UAT', 'Supr.[ha]': 'Supr.[ha]', });
lyr_Limitaintravilan_4.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'Localitate': 'Localitate', 'Supr.[ha]': 'Supr.[ha]', });
lyr_SVDAliniamenteinfrastructura_5.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'Supr.[mp]': 'Supr.[mp]', 'Localitate': 'Localitate', });
lyr_SVAliniamenteinfrastructura_6.set('fieldAliases', {'fid': 'fid', 'layer': 'layer', 'Supr.[mp]': 'Supr.[mp]', 'Localitate': 'Localitate', });
lyr_CopaciPoplaca_7.set('fieldAliases', {'Nr. ID': 'Nr. ID', 'Specie': 'Specie', 'Diam. [cm]': 'Diam. [cm]', 'Inaltim[m]': 'Inaltim[m]', 'Stare': 'Stare', 'X [m]': 'X [m]', 'Y [m]': 'Y [m]', 'Z [m]': 'Z [m]', });
lyr_LimitaUAT_3.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'UAT': 'TextEdit', 'Supr.[ha]': 'TextEdit', });
lyr_Limitaintravilan_4.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'Localitate': 'TextEdit', 'Supr.[ha]': 'TextEdit', });
lyr_SVDAliniamenteinfrastructura_5.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'Supr.[mp]': 'TextEdit', 'Localitate': 'TextEdit', });
lyr_SVAliniamenteinfrastructura_6.set('fieldImages', {'fid': 'TextEdit', 'layer': 'TextEdit', 'Supr.[mp]': 'TextEdit', 'Localitate': 'TextEdit', });
lyr_CopaciPoplaca_7.set('fieldImages', {'Nr. ID': 'TextEdit', 'Specie': 'TextEdit', 'Diam. [cm]': 'TextEdit', 'Inaltim[m]': 'TextEdit', 'Stare': 'TextEdit', 'X [m]': 'TextEdit', 'Y [m]': 'TextEdit', 'Z [m]': 'TextEdit', });
lyr_LimitaUAT_3.set('fieldLabels', {'fid': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'UAT': 'inline label - visible with data', 'Supr.[ha]': 'inline label - visible with data', });
lyr_Limitaintravilan_4.set('fieldLabels', {'fid': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'Localitate': 'inline label - visible with data', 'Supr.[ha]': 'inline label - visible with data', });
lyr_SVDAliniamenteinfrastructura_5.set('fieldLabels', {'fid': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'Supr.[mp]': 'inline label - visible with data', 'Localitate': 'inline label - visible with data', });
lyr_SVAliniamenteinfrastructura_6.set('fieldLabels', {'fid': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'Supr.[mp]': 'inline label - visible with data', 'Localitate': 'inline label - visible with data', });
lyr_CopaciPoplaca_7.set('fieldLabels', {'Nr. ID': 'inline label - visible with data', 'Specie': 'inline label - visible with data', 'Diam. [cm]': 'inline label - visible with data', 'Inaltim[m]': 'inline label - visible with data', 'Stare': 'inline label - visible with data', 'X [m]': 'inline label - visible with data', 'Y [m]': 'inline label - visible with data', 'Z [m]': 'inline label - visible with data', });
lyr_CopaciPoplaca_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});