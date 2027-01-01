---
title: "Cesium"
description: "Dibuja el mapa con Cesium. El bloque se escribe igual que con MapLibre, salvo el nombre de la vista de mapa y el diseño."
sidebar_position: 13
---

# Cesium

Al instalar `@mapconductor/docusaurus-for-cesium`, pueden usar `CesiumMapView`. El mapa se dibuja con el React SDK de MapConductor (`@mapconductor/react-for-cesium`).
Los marcadores, los globos y todo lo que va dentro del mapa se escriben igual que con MapLibre.

No se necesita clave de API.

```sh
npm install @mapconductor/docusaurus-for-cesium
```

```mapconductor show-code
CesiumMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = CesiumDesign.Default

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "E")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Estación de Tokio** }
        }
    }
}
```

Los Workers y otros archivos de Cesium se cargan desde el CDN de Cesium, en la misma versión que el paquete `cesium` instalado.
