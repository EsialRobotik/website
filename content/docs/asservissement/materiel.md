---
title: Choisir le matériel
linkTitle: Matériel
description: Cartes, moteurs, codeurs, et les réglages de nos propres robots comme point de départ.
weight: 2
---

## Ce qu'il faut

- **Une carte Nucleo.** F446RE, ou G431KB, plus petite, que nous utilisons désormais partout.
- **Une carte de puissance.** Les modèles MD22, VNH5019 et MP6550 sont déjà pris en charge.
- **Deux codeurs**, en quadrature ou magnétiques. Les codeurs en quadrature sont lus par les timers de la carte, sans ralentir le programme.
- **Une base roulante de bonne qualité.** Celle de Princess est en aluminium découpé au laser, pour la précision.

Un autre matériel ? Il suffit d'écrire la classe correspondante, sans toucher au reste. La page [Adapter à votre robot](/docs/asservissement/adapter) explique comment.

## Nos deux configurations

Le même code pilote deux robots très différents. Ces valeurs viennent de leurs fichiers `config.h` et font un bon point de départ.

| | Princess | PAMI |
|---|---|---|
| Carte | Nucleo G431KB | Nucleo G431KB |
| Carte de puissance | MD22 | MP6550 |
| Codeurs | Sur roues libres | Sur les moteurs |
| Diamètre de la roue mesurée | 31,83 mm | 72,5 mm |
| Écart entre les roues | 271 mm | 88,6 mm |
| Impulsions par tour | 4096 | 2184 |
| Précision | environ 0,02 mm par impulsion | environ 0,1 mm par impulsion |
| Boucle de vitesse | 600 Hz | 400 Hz |
| Boucle de position | 120 Hz | 80 Hz |
| Vitesse maximale | 1,2 m/s | 0,7 m/s |

{{< a-completer "Photos de la base roulante et schéma de câblage." >}}
