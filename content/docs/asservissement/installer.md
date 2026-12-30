---
title: Installer, compiler et flasher
linkTitle: Installer et compiler
description: L'environnement Docker prêt à l'emploi, ou l'installation à la main sous Linux.
weight: 3
---

## Récupérer le code

ChibiOS est un sous-module du dépôt, à initialiser après le clone :

```bash
git clone https://github.com/EsialRobotik/asserv_chibios.git
cd asserv_chibios
git submodule update --init
```

## Avec VS Code et Docker (conseillé)

Le dépôt contient un environnement de développement complet. Il vous faut [Docker](https://www.docker.com/) et l'extension [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) de VS Code. Ouvrez le dossier, puis choisissez « Reopen in Container » : le compilateur et les outils de programmation de la carte sont déjà installés.

Le conteneur accède aux périphériques USB du système Linux qui l'héberge.

{{< a-completer "La marche à suivre sous Windows pour que la carte USB soit visible dans le conteneur." >}}

## À la main, sous Linux

```bash
sudo apt install openocd binutils-arm-none-eabi gcc-arm-none-eabi \
  libnewlib-arm-none-eabi libstdc++-arm-none-eabi-newlib gdb-multiarch
```

## Compiler

Indiquez toujours le robot visé. Il correspond à un dossier de `src/Robots/`.

```bash
make ROBOT=Princess_new all
```

| Robot | Usage |
|---|---|
| `Princess_new`, `Princess` | Notre robot principal, version actuelle et version précédente |
| `PAMI` | Nos petits robots |
| `PMX` | Le robot de PMRobotix |
| `Simulation` | Un programme pour PC, avec des moteurs simulés : aucun matériel requis |
| `Simu_F446`, `Simu_G431` | Des moteurs simulés, mais sur une vraie carte |

GitHub compile les principales variantes à chaque modification : une erreur se voit tout de suite.

## Flasher et déboguer

```bash
make ROBOT=Princess_new flash
```

Pour déboguer, lancez `make ROBOT=Princess_new debug`, puis dans un autre terminal :

```bash
gdb-multiarch build/asservNucleo.elf -ex "target remote :3333"
```
