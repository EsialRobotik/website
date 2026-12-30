---
title: IA modulaire
description: Décider où aller et quoi faire, avec des fichiers de configuration. En Python sur Raspberry Pi.
weight: 20
---

Le mot « IA » évoque aujourd'hui les réseaux de neurones. **La nôtre n'apprend pas toute seule** : c'est un programme en Python qui observe, décide et agit selon des règles que nous avons écrites. On peut donc expliquer chacune de ses décisions, ce qui est précieux quand on n'a que quelques minutes entre deux matchs pour comprendre une erreur.

## Trois principes

- **Des modules indépendants.** Stratégie, déplacements, actions, détection et communication sont séparés, comme les postes d'une cuisine de restaurant. On peut en améliorer un sans perturber les autres.
- **Un comportement écrit dans des fichiers.** Les stratégies et les gestes du robot sont décrits en JSON, en dehors du code. Le même programme pilote ainsi Princess et les cinq PAMI : seule la configuration change.
- **Tout se teste séparément.** Un script vérifie un par un les servomoteurs, les capteurs, les déplacements ou la stratégie.

## Trois versions, une même idée

Nous utilisons ce concept depuis 2017. Les deux premières versions, en Java, sont devenues difficiles à maintenir : la bibliothèque dont elles dépendaient sur Raspberry Pi n'était plus mise à jour. Nous avons tout converti en Python, plus universel, sans toucher à l'idée de départ : piloter le robot par sa configuration.

En 2026, nous l'avons installée sur les Raspberry Pi Zero de nos PAMI. L'adaptation a été très simple, et chaque amélioration profite désormais à toute la flotte.

Le code est sur [GitHub](https://github.com/EsialRobotik/Ia-Python).
