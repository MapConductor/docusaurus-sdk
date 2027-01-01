---
title: "ArcGIS"
description: "Dibuja el mapa con ArcGIS. El bloque se escribe igual que con MapLibre, salvo el nombre de la vista de mapa y el diseño."
sidebar_position: 1
---

# ArcGIS

Al instalar `@mapconductor/docusaurus-for-arcgis`, pueden usar `ArcGISMapView`. El mapa se dibuja con el React SDK de MapConductor (`@mapconductor/react-for-arcgis`).
Los marcadores, los globos y todo lo que va dentro del mapa se escriben igual que con MapLibre.

No escriban la clave de API en el Markdown: pónganla en la variable de entorno del sitio `PUBLIC_ARCGIS_API_KEY` (si la escriben en `.env`, la compilación la incluye en la página).
Como queda escrita en la página, usen una clave restringida al dominio del sitio.

```sh
npm install @mapconductor/docusaurus-for-arcgis
```

```mapconductor show-code
ArcGISMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = ArcGISDesign.Streets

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

`ArcGISMapView2D` es 2D (MapView) y `ArcGISMapView` es 3D (SceneView).
