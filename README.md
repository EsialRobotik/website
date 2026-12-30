# Site web d'ESIAL Robotik

Site statique généré par [Hugo](https://gohugo.io). Tout le contenu est en Markdown dans `content/`. À chaque push sur `main`, GitHub régénère le site et le publie.

## Ajouter un carnet de bord

Le plus simple, sans rien installer :

1. Ouvrir [ce lien pour créer un fichier](https://github.com/EsialRobotik/website/new/main/content/carnets).
2. Le nommer avec la date de la séance : `2027-01-09.md`.
3. Coller le carnet tel quel, puis cliquer sur « Commit changes ».

Le site s'occupe du titre, du classement par saison et des liens. Une ligne comme `⚙️ Mécanique`, suivie d'une liste, devient automatiquement un intertitre.

**Avec des photos**, créer plutôt un dossier `2027-01-09/` qui contient `index.md` et les images, puis écrire dans le texte :

```markdown
![Description de la photo](pince.jpg "Légende affichée sous la photo")
```

**Avec un titre**, commencer le fichier par :

```markdown
---
title: "La pince attrape enfin les briques"
---
```

## Compléter une année de robots

Chaque année a son dossier dans `content/robots/`.

- **Photos** : les déposer dans le dossier. Elles s'affichent toutes seules, et `bras-ventouse.jpg` aura pour légende « Bras ventouse ». La photo nommée `couverture.jpg` sert de vignette. La section `legendes` de `index.md` permet d'écrire une légende plus précise.
- **Résultats** : compléter `classement`, `points` et `matchs` en haut de `index.md`.

Nouvelle année : copier le dossier précédent et changer le contenu de `index.md`. Retirer `encours: true` une fois la coupe passée.

> **Position GPS des photos.** Les téléphones l'enregistrent dans l'image, et ce dépôt est public. Désactiver la localisation de l'appareil photo ou retirer les métadonnées avant d'ajouter une image.

## Modifier la documentation

Les pages sont dans `content/docs/`. `weight` fixe l'ordre dans le menu. Un nouveau dossier avec un `_index.md` crée un groupe dans le menu.

| Écrire | Pour obtenir |
|---|---|
| `{{< a-completer "Schéma de câblage" >}}` | Un encadré qui signale un contenu manquant |
| `{{< note >}}…{{< /note >}}` | Un encadré d'information |
| `{{< video "ID_YOUTUBE" "Titre" >}}` | Une vidéo, chargée seulement au clic |
| `[texte](/docs/ia/chemin)` | Un lien interne, vérifié à la génération |

Pour retrouver tout ce qui reste à compléter : `git grep a-completer content`.

## Voir le site sur son ordinateur

Installer [Hugo](https://gohugo.io/installation/), version 0.173.2 ou plus récente (sous Windows : `winget install Hugo.Hugo.Extended`), puis :

```bash
hugo server
```

Le site s'affiche sur <http://localhost:1313/website/> et se met à jour à chaque enregistrement.

## Mise en ligne

**Première fois** : dans les réglages du dépôt sur GitHub, « Pages », choisir « GitHub Actions » comme source.

**Brancher `esialrobotik.fr`** :

1. Dans « Settings », « Pages », indiquer `www.esialrobotik.fr` comme domaine personnalisé.
2. Chez LWS, remplacer l'enregistrement A de `esialrobotik.fr` par quatre enregistrements : `185.199.108.153`, `185.199.109.153`, `185.199.110.153` et `185.199.111.153`.
3. Faire pointer `www` (CNAME) vers `esialrobotik.github.io`.
4. **Ne pas toucher** aux enregistrements `MX`, `mail` et `TXT` : les e-mails en dépendent.
5. Quand GitHub le propose, cocher « Enforce HTTPS ».

Les anciennes adresses du blog redirigent vers les articles archivés.

## Changer de version de Hugo

La version est figée dans `.github/workflows/publier.yml`, avec sa somme de contrôle. Rien n'oblige à la changer tant que le site fonctionne.
