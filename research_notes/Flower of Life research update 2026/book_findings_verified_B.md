# Book findings 9 to 16, second verification (part B)

Scope is findings 9 to 16 of "reports/Flower of Life research update 2026 review by GPT 6.3.md" (lines 429 to 798). Only claims about the text of the two books are included. Book paths are relative to `books/`. Each claim was checked against the book file and against a source opened on 19 December 2026. Sources the museum sites blocked (British Museum returned 403, Met page returned 429) were not bypassed. Met data came from the Met's public open-access API.

Summary of the first-pass evidence limits. The British Museum object pages, the Friberg book, Robson 1999 and the Lawergren and Gurney article could not be opened by me, so claims that rest only on them are UNVERIFIED.

---

## F9-a

**Claim.** Neither `artifacts/earlytraces.md` nor `artifacts/0-2000ad.md` contains a Halaf discussion, and the only Halaf mention in the books is the Robson quotation in `artifacts/cownose.md`.

**Book passage.** A search of all book Markdown files for "halaf" gives one hit, `artifacts/cownose.md` line 17: "> ...from Halaf pottery of the sixth millennium BC to images of Neo-Assyrian textile in Syria..."

**Source checked.** Local grep of `books/` (no external fact involved).

**Verdict.** HOLDS (book side only).

**Class.** REFINEMENT (placement note for the update article, not a correction).

**Proposed text.** The books mention Halaf pottery only in a quotation from Robson about the apsamikku figure. The update article can therefore add the Halafian floral rosettes as new material and should not present them as a correction of the books.

---

## F9-b

**Claim.** The Robson quotation in `cownose.md` lines 15 to 19 concerns a different Halafian design (the apsamikku), so the new floral Halaf paper neither tests nor refutes it.

**Book passage.** `artifacts/cownose.md` line 15 to 17: "According to Robson, in *The apsamikku in Neo-Babylonian Mathematics* ... the Cownose design was known:" followed by the quotation about Halaf pottery. The book itself ties the quotation to the Cownose design.

**Source checked.** Publisher contents page https://www.eisenbrauns.org/books/titles/978-1-57506-144-3.html confirms the chapter is about the apsamikku ("The Long Career of a Favorite Figure"). I could not open the chapter text, so the Halaf sentence and the page number 214 were not seen.

**Verdict.** UNVERIFIED. The chapter text is needed. Someone can open the volume through a library, or the chapter through the publisher link above.

**Class.** Not classified.

**Proposed text.** None until the Robson chapter has been read.

---

## F10-a

**Claim.** The spelling "Apusamiikku" in the books is the author's own normalisation and is not an attested form, so the transliteration and the ending need checking against Robson 1999, Kilmer 1990 and the dictionaries. The reviewer also notes that the spelling occurs in `creative/part1/planeflower.md` line 129 and `creative/part2/pondering.md` line 3 and not in `cownose.md`.

**Book passage.** `creative/part1/planeflower.md` line 129 "Coefficient list on page 50 further shows that *a-pu-sa-mi-ik-ki sa 3* refers to the concave triangle figure. This is probably the closest we can get to the name which ancient Babylonians have used for the FOL-like pattern: **Apusamiikku**." And `creative/part2/pondering.md` line 3 "I also proposed that Akkadian term *apusamiikku* could be used as an ancient name for the Flower of Life in Mesopotamia." A search of `artifacts/cownose.md` finds no "apusam" string, so the location statement holds.

**Source checked.** Heydari and Muroi, arXiv 2212.12423, section 3.5, https://arxiv.org/pdf/2212.12423 . It transliterates the Susa lines as "a-pu-sà-am-mi-ki" and "a-pu-sà-mi-ki" and names the figure "apusamikkum". Neither source form has a long "ii". Robson 1999 page 50 could not be opened (the helsinki.fi link cited by the book returns 404).

