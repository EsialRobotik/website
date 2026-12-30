---
title: Des codeurs bien placés
linkTitle: Roues codeuses
description: Sur le moteur ou sur une roue libre, et des aimants pour la plaquer au sol.
weight: 2
---

Le codeur mesure la rotation d'une roue. Tout dépend de la roue choisie.

## Sur le moteur ou sur une roue libre ?

| | Sur le moteur | Sur une roue libre |
|---|---|---|
| Chez nous | PAMI | Princess |
| Avantage | Simple et compact | Précis : la roue ne pousse pas le robot, donc elle patine très peu |
| Inconvénient | Si la roue dérape, le robot perd sa position | Demande de la place et une mécanique soignée |
| Précision | environ 0,1 mm par impulsion | environ 0,02 mm par impulsion |

Les roues codeuses indépendantes ne sont donc **pas obligatoires**. Avec des codeurs sur les moteurs, il faut simplement limiter la vitesse pour éviter les dérapages : 0,7 m/s au maximum pour nos PAMI, contre 1,2 m/s pour Princess.

## Plaquer la roue au sol avec des aimants

Une roue libre ne sert à rien si elle décolle. Nous utilisions auparavant une glissière imprimée en 3D et des élastiques. Nous les avons remplacés par une petite **glissière en aluminium** et **deux aimants néodyme** : l'un sur le support du codeur, l'autre sur la glissière. Placés face à face, ils se repoussent, et cette force appuie la roue sur le sol.

![Deux aimants qui se repoussent poussent le support mobile et la roue codeuse vers le sol](roue-codeuse.png "Schéma de principe, pas à l'échelle")

{{< a-completer "Photos du montage, référence de la glissière et taille des aimants." >}}

## Un piège vécu

En 2023, une roue codeuse touchait le châssis. Moteurs allumés, un courant parasite faisait redémarrer la carte d'asservissement. Un morceau de scotch pour isoler la roue a tout réglé. [L'histoire est dans le carnet de bord](/carnets/2023-05-18-on-a-homologue-nos-chargeurs-de-batterie).
