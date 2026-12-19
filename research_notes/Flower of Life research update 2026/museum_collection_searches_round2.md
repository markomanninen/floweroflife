# Museum collection searches, round 2, 19 December 2026

Patterns used. (1) six-fold lattice, (2) four-fold lattice (intersecting circles on a square grid), (3) single six-petal compass rosette. A verdict marked "picture" comes from an object picture that was viewed, and one marked "text" comes from the museum's words alone.

Summary so far. Two Petrie Museum objects carry pattern 2 or a close relative, one of them a painted sherd with a square lattice of intersecting circles seen in the picture. The Getty holds two Roman floor mosaic panels (AD 150-200) described as a field of intersecting circles and small crosses, by text only. Walters, Ashmolean and Museo Egizio gave nothing for patterns 1 and 2 before the late Islamic and Japanese periods. Penn, Fitzwilliam and the Israel Museum are blocked. ISAC gave only painted sherds with joined circles by text and a useful literature lead (Hendrickx-Baudot 1970). The run was cut off once by an IDE restart and then completed for the museums that could be reached.

## Petrie Museum (UCL), searched through Chrome

- Route. collections.ucl.ac.uk (Axiell), database limited to the Petrie Museum, simple search through the page form in my own tab. Cookie banner answered with "Accept only necessary cookies". About 9 queries, each hit opened and read.
- Queries and hit counts. intersecting circles 2, overlapping circles 7, interlocking circles 2, interlaced circles (form did not submit, not counted), hexafoil 0, six petal 19, compass 3, circle pattern 72 (first 10 read).

Hits.

- LDUCE-UC19502, sherd of drab stone ware, pottery, 15.5 by 11 cm, culture and date not stated in the record. Publication cited is Petrie, Ancient Egypt and the East, 1935, p. 9, pl. V, 6. Description "painted rectangle of geometric design, intersecting circles in black, interspaced red diamonds". Picture viewed. A square lattice of black intersecting circles whose pointed lens petals meet around red diamonds, which is pattern 2 as painted decoration. Record https://collections.ucl.ac.uk/Details/petrie/59944
- LDUCE-UC22191, glass bowl fragment, "pressed in a mould of intersecting circles, clear white", date not stated. Picture viewed. Moulded relief of lens-shaped petals around circle centres, a lattice of intersecting circles. The picture is too small to tell four-fold from six-fold with certainty. Record https://collections.ucl.ac.uk/Details/petrie/67708 (reproduction listed with the record, likely Roman or later glass, not stated).

Negative or minor.

- LDUCE-UC11652, steatite cowroid, Second Intermediate Period, text "six-petal rosette motif" within scroll borders. Picture viewed, small. A scroll and rosette seal design of the usual scarab type, not a compass rosette (picture). Record https://collections.ucl.ac.uk/Details/petrie/10230
- LDUCE-UC22643, glass fragment stamped with overlapping diamonds containing circles (text only).
- LDUCE-UC44414, Meroitic eggshell ware bowl, decoration not read (text only).
- LDUCE-UC6865, 6871, 7843, 7849, 7850, bracelets with punched overlapping circles, Late Roman or Byzantine (text only, not a lattice).
- LDUCE-UC25445 Mamluk glazed sherd with interlocking bands (text only).

## Walters Art Museum, searched (official open data on GitHub)

