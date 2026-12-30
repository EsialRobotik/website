---
title: Par où commencer
description: Un parcours en trois étapes, et des expériences pour comprendre chaque notion.
weight: 1
---

## Un parcours en trois étapes

1. **Utiliser** nos outils tels quels, en simulation. Aucun robot n'est nécessaire : le [simulateur de l'IA](/docs/ia/simulateur) tourne sur un ordinateur ordinaire.
2. **Adapter** la configuration à votre robot : ses dimensions, ses moteurs, ses capteurs. Une équipe débutante peut s'arrêter ici et avoir déjà un robot qui se déplace.
3. **Modifier** le code pour y ajouter vos idées.

## Ce que chaque brique demande

| Brique | Compétences utiles | Matériel |
|---|---|---|
| [Asservissement](/docs/asservissement) | Bases d'électronique, compilation de C++, un peu de Linux | Carte Nucleo, carte de puissance, deux moteurs, deux codeurs |
| [IA](/docs/ia) | Bases de Python et de programmation objet | Raspberry Pi, ou un simple ordinateur pour simuler |

## Comprendre en manipulant

Chaque brique met en pratique une notion vue en cours.

| Notion | Où dans le robot | Expérience à essayer |
|---|---|---|
| Moyenne, angle, périmètre | Odométrie | Pousser le robot à la main sur 1 m et comparer avec la distance qu'il annonce |
| Boucle de correction | Asservissement | Changer un réglage et observer la courbe : trop faible, le robot traîne ; trop fort, il oscille |
| Vitesse et accélération | Rampe d'accélération | Comparer un départ brutal et un départ progressif |
| Graphes, plus court chemin | Recherche de chemin | Placer un obstacle, deviner le trajet, puis vérifier avec le programme |
| Vitesse du son | Détection | Approcher la main d'un capteur et retrouver la distance à partir du temps d'écho |
| Traitement d'image | Caméra | Présenter une étiquette à la caméra, puis la cacher à moitié |
| Programmation | Stratégie | Écrire une courte stratégie et la voir jouée dans le simulateur |

## Demander de l'aide

Écrivez-nous à [asso@esialrobotik.fr](mailto:asso@esialrobotik.fr) ou sur le [Discord de la coupe](https://discord.gg/tteC3Cp). Un robot qui ne roule pas droit se règle souvent plus vite à deux.
