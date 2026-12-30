---
title: Architecture
description: Deux cartes, quatre responsables, et le déroulement d'un match.
weight: 2
---

## Deux cartes, deux métiers

Quand vous marchez vers une porte, vous décidez d'y aller, mais vous ne pensez pas à chaque muscle. Notre robot fonctionne de la même façon. Un Raspberry Pi joue le rôle du cerveau : il décide. Une carte Nucleo joue le rôle du cervelet : elle gère le mouvement.

![L'IA reçoit les capteurs, commande les actionneurs, dialogue avec les autres robots et envoie des destinations à l'asservissement](archi.png "Les deux cartes du robot et ce qu'elles échangent")

**Pourquoi deux cartes ?** Le contrôle des moteurs doit tourner à intervalles parfaitement réguliers, 600 fois par seconde sur Princess. Un ordinateur classique fait trop de choses à la fois pour le garantir. À l'inverse, analyser une image demande la puissance d'un véritable ordinateur.

## Les dossiers du projet

| Dossier | Rôle |
|---|---|
| `ia/` | Le programme qui tourne sur le robot |
| `config/` | La configuration de chaque robot, année par année |
| `strategy/` | Les scripts qui génèrent les stratégies |
| `simulator/` | Le simulateur, sur ordinateur |
| `rabbit_control_center/` | Le serveur qui relie les robots |

## Au cœur de l'IA

La boucle principale (`master_loop.py`) s'appuie sur des responsables spécialisés, les **managers** :

- **StrategyManager** choisit le prochain objectif ;
- **MovementManager** envoie les déplacements à l'asservissement ;
- **ActionManager** exécute les gestes : pinces, ascenseur, photo ;
- **DetectionManager** lit les capteurs et signale les obstacles ;
- **CommunicationManager** échange avec les autres robots.

En dessous, `ia/api/` contient un module par matériel : servomoteurs AX-12, écran, tirette, caméra, capteurs. Le reste du code n'a pas à connaître leurs détails.

## Le déroulement d'un match

1. Chargement de la configuration et initialisation du matériel.
2. Choix de la couleur et calage contre les bordures.
3. Attente de la tirette, puis départ du chronomètre.
4. Pour chaque objectif : calcul du chemin, déplacement, actions, et surveillance permanente des obstacles.
5. Arrêt complet à la fin du temps.