- Route. The official repository WaltersArtMuseum/api-thewalters-org on GitHub, file art.csv (28.7 MB, about 16,000 records) and media.csv, saved under /private/tmp/claude-501/s/001686234566/scratchpad/museums2/walters/ and read as data only. The website and API stay behind a Cloudflare check and were not used.
- Scanned. All records, searching Title, Description and Keywords with a phrase regex (intersecting, overlapping, interlocking or interlaced circles, compass drawn, hexafoil, six petal, quatrefoil, lattice, grid and the like) and then a wider scan of every record dated 700 CE or earlier for circle, rosette, petal, lattice, grid or geometric words (24 records read in text).
- Hits. None for pattern 1 or 2. The phrase search returned 79 records, nearly all Japanese tsuba, boxes and prints with "overlapping" in other senses.
- Pictures viewed (contact sheet from art.thewalters.org image files). 48.473 Egyptian Roman-period amphora with relief "lattice and scrolls" (a looped band, no circle lattice), 61.303 Coptic cupboard doors (rows of concentric carved rosettes in roundels, not a lattice), 47.206 mosaic with flowers and spirals, 47.207 inlay with a diamond pattern, 27.525 Byzantine relief with lozenge, 48.2395 Luristan jar, 71.40 box, 48.476 papyrus-capital box lid, 42.26 Second Intermediate scarab base (ring of concentric circles around a cartouche, pattern none), 42.38 scarab base (triple scroll), 54.2335A Assyrian bronze gate band (figures), 41.29 stone box. All negative.

## Ashmolean Museum, searched (API behind Collections Online)

- Route. The Collections Online page loads a script that calls https://prd-online.glamdigital.io/v2/search/ash?q=... , which answers plain curl with JSON. About 45 queries with exact phrases and size 200. The Collections Online page itself did not render in Chrome after the cookie banner was declined, so no object picture could be viewed. Every verdict is from text.
- Phrase counts. intersecting circles 4, overlapping circles 6, interlocking circles 11, interlaced circles 13, linked circles 16, hexafoil 65 (all Islamic coins), six-petalled 61, six petals 6, compass-drawn 1, daisy wheel 0, net pattern 9, lattice 186, scale pattern 33, network 93.
- Hits by text, all late. EA1990.392, EA1990.624, EA1990.798, EA1990.795, EA1990.692, EA1990.693 and EA1984.362 (textile fragments with interlocking circles, Egypt, 10th to 15th century), EA1990.436, EA1993.236, EA1990.1102 (linked or overlapping circles, same group), and about thirteen Japanese tsuba with shippo diaper of interlaced circles (EAX.10665.a, EAX.11181, EAX.11194, EAX.10656, EAX.10727, EAX.10199, EAX.11105, EAX.10090, EAX.10808 and others, 17th to 19th century). These are pattern 2 by text only and fall outside the ancient range.
- Ancient candidates seen by text only. AN1954.38 glazed brick with painted circles (1650 to 610 BCE), AN1995.76 brick with part of a rosette in yellow and black glaze (Assyrian), AN1939.406 rosette-shaped inlay (Late Bronze Age II Near East), AN1938.845 Minoan ivory inlay with scale pattern, AN1896-1908.AE.1176 spherical pyxis with circles and cross, and a Late Predynastic and Meroitic range of "lattice" and "scale pattern" pots. None is described as a circle lattice. Pictures not viewed, so no verdict.
- Verdict. No ancient object with pattern 1 or 2 found by text. Compass-drawn pattern 3 before AD 500 not found by text.

## Museo Egizio, partly searched, Kha panel not found

