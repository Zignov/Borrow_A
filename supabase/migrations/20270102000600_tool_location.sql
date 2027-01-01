alter table tools
    add column latitude double precision,
    add column longitude double precision;

grant update (latitude, longitude) on tools to authenticated;
