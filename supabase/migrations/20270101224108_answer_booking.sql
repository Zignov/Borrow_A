grant update (status, pickup_note) on bookings to authenticated;

create policy "Owners can answer requests"
    on bookings for update
    to authenticated
    using (tool_id in (select id from tools where owner_id = auth.uid()));