**Verdict.** HOLDS for the point that "Apusamiikku" is not an attested form. The Robson transliteration the book quotes was not verified.

**Class.** REFINEMENT (the book presents the name as its own proposal).

**Proposed text.** The name "Apusamiikku" used in the books is the author's own normalisation. The Susa tablet SMT 3 is transliterated "a-pu-sà-mi-ki" and the 2022 study by Heydari and Muroi writes the figure as "apusamikkum".

---

## F10-b

**Claim.** The books already contain the lyre or harp sound-hole point, and the 2022 paper gives a published Sumerian lyre-hole derivation that needs philological verification.

**Book passage.** `artifacts/cownose.md` line 23 "In *Sound Holes And Geometrical Figures* ... by Lawergren & Gurney, the sound hole of a lyre or a harp is called the Apsamikku." Line 25 "It could rather be that the Apsamikku generally refers to a hole, a window or a frame in the figure" (the word "window" is present in the book).

**Source checked.** Heydari and Muroi, https://arxiv.org/pdf/2212.12423 section 3.5 "An apusamikkum: a hole of lyre". Quote "derived from the Sumerian word áb-zà-mí" and "the hole of a lyre" with a citation to Muroi. The Lawergren and Gurney article could not be opened (the hosted PDF link in the book now returns 404). A search snippet confirms its title and Iraq 49 (1987) pages 37 to 52.

**Verdict.** HOLDS (book passage and 2022 paper both seen). The Sumerian derivation itself is a published proposal and is not verified by me.

**Class.** REFINEMENT.

**Proposed text.** The books note that Lawergren and Gurney call a lyre or harp sound hole an apsamikku. Heydari and Muroi (2022) add that the Akkadian word may derive from a Sumerian expression meaning "the hole of a lyre", which is a proposal that still needs philological confirmation.

---

## F11-a

**Claim.** `artifacts/floweroflife.md` line 3 states that all the listed geometrical properties were known to the Old Babylonians, but its three citations do not establish all of them.

**Book passage.** `artifacts/floweroflife.md` line 3 "All these properties were known by Old Babylonians as it is shown in the book *A Remarkable Collection of Babylonian Mathematical Texts* ... by Joran Friberg. See also clay tablets: IM 52916 ... and Susu". The preceding sentence lists the square, the square root of 2, the equilateral triangle, the hexagon and the square root of 3.

**Source checked.** Springer record for Friberg, https://link.springer.com/10.1007/978-0-387-48977-3 appears in search results but I could not read the text on MS 3051. A search for IM 52916 returned only YBC 7289 material, so I could not confirm what IM 52916 shows. Fowler and Robson 1998 is the standard study of the square root of 2 approximations (cited via https://cdli.ox.ac.uk/wiki/80._square_root_of_two ).

**Verdict.** UNVERIFIED. Open https://link.springer.com/10.1007/978-0-387-48977-3 (MS 3051, page 207) and the tablet IM 52916 in CDLI.

**Class.** Not classified.

**Proposed text.** None until the tablets have been read.

---

## F11-b

**Claim.** The conjecture that the prerequisites of the pattern were fulfilled in the third millennium BC cannot rest on Old Babylonian exercises.

**Book passage.** `artifacts/floweroflife.md` line 40 "Prerequisite for the generation of the FOL was fulfilled in the ancient Mesopotamia already in the 3rd millennium BC. In the beginning of the 2nd millennium BC, people were playing with construction elements". The book also gives separate third-millennium material at line 9 (sexagesimal system) and line 27 (a 3000 BC seal).

**Source checked.** None needed for logic. The Old Babylonian tablets cited at line 3 are dated to the early second millennium by their name, so they cannot alone support the third-millennium part.

**Verdict.** UNVERIFIED as a fact claim. It is an argument assessment and the book already offers third-millennium evidence at lines 9, 19 and 27 that I did not evaluate.

**Class.** Not classified.

**Proposed text.** None.

---

## F12-a

