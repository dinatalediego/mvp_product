# DecideCasa – Recomendador de Tipologías (MVP end-to-end)

Este proyecto es un **demo end-to-end** (Next.js + Supabase/Postgres) para:
- Mostrar **tipologías** como filas (dataset principal)
- Aplicar **filtros** sobre columnas de tipologías (hard filters)
- Calcular un **score** (pesos opcionales) y mostrar Top 1 / Top 5
- Capturar **leads** desde formulario (server-side) y guardar **snapshot** de recomendaciones (`lead_recommendations`)
- Registrar eventos mínimos (`events`) server-side

> **Importante:** `SUPABASE_SERVICE_ROLE_KEY` jamás debe exponerse al navegador.  
> Los inserts a `leads`, `lead_recommendations`, `events` se hacen sólo en API routes.

---

## 1) Requisitos
- Node.js 18+ (recomendado 20)
- Un proyecto Supabase con tablas (ver `docs/sql/`)

---

## 2) Setup

1. Instala dependencias:
```bash
npm install
```

2. Copia variables:
```bash
cp .env.example .env.local
```

3. Completa en `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (solo server-side)

4. Ejecuta:
```bash
npm run dev
```

---

## 3) Estructura clave

- `src/app/page.tsx`: Layout de la demo (filtros + tabla + top1 + top5)
- `src/app/api/recommend/route.ts`: filtra tipologías + calcula score server-side
- `src/app/api/leads/route.ts`: inserta lead + guarda snapshot + registra event
- `src/lib/recommend/*`: score, normalización, helpers
- `src/components/recommender/*`: UI de filtros, tabla, cards, panel
- `docs/sql/*`: SQL de tablas (incluye tu “DecideCasa Borrador” para leads/snapshots/events)

---

## 4) Cómo adaptar a tus columnas reales

1. Ajusta el **select** y campos en:
- `src/app/api/recommend/route.ts` (query + mapping)
- `src/types/typology.ts`

2. Ajusta filtros y mapping UI en:
- `src/components/recommender/FiltersPanel.tsx`

3. Ajusta pesos y score en:
- `src/lib/recommend/score.ts`

---

## 5) Notas de seguridad (RLS)
MVP: puedes dejar RLS deshabilitado para prototipo interno.

Si activas RLS:
- Habilita SELECT público para `projects` y `typologies`.
- Bloquea INSERT/UPDATE/DELETE para tablas de leads y eventos (solo service role).

---

## 6) Deploy (Vercel)
- Configura env vars en Vercel (mismas de `.env.local`)
- Deploy automático con GitHub

---

## Licencia
Demo/plantilla.
