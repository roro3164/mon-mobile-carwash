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

## Contenu

- `app/mobile-carwash/` — pages et layout du site
- `components/mobile-carwash/` — composants
- `lib/mobile-carwash/` — données, SEO, FAQ
- `public/mobile-carwash/` — médias
- `app/api/mobile-carwash/reservation/` — envoi e-mail (Nodemailer + Gmail)
