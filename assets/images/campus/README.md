# Campus artwork

The runtime loads 26 WebP files listed in `assets/js/campus/world/campus-assets.js`. The original images are in [the campus reference folder](../../../_references/campus/). Five local references are available. The complete campus composition shown in the conversation guided the layout while a standalone `campus-map.png` is still pending.

## Buildings

Each image has transparent space around the silhouette. The world anchor is the lower-left corner of the cropped image. The visible doorway, approach point, and ground-level obstacle polygon are set independently in `assets/js/campus/world/map.js`.

| Runtime file | Dimensions | World anchor | Source and usage |
| --- | --- | --- | --- |
| `building-a.webp` | 420 × 222 | 923, 526 | Hand-traced crop from `building-a.png`. East frontage, corner atrium, and entry stairs. |
| `building-b.webp` | 388 × 222 | 67, 507 | Hand-traced crop from `building-b.png`. West frontage, cylindrical glass atrium, and entry stairs. |
| `building-c.webp` | 235 × 353 | 448, 699 | Building C redraw with a broader north–south footprint, larger lettering, and the glass entrance facing the eastern plaza. Separate tables and chairs flank the door. |
| `library.webp` | 394 × 211 | 542, 284 | Hand-traced crop from `library.png`. North terrace frontage with its broad windows, bookshelves, roof, and steps. |

The traced facades retain some planting and furnishings painted into the source artwork. The surrounding scenery and Building C seating use movable objects with their own anchors. The art depicts the campus for gameplay and remains an approximation of the real buildings.

### Building C generation prompts

The built-in ImageGen tool used the existing east-facing Building C sprite and the Building A reference to redraw the broader building. It used the campus monument sign as the reference for the new plaque. Both transparent PNGs were cropped and scaled proportionally for the runtime WebPs.

**Building**

> Image 1 is the edit target, the upright east-facing sprite of ADA University Building C. Image 2 is the style reference for natural architecture, glazing detail, and orthographic pixel art. Rebuild Building C as a more substantial, wider two-story academic building. Maintain the existing orientation exactly: the long north–south roof edge rises from LOWER LEFT to UPPER RIGHT on screen, the short south end is at bottom left, and the long east-facing glass wall and canopy doorway face RIGHT toward an off-canvas plaza. Keep this long axis close to vertical with a slight northeast lean, roughly 25–32 degrees from vertical. Physically deepen the building from east to west so the solid south end wall and roof become about 40% broader overall while the east-facing door still reads as the same central side entrance. Work from architectural form, not a stretch or skew. Orthographic elevated 2.5D RPG camera, strictly parallel matching roof and foundation edges, vertical wall corners, two evenly proportioned stories, natural roof depth and readable central door. Show the east facade clearly with tall turquoise panes, crisp vertical mullions, transoms and subtle warm reflections; keep HVAC units to scale. The short end is cream limestone with restrained architectural detail and no entrance. Place a large, bold dark capital C with a burgundy underline on a broad cream stone pier on the upper-right east facade, readable from gameplay scale. Central right-hand doors, shallow slate canopy, compact right-facing entrance steps. Refined amber-beige limestone, deep blue-green glass, slate roof, hand-placed HD pixel clusters and warm upper-left sunlight matching Image 2. Target a portrait silhouette whose cropped width is 64–68% of its height. True transparent alpha, entirely isolated silhouette, no landscaping, streets, people, furniture, cast shadow outside the sprite, or signage besides the large letter C.

**Identification plaque**

> Create a single small permanent campus identification sign sprite, modeled on the provided cream limestone university monument sign. Its only legible text is exactly “BUILDING C” in one line of bold dark serif capitals, filling the face and easy to read when the whole image is scaled to 74 pixels wide. Match the reference's warm cream limestone, subtle burgundy underline, bevels, small horizontal stone plinth, and visible narrow dark east side. Wide landscape silhouette around 2.5:1, near front-facing elevated orthographic 2.5D RPG view with upright letters. Crisp detailed HD pixel art, upper-left sun, simple restrained styling, transparent alpha around the complete sign. No posts, no surrounding pavement, other words, plants, environmental props, or detached shadow.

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

Props use a bottom-center anchor by default. The flag uses the bottom of its pole, four pixels from the left. Place and scale objects in `assets/js/campus/world/campus-layout.js`. The base dimensions in that module define collision independently of the visible canopy, shade, or umbrella.

| Sprites | Dimensions in the same order | Use |
| --- | --- | --- |
| `oak`, `pink-tree`, `pine` | 95 × 114, 89 × 107, 74 × 124 | Perimeter groves and planted paths |
| `shrub`, `flowers`, `gold-shrub`, `planter` | 41 × 32, 43 × 34, 38 × 33, 55 × 37 | Beds, plaza edges, and entrances |
| `bench`, `table`, `bin`, `lamp` | 47 × 31, 64 × 65, 18 × 30, 19 × 48 | Seating, Building C terrace, and paths |
| `sign`, `fountain`, `flag` | 126 × 76, 74 × 49, 52 × 73 | Main gate, planted island, and central plaza |
| `building-c-sign` | 78 × 27 | Limestone plaque at Building C’s plaza entrance, anchored at 757, 642 |
