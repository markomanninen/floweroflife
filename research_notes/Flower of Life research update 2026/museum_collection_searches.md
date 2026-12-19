# Museum collection searches for pattern 1 (six-fold lattice) and pattern 2 (four-fold lattice), 19 December 2026

Summary. This round found no new object with pattern 1 or pattern 2 in any museum it could reach. Only Cleveland (open API) and the MFA Boston (through Chrome) were searched at all. Getty was reached but its text search did not complete. Penn, Walters, Israel Museum and Museo Egizio were not searched in any useful way. Ashmolean, Fitzwilliam, ISAC, SMB-digital and the Louvre and Iran records for Marlik and Hasanlu were not attempted. Nothing here changes the books' oldest securely dated six-fold lattice (Late Bronze Age, about 1600 to 1100 BC).

Patterns used. (1) six-fold lattice, (2) four-fold lattice (apsamikku), (3) six-petal rosette. Every judgement below comes from the museum's text unless it says an image was viewed.

## Cleveland Museum of Art, searched (open API)

- Tool. openaccess-api.clevelandart.org/api/artworks/?q=... , plain curl, HTTP 200. Search covers title, description and similar text fields, not image content.
- Queries (33). overlapping circles, intersecting circles, interlocking circles, interlaced circles, compass, compass-drawn, six-petal, six petals, six-petaled, six-petalled, hexafoil, rosette, geometric rosette, four-petal, quatrefoil, circle pattern, circles lattice, flower of life, daisy wheel, petals circles, carpet slab, threshold, spindle whorl, pyxis, cosmetic box, ossuary, mosaic, mashrabiya, lattice, grid of circles, marigold, intersecting arcs, arcs.
- Records looked at. 726 unique records came back, up to 1000 per query. Hit counts for the key phrases were tiny: overlapping circles 2 (both modern prints, 2020.414 and 2020.415), intersecting circles 0, interlocking circles 1 (Chinese mirror 2002.5, 475 BCE to 9 CE, not a lattice by the title), compass-drawn 6 (all irrelevant, the word compass in iconography), six-petal 3 (Chinese and Japanese objects), hexafoil 4 (hexafoil-shaped objects, not the pattern), ossuary, mashrabiya, carpet slab, daisy wheel 0.
- Images viewed. Pyxis with lid 1914.609 (Egypt, c. 1901-1525 BCE) shows incised leaf and dot ornament, no circles. Mosaic pavement 1918.403 (Roman, 1-100 CE) shows scroll border and a guilloche plait, no circles. Coptic ornamental panel 1954.799 (500s and 700s) shows two petalled rosettes in carved vines, not compass-drawn. None qualifies.
- Not viewed. 1973.19 Banquet Pyxis (Neo-Hittite, 800-750 BCE), 1946.261 Cosmetic Jar (500-550), about 110 Iranian early Islamic spindle whorls (700s-900s, titles only), Cleveland 1999.9 fibula with a radiating solar design (c. 700-675 BCE, a single circle, not a lattice).
- Verdict. Nothing for pattern 1 or 2. The API text search is only as good as curators' words, and Cleveland's ancient records rarely describe ornament, so a negative here is weak.
- Record base URL. https://clevelandart.org/art/{accession}

## Museum of Fine Arts, Boston, searched through Chrome (curl returned 403)

