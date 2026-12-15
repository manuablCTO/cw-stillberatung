# CW Stillberatung · Website

One-Pager für Clara Weiland, zertifizierte Stillberaterin (Impuls e.V.).
Astro 7 + Tailwind CSS v4, rein statisch, gehostet auf Vercel.

## Lokal starten

```bash
npm install
cp .env.example .env   # Web3Forms Key eintragen
npm run dev            # http://localhost:4321
npm run build          # statischer Build nach dist/
```

## Struktur

- `src/data/site.ts` · alle Kontaktdaten, Preise, Navigation (TODOs vor Launch ersetzen)
- `src/styles/global.css` · Design Tokens „Soft Motherhood“, lokale Schriften, Typo-Klassen
- `src/components/` · Header (Slide-Over), Hero, WhyBreastfeed, Tagline, Offers, About, PricingSteps, Topics, ContactForm, Footer
- `src/pages/` · index, impressum, datenschutz, 404
- `public/fonts/` · Plus Jakarta Sans & Inter als variable woff2 (Latin Subset, aus den Originaldateien erzeugt)

## Fotos einbinden

Fotos nach `src/assets/images/` legen und den jeweiligen `<PhotoPlaceholder>` durch
`<Image src={…} alt="…" />` aus `astro:assets` ersetzen. Hero-Bild mit `loading="eager" fetchpriority="high"`.

## Kontaktformular

Web3Forms (https://web3forms.com): mit Claras E-Mail einen Access Key erzeugen und in Vercel als
Environment Variable `PUBLIC_WEB3FORMS_KEY` hinterlegen. Spamschutz: Honeypot + Rechenaufgabe, kein Google.

## Vor dem Launch

Siehe Launch-Checkliste im Projektkonzept: echte Kontaktdaten, Fotos, Impressum & Datenschutz,
Domain in `astro.config.mjs`, `public/robots.txt` und `src/data/site.ts`, Formular live testen, Lighthouse > 95.
