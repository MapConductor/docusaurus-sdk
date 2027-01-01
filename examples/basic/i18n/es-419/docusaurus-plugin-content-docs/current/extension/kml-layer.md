---
title: "KML"
description: "Un mapa de paseo por Higashiyama, Kioto. Se dibuja usando tal cual las carpetas, los estilos y los datos de atributos del archivo KML."
sidebar_position: 3
---

# KML

Al instalar `@mapconductor/docusaurus-kml`, pueden usar `KMLLayer`. Se escribe igual que `GeoJSONLayer`.

```sh
npm install @mapconductor/docusaurus-kml
```

El KML de este mapa (`/data/higashiyama.kml`) contiene templos y santuarios, senderos, parques y lugares de interés de Higashiyama, en Kioto (las posiciones y las formas son aproximadas).
Los colores y el grosor de las líneas se toman tal cual de los estilos escritos en el KML.

- Con `<Folder>` se divide en “Templos y santuarios”, “Senderos”, “Parques” y “Lugares de interés”.
- Con `<Style>` y `<StyleMap>`, los recintos, los senderos y los lugares de interés se colorean según su tipo.
- El recinto del templo Kiyomizu-dera está formado por dos áreas separadas en una sola entidad (`<MultiGeometry>`). Hagan clic en cualquiera de las dos y obtendrán Kiyomizu-dera.
- En el parque Maruyama, el estanque es un hueco (`<innerBoundaryIs>`). Al hacer clic en el estanque, no se selecciona el parque.
- Todas las entidades tienen un tipo (`kind`) y una descripción (`note`) en `<ExtendedData>`.
- KML no tiene una forma de guardar nombres y descripciones por idioma, y el archivo solo tiene japonés e inglés. Por eso el inglés va en otras entradas de `<ExtendedData>` (`name_en` / `kind_en` / `note_en`).
  Las formas siguen en un solo archivo, y esta página lee las entradas en inglés, como `{{ place.name_en }}`.

Al hacer clic en una entidad, el globo muestra su nombre y sus atributos.
Guardamos `feature.properties` de la entidad (el `<name>` y el `<ExtendedData>` del KML) en un `var` y, dentro del globo, lo leemos como `{{ place.name_en }}`.
No hace falta escribir un globo distinto para cada entidad.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "/data/higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
