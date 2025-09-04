create table public.users (
    id uuid not null default gen_random_uuid (),
    email text not null,
    name text null,
    created_at timestamp with time zone not null default now(),
    constraint users_pkey primary key (id),
    constraint users_email_key unique (email)
) TABLESPACE pg_default;
-- -----
create table public.expenses (
    id uuid not null default gen_random_uuid (),
    user_id uuid not null,
    amount double precision not null,
    category text not null default 'other'::text,
    note text null,
    created_at timestamp with time zone not null default now(),
    constraint expenses_pkey primary key (id),
    constraint expenses_user_id_fkey foreign KEY (user_id) references users (id) on update CASCADE on delete CASCADE
) TABLESPACE pg_default;