- Route. collezioni.museoegizio.it, search by GET address such as /en-GB/search/?action=s&description=...&provenance=... works in Chrome after about 5 seconds, but the "description" field searches headings only. Results were read with a page script.
- Queries about 14. circles (9 results, among them Cat. 3378 transparent glass cup decorated with circles), Kha in title (0), provenance Kha (55 pages, all stelae and coffins), tomb of Kha, inventory Suppl. 83 (11 pages of bread loaves and goods from Kha's tomb), box with inventory Suppl. 8 (19 boxes).
- Kha tomb objects found, none with a circle grid in its heading. Suppl. 8212 and 8213 (boxes decorated with offering scenes), 8314, 8378, 8412, 8421, 8440, 8450, 8477, 8479 beauty-case, 8493, 8514, 8515, 8527, 8593, 8600, 8613, 8615/01 inlaid box, 8617. The black-circle panel was not identified, because headings seldom mention ornament and no picture of each was viewed.
- Verdict. Not found. The inventory number remains unknown.

## J. Paul Getty Museum, partly searched (SPARQL)

- Route. data.getty.edu/museum/collection/sparql with a CONTAINS filter on crm:P190_has_symbolic_content (the description statements). One phrase takes 45 seconds or more, and parallel requests exhaust the server's memory (MemoryLimitExceededException), so queries must run one at a time. Phrases completed. "intersecting circles" (hit below) and "interlaced circle" (0). The phrases overlapping circle, interlocking circle, hexafoil, six-petal and compass did not return within 300 seconds, or were cut off by the IDE restart, so they are not searched.
- Hits, text only. The Getty page shows "Image not available" for the panel, so no picture was viewed.
  - 62.AH.2.2, Mosaic Floor Panel, Roman, from Sainte-Colombe near Vienne in Gaul, A.D. 150-200. Description "Proper right bottom corner panel (B1 on plan) of a floor mosaic. Includes meander pattern on the outer border, double strand guilloche, and a field of intersecting circles and small crosses." Record https://www.getty.edu/art/collection/object/109EZZ and Linked Art https://data.getty.edu/museum/collection/object/a60eba97-1a38-4ff1-8601-286b4eab602c
  - 62.AH.2.1, Mosaic Floor Panel, same floor, A.D. 150-200, proper left bottom corner panel (A on plan), same wording. Linked Art https://data.getty.edu/museum/collection/object/ddc58cc3-0997-4b50-b763-278ff59dd7d8
  - Both are parts of the Getty's "Mosaic Floor with Orpheus and the Animals, with Four Seasons in the Corners". A field of intersecting circles with small crosses in the corners sounds like the Roman four-fold lattice (small crosses fill the concave squares), which would make it pattern 2, but this is a text verdict and needs a photograph or the Gaulish mosaic corpus (Lafaye 1909, no. 219, cited by the Getty) to confirm.

## ISAC Chicago (Oriental Institute), searched through Chrome

- Route. isac-idb.uchicago.edu/results.php?tab=MC&q=(...) with the Museum tab, read in my own tab by page script. About 8 queries. No block or challenge. Most museum records have no picture, so every verdict is from text.
- Counts. circles 1062 records (first 50 read, concentric circles, Christian-period sherds from Qasr el-Wizz, Iron Age stag pots), the phrase group intersecting, overlapping, interlocking, interlaced, joined or linked circles 7 records, six petal, six-petal, hexafoil, daisy wheel, net pattern or lattice 140 records (first 50 read), rosette 385 records (first records read only).
- Hits by text only. A40390 and A40806 (Iran, Middle Susiana III, sherds with "joined circles"), A40961A-D (same period, interior paint "joined circles"), A37648 (Iran, Late Chalcolithic, lip sherd with "linked circles"), E41716 (Egypt, Qasr el-Wizz, Christian, 500-1100 AD, red linked circles with black wavy lines), jugs A22744 and A22776 (Iran, Islamic, excavated by the Persian Expedition 1935, ornament not given). These are painted pottery with linked or joined circles, probably chains of circles and not a lattice. None is a certain pattern 1 or 2. A40961 shows a mounted photo of several sherds, too small to judge.
- Six petal by text. A151242 and A115180 (Iran, Islamic glazed sherds with six petal flowers and rosettes). Not compass work by text, and late.
- Literature lead found in the ISAC library catalogue. Hendrickx-Baudot, Marie Paule, "The intersecting circles as an artistic motif on painted pottery of the ancient Near and Middle East", Orientalia Lovaniensia Periodica 1 (1970), pages 43 to 62. It would list the painted pottery comparanda for pattern 2 and should be read for earlier examples.
- Verdict. No certain pattern 1 or 2 object. The Susiana and Late Chalcolithic painted sherds are worth a picture check on the ISAC pages for A40390 and A37648.

## Penn Museum, not searched

- penn.museum returns HTTP 403 "Page Unavailable" to curl and to Chrome for /collections/, /collections/search.php and /collections/objects/data.php, and 406 for the home page. No open data dump on GitHub was found by search (only one third-party image scraper).

## Fitzwilliam Museum, not searched

- data.fitzmuseum.cam.ac.uk presents a certificate for fitzmuseum.cam.ac.uk only (host name mismatch), so curl and Chrome refuse it. collection.beta.fitz.ms has the same fault. fitzmuseum.cam.ac.uk/explore-our-collection answers HTTP 503. The certificate fault was not bypassed.

## Israel Museum, searched through Chrome (titles only)

- Route. The curl request meets a JavaScript challenge, but in Chrome the site loads and passes without interaction. The search page imj.org.il/en/searchnew?key=...&type=All returns object titles only (no descriptions). Queries 4. intersecting circles, overlapping circles (same list), rosette, interlocking (empty).
- Titles found, none a lattice. Many scarabs with "concentric circles" or "linked concentric circles" (for example "Canaanite scarab decorated with a design of linked concentric circles" and "Scarab depicting three rows of linked concentric circles"), "Rosette-shaped seal amulet" series, "Keystone decorated with a rosette", "Cowroid depicting a rosette-like pattern". No pictures viewed, so no verdict beyond the titles.
- Verdict. No pattern 1 or 2 object found by title.

## National Museums Scotland, searched through Chrome

- Route. nms.ac.uk/collections/search/results?keyword=... in Chrome after declining optional cookies (the curl request got 403). Queries 5. intersecting circles (7), overlapping circles (13), interlocking circles (2), six-petalled (19), compass-drawn (1).
- Hits by text only. None ancient with a lattice. X.GVA 87 A and X.GVA 110 are Traprain Law silver (AD 350-450) with "geometric and vegetal motifs", A.1919.70 a 16th century Italian iron grille of connected circles, A.1880.56.70 B and C casts of 15th century rose windows with intersecting circles, A.1995.698 an ocarina with four intersecting circles (mid 20th century). Nothing for patterns 1 or 2 before the Middle Ages.

## Brooklyn Museum, lightly searched through Chrome

- Route. brooklynmuseum.org/search/collection?query=... in Chrome (curl got HTTP 429 and the old open-collection address is dead). Queries 4. "intersecting circles" (15 objects, all modern design or 19th century), "interlocking circles" (5, modern), "overlapping circles" (8, modern), cosmetic box Egypt (1834 objects, first 24 looked at).
- Picture viewed. Cosmetic Box, Egypt, about 1336-1292 BCE, https://www.brooklynmuseum.org/objects/4055. A sliding-lid wooden box with carved bands of upright strokes, dots and small circles, no lattice. Negative (picture). The Greek "Cosmetic Box (Pyxis)" lid thumbnail shows radial concentric bands, not a lattice (thumbnail only).
- Verdict. Nothing found. Searching was shallow.

## Rijksmuseum van Oudheden, not searched

- rmo.nl/collectie/collectiezoeker/ presents a security check ("Turvatarkistuksen suorittaminen", a bot check) to Chrome and returns 403 to curl. Left alone. collections.rmo.nl does not resolve.

## Royal Ontario Museum, not searched

- collections.rom.on.ca answers curl with 403 and the old collections page on rom.on.ca is a 404. No working search route was found in this round.

## Staatliche Museen zu Berlin, not searched

- recherche.smb.museum redirects to search.smb.museum, which answers curl with HTTP 504 and never finished loading in Chrome (navigation timed out, the tab stayed on the previous page).

## Method notes for a later round

- The Ashmolean API (prd-online.glamdigital.io/v2/search/ash?q="phrase"&size=200) and the Petrie Axiell pages are the best sources here. The Walters data dump is complete and greppable.
- Penn, Fitzwilliam, RMO, ROM and SMB need another route (a certificate fix on the museum's side, a different host, or a person on the site).
- Literature lead for pattern 2 on painted pottery (found through ISAC). Hendrickx-Baudot 1970, Orientalia Lovaniensia Periodica 1, pp. 43-62.