**Claim.** The Robson citation has the wrong year (2007 instead of 2008) and a shortened title in both book files.

**Book passage.** `artifacts/references.md` line 7 "* Eleanor Robson: The apsamikku in Neo-Babylonian Mathematics (2007)". `artifacts/cownose.md` line 15 cite metadata title "The apsamikku in Neo-Babylonian Mathematics" date="2007" location="page 214" type="book". The `creative` book does not cite this work.

**Source checked.** Eisenbrauns contents page https://www.eisenbrauns.org/books/titles/978-1-57506-144-3.html lists "From the Banks of the Euphrates: Studies in Honor of Alice Louise Slotsky", editor Micah Ross, year 2008, chapter "14. Eleanor Robson, 'The Long Career of a Favorite Figure: The *apsamikku* in Neo-Babylonian Mathematics'". The page gives no pagination, so pages 211 to 226 and the quotation on page 214 are unverified.

**Verdict.** HOLDS (year 2008, full title, editor, chapter, and the book wrongly describes the chapter as a book).

**Class.** ERROR.

**Proposed text.** The Robson reference should read Eleanor Robson, "The Long Career of a Favorite Figure: The apsamikku in Neo-Babylonian Mathematics", in M. Ross (ed.), From the Banks of the Euphrates, Eisenbrauns, 2008. The books give the year as 2007, which some bibliographies also do, but the publisher's volume is dated 2008.

---

## F13-a

**Claim.** The stone sill in the Louvre comes from Nineveh, North Palace, room I, and the Louvre record gives no ancient date and no king, so the caption's 645 BC cannot be taken from the Louvre. The caption should add the accession number and exact location.

**Book passage.** `artifacts/2000-0bc.md` line 122 "A stone floor sill with a field of interlocking circles decoration from the palace of King Ashurbanipal. Visible in the Museum of Louvre. Related objects are also visible in the British Museum (BM 118910, BM 118913). The Northern Iraq, 645 BC."

**Source checked.** Louvre AO 19915, https://collections.louvre.fr/ark%3A/53355/cl010144627 . Find spot "Kouyoundjik = Ninive (Palais nord, salle I, entrée)", dimensions "Hauteur : 207 cm ; Longueur : 126 cm ; Epaisseur : 6 cm", only date field is acquisition "1856" by Victor Place. I also saw that an archived 2015 Wikipedia page (pointer only) says the same 2.07 x 1.26 m sill was "dated to c. 645 BC" and places it at Dur-Sharrukin, which probably is the origin of the book's 645 BC. The British Museum records for BM 118910 and 118913 were blocked, so their dates are UNVERIFIED (the books do not state them).

**Verdict.** HOLDS (Louvre record does not give a date or king and gives Nineveh North Palace).

**Class.** REFINEMENT.

**Proposed text.** The Louvre sill is accession AO 19915 and it was found at Nineveh in the entrance of room I of the North Palace. The Louvre record gives no ancient date, so the date of 645 BC is a comparative dating taken from related sills and from secondary literature.

---

## F13-b

**Claim.** `artifacts/earlytraces.md` line 18 calls the building a temple in Nineveh, which is wrong because the sill comes from the North Palace.

**Book passage.** `artifacts/earlytraces.md` line 18 "Stone door sills ... having the FOL decoration existed in the King Ashurbanipal temple in Nineveh, 645 BC."

**Source checked.** Louvre AO 19915, https://collections.louvre.fr/ark%3A/53355/cl010144627 "Kouyoundjik = Ninive (Palais nord, salle I, entrée)".

**Verdict.** HOLDS.

**Class.** ERROR.

**Proposed text.** The stone door sills with the interlocking circle pattern come from the North Palace of Ashurbanipal at Nineveh and not from a temple. The sentence in the chapter on early traces should say palace in place of temple.

---

## F13-c

