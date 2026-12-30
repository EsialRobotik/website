---
title: Régler son asservissement
linkTitle: Réglage pas à pas
description: Du sens des codeurs au réglage fin des accélérations, dans l'ordre, avec les courbes à obtenir.
weight: 8
---

C'est l'étape la plus longue. Suivez l'ordre : chaque réglage s'appuie sur le précédent. Si vous bloquez, [écrivez-nous](/association#nous-contacter), c'est là que notre aide est la plus utile.

## Avant de commencer

- Les moteurs, la carte de puissance et les codeurs sont branchés et répondent.
- Le robot est alimenté par la batterie qu'il aura en match.
- [PlotJuggler](/docs/asservissement/plotjuggler) reçoit les données.
- Vous avez décidé où est l'avant du robot, donc sa droite et sa gauche.

{{< note >}}
**Prudence.** Surélevez le robot pour les premiers essais, et gardez l'arrêt d'urgence à portée de main.
{{< /note >}}

## 1. Le sens des codeurs

Affichez `raw_encoder/left` et `raw_encoder/right`. Tournez la roue droite à la main : la courbe **droite** doit bouger. Poussez ensuite le robot vers l'avant : les deux courbes doivent être **positives**.

![Deux courbes négatives](encodeur_ko.png "Les deux codeurs sont dans le mauvais sens")

![Une courbe positive et une courbe négative](encodeur_ko2.png "Seul le codeur gauche est dans le mauvais sens")

![Deux courbes positives](encodeur_ok.png "C'est bon !")

## 2. Le sens des moteurs

Coupez d'abord l'asservissement, puis faites tourner un moteur :

```bash
asserv enablemotor 0
asserv motorspeed r 10
```

Le moteur droit doit tourner vers l'avant. Sinon, inversez le sens ou les moteurs dans votre configuration, puis vérifiez le gauche.

## 3. Les dimensions du robot

Dans `config.h` :

- `ENCODERS_WHEELS_RADIUS_MM` : le rayon des roues qui portent les codeurs ;
- `ENCODERS_WHEELS_DISTANCE_MM` : l'écart entre ces deux roues ;
- `ENCODERS_TICKS_BY_TURN` : le nombre d'impulsions par tour.

Indiquez aussi les vitesses maximales. Elles doivent être **réellement atteignables** par votre robot.

## 4. Une première limite d'accélération

Choisissez une valeur réaliste, sans chercher la perfection. Pour un robot qui atteint 1 m/s, essayez 0,66 m/s², soit 1,5 seconde pour atteindre la vitesse maximale.

## 5. La vitesse de chaque roue

Réglez chaque PI séparément, avec les commandes de PlotJuggler.

![Fenêtre de commande et courbe de vitesse de la roue gauche](commande_roue_gauche.png "Essai de la roue gauche")

Augmentez d'abord **Kp** pour obtenir un comportement correct, puis **Ki** pour gagner en rapidité et supprimer l'écart restant. Parfois, un petit Kp et un grand Ki marchent mieux : essayez.

![La vitesse mesurée n'atteint pas la consigne](reglage_vitesse_trop_faible.png "Réglage trop faible : la roue traîne")

![La vitesse mesurée oscille autour de la consigne](reglage_vitesse_trop_fort.png "Réglage trop fort : la roue oscille")

Vérifiez à 100 %, 80 %, 50 % et 20 % de la vitesse maximale, puis à basse vitesse. Gardez la consigne 1,5 à 2 secondes pour vous assurer qu'elle est tenue.

Donnez enfin la même consigne aux deux roues. Si elles réagissent de la même façon et que le robot avance à peu près droit, c'est gagné.

![Les vitesses des deux roues se superposent](consigne_vitesse_2roeus.png "Les deux roues ensemble")

## 6. La distance et l'angle

Ce sont de simples gains proportionnels. Le robot doit atteindre sa position **sans osciller**. S'il dérape un peu au démarrage, ce n'est pas grave : l'étape suivante s'en occupe.

![La distance atteint la consigne sans la dépasser](reglage_dist_ok.png "Bon réglage")

![La distance met trop longtemps à atteindre la consigne](reglage_dist_tropfaible.png "Trop faible")

![La distance dépasse la consigne et oscille](reglage_dist_trop_fort.png "Trop fort")

## 7. Le réglage fin des accélérations

Le robot ne doit plus déraper, et la vitesse limitée doit rester atteignable. En angle, une seule valeur suffit :

![Consigne d'angle avant et après la limite d'accélération](acceleration_angle.png "Limite d'accélération en angle")

En distance, cela dépend du limiteur choisi dans [votre instance](/docs/asservissement/adapter) :

- `AdvancedAccelerationLimiter` : une accélération à l'arrêt, une autre plus forte une fois lancé, et la vitesse à partir de laquelle appliquer la seconde ;
- `AccelerationDecelerationLimiter` : accélération et freinage, en marche avant et arrière, plus un coefficient d'amortissement pour freiner un peu plus tôt, car le calcul ignore l'inertie du robot.

![Consigne de distance avant et après la limite d'accélération](acceleration_dist.png "Limite d'accélération en distance")

## 8. Les seuils d'arrivée

Il reste à dire au robot quand il est arrivé :

- l'erreur de distance et l'erreur d'angle acceptées ;
- l'angle au-delà duquel il tourne sur place avant d'avancer ;
- la distance sous laquelle il ne corrige plus son angle.

La page [Commandes](/docs/asservissement/commandes) explique à quoi servent ces seuils. À titre d'exemple, nos PAMI acceptent 2,5 mm et 0,02 radian.
