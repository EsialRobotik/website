---
title: Les commandes de déplacement
linkTitle: Commandes
description: Ce que l'on peut demander au robot, et comment la carte dialogue avec l'IA.
weight: 6
---

## Les déplacements

| Commande | Effet |
|---|---|
| Ligne droite | Avance ou recule d'une distance |
| Rotation | Tourne sur place d'un angle |
| Goto | Va à un point (x, y), en marche avant ou arrière |
| Goto enchaîné | Passe près du point sans s'arrêter, si un autre suit |
| Face | Se tourne vers un point |
| Rotation orbitale | Pivote autour d'une seule roue |

S'y ajoutent l'arrêt d'urgence et sa levée, la correction de la position, la vitesse maximale et deux modes d'accélération : normal, et doux quand le robot transporte un objet fragile.

## Comment fonctionne un Goto

1. Si la cible n'est pas à peu près en face, le robot tourne d'abord sur place. Il évite ainsi un grand arc de cercle incontrôlé.
2. Il avance en corrigeant en continu son angle et sa distance.
3. Tout près du but, il ne corrige plus l'angle. Sinon, en passant 1 mm à côté de la cible, il se mettrait à tourner autour.
4. Sous un certain seuil de distance, il se considère arrivé et passe à la commande suivante.

Le **Goto enchaîné** décide quand viser le point suivant. Si la suite est presque tout droit, il enchaîne de loin, à pleine vitesse. Sinon, il ralentit pour tourner. Cette commande est la plus délicate à régler.

{{< a-completer "Schéma des cercles et de l'angle utilisés par le Goto enchaîné." >}}

## Le dialogue avec l'IA

La carte reçoit ses ordres par une liaison série à 115 200 bauds. Les messages sont encodés en **CBOR**, une sorte de JSON compact, et portent un code de contrôle (CRC) : si un parasite électrique modifie un octet, le message est rejeté. En retour, la carte envoie sa position et l'état de la commande en cours.

Les numéros de messages sont définis côté IA dans [asser_message.py](https://github.com/EsialRobotik/Ia-Python/blob/main/ia/asservissement/asser_message.py), et côté carte dans [src/Communication](https://github.com/EsialRobotik/asserv_chibios/tree/master/src/Communication).
