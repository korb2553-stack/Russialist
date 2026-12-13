create table if not exists public.site_content (
  id text primary key,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
-- Access is performed only by the server using the Supabase service-role key.
-- Do not create public read/write policies for this table.

insert into public.site_content (id, content)
values ('main', '{"site":{"name":"RUSSIA LIST"},"theme":{"background":"#090304"},"categories":[],"members":[]}'::jsonb)
on conflict (id) do nothing;

-- Public image bucket. Uploads are restricted to the server-side service role.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('russia-assets', 'russia-assets', true, 8388608, array['image/png','image/jpeg','image/webp','image/gif'])
on conflict (id) do update set public = true, file_size_limit = 8388608,
  allowed_mime_types = array['image/png','image/jpeg','image/webp','image/gif'];
