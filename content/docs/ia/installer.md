---
title: Installer et lancer l'IA
linkTitle: Installer et lancer
description: Sur un ordinateur pour simuler, sur un Raspberry Pi pour jouer.
weight: 1
---

## Récupérer le projet

```bash
git clone https://github.com/EsialRobotik/Ia-Python.git
cd Ia-Python
python3 -m venv --system-site-packages env
source env/bin/activate        # Windows : .\env\Scripts\activate.bat
pip install -r requirements.txt
export PYTHONPATH=$PYTHONPATH:.
```

Ajoutez la dernière ligne à votre `.bashrc` pour ne pas la retaper. Sous Windows, créez une variable d'environnement `PYTHONPATH` avec la valeur `.`.

{{< note >}}
**Sans robot**, tout n'est pas utile : `picamera2`, par exemple, est réservée au Raspberry Pi. Si elle refuse de s'installer sur votre ordinateur, installez seulement de quoi simuler et préparer des stratégies : `pip install PySide6 shapely`.
{{< /note >}}

## Sur le Raspberry Pi

Nous utilisons des Pi 3, Pi 5 et Pi Zero 2. Si l'installation échoue :

```bash
sudo apt update
sudo apt install build-essential python3-dev libcap-dev python3-gpiozero python3-picamera2
```

Si l'IA ne démarre pas ensuite :

```bash
pip install --upgrade --ignore-installed picamera2 simplejpeg
```

## Jouer un match

```bash
python ia/main.py 2026 princess INFO
```

Les paramètres sont l'année, le robot et le niveau de détail du journal. L'année et le robot désignent un dossier de `config/`. Avec `--step-by-step`, l'IA attend une touche entre chaque étape : pratique pour mettre au point une stratégie.

Pour vérifier un composant isolé, voir [Tester](/docs/ia/tester).
