/**
 * Facts shown on the legal pages (/legal, /privacy). Kept in one place so a
 * change of contact or provider is made once. Provider identities were checked
 * against their own legal pages on 2026-12-09.
 */

export const LEGAL_UPDATED = "9 décembre 2026";

export const LEGAL_CONTACT = "maxellkellyanato@gmail.com";

export const SITE_URL = "https://marge-wine.vercel.app";

export const SOURCE_URL = "https://github.com/Kofi04/marge";

/** Non-professional publisher: identity is held by the host, not published. */
export const PUBLISHER_ALIAS = "Kofi04";

export interface Provider {
  name: string;
  entity: string;
  address: string;
  role: string;
  location: string;
  transfers: string;
  url: string;
}

export const PROVIDERS: Provider[] = [
  {
    name: "Vercel",
    entity: "Vercel Inc.",
    address: "440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis",
    role: "Hébergement du site et exécution du code serveur",
    location: "Serveurs de la région fra1 (Francfort, Allemagne)",
    transfers: "EU-U.S. Data Privacy Framework et clauses contractuelles types",
    url: "https://vercel.com/legal/privacy-notice",
  },
  {
    name: "Supabase",
    entity: "Supabase Pte. Ltd.",
    address: "65 Chulia Street #38-02/03, OCBC Centre, Singapour 049513",
    role: "Base de données, authentification et notifications",
    location: "Base de données hébergée dans la région eu-central-1 (Francfort, Allemagne)",
    transfers: "Clauses contractuelles types de la Commission européenne (décision 2021/914)",
    url: "https://supabase.com/privacy",
  },
  {
    name: "Resend",
    entity: "Plus Five Five, Inc.",
    address: "2261 Market Street #5039, San Francisco, CA 94114, États-Unis",
    role: "Envoi des e-mails de notification",
    location: "États-Unis",
    transfers: "Clauses contractuelles types et EU-U.S. Data Privacy Framework",
    url: "https://resend.com/legal/privacy-policy",
  },
];
