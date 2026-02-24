-- Run this after creating a user and profile to see dashboard content quickly.
insert into public.recommendations (profile_id, title, subtitle)
select id, 'Scandinavian Living Room Concept', 'Natural wood + warm lighting + neutral palette'
from public.profiles
limit 1;

insert into public.favorites (profile_id, category, title)
select id, 'suppliers', 'Nordic Studio Collective'
from public.profiles
limit 1;
