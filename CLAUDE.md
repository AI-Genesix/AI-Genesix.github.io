# Portfolio

Site portfolio d'un développeur Web / Mobile / IA, destiné aux recruteurs (recherche de CDI).
Le site est en français et sera hébergé sur GitHub Pages.

## Façon de travailler

- Répondre en français.
- Avancer pas à pas : expliquer le pourquoi, puis laisser l'auteur écrire le code lui-même.
  Ne pas écrire le code du site à sa place, sauf demande explicite.
- L'auteur doit pouvoir réexpliquer tout le code : poser de temps en temps une question de compréhension.
- L'auteur a déjà travaillé avec Next.js, TypeScript et Tailwind : ne pas réexpliquer les bases du HTML/CSS.
- Mettre à jour « Avancement » à la fin de chaque étape, dans le même commit que le code.

## Stack

- Tailwind CSS
- Next.js + TypeScript en export statique
- GitHub Pages n'exécute aucun code serveur : pas de route API ni de Server Action.

## Design

- Palette : `#FF1616`, `#BB1818`, `#FF6464`, `#FFBABA`, `#E1E1E1`, plus noir et blanc.
- Mode clair et mode sombre.
- Identité géométrique à base d'hexagones, y compris dans les animations (boutons, par exemple).
- Rouge en accent. Pas de petit texte blanc sur `#FF1616` (contraste d'environ 3,9:1) : utiliser `#BB1818`.
- Respecter `prefers-reduced-motion` pour toutes les animations.

## Sections prévues

1. Accueil
2. Projets freelance
3. Expériences
4. Compétences et formations
5. TCG Pokémon (section importante ; ne pas utiliser de visuels officiels)
6. Contact

## Confidentialité

Le dépôt est public : ne jamais y mettre de numéro de téléphone, d'adresse, de CV complet ni de fichier de session.

## Avancement

- [x] Étape 1 : ancienne version archivée (branche `archive/vite-2025`), branche `refonte` vidée
- [ ] Étape 2 : créer le projet Next.js (commandes données à l'auteur, pas encore lancées)
- [ ] Étape 3 : configurer l'export statique, puis premier commit du projet
- [ ] Étape 4 : palette, thème clair/sombre et mise en page de base
- [ ] Étape 5 : sections, une par une
- [ ] Étape 6 : déploiement sur GitHub Pages

### Reprise de l'étape 2

À lancer une par une, à la racine du dépôt (PowerShell) :

```powershell
npx create-next-app@latest portfolio --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --skip-install --disable-git --yes
Get-ChildItem portfolio -Force | Move-Item -Destination .
Remove-Item portfolio
npm install
npm run dev
```

Le sous-dossier est nécessaire : npm refuse les majuscules dans le nom du projet, et `create-next-app`
refuse un dossier qui contient déjà `CLAUDE.md`. Vérifier ensuite que `http://localhost:3000` s'affiche.

Question de compréhension en attente : sans le commit sur la branche d'archive, qu'aurait-on perdu de
`src/main.ts` (modifié mais déjà suivi) et de `components/Header.ts` (jamais suivi) ?

Supprimer cette partie « Reprise » une fois l'étape 2 terminée.