**Claim.** `artifacts/reflections.md` line 21 reports the 650 BC date of the Assyrian stone carpet as an account of the August 2014 Wikipedia text, and it should be preserved with an update.

**Book passage.** `artifacts/reflections.md` line 21 "Flower of Life wiki page (in August 2014) states that one of the earliest occurrences of the FOL is in the Assyrian stone carpet (650 BC)."

**Source checked.** I opened the archived April 2015 version, https://web.archive.org/web/20150413033856/http://en.wikipedia.org/wiki/Flower_of_Life . It says "dated to c. 645 BC" and "Dur-Sharrukin", not 650 BC. The August 2014 version was not opened and Wikipedia is only a pointer in any case.

**Verdict.** UNVERIFIED. The August 2014 text needs a Wayback snapshot of that month, https://web.archive.org/web/2014*/en.wikipedia.org/wiki/Flower_of_Life .

**Class.** Not classified.

**Proposed text.** None until the 2014 snapshot is seen.

---

## F13-d

**Claim.** The tables in `artifacts/listofflowers.md` line 27 and `creative/appendix2.md` line 24 give only "Northern Iraq, 645 BC" and need a precise location and a qualified date. (Appendix 2 assigns class p.)

**Book passage.** `artifacts/listofflowers.md` line 27 "|Stone floor sills|Northern Iraq|645 BC|". `creative/appendix2.md` line 24 "|[Stone floor sills](...)|class p|Northern Iraq|645 BC|".

**Source checked.** Louvre AO 19915 as in F13-a.

**Verdict.** HOLDS (the rows say only Northern Iraq and a date that the Louvre record does not give).

**Class.** REFINEMENT.

**Proposed text.** The row for the stone floor sills can name Nineveh as the place instead of Northern Iraq. The date of 645 BC should be marked as approximate because the Louvre record gives none.

---

## F14-a

**Claim.** Met 36.3.11 is dated about 1491 to 1473 BCE and the books give 1492 to 1473 BC in `artifacts/2000-0bc.md` line 18, `artifacts/listofflowers.md` line 16 and `creative/appendix2.md` line 12.

**Book passage.** `artifacts/2000-0bc.md` line 18 "Thebes, Egypt, 1492 - 1473 BC." `artifacts/listofflowers.md` line 16 "|Wooden cosmetic boxes|Thebes, Egypt|1492 - 1473 BC|". `creative/appendix2.md` line 12 carries the same row.

**Source checked.** Met open-access API, https://collectionapi.metmuseum.org/public/collection/v1/objects/548960 , field objectDate "ca. 1491–1473 BCE" (the numeric field objectBeginDate is -1492). A search snippet of the museum web page still showed 1492.

**Verdict.** HOLDS, but the difference is one year and the Met's own fields disagree.

**Class.** REFINEMENT (minor, low priority).

**Proposed text.** The Met now gives the wooden cosmetic box a date of about 1491 to 1473 BCE, a year later at the start than the books. The change does not affect any conclusion.

---

## F14-b

**Claim.** The ivory box Met 16.10.425 is dated 1550 to 1458 BCE and the book's "1550 BC" in `artifacts/2000-0bc.md` line 22 is only the start of that range.

**Book passage.** `artifacts/2000-0bc.md` line 22 "Resembling 12 petal rosette in the ivory box ... 1550 BC and 32 rays straight line star can be found from the same period."

**Source checked.** Met open-access API, https://collectionapi.metmuseum.org/public/collection/v1/objects/547031 , objectDate "ca. 1550–1458 BCE", accession 16.10.425, Ivory, Egyptian Blue.

**Verdict.** HOLDS.

**Class.** REFINEMENT.

**Proposed text.** The ivory cosmetic box in the Met is dated to about 1550 to 1458 BCE, so the books' single date of 1550 BC marks the earliest end of the range.

---

## F14-c

**Claim.** The LACMA bowl M.76.97.385 is dated 850 BC in three places but the museum dates it differently.

