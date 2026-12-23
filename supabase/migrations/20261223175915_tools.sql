create table tools(
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text not null,
    area text not null,
    price_per_day integer not null
);

alter table tools enable row level security;
grant select on tools to anon, authenticated;

create policy "Anyone can see tools" on tools
    for select using(true);