---
title: Voir les courbes avec PlotJuggler
linkTitle: PlotJuggler
description: Afficher en direct ce que calcule la carte, et la régler depuis un ordinateur.
weight: 7
---

Régler un asservissement à l'aveugle est décourageant. Notre carte envoie donc ses calculs en direct par USB à un ordinateur, où [PlotJuggler](https://www.plotjuggler.io/) les affiche sous forme de courbes. Notre extension permet aussi d'envoyer des commandes et de modifier les réglages, sans reprogrammer la carte.

## Installer l'extension

Le code et la marche à suivre sont dans le dépôt [plotjuggler_asservstream_plugin](https://github.com/EsialRobotik/plotjuggler_asservstream_plugin). En résumé, sous Linux :

```bash
sudo apt install libconfig++-dev
git clone https://github.com/EsialRobotik/plotjuggler_asservstream_plugin.git
cd plotjuggler_asservstream_plugin
git submodule update --init

# PlotJuggler
cd PlotJuggler && mkdir build && cd build
cmake .. && make && sudo make install

# L'extension
cd ../../asserv_stream_plugin && mkdir build && cd build
cmake .. && make
```

Dans PlotJuggler, ouvrez « App », « Préférences », « Plugin », ajoutez le dossier `asserv_stream_plugin/build`, puis redémarrez.

## Se connecter

Lancez l'extension `asserv_stream` et choisissez le port de la carte, en général `/dev/ttyACM0` ou `/dev/ttyACM1`. Une seconde fenêtre s'ouvre pour envoyer les commandes.

{{< a-completer "Capture d'écran de la fenêtre de commandes et de réglage." >}}

## Les données disponibles

| Courbe | Contenu |
|---|---|
| `raw_encoder/right`, `left` | Impulsions de chaque codeur |
| `angle_regulator/goal`, `accumulator` | Angle visé et angle actuel, en rad |
| `angle_regulator/output`, `limited_output` | Consigne calculée, avant et après la limite d'accélération |
| `distance_regulator/goal`, `accumulator` | Distance visée et distance actuelle, en mm |
| `distance_regulator/output`, `limited_output` | Consigne en mm/s, avant et après la limite d'accélération |
| `speed/right/goal`, `current` | Vitesse demandée et vitesse estimée de la roue, en mm/s |
| `speed/right/outputConsign` | Puissance envoyée au moteur, de −100 % à 100 % |
| `speed/right/output_consign_integrated` | Part de l'intégrale dans cette puissance |

Les courbes `speed/left` sont identiques, pour la roue gauche. Un bouton permet d'afficher les données groupées ou à plat :

![Le bouton d'affichage groupé dans PlotJuggler](group.png)

## En cas de problème

- **Le port refuse de s'ouvrir** : c'est normal pendant quelques secondes après le branchement. Insistez.
- **Les données sont incohérentes après un redémarrage de la carte** : videz-les avec « Data », « Clear data points », ou Ctrl+Maj+C.