**Book passage.** `artifacts/2000-0bc.md` line 65 "A Phoenician bronze bowl ... in the Los Angeles County Museum of Art. 850 BC." `artifacts/listofflowers.md` line 20 "|Phoenician bowl|Levant|850 BC|". `creative/appendix2.md` line 17 carries the same row.

**Source checked.** LACMA, https://collections.lacma.org/object/4964 , accession "M.76.97.385", date "circa 8th century BCE", and the notes "Dated to the eighth and seventh centuries BCE" and "intricate geometric designs". The reviewer's narrower "second half of the eighth century" is not what I found. I saw "circa 8th century BCE" only. The phrase "intricate geometric designs" is confirmed.

**Verdict.** HOLDS for the date correction (850 BC lies in the ninth century and the record says eighth).

**Class.** ERROR against the current record (an older catalogue entry may have differed).

**Proposed text.** The LACMA record for the Phoenician bronze bowl now gives circa the eighth century BCE and not 850 BC. The three entries in the books should be changed to the eighth century BCE.

---

## F14-d

**Claim.** `creative/appendix1.md` line 59 gives about 800 BC for the Levantine bowl and the other entries give 850 BC.

**Book passage.** `creative/appendix1.md` line 59 "...and so has the bowl from Levant, 800 BC." Compare `artifacts/2000-0bc.md` line 65 "850 BC".

**Source checked.** The two book passages (internal inconsistency) and LACMA as in F14-c.

**Verdict.** HOLDS (the two books give different dates for the same bowl, and LACMA gives the eighth century).

**Class.** ERROR.

**Proposed text.** The text of the second book gives 800 BC for the Levantine bowl where the first book gives 850 BC. Both should be replaced with the museum's date of circa the eighth century BCE.

---

## F14-e

**Claim.** The date ranges for the Palaipafos ivory whorl (1600 to 1100 BC, line 56) and the British Museum ivory whorls (1340 to 1050 BC, line 58) are kept separate, and the Palaipafos source should be identified.

**Book passage.** `artifacts/2000-0bc.md` line 56 "Dating is mentioned between 1600 - 1100 BC". Line 58 "They are also from Cyprus, 1340 - 1050 BC."

**Source checked.** I could not open the British Museum object page the book links (objectId 452251), http://www.britishmuseum.org/research/collection_online/collection_object_details.aspx?assetId=94799001&objectId=452251&partId=1 , and no source for the Palaipafos date was found. A search snippet showed 1340 to 1050 BC for a different museum item, an Enkomi ivory spindle (BM 1897,0401.885), so the range exists in the BM but not necessarily for the whorl.

**Verdict.** UNVERIFIED.

**Class.** Not classified.

**Proposed text.** None until the British Museum record for the whorl can be opened in a browser.

---

## F14-f

**Claim.** The whole sentence about the early drawing compass on the Met wooden box is already quoted in `artifacts/2000-0bc.md` line 20, so the update need not add it.

**Book passage.** `artifacts/2000-0bc.md` line 20 "> This box has a swivel top incised with a decorative pattern of concentric and overlapping circles that must have been made with an early version of a drawing compass."

**Source checked.** The Met page https://www.metmuseum.org/art/collection/search/548960 returned 429 when I opened it. A web search for the sentence returned the Met page and a summary that repeats it, but I did not read the page text myself.

**Verdict.** UNVERIFIED (book side confirmed, Met wording not read directly).

**Class.** Not classified.

**Proposed text.** None.

---

## F15-a

**Claim.** The caption date 800 to 700 BC for the Idalion cup (`artifacts/2000-0bc.md` line 74, `artifacts/listofflowers.md` line 21, `creative/appendix2.md` line 18) differs from the Louvre's range of 750 to 600 BCE.

**Book passage.** `artifacts/2000-0bc.md` line 74 "...Idalion, Cyprus, 800 – 700 BC." `artifacts/listofflowers.md` line 21 "|Idalion cup|Cyprus|800 – 700 BC|".

