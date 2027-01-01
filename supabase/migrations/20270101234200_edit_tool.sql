grant update (title, description, area, price_per_day, photo) on tools to authenticated;

create policy "People can change their own tools"
    on tools for update
    to authenticated
    using (owner_id = auth.uid());
