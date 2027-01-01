---
title: "deck.gl"
description: "Dibuja el mapa con deck.gl. El bloque se escribe igual que con MapLibre, salvo el nombre de la vista de mapa y el diseño."
sidebar_position: 12
---

# deck.gl

Al instalar `@mapconductor/docusaurus-for-deckgl`, pueden usar `DeckGLMapView`. El mapa se dibuja con el React SDK de MapConductor (`@mapconductor/react-for-deckgl`).
Los marcadores, los globos y todo lo que va dentro del mapa se escriben igual que con MapLibre.

No se necesita clave de API.

```sh
npm install @mapconductor/docusaurus-for-deckgl
```

```mapconductor show-code
DeckGLMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = DeckGLDesign.Standard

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
