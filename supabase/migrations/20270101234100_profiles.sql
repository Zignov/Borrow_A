create table profiles (
    id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
    name text not null
);

create table phones (
    id uuid primary key default auth.uid() references profiles (id) on delete cascade,
    phone text not null
);

-- accounts from before this change start with the first part of their email as their name
insert into profiles (id, name) select id, split_part(email, '@', 1) from auth.users;

alter table tools add foreign key (owner_id) references profiles (id);
alter table bookings add foreign key (borrower_id) references profiles (id);

alter table profiles enable row level security;
alter table phones enable row level security;

revoke all on profiles, phones from anon, authenticated;
grant select, insert, update on profiles, phones to authenticated;

create policy "Signed-in people can see names"
    on profiles for select
    to authenticated
    using (true);

create policy "People can add their own name"
    on profiles for insert
    to authenticated
    with check (id = auth.uid());

create policy "People can change their own name"
    on profiles for update
    to authenticated
    using (id = auth.uid());

create policy "People can add their own phone"
    on phones for insert
    to authenticated
    with check (id = auth.uid());

create policy "People can change their own phone"
    on phones for update
    to authenticated
    using (id = auth.uid());

create policy "Phones are visible after a booking is accepted"
    on phones for select
    to authenticated
    using (
        id = auth.uid()
        or exists (
            select from bookings join tools on tools.id = bookings.tool_id
            where bookings.status = 'accepted'
            and (
                (bookings.borrower_id = phones.id and tools.owner_id = auth.uid())
                or (tools.owner_id = phones.id and bookings.borrower_id = auth.uid())
            )
        )
    );
