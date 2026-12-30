---
title: Écrire une stratégie
linkTitle: Stratégie
description: Des objectifs, des étapes, des drapeaux, et un miroir pour l'autre couleur.
weight: 4
---

Une stratégie est une liste d'**objectifs** (« ramasser les caisses », « les déposer »), eux-mêmes découpés en **étapes** (« aller ici », « ouvrir les pinces », « attendre la 85ᵉ seconde »).

## Un script plutôt qu'un long JSON

Le fichier `strategy.json` est long et répétitif. Nous le générons donc avec un script Python, bien plus court. En voici un extrait, simplifié :

```python
tasks_list = TaskList(mirror_size=3000)
tasks_list.add(GoToAstar(desc="Position caisse 3", position_x=850, position_y=1150))
tasks_list.add(Face(desc="On s'aligne", position_x=2000, position_y=1150))
tasks_list.add(Manipulation(desc="On lève l'ascenseur", action_id="lever"))

self.objectifs_couleur_0.append(tasks_list.generate_objective(
    name="Ramassage caisses 3", id=2, score=0, priority=1))
self.objectifs_couleur_3000.append(tasks_list.generate_mirror_objective(
    name="Ramassage caisses 3", id=2, score=0, priority=1))
```

Les stratégies de l'année sont dans `strategy/main/2026/`. Chaque script écrit la stratégie du robot et les fichiers nécessaires au [simulateur](/docs/ia/simulateur).

## Une seule stratégie pour deux couleurs

La table étant symétrique, chaque équipe joue d'un côté ou de l'autre selon sa couleur. Nous n'écrivons qu'un côté : `generate_mirror_objective` calcule l'autre. Moins de texte à recopier, c'est moins d'erreurs. Une étape peut aussi avoir une version propre à chaque couleur.

## Les étapes disponibles

| Étape | Effet |
|---|---|
| `Go`, `GoTo`, `GoToBack`, `GoToChain` | Déplacements directs |
| `GoToAstar` | Déplacement avec [recherche de chemin](/docs/ia/chemin) |
| `Face`, `OrbitalTurn` | Rotations |
| `Manipulation` | Joue un geste de `actions/` |
| `Wait`, `WaitChrono` | Attend une durée, ou un moment du match |
| `AddZone`, `DeleteZone` | Ajoute ou retire un obstacle de la carte |
| `SetSpeed`, `SetPosition`, `HaltAsserv` | Agit sur l'asservissement |
| `ResetFlag` | Baisse un drapeau |

{{< note >}}
`GoToAstar` garde le nom de l'algorithme A\*, que nous n'utilisons plus. Il appelle bien la méthode actuelle.
{{< /note >}}

## Les drapeaux

Un **drapeau** est une information levée pendant le match, par exemple par la caméra : « la caisse 1 est à retourner ». Une étape ou un geste peut en exiger un (`needed_flag`). Les étapes peuvent aussi être interdites par un drapeau (`forbidden_flag`). C'est ce qui permet au robot de s'adapter sans multiplier les stratégies.
