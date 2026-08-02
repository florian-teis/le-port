# Le Port — Site vitrine

Site web statique du **Restaurant Le Port** (La Chaume, Les Sables-d'Olonne), maison de la mer **depuis 1938**.
Conçu sur le même modèle que le site jumeau **Le Prénom**, avec une direction artistique propre,
inspirée de l'identité de la maison : crème, bleu encre, jaune soleil (la façade) et lie-de-vin.

## Pages
- `index.html` — accueil (hero, concept, l'esprit, histoire, signatures, catégories, avis)
- `lamaison.html` — page éditoriale (le voyage, la criée, la cave, l'accueil)
- `carte.html` — la carte (entrées du large & d'ailleurs, la mer, côté terre, desserts, la cave)

Stack : HTML / CSS / JS **vanilla**. Polices : Playfair Display, Inter et Oswald (logotype).
Le logotype « LE PORT » est composé en CSS (pas d'image), décliné en version encre et claire.

## Aperçu en local
```bash
py -m http.server 5520 --directory "C:/Users/Florian/le-port"
# puis ouvrir http://localhost:5520
```

## Réservation
Par défaut, le bouton « Réserver » ouvre une fenêtre « bientôt disponible » + téléphone.
Pour brancher une plateforme (Tableo, TheFork, Zenchef…), renseigner la constante
`RESERVATION_URL` en haut de `reservation.js`.

## À confirmer avant mise en ligne
- **Horaires exacts** (saisonniers) — actuellement : « service midi & soir, fermé le mardi ».
- **Adresse / téléphone / e-mail** affichés (repris du web : 24 quai George V · 02 51 32 07 52 · leportlachaume@gmail.com).
- **Avis** affichés (extraits Tripadvisor/Google — à valider ou remplacer par les avis réels).
- **Carte & prix** (indicatifs — à ajuster).
- Retirer les balises `noindex` (3 pages + `robots.txt`) et adapter les URL `canonical` / `og:url` / `sitemap.xml` au domaine définitif.
- Remplacer le **logotype texte** par le logo officiel si un fichier vectoriel est fourni.

## Crédits photos
Photographies du restaurant (compte Instagram @restaurant.leport), optimisées dans `assets/`.
