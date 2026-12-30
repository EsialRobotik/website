---
title: Configurer un robot
linkTitle: Configuration
description: Les fichiers JSON qui décrivent le robot et ses gestes.
weight: 3
---

Chaque robot a son dossier, rangé par année :

```text
config/2026/
├── table.json          la table et ses zones interdites
└── princess/
    ├── config.json     le matériel et les réglages
    ├── strategy.json   la stratégie, générée par un script
    └── actions/        un fichier par geste
```

## config.json

| Section | Contenu |
|---|---|
| `matchDuration` | Durée du match, en secondes |
| `marge` | Distance gardée autour des obstacles, en mm |
| `gpioPullCord` | Broche de la tirette |
| `loggerSocket`, `comSocket` | Adresses du [serveur](/docs/ia/communication) |
| `detection` | Position, angle et seuil de chaque capteur |
| `asserv` | Port série et séquence de calage pour chaque couleur |
| `actions` | Servomoteurs, caméra, et gestes à jouer au démarrage |

Voici par exemple le capteur central de Princess, qui s'arrête pour un obstacle à moins de 40 cm :

```json
{
  "type": "srf04",
  "desc": "Milieu",
  "trigger": 10, "echo": 9,
  "x": 150, "y": 0, "angle": 0,
  "threshold": 400
}
```

## Décrire un geste

Un geste est un petit fichier JSON dans `actions/`. Son nom de fichier sert d'identifiant. Voici une pince qui ne tourne que si la caméra l'a demandé :

```json
{
  "type": "AX12",
  "description": "Tourne la pince 1 à 180° si rotateNut1",
  "needed_flag": "rotateNut1",
  "payload": { "type": "position", "id": 20, "angleDegree": 300 }
}
```

| Type | Effet |
|---|---|
| `AX12` | Commande un servomoteur AX-12 |
| `pwm_servo` | Commande un servomoteur classique |
| `actuator` | Envoie des commandes à une carte par liaison série |
| `wait`, `wait_chrono` | Attend une durée, ou un moment précis du match |
| `camera_init` | Prépare la caméra, une seule fois au démarrage |
| `camera_detect_aruco` | Prend une photo et [reconnaît les étiquettes](/docs/ia/perception) |
| `list` | Enchaîne plusieurs gestes |
| `list_join` | Lance plusieurs gestes en même temps et attend qu'ils soient tous finis |

## Ajouter un type de geste

Créez une classe dans `ia/actions/types/`. Le décorateur suffit à l'enregistrer :

```python
from ia.actions.registry import action_type
from ia.actions.threaded_action import ThreadedAction

@action_type("mon_type")
class MonAction(ThreadedAction):
    def _run(self):
        # Le travail à faire. Vérifiez self._stop_requested pour pouvoir l'arrêter.
        self._finished = True
```

Le détail de chaque paramètre est dans le [README des actions](https://github.com/EsialRobotik/Ia-Python/blob/main/ia/actions/README.md).
