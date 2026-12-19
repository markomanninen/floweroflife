# Book findings 24 to 30, second verification (share D)

Scope is findings 24 to 30 of "reports/Flower of Life research update 2026 review by GPT 6.3.md" (lines 1130 to 1434). The reviewer's text was treated as an unverified claim list. Each book passage was read in the Markdown source. Each fact was checked against a source opened on 19 December 2026 with a generic client. Sources that answered 403, 429 or timed out were not bypassed and are marked UNVERIFIED with the URL to open in a browser. Book paths are relative to books/.

## Claims left out

- F24 Yeats footnote is an optional addition and no book passage mentions Yeats (grep over both books found nothing). The Gutenberg Notes section was cut off in my fetch, so it stays unchecked.
- F27 link totals concern only the internal report and the research notes.
- F27 fragment-bearing artifacts.flowerofliferesearch.com addresses, F29 GitBook download links and F29 cross-book links are repaired by build.mjs (host mapping at lines 243 and 379 to 385, GitBook PDF and EPUB handling, anchor fixes).
- F29 Pre-Hittite Sun link (creative/appendix2.md line 10 points to part2/pondering.html#hittite-sun-discs while the heading is in creative/part2/hittite.md line 1). The Markdown is wrong, yet the built page already points to /creative/part2/hittite/#hittite-sun-discs in dist, so the build repairs it. The second example newitems.html#item-4 was not shown to be broken.
- F30 rows on Kha panel, Ravi pot, Shōsōin, Garshol, Hoggard, Turkish authors, Asia coverage, Halaf paper, Herodium, Masada, Ephesus and Westminster concern the notes and the report only.

## F24-a

**Claim.** Reflections says Melchizedek "first proclaimed the modern term", and the priority is not established.
**Book passage.** artifacts/reflections.md line 9: "Melchizedek first proclaimed the modern term **Flower of Life**."
**Source checked.** MathWorld https://mathworld.wolfram.com/FlowerofLife.html says "The name "flower of life" is modern." It names no first user. Rawles 1997 (Sacred Geometry Design Sourcebook, p. 15) was not opened, and Melchizedek's 1985 workshop materials were not opened.
**Verdict.** UNVERIFIED. The book states the priority flatly and I found no source that supports it or refutes it.
**Class.** REFINEMENT (if adopted).
**Proposed text.** Drunvalo Melchizedek popularised the modern term Flower of Life through his workshops and his books of 1999 and 2000. Earlier uses of the term may exist that I have not found.

## F24-b

**Claim.** The statement that Melchizedek first reported the Egyptian occurrence is also unestablished.
**Book passage.** artifacts/reflections.md line 9: "The occurrence of the Flower of Life in Egypt was first reported by the New Age author Drunvalo Melchizedek in his lectures in 80's and 90's."
**Source checked.** MathWorld (same URL) cites Rawles 1997 for the Osireion pattern, which is a printed source and not a lecture. Its date relative to the lectures cannot be compared without the lecture record.
**Verdict.** UNVERIFIED. Rawles 1997 and any lecture transcript with dates were not opened.
**Class.** REFINEMENT (if adopted).
**Proposed text.** Melchizedek presented the Osireion pattern at Abydos in his lectures and later in his books. The Osireion pattern also appears in Rawles's 1997 sourcebook, so first report is not claimed here.

## F24-c

**Claim.** The claim that the collection of occurrences is new is already qualified in the book.
**Book passage.** artifacts/reflections.md line 7: "At the moment of writing this (August 2014)" and "As far as I know, artifacts of the Flower of Life have not been collected before anywhere else in this form or in this scale."
**Source checked.** The book text itself, since the claim only says the qualification exists.
**Verdict.** HOLDS.
**Class.** None. No errata or update item is needed.
**Proposed text.** None.

## F25-a

**Claim.** Susannah, lily and six being "possibly from the same root word" needs refinement, because the lily word is an Egyptian loan.
**Book passage.** creative/part2/partnership.md line 3: "the female name Susannah (hbr. *Shoshannah*), the lily flower (hbr. *shoshana*) and the number six (hbr. *shesh*) are possibly from the same root word." The same book gives the Egyptian origin at creative/part2/fleurdelis.md line 13 (Bernal, *hrr.t ssn*).
**Source checked.** BDB entry 7799 https://biblehub.com/bdb/7799.htm says "original loan-word from Egyptian sššn". I did not open HALOT or any dictionary on shesh.
**Verdict.** HOLDS for the lily word being a loan in BDB (a 1906 lexicon, not checked against HALOT). A link between shoshan and shesh is not supported in what I opened.
**Class.** REFINEMENT, since the book hedges with "possibly".
**Proposed text.** The Hebrew word shoshan for lily is explained by Brown, Driver and Briggs as a loan from Egyptian sššn. A common root with shesh, the number six, is a suggestion that the lexicon does not support.

## F25-b

**Claim.** The Delilah reading is wordplay and should be labelled so.
**Book passage.** creative/part2/partnership.md line 5: "Samson (day) was taken over by Delilah (night, de'lily'h)".
**Source checked.** Jewish Virtual Library https://jewishvirtuallibrary.org/biographies-wing/jewish-biographies-by-category/women/delilah says the meaning is uncertain and offers "temptress" (Arabic dll) or an Akkadian "Dalîl Ishtar". It also says the rabbis link the name to dalal, "to enfeeble". No source I opened derives it from "night".
**Verdict.** HOLDS.
**Class.** REFINEMENT.
**Proposed text.** The reading of Delilah as night is the author's wordplay on the sound of the name. The meaning of the name is uncertain, and the proposals found in the literature are temptress, a shortened Akkadian name with Ishtar, and a rabbinic link to the verb dalal.

## F25-c

**Claim.** The supernova passage should separate the Lost Pleiad legend from Marusek's modern hypothesis.
**Book passage.** creative/part1/planeflower.md line 75 says "something happened and one of the stars disappeared" and tells the Merope legend. Line 77: "It is speculated that there were supernova blasts at the moment of the disappearance of the lost Pleiades star which caused huge disasters in the northern hemisphere of the Earth".
**Source checked.** Marusek 2005 PDF http://www.breadandbutterscience.com/IndiaCataclysm.pdf (opened by curl) says "This theory should be considered a radical theory" and "Currently no physical evidence supporting this supernova exists". It builds on R. N. Iyengar's 2004 paper and dates the event c. 2500-3000 BC. It does not mention Merope or the lost Pleiad legend.
**Verdict.** HOLDS. The book already says "It is speculated" and "just speculation" in the following sentences. What is missing is the separation of the myth from the hypothesis and the status of the source.
**Class.** REFINEMENT.
**Proposed text.** The Greek legend of the lost Pleiad and the supernova hypothesis are separate matters. The hypothesis comes from James Marusek's 2005 web essay, which builds on a 2004 paper by R. N. Iyengar and which itself calls the idea radical and without physical evidence.

## F25-d

**Claim.** The Flood and Babel range "3000 - 2000 BC" under "Biblical chronology" needs a named chronology or should be dropped.
**Book passage.** creative/part1/planeflower.md line 77: "According to Biblical chronology, the Great flood and collapse of the Babel tower are dated between 3000 - 2000 BC, which suggests that there has been another dark age that we are not totally aware of."
**Source checked.** Marusek's PDF (URL above) says Babel "is believed to have occurred between c. 2300-3000 BC". A search result summarising Ussher (Flood 2348 BC, Masoretic text) and a Septuagint figure of about 3298 BC was not opened by me, so the chronology numbers are UNVERIFIED. Pointer only https://en.wikipedia.org/wiki/Ussher_chronology.
**Verdict.** HOLDS for the vagueness of the attribution (no chronology named). The numbers for Ussher and the Septuagint are UNVERIFIED.
**Class.** REFINEMENT.
**Proposed text.** The range of 3000 to 2000 BC does not follow one biblical chronology. Chronologies based on the Masoretic text and on the Septuagint place the Flood at different dates, so a source should be named for any date.

## F25-e

**Claim.** "Pre-Hittite civilization called Hattusa" is wrong, since Hattusa is a city and the people are Hattians, and the standards are better called Early Bronze Age standards from Alacahöyük.
**Book passage.** creative/part2/hittite.md line 11: "Dating of the objects goes back to the Pre-Hittite civilization called Hattusa during the Early Bronze age, around 2500 BC." Also creative/appendix2.md line 10 ("Alacahöyük, Turkey, 2500 BC").
**Source checked.** The Met overview https://artistproject.metmuseum.org/toah/ht/02/waa.html says "we may be able to identify the people buried here as Hattians" and dates the Royal Tombs "ca. 2350–2150 B.C." UNESCO's Hattusa page https://whc.unesco.org/en/list/377/ answered 403 and Britannica could not be fetched, so the statement that Hattusa is a city rests on search summaries only and is UNVERIFIED from a primary page.
**Verdict.** HOLDS for the people (Hattians, a possibility) and for the date, where the Met gives a later range than 2500 BC. The city status of Hattusa is UNVERIFIED here.
**Class.** ERROR for the name, with a REFINEMENT for the date.
**Proposed text.** The standards come from the Early Bronze Age royal tombs of Alacahöyük, and the people buried there may have been Hattians. Hattusa was a city, and the Met dates the tombs to about 2350 to 2150 BC.

## F26-a

**Claim.** The Hampi pillar date of "1400 AD" is not established for the photographed pillar.
**Book passage.** artifacts/0-2000ad.md line 102: "The Flower of Life symbol in the pillar in the Hampi temple. India, 1400 AD. (Photo © Wm Jas)". The citation is Wikipedia Hampi.
**Source checked.** UNESCO https://whc.unesco.org/en/list/241/ and the India Culture page https://indiaculture.gov.in/node/1199 did not open (403 and timeout). A search summary gives the Vijayanagara capital as 14th to 16th century, 1336 or 1343 to 1565. The temple and building phase of the photographed pillar are not identified in anything I read.
**Verdict.** UNVERIFIED. The book gives no temple name, so the date cannot be tied to a monument.
**Class.** REFINEMENT (if adopted).
**Proposed text.** The pillar belongs to the Vijayanagara capital at Hampi, whose monuments date from the 14th to the 16th century. The temple and the building phase of this pillar have not been identified, so the year 1400 is only approximate.

## F26-b

**Claim.** The Edakkal wheels show radial division only, and the Neolithic dating comes from Wikipedia.
**Book passage.** creative/part1/planeflower.md line 131: "Ancient Edakkal caves in India give an impression of Neolithic people trying to figure out the difference between concepts of dividing a circle to six or to eight parts." Line 137 quotes Wikipedia, "believed to date to at least 6,000 BC".
**Source checked.** The book already limits the claim to dividing a circle into six or eight parts and does not claim an overlapping-circle lattice. For the date, a search summary shows the 6,000 BC figure only in encyclopaedic and tourism pages. No peer-reviewed dating study was opened. Pointer https://en.wikipedia.org/wiki/Edakkal_Caves.
**Verdict.** HOLDS for the point that the book already restricts itself to radial division. The 6,000 BC date is UNVERIFIED, and someone should open a scholarly source on the Edakkal petroglyph dating.
**Class.** REFINEMENT for the date only.
**Proposed text.** The date of at least 6000 BC for the Edakkal engravings comes from an encyclopaedia and has not been confirmed by a dating study. The wheels are used here only as examples of dividing a circle into six or eight parts.

## F28-a

**Claim.** The Met cosmetic box records have stable new addresses and slightly different data than the book gives.
**Book passage.** artifacts/2000-0bc.md line 18: "Thebes, Egypt, 1492 - 1473 BC." Line 22: ivory box "1550 BC". Both links use the retired metmuseum.org/collection/the-collection-online/search/ format (548960 and 547031). The build does not rewrite museum links (no museum rule in build.mjs).
**Source checked.** The Met Open Access API https://collectionapi.metmuseum.org/public/collection/v1/objects/548960 gives "ca. 1491–1473 BCE" (begin date field -1492), accession 36.3.11, Upper Egypt, Thebes, Tomb of Hatnefer and Ramose. Object 547031 gives accession 16.10.425, ivory and Egyptian blue, "ca. 1550–1458 BCE". Both are at https://www.metmuseum.org/art/collection/search/ followed by the object number.
**Verdict.** HOLDS.
**Class.** REFINEMENT.
**Proposed text.** The wooden box is Met accession 36.3.11 and is dated about 1491 to 1473 BC, and it came from the tomb of Hatnefer and Ramose near Thebes. The ivory box is accession 16.10.425 and is dated about 1550 to 1458 BC.

## F28-b

**Claim.** The silver Louvre goblet can now be identified, and the book's date agrees.
**Book passage.** artifacts/2000-0bc.md line 31: "A silver goblet ... in the museum of Louvre ... Marlik, northern Iran, 1400 – 1100 BC." The link is the retired cartelen.louvre.fr idNotice=22115.
**Source checked.** https://collections.louvre.fr/ark:/53355/cl010152157 gives "AO 27985", "argent", "environs" of Marlik with "localisation d'après style" and "(-1400 - -1100)".
**Verdict.** HOLDS.
**Class.** REFINEMENT.
**Proposed text.** The silver goblet is Louvre AO 27985 and is dated 1400 to 1100 BC. The Louvre locates it near Marlik on the basis of style.

## F28-c

**Claim.** The golden Louvre goblet and the electrum vessel can be identified from live records.
**Book passage.** artifacts/2000-0bc.md line 47, link louvre.fr/en/oeuvre-notices/goblet-decorated-winged-two-headed-monsters-grasping-gazelles.
**Source checked.** I did not locate a Louvre record. A secondary page https://depts.washington.edu/silkroad/museums/ml/marlik.html (found by search, not opened) is said to give AO 20281 and electrum. The notes already say the same.
**Verdict.** UNVERIFIED. Someone should search collections.louvre.fr for AO 20281 in a browser.
**Class.** REFINEMENT if the record confirms electrum and not gold.
**Proposed text.** None until the Louvre record is read.

## F28-d

**Claim.** The British Museum sill records BM 118910 and 118913 and the spindle whorl are available, and a 403 does not mean the link is gone.
**Book passage.** artifacts/2000-0bc.md line 122 cites "BM 118910, BM 118913" and line 58 cites a spindle whorl (objectId=452251) at "Cyprus, 1340 - 1050 BC".
**Source checked.** https://www.britishmuseum.org/collection/object/W_1856-0909-44 and https://www.britishmuseum.org/collection/object/W_1856-0909-45 both answered 403 to me and were not bypassed.
**Verdict.** UNVERIFIED. Open both addresses in a browser to confirm the registration numbers, the date 645 to 640 BC and the room I find place that the notes record.
**Class.** REFINEMENT if confirmed.
**Proposed text.** None until the records are read.

## F29

**Claim.** The Google Trends passage exists, and the graph's last labelled year is 2015 with no capture date.
**Book passage.** creative/epilogue.md line 17: "'Overlapping circle grid' topic ... is getting increased attention since 2009." The graph is creative/media/trends.png at line 19.
**Source checked.** I viewed trends.png. The curve is low and flat from 2004 to 2008, rises from about 2009 and has its last x-axis label at 2015. The live Google Trends page (https://trends.google.com/trends/explore?q=%2Fm%2F06f1ff) is script driven and was not opened, so no current graph was compared.
**Verdict.** HOLDS for the passage and the graph, and UNVERIFIED for any current values.
**Class.** REFINEMENT.
**Proposed text.** The Google Trends graph in the epilogue shows what the topic looked like when the book was written, with a last labelled year of 2015. A search interest index measures attention in searches and does not show worldwide recognition or historical significance.

## F30-a

**Claim.** The Louvre sill is from Nineveh and not from Khorsabad, which fits the book.
**Book passage.** artifacts/2000-0bc.md line 122: "from the palace of King Ashurbanipal. Visible in the Museum of Louvre." artifacts/earlytraces.md line 18: "existed in the King Ashurbanipal temple in Nineveh, 645 BC."
**Source checked.** https://collections.louvre.fr/ark:/53355/cl010144627 says "AO 19915", "Seuil de porte", "Kouyoundjik = Ninive", "Palais nord, salle I, entrée". It gives no king and no date.
**Verdict.** HOLDS for Nineveh and the North Palace. The book's word "temple" in earlytraces.md line 18 is a slip against the book's own "palace" and against the Louvre. The king Ashurbanipal and the year 645 BC rest on the British Museum records, which I could not open (see F28-d).
**Class.** ERROR for "temple" (minor wording), and REFINEMENT for the inventory number.
**Proposed text.** The sill in the Louvre is inventory AO 19915 and comes from the North Palace at Nineveh. In the chapter on early traces the word temple should read palace.
