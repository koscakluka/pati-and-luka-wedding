# Patricia & Luka

Multilingual invitation for Patricia and Luka's civil wedding.

## Local development

Install [mise](https://mise.jdx.dev/) and activate it in your shell. From the
repository root:

```sh
mise install
mise run bootstrap
mise run dev
```

The development server runs at `http://localhost:3000`.

Run every check and create a production build with:

```sh
mise run verify
```

## Cloudflare Pages

Cloudflare Pages deploys the `main` branch through its GitHub integration.

| Setting                | Value            |
| ---------------------- | ---------------- |
| Production branch      | `main`           |
| Build command          | `pnpm build`     |
| Build output directory | `.output/public` |
| Root directory         | `/`              |
| `NODE_VERSION`         | `22.16.0`        |
| `PNPM_VERSION`         | `10.10.0`        |

The canonical domain is `https://patiandluka.com`. English is served at `/`,
with Croatian at `/hr` and Romanian at `/ro`. `/en` redirects permanently to
the canonical English route.
