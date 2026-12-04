var size = 0;
var placement = 'point';

var style_Limitaintravilan_4 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "16.900000000000002px \'Times New Roman\', sans-serif";
    var labelFill = "#fff075";
    var bufferColor = "#000000";
    var bufferWidth = 3.0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';
    if (feature.get("Localitate") !== null && resolution > 1 && resolution < 14) {
        labelText = String(feature.get("Localitate"));
    }
    var style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,245,0,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 3.6479999999999997}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];

    return style;
};
