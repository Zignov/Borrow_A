grant delete on tools to authenticated;

create policy "People can delete their own tools"
    on tools for delete
    to authenticated
    using (owner_id = auth.uid());
