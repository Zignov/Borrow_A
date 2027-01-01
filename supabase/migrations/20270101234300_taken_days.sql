-- shows only the dates, not who booked the tool
create function taken_days(tool uuid)
returns table (start_date date, end_date date)
language sql stable security definer set search_path = ''
as $$
    select b.start_date, b.end_date from public.bookings b
    where b.tool_id = tool and b.status = 'accepted' and b.end_date >= current_date
    order by b.start_date
$$;

revoke execute on function taken_days from public, anon;
grant execute on function taken_days to authenticated;
