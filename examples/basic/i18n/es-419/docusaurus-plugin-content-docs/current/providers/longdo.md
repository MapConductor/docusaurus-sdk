---
title: "Longdo Map"
description: "Dibuja el mapa con Longdo Map. El bloque se escribe igual que con MapLibre, salvo el nombre de la vista de mapa y el diseño."
sidebar_position: 7
---

# Longdo Map

Al instalar `@mapconductor/docusaurus-for-longdo`, pueden usar `LongdoMapView`. El mapa se dibuja con el React SDK de MapConductor (`@mapconductor/react-for-longdo`).
Los marcadores, los globos y todo lo que va dentro del mapa se escriben igual que con MapLibre.

No escriban la clave de API en el Markdown: pónganla en la variable de entorno del sitio `PUBLIC_LONGDO_API_KEY` (si la escriben en `.env`, la compilación la incluye en la página).
Como queda escrita en la página, usen una clave restringida al dominio del sitio.

```sh
npm install @mapconductor/docusaurus-for-longdo
```

```mapconductor show-code
LongdoMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = LongdoDesign.Normal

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

También pueden usar `LongdoMapView2D`.
