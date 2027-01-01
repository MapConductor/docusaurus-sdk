---
title: "GeoPackage"
description: "Desde un solo archivo .gpkg se superponen teselas de fotos aéreas y entidades como edificios, calles y vías de tren. Al hacer clic en una entidad, se muestran sus atributos."
sidebar_position: 7
---

# GeoPackage

GeoPackage (`.gpkg`) es un formato que reúne en un solo archivo teselas de mapa y entidades (edificios, calles, etc.).
No hace falta preparar un servidor: basta con colocar el archivo para mostrarlo en el mapa. El navegador no lee el archivo completo, sino solo la parte que necesita para el área visible.

```sh
npm install @mapconductor/docusaurus-geopackage @mapconductor/docusaurus-vectortile
```

El archivo `tokyo-station.gpkg` de esta página (unos 4 MB) contiene 2 tipos de datos de los alrededores de la estación de Tokio.

- `tokyo_station`: teselas de fotos aéreas. Se muestran con `GeoPackageRasterLayer`.
- `building` `road` `railway` `waterarea` `label`: entidades. Se muestran con `VectorTileLayer`, aplicando un estilo (`features.style.json`) que define los colores y el grosor de las líneas.

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "/data/tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "Fuente: [GSI Japón](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "/data/features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                Código de tipo {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

Al hacer clic en un edificio, una calle o una vía de tren, el globo muestra el nombre de la tabla de esa entidad (`feature.sourceLayer`) y sus atributos (`feature.properties`).
En los nombres de lugares (`label`), el nombre está en `knj`. Al hacer clic donde no hay nada, se cierra.

La entidad del clic se busca con el índice (R-tree) del GeoPackage, leyendo solo los alrededores del punto del clic.
No se vuelve a leer el archivo completo. Se puede hacer clic en las entidades de las tablas del GeoPackage que dibuja el estilo, y se selecciona la que está dibujada encima.

## Estilo de las entidades

`features.style.json` es un estilo de MapLibre. La ubicación de los datos se escribe después de `geopackage://`. Si el archivo está en la misma carpeta que el estilo, se puede escribir desde `./` (se resuelve a partir de la ubicación del archivo de estilo).

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

En `source-layer` se escribe el nombre de la tabla del GeoPackage (`building`, etc.).

GeoPackage también es adecuado cuando quieren mostrar muchos datos. Aunque el archivo pese cientos de MB, solo se lee la parte necesaria para el área visible, así que se muestra apenas se abre la página (es más rápido si las entidades están ordenadas en el archivo por cercanía geográfica).

Datos: elaborados a partir de datos de la Autoridad de Información Geoespacial de Japón (GSI) (fotos aéreas continuas y el experimento de distribución de teselas vectoriales).
