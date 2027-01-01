---
title: "MapTiler"
description: "Dibuja el mapa con MapTiler. El bloque se escribe igual que con MapLibre, salvo el nombre de la vista de mapa y el diseño."
sidebar_position: 6
---

# MapTiler

Al instalar `@mapconductor/docusaurus-for-maptiler`, pueden usar `MapTilerMapView`. El mapa se dibuja con el React SDK de MapConductor (`@mapconductor/react-for-maptiler`).
Los marcadores, los globos y todo lo que va dentro del mapa se escriben igual que con MapLibre.

No escriban la clave de API en el Markdown: pónganla en la variable de entorno del sitio `PUBLIC_MAPTILER_API_KEY` (si la escriben en `.env`, la compilación la incluye en la página).
Como queda escrita en la página, usen una clave restringida al dominio del sitio.

```sh
npm install @mapconductor/docusaurus-for-maptiler
```

```mapconductor show-code
MapTilerMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapTilerDesign.Streets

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

También pueden usar `MapTilerMapView2D`.
