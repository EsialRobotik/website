---
title: Mettre à jour les robots
linkTitle: Déployer
description: Envoyer le code sur un robot par Wi-Fi, en une commande.
weight: 10
---

Avec six robots à entretenir entre deux matchs, ouvrir chacun pour y brancher un câble prendrait un temps fou et finirait par abîmer une connexion. Nos scripts envoient donc le code par Wi-Fi :

```bash
make deploy-princess
make deploy-pami1
make deploy-server
```

## Préparer un robot

Copiez `.env.dist` en `.env.princess`, puis indiquez comment joindre le robot :

```bash
DEPLOY_SERVER_HOST=192.168.0.10
DEPLOY_SERVER_DIR=IAPYTHON
DEPLOY_SERVER_USER=pi
DEPLOY_SERVER_IDENTITY_FILE_PATH=/chemin/vers/la/cle
```

Le script se connecte en SSH et n'envoie que les fichiers modifiés, grâce à rsync. Il faut donc un terminal Linux, ou équivalent sous Windows.

{{< note >}}
rsync **supprime** aussi du robot les fichiers disparus du projet, dans les dossiers qu'il envoie. Ne modifiez pas le code directement sur le robot : vous perdriez vos changements.
{{< /note >}}

Pour voir toutes les commandes, tapez `make`. Il paraît que l'une d'elles fait du café.