**Source checked.** Louvre AO 20135, https://collections.louvre.fr/ark%3A/53355/cl010171082 "Chypro-archaïque I, VIIIe s. (fin) et VIIe s. (-750 à -600)". Louvre AO 20134 gives the same range, https://collections.louvre.fr/ark%3A/53355/cl010144849 .

**Verdict.** HOLDS.

**Class.** REFINEMENT.

**Proposed text.** The Louvre dates both Idalion silver bowls to the late eighth and the seventh century BCE, or about 750 to 600 BCE. The books give 800 to 700 BC.

---

## F15-b

**Claim.** The two inventory numbers belong to different cups, and the book's linked Commons file mixes them up. The cup in the book is probably AO 20135 (N III 3454).

**Book passage.** `artifacts/2000-0bc.md` line 74 "A cup with mythological scenes ... and the Flower of Life pattern in its center visible in the Louvre museum." The link is https://commons.wikimedia.org/wiki/File:Cup_Idalion_Louvre_N3454.jpg .

**Source checked.** Louvre AO 20135, https://collections.louvre.fr/ark%3A/53355/cl010171082 , inventory "N III 3454", "A l'intérieur, médaillon central à décor étoilé". Louvre AO 20134, https://collections.louvre.fr/ark%3A/53355/cl010144849 , inventory "N III 3455", "Dans le médaillon central, un guerrier en costume égyptisant". The Commons page, https://commons.wikimedia.org/wiki/File:Cup_Idalion_Louvre_N3454.jpg (a pointer only), names the file N3454 but states accession "AO 20134". The book image `artifacts/media/idalion-cup.png` shows the centre filled with a lattice of overlapping circles and no warrior, so it fits AO 20135. The Louvre does not itself call the pattern a Flower of Life, so this match is my inference from the photograph.

**Verdict.** HOLDS.

**Class.** REFINEMENT.

**Proposed text.** The Idalion cup photographed in the first book is most likely the Louvre silver bowl AO 20135, also numbered N III 3454, whose central medallion has a star-like pattern. The neighbouring bowl AO 20134 has a warrior in the centre, and the Commons file confuses the two numbers. Robert Merrillees (2016, pages 371 to 377) studies both bowls.

---

## F16-a

**Claim.** The lion sphere in `artifacts/undated.md` lines 36 to 40 belongs to Jing'An Temple in Shanghai, and the giant urn at lines 45 to 47 is a different object from the Forbidden City. Therefore the books do not link the lion to a Tang or Beijing object.

**Book passage.** `artifacts/undated.md` line 40 "The picture is of one of the stone lions guarding the Jing'An Temple in Shanghai, China. Undated." Line 47 "A giant urn ... in the royal gardens of the Forbidden City in Beijing, China."

**Source checked.** The book text confirms the reviewer's reading. The reviewer's heading says the lion is "associated with the wrong location", but the evidence lists no error in the book, only a possible error in the report. The photographer's page that the book cites, http://www.travelpod.com/travel-blog/nonlinear/3/tpod.html , was not opened by me.

**Verdict.** DOES NOT HOLD as a book error. UNVERIFIED for the lion's true location (open the travelpod link above).

**Class.** Not classified.

**Proposed text.** None.

---

## F16-b

**Claim.** The books contain no passage on the Shōsōin in 756, so an earlier note's reference to such a book claim is erroneous.

**Book passage.** A search of all book Markdown files for "shosoin", "shōsōin", "756", "belitung", "826", "changsha", "yingzao", "dunhuang", "goryeo" and "celadon" finds nothing about these topics (the only "756" or "826" hits are inside unrelated links or years).

**Source checked.** Local grep of `books/`.

**Verdict.** HOLDS (book side only).

**Class.** Not an error or refinement. It only confirms that no errata entry is needed.

**Proposed text.** None.
