Coucou les lapins 🐰

Aujourd'hui Tim est venu faire de la robotik avec nous \o/ Ça a été débug du wifi et de la liaison physique de l'uart des Raspberry PI, commande pour environ 460€ de matos et re-modélisation de la pince à caisses de noisettes.

🚚 Logistique

- Après deux oublis synchronisés de rdv cette semaine, la passation de 3 servomoteurs a réussi entre Gag et JBG

⚙️ Mécanique

- Assemblage du toit d'une PAMI avec la sur-élévation de 15mm : c'est parfait, tout rentre

⚡ Électronique

- A faire : changer de côté (= dé-souder / re-souder) les headers des contrôleurs moteurs de la PAMI Star pour pouvoir les brancher sur la carte PAMIA V2

💸 Achats

- Joints QUARKZMAN 70mm x 60mm x 5mm Nitrile Caoutchouc pour 9.11€ https://www.amazon.fr/QUARKZMAN-Caoutchouc-Plomberie-R%C3%A9paration-%C3%89tanch%C3%A9it%C3%A9/dp/B0BZP2SMQW
- 1 parquet de 4 moyeux de roues 6mm pour 10.99€ https://www.amazon.fr/raccords-guidage-accessoire-couplage-moteurs/dp/B0833NTD9M
- 1kg PLA rose pour 18.99€ https://www.amazon.fr/GEEETECH-Filament-imprimante-filament-bobine/dp/B0C9PY227Z/
- 12 micro servos avec pignon métal DMS-MG90 7.90€ avec 4.5€ de port sur al commande totale pièce https://www.gotronic.fr/art-servomoteur-dms-mg90-32266.htm
- 15 fusibles 5\*20mm fusion rapide 5A pour 2.70€ le lot https://www.gotronic.fr/art-fusible-rapide-5-0-a-200.htm
- 25 connecteurs ARD0101 pour surélever la rasperry PI zero 2w à 11.25 le lot https://www.gotronic.fr/art-connecteur-ard010-18114.htm
- 2 moteurs pour PAMI à 8.62€ pièce pour un total avec port de 25.87€ https://www.waveshare.com/dcgm-3865-12v-en-240rpm.htm
- 4 raspberry pi zero 2w pour 75.90€ port compris chez Kubii https://www.kubii.com/fr/cartes-nano-ordinateurs/3455-2110-raspberry-pi-zero-2-w.html#/version_pi_zero-w
- 2 lots de 2 adaptateurs microusb vers usb A femelle pour le dongle wifi de la raspberry pi zero 2w à 5.99€ pièce https://www.amazon.fr/BORLTER-CLAMP-Adaptateur-Portable-Smartphone/dp/B0DCBBYD6D/
- 2 lots de 2 cartes sd 32Go pour les PAMIs 19.42€/lot https://www.amazon.fr/SanDisk-m%C3%A9moire-microSDXC-Adaptateur-Vitesse/dp/B08J4HJ98L
- 4 Dongle Wifi 5GHz pour 10.44€ pièce https://www.amazon.fr/dp/B07KRCW6LZ
- 1 chargeur de batteries lifepo4 18650 pour 34.99€ https://www.amazon.fr/Chargeur-Batterie-Universel-Automatique-Rechargeable/dp/B09KPS3TVS
- 20 piles lifepo4 Soshine 3.2v 1800mAh à 47.39€ port inclus https://fr.aliexpress.com/item/1005006755596935.html
- Rail linéaire 250mm + 4 chariots MGN9C pour 31.06€ port inclus https://fr.aliexpress.com/item/33056324293.html

🧪 Tests

- Attrapage et rotation d'une caisse à noisette avec le POC : c'est pas mal, le grippe est bon, il reste à optimiser la taille pour pouvoir aligner 4 pinces les unes à côté des autres et fiabiliser la saisie

🪳 Débug

- Débug de la liaison série entre la PI Zero et la Nucléo : c'est la liaison bluetooth qui utilisait la liaison série physique, le désactiver à permis de récupérer cette liaison pour l'IA Python
- Même débug sur la Raspi4 de la Princesse : même pb, c'était le bluetooth activé qui monopolisait la liaison série

🎨 Modélisations

- Modélisé : rehausseur de 15mm pour surélever le toit des PAMI (https://cad.onshape.com/documents/494c3cd1ec87a0924f70e1b7/w/2985eb36ba49b79bea27f800/e/361f5027ecd20538d63a780d et https://cad.onshape.com/documents/494c3cd1ec87a0924f70e1b7/w/2985eb36ba49b79bea27f800/e/b67efbbe842754164be7359b)
- Modélisé : v1 POC pince caisse noisette (voir figure 1)
- Modélisation d'une v2 de la pince à caisse pour gagner en place et permettre l'alignement des 4 pinces les unes à côté des autres (voir figure 2)

🖨️ Impressions

- Imprimé : rehausseurs du toit de PAMI
- Imprimé : prototype de pince à caisse de noisette avec axe rotatif
- A imprimer : une PAMI complète pour le neveu de Gag
- A imprimer : le POC v2 de la pince à casse de noisettes

⚖️ Administratif

- Nous avons désormais un compte waveshare pour commander des moteurs \o/
- TNCY est inscrit avec nous à la CDR2026

![Première version de la pince à caisses de noisettes, avec crémaillère et pignon](pince-caisse-v1.png)

figure 1 : POC v1 pince caisse noisette

![Deuxième version de la pince à caisses de noisettes, plus compacte](pince-caisse-v2.png)

figure 2 : POC v2 pince caisse noisettes

Des bisous 😘
