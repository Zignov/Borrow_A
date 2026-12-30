alter table tools
	add column owner_id uuid default
auth.uid() references auth.users(id) on delete cascade;

grant insert on tools to authenticated;

create policy "Peoplce can add their own tools"
	on tools for insert
	to authenticated
	with check (owner_id = auth.uid());
