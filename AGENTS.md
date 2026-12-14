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

## NailAdmits architecture

- Keep the favicon in public/favicon.svg derived from the text-free Brand symbol, so browser tabs match the site identity.

- Keep shared marketing navigation and footer in `src/routes/__root.tsx`; each content page has its own file-based route and head metadata.
- Keep diagnostic scoring, profile heuristics, and pricing calculations as pure functions in `src/lib/` with focused Vitest coverage; React components own only interaction state.
- The free tools are browser-only and make no network requests; do not imply that enquiries or results are transmitted until a real delivery integration exists.

- Keep profile benchmark placeholders and test concordance in dedicated browser-safe modules; reuse the pricing library for recommendations to prevent price drift.
- GRE scoring requires an explicitly supplied GMAC Focus-equivalent score until verified comparison data is available; never invent a conversion.

- Treat earlier-edition GMAT as a distinct evaluator test type and retain its original score and GMAC range alongside the scoring equivalent, so form selections and results remain auditable.
- Keep contact email configuration and encoded draft-link construction in the browser-safe contact module, so all contact surfaces share one address without automatic delivery.
- Share the Open Graph description constant between the root fallback and pageHead, independently of SEO descriptions, to keep share metadata consistent without changing search metadata.
