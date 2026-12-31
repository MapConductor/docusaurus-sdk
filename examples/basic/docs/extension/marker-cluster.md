---
title: マーカーのクラスタリング
description: 東京駅周辺の郵便局 40 か所。近いマーカーをまとめて数で表し、ズームすると分かれます。
sidebar_position: 6
---

# マーカーのクラスタリング

`@mapconductor/docusaurus-marker-clustering` を入れると、`MarkerClusterGroup` が使えます。
中に書いた `Marker` が、画面の上で近いものどうしまとめられます。まとまりを押すとズームします。

まとまりのアイコンは `clusterIcons` で決められます。`ClusterIcon(minCount, icon)` を並べると、
マーカーの数が `minCount` 以上で一番大きいものの `icon` が使われ、数がラベルとして重なります。
ここでは 3 件・8 件・15 件を区切りに画像を変えています。

```sh
npm install @mapconductor/docusaurus-marker-clustering
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 13)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("/img/cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 8, icon = ImageIcon("/img/cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 15, icon = ImageIcon("/img/cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Marker { id = "po-1"; position = (35.680562, 139.769381) ; onClick { marker -> selected = marker } }
        Marker { id = "po-2"; position = (35.679849, 139.764766) ; onClick { marker -> selected = marker } }
        Marker { id = "po-3"; position = (35.683765, 139.765600) ; onClick { marker -> selected = marker } }
        Marker { id = "po-4"; position = (35.683126, 139.770294) ; onClick { marker -> selected = marker } }
        Marker { id = "po-5"; position = (35.677649, 139.770115) ; onClick { marker -> selected = marker } }
        Marker { id = "po-6"; position = (35.681702, 139.772696) ; onClick { marker -> selected = marker } }
        Marker { id = "po-7"; position = (35.685348, 139.769988) ; onClick { marker -> selected = marker } }
        Marker { id = "po-8"; position = (35.678154, 139.761795) ; onClick { marker -> selected = marker } }
        Marker { id = "po-9"; position = (35.686320, 139.764183) ; onClick { marker -> selected = marker } }
        Marker { id = "po-10"; position = (35.675488, 139.769822) ; onClick { marker -> selected = marker } }
        Marker { id = "po-11"; position = (35.674932, 139.764683) ; onClick { marker -> selected = marker } }
        Marker { id = "po-12"; position = (35.675988, 139.761267) ; onClick { marker -> selected = marker } }
        Marker { id = "po-13"; position = (35.687857, 139.764204) ; onClick { marker -> selected = marker } }
        Marker { id = "po-14"; position = (35.687098, 139.772544) ; onClick { marker -> selected = marker } }
        Marker { id = "po-15"; position = (35.673349, 139.767572) ; onClick { marker -> selected = marker } }
        Marker { id = "po-16"; position = (35.673266, 139.764989) ; onClick { marker -> selected = marker } }
        Marker { id = "po-17"; position = (35.676238, 139.775099) ; onClick { marker -> selected = marker } }
        Marker { id = "po-18"; position = (35.680794, 139.777200) ; onClick { marker -> selected = marker } }
        Marker { id = "po-19"; position = (35.686110, 139.775315) ; onClick { marker -> selected = marker } }
        Marker { id = "po-20"; position = (35.683376, 139.777377) ; onClick { marker -> selected = marker } }
        Marker { id = "po-21"; position = (35.672544, 139.770238) ; onClick { marker -> selected = marker } }
        Marker { id = "po-22"; position = (35.689455, 139.763063) ; onClick { marker -> selected = marker } }
        Marker { id = "po-23"; position = (35.678682, 139.778349) ; onClick { marker -> selected = marker } }
        Marker { id = "po-24"; position = (35.688792, 139.774016) ; onClick { marker -> selected = marker } }
        Marker { id = "po-25"; position = (35.671294, 139.765406) ; onClick { marker -> selected = marker } }
        Marker { id = "po-26"; position = (35.690542, 139.771960) ; onClick { marker -> selected = marker } }
        Marker { id = "po-27"; position = (35.673294, 139.775766) ; onClick { marker -> selected = marker } }
        Marker { id = "po-28"; position = (35.687459, 139.777238) ; onClick { marker -> selected = marker } }
        Marker { id = "po-29"; position = (35.691236, 139.763572) ; onClick { marker -> selected = marker } }
        Marker { id = "po-30"; position = (35.671905, 139.773877) ; onClick { marker -> selected = marker } }
        Marker { id = "po-31"; position = (35.670563, 139.763388) ; onClick { marker -> selected = marker } }
        Marker { id = "po-32"; position = (35.670239, 139.769405) ; onClick { marker -> selected = marker } }
        Marker { id = "po-33"; position = (35.672210, 139.758878) ; onClick { marker -> selected = marker } }
        Marker { id = "po-34"; position = (35.683820, 139.753823) ; onClick { marker -> selected = marker } }
        Marker { id = "po-35"; position = (35.682765, 139.781265) ; onClick { marker -> selected = marker } }
        Marker { id = "po-36"; position = (35.669350, 139.764461) ; onClick { marker -> selected = marker } }
        Marker { id = "po-37"; position = (35.690487, 139.776377) ; onClick { marker -> selected = marker } }
        Marker { id = "po-38"; position = (35.671099, 139.757656) ; onClick { marker -> selected = marker } }
        Marker { id = "po-39"; position = (35.693347, 139.769599) ; onClick { marker -> selected = marker } }
        Marker { id = "po-40"; position = (35.677516, 139.782321) ; onClick { marker -> selected = marker } }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **郵便局** }
        }
    }
}
```

データ：日本郵政の郵便局の所在地。
