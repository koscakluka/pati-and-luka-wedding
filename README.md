# Patricia & Luka

Multilingual invitation and gift registry for Patricia and Luka's civil
wedding.

## Local development

Install [mise](https://mise.jdx.dev/) and activate it in your shell. From the
repository root:

```sh
mise install
mise run bootstrap
mise run dev
```

The development server runs at `http://localhost:3000`.

`mise run dev` also starts a persistent local Cloudflare KV namespace for the
gift registry. Local data is stored under `.wrangler/` and can be inspected or
reset with:

```sh
mise run registry:kv:list
mise run registry:kv:get <gift-id>
mise run registry:kv:reset <gift-id>
```

Regenerate Cloudflare binding types after changing `wrangler.local.jsonc`:

```sh
mise run cf:types
```

Run every check and create a production build with:

```sh
mise run verify
```

## Cloudflare Pages

Cloudflare Pages deploys the `main` branch through its GitHub integration.

| Setting                | Value        |
| ---------------------- | ------------ |
| Production branch      | `main`       |
| Build command          | `pnpm build` |
| Build output directory | `dist`       |
| Root directory         | `/`          |
| `NODE_VERSION`         | `22.16.0`    |
| `PNPM_VERSION`         | `10.10.0`    |

Set the Pages Functions compatibility date to `2026-08-06` and enable the
`nodejs_compat` compatibility flag. Runtime configuration remains managed in
the Cloudflare dashboard; Nitro deployment-config generation is disabled so a
build cannot replace dashboard bindings.

The canonical domain is `https://patiandluka.com`. English is served at `/`,
with Croatian at `/hr` and Romanian at `/ro`. `/en` redirects permanently to
the canonical English route.

## Gift registry

The localized registry routes are `/gifts`, `/hr/pokloni`, and `/ro/cadouri`.
`/en/gifts` redirects to the canonical English route. The invitation does not
link to the registry.

Gifts are defined in `src/content/gifts.ts`. Every gift needs a stable, unique
lowercase ID containing only letters, numbers, and single hyphens, a shop URL,
and copy in all three languages:

```ts
{
  id: 'coffee-maker',
  url: 'https://example.com/coffee-maker',
  copy: {
    en: { name: 'Coffee maker', details: 'For slow Sunday mornings.' },
    hr: { name: 'Aparat za kavu', details: 'Za spora nedjeljna jutra.' },
    ro: { name: 'Espressor', details: 'Pentru dimineți liniștite.' },
  },
}
```

The registry starts empty. A gift is available when its KV key does not exist
and bought when `gift:<gift-id>:bought` exists. Visitors can publicly switch
either state. Workers KV is eventually consistent, so another region can show
an earlier state for 60 seconds or longer.

### Production KV binding

Create separate production and preview KV namespaces in Cloudflare. In the
Pages project, open **Settings > Bindings**, bind each namespace to its matching
environment with variable name `GIFT_REGISTRY`, and redeploy.

Production bindings stay dashboard-managed. `wrangler.local.jsonc` has a
noncanonical filename intentionally, keeping its placeholder local namespace
out of Nitro's generated deployment configuration.
