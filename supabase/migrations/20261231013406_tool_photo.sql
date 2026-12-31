alter table tools add column photo text;

insert into storage.buckets (id, name, public) values ('photos', 'photos', true);

create policy "Signed-in people can add photos"
	on storage.objects for insert
	to authenticated
	with check (bucket_id = 'photos');
