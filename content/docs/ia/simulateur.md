---
title: S'entraîner sans robot
linkTitle: Simulateur
description: Jouer une stratégie sur ordinateur, suivre un match en direct ou le rejouer.
weight: 8
---

Le simulateur dessine la table et y joue les stratégies, sans aucun matériel. Vous pouvez commencer avant même d'avoir construit votre robot.

```bash
make simulator
# ou, si make n'est pas disponible :
python simulator/simulator.py
```

| Mode | À quoi il sert |
|---|---|
| **Manuel** | Placer un robot et le déplacer à la main |
| **Stratégies** | Jouer les stratégies de tous les robots, en continu ou pas à pas |
| **Temps réel** | Suivre un match en direct, grâce au [Rabbit Control Center](/docs/ia/communication) |
| **Relecture logs** | Rejouer un match passé à partir de son journal |

La relecture est notre outil préféré quand un robot se trompe : on revoit la scène, on fait une hypothèse, on la teste.

{{< a-completer "Capture d'écran du simulateur pendant une stratégie." >}}

{{< note >}}
Nous avons aussi un simulateur plus ancien, qui fonctionne dans un navigateur : [PrincessViewer](https://github.com/EsialRobotik/Simulateur).
{{< /note >}}
