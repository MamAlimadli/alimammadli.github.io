# Campus artwork

The runtime loads 25 WebP files listed in `assets/js/game/campus-assets.js`. The original images remain in `references/`. Five local references are available. The complete campus composition shown in the conversation guided the layout while a standalone `campus-map.png` is still pending.

## Buildings

Each image has transparent space around the silhouette. The world anchor is the lower-left corner of the cropped image. The visible doorway, approach point, and ground-level obstacle polygon are set independently in `assets/js/game/map.js`.

| Runtime file | Dimensions | World anchor | Source and usage |
| --- | --- | --- | --- |
| `building-a.webp` | 420 × 222 | 923, 526 | Hand-traced crop from `building-a.png`. East frontage, corner atrium, and entry stairs. |
| `building-b.webp` | 388 × 222 | 67, 507 | Hand-traced crop from `building-b.png`. West frontage, cylindrical glass atrium, and entry stairs. |
| `building-c.webp` | 410 × 148 | 401, 663 | ImageGen adaptation of the outdoor-tables photograph, using the Library artwork for style. Separate tables and chairs flank the door. |
| `library.webp` | 394 × 211 | 542, 284 | Hand-traced crop from `library.png`. North terrace frontage with its broad windows, bookshelves, roof, and steps. |

The traced facades retain some planting and furnishings painted into the source artwork. The surrounding scenery and Building C seating use movable objects with their own anchors. The art depicts the campus for gameplay and remains an approximation of the real buildings.

### Building C generation prompt

The built-in ImageGen tool used the local Building C and Library references in that order. The resulting transparent PNG was cropped and scaled for the runtime WebP.

> Use case: style-transfer. Create one clean isolated HD pixel-art RGBA building sprite for a browser RPG, from the Building C reference (subject) and matching the Library reference (pixel-art style and elevated viewpoint only). Depict ADA University Building C as a long, broad, low, two-story academic pavilion. Match its broad continuous upper glass wall, cream limestone frame, centered entrance with projecting slate canopy, entry stairs, and prominent dark C with a thin red underline on the upper-right stone pier. Emphasize horizontal proportions and a visible low flat roof. Use a 2.5D elevated camera, nearly horizontal front edges, a modest visible right wall receding toward the upper right, warm sunlight from upper left, mint and deep blue-green glass, warm limestone, small crisp square pixel clusters. The entry door is in the middle of the front face. Include only the structure, attached entry stairs and canopy, without terrain, enclosing platform, trees, outdoor tables, people, text beyond C, map elements, or a cast shadow outside the silhouette. Outdoor seating is handled by a separate game sprite. Entire silhouette with padding, true transparent background. No rectangular backdrop, no haze or antialias blur. Wide landscape composition.

## Ground textures

The terrain sheet uses irregular spacing. These source rectangles were measured in the 1536 × 1024 `terrain-assets.png`. Coordinates are `left, top, right, bottom` in source pixels. Crops use mirrored edges for seamless repeats.

| Runtime file | Dimensions | Source crop | Use |
| --- | --- | --- | --- |
| `grass.webp` | 64 × 64 | 30, 78, 122, 178 | Base lawn |
| `grass-detail.webp` | 64 × 64 | 157, 80, 243, 174 | Darker lawn variation and the fountain island |
| `grass-flowers.webp` | 64 × 64 | 276, 81, 368, 176 | Flowering lawn patches |
| `stone.webp` | 64 × 64 | 766, 108, 782, 126 | Warm stone grain with world-aligned paver joints |
| `concrete.webp` | 64 × 64 | 855, 80, 935, 176 | Paving trim, the pool surround, and the sidewalk |
| `asphalt.webp` | 48 × 48 | 32, 490, 125, 546 | Road surface with separately drawn lanes and crossing |
| `curb.webp` | 64 × 64 | 855, 462, 930, 477 | Road edging |

## Environmental sprites

The objects were cropped and keyed from the terrain reference. The flag was drawn separately using three equal stripes and the white crescent and eight-pointed star. [Azerbaijan’s official flag description](https://president.az/en/pages/view/azerbaijan/symbols/)

Props use a bottom-center anchor by default. The flag uses the bottom of its pole, four pixels from the left. Place and scale objects in `assets/js/game/campus-layout.js`. The base dimensions in that module define collision independently of the visible canopy, shade, or umbrella.

| Sprites | Dimensions in the same order | Use |
| --- | --- | --- |
| `oak`, `pink-tree`, `pine` | 95 × 114, 89 × 107, 74 × 124 | Perimeter groves and planted paths |
| `shrub`, `flowers`, `gold-shrub`, `planter` | 41 × 32, 43 × 34, 38 × 33, 55 × 37 | Beds, plaza edges, and entrances |
| `bench`, `table`, `bin`, `lamp` | 47 × 31, 64 × 65, 18 × 30, 19 × 48 | Seating, Building C terrace, and paths |
| `sign`, `fountain`, `flag` | 126 × 76, 74 × 49, 52 × 73 | Main gate, planted island, and central plaza |
