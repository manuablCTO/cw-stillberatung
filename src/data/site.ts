/**
 * Zentrale Inhalte & Kontaktdaten.
 * Alles mit TODO vor dem Launch durch echte Daten ersetzen.
 */
export const site = {
  name: 'Clara Weiland',
  brand: 'CW Stillberatung',
  role: 'Zertifizierte Stillberatung',
  url: 'https://www.cw-stillberatung.de', // TODO: echte Domain
  title: 'Clara Weiland · Zertifizierte Stillberatung in St. Ingbert, Saarbrücken & online',
  description:
    'Ganzheitliche, bindungsorientierte Stillberatung ohne Dogmen. Hausbesuche in St. Ingbert, Saarbrücken und im Saarland, online deutschlandweit. Kostenloses 10 Minuten Erstgespräch.',

  // TODO: echte Kontaktdaten eintragen
  phoneDisplay: '0123 456789',
  phoneHref: 'tel:+49123456789',
  email: 'hallo@cw-stillberatung.de',
  whatsappHref: 'https://wa.me/49123456789',

  // TODO: Anschrift für Impressum & Schema
  address: {
    street: 'Musterstraße 1',
    zip: '66386',
    city: 'St. Ingbert',
    region: 'Saarland',
    country: 'DE',
  },

  price: '80 €',
  priceUnit: 'pro Stunde',
  areaServed: ['St. Ingbert', 'Saarbrücken', 'Saarland', 'Deutschland (online)'],

  // Web3Forms: Key in .env als PUBLIC_WEB3FORMS_KEY hinterlegen
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
} as const;

export const nav = [
  { href: '/#start', label: 'Start' },
  { href: '/#warum-stillen', label: 'Warum Stillen?' },
  { href: '/#angebote', label: 'Meine Angebote' },
  { href: '/#ueber-mich', label: 'Über mich' },
  { href: '/#preise', label: 'Preise & Ablauf' },
  { href: '/#themen', label: 'Themen' },
  { href: '/#kontakt', label: 'Kontakt' },
] as const;
