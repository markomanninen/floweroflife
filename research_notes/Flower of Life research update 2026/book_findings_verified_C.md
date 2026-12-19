# Book findings 17 to 23, second verification (share C)

All book paths are under `books/`. Sources were opened on 19 December 2026 with WebFetch, WebSearch and curl using a generic client name. Findings 21 and most of 19 and 22 concern only the report and the notes, and they are listed at the end.

## F17-a

**Claim.** The books already contain Herodium, Masada, Ephesus and Caminreal, so the museum follow-up note is wrong to call them missing.

**Book passage.**
- `artifacts/2000-0bc.md` line 151, "Opus signinum ... of the Roman period house in the “city of charity”, Caminreal. Spain, 200 - 100 BC."
- `artifacts/2000-0bc.md` line 160, "Floor mosaic on the house 1a on the Curetes Street ... Ephesus, Turkey, 100 BC."
- `artifacts/2000-0bc.md` line 178, "Floor mosaic in the bathhouse at Lower Herodium ... Israel, 20 BC."
- `artifacts/0-2000ad.md` line 16, "Broken floor mosaic of pomegranates ... Masada, Israel, 30 BC – 70 AD."
- `creative/appendix2.md` lines 27, 28, 30 and 38 list the same four objects.

**Source checked.** The book files themselves. No external source is needed for a claim about what the book contains.

**Verdict.** HOLDS.

**Class.** No errata and no update entry. The book already contains the point, so only the research notes need correcting.

**Proposed text.** None for the book.

## F17-b

**Claim.** The Pompeii floor is called "Undated" in one place and "100 BC - 200 AD" in two others, and an upper limit of 200 AD is impossible for a pavement in a town destroyed in 79 AD.

**Book passage.**
- `artifacts/0-2000ad.md` line 7, "House of Tragic Poet as House of Glaucus. Italy, Pompeii. Undated."
- `artifacts/listofflowers.md` line 42, "|Mosaic floor|Pompeii, Italy|100 BC - 200 AD|"
- `creative/appendix2.md` line 37, "...|class 2|Pompeii, Italy|100 BC - 200 AD|".

**Source checked.** Pompeii Archaeological Park, https://pompeiisites.org/en/pompeii-and-beyond-en/bound-for-disaster-pompeii-and-herculaneum-2/ says "In AD 79 the volcano Vesuvius erupted". A search result pointed to a 2nd century BC build date for the house, but I did not open a primary record for the house or its floors.

**Verdict.** HOLDS for the internal inconsistency and for the impossible upper limit. The correct date of this particular floor is UNVERIFIED, because no excavation record of the House of the Tragic Poet (VI 8, 5) was opened. A search result placed the house in the 2nd century BC and a refurbishment after the earthquake of 62 AD. The Wikipedia page https://en.wikipedia.org/wiki/House_of_the_Tragic_Poet is only a pointer.

**Class.** ERROR.

**Proposed text.** The Pompeii floor is listed as undated in the picture caption and as 100 BC to 200 AD in the two lists. Pompeii was destroyed in 79 AD, so the upper limit of 200 AD cannot be right for a floor that remained in the buried house, and the floor should be listed as pre-79 AD with a date to be checked against the excavation record.

## F17-c

**Claim.** The Ephesus floor is dated 100 BC in the book, but Turkish comparisons give the first century CE, so the date needs an object-specific check.

**Book passage.** `artifacts/2000-0bc.md` line 160, "Floor mosaic on the house 1a on the Curetes Street, near the Library of Celsus ... Turkey, 100 BC."

**Source checked.** The Austrian Academy of Sciences page https://www.oeaw.ac.at/oeai/forschung/altertumswissenschaften/projekte-in-publikationsvorbereitung/ephesos-die-hanghaeuser/hanghaus-2 returned 403 to WebFetch and a Cloudflare bot challenge to curl. I did not bypass it. Search results gave Terrace House 2 as built in the Augustan to Tiberian period, which would make 100 BC too early, but these came from secondary pages and not from the publication.

**Verdict.** UNVERIFIED. Someone should open the oeaw page above in a browser, and also the Forschungen in Ephesos volumes on Hanghaus 1 and 2. The book's "house 1a" is also unclear, since the Terrace Houses are numbered 1 and 2.

**Class.** Not decided.

**Proposed text.** None until the date is checked.

## F17-d

**Claim.** Arifi's 2025 study of the Négrine mosaics describes an orthogonal composition of intersecting circles that makes four leaves and concave squares (Décor 237a), a North African comparison for the Cownose chapter.

**Book passage.** None. The books do not mention Négrine. This is a new record and not a statement of the book.

**Source checked.** Lyés Arifi, La revue d'études archéologiques 23(1), 2025, pp. 716-729, https://asjp.cerist.dz/en/downArticle/210/23/1/285623. Page 720 reads "composition orthogonale de cercles sécants, faisant apparaitre des quatre feuilles" for carpet 1 of room A, SL1116, "(Décor 237, a)". The pavement belongs to a bath building, and I did not find its dating phase.

