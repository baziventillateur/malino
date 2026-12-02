# Malino — consignes pour Claude

Appli éducative (maths, lecture, jeux) pour les 5-8 ans. Site statique publié par GitHub Pages
sur `malino.paceapp.fr` : pas de build, pas de npm, pas de tests automatiques.
Backend Supabase (projet `fcfkfuqzgsmckkxqfwuo`) : les fonctions `malino-api`, `stripe-malino`
et `code-connexion` sont déployées côté Supabase, elles ne sont pas dans ce dépôt.
Le fondateur s'appelle Samy.

## Publier
- Un push sur `main` met le site en ligne.
- À chaque mise à jour : augmenter `const VERSION='x.yy'` dans `index.html`, ajouter la ligne
  correspondante en tête de `VERSIONS` (juste en dessous), et donner le numéro de version à Samy.
  Les téléphones détectent la nouvelle version en lisant `VERSION` (voir `Maj` en fin de fichier).

## index.html : ~5 500 lignes, ~245 000 tokens — ne jamais le lire en entier
1. Trouver la zone : `grep -n -- '// ---------- ' index.html` donne la carte à jour,
   ou `grep -n 'nomDeFonction' index.html`.
2. Lire seulement la plage utile (Read avec offset/limit, 300 lignes au plus).
3. Certaines lignes sont des gabarits HTML très longs : survoler avec `cut -c1-200`.

Carte approximative (v2.74, les numéros bougent, les titres de repère non) :
- 1-50 : en-tête, scripts de démarrage (installation PWA)
- 51-1240 : CSS (`/* Accueil */`, `/* Jeu */`, `/* Espace parents */`, `/* Téléphone ... */`)
- 1253-1316 : langues (dictionnaire anglais dans `lang-en.js`)
- 1317-2585 : contenus — `CFG0` (réglages), niveaux de maths, lecture, autres jeux, arabe,
  nouveaux jeux, avatar et boutique, dessins
- 2585-3520 : état et sauvegarde, progression, badges, cadeaux, coffres, sons, voix, modales,
  moteur de jeu, parties interrompues
- 3523-4060 : écrans, « Jouer entre amis »
- 4059-4570 : espace parents, tableau de bord, actions (`data-act`), écouteurs
- 4570-4940 : compte parent Supabase, appareils, profils enfants
- 4939-5470 : temps de jeu, Malino+ (formules, cadeaux, code promo, parrainage), mode immersif,
  présentation animée, accueil des parents, espace famille
- 5472-5545 : démarrage, mises à jour (`Maj`), Tidio et PostHog

## Autres fichiers
- `admin.html` : panel admin (comptes listés dans la table `admins`) ; `contacts.html` : contacts admin.
- `contribution.html`, `fetes.html`, `aide.html` (chat Tidio), `radya/` : pages annexes.
- `mascotte.js` : la chouette. `sw.js` : cache hors ligne et notifications push.
- `lang-en.js` tient sur une seule ligne de ~100 Ko : le modifier par `grep`/`sed` ciblés.
- `promo/`, `partage/`, `mail/`, `sons/`, `ar/`, `fr/`, `cris/`, `bruitages/` : médias.
  Ne les ouvrir que sur demande ; `promo/*-source.html` sont les sources des visuels.

## Économie de contexte
- Chercher avant de lire ; ne jamais lire en entier un fichier de plus de 500 lignes.
- Une exploration large (« où est géré X dans tout le site ? ») part dans un sous-agent
  qui renvoie un résumé de 10 lignes ; la session principale ne garde que la conclusion.
- Une tâche par session : `/clear` en changeant de sujet, `/compact` si la tâche s'éternise.
