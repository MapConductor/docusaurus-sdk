---
title: "Markdown in der Infoblase"
description: "Eine Infoblase mit Überschrift, Beschreibung, Bewertung (★), Link und Bild, geschrieben in Markdown."
sidebar_position: 2
---

# Markdown in der Infoblase

Der Inhalt von `content { … }` einer Infoblase ist Markdown. Überschriften, Hervorhebungen, Listen, Links und Bilder sind möglich.
Bilder liegen im Ordner `static/` der Website und werden mit dem Pfad der Website angegeben, etwa `/img/golden-gate-park.png` (Pfade relativ zum Markdown funktionieren nicht).

```mapconductor show-code
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="/img/golden-gate-park.png" height="88" alt="Golden Gate Park">

                Ein Stadtpark mit 5 km Ost-West-Ausdehnung, mit Museen und einem botanischen Garten.

                **Bewertung** ★★★★☆ (4,6)

                - Eröffnet: 1870
                - [Offizielle Website](https://goldengatepark.com/)
            }
        }
    }
}
```

## Erlaubtes HTML

Im Text ist auch HTML möglich, aber nur die Tags, die auch in einem GitHub-README angezeigt werden (`<br>`, `<kbd>`, `<details>` usw.).
Attribute wie `style` oder `onclick` sowie `<script>` werden entfernt. Die Größe des Bildes oben wird mit `<img height="88">` festgelegt. Das Bild liegt in `static/` der Website und wird als `/img/golden-gate-park.png` angegeben.
