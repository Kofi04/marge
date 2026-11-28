-- La table de suivi des migrations (créée par scripts/apply-migrations.mjs) est
-- dans le schéma public, donc exposée par PostgREST : n'importe qui avec la clé
-- anon pouvait lire (voire écrire) l'historique des migrations.
-- Seul le script y accède, via la Management API (rôle postgres, qui ignore la
-- RLS). On active la RLS sans aucune policy (= accès refusé aux rôles d'API) et
-- on retire leurs privilèges par défense en profondeur.

alter table public._migrations enable row level security;

revoke all on table public._migrations from anon, authenticated;