- Tool. collections.mfa.org/search/Objects/*/"phrase", read in the user's own Chrome through same-page fetch. No block or challenge appeared. Curl alone got HTTP 403.
- Queries (about 45). overlapping circles (6 results), intersecting circles (4), interlocking circles (18), interlaced circles (5), compass-drawn (4), six-petal (17), six-petaled (15), hexafoil (17), geometric rosette (2), circle pattern (22), four-petal (41), quatrefoil (352), intersecting arcs (1), spindle whorl (35), cosmetic box (17), pyxis (76), threshold (20), Nimrud (14), Assyrian relief, Assyrian rosette, Cypriot ivory (3), Marlik (2), and a dozen period and type terms. Daisy wheel, ossuary, mashrabiya, apsamikku and grid of circles returned 0.
- Records looked at. About 150 result lines, and 8 object pages read in full.
- Findings. Most hits are Japanese textiles, ceramics and European silver, so the phrase search surfaces modern material. Ancient hits read and rejected were these. 59.1134, 09.811, and two other Greek Protogeometric and Geometric sherds (150872, 154372, 154612, 154731) described with "compass drawn concentric circle", which is pattern none of the three (concentric circles). 71482 Cover, Egyptian linen and wool, Akmin, 4th-5th century, roundels in tapestry weave, not a lattice by the text. 145214 Cup with scales and rosettes, Meroitic, Meroe, 2nd century BC, text "six petaled flowers on body", a painted single-flower motif, pattern 3 in the loose sense and not a compass construction (text only).
- Weak lead. Accession 88.1051, ivory scarab from Tell el-Yahudiyeh (Egypt Exploration Fund), no date in the page text, description "Ivory mottled white; interlaced circles." Probably a scarab base with linked circles or spirals. No image viewed, so not judged. URL https://collections.mfa.org/objects/133376
- Nimrud furniture inlays 163760, 163772, 163774, 163776, 163780, 163782 and "Rosette inlay" records appeared in the Nimrud search and were not opened.
- Verdict. No pattern 1 or 2 object found.

## J. Paul Getty Museum, reached but text search not completed

- Tool. The Getty SPARQL endpoint (data.getty.edu/museum/collection/sparql) answers (168,829 human-made objects counted). A title regex for rosette, circles, hexafoil, petal, pyxis, whorl worked and listed Greek pyxides, Cycladic Grotta-Pelos cylindrical pyxides (91.AE.30, 91.AE.30.1, 91.AE.30.2), 86.AM.754.5 Shallow Bowl with Three Friezes of Rosettes, 82.AM.100.1.1 Round Applique with Pentafoliate Rosette, 82.AI.76.50 Container Bottom Carved with Three Circles, 82.AI.76.31 Comb Decorated with Carved Circles. None was opened or judged.
- The full-text description search (regex over linked-art statements) timed out twice (280 s and 110 s) and returned nothing. So descriptions were not searched.
- The getty.edu/art/collection search page is a script-driven app and returned no results to curl.
- Status. Titles only, 168k records not searched by description. Treat as not searched for the pattern.

## Walters Art Museum, not searched

- art.thewalters.org returns a Cloudflare "Just a moment" challenge to curl, and api.thewalters.org does the same. That is a bot check, so it was left alone. In the user's own Chrome the site loaded, but its search is run by page script. A fetch of the search URL returned the whole collection (16,084 results) whatever the query, so the results were not usable and no records were judged.

## Penn Museum, not searched

- penn.museum/collections/search.php and /collections/objects/data.php return HTTP 403 "Page Unavailable", both to curl and in Chrome. No records read.

## Israel Museum, not searched

- imj.org.il answered curl with a JavaScript challenge page (status 247, a bot-check script). Left alone.

## Museo Egizio, not completed

- collezioni.museoegizio.it loads, but search is a script-driven form. Curl returns the same 153 kB shell for every query. In Chrome, a cookie banner appeared (declined with "Accept only necessary") and the form could be filled, but this round did not reach a result list. The Kha (TT8) circle panel inventory number remains unknown. The earlier note stands, that the panel is a square-grid drawing, so pattern 2 if anything.

## Ashmolean, Fitzwilliam, ISAC Chicago, SMB-digital, Marlik and Hasanlu records, not attempted

- Ashmolean redirects to a script-driven collections-online page (HTTP 200, no results in markup). Fitzwilliam data.fitzmuseum.cam.ac.uk did not connect (status 0). isac-idb.uchicago.edu loaded a front page only. recherche.smb.museum returned HTTP 504. The Louvre and Iran National Museum records for Marlik and Hasanlu goblets were not looked for. Each needs a browser session with the same fetch-and-parse method that worked at the MFA.

## Method lessons for a next round

- Cleveland's API and the MFA's server-rendered search (through the user's Chrome) are the two sources that give clean counts. The Getty SPARQL endpoint works but needs a narrower query, for example first collecting antiquities object IDs by label and then reading each record's linked-art description.
- Phrase searches by pattern name find modern objects. Ancient ornament is better found by object type plus culture (for example Nimrud ivory, Cypriot spindle whorl, Assyrian threshold) and then by viewing images.

## Checked from the picture after the first round

MFA Boston 88.1051, the scarab from Tell el-Yahudiyeh described as "interlaced circles", was viewed on its object page (https://collections.mfa.org/objects/133376). The base carries a symmetric scroll and loop interlace of the kind cut on Second Intermediate Period scarabs. It is neither the six-fold lattice, the four-fold lattice nor a six-petal rosette.
