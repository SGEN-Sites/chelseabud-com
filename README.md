# Chelsea Bud: "Seven Leaves" redesign concept

A redesign pitch for [chelseabud.com](https://chelseabud.com/stores/chelsea-dispensary), an adult-use cannabis dispensary at 267 Broadway in Chelsea, Massachusetts. This repo holds the built static site; the live preview is served from GitHub Pages and is marked noindex.

**Taglines:** "Every color of Chelsea." and "Many petals. One city."

## The idea

The store's own logo is one cannabis leaf made of seven different colored leaflets. The redesign treats that as the brand system. Chelsea is one of the most diverse cities in Massachusetts and a long-time immigrant gateway city with a large Latino community, right across the Mystic River from Boston. One leaf, seven colors, one city.

The design system:

- **Palette:** the seven leaflet colors (verde, oro, naranja, azul, coral, rosa, café) on warm paper and ink, sampled from the logo itself.
- **Type:** Unbounded for display, Figtree for text, and Sedgwick Ave Display for the graffiti accents.
- **Style:** Bauhaus shapes anchored to section edges, neobrutalist borders and hard shadows, glass panels over photography, and graffiti tags in the leaf colors.
- **Depth:** category cut-outs stand on their cards and rise over the hero edge, and portraits break out of arch frames. Framed photos cross into the next band and sit on a color block, so nothing floats.
- **Motion:**
  - the leaf mark assembles as you scroll
  - section reveals
  - a bilingual ticker
  - a hero film loop
  - a light that runs across the footer wordmark
  - hover lift on cards

  All motion honors `prefers-reduced-motion`.

## Pages

| Section | Pages |
|---|---|
| Home | `/` |
| Menu | `/menu/`, plus seven categories (flower, pre-rolls, vaporizers, concentrates, edibles, tinctures, accessories), `/brands/` with 24 brand pages, `/deals/` |
| Visit | `/visit/`, `/contact/`, `/faq/` |
| About | `/about/`, `/about/careers/`, `/events/` |
| Spanish | `/es/` |
| Guides | `/guides/`, plus 39 getting here guides (the 15 towns on the live site, 20 more Boston neighborhoods, cities and towns, and 4 landmarks), 8 shopping guides and 11 learn articles. Every live guide address is kept. |
| Locations | `/locations/`: the 39 getting here guides in three groups (14 Boston neighborhoods, 19 cities and towns nearby, 6 landmarks) |
| Learn | `/learn/`: the 19 guides in three groups (At Chelsea Bud, Know the shelf, Massachusetts rules) |
| Accessibility | `/accessibility/` |

Every page is one click from the home page. The header has four menus: Menu (the seven categories and all 24 brand pages), Locations (all 39 places), Learn (all 19 guides) and About. The phone menu carries the same lists, and the footer and the home page link to the same pages.

Product photos, names and prices come from the store's live menu as captured on December 15, 2026. Every product links to the live menu for today's price and for ordering.

The inner pages are organized by place, by brand and by topic. Drive distances and times come from OpenStreetMap routing to the store and do not include traffic. Each added guide lists its sources, and a second reviewer checked every added page against those sources.

## Imagery

All people, places and product scenes on this site are AI-generated for this concept. The models are not real people and are not store staff or customers. The bridge scene is a generated image in the spirit of the Tobin Bridge, not a photo of it. Generated images carry an IPTC "trainedAlgorithmicMedia" mark in their metadata and a `data-ai` attribute in the markup.

## Massachusetts advertising rules applied

- **Age gate:** every page opens behind a 21+ age gate (935 CMR 500.105(4)(b)13).
- **Required warnings:** the footer carries "Please Consume Responsibly", the state warnings and the FDA statement (935 CMR 500.105(4)(a)7 and (a)8).
- **No advertised promotions:** no discounts, free items, multi-buy offers, points or loyalty programs (935 CMR 500.105(4)(b)20 and the Cannabis Control Commission bulletin of May 21, 2024). The offers page sends visitors to the live menu instead.
- **Prices:** prices appear only in the menu catalogue pages, which include the brand pages, each a brand's slice of the menu (935 CMR 500.105(4)(a)6 and (b)18). The guides show products without prices.
- **No claims about effects:** there are no effect or health claims, so the live site's "shop by feeling" links are not carried over.

## For the client to confirm

- The "Latino-owned" wording.
- The Spanish copy, to be read by a native speaker.
- Store hours against online ordering hours.
- Whether Pay by Bank is dutchiePay.
- A public email address, if there is one.
- The careers roles.
- Counsel's reading of the offers and rewards rules above.
- The bus stops, transit details and state rules quoted in the guides, as of December 2026, before launch.

## Build

Run `node src/build.mjs` from the source workspace. The output has no dependencies and uses page-relative links, so it serves from any folder.
