create policy "People can see their own photos"
    on storage.objects for select
    to authenticated
    using (bucket_id = 'photos' and owner_id = auth.uid()::text);

create policy "People can delete their own photos"
    on storage.objects for delete
    to authenticated
    using (bucket_id = 'photos' and owner_id = auth.uid()::text);