**Verdict.** HOLDS as a published description. Its date was not checked.

**Class.** REFINEMENT.

**Proposed text.** A 2025 excavation report from Négrine in Algeria describes a pavement of orthogonally arranged intersecting circles that form four-leaf units and concave squares, which is a close comparison for the Cownose pattern. The date of that pavement has not been established here.

## F18-a

**Claim.** The book treats "S. Limani" as the author of a publication on lead net sinkers, but Serçe Limanı is the shipwreck site and the book's title, and the chapter is by Venetia Piercy and George Bass.

**Book passage.** `artifacts/1500ad.md` line 9, "S. Limani in his *An Eleventh Century Shipwreck Vol. 1* book<!-- cite author="S. Limani" ... location="page 405" ..." and line 15, "as quoted by Limani. Neither Goodenough or Limani knows hardly anything about the FOL".

**Source checked.**
- Texas A&M University Press, https://www.tamupress.com/book/9780890969472/serce-limani/ gives the title "Serçe Limani", the subtitle "An Eleventh-Century Shipwreck Vol. 1" and the authors "George F. Bass, Sheila Matthews, J. Richard Steffy, and Frederick H. Van Doorninck Jr."
- Belleten, https://belleten.gov.tr/eng/full-text-pdf/3815/eng footnote 13 cites "G. Venetia Piercy-George F. Bass, “Fishing Gear”, Serçe Limani, An Eleventh-Century Shipwreck ... Vol. 1 ... 2004, p. 400" and footnote 14 cites p. 426, so the chapter spans these pages and page 405 lies inside it.
- A Google Books full-text search for the exact phrase "most banal of all designs" with "rosette" returned the volume id E6ZJ-05aC-sC, the same id the book links to. I could not read the snippet, so the exact wording on page 405 and who quotes Goodenough there is not confirmed.

**Verdict.** HOLDS for the author error. UNVERIFIED for the exact wording of the quotation and the attribution of the Goodenough words, which needs the page itself at https://books.google.fi/books/about/Ser%C3%A7e_Limani.html?id=E6ZJ-05aC-sC.

**Class.** ERROR.

**Proposed text.** The sinker passage in the 1500 AD chapter names "S. Limani" as an author, but Serçe Limanı is the shipwreck site and part of the title of the publication. The chapter on fishing gear in volume 1 of *Serçe Limanı, An Eleventh-Century Shipwreck* (2004) was written by Venetia Piercy and George F. Bass, and the quotations should be credited to them and to Goodenough as they appear on page 405.

## F18-b

**Claim.** The Jewish material should be divided by ossuaries, synagogue decoration and pavements.

**Book passage.** Not checked as a book claim. The reviewer's recommendation concerns the internal report, which treats the Jewish material as one rosette group.

**Source checked.** None.

**Verdict.** Out of scope, since it concerns only the report.

**Class.** None.

**Proposed text.** None.

## F20-a

**Claim.** The book dates Codex Atlanticus folio 307 verso to 1500 AD, while the Ambrosiana's object card gives about 1517, and the Ambrosiana describes the sheet as stars and roses.

**Book passage.**
- `artifacts/0-2000ad.md` line 138, "folio 307 verso ... Italy, 1500 AD."
- `artifacts/listofflowers.md` line 55, "|Codex Atlanticus folio 307v|Italy|1500 AD|".
- `creative/appendix2.md` line 50, "...folio 307v|class 1, 2, 3, n, p|Italy|1500 AD|".

**Source checked.**
- Google Arts and Culture object card, https://artsandculture.google.com/asset/atlantic-codex-codex-atlanticus-f-307-verso-leonardo-da-vinci/iAGsNp1ftue3CA, "Date Created: c. 1517".
- Ambrosiana, https://www.ambrosiana.it/scopri/capolavori/codice-atlantico/, caption for f. 307 verso, "formazione del 'traforato di stelle e rose'".

**Verdict.** HOLDS. The two sources agree on the folio and the date. The card is the holding institution's own listing. I did not check scholarly catalogues such as Pedretti's, so the date is given as the institution's date.

**Class.** REFINEMENT, since 1500 AD is a round placement in the 1500 AD chapter and the institution gives a more exact date.

**Proposed text.** The Ambrosiana library dates folio 307 verso of the Codex Atlanticus to about 1517 and describes it as a pierced pattern of stars and roses. The date of 1500 AD in this book is therefore a rounded placement, and the sheet should be listed as about 1517 AD.

## F20-b

**Claim.** The citation "Studies on lunes - Codex Atlanticus, date 1637, Fol 172 v-a" gives the year of the manuscripts' donation to the Ambrosiana, not the date of Leonardo's studies, and the folio is not shown to be the illustrated sheet 307 verso.

