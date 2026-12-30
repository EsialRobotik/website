---
title: Voir et éviter
linkTitle: Caméra et détection
description: Reconnaître les objets avec une caméra et éviter l'adversaire avec des ultrasons.
weight: 6
---

## Reconnaître les objets

En 2026, les caisses à ramasser portaient des étiquettes **ArUco**, des carrés noir et blanc qui ressemblent à de petits QR codes. Une caméra les photographie, et la bibliothèque OpenCV donne le numéro et la place de chaque étiquette. L'IA lève alors un drapeau pour chaque caisse qui n'est pas de la bonne couleur, et seules les pinces concernées font demi-tour.

Tout se configure dans le geste :

```json
{
  "type": "camera_detect_aruco",
  "payload": {
    "dictionary": "DICT_4X4_100",
    "markers": { "47": "yellow", "36": "blue" },
    "sort": "left_to_right",
    "expected_count": 4,
    "rules": [{
      "type": "positional_label_mismatch",
      "expected_label": "yellow",
      "flag_template": "rotateNut{index}",
      "index_start": 1
    }]
  }
}
```

Si la caméra ne voit pas le nombre d'étiquettes attendu, aucune règle n'est appliquée : mieux vaut ne rien faire que se tromper. Deux autres règles existent, `label_present` et `label_absent`.

{{< a-completer "Une photo prise par le robot, avec les étiquettes reconnues." >}}

## Éviter les collisions

Comme une chauve-souris, le robot émet des ultrasons et mesure le temps que met l'écho à revenir. Le son parcourt environ 340 m par seconde : pour un obstacle à 30 cm, l'aller-retour dure moins de 2 millièmes de seconde.

- Princess a trois capteurs SRF04 à l'avant et un à l'arrière.
- Chaque PAMI a un capteur SRF08 à l'avant.

Encore faut-il ne pas s'arrêter pour rien. Le robot connaît sa position et calcule où se trouve l'obstacle. S'il est **en dehors de la table**, c'est sans doute un arbitre ou un spectateur, et le robot continue. Il ne surveille aussi que le côté vers lequel il se déplace.

## Et ensuite ?

Le code sait aussi utiliser un lidar, un télémètre laser tournant, que nous n'avons pas activé en 2026. Pour 2027, nous développons une [balise à capteurs ToF](/docs/electronique/balise-tof).
