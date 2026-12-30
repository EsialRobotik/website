---
title: Comprendre l'asservissement
linkTitle: Comprendre
description: Odométrie, boucle fermée et rampe d'accélération, sans formule compliquée.
weight: 1
---

## Savoir où on est : l'odométrie

Il n'y a pas de GPS sur la table, et il faudrait de toute façon être précis au millimètre. Nous comptons donc les tours de roue avec un capteur de rotation, le **codeur**. Il peut être monté [de deux façons](/docs/mecanique/roues-codeuses) : sur une petite roue libre ou directement sur le moteur.

Un peu de géométrie suffit ensuite :

- distance parcourue = (distance roue droite + distance roue gauche) ÷ 2
- angle tourné, en radians = (distance roue droite − distance roue gauche) ÷ écart entre les roues

**Exemple.** La roue droite a parcouru 110 mm, la gauche 90 mm, et elles sont écartées de 271 mm. Le robot a avancé de 100 mm et tourné de 20 ÷ 271 = 0,074 radian, soit environ 4° vers la gauche. En additionnant ces petits déplacements des centaines de fois par seconde, on connaît la position.

**La limite.** Les erreurs s'additionnent aussi. Un seul degré d'erreur sur l'orientation, et le robot arrive 35 mm à côté après 2 m. C'est pourquoi, avant le match, il vient s'appuyer contre les bordures de la table : c'est le **calage**, qui donne une position de départ connue.

## Corriger sans cesse : la boucle

Deux moteurs identiques sur le papier ne tournent jamais exactement à la même vitesse. Si l'on envoie la même puissance aux deux, le robot dévie.

Il faut donc mesurer, comparer, corriger, recommencer. C'est ce que vous faites sous la douche : vous sentez la température, vous la comparez à celle que vous voulez, vous tournez un peu le robinet.

![La consigne passe par l'étage position, puis l'étage vitesse, avant les moteurs. Les codeurs renvoient la position et la vitesse mesurées.](boucle.png "Les deux étages de l'asservissement, aux fréquences du robot principal")

Notre boucle a deux étages, comme un chef et son équipe :

- **l'étage position** regarde la distance et l'angle qui restent à parcourir, et en déduit la vitesse souhaitée pour chaque roue ;
- **l'étage vitesse**, cinq fois plus rapide, ajuste la puissance de chaque moteur pour tenir cette vitesse.

L'étage vitesse utilise un correcteur **PI**. La partie P (proportionnelle) réagit à l'erreur du moment : plus on est loin du but, plus on corrige. La partie I (intégrale) additionne les erreurs passées : elle finit par vaincre un petit écart persistant, dû par exemple aux frottements.

## Accélérer sans glisser

Si l'on demande la vitesse maximale d'un coup, les roues patinent et le robot peut basculer. S'il freine trop tard, il dépasse sa cible. On limite donc l'accélération et la décélération, comme un conducteur qui ménage ses passagers.

![Sans rampe, la vitesse demandée est un créneau brutal. Avec rampe, elle dessine un trapèze.](rampe.png "Le principe de la rampe d'accélération")

## Pour aller plus loin

- [Asservissement et pilotage de robot autonome](https://www.pm-robotix.eu/2022/02/02/asservissement-et-pilotage-de-robot-autonome/), par PMRobotix
- [Améliorer vos régulateurs PID](https://www.pm-robotix.eu/2022/01/19/ameliorer-vos-regulateurs-pid/), par PMRobotix
