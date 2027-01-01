---
title: "Sismos del mundo (clic en entidades)"
description: "Sismos de magnitud 4.5 o mayor de los últimos 30 días. Al hacer clic en un punto, el globo muestra su magnitud, lugar y fecha."
sidebar_position: 2
---

# Sismos del mundo (clic en entidades)

Dibujamos en el mapa, como puntos rojos, el GeoJSON de sismos que publica el Servicio Geológico de los Estados Unidos (USGS).
Se nota que muchos puntos se alinean a lo largo de los bordes de las placas que rodean el océano Pacífico.

Al hacer clic en un punto, los datos de ese sismo llegan a `onClick`. `feature` es el sismo en el que se hizo clic (una entidad del GeoJSON) y `position` es el lugar del clic.
Aquí guardamos el sismo en `var quake` y mostramos sus datos en el texto del globo, como `{{ quake.properties.mag }}`.

```mapconductor show-code
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "/data/earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **Magnitud {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · Profundidad {{ quake.properties.depth }} km
            }
        }
    }
}
```

## Mostrar valores en el globo

Si escriben `{{ variable }}` en el texto del globo, ahí aparece el valor de esa variable. Con `.` se puede navegar y leer también los atributos del GeoJSON (`properties`).
Cuando el valor cambia, el texto del globo también cambia. No se pueden escribir cálculos ni funciones: solo se muestra el valor tal cual.

- Al hacer clic en un punto, aparece el globo de ese sismo.
- Al hacer clic en otro punto, el globo se mueve allí y su contenido cambia a ese sismo.
- Al hacer clic donde no hay puntos, desaparece (`onMapClick` se llama solo cuando el clic no cae en ningún punto).

Datos: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (últimos 30 días al 2026-12-30, M4.5 o mayor). Dominio público.
