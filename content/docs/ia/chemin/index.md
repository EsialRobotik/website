---
title: Trouver son chemin
linkTitle: Recherche de chemin
description: Pourquoi nous avons remplacé 60 000 cases par 41 points.
weight: 5
---

Le problème : aller d'un point à un autre par le plus court chemin, sans rien percuter.

## Première idée : quadriller la table

On découpe la table en petites cases et on les explore de proche en proche avec un algorithme classique, **A\*** (prononcez « A star »). Cela marche, mais les cases sont nombreuses : avec des cases de 1 cm, il y en aurait 60 000. Notre version Python était trop lente pour un match. En 2025, nous l'avons réécrite en Lua, un langage plus rapide. C'était mieux, mais compliqué à maintenir.

## Deuxième idée : changer de question

Imaginez un élastique tendu entre le départ et l'arrivée : il ne touche que les **coins** des obstacles. Inutile donc d'examiner toute la table.

1. On élargit chaque obstacle d'une marge, pour tenir compte de la taille du robot.
2. On relie tous les coins qui « se voient » en ligne droite. C'est un **graphe de visibilité**.
3. On cherche le plus court trajet dans ce réseau avec l'algorithme de **Dijkstra**.

Sur la table 2026, 41 points remplacent les dizaines de milliers de cases.

![À gauche, le chemin le plus court. À droite, le détour quand un adversaire barre la route.](chemin.png "Trajets calculés par notre code sur la table 2026. En gris les obstacles, en rose clair la marge de sécurité, en bleu les liaisons possibles, en rose vif le chemin retenu.")

Le réseau est préparé avant le départ, puis simplement corrigé quand un obstacle disparaît.

## Ce qu'on en retient

**Mieux représenter le problème a été plus efficace que calculer plus vite.**

Le code est dans [visibility_graph.py](https://github.com/EsialRobotik/Ia-Python/blob/main/ia/pathfinding/visibility_graph.py). Il s'appuie sur la bibliothèque Shapely pour la géométrie. Pour l'essayer : `python ia/test.py pathfinding 2026 princess INFO`.
