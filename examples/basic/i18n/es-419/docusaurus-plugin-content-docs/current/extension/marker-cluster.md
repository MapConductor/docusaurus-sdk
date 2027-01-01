---
title: "Agrupación de marcadores"
description: "Carga desde un archivo CSV las 24,526 oficinas de correos de todo Japón. Los marcadores cercanos se agrupan y se muestran con un número, y al hacer zoom se separan."
sidebar_position: 6
---

# Agrupación de marcadores

Al instalar `@mapconductor/docusaurus-marker-clustering`, pueden usar `MarkerClusterGroup`.
Los marcadores que contiene se agrupan cuando están cerca en la pantalla. Al hacer clic en un grupo, se hace zoom.

Aquí cargamos las 24,526 oficinas de correos de todo Japón desde un archivo CSV (`/data/post-offices.csv`) ubicado en `static/data/` del sitio.
Escribir tantas con `Marker { … }`, una por una, no es práctico, así que indicamos el archivo con `Markers { source = … }`.
Al hacer clic en una oficina de correos, el globo muestra el nombre y la dirección de esa fila.

El ícono de los grupos se define con `clusterIcons`. Si listan varios `ClusterIcon(minCount, icon)`,
se usa el `icon` del mayor `minCount` que no supere la cantidad de marcadores, y el número se superpone como etiqueta.
Aquí la imagen cambia a partir de 3, 10 y 50 marcadores.

```sh
npm install @mapconductor/docusaurus-marker-clustering
```

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("/img/cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("/img/cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("/img/cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "/data/post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## Cargar desde un archivo

`Markers` equivale a `Markers(states)` de Android. Se crea un marcador por cada registro del archivo escrito en `source`.
Las propiedades como `icon`, y `onClick`, se aplican a todos los marcadores cargados.

| Archivo | Posición | Qué va en `extra` |
| --- | --- | --- |
| GeoJSON (`.geojson`) | Coordenadas de los puntos (`Point`, `MultiPoint`) | `properties` |
| CSV (`.csv`) | Columnas `latitude` y `longitude` (también `lat` y `lng` / `lon`) | Las demás columnas (la primera fila tiene los nombres de columna) |
| JSON (`.json`) | Un arreglo de objetos, con campos de los mismos nombres que en CSV | Los demás campos |

Si hay un campo `id` (en GeoJSON, el `id` de la entidad), se usa como id del marcador.
Las filas sin posición se omiten.

Los valores cargados van en `extra` del marcador. Si guardan el marcador del clic en un `var`, pueden leerlos en el globo como `{{ selected.extra.name }}`.
A un `Marker` escrito a mano también se le pueden dar valores de la misma forma, con `extra { … }`.

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

Datos: ubicaciones de oficinas de correos de Japan Post.
