-- Suppression de compte en libre-service (droit à l'effacement, RGPD).

-- 1. Deux clés étrangères sans « on delete » bloquaient la suppression d'un
--    profil : une révision créée par quelqu'un sur un article qui ne lui
--    appartient plus (ex. article de démo réattribué), et une suggestion
--    tranchée par un ancien auteur. La trace de l'auteur disparaît, la
--    révision et la suggestion restent.
alter table revisions drop constraint if exists revisions_created_by_fkey;
alter table revisions
  add constraint revisions_created_by_fkey
  foreign key (created_by) references profiles(id) on delete set null;

alter table suggestions drop constraint if exists suggestions_resolved_by_fkey;
alter table suggestions
  add constraint suggestions_resolved_by_fkey
  foreign key (resolved_by) references profiles(id) on delete set null;

-- 2. Supprime le compte de l'appelant, et lui seul (auth.uid()).
--    La suppression de auth.users cascade vers profiles, puis vers articles,
--    révisions, suggestions, commentaires, notifications reçues, abonnements,
--    blocages et signalements. Un texte accepté reste dans l'article qui l'a
--    intégré : il fait partie des révisions de l'auteur de l'article.
create or replace function delete_my_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not_authenticated';
  end if;

  -- Notifications des autres utilisateurs qui pointent vers ce compte ou ses
  -- articles : la cascade ne les atteint pas (références dans le payload).
  delete from notifications
  where payload->>'author_id' = uid::text
     or payload->>'article_id' in (select id::text from articles where author_id = uid);

  delete from auth.users where id = uid;
end;
$$;

revoke all on function delete_my_account() from public, anon;
grant execute on function delete_my_account() to authenticated;
