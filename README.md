# venda-plugin-example

A [Venda](https://github.com/StevenJPx2/venda) admin plugin that uses each slot once:

- a settings page, **Example plugin**
- an entry action, **Copy slug**
- an editor panel, **Fields filled**
- a block, **Aside** (`<Aside title="…">…</Aside>` in files)
- a media source, **Colour swatch**, in the media library's Add menu

Venda installs it from this repository to check that its plugin API works from outside its own code.

## Install

- Add it to the admin app: `"venda-plugin-example": "github:StevenJPx2/venda-plugin-example#<commit>"`.
- List it after the preset in `apps/admin/app/utils/plugins.ts`.
- The package ships TypeScript and Vue source; the admin builds it.
