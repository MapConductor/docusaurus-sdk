---
title: ヒートマップ
description: 東京駅周辺の郵便局 120 か所を、点の密度で色を付けたヒートマップにします。
sidebar_position: 5
---

# ヒートマップ

`@mapconductor/docusaurus-heatmap` を入れると、`HeatmapOverlay` が使えます。中に `HeatmapPoint` を並べます。
`weight` を書くと、その点の重みになります（既定は 1）。

```sh
npm install @mapconductor/docusaurus-heatmap
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 13)
    mapDesign = MapLibreDesign.MapTilerTonerJa

    HeatmapOverlay {
        radiusPx = 40
        opacity = 0.8
        HeatmapPoint { position = (35.68056, 139.76938) }
        HeatmapPoint { position = (35.67985, 139.76477) }
        HeatmapPoint { position = (35.68377, 139.76560) }
        HeatmapPoint { position = (35.68313, 139.77029) }
        HeatmapPoint { position = (35.67765, 139.77012) }
        HeatmapPoint { position = (35.68170, 139.77270) }
        HeatmapPoint { position = (35.68535, 139.76999) }
        HeatmapPoint { position = (35.67815, 139.76180) }
        HeatmapPoint { position = (35.68632, 139.76418) }
        HeatmapPoint { position = (35.67549, 139.76982) }
        HeatmapPoint { position = (35.67493, 139.76468) }
        HeatmapPoint { position = (35.67599, 139.76127) }
        HeatmapPoint { position = (35.68786, 139.76420) }
        HeatmapPoint { position = (35.68710, 139.77254) }
        HeatmapPoint { position = (35.67335, 139.76757) }
        HeatmapPoint { position = (35.67327, 139.76499) }
        HeatmapPoint { position = (35.67624, 139.77510) }
        HeatmapPoint { position = (35.68079, 139.77720) }
        HeatmapPoint { position = (35.68611, 139.77532) }
        HeatmapPoint { position = (35.68338, 139.77738) }
        HeatmapPoint { position = (35.67254, 139.77024) }
        HeatmapPoint { position = (35.68946, 139.76306) }
        HeatmapPoint { position = (35.67868, 139.77835) }
        HeatmapPoint { position = (35.68879, 139.77402) }
        HeatmapPoint { position = (35.67129, 139.76541) }
        HeatmapPoint { position = (35.69054, 139.77196) }
        HeatmapPoint { position = (35.67329, 139.77577) }
        HeatmapPoint { position = (35.68746, 139.77724) }
        HeatmapPoint { position = (35.69124, 139.76357) }
        HeatmapPoint { position = (35.67191, 139.77388) }
        HeatmapPoint { position = (35.67056, 139.76339) }
        HeatmapPoint { position = (35.67024, 139.76941) }
        HeatmapPoint { position = (35.67221, 139.75888) }
        HeatmapPoint { position = (35.68382, 139.75382) }
        HeatmapPoint { position = (35.68277, 139.78126) }
        HeatmapPoint { position = (35.66935, 139.76446) }
        HeatmapPoint { position = (35.69049, 139.77638) }
        HeatmapPoint { position = (35.67110, 139.75766) }
        HeatmapPoint { position = (35.69335, 139.76960) }
        HeatmapPoint { position = (35.67752, 139.78232) }
        HeatmapPoint { position = (35.68574, 139.78190) }
        HeatmapPoint { position = (35.69115, 139.75688) }
        HeatmapPoint { position = (35.69351, 139.77174) }
        HeatmapPoint { position = (35.67488, 139.75260) }
        HeatmapPoint { position = (35.66932, 139.75895) }
        HeatmapPoint { position = (35.67149, 139.77901) }
        HeatmapPoint { position = (35.66729, 139.76921) }
        HeatmapPoint { position = (35.67438, 139.75193) }
        HeatmapPoint { position = (35.66707, 139.76527) }
        HeatmapPoint { position = (35.67546, 139.75107) }
        HeatmapPoint { position = (35.69140, 139.77921) }
        HeatmapPoint { position = (35.69540, 139.76577) }
        HeatmapPoint { position = (35.69015, 139.78088) }
        HeatmapPoint { position = (35.66713, 139.76124) }
        HeatmapPoint { position = (35.67467, 139.78373) }
        HeatmapPoint { position = (35.69387, 139.77713) }
        HeatmapPoint { position = (35.69631, 139.76460) }
        HeatmapPoint { position = (35.68460, 139.78554) }
        HeatmapPoint { position = (35.69543, 139.77429) }
        HeatmapPoint { position = (35.69615, 139.76207) }
        HeatmapPoint { position = (35.69521, 139.75868) }
        HeatmapPoint { position = (35.68127, 139.78640) }
        HeatmapPoint { position = (35.67935, 139.78660) }
        HeatmapPoint { position = (35.66941, 139.75334) }
        HeatmapPoint { position = (35.66510, 139.76405) }
        HeatmapPoint { position = (35.67127, 139.75124) }
        HeatmapPoint { position = (35.66537, 139.76101) }
        HeatmapPoint { position = (35.69746, 139.76890) }
        HeatmapPoint { position = (35.66633, 139.75739) }
        HeatmapPoint { position = (35.66727, 139.77868) }
        HeatmapPoint { position = (35.69135, 139.78346) }
        HeatmapPoint { position = (35.66466, 139.77332) }
        HeatmapPoint { position = (35.69793, 139.75904) }
        HeatmapPoint { position = (35.66966, 139.74933) }
        HeatmapPoint { position = (35.68982, 139.78679) }
        HeatmapPoint { position = (35.69546, 139.75243) }
        HeatmapPoint { position = (35.68515, 139.78946) }
        HeatmapPoint { position = (35.69479, 139.78263) }
        HeatmapPoint { position = (35.67148, 139.74696) }
        HeatmapPoint { position = (35.66182, 139.76746) }
        HeatmapPoint { position = (35.69972, 139.77240) }
        HeatmapPoint { position = (35.67477, 139.74432) }
        HeatmapPoint { position = (35.70020, 139.76248) }
        HeatmapPoint { position = (35.67632, 139.79057) }
        HeatmapPoint { position = (35.66457, 139.75352) }
        HeatmapPoint { position = (35.67993, 139.74268) }
        HeatmapPoint { position = (35.70068, 139.76407) }
        HeatmapPoint { position = (35.66821, 139.78576) }
        HeatmapPoint { position = (35.67878, 139.74157) }
        HeatmapPoint { position = (35.69549, 139.78565) }
        HeatmapPoint { position = (35.68499, 139.74152) }
        HeatmapPoint { position = (35.70021, 139.75479) }
        HeatmapPoint { position = (35.66288, 139.75199) }
        HeatmapPoint { position = (35.68073, 139.74000) }
        HeatmapPoint { position = (35.69990, 139.78077) }
        HeatmapPoint { position = (35.66463, 139.78560) }
        HeatmapPoint { position = (35.66493, 139.74782) }
        HeatmapPoint { position = (35.65921, 139.77363) }
        HeatmapPoint { position = (35.66188, 139.78174) }
        HeatmapPoint { position = (35.67090, 139.74213) }
        HeatmapPoint { position = (35.67907, 139.73910) }
        HeatmapPoint { position = (35.70165, 139.77915) }
        HeatmapPoint { position = (35.65971, 139.77774) }
        HeatmapPoint { position = (35.67324, 139.74021) }
        HeatmapPoint { position = (35.68635, 139.73927) }
        HeatmapPoint { position = (35.69935, 139.74932) }
        HeatmapPoint { position = (35.66690, 139.74405) }
        HeatmapPoint { position = (35.65980, 139.75402) }
        HeatmapPoint { position = (35.67041, 139.79310) }
        HeatmapPoint { position = (35.67649, 139.73816) }
        HeatmapPoint { position = (35.67641, 139.79610) }
        HeatmapPoint { position = (35.66443, 139.74543) }
        HeatmapPoint { position = (35.70521, 139.76635) }
        HeatmapPoint { position = (35.69212, 139.74035) }
        HeatmapPoint { position = (35.67304, 139.73860) }
        HeatmapPoint { position = (35.70512, 139.77279) }
        HeatmapPoint { position = (35.70433, 139.77672) }
        HeatmapPoint { position = (35.68315, 139.73668) }
        HeatmapPoint { position = (35.69313, 139.79399) }
        HeatmapPoint { position = (35.70601, 139.76341) }
    }
}
```

データ：日本郵政の郵便局の所在地。大量の点を描く場合は、GeoPackage などのファイルで渡す方法を検討してください。
