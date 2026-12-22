# CLAUDE.md — Site personnel de Johan Demoncy

Site vitrine personnel : **www.johandemoncy-patrimoine.fr** (domaine OVH, hébergé sur GitHub Pages, dépôt `Shacolefou77/patrimoine-jo`).
Créé le 14/12/2026 à partir du site Æther Gestion Privée (dépôt `Shacolefou77/aether-gestion-privee`, qui reste en ligne séparément).

## Différences avec Æther (à respecter)
- Le site parle au **« je »** (Johan s'adresse directement au visiteur). « Nous » seulement pour « vous et moi ensemble ».
- Aucune mention d'Æther sur ce site. Le réseau professionnel auquel Johan est associé ne doit jamais être nommé, ni sur le site ni dans ce dépôt public.
- Logo : texte « Johan Demoncy / GESTION DE PATRIMOINE » en or (`assets/logo.svg`), favicon monogramme JD, image de partage `assets/og-image.png`.
- Menu : Qui suis-je ? (en premier, à gauche) · Vos objectifs · Mes expertises · Outils (déroulant : Simulateurs, Test patrimonial, Quiz, Comparatif et allocation) · Articles · Contact. `qui-suis-je.html` est la fusion des anciennes pages approche + à propos, qui redirigent.
- Accueil : hero texte + photo de Johan, cartes objectifs avec phrase courte. « Développer son patrimoine » est devenu « Faire fructifier son épargne » (URL inchangée).
- Inspiration structurelle : julienbrilland-patrimoine.fr (ami de Johan) — s'inspirer de la structure, jamais copier les textes.
- Contact UNIQUEMENT via formulaire (aucune adresse e-mail affichée). `FORMSPREE_ENDPOINT` (js/form.js) à renseigner ; les demandes arrivent sur la boîte pro de Johan, jamais affichée.
- Outils : `simulateurs.html` + `js/outils.js` (9 simulateurs ; barèmes IR 2026, donation/succession, plus-values en haut du fichier, à mettre à jour chaque année), `test-patrimonial.html` + `js/test-patrimonial.js`, `quiz-investisseur.html` + `js/quiz.js`, `comparatif-allocation.html` + `js/allocation.js`.
- Aperçu privé pour Johan : artifact claude.ai slug 8c6afce0-d02e-4527-85f0-c3aff8fe13fd (republier les fichiers modifiés avant de pousser sur GitHub).
- Portraits de Johan : seulement trois (choix de Johan) : `johan-demoncy.png` (base), `johan-accueil.jpg` (première photo de l'accueil) et `johan-regard.jpg` (Interlocuteur unique et Pourquoi je fais ce métier). Versions haute définition fournies par Johan le 14/12/2026 (environ 960 px de large).
- Articles : `articles.html`, une carte (résumé + lien) par article publié sur LinkedIn, le plus récent en premier.

## Publication (décidé le 14/12/2026)
- `main` = site en ligne, `brouillon` = version de travail. Pousser chaque modification sur `brouillon` et republier l'aperçu privé. Publier sur `main` seulement avec l'accord de Johan.
- **Site volontairement non référencé tant que l'ORIAS n'est pas validé** : `<meta name="robots" content="noindex, nofollow">` sur toutes les pages (à mettre aussi sur toute nouvelle page), pas de ligne Sitemap dans `robots.txt`. Ne pas bloquer l'exploration dans `robots.txt`, sinon Google ne voit pas le noindex.
- Une fois l'ORIAS validé : retirer le noindex (sauf pages de redirection), remettre la ligne `Sitemap: https://www.johandemoncy-patrimoine.fr/sitemap.xml`, compléter `mentions-legales.html`, la section « statut réglementé » de `qui-suis-je.html`, le pied de page et les deux blocs de l'accueil avec des XXX (« Conseiller réglementé » et « Statut vérifiable » : mettre les vrais numéros et retirer « en cours »).
- Phrase demandée par Johan pour la section « statut réglementé » de `qui-suis-je.html`, à mettre dès que le numéro ORIAS est obtenu (pas avant) : « Je suis immatriculé au registre de l'ORIAS sous le numéro XXX et membre de l'ANACOFI. Cela vous garantit : ». En attendant : « en cours ».
- **Calendrier (Johan, 14/12/2026)** : création de l'entreprise en janvier 2027 (Kbis, SIREN), immatriculation ORIAS vers février-mars 2027. Compléter alors les mentions légales et le statut. D'ici là : travailler les contenus, site en ligne mais non référencé.
- Bloc « Mes clients en parlent le mieux » de l'accueil masqué (en commentaire dans `index.html`) jusqu'aux premiers vrais avis.
- Le site Æther est en pause (hors ligne) pour le moment.

## Prochains ajouts possibles
- **À faire avec Johan plus tard** : brancher le formulaire de contact (Formspree, comme pour l'ancien site) et y ajouter la mention sur les données ; revoir ensemble le quiz investisseur et la page Allocation (profils et pourcentages à aligner).
- Choix de Johan (22/12/2026) : pas de FCPI/FIP ; LMNP présenté avec ses limites, SCPI préférées ; avertissement de risque et définition d'« indépendant » en petit dans le pied de page seulement ; rémunération expliquée dans `qui-suis-je.html#remuneration` ; longueur des pages inchangée pour l'instant ; champs XXXXX des mentions légales laissés tels quels.
- Plus de simulateurs (succession, plus-value immobilière, frais…), premiers articles LinkedIn.

---
## Contexte hérité du projet Æther (charte, voix, clientèle)

## Charte graphique

### Couleurs

```css
:root {
  --bleu-marine:  #1a2845;   /* Couleur principale EXACTE — fonds, header, footer, fond logo */
  --or:           #c9aa6f;   /* Or EXACT — typographie logo, titres, séparateurs, hover */
  --blanc:        #FFFFFF;   /* Fonds clairs, texte sur fond sombre */
  --noir:         #0D0D0D;   /* Texte courant sur fond clair */
  --gris-clair:   #F5F4F1;   /* Fonds de sections alternées */
}
```

> ✅ Couleurs confirmées par Johan — valeurs exactes à utiliser partout sans modification.

### Versions du logo

Johan dispose de **deux versions** du logo :

1. **Logo complet** (`AETHER_FINAL_...jpg`) — Format vertical, fond bleu marine `#1a2845`, figure mythologique grecque dorée (dieu ailé s'élevant vers un diamant), typographie ÆTHER + GESTION PRIVÉE en dessous. À utiliser pour : page d'accueil hero, page "Le cabinet", favicon potentielle, réseaux sociaux.

2. **Logo texte seul** (`logo.png`) — Format horizontal, fond bleu marine `#1a2845` avec coins arrondis, ÆTHER en grande serif dorée + séparateur ligne fine + GESTION PRIVÉE espacé en dessous. À utiliser pour : **navbar du site** (version principale pour la navigation).

> Pour la navbar, le logo texte sera idéalement utilisé **sans son fond bleu** (fond transparent) afin de s'intégrer proprement sur le header. Passer par Vectorizer.ai ou similaire pour obtenir une version SVG fond transparent.

### Typographie

- **Titres / Logo** : Serif élégant — utiliser `'Playfair Display'` (Google Fonts, gratuit) ou `'Cormorant Garamond'`
- **Corps de texte** : Sans-serif lisible — utiliser `'Inter'` ou `'DM Sans'`
- Le logo original utilise une serif avec empattements fins, lettres espacées pour "GESTION PRIVÉE"

### Style général

- Sobre, épuré, beaucoup de blanc et d'espace
- L'or est utilisé avec parcimonie — jamais partout, toujours comme accent
- Pas d'images de banque d'images génériques (éviter les photos de poignées de main en costume)
- Luxe discret — jamais ostentatoire

---

## Clientèle cible

Johan s'adresse à **tous profils** — pas d'exclusion par niveau de patrimoine :
- Particuliers avec un petit capital (ex : 1 000 €) comme des gros patrimoines
- Chefs d'entreprise (trésorerie, PEE, placements)
- Héritiers, familles en situation de transmission

**Tension centrale du positionnement** : *Premium mais accessible.* La gestion haut de gamme, rendue disponible à ceux qui ont de vraies ambitions — sans être élitiste ni intimidant.

---

## Services

- Bilan patrimonial
- Investissement de capital
- Développement du patrimoine
- Préparation de la retraite
- Financement de projets
- Optimisation fiscale
- Investissement immobilier
- Préparation de succession et transmission
- Génération de revenus complémentaires
- Placements financiers, trésorerie d'entreprise, Plan d'Épargne Entreprise (PEE)

---

## Voix de marque — Règles d'écriture absolues

### Principe
**Clarté avant élégance. Chaleur avant autorité.**

### Ce qu'Æther EST vs N'EST PAS

| Æther EST | Æther N'EST PAS |
|-----------|-----------------|
| Direct et clair | Condescendant |
| Chaleureux | Familier ou désinvolte |
| Rigoureux | Froid ou technique |
| Premium | Élitiste |
| Ambitieux | Arrogant |

### Exemples concrets

❌ `"Optimisation de l'allocation d'actifs multi-classes en fonction de votre profil de risque"`
✅ `"Nous construisons une stratégie sur-mesure adaptée à ce que vous avez, ce que vous voulez protéger, et ce que vous voulez transmettre."`

### Règles
1. Zéro jargon financier gratuit — si un mot technique est utilisé, l'expliquer immédiatement après
2. S'adresser à une personne, pas à un portefeuille — phrases courtes, ton direct
3. Pas de superlatifs creux ("expert reconnu", "solutions innovantes", "accompagnement personnalisé")
4. Le mot "privée" dans le nom ne doit pas intimider — le discours doit rassurer : c'est accessible

---

## Structure du site

### Architecture des fichiers

```
/
├── index.html                  ← Page d'accueil
├── contact.html
├── approche.html
├── cabinet.html
├── expertises.html
├── objectifs/
│   ├── bilan-patrimonial.html
│   ├── investir-capital.html
│   ├── developper-patrimoine.html
│   ├── preparer-retraite.html
│   ├── financer-projet.html
│   ├── optimiser-fiscalite.html
│   ├── investir-immobilier.html
│   ├── succession-transmission.html
│   └── revenus-complementaires.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── logo.svg (ou .png)
    └── images/
```

### Navigation — Menu principal

Barre de navigation fixe en haut. Logo à gauche, liens à droite.

| Lien | Type | Comportement |
|------|------|--------------|
| **Vos objectifs** | Dropdown au survol | Affiche les 9 sous-pages |
| **Nos expertises** | Lien direct | → `expertises.html` |
| **Notre approche** | Lien direct | → `approche.html` |
| **Le cabinet** | Lien direct | → `cabinet.html` |
| **Contact** | Lien direct ou CTA bouton | → `contact.html` |

### Sous-menu "Vos objectifs" (dropdown au survol)

1. Faire un bilan de son patrimoine → `objectifs/bilan-patrimonial.html`
2. Investir un capital → `objectifs/investir-capital.html`
3. Développer son patrimoine → `objectifs/developper-patrimoine.html`
4. Préparer sa retraite → `objectifs/preparer-retraite.html`
5. Financer un projet → `objectifs/financer-projet.html`
6. Optimiser sa fiscalité → `objectifs/optimiser-fiscalite.html`
7. Investir dans l'immobilier → `objectifs/investir-immobilier.html`
8. Préparer sa succession et sa transmission → `objectifs/succession-transmission.html`
9. Générer des revenus complémentaires → `objectifs/revenus-complementaires.html`

### Comportement du menu

- Au survol d'un item avec sous-menu → dropdown s'affiche avec surbrillance (comme Auguste Patrimoine)
- Le logo clique → retour à `index.html` (comme Dyade Consultants)
- Menu sticky (reste visible au scroll)
- Sur mobile → menu hamburger

---

