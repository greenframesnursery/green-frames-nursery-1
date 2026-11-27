GREEN FRAMES NURSERY — CUSTOMER WEBSITE V4

Catalogue source:
- Plant names and categories are loaded directly from Ravi's V13 catalogue.js.
- This build includes all 285 catalogue entries across the 10 categories.
- The website does not publish prices or assert that a plant is currently in stock.
- Customers can request actual stock photographs, availability, size and a quotation through WhatsApp.

Important image note:
- This build reuses the 24 existing illustrative AI image assets from the prior customer-site package as visual placeholders.
- These are NOT 285 unique plant-specific AI images. Do not treat them as verified representations of each named plant.
- The next image-production pass must create and map individual AI-generated botanical images for every catalogue entry (at least one primary image and one gallery image per plant). This should be completed before claiming the image catalogue is fully plant-specific.
- Ravi can send actual stock photographs to customers through WhatsApp.

Deploy:
1. Extract this ZIP.
2. Upload the contents of the green-frames-customer-v1 folder to the customer website repository root, replacing the old customer-site files.
3. Keep Ravi's private quotation website repository separate and unchanged.
4. GitHub Pages: Settings > Pages > Deploy from a branch > main > /(root).

Files:
- index.html, styles.css, script.js
- catalogue.js (exact plant names/categories from Ravi V13)
- assets/


V5 IMAGE-MATCHING CORRECTION
Plant photos are now mapped by exact catalogue name. A plant without a verified matching photo uses a neutral “Plant photo coming soon” placeholder. The modal no longer displays unrelated gallery thumbnails. Existing AI reference images are illustrative and are not guaranteed to represent current nursery stock.

V7 UPDATE
- Replaced the forest hero image with a locally bundled premium tropical villa-side nursery garden image.
- Refreshed the palette with warm ivory, botanical sage green and soft blush accents.
- Featured section now uses mapped Neem, Hibiscus and Lotus photographs rather than the first three catalogue entries.
- The catalogue continues to show a clearly labelled placeholder for plants without a verified matching reference photo. Do not treat the decorative villa image as a plant-specific stock photo.

V9 UPDATE: Added 20 additional AI-generated reference images mapped by exact catalogue names: 11 fruit plants and 9 palms. Images are illustrative AI references, not verified photos of current nursery stock. Each plant card uses its mapped photo; unmatched entries retain the neutral placeholder.


V10 IMAGE BATCH 2
- Added 20 AI-generated illustrative reference photos: 15 palms and 5 avenue trees.
- Mapped by catalogue plant name in script.js.
- These are AI reference illustrations, not verified photos of current nursery stock.
- Remaining plants without a matching image continue to show the neutral placeholder.


V11 IMAGE AUDIT (2026-11-27)
- Added 20 AI-generated avenue-tree reference photos: Badam, Tabebuia Pink, Tabebuia Yellow, Cassia Fistula, Ashoka, False Ashoka, Arjun Tree, Mahogany, Teak, Banyan, Peepal, Karanj, Mimusops, Peltophorum, Jacaranda, African Tulip Tree, Moringa, Indian Cork Tree, Spathodea, Millingtonia.
- All 98 unique image-map entries were checked against actual files; no missing references or duplicate plant-name keys remain.
- Removed all unused raster image files not referenced by the plant image map; no orphan raster photos remain.
- Each catalogue plant uses one mapped image or the neutral placeholder; no rotating image pool.
- AI images are illustrative reference images, not photographs of current nursery stock.


V11 IMAGE AUDIT (2026-11-27)
- Added 20 AI-generated avenue-tree reference photos: Badam, Tabebuia Pink, Tabebuia Yellow, Cassia Fistula, Ashoka, False Ashoka, Arjun Tree, Mahogany, Teak, Banyan, Peepal, Karanj, Mimusops, Peltophorum, Jacaranda, African Tulip Tree, Moringa, Indian Cork Tree, Spathodea, Millingtonia.
- All 98 unique image-map entries were checked against actual files; no missing references or duplicate plant-name keys remain.
- Removed all unused raster image files not referenced by the plant image map; no orphan raster photos remain.
- Each catalogue plant uses one mapped image or the neutral placeholder; no rotating image pool.
- AI images are illustrative reference images, not photographs of current nursery stock.


V13 IMAGE BATCH: 30 AI-generated illustrative reference photos for Ground Covers & Creepers. These are illustrative, not verified Green Frames stock photographs. Each image is mapped by catalogue plant name. Unused raster images in assets/plants were removed.


V14 UPDATE - INDOOR PLANTS
30 AI-generated reference images added for the 30 Indoor Plants catalogue entries. Each image is a separate crop from a 5-column by 6-row generated photo sheet and is mapped to its catalogue name. AI images are illustrative references, not verified photographs of nursery stock.

ZIP AUDIT: broken image mappings removed (their files were absent); all remaining mapped raster paths exist; unreferenced raster images removed; ZIP integrity and JavaScript syntax checked.

V20 CUSTOMER ENQUIRY UPDATE
- Customer name, mobile/WhatsApp number and location are optional.
- Customers can send an enquiry with selected plants and quantities only.
- Any optional details entered are included in the WhatsApp message and enquiry PDF; blank fields are omitted.
- At least one plant must still be selected before sending or downloading an enquiry.