**Book passage.** `creative/part2/previous.md` line 13, "The FOL pattern as well as the Cownose pattern<!-- cite author="Leonardo da Vinci" title="Studies on lunes - Codex Atlanticus" date="1637" location="Fol 172 v-a" type="book" href="#" --> was studied by Leonardo da Vinci".

**Source checked.** Google Arts and Culture, https://artsandculture.google.com/story/ten-key-facts-about-leonardo-da-vinci-s-codex-atlanticus/_AWx3jZHwWiyJA, "It is kept in the Biblioteca Ambrosiana, Milan, since 1637" and the donation by Marquis Galeazzo Arconati in 1637. Leonardo died in 1519, so he could not have produced a study in 1637.

**Verdict.** HOLDS that 1637 cannot be the date of Leonardo's studies and matches the donation year. UNVERIFIED that "Fol 172 v-a" is a lunes sheet or how it relates to 307 verso, since I found no catalogue record of that folio. Someone should open the Ambrosiana catalogue at https://ambrosiana.it/en/ and check the old and new foliation of f. 172 verso a.

**Class.** ERROR for the date field.

**Proposed text.** The reference to Leonardo's studies on lunes gives the year 1637, which is the year the Codex Atlanticus was donated to the Ambrosiana and not the year of the studies. Leonardo worked on lunes in the early 1500s, and the folio number in the citation should be checked against the Ambrosiana's foliation.

## F22-a

**Claim.** The creative book already says the Wikipedia article was deleted in May 2015, that the page then showed Manga content, and that part of the old content was accepted into the Overlapping circles article, so the book's account is incomplete only about later events.

**Book passage.**
- `creative/part2/previous.md` line 11, "was deleted by Wikipedia moderators on May 2015, and the site is now having a totally different content related to Manga comic."
- Same line, "Wikipedia moderators accepted to use part of the old Flower of Life Wikipedia content as a part of the Overlapping circles Wikipedia page".
- `creative/README.md` line 6 links https://en.wikipedia.org/wiki/Overlapping_circles_grid#Modern_usage.

**Source checked.** The Wikipedia deletion discussion page for the 2nd nomination, https://en.wikipedia.org/wiki/Wikipedia:Articles_for_deletion/Flower_of_Life_(2nd_nomination), carries comments timestamped 11 May 2015. This is a Wikipedia page used as the record of the discussion itself, and I did not find the closing date there. Later events (rewritten article in autumn 2015, fourth nomination closed 29 December 2015 with retain and rename) could not be confirmed. A search found no page for the 4th nomination, and my direct fetch of its URL returned no text.

**Verdict.** HOLDS for what the book already says. UNVERIFIED for the later 2015 events, which need the 3rd and 4th nomination pages and the page logs opened in a browser.

**Class.** Book text correct as written. Any update about the later history would be a REFINEMENT once the dates are confirmed.

**Proposed text.** None for the errata. For the update article after verification, the book's account of the May 2015 deletion remains accurate, and the article was later recreated and retained under a different title.

## F23-a

**Claim.** Westminster Abbey's Cosmati pavement is already in both books.

**Book passage.**
- `artifacts/0-2000ad.md` line 84, "A multicolor opaque glass _Cosmati_ pavement in the Westminster Abbey ... London, England, 1268 AD."
- `artifacts/1500ad.md` line 5, "Multicolor opaque glass pavement ... in the Westminster Abbey Gothic church incorporates the FOL symbol."
- `artifacts/listofflowers.md` line 50 and `creative/appendix2.md` line 45, "Cosmati pavement|London, England|1268 AD".

**Source checked.** The book files themselves.

**Verdict.** HOLDS.

**Class.** No errata. The research notes need correcting, and the book already contains the point.

**Proposed text.** None for the book.

## F23-b

**Claim.** `creative/appendix1.md` dates the London church pavement to 1600 AD, while the other entries and the Abbey give 1268.

**Book passage.** `creative/appendix1.md` line 129, "The church pavement from London (1600 AD) uses this formation."

**Source checked.** Westminster Abbey, https://www.westminster-abbey.org/history/explore-our-history/cosmati-pavement, whose text refers to the pavement's inscription as "the year 1268". The Abbey's history pages found by search say the pavement was laid in 1268 under Henry III. The class p entry in `creative/appendix2.md` line 45 lists the same London church pavement at 1268 AD.

**Verdict.** HOLDS.

**Class.** ERROR.

**Proposed text.** Appendix 1 gives the London church pavement the date 1600 AD, which is a mistake. The Cosmati pavement at Westminster Abbey was laid in 1268, as the picture caption and the list in Appendix 2 already say.

## Claims left out because they concern only the report or the notes

- F18-b above, F19 (Garshol, Historic England, Champion). A grep over `books/` finds no mention of Garshol, Historic England or witch marks, so the book makes no statement to check.
- F21 (citation counts, evidence levels). It concerns the report and the reception notes only.
- F22 on the report's wording "would meet" versus "face" the self-published-source rule. It concerns the research notes only.
