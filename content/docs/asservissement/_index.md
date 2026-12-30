---
title: Asservissement
description: Faire rouler le robot droit, vite, et savoir où il est. En C++ sur carte Nucleo.
weight: 10
---

L'asservissement est la première brique à maîtriser : si le robot ne sait pas où il est, ou ne sait pas aller à un endroit précis, le plus beau des bras ne sert à rien. C'est aussi une brique difficile, au croisement du code, des maths, de l'électronique et de la mécanique.

Le nôtre a été refondu à partir de fin 2019 avec quatre objectifs : être **accessible**, permettre de **voir** ce qui se passe, être **adaptable** à d'autres robots et, bien sûr, être **performant**. Vous pouvez l'utiliser presque comme une boîte noire, ou plonger dedans.

## En bref

- Du C++ sur le système temps réel ChibiOS, pour cartes Nucleo.
- Des unités du système international partout : des millimètres et des radians, pas de grandeurs mystérieuses.
- Deux étages de régulation : la position, puis la vitesse de chaque roue.
- Une visualisation des calculs en temps réel dans PlotJuggler.
- Le même code sur notre robot principal, sur nos PAMI et chez nos amis de [PMRobotix](https://www.pm-robotix.eu/).

{{< note >}}
Il pilote les robots à **deux roues motrices sur le même axe**. Il ne convient pas aux robots holonomes, capables de se déplacer en crabe.
{{< /note >}}

Le code est sur [GitHub](https://github.com/EsialRobotik/asserv_chibios). Cette documentation reprend et met à jour le wiki écrit par Jeff, l'auteur de l'asservissement.
