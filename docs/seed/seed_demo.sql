-- Seed demo: 3 proyectos + tipologías
insert into public.projects (code, slug, name, district, delivery_year) values
('MATERA','matera','Matera','Santiago de Surco',2026),
('NAPOLES','napoles','Nápoles','Ate',2026),
('FENIX','fenix','Fénix','La Molina',2026)
on conflict (code) do nothing;

-- Insert tipologías (sencillo)
insert into public.typologies (
  project_id, bedrooms, bathrooms, area_m2, price_usd,
  parking_available, storage_available, near_park, near_transport,
  walkability_score, security_score, finishes_score, sunlight_score
)
select p.id, x.*
from public.projects p
join (values
  -- Matera
  (2,2,72,  95000, true, true,  true,  true,  0.70,0.66,0.60,0.62),
  (2,2,68,  90000, true, false, true,  true,  0.68,0.64,0.58,0.60),
  (3,2,88, 125000, true, true,  false, true,  0.72,0.69,0.62,0.66),

  -- Nápoles
  (2,2,70,  98000, false,false, true,  true,  0.60,0.58,0.54,0.55),
  (3,2,92, 140000, true, false, false, true,  0.62,0.57,0.55,0.56),

  -- Fénix
  (2,2,75, 105000, true, true,  false, false, 0.55,0.47,0.50,0.49),
  (2,2,73, 102000, true, false, false, false,0.56,0.48,0.52,0.50)
) as x(bedrooms,bathrooms,area_m2,price_usd,parking_available,storage_available,near_park,near_transport,walkability_score,security_score,finishes_score,sunlight_score)
on p.code in ('MATERA','NAPOLES','FENIX')
where (
  (p.code='MATERA' and x.area_m2 in (72,68,88)) or
  (p.code='NAPOLES' and x.area_m2 in (70,92)) or
  (p.code='FENIX' and x.area_m2 in (75,73))
);
