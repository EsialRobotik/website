---
title: Adapter à votre robot
linkTitle: Adapter à votre robot
description: Créer sa propre instance, brique par brique, en partant de la plus simple.
weight: 4
---

Le code est conçu pour changer de robot facilement. Chaque robot est une **instance** : un dossier dans `src/Robots/` avec son `main.cpp`, qui assemble les briques, et son `config.h`, qui contient les valeurs. Le plus simple est de copier le dossier du robot le plus proche du vôtre.

## Les briques à choisir

**MotorController** applique une puissance et un sens aux moteurs. Prenez la classe de votre carte (`Md22`, `Vnh5019`, `Mp6550`) ou écrivez la vôtre.

**Encoder** donne le nombre d'impulsions depuis la dernière lecture : `QuadratureEncoder`, `MagEncoders` ou `ams_as5048b`.

**PLL** estime la vitesse à partir des impulsions. Voir [pourquoi c'est utile](/docs/asservissement/architecture#estimer-la-vitesse).

**SpeedController** tient la vitesse d'une roue. `SpeedController` est un PI simple, suffisant pour un robot assez lent. `AdaptativeSpeedController` change de réglages selon trois plages de vitesse : c'est celui de nos robots.

**AccelerationLimiter** évite de patiner. Trois versions, de la plus simple à la plus fine :

| Classe | Ce qu'elle fait |
|---|---|
| `SimpleAccelerationLimiter` | Limite l'accélération à une valeur fixe |
| `AdvancedAccelerationLimiter` | Accélère plus fort une fois le robot lancé |
| `AccelerationDecelerationLimiter` | Gère aussi le freinage, séparément en marche avant et arrière |

## Deux exemples

**Pour commencer** : `SpeedController`, avec `SimpleAccelerationLimiter` en angle et en distance. Il reste à régler un PI par roue, une accélération maximale et deux gains, pour la distance et l'angle.

**Comme nos robots** : `AdaptativeSpeedController`, avec `SimpleAccelerationLimiter` en angle et `AccelerationDecelerationLimiter` en distance. Il y a plus de paramètres, mais aussi plus de performances.

{{< note >}}
Avec les deux premiers limiteurs, le freinage n'est pas limité : il est la conséquence directe du régulateur de position.
{{< /note >}}
