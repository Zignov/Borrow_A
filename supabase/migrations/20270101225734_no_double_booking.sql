create extension if not exists btree_gist with schema extensions;

alter table bookings add constraint no_double_booking
    exclude using gist (tool_id with =, daterange(start_date, end_date, '[]') with &&)
    where (status = 'accepted');
