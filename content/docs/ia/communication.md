---
title: Faire jouer les robots ensemble
linkTitle: Communication
description: Le Rabbit Control Center, qui relaie les messages et rassemble les journaux.
weight: 7
---

Les robots sont reliés en Wi-Fi à un petit serveur, le **Rabbit Control Center**. Il tourne sur son propre Raspberry Pi et :

- **relaie les messages** entre robots : « cette zone est libre, retire-la de ta carte », ou « lève ce drapeau » ;
- **rassemble les journaux** de tous les robots, pour comprendre un match après coup ;
- **affiche leur état** sur un écran : connecté, prêt, couleur choisie ;
- **alimente le simulateur**, qui peut suivre un match en direct.

Il gère aussi des interrupteurs, des écrans d'attente et de la musique, parce qu'un stand de lapins roses doit avoir de l'ambiance.

```bash
make rabbit
```

Son réglage se trouve dans `rabbit_control_center/config.json`. Côté robots, son adresse est indiquée dans les sections `loggerSocket` et `comSocket` de [config.json](/docs/ia/configuration).

{{< a-completer "Photo du Rabbit Control Center et capture de son interface." >}}
