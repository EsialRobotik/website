---
title: Balise de détection ToF
linkTitle: Balise ToF
description: Douze capteurs de distance pour repérer l'adversaire tout autour du robot.
weight: 1
---

{{< note >}}
**Projet en cours, saison 2027.** Tout peut encore changer. Les [carnets de bord](/carnets) racontent la mise au point.
{{< /note >}}

Un capteur **ToF** (Time of Flight, « temps de vol ») envoie de la lumière infrarouge et mesure son temps de retour. Avec douze capteurs répartis tous les 30°, le robot surveille tout ce qui l'entoure.

## Le matériel

- Douze capteurs VL53L1X, sur deux bus I2C.
- Une carte Nucleo G431KB, reliée au Raspberry Pi par USB.
- Un PCA9535, qui réveille les capteurs un par un pour leur donner chacun une adresse.
- Douze LED, une par capteur, pour voir d'un coup d'œil ce qu'il détecte.

## Reconnaître l'adversaire

Une distance ne suffit pas : un bras, un élément de jeu ou un arbitre renvoient aussi la lumière. Nous plaçons donc une **balise réfléchissante** sur le robot adverse et regardons deux mesures à la fois, la distance et la quantité de lumière reçue. Un objet lointain qui renvoie beaucoup de lumière est probablement notre balise.

## Ce que nous avons appris

- **Tout près, le capteur est ébloui.** À moins de 14 cm environ, il voit la balise à 0 mm.
- **Changer de zone de mesure coûte du temps.** Le capteur ne donne qu'une distance par zone. Alterner entre deux zones ferait passer de 100 à environ 40 mesures par seconde.
- **Un capteur débranché peut bloquer tous les autres.** La bibliothèque I2C se fige après une erreur. Redémarrer le bus par programme débloque la situation.

Le code est dans le dépôt [tof_detection](https://github.com/EsialRobotik/tof_detection), la carte dans [Electronique](https://github.com/EsialRobotik/Electronique/tree/master/KiCad/balise-tofs).

{{< a-completer "Photo du prototype et résultats des mesures." >}}
