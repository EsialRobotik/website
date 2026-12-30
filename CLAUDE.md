# CLAUDE.md

Consignes pour Claude Code dans ce dépôt. Le mode d'emploi destiné aux membres (ajouter un carnet, des photos, mettre en ligne) est dans `README.md` : le tenir à jour quand une procédure change.

## Le projet

Site statique de l'association ESIAL Robotik, généré par Hugo, sans thème externe ni dépendance npm. Il remplace l'ancien blog WordPress et, à terme, les wikis GitHub. Priorité : **rester simple à alimenter et à maintenir**. Ne pas ajouter de dépendance, de framework ou de service externe sans accord.

Public : des étudiants et des équipes de la Coupe de France de Robotique, avec un léger bagage technique.

## Commandes

```bash
hugo server    # aperçu sur http://localhost:1313/website/
hugo --gc --minify --printPathWarnings --destination ../website-public    # contrôle complet
```

- Un lien interne ou une image introuvable dans le Markdown fait échouer la génération : c'est voulu.
- Une génération propre n'affiche ni `WARN` ni `ERROR`.
- La version de Hugo est figée dans `.github/workflows/publier.yml`, avec sa somme SHA-256. Changer les deux ensemble.
- Un push sur `main` publie le site. Ne committer et ne pousser que sur demande.

## Organisation

| Chemin | Contenu |
|---|---|
| `content/docs/` | Documentation. Un dossier avec `_index.md` = un groupe repliable du menu |
| `content/robots/AAAA/` | Une année : fiche dans l'en-tête de `index.md`, photos à côté |
| `content/carnets/` | Carnets de bord, un fichier ou dossier `AAAA-MM-JJ` par séance |
| `content/association/` | Présentation et contacts |
| `layouts/` | Gabarits. `_partials/` : morceaux communs, `_shortcodes/` : encadrés et vidéos, `_markup/` : rendu des liens, images, titres et tableaux |
| `assets/css/site.css`, `assets/js/site.js` | Tout le style et tout le JavaScript |

## Règles de contenu

- Tout est en français, accents compris : textes, commentaires et noms de classes CSS.
- Phrases courtes, exemples concrets. Expliquer le problème avant la solution, et raconter aussi ce qui n'a pas marché.
- **Vérifier les faits techniques dans le code**, pas dans les wikis, qui ont pris du retard. Dépôts : `EsialRobotik/asserv_chibios` et `EsialRobotik/Ia-Python`, souvent clonés à côté de celui-ci.
- Ne rien inventer. Une information manquante (résultat, cote, référence, photo) se signale avec `{{< a-completer "…" >}}` ou reste vide.
- **Ne pas réécrire les carnets** : ils sont publiés tels que leur auteur les a écrits. Les articles `archive: true` viennent de l'ancien blog ; garder leurs `aliases`, qui redirigent les anciennes adresses.
- Les carnets de 2022 à 2026 viennent des mails de l'association. Avant de publier un carnet, retirer et signaler : codes et mots de passe, liens vers des documents partagés (Google Docs, Framadate), adresses mail, noms de mineurs. Ne pas publier les comptes rendus d'AG ni les débriefs internes sans accord.
- Le contact public est `asso@esialrobotik.fr`. Pas d'adresse personnelle.

## Images

- Le dépôt est public : retirer **toutes les métadonnées** des photos avant de les ajouter, surtout la position GPS. Le redimensionnement de Hugo ne nettoie que les copies du site, pas l'original versionné.
- Réduire à 1800 px de côté au maximum avant de committer.
- Dans une année de robots : `couverture.jpg` sert de vignette, `legendes` donne les légendes. Sans couverture, `vignette` désigne une vidéo YouTube.
- Toujours écrire un texte alternatif qui décrit l'image.

## Comment ça marche, et les pièges

- **Date des carnets** : elle vient du nom de fichier, sauf si l'en-tête contient `date`. Sans titre, la page s'appelle « Carnet du … » (`_partials/titre.html`). Utiliser ce partial plutôt que `.Title`.
- **Saisons** : la saison N va de septembre N-1 à août N (`_partials/saison.html`). C'est ce qui relie les carnets aux années de robots.
- **Rubriques** : une ligne « emoji + mot » suivie d'une liste devient un intertitre (`_partials/rubriques.html`). Un carnet collé depuis Discord doit continuer à fonctionner sans retouche.
- **Adresses** : le site vit pour l'instant sous `/website/`. Ne jamais écrire `href="/…"` en dur ni `"/" | relURL`, qui perd ce préfixe. Utiliser `.RelPermalink` ou `site.Home.RelPermalink`. Dans le Markdown, écrire `[texte](/docs/ia)` : le lien est converti.
- **Précédent / suivant** : dans Hugo, `Pages.Next` et `Pages.Prev` d'une collection sont inversés par rapport à l'intuition. L'ordre actuel est bon.
- **Vidéos** : YouTube n'est contacté qu'au clic. Les miniatures sont copiées à la génération, qui a donc besoin d'Internet. Ne pas ajouter de contenu tiers chargé d'office ni de traceur.

## Design

- Couleurs du logo, définies en variables en haut de `site.css` : magenta, noir, orange carotte. Toute nouvelle couleur doit avoir sa version sombre.
- Le logo a des traits noirs : il lui faut un fond clair en mode sombre.
- Menu de la documentation : groupes repliables, seul celui de la page affichée est ouvert, et **jamais de barre de défilement propre au menu**.
- Pas de lien « Modifier cette page sur GitHub » en bas des pages : retiré à la demande de l'équipe.
- Carnets : saisons repliables, seule la plus récente est ouverte.
- Après un changement visuel, regarder le résultat sur ordinateur et sur téléphone (390 px), en clair et en sombre.
