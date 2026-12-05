<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All UI copy goes through `tr(kk, ru, en)` from `src/lib/ecosyr/context.tsx`; Kazakh is the default language.
- AI calls run only in `src/lib/ecosyr/ai.functions.ts` behind `requireSupabaseAuth`, using the Gateway SDK (streamed Responses) — keeps keys server-side and answers tied to the user.
- Private user data lives in `workspace_records` (owner-only RLS); community reports become public only when `approved` — moderation gate.
- Admin rights come only from `user_roles` via a server/RLS check, never from profiles or client state.
- Water and scenario formulas live in `src/lib/ecosyr/calculations.ts` with tests in `src/test/` — they are labeled estimates.
- Agent tools (weather, geocoding, calculators) live in `src/lib/ecosyr/tools.server.ts`; the tool loop in `agent.server.ts` — one place to add tools.
- Demo Mode calls unauthenticated server fns with in-memory per-IP rate limits; demo reports save via admin client with `demo=true` — judges can use it without accounts.
- Satellite (Esri World Imagery) is the default base map — the user asked to keep it as the primary style.
