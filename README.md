# Formation Math (HdigiTool)

Parcours d'apprentissage interactif en mathématiques. Site statique : ouvrir `index.html` (ou déployer sur Vercel).

`index.html` est autonome (un seul fichier, hors ligne) : parcours gamifié avec XP, rangs, série, défi du jour, boss, coffre, badges, profil, sons, mode clair/sombre et mode vacances.
Les pages à imprimer `theorie.html` et `correctif.html` utilisent `content.js` et `style.css` : si on modifie le contenu dans `index.html`, reporter le changement dans `content.js`.

## Structure
**5e Info** (5e secondaire technique, option informatique) → **UAA 1 : Modèles de croissance** (± 8 semaines) → 8 vignettes :

1. Rappels : 1er et 2e degré
2. Transformations de fonctions
3. xⁿ avec n pair
4. xⁿ avec n impair
5. 1/xⁿ : les hyperboles
6. √x et ∛x
7. L'essentiel et exercices
8. Problèmes de transfert

Chaque vignette contient : 📘 Théorie · 🔬 Manipuler (graphique avec curseurs) · ✏️ Exercices (C / A / T).

## Exercices
- 3 essais, puis le correctif s'affiche, puis « Exercice similaire » (nouvelles valeurs tirées au hasard).
- Progression enregistrée dans le navigateur de l'élève (pas de compte).

## Ajouter du contenu
Le contenu est dans `index.html` (objet `PARCOURS`) et, pour les pages à imprimer, dans `content.js`. Pour un nouveau chapitre, ajouter un objet dans `chapitres` de l'année ;
pour une nouvelle année, ajouter un objet dans `annees`.
