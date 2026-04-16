# Mobile CarWash — site Next.js

Projet extrait du monorepo master template : uniquement le site **Mobile CarWash** (`/mobile-carwash`).

## Développement

```bash
npm install
cp .env.example .env.local
# Renseigner NEXT_PUBLIC_SITE_URL (URL du site en prod)
npm run dev
```

Ouvert sur le port **3004** par défaut.

## Déploiement

- Variables d’environnement : voir `.env.example`.
- Build : `npm run build`
- La page d’accueil `/` redirige vers `/mobile-carwash`.

## Publier sur GitHub (dépôt dédié à ce projet)

Ce dossier est un **dépôt Git autonome** (le template master est ignoré à la racine du monorepo).

1. Connecte la CLI GitHub si besoin : `gh auth login -h github.com`
2. Depuis ce dossier :

```bash
cd mon-mobile-carwash
gh repo create mon-mobile-carwash --public --source=. --remote=origin --push
```

Autre nom de dépôt : remplace `mon-mobile-carwash` par le nom voulu.

**Sans `gh`** : crée un dépôt vide sur GitHub, puis :

```bash
git remote add origin https://github.com/TON_COMPTE/mon-mobile-carwash.git
git push -u origin main
```

## Contenu

- `app/mobile-carwash/` — pages et layout du site
- `components/mobile-carwash/` — composants
- `lib/mobile-carwash/` — données, SEO, FAQ
- `public/mobile-carwash/` — médias
- `app/api/mobile-carwash/reservation/` — envoi e-mail (Nodemailer + Gmail)
