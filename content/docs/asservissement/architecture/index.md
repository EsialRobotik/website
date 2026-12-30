---
title: Architecture du code
linkTitle: Architecture
description: Les classes, le déroulement d'un tour de boucle, et les raisons de nos choix.
weight: 5
---

## Un tour de boucle

À chaque tour, l'asservissement lit les codeurs, met à jour la position, calcule les consignes, puis commande les moteurs. L'étage position n'est recalculé qu'un tour sur cinq.

![Schéma-bloc d'un tour de boucle, de la lecture des codeurs à la commande des moteurs](bloc_asserv.svg "Le déroulement d'un tour de boucle")

## Pourquoi deux étages

Beaucoup d'équipes, dont la nôtre auparavant, règlent la distance et l'angle avec deux correcteurs proportionnels-dérivés. C'est simple, mais l'accélération et le freinage restent difficiles à maîtriser.

Nous avons donc placé deux régulateurs proportionnels (distance et angle) au-dessus de deux régulateurs de vitesse (une par roue). On peut ainsi limiter la variation des consignes de vitesse, donc l'accélération. Il y a deux PI de plus à régler, mais chaque réglage est assez indépendant des autres, et celui des deux proportionnels est très simple.

## Les classes principales

![Diagramme des classes de l'asservissement, autour de AsservMain](arch.svg "Les classes et leurs interfaces. Certaines variantes récentes, comme MP6550, n'y figurent pas.")

- **AsservMain** est le chef d'orchestre.
- **Odometry** estime la position (x, y, θ) en supposant que le robot suit un arc de cercle entre deux calculs.
- **Regulator** est un régulateur proportionnel, pour la distance ou l'angle.
- **SpeedController** est le PI d'une roue. Il empêche l'intégrale de s'emballer (anti-windup), selon un principe repris du projet ODrive.
- **CommandManager** transforme les ordres (« va à tel point ») en consignes de distance et d'angle.
- **BlockingDetector** repère un robot coincé.

## Estimer la vitesse

Plus la boucle est rapide, moins il y a d'impulsions à compter à chaque tour. Prenons une boucle à 500 Hz et 0,04 mm par impulsion : une impulsion comptée donne 20 mm/s, deux donnent 40 mm/s, et rien entre les deux. Impossible de réguler finement avec une mesure aussi grossière.

La classe **Pll** lisse cette estimation. Elle se règle par sa bande passante : plus elle est faible, plus la vitesse est lisse, mais plus elle arrive en retard. Nous la réglons à l'œil, en superposant les deux courbes dans [PlotJuggler](/docs/asservissement/plotjuggler).

## Une piste abandonnée

Pour savoir si le robot est coincé, nous avions imaginé surveiller l'erreur de vitesse accumulée. Cette méthode s'est révélée presque impossible à régler. Elle est restée dans le code (`SpeedErrorBlockingDetector`), avec un commentaire qui le dit : une idée qui échoue apprend souvent autant qu'une idée qui marche.
