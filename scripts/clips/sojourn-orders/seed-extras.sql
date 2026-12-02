-- Append to the exported copy's supabase/seed.sql (never the app's own repo). Made-up data for the portfolio clips.
-- Recording only (portfolio clips): live settings require site and supplier; more made-up orders waiting for Mark.
update public.settings set site_required = true, supplier_required = true;
insert into public.orders
  (requester_id, title, estimated_total, fulfilment, due_on, site_id, vendor_name, status,
   required_approvals, approved_amount, decided_at, submitted_at)
values
  ('00000000-0000-4000-8000-000000000004', 'Copper pipe 15mm ×20', 18600, 'collection',
   public.london_today() + 1, '10000000-0000-4000-8000-000000000003', 'Plumb Center', 'pending',
   1, null, null, now() - interval '40 minutes'),
  ('00000000-0000-4000-8000-000000000003', 'Trade white emulsion 10L ×6', 31200, 'delivery',
   public.london_today() + 2, '10000000-0000-4000-8000-000000000002', 'Dulux Decorator Centre', 'pending',
   1, null, null, now() - interval '1 hour');

-- Recording only: six months of made-up finished orders, so Reports has something to show (steady, so no big rise).
insert into public.orders
  (requester_id, title, estimated_total, fulfilment, due_on, site_id, vendor_name, status,
   required_approvals, approved_amount, decided_at, submitted_at, category_id)
select
  (array['00000000-0000-4000-8000-000000000003', '00000000-0000-4000-8000-000000000004', '00000000-0000-4000-8000-000000000003', '00000000-0000-4000-8000-000000000001'])[1 + g % 4]::uuid,
  (array['Sand and ballast', 'Timber 47×100 ×30', 'Plasterboard 12.5mm ×20', 'Skip hire (8 yard)', 'Copper fittings', 'Paint and brushes', 'Scaffold tower hire', 'Insulation rolls ×12', 'Screws and fixings', 'Concrete blocks ×200'])[1 + g % 10],
  ((array[8400, 36500, 29800, 26000, 6400, 18200, 21000, 33600, 4900, 61000])[1 + g % 10] + (g % 7) * 1100) / 800 * 100,
  (case when g % 3 = 0 then 'collection' else 'delivery' end)::public.fulfilment_type,
  (date '2026-06-01' + g * 3)::date,
  (array['10000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000003'])[1 + g % 3]::uuid,
  (array['Travis Perkins', 'Jewson', 'Selco', 'Wickes', 'Plumb Center'])[1 + g % 5],
  'closed', 1,
  ((array[8400, 36500, 29800, 26000, 6400, 18200, 21000, 33600, 4900, 61000])[1 + g % 10] + (g % 7) * 1100) / 800 * 100,
  timestamptz '2026-06-01 09:00 Europe/London' + (g * 3) * interval '1 day' + interval '2 hours',
  timestamptz '2026-06-01 08:15 Europe/London' + (g * 3) * interval '1 day',
  (select id from public.order_categories order by position limit 1 offset (g % 4))
from generate_series(1, 59) g;

-- Recording only: the demo suppliers' accounts are already known, as they would be after a few weeks of use.
insert into public.suppliers (name, has_account) values
  ('Travis Perkins', true), ('Jewson', true), ('Plumb Center', true), ('HSS Hire', true),
  ('Dulux Decorator Centre', false), ('Selco', true), ('Wickes', false)
on conflict do nothing;
