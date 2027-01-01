alter table profiles rename column name to username;

-- two people with the same name: the second one gets a few extra characters
update profiles p set username = username || '_' || left(id::text, 4)
where exists (
    select from profiles other
    where lower(other.username) = lower(p.username) and other.id < p.id
);

create unique index profiles_username on profiles (lower(username));
alter table profiles add check (username ~ '^\S{3,20}$');
