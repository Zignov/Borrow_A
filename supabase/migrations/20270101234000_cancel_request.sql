grant delete on bookings to authenticated;

create policy "Borrowers can cancel waiting requests"
    on bookings for delete
    to authenticated
    using (borrower_id = auth.uid() and status = 'requested');
