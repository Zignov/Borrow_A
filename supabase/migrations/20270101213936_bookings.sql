create table bookings (
    id uuid primary key default gen_random_uuid(),
    tool_id uuid not null references tools (id) on delete cascade,
    borrower_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    start_date date not null,
    end_date date not null check (end_date >= start_date),
    status text not null default 'requested' check (status in ('requested', 'accepted', 'declined')),
    pickup_note text
);

alter table bookings enable row level security;

revoke all on bookings from anon, authenticated;
grant select on bookings to authenticated;
grant insert (tool_id, start_date, end_date) on bookings to authenticated;

create policy "Borrowers and owners can see their bookings"
    on bookings for select
    to authenticated
    using (
        borrower_id = auth.uid()
        or tool_id in (select id from tools where owner_id = auth.uid())
    );

create policy "People can book other people's tools"
    on bookings for insert
    to authenticated
    with check (tool_id in (select id from tools where owner_id <> auth.uid()));
