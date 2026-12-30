---
title: Tester chaque composant
linkTitle: Tester
description: Vérifier un servomoteur, un capteur ou une stratégie sans lancer toute l'IA.
weight: 9
---

Avant de tout assembler, on vérifie chaque pièce :

```bash
python ia/test.py {mode} {annee} {robot} {niveau}
# par exemple
python ia/test.py ax12 2026 princess DEBUG
```

| Mode | Ce qui est testé |
|---|---|
| `chrono`, `pullcord`, `color` | Chronomètre, tirette, sélecteur de couleur |
| `nextion` | Écran tactile |
| `ax12` | Servomoteurs AX-12 |
| `srf04`, `srf08`, `lidar` | Capteurs de distance |
| `asserv` | Dialogue avec l'asservissement |
| `callage` | Séquence de calage contre les bordures |
| `actions` | Gestes, lancés à la main depuis la console |
| `pathfinding` | Recherche de chemin |
| `strategy` | Déroulement de la stratégie |
| `log_socket`, `com_socket` | Connexions au serveur |

Le niveau de détail va de `DEBUG`, très bavard, à `CRITICAL`.
