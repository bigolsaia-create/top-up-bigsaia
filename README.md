# DHAMS Free Fire Diamond Shop starter

Starter Next.js pour boutique de top-up: vérification UID → nickname via fournisseur API, choix de packs, commande WhatsApp.

## À configurer avant usage réel
- Copiez `.env.example` en `.env.local` pour test local.
- Fournissez un endpoint API de vérification UID compatible et sa clé.
- Configurez un numéro WhatsApp de boutique dans `app/page.jsx` (variable `NEXT_PUBLIC_WHATSAPP_NUMBER`, format international sans +).
- Renseignez vos prix dans `app/page.jsx`.
- L'API provider a des schémas différents: adaptez le mapping de `app/api/verify/route.js` selon sa documentation.

## Déployer
Push sur GitHub, importez dans Vercel, puis définissez `FF_VERIFY_API_URL` et `FF_API_KEY` dans Settings → Environment Variables. Déployez.
Ne publiez jamais la clé API côté client. Site non affilié à Garena; ne collectez pas de mots de passe de joueurs.
