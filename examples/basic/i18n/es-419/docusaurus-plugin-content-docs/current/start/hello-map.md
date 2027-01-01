---
title: "Su primer mapa"
description: "Escriban un mapa en un bloque de código Markdown. Lo construimos en 4 pasos: mapa, marcador y globo de información."
sidebar_position: 1
slug: /
---

# Su primer mapa

Con MapConductor for Docusaurus, basta con escribir un bloque de código ```` ```mapconductor ```` dentro del Markdown para que se convierta en un mapa.
Debajo del mapa de cada paso aparece el bloque de código con el que se escribió.
No hace falta escribir JavaScript. Los nombres de los elementos y las propiedades son los mismos que en las otras versiones de MapConductor (Android, iOS, React y Astro), así que lo que aprendan aquí les sirve tal cual.

## 0. Preparación

Instalen en su sitio de Docusaurus el núcleo de MapConductor (`@mapconductor/docusaurus-sdk`) y un proveedor de mapas (para MapLibre,
`@mapconductor/docusaurus-for-maplibre`). El mapa se dibuja con el React SDK de MapConductor, y la biblioteca de mapas (`maplibre-gl`) se instala junto con el proveedor.

```sh
npm install @mapconductor/docusaurus-sdk @mapconductor/docusaurus-for-maplibre
```

Agreguen dos cosas a `docusaurus.config.js`: el plugin (agrega los componentes del mapa) y los `remarkPlugins` de docs (convierten los bloques de código en mapas).
Los proveedores instalados se detectan automáticamente, así que no hay que agregar nada más.

```js
import mapconductorRemark from '@mapconductor/docusaurus-sdk/remark';

export default {
  plugins: ['@mapconductor/docusaurus-sdk'],
  presets: [
    ['classic', { docs: { remarkPlugins: [mapconductorRemark] } }],
  ],
};
```

## 1. Colocar un mapa

Escriban el nombre de la vista de mapa (`MapLibreMapView`) y definan la posición inicial de la cámara y el diseño. Las coordenadas van como `(latitud, longitud)`.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. Colocar un marcador

Escriban un `Marker` dentro del bloque del mapa. Con `icon` pueden cambiar el color y el texto del pin.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "E")
    }
}
```

## 3. Mostrar un globo al hacer clic

Un `var` es un valor que el mapa recuerda (aquí, qué marcador está seleccionado).
Si el `onClick` del marcador cambia el `var`, el mapa se vuelve a dibujar y aparece el globo. Al hacer clic en otra parte del mapa, desaparece.
El contenido del globo se escribe en Markdown.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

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
            content {
                **Estación de Tokio**

                Edificio de ladrillo rojo inaugurado en 1914.
            }
        }
    }
}
```

## 4. Superponer figuras

Los círculos (`Circle`) y las líneas (`Polyline`) se escriben de la misma forma. Las longitudes llevan unidad, como `2.dp`.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "E")
    }
}
```

La sintaxis completa está en los ejemplos del menú de la izquierda y en [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md).
