# Sources, artwork and location coverage

## Data sources reviewed

- Millenium, *Tous les Échos Zelda Echoes of Wisdom* — French reference for candidate echo names, functions and places: https://www.millenium.org/guide/418034.html
- ZeldaCentral, *Echoes* — cross-check for the 127 total and the notebook order: https://fr.zeldacentral.com/games/echoes-of-wisdom/echoes/
- ZeldaCollection, *Interactive Map* — explanation of map points, cave entrances and the distinction between an item count and a location count: https://zeldacollection.de/en/walkthroughs/echoes-of-wisdom/echoes-of-wisdom-interactive-map/

The candidate names and regional clues in `src/catalog.ts` are research leads, not verified in-game transcriptions. `nameVerifiedInGame` and `verifiedInGame` stay `false` until checked against the French game. Coordinates are deliberately `null`; no marker is positioned from a guessed point.

## Artwork and map rights

No game screenshots, Nintendo artwork, third-party site images, or remote image links are bundled. `OriginalArtwork.tsx` produces an original, abstract SVG placeholder in the app bundle. It is labelled as a provisional replacement and is not meant to depict the actual object. This works offline and gives every registered entry its own deterministic visual treatment.

A Hyrule map background has not been bundled because the community maps reviewed identify Nintendo map imagery as Nintendo property and the available Echoes of Wisdom map marker set does not include a reuse license. The map interface therefore shows region-based source notes, not an invented map or coordinates.

## Coverage snapshot

The counts are generated from `catalogCoverage` in `src/catalog.ts`:

- 33 candidate echo records entered out of the game's 127.
- 33 original replacement visuals; 0 official/game images.
- 33 regional source clues; 0 verified map coordinates.
- Recipes, ingredients, accessories, equipment, automatons, characters, enemies and quest objects still need verified records.

Do not describe any of these categories as complete until its records, images and locations have all been validated.
