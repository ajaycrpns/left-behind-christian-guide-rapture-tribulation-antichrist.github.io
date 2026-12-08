
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 8: Matthew through John
   *
   * Requires:
   *   Base Genesis file
   *   Data Packs 2–7
   *
   * Closely related sayings are grouped into prophetic units.
   * This pack includes:
   *   - New Testament fulfillment of Old Testament prophecy
   *   - Angelic predictions
   *   - Christ's predictions
   *   - Conditional promises and warnings
   *   - Future resurrection, return and judgment prophecies
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 8 requires the Genesis–Malachi tracker " +
      "with Packs 2–7 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack8Loaded === "true") {
    console.warn("Prophecy Data Pack 8 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack8Loaded = "true";
  const pack8Rows = [
    [
      "Matthew", 1, "1:20–21",
      "Mary will bear a son conceived by the Holy Ghost; he will be named Jesus and will save his people from their sins.",
      "Fulfilled",
      "Birth fulfilled; saving work accomplished and ongoing",
      "Jesus was born to Mary in Matthew 1:25. His death and resurrection accomplished redemption, and the gospel continues to bring people into that salvation. Cross-references: 1:20 → Genesis 46:3, Luke 1:19; 1:21 → Genesis 17:19, Luke 1:13. Concordances: 1:20 → conceived, mary, dream; 1:21 → sins, call, save."
    ],
    [
      "Matthew", 1, "1:22–23",
      "Isaiah's prophecy that a virgin will conceive and bear Immanuel is fulfilled in Jesus.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "Matthew applies Isaiah 7:14 to Mary's virginal conception and the birth of Jesus. Cross-references: 1:22 → 1 Kings 8:15, Luke 21:22; 1:23 → Isaiah 7:14, Luke 20:44. Concordances: 1:22 → fulfilled, prophet, spoken; 1:23 → emmanuel, interpreted, virgin."
    ],
    [
      "Matthew", 2, "2:4–6",
      "Micah's prophecy identifies Bethlehem as the birthplace of Israel's ruler.",
      "Fulfilled",
      "Fulfilled in Jesus' birth",
      "Jesus was born in Bethlehem. Matthew cites Micah 5:2. Cross-references: 2:4 → Psalms 2:2, Mark 8:31; 2:5 → 1 Samuel 16:1, John 7:42; 2:6 → Genesis 49:10, Ephesians 1:22. Concordances: 2:4 → demanded, scribes, born; 2:5 → bethlehem, judaea, prophet; 2:6 → juda, least, bethlehem."
    ],
    [
      "Matthew", 2, "2:13–15",
      "Joseph is warned that Herod will seek the child's life and is told to take Jesus to Egypt; Hosea's words about God's Son coming from Egypt are then fulfilled.",
      "Fulfilled",
      "Warning and typological fulfillment completed",
      "Joseph fled to Egypt before Herod's attack and returned after Herod's death. Matthew applies Hosea 11:1 to Jesus as the representative Son. Cross-references: 2:13 → Joshua 3:13, Hebrews 1:13; 2:14 → Acts 26:21, Matthew 2:20; 2:15 → Exodus 4:22, Luke 24:44. Concordances: 2:13 → appeareth, herod, dream; 2:14 → arose, child, departed; 2:15 → herod, fulfilled, prophet."
    ],
    [
      "Matthew", 2, "2:16–18",
      "Jeremiah's picture of Rachel weeping for her children is applied to Herod's killing of Bethlehem's children.",
      "Fulfilled",
      "New Testament application fulfilled",
      "Matthew identifies the mourning produced by Herod's massacre with Jeremiah 31:15. Cross-references: 2:16 → Genesis 49:7, Revelation 17:6; 2:17 → Matthew 2:15, Matthew 27:9; 2:18 → Jeremiah 31:15, Revelation 8:13. Concordances: 2:16 → mocked, enquired, diligently; 2:17 → jeremy, fulfilled, prophet; 2:18 → rama, lamentation, comforted."
    ],
    [
      "Matthew", 2, "2:19–21",
      "Joseph is told that those seeking Jesus' life are dead and that he may return to Israel.",
      "Fulfilled",
      "Fulfilled",
      "Joseph returned with Mary and Jesus after Herod's death. Cross-references: 2:19 → Jeremiah 30:10, Ezekiel 11:16; 2:20 → Exodus 4:19, 1 Kings 11:21; 2:21 → Genesis 6:22, Hebrews 11:8. Concordances: 2:19 → appeareth, herod, dream; 2:20 → sought, arise, child; 2:21 → arose, child, young."
    ],
    [
      "Matthew", 2, "2:22",
      "Joseph is warned in a dream not to settle under Archelaus in Judaea.",
      "Fulfilled",
      "Warning obeyed",
      "Joseph withdrew to Galilee and lived at Nazareth. Cross-references: 2:22 → Genesis 19:17, Luke 2:39. Concordances: 2:22 → archelaus, warned, room."
    ],
    [
      "Matthew", 2, "2:23",
      "Jesus' residence in Nazareth is said to fulfill the prophetic statement that he would be called a Nazarene.",
      "Disputed",
      "Matthew declares fulfillment; exact Old Testament source disputed",
      "No surviving Old Testament verse contains the exact sentence. Proposed explanations include a wordplay on Isaiah's Branch, the Messiah's despised status or a summary of several prophetic themes. Cross-references: 2:23 → Judges 13:5, Mark 1:24. Concordances: 2:23 → nazarene, nazareth, fulfilled."
    ],
    [
      "Matthew", 3, "3:1–3",
      "John the Baptist fulfills Isaiah's prophecy of a wilderness voice preparing the LORD's way.",
      "Fulfilled",
      "Fulfilled",
      "Matthew explicitly applies Isaiah 40:3 to John's preaching ministry. Cross-references: 3:1 → Joshua 14:10, Mark 1:3; 3:2 → Ezekiel 18:30, Mark 1:15; 3:3 → Isaiah 40:3, Mark 1:3. Concordances: 3:1 → baptist, preaching, judaea; 3:2 → repent, kingdom, heaven; 3:3 → esaias, straight, crying."
    ],
    [
      "Matthew", 3, "3:7–12",
      "The coming one will baptize with the Holy Ghost and fire, gather his wheat and burn the chaff with unquenchable fire.",
      "Partial / ongoing",
      "Spirit baptism fulfilled; final judgment future",
      "The Holy Ghost was poured out at Pentecost. Interpretations of baptism with fire differ, but the separation of wheat and chaff points to final judgment. Cross-references: 3:7 → Genesis 3:15, Luke 3:7; 3:8 → Isaiah 1:16, Luke 3:8; 3:9 → Ezekiel 33:24, Luke 3:8; 3:10 → 2 Samuel 23:7, Luke 3:9; 3:11 → Isaiah 4:4, Mark 1:7; 3:12 → Psalms 1:4, Mark 9:43–44. Concordances: 3:7 → vipers, warned, sadducees; 3:8 → repentance, fruits, meet; 3:9 → raise, think, able; 3:10 → axe, hewn, root; 3:11 → baptize, mightier, shoes; 3:12 → garner, unquenchable, fan."
    ],
    [
      "Matthew", 4, "4:12–16",
      "Isaiah's prophecy that Galilee would see a great light is fulfilled in Jesus' Galilean ministry.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "Matthew applies Isaiah 9:1–2 to Jesus teaching and healing in Galilee. Cross-references: 4:12 → Mark 1:14, Luke 3:20; 4:13 → Joshua 19:10, Luke 4:23; 4:14 → Isaiah 9:1, Luke 22:37; 4:15 → Joshua 20:7, Isaiah 9:1; 4:16 → Isaiah 9:2, Luke 1:78. Concordances: 4:12 → galilee, prison, john; 4:13 → zabulon, nephthalim, leaving; 4:14 → esaias, fulfilled, prophet; 4:15 → zabulon, nephthalim, beyond; 4:16 → sprung, region, shadow."
    ],
    [
      "Matthew", 4, "4:17",
      "The kingdom of heaven is announced as being at hand.",
      "Partial / ongoing",
      "Kingdom inaugurated; final manifestation future",
      "God's kingdom arrived in the person and ministry of Jesus, but its complete visible rule awaits Christ's return. Cross-references: 4:17 → Mark 1:14, Luke 10:11. Concordances: 4:17 → repent, preach, began."
    ],
    [
      "Matthew", 4, "4:18–20",
      "Jesus promises to make Simon Peter and Andrew fishers of men.",
      "Fulfilled",
      "Fulfilled through their apostolic ministry",
      "Peter, Andrew and the other apostles became witnesses who brought people into Christ's kingdom. Cross-references: 4:18 → Exodus 3:10, Mark 1:16; 4:19 → Ezekiel 47:9, Mark 1:17; 4:20 → 1 Kings 19:21, Mark 10:28. Concordances: 4:18 → fishers, andrew, casting; 4:19 → fishers, follow, make; 4:20 → nets, straightway, followed."
    ],
    [
      "Matthew", 5, "5:3–12",
      "The poor in spirit, mourners, meek, merciful, pure, peacemakers and persecuted are promised comfort, mercy, inheritance, the kingdom and heavenly reward.",
      "Partial / ongoing",
      "Spiritual fulfillment present; complete reward future",
      "Believers presently receive kingdom life, mercy and fellowship with God. The full inheritance and heavenly reward await resurrection and final restoration. Cross-references: 5:3 → Leviticus 26:41, Luke 4:18; 5:4 → Isaiah 12:1, Luke 6:21; 5:5 → Psalms 37:9, Romans 4:13; 5:6 → Isaiah 25:6, Luke 1:53; 5:7 → Isaiah 58:6, Luke 6:35; 5:8 → Job 19:26, 1 Corinthians 13:12; 5:9 → 1 Chronicles 12:17, Luke 6:35; 5:10 → Psalms 37:12, Mark 10:30; 5:11 → Isaiah 66:5, Mark 8:35; 5:12 → Isaiah 3:10, Luke 6:23. Concordances: 5:3 → theirs, poor, blessed; 5:4 → comforted, mourn, blessed; 5:5 → meek, inherit, blessed; 5:6 → hunger, thirst, filled; 5:7 → obtain, merciful, mercy; 5:8 → pure, blessed, see; 5:9 → peacemakers, blessed, called; 5:10 → theirs, persecuted, sake; 5:11 → revile, falsely, persecute; 5:12 → persecuted, exceeding, reward."
    ],
    [
      "Matthew", 5, "5:17",
      "Jesus declares that he came not to destroy the law and prophets but to fulfill them.",
      "Fulfilled",
      "Fulfilled through Christ's life, teaching, death and resurrection",
      "Jesus obeyed the law perfectly and brought its sacrificial, covenantal and Messianic purposes to fulfillment. Cross-references: 5:17 → Psalms 40:6, Galatians 4:4. Concordances: 5:17 → fulfil, think, prophets."
    ],
    [
      "Matthew", 5, "5:18",
      "Not one jot or tittle will pass from the law until all is fulfilled.",
      "Ongoing",
      "Fulfillment through Christ; complete scope interpreted differently",
      "Christ fulfilled the law's central redemptive purposes. Christian traditions differ concerning the continuing application of particular Mosaic commands. Cross-references: 5:18 → Isaiah 51:6, Mark 3:28. Concordances: 5:18 → jot, tittle, fulfilled."
    ],
    [
      "Matthew", 6, "6:4, 6, 18",
      "The Father will reward sincere giving, prayer and fasting performed for him rather than for public praise.",
      "Conditional",
      "Ongoing promise with final reward",
      "The promise applies to sincere discipleship. Its complete reward is associated with God's final judgment and kingdom. Cross-references: 6:4 → 1 Samuel 2:30, Luke 8:17; 6:6 → Isaiah 26:20, John 20:17; 6:18 → Romans 2:6, 2 Corinthians 5:9. Concordances: 6:4 → alms, openly, seeth; 6:6 → prayest, closet, openly; 6:18 → openly, appear, seeth."
    ],
    [
      "Matthew", 6, "6:14–15",
      "Those who forgive others are promised the Father's forgiveness, while the unforgiving are warned that they will not be forgiven.",
      "Conditional",
      "Ongoing covenant warning",
      "Jesus presents a forgiving spirit as evidence and requirement of life under God's mercy. Cross-references: 6:14 → Joshua 22:15, James 2:13; 6:15 → Matthew 18:35, James 2:13. Concordances: 6:14 → trespasses, heavenly, forgive; 6:15 → trespasses, forgive, neither."
    ],
    [
      "Matthew", 6, "6:25–34",
      "Those who seek God's kingdom and righteousness are promised the Father's provision for their needs.",
      "Conditional",
      "Ongoing providential promise",
      "The promise concerns God's fatherly care rather than immunity from all poverty, persecution or suffering. Cross-references: 6:25 → Psalms 55:22, Mark 13:11; 6:26 → Genesis 1:29, Luke 12:6; 6:27 → Psalms 39:5, Luke 12:25; 6:28 → Luke 3:11, Philippians 4:6; 6:29 → 1 Kings 10:4, 1 Timothy 2:9; 6:30 → Psalms 90:5, Hebrews 3:12; 6:31 → Leviticus 25:20, Luke 12:29; 6:32 → 1 Kings 19:6, Luke 11:11; 6:33 → Leviticus 25:20, Mark 10:29; 6:34 → Exodus 16:18, John 14:27. Concordances: 6:25 → raiment, thought, body; 6:26 → barns, feedeth, heavenly; 6:27 → stature, taking, cubit; 6:28 → spin, toil, lilies; 6:29 → arrayed, solomon, glory; 6:30 → oven, clothe, grass; 6:31 → wherewithal, clothed, thought; 6:32 → heavenly, need, knoweth; 6:33 → added, seek, righteousness; 6:34 → sufficient, itself, thought."
    ],
    [
      "Matthew", 7, "7:7–11",
      "Those who ask, seek and knock are promised that the Father will give good things.",
      "Conditional",
      "Ongoing prayer promise",
      "The promise is governed by God's goodness and will rather than guaranteeing every requested outcome. Cross-references: 7:7 → Isaiah 55:6, Mark 11:24; 7:8 → 2 Chronicles 33:1, Luke 23:42; 7:9 → Luke 11:11, Deuteronomy 28:54; 7:10 → Matthew 7:9, Luke 11:11; 7:11 → Genesis 8:21, Luke 2:10. Concordances: 7:7 → knock, ask, opened; 7:8 → knocketh, asketh, findeth; 7:9 → ask, stone, bread; 7:10 → fish, serpent, ask; 7:11 → gifts, ask, much."
    ],
    [
      "Matthew", 7, "7:13–14",
      "The broad way will lead many to destruction, while the narrow way leads a smaller number to life.",
      "Future",
      "Ongoing distinction culminating in final judgment",
      "The final outcomes of life and destruction will be publicly realized at judgment. Cross-references: 7:13 → Isaiah 1:9, Luke 13:24; 7:14 → Isaiah 30:21, Mark 8:34. Concordances: 7:13 → thereat, strait, leadeth; 7:14 → narrow, strait, leadeth."
    ],
    [
      "Matthew", 7, "7:15–23",
      "False prophets will be known by their fruit, and false disciples will be rejected by Christ at judgment.",
      "Future",
      "Already demonstrated; complete fulfillment at final judgment",
      "False teachers have repeatedly appeared, but the definitive separation occurs when Christ declares that he never knew the lawless. Cross-references: 7:15 → Isaiah 9:15, Mark 13:22; 7:16 → Jude 1:10, Luke 6:43; 7:17 → Isaiah 5:3, Luke 13:6; 7:18 → Galatians 5:17, 1 John 3:9; 7:19 → Isaiah 5:5, Luke 3:9; 7:20 → Acts 5:38, Matthew 7:16; 7:21 → Hosea 8:2, Mark 9:47; 7:22 → Isaiah 2:11, Luke 10:12; 7:23 → Psalms 5:5, Luke 13:25. Concordances: 7:15 → inwardly, ravening, wolves; 7:16 → thistles, figs, grapes; 7:17 → corrupt, bringeth, tree; 7:18 → corrupt, tree, cannot; 7:19 → hewn, bringeth, tree; 7:20 → fruits, wherefore, know; 7:21 → doeth, enter, kingdom; 7:22 → wonderful, prophesied, devils; 7:23 → profess, never, depart."
    ],
    [
      "Matthew", 7, "7:24–27",
      "Those who obey Christ's words will endure like a house upon rock; those who refuse will collapse like a house upon sand.",
      "Conditional",
      "Ongoing principle with final-judgment application",
      "Trials and judgment reveal whether a person's profession rests upon obedient faith. Cross-references: 7:24 → Job 28:28, Luke 6:47; 7:25 → Ezekiel 13:11, Acts 14:22; 7:26 → 1 Samuel 2:30, Luke 6:49; 7:27 → Ezekiel 13:10, 1 Corinthians 3:13. Concordances: 7:24 → liken, sayings, heareth; 7:25 → founded, floods, descended; 7:26 → likened, sand, sayings; 7:27 → floods, descended, winds."
    ],
    [
      "Matthew", 8, "8:11–12",
      "Many will come from east and west to join the patriarchs in the kingdom, while unbelieving heirs of the kingdom will be cast out.",
      "Partial / ongoing",
      "Gentile inclusion underway; final banquet and exclusion future",
      "Gentiles have entered God's people through faith in Christ. Final participation and exclusion await judgment. Cross-references: 8:11 → Genesis 12:3, Luke 12:37; 8:12 → Luke 13:28, Acts 3:25. Concordances: 8:11 → west, sit, isaac; 8:12 → outer, gnashing, weeping."
    ],
    [
      "Matthew", 8, "8:16–17",
      "Jesus' healing ministry fulfills Isaiah's statement that the servant would take infirmities and bear sicknesses.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "Matthew applies Isaiah 53:4 to Jesus healing the sick and casting out spirits. Cross-references: 8:16 → Exodus 15:26, Mark 1:25; 8:17 → Isaiah 53:4, 1 Peter 2:24. Concordances: 8:16 → possessed, spirits, devils; 8:17 → sicknesses, infirmities, esaias."
    ],
    [
      "Matthew", 9, "9:15",
      "The bridegroom will be taken away, after which his disciples will fast.",
      "Fulfilled",
      "Fulfilled in Christ's death and departure",
      "Jesus was arrested and crucified. His followers afterward practiced fasting while awaiting his return. Cross-references: 9:15 → Isaiah 22:12, John 3:29. Concordances: 9:15 → bridechamber, bridegroom, mourn."
    ],
    [
      "Matthew", 10, "10:17–20",
      "The disciples will be delivered to councils, scourged, brought before governors and kings and given words by the Spirit.",
      "Fulfilled",
      "Fulfilled in Acts and continuing persecution",
      "Acts records arrests, hearings and Spirit-enabled testimony by Peter, Paul and other disciples. Cross-references: 10:17 → Deuteronomy 25:2, Mark 13:9; 10:18 → Psalms 2:1, Mark 13:9; 10:19 → Jeremiah 1:7, Mark 13:11; 10:20 → 2 Samuel 23:2, Mark 12:36. Concordances: 10:17 → councils, scourge, synagogues; 10:18 → governors, testimony, gentiles; 10:19 → thought, hour, deliver; 10:20 → speaketh, spirit, speak."
    ],
    [
      "Matthew", 10, "10:21–23",
      "Christ's messengers will experience family betrayal, hatred and flight from city to city; the one enduring to the end will be saved.",
      "Disputed",
      "Persecution fulfilled and ongoing; timing statement disputed",
      "Early Christians experienced the predicted persecution. Interpretations of not finishing Israel's cities before the Son of man comes include the resurrection, judgment on Jerusalem, repeated divine intervention or Christ's future return. Cross-references: 10:21 → Zechariah 13:3, Mark 13:12; 10:22 → Isaiah 66:5, Mark 13:13; 10:23 → Mark 13:26, Luke 18:8. Concordances: 10:21 → parents, rise, child; 10:22 → hated, endureth, saved; 10:23 → persecute, flee, verily."
    ],
    [
      "Matthew", 10, "10:26",
      "Hidden things will eventually be revealed.",
      "Future",
      "Partly demonstrated; complete disclosure future",
      "God exposes hidden truth throughout history, while final judgment will reveal all concealed conduct and motives. Cross-references: 10:26 → Isaiah 41:10, Mark 4:22. Concordances: 10:26 → revealed, covered, hid."
    ],
    [
      "Matthew", 10, "10:32–33",
      "Christ will acknowledge before the Father those who acknowledge him and deny those who deny him.",
      "Conditional",
      "Final fulfillment future",
      "The promise and warning concern Christ's judgment of human allegiance. Cross-references: 10:32 → 1 Samuel 2:30, Luke 12:8; 10:33 → Mark 8:38, Luke 9:26. Concordances: 10:32 → confess, whosoever, heaven; 10:33 → deny, whosoever, heaven."
    ],
    [
      "Matthew", 10, "10:34–36",
      "Jesus' coming will produce division even within households.",
      "Ongoing",
      "Fulfilled and continuing",
      "Allegiance to Jesus divided families during the apostolic period and continues to do so. Cross-references: 10:34 → Judges 3:2, Luke 12:49; 10:35 → Micah 7:5, Mark 13:12; 10:36 → Genesis 3:15, John 13:8. Concordances: 10:34 → think, send, sword; 10:35 → variance, daughter, mother; 10:36 → foes, household, own."
    ],
    [
      "Matthew", 10, "10:40–42",
      "Those who receive Christ's messengers and serve even the least disciple will receive reward.",
      "Conditional",
      "Ongoing promise with final reward",
      "Acts records people receiving and supporting Christ's messengers. Complete recompense belongs to final judgment. Cross-references: 10:40 → Jeremiah 39:17, John 5:23; 10:41 → Genesis 20:7, 2 Thessalonians 1:6; 10:42 → Zechariah 13:7, Luke 6:35. Concordances: 10:40 → receiveth, sent; 10:41 → receiveth, reward, receive; 10:42 → cold, lose, disciple."
    ],
    [
      "Matthew", 11, "11:10",
      "John the Baptist fulfills the prophecy of the messenger sent before the Lord.",
      "Fulfilled",
      "Fulfilled",
      "Jesus applies Malachi 3:1 to John. Cross-references: 11:10 → Isaiah 40:3, Mark 1:2. Concordances: 11:10 → messenger, prepare, send."
    ],
    [
      "Matthew", 11, "11:14",
      "John is the promised Elijah for those willing to receive the prophetic identification.",
      "Fulfilled",
      "Fulfilled in role and spirit",
      "John was not Elijah reincarnated, but Luke 1:17 says he came in Elijah's spirit and power. Cross-references: 11:14 → Ezekiel 2:5, Mark 9:11. Concordances: 11:14 → elias, receive, come."
    ],
    [
      "Matthew", 11, "11:20–24",
      "Chorazin, Bethsaida and Capernaum will face judgment more severe than Tyre, Sidon and Sodom because they rejected greater revelation.",
      "Future",
      "Historical decline occurred; final judgment future",
      "The Galilean cities declined, but Jesus explicitly locates the ultimate comparison in the day of judgment. Cross-references: 11:20 → Isaiah 1:2, Mark 16:14; 11:21 → Jeremiah 13:27, Luke 4:26; 11:22 → Isaiah 23:1, Luke 10:14; 11:23 → Genesis 19:24, Luke 4:23; 11:24 → Lamentations 4:6, Mark 6:11. Concordances: 11:20 → upbraid, repented, most; 11:21 → chorazin, bethsaida, ago; 11:22 → tolerable, sidon, tyre; 11:23 → capernaum, sodom, remained; 11:24 → tolerable, sodom, judgment."
    ],
    [
      "Matthew", 11, "11:28–30",
      "Those who come to Jesus and take his yoke will find rest for their souls.",
      "Ongoing",
      "Fulfilled in Christian discipleship",
      "Believers receive reconciliation, spiritual rest and a new relationship with God through Christ. Cross-references: 11:28 → Genesis 3:17, John 6:37; 11:29 → Isaiah 42:1, Luke 6:46; 11:30 → Proverbs 3:17, John 16:33. Concordances: 11:28 → laden, heavy, labour; 11:29 → lowly, meek, learn; 11:30 → easy, yoke, burden."
    ],
    [
      "Matthew", 12, "12:15–21",
      "Jesus' gentle ministry and the Gentiles' hope in him fulfill Isaiah's servant prophecy.",
      "Fulfilled",
      "Fulfilled in Christ and continuing among the nations",
      "Matthew explicitly applies Isaiah 42:1–4 to Jesus. Cross-references: 12:15 → John 9:4, Galatians 6:9; 12:16 → Mark 7:36, Luke 5:14; 12:17 → Isaiah 42:1, Luke 21:22; 12:18 → Psalms 89:19, Luke 2:31; 12:19 → Zechariah 9:9, Luke 17:20; 12:20 → Isaiah 40:11, Luke 4:18; 12:21 → Isaiah 11:10, Romans 15:12. Concordances: 12:15 → withdrew, multitudes, healed; 12:16 → charged, known, should; 12:17 → esaias, fulfilled, prophet; 12:18 → pleased, beloved, chosen; 12:19 → strive, streets, cry; 12:20 → smoking, bruised, flax; 12:21 → gentiles, trust, name."
    ],
    [
      "Matthew", 12, "12:28",
      "Jesus' casting out of devils by God's Spirit demonstrates that God's kingdom has come.",
      "Fulfilled",
      "Kingdom arrival demonstrated",
      "Jesus' authority over demons showed the inauguration of God's Messianic reign. Cross-references: 12:28 → Isaiah 9:6, Mark 1:15. Concordances: 12:28 → devils, kingdom, spirit."
    ],
    [
      "Matthew", 12, "12:31–32",
      "Every kind of repentant sin may be forgiven, but blasphemy against the Holy Ghost will not be forgiven.",
      "Conditional",
      "Ongoing warning with final consequences",
      "The warning concerns persistent, knowledgeable rejection of the Spirit's testimony to Christ. Cross-references: 12:31 → Isaiah 1:18, Mark 3:28; 12:32 → Job 36:13, Mark 3:29. Concordances: 12:31 → blasphemy, forgiven, ghost; 12:32 → forgiven, speaketh, ghost."
    ],
    [
      "Matthew", 12, "12:38–42",
      "Jesus will give the sign of Jonah by being in the heart of the earth and rising; Nineveh and the queen of the south will testify against his unbelieving generation at judgment.",
      "Partial / ongoing",
      "Resurrection fulfilled; judgment testimony future",
      "Jesus died and rose on the third day. The final courtroom role of Nineveh and the queen of the south awaits judgment. Cross-references: 12:38 → Luke 11:29, Mark 8:11; 12:39 → Isaiah 57:3, Mark 8:38; 12:40 → Psalms 63:9, John 2:19; 12:41 → Isaiah 54:17, Luke 11:32; 12:42 → 1 Kings 3:12, Luke 11:31. Concordances: 12:38 → sign, scribes, pharisees; 12:39 → adulterous, jonas, seeketh; 12:40 → whale, jonas, nights; 12:41 → jonas, nineveh, condemn; 12:42 → condemn, uttermost, queen."
    ],
    [
      "Matthew", 12, "12:43–45",
      "The unbelieving generation's final condition will become worse than its first condition.",
      "Fulfilled",
      "Fulfilled historically, with broader spiritual application",
      "Rejection of Jesus was followed by increasing conflict and Jerusalem's destruction in AD 70. The saying also warns against temporary reform without genuine conversion. Cross-references: 12:43 → Isaiah 35:6, 1 Peter 5:8; 12:44 → Psalms 81:11, John 13:27; 12:45 → Leviticus 13:20, Mark 16:9. Concordances: 12:43 → seeking, findeth, walketh; 12:44 → swept, garnished, findeth; 12:45 → state, worse, spirits."
    ],
    [
      "Matthew", 13, "13:10–17",
      "Isaiah's prophecy of hearing without understanding and seeing without perceiving is fulfilled in the people's response to Jesus.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "Jesus applies Isaiah 6:9–10 to those who heard his parables but remained spiritually unresponsive. Cross-references: 13:10 → Mark 4:10, Mark 4:33; 13:11 → Isaiah 29:10, Mark 4:11; 13:12 → Isaiah 5:4, Mark 4:24; 13:13 → Isaiah 42:18, John 3:19; 13:14 → Isaiah 6:9, Mark 4:12; 13:15 → Isaiah 6:10, Mark 4:12; 13:16 → Luke 2:29, John 20:29; 13:17 → Ephesians 3:5, Hebrews 11:13. Concordances: 13:10 → speakest, parables, disciples; 13:11 → mysteries, kingdom, given; 13:12 → abundance, whosoever, taken; 13:13 → parables, hearing, understand; 13:14 → prophecy, esaias, perceive; 13:15 → dull, gross, converted; 13:16 → ears, blessed, eyes; 13:17 → desired, verily, righteous."
    ],
    [
      "Matthew", 13, "13:24–30, 36–43",
      "At the end of the world, angels will separate the wicked from the righteous; the wicked will be burned and the righteous will shine in the kingdom.",
      "Future",
      "Final fulfillment future",
      "The parable of the wheat and tares predicts final judgment and the public vindication of God's people. Cross-references: 13:24 → Isaiah 28:10, Mark 4:26; 13:25 → Isaiah 56:9, Acts 20:30; 13:26 → Mark 4:26, Mark 4:3; 13:27 → Ephesians 4:11, Romans 16:17; 13:28 → Jude 1:22, Luke 9:49; 13:29 → Matthew 13:28, Matthew 13:30; 13:30 → 1 Samuel 25:29, Luke 3:17; 13:36 → John 16:17, Mark 4:34; 13:37 → Isaiah 28:28, Acts 1:8; 13:38 → Genesis 3:15, Mark 16:15; 13:39 → Daniel 7:10, 2 Corinthians 11:13; 13:40 → Matthew 13:39, Ezekiel 22:19; 13:41 → Zephaniah 1:3, Mark 13:27; 13:42 → 2 Samuel 23:7, Mark 9:43; 13:43 → Daniel 12:3, Luke 22:29. Concordances: 13:24 → likened, sowed, parable; 13:25 → tares, sowed, slept; 13:26 → blade, sprung, tares; 13:27 → householder, tares, sir; 13:28 → enemy, gather, wilt; 13:29 → tares, root, nay; 13:30 → bundles, barn, tares; 13:36 → tares, parable, declare; 13:37 → soweth, seed, answered; 13:38 → tares, world, seed; 13:39 → reapers, sowed, harvest; 13:40 → tares, burned, world; 13:41 → offend, angels, gather; 13:42 → gnashing, wailing, furnace; 13:43 → shine, ears, sun."
    ],
    [
      "Matthew", 13, "13:31–33",
      "God's kingdom will grow from an apparently small beginning and spread widely like a mustard seed and leaven.",
      "Partial / ongoing",
      "Fulfilled and continuing",
      "The Christian movement began with a small group in Israel and spread throughout the world. Cross-references: 13:31 → Ezekiel 47:5, Mark 4:30; 13:32 → Psalms 72:16, Revelation 11:15; 13:33 → Hosea 6:3, Mark 13:20. Concordances: 13:31 → mustard, grain, sowed; 13:32 → seeds, becometh, herbs; 13:33 → meal, leavened, leaven."
    ],
    [
      "Matthew", 13, "13:34–35",
      "Jesus' teaching in parables fulfills the Psalmist's statement about uttering hidden things in parables.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "Matthew applies Psalm 78:2 to Jesus' parabolic teaching. Cross-references: 13:34 → Mark 4:33, John 16:25; 13:35 → Psalms 78:2, Luke 10:14. Concordances: 13:34 → parables, parable, multitude; 13:35 → parables, utter, foundation."
    ],
    [
      "Matthew", 13, "13:47–50",
      "At the end of the world, angels will separate the wicked from among the just.",
      "Future",
      "Final fulfillment future",
      "The dragnet parable describes the final separation and punishment of the wicked. Cross-references: 13:47 → Mark 1:17, Luke 5:10; 13:48 → Matthew 3:12, Matthew 13:30; 13:49 → 2 Thessalonians 1:7, Revelation 20:12; 13:50 → Luke 13:27, Revelation 14:10. Concordances: 13:47 → kind, net, gathered; 13:48 → shore, bad, drew; 13:49 → sever, just, angels; 13:50 → gnashing, wailing, furnace."
    ],
    [
      "Matthew", 15, "15:7–9",
      "Isaiah's prophecy about people honoring God with their lips while their hearts remain distant is fulfilled in hypocritical religion.",
      "Fulfilled",
      "Applied to Jesus' opponents",
      "Jesus applies Isaiah 29:13 to religious leaders who elevated human tradition above God's command. Cross-references: 15:7 → Leviticus 13:8, Mark 7:6; 15:8 → Isaiah 29:13, Hebrews 3:12; 15:9 → Leviticus 26:16, Mark 7:7. Concordances: 15:7 → hypocrites, esaias, prophesy; 15:8 → honoureth, draweth, nigh; 15:9 → doctrines, teaching, vain."
    ],
    [
      "Matthew", 15, "15:13",
      "Every plant not planted by the Father will be rooted up.",
      "Future",
      "Judicial removal ongoing; final fulfillment future",
      "False religious systems and leaders are exposed in history, while their complete removal belongs to final judgment. Cross-references: 15:13 → Isaiah 60:21, 1 Corinthians 3:12. Concordances: 15:13 → rooted, heavenly, planted."
    ],
    [
      "Matthew", 16, "16:4",
      "The unbelieving generation will receive no sign except the sign of Jonah.",
      "Fulfilled",
      "Fulfilled in Christ's death and resurrection",
      "Jesus' resurrection became the decisive sign authenticating his identity. Cross-references: 16:4 → Genesis 6:3, Mark 8:38. Concordances: 16:4 → adulterous, jonas, seeketh."
    ],
    [
      "Matthew", 16, "16:18",
      "Christ will build his church, and the gates of hell will not prevail against it.",
      "Ongoing",
      "Fulfilled and continuing",
      "The church was established through the apostolic gospel and has continued despite persecution and death. Cross-references: 16:18 → Genesis 22:17, John 10:27. Concordances: 16:18 → prevail, hell, church."
    ],
    [
      "Matthew", 16, "16:19",
      "Peter will receive the keys of the kingdom and authority to bind and loose.",
      "Fulfilled",
      "Fulfilled apostolically; scope disputed",
      "Peter opened gospel witness prominently to Jews, Samaritans and Gentiles in Acts. Christian traditions differ over whether the authority continues uniquely through a particular office. Cross-references: 16:19 → Isaiah 22:22, Revelation 1:18. Concordances: 16:19 → keys, loose, loosed."
    ],
    [
      "Matthew", 16, "16:21",
      "Jesus will go to Jerusalem, suffer, be killed and be raised on the third day.",
      "Fulfilled",
      "Fulfilled",
      "The closing chapters of Matthew record Jesus' suffering, crucifixion and resurrection. Cross-references: 16:21 → 1 Chronicles 24:1, Mark 8:31. Concordances: 16:21 → killed, scribes, raised."
    ],
    [
      "Matthew", 16, "16:27",
      "The Son of man will come in his Father's glory with angels and reward every person according to works.",
      "Future",
      "Final fulfillment future",
      "The prophecy concerns Christ's return and final judgment. Cross-references: 16:27 → Isaiah 3:10, Mark 8:38. Concordances: 16:27 → reward, angels, works."
    ],
    [
      "Matthew", 16, "16:28",
      "Some standing with Jesus will not die before seeing the Son of man coming in his kingdom.",
      "Disputed",
      "Transfiguration, resurrection, Pentecost, AD 70 and future-coming interpretations exist",
      "The Transfiguration follows immediately and gave three disciples a preview of Christ's glory. Other interpretations emphasize the resurrection, kingdom expansion or judgment upon Jerusalem. Cross-references: 16:28 → Mark 9:1, Luke 2:26. Concordances: 16:28 → taste, standing, coming."
    ],
    [
      "Matthew", 17, "17:9",
      "The Son of man will rise from the dead.",
      "Fulfilled",
      "Fulfilled",
      "Jesus rose on the third day. Cross-references: 17:9 → Mark 9:9, Luke 18:33. Concordances: 17:9 → charged, risen, vision."
    ],
    [
      "Matthew", 17, "17:10–13",
      "Elijah has already come, and the Son of man will likewise suffer.",
      "Fulfilled",
      "Fulfilled in John the Baptist and Jesus",
      "Jesus identifies John as the Elijah-like forerunner. John and Jesus both suffered rejection and death. Cross-references: 17:10 → Malachi 4:5, Mark 9:11; 17:11 → Malachi 4:6, Luke 1:16; 17:12 → Isaiah 53:3, Mark 9:12; 17:13 → Matthew 11:14, Mark 6:14. Concordances: 17:10 → elias, scribes, asked; 17:11 → elias, restore, truly; 17:12 → listed, elias, already; 17:13 → baptist, understood, john."
    ],
    [
      "Matthew", 17, "17:22–23",
      "Jesus will be betrayed, killed and raised on the third day.",
      "Fulfilled",
      "Fulfilled",
      "Judas betrayed Jesus, who was crucified and raised. Cross-references: 17:22 → Mark 8:31, Luke 9:22; 17:23 → Psalms 16:10, Mark 8:31. Concordances: 17:22 → betrayed, abode, galilee; 17:23 → sorry, exceeding, raised."
    ],
    [
      "Matthew", 18, "18:6–9",
      "Severe judgment awaits those who cause Christ's little ones to stumble or persist in sin.",
      "Future",
      "Final fulfillment future",
      "Jesus describes eternal consequences requiring radical rejection of sin. Cross-references: 18:6 → Zechariah 2:8, Mark 9:42; 18:7 → 2 Samuel 12:14, Mark 13:7; 18:8 → Isaiah 2:20, Mark 9:43; 18:9 → Mark 9:47, Acts 14:22. Concordances: 18:6 → drowned, millstone, depth; 18:7 → offences, needs, offence; 18:8 → halt, maimed, offend; 18:9 → offend, pluck, hell."
    ],
    [
      "Matthew", 18, "18:18–20",
      "The disciples' faithful binding, loosing and gathered prayer will receive heavenly recognition, and Christ will be present among those gathered in his name.",
      "Ongoing",
      "Fulfilled in church life; exact authority interpreted differently",
      "The promise has operated through apostolic and congregational discipline, prayer and worship. Cross-references: 18:18 → Revelation 3:7, John 20:23; 18:19 → Mark 11:24, John 14:13; 18:20 → Genesis 49:10, Revelation 2:1. Concordances: 18:18 → loose, loosed, bind; 18:19 → agree, touching, ask; 18:20 → gathered, midst, where."
    ],
    [
      "Matthew", 18, "18:21–35",
      "Those who receive mercy but refuse to forgive others face judgment.",
      "Conditional",
      "Ongoing warning with final consequences",
      "The unforgiving servant illustrates that genuine reception of divine mercy must produce mercy toward others. Cross-references: 18:21 → Luke 17:3, Matthew 18:15; 18:22 → Isaiah 55:7, Mark 11:25; 18:23 → Luke 19:12, Romans 14:12; 18:24 → Genesis 44:10, Luke 13:4; 18:25 → Isaiah 50:1, Luke 7:42; 18:26 → Luke 7:43, Romans 10:3; 18:27 → Hosea 11:8, Judges 10:16; 18:28 → Ezekiel 45:9, Deuteronomy 15:2; 18:29 → Philemon 1:18, Matthew 18:26; 18:30 → 1 Kings 21:27, 1 Kings 22:27; 18:31 → Genesis 37:2, Luke 14:21; 18:32 → Luke 19:22, Romans 3:19; 18:33 → Luke 6:35, Ephesians 4:32; 18:34 → Luke 12:58, 2 Thessalonians 1:8; 18:35 → Proverbs 21:2, Luke 6:37. Concordances: 18:21 → oft, forgive, times; 18:22 → seventy, times, until; 18:23 → likened, account, certain; 18:24 → owed, reckon, begun; 18:25 → payment, pay, forasmuch; 18:26 → patience, pay, worshipped; 18:27 → forgave, debt, loosed; 18:28 → owed, fellowservants, owest; 18:29 → fellowservant, patience, pay; 18:30 → debt, pay, prison; 18:31 → fellowservants, sorry, very; 18:32 → desiredst, forgave, debt; 18:33 → fellowservant, pity, compassion; 18:34 → tormentors, due, pay; 18:35 → trespasses, heavenly, forgive."
    ],
    [
      "Matthew", 19, "19:28",
      "In the regeneration, the Son of man will sit upon his glorious throne and the twelve apostles will judge Israel's twelve tribes.",
      "Future",
      "Final or Messianic-kingdom fulfillment future",
      "No complete historical fulfillment has occurred. Millennial and final-state interpretations differ. Cross-references: 19:28 → Joshua 3:12, Luke 22:28. Concordances: 19:28 → regeneration, judging, thrones."
    ],
    [
      "Matthew", 19, "19:29–30",
      "Those who sacrifice relationships or possessions for Christ will receive multiplied blessing and everlasting life; many first will be last and last first.",
      "Partial / ongoing",
      "Spiritual fulfillment present; final reward future",
      "Christian community and providence supply present blessing, while eternal inheritance awaits the resurrection. Cross-references: 19:29 → Ecclesiastes 3:6, Mark 10:29; 19:30 → Mark 10:31, Luke 7:29. Concordances: 19:29 → hundredfold, sisters, lands; 19:30 → last, first, many."
    ],
    [
      "Matthew", 20, "20:17–19",
      "Jesus will be betrayed to Jewish leaders, condemned, delivered to Gentiles, mocked, scourged, crucified and raised on the third day.",
      "Fulfilled",
      "Fulfilled in detail",
      "Matthew 26–28 records the betrayal, trials, mockery, scourging, crucifixion and resurrection. Cross-references: 20:17 → Genesis 18:17, Mark 10:32; 20:18 → Psalms 2:1, Acts 4:27; 20:19 → Psalms 22:7, Luke 24:46. Concordances: 20:17 → apart, going, twelve; 20:18 → betrayed, condemn, scribes; 20:19 → mock, scourge, crucify."
    ],
    [
      "Matthew", 20, "20:22–23",
      "James and John will share Christ's cup and baptism of suffering, although kingdom seats are assigned by the Father.",
      "Fulfilled",
      "Suffering fulfilled; particular seats remain under divine appointment",
      "James was martyred in Acts 12:2, and John suffered persecution and exile according to Revelation 1:9 and early Christian tradition. Cross-references: 20:22 → Psalms 75:3, Mark 10:38; 20:23 → Mark 10:40, Acts 12:2. Concordances: 20:22 → baptism, baptized, cup; 20:23 → baptism, baptized, cup."
    ],
    [
      "Matthew", 20, "20:28",
      "The Son of man came to give his life as a ransom for many.",
      "Fulfilled",
      "Fulfilled in Christ's death",
      "Jesus voluntarily died as the redemptive sacrifice for sinners. Cross-references: 20:28 → Isaiah 53:5, John 10:15. Concordances: 20:28 → ransom, ministered, minister."
    ],
    [
      "Matthew", 21, "21:4–5",
      "Jesus' entry into Jerusalem upon a donkey fulfills Zechariah's prophecy of Zion's humble King.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "Matthew applies Zechariah 9:9 to Jesus' triumphal entry. Cross-references: 21:4 → Zechariah 9:9, John 12:15; 21:5 → Genesis 49:10, Mark 11:4. Concordances: 21:4 → fulfilled, prophet, spoken; 21:5 → foal, sion, colt."
    ],
    [
      "Matthew", 21, "21:18–20",
      "Jesus declares that the fruitless fig tree will never produce fruit again.",
      "Fulfilled",
      "Fulfilled immediately",
      "The fig tree withered. Cross-references: 21:18 → Mark 11:12, Hebrews 4:15; 21:19 → Isaiah 5:4, Mark 11:14; 21:20 → Isaiah 40:6, Mark 11:20. Concordances: 21:18 → hungered, returned, morning; 21:19 → henceforward, presently, leaves; 21:20 → marvelled, withered, fig."
    ],
    [
      "Matthew", 21, "21:21–22",
      "Faith-filled prayer is promised powerful results, illustrated by moving a mountain.",
      "Conditional",
      "Ongoing prayer promise",
      "The promise concerns genuine faith aligned with God's will, not unrestricted human control over outcomes. Cross-references: 21:21 → Mark 11:22, James 1:6; 21:22 → Mark 11:24, John 14:13. Concordances: 21:21 → doubt, fig, removed; 21:22 → believing, ask, prayer."
    ],
    [
      "Matthew", 21, "21:33–41",
      "The vineyard tenants will kill the owner's son and afterward be destroyed, with the vineyard entrusted to others.",
      "Fulfilled",
      "Christ's death and leadership judgment fulfilled; kingdom stewardship ongoing",
      "Jesus was killed, Jerusalem and its corrupt establishment were judged, and gospel stewardship passed to a people producing kingdom fruit. Cross-references: 21:33 → Deuteronomy 33:8, Mark 12:1; 21:34 → Isaiah 5:4, Mark 12:2; 21:35 → 1 Kings 22:24, Luke 13:33; 21:36 → Matthew 22:4, Exodus 22:30; 21:37 → Isaiah 5:4, Mark 12:6; 21:38 → Psalms 2:2, Mark 12:7; 21:39 → John 18:24, Acts 4:10; 21:40 → Mark 12:9, Luke 20:15; 21:41 → Leviticus 26:14, Luke 13:28. Concordances: 21:33 → hedged, householder, winepress; 21:34 → husbandmen, fruits, drew; 21:35 → husbandmen, stoned, beat; 21:36 → likewise, first, than; 21:37 → reverence, last, sent; 21:38 → seize, heir, husbandmen; 21:39 → caught, vineyard, slew; 21:40 → husbandmen, vineyard, cometh; 21:41 → miserably, seasons, husbandmen."
    ],
    [
      "Matthew", 21, "21:42–44",
      "The rejected stone will become the cornerstone, and God's kingdom will be taken from fruitless leaders and given to a fruitful people.",
      "Fulfilled",
      "Fulfilled in Christ's rejection and exaltation",
      "Jesus was rejected and crucified but raised and made the foundation of God's people. Cross-references: 21:42 → Psalms 118:22, Mark 12:10; 21:43 → Exodus 19:6, Luke 17:20; 21:44 → Psalms 2:9, Luke 20:18. Concordances: 21:42 → builders, scriptures, marvellous; 21:43 → bringing, fruits, nation; 21:44 → grind, powder, whomsoever."
    ],
    [
      "Matthew", 22, "22:1–14",
      "Many are invited to the kingdom banquet, but those rejecting or dishonoring the invitation face exclusion and judgment.",
      "Partial / ongoing",
      "Gospel invitation ongoing; final exclusion future",
      "The gospel has gone broadly to Jews and Gentiles. Final separation occurs at judgment. Cross-references: 22:1 → Luke 8:10, Mark 4:33; 22:2 → Deuteronomy 17:10, Luke 14:16; 22:3 → Isaiah 30:15, Luke 13:34; 22:4 → Nehemiah 9:17, Luke 14:17; 22:5 → Genesis 19:14, Luke 14:18; 22:6 → John 15:19, 1 Thessalonians 2:14; 22:7 → Deuteronomy 28:49, Luke 19:27; 22:8 → Luke 20:35, Acts 13:46; 22:9 → Isaiah 55:1, Mark 16:15; 22:10 → 1 Corinthians 6:9, 1 John 2:19; 22:11 → Isaiah 52:1, Romans 3:22; 22:12 → 1 Samuel 2:9, 1 Corinthians 4:5; 22:13 → Isaiah 52:1, Luke 13:28; 22:14 → Luke 13:23, 2 Peter 1:10. Concordances: 22:1 → parables, answered, spake; 22:2 → marriage, certain, kingdom; 22:3 → wedding, bidden, call; 22:4 → dinner, fatlings, bidden; 22:5 → farm, merchandise, ways; 22:6 → spitefully, entreated, remnant; 22:7 → murderers, armies, wroth; 22:8 → wedding, bidden, worthy; 22:9 → highways, bid, marriage; 22:10 → furnished, guests, wedding; 22:11 → guests, wedding, garment; 22:12 → speechless, wedding, camest; 22:13 → outer, gnashing, weeping; 22:14 → few, chosen, many."
    ],
    [
      "Matthew", 22, "22:23–33",
      "The dead will rise and live in a transformed condition like the angels regarding marriage.",
      "Future",
      "Future resurrection",
      "The general resurrection has not yet occurred. Cross-references: 22:23 → Mark 12:18, Luke 20:27; 22:24 → Genesis 38:8, Luke 6:46; 22:25 → Hebrews 9:27, Mark 12:19; 22:26 → Job 32:15, Matthew 22:16; 22:27 → Mark 12:22, Luke 20:32; 22:28 → Mark 12:23, Luke 20:33; 22:29 → Genesis 18:14, Luke 1:37; 22:30 → Zechariah 3:7, Mark 12:24; 22:31 → Matthew 9:13, Matthew 21:42; 22:32 → Exodus 3:6, Mark 12:26; 22:33 → Mark 6:2, Luke 2:47. Concordances: 22:23 → sadducees, resurrection, asked; 22:24 → marry, raise, master; 22:25 → deceased, married, issue; 22:26 → likewise, seventh, third; 22:27 → last, died, woman; 22:28 → resurrection, whose, wife; 22:29 → scriptures, err, knowing; 22:30 → marriage, marry, resurrection; 22:31 → touching, resurrection, read; 22:32 → isaac, living, abraham; 22:33 → astonished, doctrine, multitude."
    ],
    [
      "Matthew", 22, "22:41–46",
      "Psalm 110 foretells that David's Messiah is also David's Lord.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus is both David's physical descendant and exalted Lord. Cross-references: 22:41 → Mark 12:35, Luke 20:41; 22:42 → Isaiah 7:13, Luke 1:69; 22:43 → 2 Samuel 23:2, Mark 12:36; 22:44 → Genesis 3:15, Luke 19:27; 22:45 → Hebrews 2:14, Revelation 22:16; 22:46 → Isaiah 50:2, Mark 12:34. Concordances: 22:41 → pharisees, asked, while; 22:42 → think, whose, christ; 22:43 → call, doth, spirit; 22:44 → footstool, sit, till; 22:45 → call, how, david; 22:46 → durst, questions, ask."
    ],
    [
      "Matthew", 23, "23:12",
      "Those who exalt themselves will be humbled, while those who humble themselves will be exalted.",
      "Ongoing",
      "Demonstrated in history; finally completed at judgment",
      "God repeatedly reverses human pride, while final vindication belongs to his kingdom. Cross-references: 23:12 → Isaiah 57:15, Luke 1:51. Concordances: 23:12 → abased, humble, exalt."
    ],
    [
      "Matthew", 23, "23:29–36",
      "The generation rejecting Jesus will complete its ancestors' persecution of prophets and bear accumulated covenant judgment.",
      "Fulfilled",
      "Fulfilled substantially in first-century judgment",
      "Jesus and his messengers were persecuted, and Jerusalem was destroyed by Rome in AD 70. Cross-references: 23:29 → Acts 2:29, Luke 11:47; 23:30 → 2 Chronicles 36:15, Jeremiah 2:30; 23:31 → Joshua 24:22, Luke 19:22; 23:32 → Genesis 15:16, 1 Thessalonians 2:16; 23:33 → Genesis 3:15, Luke 3:7; 23:34 → 2 Kings 21:10, Luke 11:49; 23:35 → Isaiah 26:21, Luke 11:51; 23:36 → Ezekiel 12:21, Mark 13:30. Concordances: 23:29 → garnish, tombs, sepulchres; 23:30 → partakers, prophets, blood; 23:31 → witnesses, killed, yourselves; 23:32 → fill, measure, fathers; 23:33 → vipers, damnation, serpents; 23:34 → crucify, scourge, synagogues; 23:35 → barachias, zacharias, abel; 23:36 → generation, verily, say."
    ],
    [
      "Matthew", 23, "23:37–39",
      "Jerusalem's house will be left desolate, and it will not see Jesus again until it says, “Blessed is he that cometh in the name of the Lord.”",
      "Partial / ongoing",
      "Desolation fulfilled; future recognition disputed",
      "The temple and city were devastated in AD 70. Many interpret the final acknowledgment as Israel's future reception of Christ. Cross-references: 23:37 → Isaiah 50:2, Mark 12:3; 23:38 → 1 Kings 9:7, Mark 13:14; 23:39 → Psalms 118:26, Luke 2:26. Concordances: 23:37 → chickens, killest, stonest; 23:38 → desolate, left, behold; 23:39 → henceforth, till, cometh."
    ],
    [
      "Matthew", 24, "24:1–2",
      "The Jerusalem temple will be completely thrown down.",
      "Fulfilled",
      "Fulfilled in AD 70",
      "Roman forces destroyed the second temple. Cross-references: 24:1 → Jeremiah 6:8, Mark 13:1; 24:2 → 1 Kings 9:7, Luke 19:44. Concordances: 24:1 → buildings, temple, departed; 24:2 → thrown, verily, here."
    ],
    [
      "Matthew", 24, "24:4–8",
      "False Christs, wars, famines, pestilences and earthquakes will occur as the beginning of sorrows.",
      "Ongoing",
      "Fulfilled repeatedly and continuing",
      "These conditions occurred before Jerusalem's fall and have continued throughout the church age. Cross-references: 24:4 → Jeremiah 29:8, Mark 13:5; 24:5 → Jeremiah 14:14, 1 John 2:18; 24:6 → Isaiah 12:2, Mark 13:7; 24:7 → 2 Chronicles 15:6, Luke 21:11; 24:8 → Leviticus 26:18, 1 Thessalonians 5:3. Concordances: 24:4 → deceive, heed, answered; 24:5 → deceive, many, christ; 24:6 → rumours, wars, troubled; 24:7 → pestilences, famines, earthquakes; 24:8 → sorrows, beginning, these."
    ],
    [
      "Matthew", 24, "24:9–14",
      "Christ's followers will be persecuted, hated and betrayed; false prophets will arise, love will grow cold and the gospel will reach all nations before the end.",
      "Partial / ongoing",
      "Persecution and worldwide mission underway",
      "Acts and later history record persecution and false teaching. The gospel has spread globally, though interpretations differ over when the witness to all nations is complete. Cross-references: 24:9 → Mark 13:9, Luke 11:49; 24:10 → Micah 7:5, Mark 13:12; 24:11 → Mark 13:22, Acts 20:30; 24:12 → James 5:1, Revelation 2:4; 24:13 → Mark 13:13, Romans 2:7; 24:14 → Ezekiel 7:5, Mark 16:15. Concordances: 24:9 → afflicted, hated, kill; 24:10 → betray, offended, hate; 24:11 → deceive, false, rise; 24:12 → abound, cold, wax; 24:13 → endure, saved, end; 24:14 → preached, gospel, witness."
    ],
    [
      "Matthew", 24, "24:15–22",
      "The abomination of desolation will signal severe tribulation in Judaea.",
      "Disputed",
      "AD 70 and future-tribulation interpretations differ",
      "Roman desecration and Jerusalem's destruction provide a major fulfillment. Futurist interpreters expect an additional final fulfillment. Cross-references: 24:15 → Ezekiel 40:4, Mark 13:14; 24:16 → Exodus 9:20, Luke 21:21; 24:17 → Deuteronomy 22:8, Mark 13:15; 24:18 → 2 Kings 6:28, Luke 17:31; 24:19 → Deuteronomy 28:53, Mark 13:17; 24:20 → Exodus 16:29, Acts 1:12; 24:21 → Psalms 69:22, Mark 13:9; 24:22 → Isaiah 6:13, Mark 13:20. Concordances: 24:15 → readeth, desolation, whoso; 24:16 → judaea, flee, mountains; 24:17 → housetop, thing, take; 24:18 → clothes, back, return; 24:19 → suck, woe, child; 24:20 → flight, winter, sabbath; 24:21 → tribulation, since, beginning; 24:22 → shortened, elect, except."
    ],
    [
      "Matthew", 24, "24:23–28",
      "False Christs and prophets will perform signs, but the true coming of the Son of man will be unmistakable.",
      "Partial / ongoing",
      "False claimants have appeared; Christ's public return future",
      "Deceptive Messianic figures have arisen, while the visible coming compared to lightning has not yet occurred. Cross-references: 24:23 → Deuteronomy 13:1, Mark 13:21; 24:24 → Deuteronomy 13:1, Mark 13:22; 24:25 → Isaiah 46:10, Luke 21:13; 24:26 → Isaiah 40:3, Luke 3:2; 24:27 → Isaiah 30:30, Luke 17:24; 24:28 → Deuteronomy 28:49, Luke 17:37. Concordances: 24:23 → believe, here, lo; 24:24 → christs, possible, insomuch; 24:25 → told, behold, before; 24:26 → desert, chambers, secret; 24:27 → shineth, lightning, west; 24:28 → eagles, wheresoever, carcase."
    ],
    [
      "Matthew", 24, "24:29–31",
      "Cosmic signs will accompany the Son of man's coming with angels to gather his elect.",
      "Future",
      "Final fulfillment future under the usual reading",
      "Preterist interpretations relate some imagery to Jerusalem's fall, but most Christians expect Christ's visible return and worldwide gathering. Cross-references: 24:29 → Isaiah 13:10, Mark 13:24; 24:30 → Daniel 7:13, Mark 13:26; 24:31 → Deuteronomy 30:4, Mark 13:27. Concordances: 24:29 → powers, darkened, shaken; 24:30 → mourn, clouds, appear; 24:31 → elect, winds, trumpet."
    ],
    [
      "Matthew", 24, "24:32–35",
      "The fig-tree signs will indicate nearness, and Jesus says that this generation will not pass until all these things occur.",
      "Disputed",
      "Timing and meaning of “generation” disputed",
      "Interpretations include Jesus' contemporaries and AD 70, the Jewish people, the generation seeing the final signs or an already/not-yet fulfillment. Cross-references: 24:32 → Mark 13:28, Luke 21:29; 24:33 → Ezekiel 7:2, Hebrews 10:37; 24:34 → Mark 13:30, Luke 11:50; 24:35 → Numbers 23:19, Hebrews 1:11. Concordances: 24:32 → leaves, summer, putteth; 24:33 → doors, likewise, near; 24:34 → fulfilled, generation, verily; 24:35 → words, heaven, pass."
    ],
    [
      "Matthew", 24, "24:36–44",
      "Christ's coming will occur unexpectedly, like the Flood and a thief in the night.",
      "Future",
      "Future",
      "The date remains unknown, and disciples are commanded to remain ready. Cross-references: 24:36 → Zechariah 14:7, Mark 13:32; 24:37 → Genesis 6:1, Luke 17:26; 24:38 → 1 Samuel 30:16, Luke 12:45; 24:39 → Judges 20:34, Luke 19:44; 24:40 → 2 Chronicles 33:12, Luke 17:34; 24:41 → Exodus 11:5, Luke 17:35; 24:42 → Mark 13:33, Luke 12:35; 24:43 → Exodus 22:2, Luke 12:39; 24:44 → Luke 12:40, James 5:9. Concordances: 24:36 → hour, angels, knoweth; 24:37 → noe, coming, days; 24:38 → marrying, noe, marriage; 24:39 → flood, coming, knew; 24:40 → field, taken, left; 24:41 → mill, grinding, women; 24:42 → watch, hour, doth; 24:43 → goodman, watched, thief; 24:44 → think, hour, ready."
    ],
    [
      "Matthew", 24, "24:45–51",
      "Faithful servants will be rewarded at the master's return, while abusive and unprepared servants will be judged.",
      "Future",
      "Final fulfillment at Christ's return",
      "The parable warns church leaders and all disciples to remain faithful. Cross-references: 24:45 → Ezekiel 34:2, Luke 12:41; 24:46 → Luke 12:37, 2 Timothy 4:6; 24:47 → Daniel 12:3, Luke 12:37; 24:48 → 2 Kings 5:26, Luke 12:45; 24:49 → 1 Samuel 2:29, 1 Peter 5:3; 24:50 → Proverbs 29:1, 1 Thessalonians 5:2; 24:51 → Isaiah 33:14, Luke 12:46. Concordances: 24:45 → due, season, household; 24:46 → doing, find, cometh; 24:47 → goods, ruler, verily; 24:48 → delayeth, coming, servant; 24:49 → fellowservants, begin, drunken; 24:50 → aware, looketh, hour; 24:51 → gnashing, hypocrites, asunder."
    ],
    [
      "Matthew", 25, "25:1–13",
      "At the bridegroom's delayed arrival, prepared virgins will enter the wedding while the unprepared are excluded.",
      "Future",
      "Final fulfillment at Christ's return",
      "The parable teaches watchfulness during an uncertain delay. Cross-references: 25:1 → Isaiah 54:5, Luke 12:35; 25:2 → Jeremiah 24:2, 1 Corinthians 10:1; 25:3 → Proverbs 31:18, 2 Timothy 3:5; 25:4 → Psalms 45:7, John 1:15; 25:5 → Habakkuk 2:3, Luke 12:45; 25:6 → Psalms 50:3, Mark 13:33; 25:7 → Luke 12:35, 2 Peter 3:14; 25:8 → Job 8:13, Luke 8:18; 25:9 → Isaiah 55:1, Revelation 3:17; 25:10 → Numbers 14:28, Luke 12:36; 25:11 → Hebrews 12:16, Matthew 7:21; 25:12 → Psalms 1:6, Luke 13:26; 25:13 → Mark 13:33, Luke 21:36. Concordances: 25:1 → likened, bridegroom, virgins; 25:2 → foolish, wise, five; 25:3 → lamps, foolish, oil; 25:4 → lamps, vessels, oil; 25:5 → slumbered, bridegroom, tarried; 25:6 → midnight, bridegroom, meet; 25:7 → trimmed, virgins, lamps; 25:8 → lamps, foolish, oil; 25:9 → enough, sell, buy; 25:10 → marriage, bridegroom, buy; 25:11 → virgins, afterward, open; 25:12 → verily, answered, know; 25:13 → watch, hour, wherein."
    ],
    [
      "Matthew", 25, "25:14–30",
      "At the master's return, faithful servants will be rewarded and the unprofitable servant judged.",
      "Future",
      "Final accountability future",
      "The parable predicts judgment according to faithful stewardship. Cross-references: 25:14 → Mark 13:34, Luke 19:12; 25:15 → Luke 12:48, Matthew 18:24; 25:16 → Isaiah 23:18, Acts 13:36; 25:17 → Genesis 18:19, Acts 11:29; 25:18 → Malachi 1:10, Luke 19:20; 25:19 → 1 Corinthians 3:12, 2 Corinthians 5:10; 25:20 → Luke 19:16, Acts 20:24; 25:21 → Psalms 16:10, Luke 12:44; 25:22 → Luke 19:18, Romans 12:6; 25:23 → Mark 14:8, Matthew 25:21; 25:24 → Malachi 1:12, Luke 6:46; 25:25 → Isaiah 57:11, Revelation 21:8; 25:26 → Job 15:5, Matthew 18:32; 25:27 → Deuteronomy 23:19, Luke 19:22; 25:28 → Luke 19:24, Luke 10:42; 25:29 → Hosea 2:9, Mark 4:25; 25:30 → Jeremiah 15:1, Luke 13:28. Concordances: 25:14 → travelling, goods, far; 25:15 → ability, several, talents; 25:16 → traded, talents, received; 25:17 → gained, likewise, received; 25:18 → digged, money, hid; 25:19 → reckoneth, long, cometh; 25:20 → deliveredst, gained, talents; 25:21 → few, faithful, ruler; 25:22 → deliveredst, gained, talents; 25:23 → few, faithful, ruler; 25:24 → reaping, strawed, gathering; 25:25 → talent, hid, lo; 25:26 → strawed, knewest, sowed; 25:27 → exchangers, oughtest, usury; 25:28 → talent, talents, ten; 25:29 → abundance, taken, given; 25:30 → outer, unprofitable, gnashing."
    ],
    [
      "Matthew", 25, "25:31–46",
      "The Son of man will come in glory, sit upon his throne and separate the nations like sheep and goats into eternal life or punishment.",
      "Future",
      "Final fulfillment future",
      "The universal judgment described has not yet occurred. Cross-references: 25:31 → Daniel 7:13, Mark 8:38; 25:32 → Psalms 1:5, John 10:14; 25:33 → Psalms 110:1, Mark 16:19; 25:34 → Genesis 12:2, Mark 10:40; 25:35 → Isaiah 58:7, Acts 11:29; 25:36 → Isaiah 58:7, Luke 3:11; 25:37 → 1 Chronicles 29:14, 1 Peter 5:5; 25:38 → Matthew 25:35–36, Matthew 25:43–44; 25:39 → Matthew 25:36, Matthew 25:43–44; 25:40 → Jeremiah 39:17, John 20:17; 25:41 → Deuteronomy 27:15, Mark 9:43–44; 25:42 → Amos 6:6, John 5:23; 25:43 → Jeremiah 23:2, Acts 15:36; 25:44 → Jeremiah 2:35, Luke 10:29; 25:45 → Genesis 12:3, John 15:18; 25:46 → Psalms 16:10, Mark 9:43–44. Concordances: 25:31 → angels, sit, throne; 25:32 → divideth, separate, shepherd; 25:33 → goats, sheep, right; 25:34 → foundation, inherit, prepared; 25:35 → hungred, thirsty, stranger; 25:36 → visited, naked, clothed; 25:37 → hungred, thirsty, fed; 25:38 → naked, clothed, stranger; 25:39 → prison, sick, saw; 25:40 → inasmuch, least, verily; 25:41 → devil, cursed, everlasting; 25:42 → hungred, thirsty, meat; 25:43 → visited, naked, clothed; 25:44 → athirst, hungred, naked; 25:45 → inasmuch, least, verily; 25:46 → punishment, eternal, everlasting."
    ],
    [
      "Matthew", 26, "26:2",
      "Jesus will be betrayed and crucified at Passover.",
      "Fulfilled",
      "Fulfilled",
      "Jesus was arrested during Passover and delivered for crucifixion. Cross-references: 26:2 → Exodus 12:11, Luke 22:15. Concordances: 26:2 → betrayed, crucified, passover."
    ],
    [
      "Matthew", 26, "26:12–13",
      "The woman's anointing prepares Jesus for burial and will be remembered wherever the gospel is preached throughout the world.",
      "Fulfilled",
      "Fulfilled and continuing",
      "Her act is recorded in the Gospels and proclaimed throughout worldwide Christianity. Cross-references: 26:12 → 2 Chronicles 16:14, Mark 14:8; 26:13 → 1 Samuel 2:30, Mark 13:10. Concordances: 26:12 → burial, ointment, poured; 26:13 → wheresoever, memorial, preached."
    ],
    [
      "Matthew", 26, "26:21–25",
      "One of the twelve disciples will betray Jesus.",
      "Fulfilled",
      "Fulfilled through Judas Iscariot",
      "Judas delivered Jesus to the authorities. Cross-references: 26:21 → Psalms 55:12, Luke 22:21; 26:22 → Mark 14:19, John 13:22; 26:23 → Psalms 41:9, Luke 22:21; 26:24 → Genesis 3:15, Mark 9:12; 26:25 → 2 Kings 5:25, Luke 22:70. Concordances: 26:21 → betray, verily, eat; 26:22 → sorrowful, exceeding, began; 26:23 → dippeth, dish, betray; 26:24 → betrayed, woe, goeth; 26:25 → betrayed, judas, master."
    ],
    [
      "Matthew", 26, "26:31",
      "Zechariah's prophecy that the shepherd will be struck and the sheep scattered will be fulfilled that night.",
      "Fulfilled",
      "Fulfilled",
      "Jesus was arrested, and his disciples fled. Cross-references: 26:31 → Psalms 69:20, Mark 14:27. Concordances: 26:31 → offended, shepherd, scattered."
    ],
    [
      "Matthew", 26, "26:32",
      "After rising, Jesus will go before his disciples into Galilee.",
      "Fulfilled",
      "Fulfilled",
      "The risen Jesus met the disciples in Galilee in Matthew 28:16–20. Cross-references: 26:32 → Mark 9:9, Luke 18:33. Concordances: 26:32 → risen, galilee, again."
    ],
    [
      "Matthew", 26, "26:34",
      "Peter will deny Jesus three times before the cock crows.",
      "Fulfilled",
      "Fulfilled exactly",
      "Peter denied Jesus three times in Matthew 26:69–75. Cross-references: 26:34 → Mark 14:30, Luke 22:34. Concordances: 26:34 → crow, cock, thrice."
    ],
    [
      "Matthew", 26, "26:54–56",
      "The Scriptures concerning the Messiah's arrest and suffering must be fulfilled.",
      "Fulfilled",
      "Fulfilled in Christ's passion",
      "Jesus submitted to arrest, and the disciples fled as the prophetic Scriptures anticipated. Cross-references: 26:54 → Psalms 22:1, Luke 24:25; 26:55 → Mark 12:35, John 18:20; 26:56 → Genesis 3:15, John 16:32. Concordances: 26:54 → scriptures, fulfilled, must; 26:55 → multitudes, swords, teaching; 26:56 → scriptures, forsook, fulfilled."
    ],
    [
      "Matthew", 26, "26:64",
      "Jesus' judges will afterward see the Son of man at God's right hand and coming in the clouds.",
      "Partial / ongoing",
      "Exaltation fulfilled; cloud-coming interpretation disputed",
      "Jesus was raised and exalted to God's right hand. The cloud-coming may include vindication through Jerusalem's judgment and ultimately his visible return. Cross-references: 26:64 → Psalms 110:1, Mark 14:62. Concordances: 26:64 → hereafter, sitting, clouds."
    ],
    [
      "Matthew", 27, "27:9–10",
      "Judas's thirty pieces of silver and the potter's field fulfill prophetic Scripture.",
      "Fulfilled",
      "Fulfilled; citation attribution and composition disputed",
      "The event closely reflects Zechariah 11:12–13 and themes from Jeremiah 19 and 32. Matthew attributes the composite citation to Jeremiah. Cross-references: 27:9 → Zechariah 11:12, Exodus 21:32; 27:10 → Zechariah 11:13, Psalms 2:9. Concordances: 27:9 → jeremy, valued, value; 27:10 → potter, appointed, field."
    ],
    [
      "Matthew", 27, "27:35",
      "The division of Jesus' garments and casting of lots fulfill prophetic Scripture.",
      "Fulfilled",
      "Fulfilled",
      "The soldiers divided Jesus' garments, corresponding to Psalm 22:18. The KJV includes an explicit fulfillment clause. Cross-references: 27:35 → Psalms 22:16, Mark 15:24. Concordances: 27:35 → vesture, parted, casting."
    ],
    [
      "Matthew", 27, "27:62–66",
      "Jesus' enemies remember his prediction that he would rise after three days.",
      "Fulfilled",
      "Prediction fulfilled despite efforts to secure the tomb",
      "Jesus rose on the third day. Cross-references: 27:62 → Psalms 2:1, Acts 4:27; 27:63 → Mark 8:31, Luke 9:22; 27:64 → Matthew 12:45, Matthew 28:13; 27:65 → Psalms 76:10, Proverbs 21:30; 27:66 → Joshua 10:18, 2 Timothy 2:19. Concordances: 27:62 → preparation, next, pilate; 27:63 → deceiver, sir, alive; 27:64 → error, steal, worse; 27:65 → sure, pilate, watch; 27:66 → sealing, setting, sure."
    ],
    [
      "Matthew", 28, "28:5–7",
      "The angel announces that Jesus has risen as he said and will go before the disciples into Galilee.",
      "Fulfilled",
      "Fulfilled",
      "The tomb was empty, and Jesus met the disciples in Galilee. Cross-references: 28:5 → Isaiah 35:4, Mark 16:6; 28:6 → Mark 8:31, Luke 24:6; 28:7 → Isaiah 44:8, Mark 14:28. Concordances: 28:5 → crucified, women, angel; 28:6 → risen, here, lay; 28:7 → quickly, risen, galilee."
    ],
    [
      "Matthew", 28, "28:10, 16–20",
      "Jesus directs the disciples to Galilee and commissions them to make disciples of all nations.",
      "Partial / ongoing",
      "Galilee meeting fulfilled; worldwide mission ongoing",
      "The meeting occurred, and the gospel has spread among nations across the world. Cross-references: 28:10 → Judges 10:16, Mark 16:7; 28:16 → Mark 16:14, John 6:70; 28:17 → Psalms 2:12, John 5:23; 28:18 → Psalms 2:6, Luke 1:32; 28:19 → Psalms 22:27, Mark 16:15; 28:20 → Exodus 3:12, Mark 16:20. Concordances: 28:10 → galilee, afraid, tell; 28:16 → eleven, galilee, appointed; 28:17 → doubted, worshipped, some; 28:18 → power, given, heaven; 28:19 → baptizing, teach, ghost; 28:20 → alway, teaching, observe."
    ],
    [
      "Matthew", 28, "28:20",
      "Jesus promises to remain with his disciples always, even unto the end of the world.",
      "Ongoing",
      "Ongoing until the consummation",
      "Christ's presence continues through the Holy Ghost and his covenant relationship with the church. Cross-references: 28:20 → Exodus 3:12, Mark 16:20. Concordances: 28:20 → alway, teaching, observe."
    ],
    [
      "Mark", 1, "1:2–3",
      "John the Baptist fulfills the prophecies of the messenger and wilderness voice preparing the Lord's way.",
      "Fulfilled",
      "Fulfilled",
      "Mark combines language from Malachi 3:1 and Isaiah 40:3 and applies it to John. Cross-references: 1:2 → Psalms 40:7, Matthew 2:5; 1:3 → Isaiah 40:3, Matthew 3:3. Concordances: 1:2 → messenger, prepare, send; 1:3 → straight, crying, paths."
    ],
    [
      "Mark", 1, "1:7–8",
      "The mightier one following John will baptize with the Holy Ghost.",
      "Fulfilled",
      "Fulfilled beginning at Pentecost",
      "Jesus poured out the Holy Ghost upon his followers in Acts 2. Cross-references: 1:7 → Matthew 3:11, Luke 3:16; 1:8 → Isaiah 32:15, Matthew 3:11. Concordances: 1:7 → unloose, latchet, stoop; 1:8 → baptize, baptized, indeed."
    ],
    [
      "Mark", 1, "1:14–15",
      "The appointed time is fulfilled and God's kingdom has drawn near.",
      "Partial / ongoing",
      "Kingdom inaugurated; complete manifestation future",
      "Jesus inaugurated the kingdom through his ministry, death, resurrection and exaltation. Cross-references: 1:14 → Isaiah 61:1, Matthew 4:12; 1:15 → Daniel 2:44, Matthew 3:2. Concordances: 1:14 → preaching, galilee, prison; 1:15 → repent, fulfilled, gospel."
    ],
    [
      "Mark", 1, "1:17",
      "Jesus will make Simon and Andrew fishers of men.",
      "Fulfilled",
      "Fulfilled through apostolic ministry",
      "The apostles became witnesses who brought many people to faith. Cross-references: 1:17 → Ezekiel 47:10, Matthew 4:19. Concordances: 1:17 → fishers, become, jesus."
    ],
    [
      "Mark", 2, "2:20",
      "The bridegroom will be taken away, after which the disciples will fast.",
      "Fulfilled",
      "Fulfilled in Jesus' death and departure",
      "Christ was taken from the disciples, and fasting became part of church practice. Cross-references: 2:20 → Isaiah 54:5, Matthew 26:31. Concordances: 2:20 → bridegroom, fast, taken."
    ],
    [
      "Mark", 3, "3:22–30",
      "Those who blaspheme the Holy Ghost by knowingly attributing his work to evil face unforgiven guilt.",
      "Conditional",
      "Ongoing warning with final consequences",
      "The warning was first directed to leaders who called Christ's Spirit-empowered work satanic. Cross-references: 3:22 → Psalms 22:6, Matthew 9:34; 3:23 → Psalms 49:4, Matthew 13:34; 3:24 → Isaiah 9:20, John 17:21; 3:25 → Genesis 13:7, Galatians 5:15; 3:26 → Matthew 12:26, Luke 11:18; 3:27 → Genesis 3:15, John 12:31; 3:28 → Matthew 12:31, Luke 12:10; 3:29 → Matthew 12:31, Luke 12:10; 3:30 → John 10:20, Mark 3:22. Concordances: 3:22 → beelzebub, casteth, devils; 3:23 → parables, satan, can; 3:24 → itself, divided, cannot; 3:25 → itself, divided, cannot; 3:26 → satan, divided, rise; 3:27 → goods, bind, except; 3:28 → blasphemies, blaspheme, soever; 3:29 → danger, forgiveness, blaspheme; 3:30 → unclean, spirit, because."
    ],
    [
      "Mark", 4, "4:10–12",
      "Isaiah's judicial-blindness prophecy is applied to hearers who receive parables without understanding.",
      "Fulfilled",
      "Fulfilled in Jesus' generation",
      "The spiritually resistant heard Jesus but did not receive the kingdom's mystery. Cross-references: 4:10 → Proverbs 13:20, Matthew 13:10; 4:11 → Matthew 13:11, Luke 8:10; 4:12 → Isaiah 6:9, Matthew 13:14. Concordances: 4:10 → parable, alone, asked; 4:11 → parables, mystery, kingdom; 4:12 → converted, perceive, hearing."
    ],
    [
      "Mark", 4, "4:21–25",
      "What is hidden will ultimately be disclosed, and people will receive according to how they hear.",
      "Ongoing",
      "Revelation occurring; complete disclosure future",
      "Christ's formerly hidden kingdom message was publicly proclaimed, while final judgment will disclose all things. Cross-references: 4:21 → Isaiah 60:1, Luke 8:16; 4:22 → Psalms 78:2, Matthew 10:26; 4:23 → Revelation 2:7, Matthew 11:15; 4:24 → Isaiah 55:3, Luke 6:37; 4:25 → Matthew 13:12, Luke 8:18. Concordances: 4:21 → bushel, candle, candlestick; 4:22 → manifested, secret, abroad; 4:23 → ears, hear, any; 4:24 → mete, measured, measure; 4:25 → taken, given, even."
    ],
    [
      "Mark", 4, "4:26–29",
      "God's kingdom will grow through an often-unseen process until the harvest arrives.",
      "Partial / ongoing",
      "Kingdom growth underway; harvest future",
      "The gospel has grown across the world. The harvest symbolizes consummation and judgment. Cross-references: 4:26 → Isaiah 32:20, Matthew 3:2; 4:27 → Ecclesiastes 8:17, 1 Corinthians 15:37; 4:28 → Isaiah 61:11, Matthew 13:26; 4:29 → Joel 3:13, Matthew 13:30. Concordances: 4:26 → ground, seed, kingdom; 4:27 → spring, grow, sleep; 4:28 → blade, herself, bringeth; 4:29 → sickle, putteth, harvest."
    ],
    [
      "Mark", 4, "4:30–32",
      "The kingdom will grow from a tiny beginning into something large enough to shelter many.",
      "Fulfilled",
      "Fulfilled and continuing",
      "The small apostolic movement developed into a worldwide faith. Cross-references: 4:30 → Lamentations 2:13, Matthew 13:24; 4:31 → Genesis 22:17, Matthew 13:31; 4:32 → Isaiah 11:9, Ezekiel 31:3. Concordances: 4:30 → comparison, compare, liken; 4:31 → mustard, seeds, grain; 4:32 → shooteth, groweth, becometh."
    ],
    [
      "Mark", 6, "6:10–11",
      "Communities rejecting the apostolic witness will face a judgment more tolerable for Sodom and Gomorrha.",
      "Future",
      "Final judgment future",
      "The warning concerns accountability for rejecting gospel revelation. Cross-references: 6:10 → Matthew 10:11, Luke 9:4; 6:11 → Ezekiel 16:48, Matthew 11:20. Concordances: 6:10 → soever, abide, depart; 6:11 → gomorrha, tolerable, shake."
    ],
    [
      "Mark", 7, "7:6–8",
      "Isaiah's prophecy about lip-service and distant hearts is fulfilled in hypocritical religious tradition.",
      "Fulfilled",
      "Fulfilled",
      "Jesus applies Isaiah 29:13 to leaders who displaced God's command with human tradition. Cross-references: 7:6 → Isaiah 29:13, Matthew 15:7; 7:7 → Isaiah 29:13, Matthew 15:9; 7:8 → Isaiah 1:12, Mark 7:3. Concordances: 7:6 → honoureth, hypocrites, esaias; 7:7 → doctrines, teaching, howbeit; 7:8 → cups, washing, tradition."
    ],
    [
      "Mark", 8, "8:31",
      "The Son of man must suffer, be rejected, be killed and rise after three days.",
      "Fulfilled",
      "Fulfilled",
      "Jesus was rejected, crucified and raised. Cross-references: 8:31 → Psalms 118:22, Matthew 12:40. Concordances: 8:31 → rejected, killed, scribes."
    ],
    [
      "Mark", 8, "8:34–38",
      "Those ashamed of Jesus will experience his shame when he comes in his Father's glory with angels.",
      "Future",
      "Final fulfillment future",
      "The prophecy concerns Christ's return and judgment. Cross-references: 8:34 → Numbers 14:24, Matthew 7:13; 8:35 → Esther 4:11, Matthew 5:10; 8:36 → Malachi 3:14, Revelation 18:7; 8:37 → Psalms 49:7, 1 Peter 1:18; 8:38 → Daniel 7:10, Matthew 10:32. Concordances: 8:34 → deny, cross, follow; 8:35 → lose, gospel, sake; 8:36 → lose, gain, profit; 8:37 → exchange, soul, give; 8:38 → adulterous, sinful, generation."
    ],
    [
      "Mark", 9, "9:1",
      "Some standing with Jesus will see God's kingdom come with power before they die.",
      "Disputed",
      "Transfiguration, resurrection, Pentecost or AD 70 interpretations",
      "The Transfiguration immediately follows and gives three disciples a preview of kingdom glory. Cross-references: 9:1 → Matthew 16:28, Luke 2:26. Concordances: 9:1 → taste, verily, here."
    ],
    [
      "Mark", 9, "9:9",
      "The Son of man will rise from the dead.",
      "Fulfilled",
      "Fulfilled",
      "Jesus rose on the third day. Cross-references: 9:9 → Matthew 12:19, Luke 24:46. Concordances: 9:9 → charged, risen, mountain."
    ],
    [
      "Mark", 9, "9:11–13",
      "Elijah has come and suffered, and the Son of man will also suffer according to Scripture.",
      "Fulfilled",
      "Fulfilled in John the Baptist and Christ",
      "John performed the Elijah-like role and was killed; Jesus likewise suffered and died. Cross-references: 9:11 → Malachi 3:1, Matthew 11:14; 9:12 → Psalms 22:1, Matthew 3:1; 9:13 → Matthew 11:14, Luke 1:17. Concordances: 9:11 → elias, scribes, asked; 9:12 → restoreth, elias, nought; 9:13 → listed, elias, indeed."
    ],
    [
      "Mark", 9, "9:30–32",
      "Jesus will be delivered into human hands, killed and raised on the third day.",
      "Fulfilled",
      "Fulfilled",
      "The passion and resurrection narratives complete the prediction. Cross-references: 9:30 → Matthew 17:22, Luke 9:43; 9:31 → Matthew 16:21, Luke 9:44; 9:32 → Luke 9:45, John 12:16. Concordances: 9:30 → galilee, thence, passed; 9:31 → killed, taught, kill; 9:32 → understood, ask, afraid."
    ],
    [
      "Mark", 9, "9:42–48",
      "Those causing believers to stumble or refusing to abandon sin face severe and final judgment.",
      "Future",
      "Final fulfillment future",
      "Jesus uses Gehenna imagery to warn of irreversible judgment. Cross-references: 9:42 → Matthew 18:6, Luke 17:1; 9:43 → Deuteronomy 13:6, Matthew 3:12; 9:44 → Isaiah 33:14, Matthew 3:12; 9:45 → Matthew 18:8, Mark 9:43–44; 9:46 → Luke 16:24, Mark 9:44; 9:47 → Genesis 3:6, Matthew 18:9; 9:48 → Isaiah 66:24, Matthew 25:41. Concordances: 9:42 → millstone, offend, hanged; 9:43 → maimed, quenched, offend; 9:44 → worm, quenched, dieth; 9:45 → halt, quenched, offend; 9:46 → worm, quenched, dieth; 9:47 → offend, pluck, hell; 9:48 → worm, quenched, dieth."
    ],
    [
      "Mark", 10, "10:29–31",
      "Those sacrificing for Christ and the gospel will receive multiplied blessing with persecutions and eternal life in the world to come.",
      "Partial / ongoing",
      "Present community and persecution fulfilled; eternal life future",
      "Christian fellowship supplies new spiritual family, while believers also experience persecution. Cross-references: 10:29 → Genesis 12:1, Matthew 5:10; 10:30 → Malachi 3:10, Matthew 5:11; 10:31 → Matthew 8:11, Luke 7:29. Concordances: 10:29 → sisters, lands, gospel; 10:30 → persecutions, hundredfold, mothers; 10:31 → last, first, many."
    ],
    [
      "Mark", 10, "10:32–34",
      "Jesus will be condemned by Jewish leaders, delivered to Gentiles, mocked, scourged, killed and raised on the third day.",
      "Fulfilled",
      "Fulfilled in detail",
      "Mark 14–16 records each major element. Cross-references: 10:32 → Zechariah 3:8, Matthew 13:11; 10:33 → Matthew 16:21, Luke 9:22; 10:34 → Psalms 16:10, Matthew 12:39. Concordances: 10:32 → happen, amazed, going; 10:33 → condemn, scribes, gentiles; 10:34 → spit, mock, scourge."
    ],
    [
      "Mark", 10, "10:38–40",
      "James and John will share Christ's cup and baptism of suffering.",
      "Fulfilled",
      "Fulfilled through persecution and martyrdom",
      "James was executed in Acts 12:2, and John suffered for Christ. Cross-references: 10:38 → Psalms 75:8, Luke 12:50; 10:39 → John 13:37, Acts 12:2; 10:40 → Matthew 20:23, Hebrews 11:16. Concordances: 10:38 → baptism, baptized, cup; 10:39 → baptism, withal, baptized; 10:40 → prepared, sit, right."
    ],
    [
      "Mark", 10, "10:45",
      "The Son of man will give his life as a ransom for many.",
      "Fulfilled",
      "Fulfilled in Christ's death",
      "Jesus' sacrificial death accomplished redemption. Cross-references: 10:45 → Isaiah 53:10, Matthew 20:28. Concordances: 10:45 → ransom, ministered, minister."
    ],
    [
      "Mark", 11, "11:1–6",
      "The disciples will find a tied colt and will be allowed to take it when they explain that the Lord needs it.",
      "Fulfilled",
      "Fulfilled exactly",
      "The disciples found the colt and received permission as Jesus had said. Cross-references: 11:1 → Zechariah 14:4, Luke 19:29; 11:2 → Luke 19:30, Matthew 21:2; 11:3 → 1 Chronicles 29:12, Acts 1:24; 11:4 → Matthew 21:6, Luke 19:32; 11:5 → Matthew 21:2–3, Luke 19:33; 11:6 → Matthew 21:6, Luke 19:34. Concordances: 11:1 → bethphage, bethany, olives; 11:2 → tied, village, colt; 11:3 → straightway, need, hither; 11:4 → tied, colt, loose; 11:5 → loosing, colt, certain; 11:6 → commanded, jesus, let."
    ],
    [
      "Mark", 11, "11:12–14, 20–21",
      "The fruitless fig tree will never produce fruit again.",
      "Fulfilled",
      "Fulfilled",
      "The disciples later saw that the tree had withered from the roots. Cross-references: 11:12 → Matthew 21:18, John 19:28; 11:13 → Isaiah 5:7, Matthew 21:19; 11:14 → Deuteronomy 11:26, Matthew 3:10; 11:20 → Isaiah 5:4, Matthew 15:13; 11:21 → Zechariah 5:3, Matthew 25:41. Concordances: 11:12 → bethany, hungry, morrow; 11:13 → haply, leaves, figs; 11:14 → hereafter, fruit, disciples; 11:20 → roots, dried, fig; 11:21 → cursedst, calling, withered."
    ],
    [
      "Mark", 11, "11:22–24",
      "Faith-filled prayer will receive extraordinary answers, illustrated by moving a mountain.",
      "Conditional",
      "Ongoing prayer promise",
      "The promise operates under genuine trust in God and conformity to his will. Cross-references: 11:22 → Isaiah 7:9, John 14:1; 11:23 → Psalms 37:4, Matthew 21:21; 11:24 → Matthew 7:7, John 14:13. Concordances: 11:22 → answering, faith, jesus; 11:23 → doubt, removed, verily; 11:24 → soever, desire, believe."
    ],
    [
      "Mark", 12, "12:1–12",
      "The vineyard tenants will kill the beloved son and afterward be destroyed, while the rejected stone becomes the cornerstone.",
      "Fulfilled",
      "Fulfilled in Christ's death, resurrection and judgment on corrupt leadership",
      "Jesus was killed and exalted, and Jerusalem's rebellious establishment was judged. Cross-references: 12:1 → Isaiah 5:1, Matthew 13:10; 12:2 → Zechariah 1:3, Matthew 21:34; 12:3 → Jeremiah 29:26, Matthew 23:34; 12:4 → 1 Chronicles 19:4, Psalms 68:21; 12:5 → Nehemiah 9:30, Matthew 5:12; 12:6 → Genesis 37:11, Matthew 1:23; 12:7 → Genesis 3:15, Matthew 2:3; 12:8 → Matthew 21:33, Luke 20:15; 12:9 → Leviticus 26:15, Matthew 3:9; 12:10 → Psalms 118:22, Matthew 21:42; 12:11 → Numbers 23:23, Acts 2:32; 12:12 → 2 Samuel 12:7, Matthew 21:26. Concordances: 12:1 → winefat, hedge, parables; 12:2 → husbandmen, season, vineyard; 12:3 → beat, caught, empty; 12:4 → handled, shamefully, wounded; 12:5 → beating, killing, killed; 12:6 → wellbeloved, reverence, last; 12:7 → heir, husbandmen, kill; 12:8 → vineyard, killed, cast; 12:9 → husbandmen, vineyard, others; 12:10 → builders, rejected, scripture; 12:11 → marvellous, doing, eyes; 12:12 → parable, feared, sought."
    ],
    [
      "Mark", 12, "12:24–27",
      "The dead will rise and live in a transformed condition in which earthly marriage no longer continues.",
      "Future",
      "Future resurrection",
      "The general resurrection remains future. Cross-references: 12:24 → Genesis 18:14, Matthew 22:29; 12:25 → Matthew 22:30, Luke 20:35; 12:26 → Genesis 17:7, Matthew 22:31; 12:27 → Proverbs 19:27, Romans 4:17. Concordances: 12:24 → scriptures, err, answering; 12:25 → marriage, marry, angels; 12:26 → bush, touching, read; 12:27 → err, greatly, living."
    ],
    [
      "Mark", 12, "12:35–37",
      "Psalm 110 reveals that the Messiah is both David's son and David's Lord.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus descends from David yet possesses exalted divine authority. Cross-references: 12:35 → Matthew 22:41, Luke 20:41; 12:36 → 2 Samuel 23:2, Matthew 22:43; 12:37 → Matthew 1:23, James 2:5. Concordances: 12:35 → scribes, taught, temple; 12:36 → footstool, ghost, sit; 12:37 → gladly, common, calleth."
    ],
    [
      "Mark", 13, "13:1–2",
      "The Jerusalem temple will be thrown down.",
      "Fulfilled",
      "Fulfilled in AD 70",
      "Roman forces destroyed the second temple. Cross-references: 13:1 → Jeremiah 51:61, Matthew 24:1; 13:2 → 1 Kings 9:7, Matthew 24:2. Concordances: 13:1 → buildings, here, stones; 13:2 → buildings, thrown, answering."
    ],
    [
      "Mark", 13, "13:5–8",
      "False Christs, wars, earthquakes, famines and troubles will occur before the end.",
      "Ongoing",
      "Fulfilled repeatedly and continuing",
      "These conditions began in the apostolic era and have continued. Cross-references: 13:5 → Jeremiah 29:8, Matthew 24:4; 13:6 → Jeremiah 14:14, Matthew 24:5; 13:7 → Jeremiah 51:46, Matthew 18:7; 13:8 → 2 Chronicles 15:6, Matthew 24:8. Concordances: 13:5 → deceive, answering, heed; 13:6 → deceive, many, christ; 13:7 → rumours, wars, needs; 13:8 → earthquakes, famines, beginnings."
    ],
    [
      "Mark", 13, "13:9–13",
      "The disciples will be arrested, beaten and brought before rulers; the Holy Ghost will enable testimony, and the gospel will be preached among all nations.",
      "Partial / ongoing",
      "Fulfilled in Acts and continuing",
      "Acts records trials and Spirit-enabled witness. Worldwide gospel proclamation remains ongoing. Cross-references: 13:9 → Matthew 10:17, Luke 21:16; 13:10 → Matthew 24:14, Romans 10:18; 13:11 → 2 Samuel 23:2, Matthew 10:17; 13:12 → Ezekiel 38:21, Matthew 10:21; 13:13 → Daniel 12:12, Matthew 5:11. Concordances: 13:9 → councils, synagogues, beaten; 13:10 → published, gospel, must; 13:11 → premeditate, beforehand, lead; 13:12 → betray, parents, rise; 13:13 → endure, hated, saved."
    ],
    [
      "Mark", 13, "13:14–23",
      "The abomination of desolation will bring severe affliction and deceptive Messianic claims.",
      "Disputed",
      "AD 70 and future-tribulation interpretations differ",
      "Jerusalem's Roman destruction provides historical fulfillment, while many expect an additional final crisis. Cross-references: 13:14 → Ezekiel 44:9, Matthew 24:15; 13:15 → Genesis 19:22, Matthew 24:16; 13:16 → Matthew 24:18, Luke 17:31; 13:17 → Deuteronomy 28:56, Matthew 24:19; 13:18 → Matthew 24:20, Luke 21:23; 13:19 → Deuteronomy 28:59, Matthew 24:21; 13:20 → Isaiah 1:9, Matthew 24:22; 13:21 → Deuteronomy 13:1, Matthew 24:5; 13:22 → Matthew 7:15, John 10:27; 13:23 → Isaiah 44:7, Matthew 7:15. Concordances: 13:14 → readeth, judaea, desolation; 13:15 → housetop, enter, therein; 13:16 → garment, back, field; 13:17 → suck, woe, child; 13:18 → flight, winter, pray; 13:19 → creation, created, affliction; 13:20 → shortened, elect, except; 13:21 → believe, here, lo; 13:22 → christs, seduce, possible; 13:23 → foretold, heed, take."
    ],
    [
      "Mark", 13, "13:24–27",
      "Cosmic signs will accompany the Son of man's coming and the gathering of his elect.",
      "Future",
      "Future under the usual interpretation",
      "Some apply portions symbolically to AD 70, but the worldwide gathering is generally connected with Christ's return. Cross-references: 13:24 → Isaiah 13:10, Matthew 24:29; 13:25 → Isaiah 34:4, Revelation 6:13; 13:26 → Daniel 7:9, Matthew 16:27; 13:27 → Genesis 49:10, Matthew 12:42. Concordances: 13:24 → darkened, tribulation, moon; 13:25 → powers, shaken, stars; 13:26 → clouds, coming, power; 13:27 → elect, winds, uttermost."
    ],
    [
      "Mark", 13, "13:28–31",
      "The signs will indicate nearness, and Jesus says that this generation will not pass until all these things occur.",
      "Disputed",
      "Meaning of “generation” disputed",
      "Proposed meanings include Jesus' contemporaries, the Jewish people or the final generation seeing the signs. Cross-references: 13:28 → Matthew 24:32, Luke 21:29; 13:29 → Ezekiel 7:10, Hebrews 10:25; 13:30 → Matthew 16:28, Luke 21:32; 13:31 → Numbers 23:19, Matthew 5:18. Concordances: 13:28 → leaves, summer, putteth; 13:29 → doors, nigh, manner; 13:30 → generation, verily, till; 13:31 → words, heaven, pass."
    ],
    [
      "Mark", 13, "13:32–37",
      "No human knows the hour of Christ's return, so every disciple must remain watchful.",
      "Future",
      "Future",
      "The command remains in force because the appointed time has not been revealed. Cross-references: 13:32 → Matthew 24:36, 1 Thessalonians 5:1; 13:33 → Matthew 24:42, Luke 12:40; 13:34 → Ezekiel 3:17, Matthew 16:19; 13:35 → Matthew 24:42, Mark 13:33; 13:36 → Isaiah 56:10, Matthew 24:48; 13:37 → Luke 12:41, Mark 13:33. Concordances: 13:32 → hour, angels, knoweth; 13:33 → watch, heed, pray; 13:34 → porter, taking, authority; 13:35 → cockcrowing, midnight, watch; 13:36 → sleeping, suddenly, coming; 13:37 → watch, what, say."
    ],
    [
      "Mark", 14, "14:8–9",
      "The woman's anointing will be remembered wherever the gospel is preached throughout the world.",
      "Fulfilled",
      "Fulfilled and continuing",
      "Her act is recorded in Scripture and proclaimed globally. Cross-references: 14:8 → 1 Chronicles 28:2, John 12:7; 14:9 → Zechariah 6:14, Matthew 24:14. Concordances: 14:8 → aforehand, burying, anoint; 14:9 → wheresoever, memorial, preached."
    ],
    [
      "Mark", 14, "14:13–16",
      "The disciples will meet a man carrying water who will lead them to a prepared upper room.",
      "Fulfilled",
      "Fulfilled exactly",
      "The disciples found the room as Jesus had said. Cross-references: 14:13 → Luke 19:30, Hebrews 5:9; 14:14 → Revelation 3:20, John 11:28; 14:15 → 2 Chronicles 6:30, 2 Timothy 2:19; 14:16 → Ezekiel 12:7, Luke 22:35. Concordances: 14:13 → pitcher, sendeth, bearing; 14:14 → guestchamber, goodman, wheresoever; 14:15 → furnished, large, upper; 14:16 → passover, ready, disciples."
    ],
    [
      "Mark", 14, "14:18–21",
      "One of the twelve eating with Jesus will betray him.",
      "Fulfilled",
      "Fulfilled through Judas",
      "Judas led the arresting group to Jesus. Cross-references: 14:18 → Psalms 41:9, Matthew 5:18; 14:19 → Matthew 26:22, Luke 22:21; 14:20 → Matthew 26:23, John 6:71; 14:21 → Genesis 3:15, Matthew 18:6. Concordances: 14:18 → betray, eateth, verily; 14:19 → sorrowful, began, another; 14:20 → dippeth, dish, twelve; 14:21 → betrayed, indeed, never."
    ],
    [
      "Mark", 14, "14:27",
      "The shepherd will be struck and the sheep scattered.",
      "Fulfilled",
      "Fulfilled",
      "Jesus was arrested, and the disciples fled, fulfilling Zechariah 13:7. Cross-references: 14:27 → Zechariah 13:7, Matthew 26:31. Concordances: 14:27 → offended, shepherd, scattered."
    ],
    [
      "Mark", 14, "14:28",
      "After rising, Jesus will go before the disciples into Galilee.",
      "Fulfilled",
      "Fulfilled",
      "The resurrection message directed the disciples toward Galilee. Cross-references: 14:28 → Matthew 16:21, 1 Corinthians 15:4. Concordances: 14:28 → risen, galilee, after."
    ],
    [
      "Mark", 14, "14:30",
      "Peter will deny Jesus three times before the cock crows twice.",
      "Fulfilled",
      "Fulfilled exactly",
      "Mark 14:66–72 records the three denials and the cock crowing. Cross-references: 14:30 → Genesis 1:5, Matthew 26:69. Concordances: 14:30 → crow, cock, thrice."
    ],
    [
      "Mark", 14, "14:49",
      "The Scriptures concerning Jesus' arrest and suffering will be fulfilled.",
      "Fulfilled",
      "Fulfilled in the passion",
      "Jesus submitted to arrest and the disciples deserted him. Cross-references: 14:49 → Psalms 22:1, Matthew 1:22. Concordances: 14:49 → scriptures, teaching, daily."
    ],
    [
      "Mark", 14, "14:62",
      "Jesus' judges will see the Son of man at God's right hand and coming in heaven's clouds.",
      "Partial / ongoing",
      "Exaltation fulfilled; public coming future",
      "Jesus was raised and exalted. His final visible coming remains future. Cross-references: 14:62 → Psalms 110:1, Matthew 24:30. Concordances: 14:62 → sitting, clouds, coming."
    ],
    [
      "Mark", 15, "15:28",
      "Jesus being numbered with transgressors fulfills Scripture.",
      "Fulfilled",
      "Fulfilled",
      "Jesus was crucified between criminals, fulfilling Isaiah 53:12. Mark 15:28 appears in the KJV, though it is absent from several early manuscripts. Cross-references: 15:28 → Isaiah 53:12, Luke 22:37. Concordances: 15:28 → transgressors, scripture, fulfilled."
    ],
    [
      "Mark", 16, "16:6–7",
      "Jesus has risen and will meet his disciples in Galilee as he promised.",
      "Fulfilled",
      "Fulfilled",
      "The empty tomb and resurrection appearances confirm the announcement. Cross-references: 16:6 → Psalms 71:20, Matthew 12:40; 16:7 → Matthew 26:32, John 21:1. Concordances: 16:6 → affrighted, nazareth, crucified; 16:7 → galilee, goeth, peter."
    ],
    [
      "Mark", 16, "16:15–16",
      "The gospel will be preached to every creature; believers are promised salvation, while unbelief brings condemnation.",
      "Partial / ongoing",
      "Worldwide mission ongoing; final salvation and condemnation future",
      "The gospel has spread globally, but the mission and final judgment are not yet complete. Cross-references: 16:15 → Psalms 22:27, Matthew 28:19; 16:16 → Matthew 28:19, John 3:15. Concordances: 16:15 → creature, preach, gospel; 16:16 → damned, believeth, baptized."
    ],
    [
      "Mark", 16, "16:17–20",
      "Signs will accompany believers, and the Lord will confirm the apostolic word.",
      "Fulfilled",
      "Fulfilled prominently in Acts; textual status disputed",
      "Acts records tongues, healings, exorcisms and Paul's survival after a serpent bite. Mark 16:9–20 is included in the KJV but absent from some early Greek manuscripts. Cross-references: 16:17 → John 14:12, Acts 2:33; 16:18 → Genesis 3:15, Luke 10:19; 16:19 → Psalms 110:1, Matthew 28:18; 16:20 → Hebrews 2:4, Acts 2:1. Concordances: 16:17 → tongues, devils, signs; 16:18 → deadly, serpents, recover; 16:19 → received, sat, spoken; 16:20 → confirming, working, following."
    ],
    [
      "Mark", 16, "16:19",
      "Jesus is received into heaven and seated at God's right hand.",
      "Fulfilled",
      "Fulfilled",
      "The verse records the fulfillment itself, consistent with Acts 1 and Psalm 110. Cross-references: 16:19 → Psalms 110:1, Matthew 28:18. Concordances: 16:19 → received, sat, spoken."
    ],
    [
      "Luke", 1, "1:13–17",
      "Elizabeth will bear John, who will be great before God, filled with the Holy Ghost and will prepare a people in Elijah's spirit and power.",
      "Fulfilled",
      "Fulfilled",
      "John was born, lived as a consecrated prophet and prepared Israel for Jesus. Cross-references: 1:13 → Genesis 17:19, Matthew 1:21; 1:14 → Genesis 21:6, Proverbs 15:20; 1:15 → Genesis 12:2, Matthew 11:9; 1:16 → Isaiah 40:3, Matthew 3:1; 1:17 → 1 Kings 17:1, Matthew 3:7. Concordances: 1:13 → elisabeth, zacharias, prayer; 1:14 → birth, gladness, joy; 1:15 → womb, ghost, filled; 1:16 → turn, many, children; 1:17 → disobedient, elias, just."
    ],
    [
      "Luke", 1, "1:18–20",
      "Zacharias will be unable to speak until John's birth because he doubted the angel's words.",
      "Fulfilled",
      "Fulfilled exactly",
      "Zacharias became mute and recovered speech when John was named. Cross-references: 1:18 → 2 Kings 7:2, Romans 4:19; 1:19 → Daniel 8:16, Hebrews 4:14; 1:20 → Genesis 18:10, Mark 16:14. Concordances: 1:18 → zacharias, stricken, whereby; 1:19 → gabriel, answering, tidings; 1:20 → believest, performed, dumb."
    ],
    [
      "Luke", 1, "1:30–33",
      "Mary will bear Jesus, who will be called the Son of the Highest, receive David's throne and reign for ever.",
      "Partial / ongoing",
      "Birth and heavenly enthronement fulfilled; complete visible reign future",
      "Jesus was born to Mary, raised and exalted as David's heir. His kingdom is everlasting, though universal visible rule remains future. Cross-references: 1:30 → Isaiah 41:10, Matthew 28:5; 1:31 → Isaiah 7:14, Matthew 1:21; 1:32 → 2 Samuel 7:11, Matthew 3:11; 1:33 → 2 Samuel 7:16, Matthew 28:18. Concordances: 1:30 → mary, favour, angel; 1:31 → conceive, womb, call; 1:32 → highest, throne, called; 1:33 → reign, end, kingdom."
    ],
    [
      "Luke", 1, "1:34–35",
      "Jesus will be conceived through the Holy Ghost and called the Son of God.",
      "Fulfilled",
      "Fulfilled",
      "Luke records Mary's virginal conception and Jesus' birth. Cross-references: 1:34 → Judges 13:8, Acts 9:6; 1:35 → Psalms 2:7, Matthew 1:20. Concordances: 1:34 → mary, seeing, angel; 1:35 → overshadow, highest, ghost."
    ],
    [
      "Luke", 1, "1:36–37",
      "Elizabeth has conceived a son in her old age despite her former barrenness.",
      "Fulfilled",
      "Fulfilled",
      "John was born to Elizabeth. Cross-references: 1:36 → Genesis 21:2, Hebrews 11:11; 1:37 → Genesis 18:14, Philippians 3:21. Concordances: 1:36 → cousin, elisabeth, barren; 1:37 → impossible, nothing, god."
    ],
    [
      "Luke", 1, "1:45",
      "The things spoken to Mary by the Lord will be performed.",
      "Fulfilled",
      "Fulfilled in Jesus' birth and ministry",
      "Mary conceived and bore the promised Messiah. Cross-references: 1:45 → 1 Kings 17:16, John 20:29. Concordances: 1:45 → performance, believed, told."
    ],
    [
      "Luke", 1, "1:46–55",
      "Mary declares that future generations will call her blessed and that God is fulfilling covenant mercy promised to Abraham.",
      "Partial / ongoing",
      "Mary's recognition fulfilled; Abrahamic blessing ongoing",
      "Christians throughout history have called Mary blessed. Salvation through her son extends Abrahamic blessing to the nations. Cross-references: 1:46 → Isaiah 24:15, 1 Peter 1:8; 1:47 → Isaiah 12:2, Titus 2:13; 1:48 → 2 Samuel 7:8, James 2:5; 1:49 → Isaiah 1:24, Revelation 4:8; 1:50 → Genesis 17:7, Revelation 19:5; 1:51 → Genesis 8:21, 1 Peter 5:5; 1:52 → Ezekiel 17:24, James 4:10; 1:53 → Ezekiel 34:29, Matthew 5:6; 1:54 → Isaiah 44:21, Jeremiah 31:3; 1:55 → Genesis 12:3, Galatians 3:16. Concordances: 1:46 → magnify, mary, doth; 1:47 → saviour, rejoiced, spirit; 1:48 → handmaiden, regarded, estate; 1:49 → mighty, done, holy; 1:50 → generation, mercy, fear; 1:51 → imagination, proud, arm; 1:52 → degree, seats, low; 1:53 → hungry, empty, rich; 1:54 → holpen, remembrance, mercy; 1:55 → abraham, seed, ever."
    ],
    [
      "Luke", 1, "1:67–75",
      "God is raising salvation in David's house to deliver his people and fulfill the Abrahamic covenant.",
      "Partial / ongoing",
      "Messianic salvation fulfilled in Christ; complete deliverance future",
      "Jesus brought forgiveness and spiritual redemption. Final freedom from all enemies awaits his completed kingdom. Cross-references: 1:67 → 2 Samuel 23:2, 2 Peter 1:21; 1:68 → Genesis 9:26, 1 Peter 1:3; 1:69 → 1 Samuel 2:10, Revelation 22:16; 1:70 → Genesis 3:15, Mark 12:36; 1:71 → Deuteronomy 33:29, 1 John 3:8; 1:72 → Genesis 12:3, Acts 3:25; 1:73 → Genesis 24:7, Hebrews 6:13; 1:74 → Isaiah 35:9, Hebrews 2:15; 1:75 → Jeremiah 31:33, Matthew 1:21. Concordances: 1:67 → zacharias, prophesied, ghost; 1:68 → visited, redeemed, blessed; 1:69 → horn, raised, salvation; 1:70 → since, began, prophets; 1:71 → hate, saved, enemies; 1:72 → perform, promised, remember; 1:73 → oath, sware, abraham; 1:74 → grant, serve, enemies; 1:75 → holiness, righteousness, life."
    ],
    [
      "Luke", 1, "1:76–79",
      "John will go before the Lord, prepare his ways and give knowledge of salvation and forgiveness.",
      "Fulfilled",
      "Fulfilled",
      "John prepared Israel through preaching repentance and identifying Jesus. Cross-references: 1:76 → Psalms 87:5, Matthew 3:3; 1:77 → Jeremiah 31:34, Mark 1:3; 1:78 → Numbers 24:17, John 3:16; 1:79 → Isaiah 9:2, Matthew 4:16. Concordances: 1:76 → highest, prepare, child; 1:77 → remission, salvation, sins; 1:78 → dayspring, visited, whereby; 1:79 → guide, shadow, sit."
    ],
    [
      "Luke", 2, "2:10–12",
      "A Savior, Christ the Lord, has been born in Bethlehem, and the shepherds will find him wrapped in swaddling clothes in a manger.",
      "Fulfilled",
      "Fulfilled immediately",
      "The shepherds found Mary, Joseph and the child exactly as announced. Cross-references: 2:10 → Genesis 12:3, Matthew 28:5; 2:11 → Genesis 3:15, Matthew 1:21; 2:12 → Exodus 3:12, 1 Samuel 2:34. Concordances: 2:10 → tidings, joy, angel; 2:11 → saviour, born, christ; 2:12 → swaddling, manger, babe."
    ],
    [
      "Luke", 2, "2:25–32",
      "Simeon will not die before seeing the Lord's Christ, who will be salvation and light for Jews and Gentiles.",
      "Fulfilled",
      "Personal sign fulfilled; worldwide mission ongoing",
      "Simeon saw Jesus in the temple. Jesus became a light to Gentiles through the gospel. Cross-references: 2:25 → Isaiah 25:9, Titus 2:11; 2:26 → Psalms 2:2, John 8:51; 2:27 → Jeremiah 32:11, Revelation 17:3; 2:28 → Psalms 32:11, Mark 9:36; 2:29 → Genesis 15:15, Revelation 14:13; 2:30 → Genesis 49:18, Acts 4:10; 2:31 → Psalms 96:10, Isaiah 42:1; 2:32 → Isaiah 4:2, Matthew 4:16. Concordances: 2:25 → waiting, devout, consolation; 2:26 → revealed, ghost, seen; 2:27 → custom, parents, temple; 2:28 → arms, blessed, took; 2:29 → lettest, depart, peace; 2:30 → salvation, seen, eyes; 2:31 → prepared, face, hast; 2:32 → lighten, gentiles, light."
    ],
    [
      "Luke", 2, "2:34–35",
      "Jesus will cause the fall and rising of many, be opposed as a sign and expose hearts; sorrow will pierce Mary's soul.",
      "Fulfilled",
      "Fulfilled and continuing",
      "Jesus divided Israel, exposed motives and was crucified while Mary witnessed his suffering. Cross-references: 2:34 → Genesis 14:19, Matthew 21:44; 2:35 → Deuteronomy 8:2, John 15:22. Concordances: 2:34 → rising, simeon, mary; 2:35 → pierce, revealed, thoughts."
    ],
    [
      "Luke", 3, "3:3–6",
      "John's wilderness ministry fulfills Isaiah's prophecy of preparing the Lord's way, and all flesh will see God's salvation.",
      "Partial / ongoing",
      "John's ministry fulfilled; worldwide salvation proclamation ongoing",
      "John prepared for Jesus, whose salvation has been proclaimed among nations. Cross-references: 3:3 → Matthew 3:11, Mark 1:4; 3:4 → Isaiah 40:3, Matthew 3:3; 3:5 → Isaiah 2:11, Hebrews 12:12; 3:6 → Isaiah 40:5, Mark 16:15. Concordances: 3:3 → remission, baptism, repentance; 3:4 → esaias, straight, crying; 3:5 → smooth, rough, crooked; 3:6 → salvation, flesh, see."
    ],
    [
      "Luke", 3, "3:7–17",
      "The coming Messiah will baptize with the Holy Ghost and fire and separate wheat from chaff.",
      "Partial / ongoing",
      "Spirit baptism fulfilled; final judgment future",
      "Pentecost fulfilled the Spirit outpouring. The complete separation and burning of chaff await judgment. Cross-references: 3:7 → Genesis 3:15, Matthew 3:7; 3:8 → Joshua 4:3, Matthew 8:11; 3:9 → Isaiah 10:33, Matthew 3:10; 3:10 → Acts 16:30, Luke 3:8; 3:11 → Isaiah 58:7, Matthew 25:40; 3:12 → Matthew 21:31, Luke 7:29; 3:13 → Isaiah 55:6, 1 Corinthians 6:10; 3:14 → Exodus 20:16, 1 Timothy 6:8; 3:15 → John 3:28, John 1:19; 3:16 → Isaiah 4:4, Matthew 3:11; 3:17 → Psalms 1:4, Matthew 3:12. Concordances: 3:7 → vipers, warned, baptized; 3:8 → repentance, begin, fruits; 3:9 → axe, hewn, root; 3:10 → asked, what, do; 3:11 → impart, answereth, coats; 3:12 → publicans, baptized, master; 3:13 → exact, appointed, than; 3:14 → demanded, accuse, content; 3:15 → mused, expectation, hearts; 3:16 → unloose, latchet, baptize; 3:17 → garner, unquenchable, fan."
    ],
    [
      "Luke", 4, "4:16–21",
      "Isaiah's prophecy of the Spirit-anointed preacher bringing good news, liberty and recovery of sight is fulfilled in Jesus.",
      "Fulfilled",
      "Explicitly declared fulfilled",
      "Jesus said, “This day is this scripture fulfilled in your ears.”. Cross-references: 4:16 → Matthew 2:23, John 18:20; 4:17 → Isaiah 61:1, Acts 7:42; 4:18 → Genesis 3:15, Matthew 4:16; 4:19 → Isaiah 61:2, 2 Corinthians 6:1; 4:20 → Matthew 26:55, John 8:2; 4:21 → Matthew 13:14, Acts 2:16. Concordances: 4:16 → custom, nazareth, synagogue; 4:17 → esaias, opened, book; 4:18 → recovering, brokenhearted, bruised; 4:19 → acceptable, preach, year; 4:20 → closed, fastened, synagogue; 4:21 → scripture, fulfilled, ears."
    ],
    [
      "Luke", 4, "4:23–27",
      "Jesus predicts rejection in his own country and compares his ministry to prophets who brought mercy to Gentiles.",
      "Fulfilled",
      "Fulfilled",
      "Nazareth rejected Jesus, while Gentiles increasingly received the gospel. Cross-references: 4:23 → Matthew 4:13, Mark 1:21; 4:24 → Matthew 13:57, Mark 6:4; 4:25 → 1 Kings 17:1, Ephesians 1:9; 4:26 → Obadiah 1:20, Matthew 11:21; 4:27 → Daniel 4:35, Matthew 12:4. Concordances: 4:23 → physician, capernaum, proverb; 4:24 → accepted, verily, country; 4:25 → widows, elias, months; 4:26 → sarepta, sidon, elias; 4:27 → eliseus, lepers, syrian."
    ],
    [
      "Luke", 4, "4:43",
      "Jesus declares that he was sent to preach God's kingdom to other cities.",
      "Fulfilled",
      "Fulfilled",
      "Jesus traveled through Galilee and Judaea preaching the kingdom. Cross-references: 4:43 → Isaiah 42:1, Mark 1:14. Concordances: 4:43 → preach, must, kingdom."
    ],
    [
      "Luke", 5, "5:4–7",
      "Jesus directs Simon to let down the nets for a catch.",
      "Fulfilled",
      "Fulfilled immediately",
      "The nets enclosed so many fish that they began to break. Cross-references: 5:4 → John 21:6, Matthew 17:27; 5:5 → 2 Kings 5:10, John 2:5; 5:6 → 2 Kings 4:3, John 21:6; 5:7 → Exodus 23:5, Acts 11:25. Concordances: 5:4 → launch, draught, nets; 5:5 → toiled, answering, net; 5:6 → inclosed, fishes, net; 5:7 → partners, beckoned, sink."
    ],
    [
      "Luke", 5, "5:10",
      "Simon Peter will henceforth catch people.",
      "Fulfilled",
      "Fulfilled through apostolic ministry",
      "Peter became a principal gospel witness, notably at Pentecost. Cross-references: 5:10 → Ezekiel 47:9, Matthew 4:19. Concordances: 5:10 → partners, zebedee, catch."
    ],
    [
      "Luke", 5, "5:35",
      "The bridegroom will be taken from the disciples, after which they will fast.",
      "Fulfilled",
      "Fulfilled in Christ's death and departure",
      "Jesus was taken away, and the church practiced fasting. Cross-references: 5:35 → Isaiah 22:12, John 12:8. Concordances: 5:35 → bridegroom, fast, taken."
    ],
    [
      "Luke", 6, "6:20–23",
      "Poor, hungry, mourning and persecuted disciples are promised the kingdom, satisfaction, laughter and heavenly reward.",
      "Partial / ongoing",
      "Spiritual blessing present; complete reversal future",
      "Believers possess kingdom hope now, while final consolation and reward await God's kingdom. Cross-references: 6:20 → Isaiah 29:19, Matthew 11:5; 6:21 → Isaiah 12:1, Matthew 5:4; 6:22 → Isaiah 65:5, Matthew 5:10; 6:23 → Isaiah 35:6, Matthew 5:12. Concordances: 6:20 → yours, lifted, poor; 6:21 → laugh, hunger, weep; 6:22 → separate, company, hate; 6:23 → leap, reward, joy."
    ],
    [
      "Luke", 6, "6:24–26",
      "The rich, full, laughing and popularly praised are warned of future loss and mourning.",
      "Future",
      "Historically demonstrated; final reversal future",
      "The warnings condemn self-sufficient prosperity and false approval apart from God. Cross-references: 6:24 → Amos 4:1, 1 Timothy 6:17; 6:25 → Deuteronomy 6:11, Matthew 22:11; 6:26 → 1 Kings 22:24, Matthew 7:15. Concordances: 6:24 → consolation, rich, woe; 6:25 → laugh, hunger, mourn; 6:26 → false, woe, prophets."
    ],
    [
      "Luke", 6, "6:35–38",
      "Merciful generosity will receive divine reward, and the measure people use will be measured back to them.",
      "Conditional",
      "Ongoing principle with final reward",
      "The promise describes God's response to merciful discipleship rather than a mechanical financial formula. Cross-references: 6:35 → Leviticus 25:35, Matthew 5:44; 6:36 → Matthew 5:48, Ephesians 4:31; 6:37 → Isaiah 65:5, Matthew 5:7; 6:38 → Judges 1:7, Matthew 10:42. Concordances: 6:35 → hoping, unthankful, lend; 6:36 → merciful, father, therefore; 6:37 → condemned, condemn, forgiven; 6:38 → mete, pressed, shaken."
    ],
    [
      "Luke", 6, "6:46–49",
      "Those obeying Jesus will endure like a well-founded house; those refusing will collapse.",
      "Conditional",
      "Ongoing and final application",
      "Trials and judgment reveal whether discipleship is genuine. Cross-references: 6:46 → Malachi 1:6, Matthew 7:21; 6:47 → Isaiah 55:3, Matthew 7:24; 6:48 → Deuteronomy 32:15, Matthew 7:25; 6:49 → Proverbs 28:18, Matthew 12:43. Concordances: 6:46 → call, why, say; 6:47 → sayings, heareth, doeth; 6:48 → vehemently, founded, stream; 6:49 → vehemently, ruin, stream."
    ],
    [
      "Luke", 7, "7:27",
      "John the Baptist fulfills the prophecy of the messenger preparing the Lord's way.",
      "Fulfilled",
      "Fulfilled",
      "Jesus applies Malachi 3:1 to John. Cross-references: 7:27 → Isaiah 40:3, Matthew 11:10. Concordances: 7:27 → messenger, prepare, send."
    ],
    [
      "Luke", 7, "7:28–30",
      "Those receiving John's baptism acknowledge God's purpose, while those rejecting it reject God's counsel for themselves.",
      "Fulfilled",
      "Fulfilled in the responses to John and Jesus",
      "Tax collectors and ordinary people repented, while many religious leaders refused. Cross-references: 7:28 → Matthew 13:16, Hebrews 11:39; 7:29 → Judges 1:7, Revelation 15:3; 7:30 → Jeremiah 8:8, Romans 10:21. Concordances: 7:28 → baptist, least, greater; 7:29 → publicans, baptism, justified; 7:30 → lawyers, rejected, baptized."
    ],
    [
      "Luke", 8, "8:10",
      "Isaiah's judicial-blindness principle is applied to those who hear kingdom parables without understanding.",
      "Fulfilled",
      "Fulfilled in Jesus' generation",
      "Many heard Jesus' teaching yet remained spiritually resistant. Cross-references: 8:10 → Isaiah 6:9, Matthew 13:11. Concordances: 8:10 → mysteries, parables, hearing."
    ],
    [
      "Luke", 8, "8:16–18",
      "Hidden things will be disclosed, and people will receive according to how they hear.",
      "Ongoing",
      "Revelation underway; final disclosure future",
      "The apostolic gospel revealed Christ's mysteries, while final judgment will expose all hidden things. Cross-references: 8:16 → Mark 4:21, Acts 26:18; 8:17 → Ecclesiastes 12:14, Matthew 10:26; 8:18 → Deuteronomy 32:46, Matthew 7:22. Concordances: 8:16 → lighted, candle, setteth; 8:17 → manifest, secret, abroad; 8:18 → seemeth, heed, whosoever."
    ],
    [
      "Luke", 9, "9:22",
      "The Son of man will suffer, be rejected, killed and raised on the third day.",
      "Fulfilled",
      "Fulfilled",
      "Jesus' passion and resurrection complete the prediction. Cross-references: 9:22 → Genesis 3:15, Matthew 16:21. Concordances: 9:22 → rejected, scribes, raised."
    ],
    [
      "Luke", 9, "9:26",
      "The Son of man will come in his own glory and that of the Father and holy angels.",
      "Future",
      "Future return",
      "Christ's universally visible coming has not yet occurred. Cross-references: 9:26 → Psalms 22:6, Matthew 7:22. Concordances: 9:26 → angels, ashamed, whosoever."
    ],
    [
      "Luke", 9, "9:27",
      "Some standing with Jesus will see God's kingdom before they die.",
      "Disputed",
      "Transfiguration, resurrection, Pentecost and AD 70 interpretations",
      "The Transfiguration follows immediately and gives selected disciples a preview of glory. Cross-references: 9:27 → Matthew 16:28, Mark 9:1. Concordances: 9:27 → taste, standing, here."
    ],
    [
      "Luke", 9, "9:43–45",
      "Jesus will be delivered into human hands.",
      "Fulfilled",
      "Fulfilled",
      "Judas and the authorities delivered Jesus for trial and crucifixion. Cross-references: 9:43 → Zechariah 8:6, Matthew 17:22; 9:44 → 2 Samuel 24:14, Matthew 16:21; 9:45 → Mark 9:32, John 12:16. Concordances: 9:43 → wondered, amazed, while; 9:44 → sink, sayings, ears; 9:45 → perceived, understood, feared."
    ],
    [
      "Luke", 10, "10:8–12",
      "Cities rejecting Christ's messengers will face a judgment worse than Sodom.",
      "Future",
      "Final judgment future",
      "The warning concerns accountability for rejecting the gospel. Cross-references: 10:8 → Matthew 10:40, John 13:20; 10:9 → Daniel 2:44, Matthew 3:2; 10:10 → Matthew 10:14, Acts 13:51; 10:11 → Deuteronomy 30:11, Mark 6:11; 10:12 → Ezekiel 16:48, Matthew 11:24. Concordances: 10:8 → whatsoever, enter, receive; 10:9 → heal, sick, nigh; 10:10 → streets, whatsoever, enter; 10:11 → wipe, cleaveth, notwithstanding; 10:12 → tolerable, sodom, than."
    ],
    [
      "Luke", 10, "10:13–15",
      "Chorazin, Bethsaida and Capernaum will face severe judgment for rejecting Christ's works.",
      "Future",
      "Historical decline occurred; final judgment future",
      "The cities declined, but Jesus places their ultimate reckoning in judgment. Cross-references: 10:13 → Isaiah 23:1, Matthew 11:20; 10:14 → Amos 3:2, John 3:19; 10:15 → Isaiah 5:14, Matthew 4:13. Concordances: 10:13 → chorazin, bethsaida, ago; 10:14 → tolerable, sidon, tyre; 10:15 → capernaum, thrust, hell."
    ],
    [
      "Luke", 10, "10:18–20",
      "Jesus sees Satan fall like lightning and grants the disciples authority over demonic power.",
      "Partial / ongoing",
      "Fulfilled in their mission; Satan's final defeat future",
      "The disciples successfully cast out demons. Revelation 20 portrays Satan's final destruction. Cross-references: 10:18 → Isaiah 14:12, John 12:31; 10:19 → Isaiah 11:8, Mark 16:18; 10:20 → Isaiah 4:3, Matthew 7:22. Concordances: 10:18 → lightning, satan, beheld; 10:19 → scorpions, serpents, tread; 10:20 → subject, notwithstanding, spirits."
    ],
    [
      "Luke", 10, "10:20",
      "The disciples' names are written in heaven.",
      "Ongoing",
      "Present assurance with final fulfillment",
      "Their ultimate joy rests in belonging to God's redeemed people rather than merely exercising miraculous power. Cross-references: 10:20 → Isaiah 4:3, Matthew 7:22. Concordances: 10:20 → subject, notwithstanding, spirits."
    ],
    [
      "Luke", 11, "11:29–32",
      "The Son of man will be a sign like Jonah, and Nineveh and the queen of the south will condemn the unbelieving generation at judgment.",
      "Partial / ongoing",
      "Christ's sign fulfilled; courtroom comparison future",
      "Jesus' resurrection vindicated him. The final judgment testimony remains future. Cross-references: 11:29 → Isaiah 57:3, Matthew 3:7; 11:30 → Jonah 1:17, Matthew 12:40; 11:31 → Isaiah 9:6, Matthew 12:42; 11:32 → Jonah 3:5, Hebrews 7:26. Concordances: 11:29 → jonas, thick, sign; 11:30 → ninevites, jonas, sign; 11:31 → utmost, condemn, queen; 11:32 → nineve, jonas, condemn."
    ],
    [
      "Luke", 11, "11:49–51",
      "God's messengers will be persecuted, and the generation rejecting Jesus will answer for accumulated prophetic bloodshed.",
      "Fulfilled",
      "Fulfilled substantially in apostolic persecution and AD 70",
      "Jesus and his messengers were killed or persecuted, and Jerusalem later experienced catastrophic judgment. Cross-references: 11:49 → Proverbs 1:2, Matthew 22:6; 11:50 → Isaiah 26:21, Revelation 18:20; 11:51 → Genesis 4:8, Matthew 23:35. Concordances: 11:49 → persecute, apostles, slay; 11:50 → required, shed, foundation; 11:51 → zacharias, abel, required."
    ],
    [
      "Luke", 12, "12:2–3",
      "Everything covered or hidden will eventually be revealed.",
      "Future",
      "Partly fulfilled; complete disclosure future",
      "Private teaching became public proclamation, while final judgment will reveal all secrets. Cross-references: 12:2 → Ecclesiastes 12:14, Matthew 10:26; 12:3 → Job 24:14, Jude 1:14. Concordances: 12:2 → revealed, covered, hid; 12:3 → closets, housetops, proclaimed."
    ],
    [
      "Luke", 12, "12:8–10",
      "The Son of man will acknowledge those who confess him and deny those who deny him; blasphemy against the Holy Ghost remains unforgiven.",
      "Conditional",
      "Final judgment future",
      "The saying concerns ultimate accountability for a person's response to Christ and the Spirit. Cross-references: 12:8 → 1 Samuel 2:30, Matthew 10:32; 12:9 → Matthew 7:23, Mark 8:38; 12:10 → Matthew 12:31, Mark 3:28. Concordances: 12:8 → confess, angels, whosoever; 12:9 → denieth, denied, angels; 12:10 → blasphemeth, forgiven, ghost."
    ],
    [
      "Luke", 12, "12:11–12",
      "The Holy Ghost will teach persecuted disciples what to say before authorities.",
      "Fulfilled",
      "Fulfilled in Acts and continuing",
      "Peter, Stephen, Paul and others received wisdom for testimony before rulers. Cross-references: 12:11 → Matthew 10:17, Mark 13:9; 12:12 → Exodus 4:11, Matthew 10:20. Concordances: 12:11 → magistrates, powers, synagogues; 12:12 → hour, ought, teach."
    ],
    [
      "Luke", 12, "12:35–40",
      "The Son of man will return at an unexpected hour, like a master returning from a wedding or a thief arriving at night.",
      "Future",
      "Future",
      "Disciples remain commanded to watch and remain ready. Cross-references: 12:35 → Isaiah 5:27, Matthew 25:1; 12:36 → Genesis 49:18, Matthew 22:1; 12:37 → Isaiah 62:5, Matthew 24:42; 12:38 → Matthew 25:6, 1 Thessalonians 5:4; 12:39 → Matthew 24:43, 1 Thessalonians 5:2; 12:40 → Matthew 24:42, Mark 13:33. Concordances: 12:35 → lights, girded, burning; 12:36 → knocketh, wedding, immediately; 12:37 → watching, gird, sit; 12:38 → watch, find, third; 12:39 → goodman, watched, thief; 12:40 → think, hour, ready."
    ],
    [
      "Luke", 12, "12:41–48",
      "Faithful servants will be rewarded at the master's return, while unfaithful servants will be punished according to their knowledge.",
      "Future",
      "Final accountability future",
      "The passage teaches differing degrees of responsibility and judgment. Cross-references: 12:41 → Mark 13:37, 1 Peter 4:7; 12:42 → Isaiah 50:4, Matthew 24:45; 12:43 → Isaiah 56:2, Matthew 24:46; 12:44 → Daniel 12:2, Matthew 24:47; 12:45 → Isaiah 56:10, Matthew 22:6; 12:46 → Psalms 37:9, Matthew 7:22; 12:47 → Numbers 15:30, Matthew 11:22; 12:48 → Genesis 39:8, Matthew 13:12. Concordances: 12:41 → speakest, parable, peter; 12:42 → steward, due, season; 12:43 → doing, find, cometh; 12:44 → ruler, truth, over; 12:45 → delayeth, menservants, maidens; 12:46 → unbelievers, aware, sunder; 12:47 → stripes, beaten, prepared; 12:48 → stripes, whomsoever, required."
    ],
    [
      "Luke", 12, "12:49–53",
      "Jesus' mission will bring fire and division, including conflict within families.",
      "Ongoing",
      "Fulfilled and continuing",
      "Responses to Jesus divided Israel and have continued dividing households and communities. Cross-references: 12:49 → Isaiah 11:4, Matthew 3:10; 12:50 → Psalms 40:8, Matthew 20:17; 12:51 → Zechariah 11:7, Matthew 10:34; 12:52 → Psalms 41:9, John 15:18; 12:53 → Zechariah 13:2, Matthew 10:21. Concordances: 12:49 → already, kindled, send; 12:50 → straitened, baptism, accomplished; 12:51 → division, suppose, nay; 12:52 → henceforth, divided, five; 12:53 → divided, daughter, mother."
    ],
    [
      "Luke", 12, "12:54–59",
      "Failure to recognize the time of divine visitation will lead to judgment.",
      "Conditional",
      "Fulfilled historically with final application",
      "Jerusalem failed to recognize its visitation and was destroyed by Rome. The warning also calls individuals to reconciliation before judgment. Cross-references: 12:54 → 1 Kings 18:44, Matthew 16:2; 12:55 → Job 37:17, Matthew 20:12; 12:56 → Daniel 9:24, Matthew 24:32; 12:57 → Deuteronomy 32:29, Matthew 21:21; 12:58 → Isaiah 55:6, Matthew 18:30; 12:59 → Matthew 18:34, Mark 12:42. Concordances: 12:54 → shower, straightway, west; 12:55 → heat, blow, wind; 12:56 → sky, discern, hypocrites; 12:57 → judge, yourselves, why; 12:58 → hale, magistrate, diligence; 12:59 → mite, paid, last."
    ],
    [
      "Luke", 13, "13:1–5",
      "Unless people repent, they will perish as certainly as those killed in recent disasters.",
      "Conditional",
      "Historical and final judgment warning",
      "Jerusalem's later destruction illustrated the warning, while unrepentant sinners remain subject to final judgment. Cross-references: 13:1 → Lamentations 2:20, 1 Peter 4:17; 13:2 → Job 22:5, John 9:2; 13:3 → Matthew 3:2, Acts 2:38; 13:4 → 1 Kings 20:30, Matthew 18:24; 13:5 → Isaiah 28:10, Ezekiel 18:30. Concordances: 13:1 → galilaeans, mingled, pilate; 13:2 → galilaeans, suppose, answering; 13:3 → repent, nay, except; 13:4 → siloam, eighteen, tower; 13:5 → repent, nay, except."
    ],
    [
      "Luke", 13, "13:6–9",
      "A fruitless fig tree receives a limited additional opportunity before being cut down.",
      "Disputed",
      "Commonly applied to Israel's opportunity to repent",
      "Jesus' generation received further ministry and apostolic witness before Jerusalem's destruction. The parable also applies generally to delayed judgment. Cross-references: 13:6 → Judges 9:11, Matthew 21:19; 13:7 → Exodus 32:10, Matthew 3:9; 13:8 → Jeremiah 14:13, Romans 11:14; 13:9 → Psalms 69:22, 1 Thessalonians 2:15. Concordances: 13:6 → fig, planted, parable; 13:7 → dresser, cumbereth, seeking; 13:8 → dig, dung, answering; 13:9 → fruit, bear, well."
    ],
    [
      "Luke", 13, "13:18–21",
      "God's kingdom will grow from small beginnings like a mustard seed and leaven.",
      "Fulfilled",
      "Fulfilled and continuing",
      "The gospel spread from a small Jewish beginning throughout the nations. Cross-references: 13:18 → Lamentations 2:13, Matthew 13:24; 13:19 → Psalms 72:16, Matthew 13:31; 13:20 → Matthew 13:24, Luke 13:18; 13:21 → Hosea 6:3, Matthew 13:33. Concordances: 13:18 → resemble, whereunto, kingdom; 13:19 → mustard, grain, lodged; 13:20 → liken, whereunto, kingdom; 13:21 → meal, leavened, leaven."
    ],
    [
      "Luke", 13, "13:22–30",
      "Many will seek entrance too late, while people from every direction will sit in God's kingdom and some first will be last.",
      "Partial / ongoing",
      "Gentile inclusion underway; final exclusion future",
      "People from many nations have entered through faith, while the final kingdom banquet and exclusion await judgment. Cross-references: 13:22 → Mark 10:32, Matthew 9:35; 13:23 → Matthew 7:14, John 21:21; 13:24 → Genesis 32:25, Matthew 7:13; 13:25 → Isaiah 55:6, Matthew 7:21; 13:26 → Isaiah 58:2, 2 Timothy 3:5; 13:27 → Psalms 1:6, Matthew 7:22; 13:28 → Psalms 112:10, Matthew 8:11; 13:29 → Genesis 28:14, Matthew 8:11; 13:30 → Matthew 3:9, Mark 10:31. Concordances: 13:22 → journeying, teaching, villages; 13:23 → few, saved, one; 13:24 → strait, strive, enter; 13:25 → knock, begin, risen; 13:26 → begin, drunk, streets; 13:27 → workers, whence, depart; 13:28 → gnashing, weeping, teeth; 13:29 → west, sit, north; 13:30 → last, first, behold."
    ],
    [
      "Luke", 13, "13:31–35",
      "Jesus will complete his work, die in Jerusalem and leave Jerusalem's house desolate until it welcomes the one coming in the Lord's name.",
      "Partial / ongoing",
      "Death and desolation fulfilled; future welcome disputed",
      "Jesus died in Jerusalem, and the temple was destroyed in AD 70. Many expect a future acknowledgment of Christ by Israel. Cross-references: 13:31 → Nehemiah 6:9, Matthew 14:1; 13:32 → Ezekiel 13:4, John 19:30; 13:33 → Matthew 20:18, John 9:4; 13:34 → Deuteronomy 32:29, Matthew 21:35; 13:35 → Leviticus 26:31, Matthew 21:9. Concordances: 13:31 → hence, herod, pharisees; 13:32 → cures, fox, perfected; 13:33 → following, nevertheless, morrow; 13:34 → brood, killest, stonest; 13:35 → verily, desolate, cometh."
    ],
    [
      "Luke", 14, "14:11",
      "Everyone exalting himself will be humbled, while the humble will be exalted.",
      "Ongoing",
      "Demonstrated in history; complete fulfillment at judgment",
      "God repeatedly reverses pride, and the final reversal belongs to his kingdom. Cross-references: 14:11 → Isaiah 2:11, Matthew 23:12. Concordances: 14:11 → abased, humbleth, exalteth."
    ],
    [
      "Luke", 14, "14:15–24",
      "Those first invited but refusing God's banquet will be excluded, while outsiders will be brought in.",
      "Partial / ongoing",
      "Gospel inclusion underway; final banquet future",
      "Many expected heirs rejected Jesus, while socially excluded people and Gentiles received the gospel. Cross-references: 14:15 → Matthew 8:11, Revelation 19:9; 14:16 → Isaiah 25:6, Matthew 22:2; 14:17 → Proverbs 9:1, Matthew 3:1; 14:18 → Isaiah 28:12, Matthew 22:5; 14:19 → Matthew 22:5, Luke 14:18; 14:20 → Deuteronomy 24:5, 1 Corinthians 7:29; 14:21 → Psalms 2:12, Matthew 11:5; 14:22 → Psalms 103:6, John 14:2; 14:23 → Isaiah 11:10, Matthew 21:43; 14:24 → Proverbs 1:24, Matthew 21:43. Concordances: 14:15 → sat, meat, blessed; 14:16 → supper, bade, certain; 14:17 → bidden, supper, ready; 14:18 → excused, excuse, consent; 14:19 → excused, prove, bought; 14:20 → married, cannot, wife; 14:21 → lanes, halt, maimed; 14:22 → room, commanded, servant; 14:23 → compel, hedges, highways; 14:24 → bidden, supper, taste."
    ],
    [
      "Luke", 15, "15:7, 10",
      "Heaven rejoices over each sinner who repents.",
      "Ongoing",
      "Continuing fulfillment",
      "The promise describes God's present response whenever a sinner turns to him. Cross-references: 15:7 → Proverbs 30:12, Matthew 18:13; 15:10 → Ezekiel 18:23, Matthew 28:5. Concordances: 15:7 → repenteth, sinner, ninety; 15:10 → repenteth, sinner, angels."
    ],
    [
      "Luke", 17, "17:1–2",
      "Offences will inevitably occur, but severe judgment awaits those who cause disciples to stumble.",
      "Ongoing",
      "Offences fulfilled repeatedly; final judgment future",
      "Church history confirms the appearance of stumbling blocks, while ultimate recompense remains with God. Cross-references: 17:1 → Matthew 18:7, 2 Thessalonians 2:10; 17:2 → Isaiah 40:11, Matthew 26:24. Concordances: 17:1 → offences, impossible, woe; 17:2 → millstone, offend, hanged."
    ],
    [
      "Luke", 17, "17:20–25",
      "God's kingdom is already among the people, but the Son of man must first suffer and later be revealed unmistakably.",
      "Partial / ongoing",
      "Kingdom and suffering fulfilled; final revelation future",
      "Jesus inaugurated the kingdom and suffered rejection. His visible return remains future. Cross-references: 17:20 → Daniel 2:44, John 18:36; 17:21 → Matthew 12:28, Mark 13:21; 17:22 → Matthew 9:15, Mark 2:20; 17:23 → Matthew 24:23, Mark 13:21; 17:24 → Zechariah 9:14, Matthew 24:27; 17:25 → Isaiah 53:3, Matthew 16:21. Concordances: 17:20 → observation, demanded, pharisees; 17:21 → here, lo, within; 17:22 → desire, disciples, see; 17:23 → follow, here, see; 17:24 → lighteneth, shineth, lightning; 17:25 → rejected, generation, suffer."
    ],
    [
      "Luke", 17, "17:26–37",
      "The Son of man's day will arrive suddenly like the Flood and Sodom's destruction, separating people in judgment.",
      "Future",
      "Final fulfillment future; AD 70 application also proposed",
      "The ultimate worldwide separation has not yet occurred. Cross-references: 17:26 → Genesis 6:7, Matthew 24:37; 17:27 → Deuteronomy 6:10, 1 Thessalonians 5:1; 17:28 → Ezekiel 16:49, James 5:1; 17:29 → Deuteronomy 29:23, Matthew 11:23; 17:30 → Matthew 16:27, Mark 13:26; 17:31 → Jeremiah 45:5, Matthew 6:25; 17:32 → Genesis 19:17, 1 Corinthians 10:6; 17:33 → Mark 8:35, Revelation 2:10; 17:34 → Isaiah 42:9, Matthew 24:25; 17:35 → Exodus 11:5, Matthew 24:41; 17:36 → Matthew 24:40, Luke 17:34–35; 17:37 → Daniel 9:26, Matthew 24:28. Concordances: 17:26 → noe, days, also; 17:27 → noe, marriage, drank; 17:28 → drank, planted, bought; 17:29 → rained, brimstone, sodom; 17:30 → revealed, thus, even; 17:31 → housetop, stuff, likewise; 17:32 → lot, remember, wife; 17:33 → lose, preserve, whosoever; 17:34 → bed, tell, night; 17:35 → grinding, women, taken; 17:36 → field, taken, left; 17:37 → eagles, wheresoever, thither."
    ],
    [
      "Luke", 18, "18:7–8",
      "God will vindicate his elect, though the Son of man questions whether he will find faith upon the earth when he comes.",
      "Future",
      "Present answers occur; final vindication future",
      "God answers prayer throughout history, but complete vindication comes with Christ's return. Cross-references: 18:7 → Habakkuk 2:3, Matthew 7:11; 18:8 → Psalms 46:5, Matthew 24:9. Concordances: 18:7 → avenge, elect, cry; 18:8 → avenge, speedily, nevertheless."
    ],
    [
      "Luke", 18, "18:29–30",
      "Those sacrificing for God's kingdom will receive multiplied blessing now and everlasting life in the world to come.",
      "Partial / ongoing",
      "Present fulfillment and future eternal life",
      "Christian fellowship supplies new family and resources, while eternal life reaches fullness in resurrection. Cross-references: 18:29 → Deuteronomy 33:9, Matthew 19:28; 18:30 → Job 42:10, Matthew 12:32. Concordances: 18:29 → parents, verily, sake; 18:30 → manifold, everlasting, present."
    ],
    [
      "Luke", 18, "18:31–33",
      "Everything written by the prophets concerning the Son of man will be fulfilled: he will be delivered to Gentiles, mocked, mistreated, killed and raised.",
      "Fulfilled",
      "Fulfilled",
      "Luke 22–24 records these events. Cross-references: 18:31 → Psalms 22:1, Matthew 16:21; 18:32 → Isaiah 50:6, Matthew 16:21; 18:33 → Matthew 16:21, 1 Corinthians 15:3. Concordances: 18:31 → accomplished, twelve, concerning; 18:32 → spitted, spitefully, entreated; 18:33 → scourge, rise, third."
    ],
    [
      "Luke", 19, "19:11–27",
      "The nobleman will return after receiving a kingdom, reward faithful servants and judge rebellious citizens.",
      "Future",
      "Christ's exaltation fulfilled; return and final judgment future",
      "Jesus received royal authority through resurrection and ascension. His public return remains future. Cross-references: 19:11 → 2 Thessalonians 2:1, Acts 1:6; 19:12 → Matthew 21:38, Mark 12:1; 19:13 → Matthew 25:14, John 12:26; 19:14 → 2 Samuel 23:7, John 15:18; 19:15 → Psalms 2:4, Matthew 18:23; 19:16 → 1 Chronicles 29:14, 2 Timothy 4:7; 19:17 → 1 Samuel 2:30, Matthew 25:21; 19:18 → Matthew 25:22, Mark 4:20; 19:19 → Isaiah 3:10, 1 Corinthians 15:41; 19:20 → Proverbs 26:13, Matthew 25:24; 19:21 → Malachi 3:14, Matthew 25:24; 19:22 → 2 Samuel 1:16, Matthew 22:12; 19:23 → Exodus 22:25, Romans 2:4; 19:24 → Luke 12:20, Luke 16:2; 19:25 → 2 Samuel 7:19, Isaiah 55:8; 19:26 → 1 Samuel 2:30, Matthew 13:12; 19:27 → Numbers 16:30, Matthew 21:37. Concordances: 19:11 → added, parable, appear; 19:12 → nobleman, receive, far; 19:13 → occupy, pounds, till; 19:14 → citizens, message, hated; 19:15 → trading, gained, money; 19:16 → pounds, pound, gained; 19:17 → authority, faithful, little; 19:18 → pounds, pound, gained; 19:19 → likewise, five, cities; 19:20 → napkin, pound, here; 19:21 → layedst, austere, reapest; 19:22 → austere, reaping, knewest; 19:23 → bank, usury, required; 19:24 → pounds, pound, ten; 19:25 → pounds, ten, hath; 19:26 → taken, given, away; 19:27 → hither, slay, reign."
    ],
    [
      "Luke", 19, "19:28–35",
      "The disciples will find a tied colt and will be permitted to take it when they say the Lord needs it.",
      "Fulfilled",
      "Fulfilled exactly",
      "The disciples found the colt as Jesus had said. Cross-references: 19:28 → Psalms 40:6, Mark 10:32; 19:29 → Zechariah 14:4, Mark 11:1; 19:30 → 1 Samuel 10:2, John 14:29; 19:31 → Psalms 24:1, Mark 11:3; 19:32 → Luke 22:13, Luke 2:16; 19:33 → Matthew 21:2–3, Mark 11:5; 19:34 → Zechariah 9:9, John 12:16; 19:35 → 2 Kings 9:13, Matthew 21:7. Concordances: 19:28 → ascending, spoken, thus; 19:29 → bethphage, bethany, olives; 19:30 → tied, village, colt; 19:31 → loose, need, ask; 19:32 → found, way, sent; 19:33 → loosing, owners, colt; 19:34 → need, hath, said; 19:35 → colt, thereon, garments."
    ],
    [
      "Luke", 19, "19:41–44",
      "Enemies will surround Jerusalem, level the city and kill its inhabitants because it did not recognize its visitation.",
      "Fulfilled",
      "Fulfilled in AD 70",
      "Roman armies besieged and destroyed Jerusalem. Cross-references: 19:41 → Hosea 11:8, John 11:35; 19:42 → Deuteronomy 32:29, Matthew 13:14; 19:43 → Deuteronomy 28:49, Matthew 22:7; 19:44 → 1 Kings 9:7, Matthew 23:37. Concordances: 19:41 → beheld, wept, near; 19:42 → belong, hadst, least; 19:43 → trench, compass, enemies; 19:44 → knewest, visitation, leave."
    ],
    [
      "Luke", 20, "20:9–18",
      "The vineyard tenants will kill the beloved son, be destroyed and be replaced; the rejected stone will become the cornerstone.",
      "Fulfilled",
      "Fulfilled in Christ and judgment upon rebellious leadership",
      "Jesus was killed and raised, and Jerusalem's corrupt establishment lost covenant stewardship. Cross-references: 20:9 → Isaiah 5:1, Matthew 21:33; 20:10 → 1 Kings 22:24, Matthew 21:34; 20:11 → Hosea 10:1, Matthew 23:30; 20:12 → Luke 16:7, Deuteronomy 23:1; 20:13 → Isaiah 5:4, John 1:34; 20:14 → Psalms 2:1, Matthew 2:2; 20:15 → Matthew 21:37, Mark 12:6; 20:16 → Psalms 2:8, Matthew 21:41; 20:17 → Psalms 118:22, Matthew 21:42; 20:18 → Isaiah 8:14, Matthew 21:34. Concordances: 20:9 → husbandmen, planted, parable; 20:10 → husbandmen, beat, empty; 20:11 → shamefully, entreated, beat; 20:12 → wounded, third, cast; 20:13 → reverence, vineyard, beloved; 20:14 → ours, reasoned, heir; 20:15 → vineyard, killed, cast; 20:16 → husbandmen, forbid, vineyard; 20:17 → builders, rejected, corner; 20:18 → grind, powder, whomsoever."
    ],
    [
      "Luke", 20, "20:34–36",
      "Those raised to the coming age will be immortal and no longer marry.",
      "Future",
      "Future resurrection",
      "The general resurrection remains future. Cross-references: 20:34 → 1 Corinthians 7:2, Ephesians 5:31; 20:35 → Daniel 12:2, Matthew 12:32; 20:36 → Isaiah 25:8, Matthew 22:30. Concordances: 20:34 → marriage, marry, answering; 20:35 → accounted, obtain, marriage; 20:36 → equal, resurrection, angels."
    ],
    [
      "Luke", 20, "20:41–44",
      "Psalm 110 shows that the Christ is both David's son and David's Lord.",
      "Fulfilled",
      "Fulfilled in Jesus",
      "Jesus is David's descendant and exalted sovereign. Cross-references: 20:41 → Isaiah 9:6, Matthew 22:41; 20:42 → Psalms 110:1, Matthew 22:43; 20:43 → Psalms 2:1, Revelation 19:14; 20:44 → Isaiah 7:14, Matthew 1:23. Concordances: 20:41 → how, christ, david; 20:42 → psalms, sit, book; 20:43 → footstool, till, enemies; 20:44 → calleth, how, david."
    ],
    [
      "Luke", 21, "21:5–6",
      "The Jerusalem temple will be demolished.",
      "Fulfilled",
      "Fulfilled in AD 70",
      "Roman forces destroyed the temple. Cross-references: 21:5 → Matthew 24:1, Mark 13:1; 21:6 → 1 Kings 9:7, Matthew 24:2. Concordances: 21:5 → adorned, goodly, gifts; 21:6 → thrown, stone, left."
    ],
    [
      "Luke", 21, "21:8–11",
      "False Christs, wars, earthquakes, famines, pestilences and fearful signs will precede the end.",
      "Ongoing",
      "Fulfilled repeatedly and continuing",
      "Such events began in the apostolic age and have continued. Cross-references: 21:8 → Jeremiah 29:8, Matthew 3:2; 21:9 → Psalms 27:1, Matthew 24:6; 21:10 → 2 Chronicles 15:5, Mark 13:8; 21:11 → Job 41:9, Matthew 24:29. Concordances: 21:8 → draweth, deceived, heed; 21:9 → commotions, terrified, wars; 21:10 → nation, rise, kingdom; 21:11 → sights, pestilences, earthquakes."
    ],
    [
      "Luke", 21, "21:12–19",
      "Disciples will be arrested, persecuted and betrayed but will receive wisdom for testimony and preserve their souls through endurance.",
      "Fulfilled",
      "Fulfilled in Acts and continuing",
      "The apostles appeared before councils, governors and kings and gave powerful testimony. Cross-references: 21:12 → Matthew 22:6, Mark 13:9; 21:13 → Philippians 1:28, 1 Thessalonians 3:3; 21:14 → Matthew 10:19, Mark 13:11; 21:15 → Jeremiah 1:9, James 1:5; 21:16 → Jeremiah 9:4, Matthew 10:21; 21:17 → Matthew 5:11, Mark 13:13; 21:18 → 1 Samuel 25:29, Acts 27:34; 21:19 → Psalms 27:13, Matthew 10:22. Concordances: 21:12 → delivering, prisons, synagogues; 21:13 → testimony, turn, shall; 21:14 → settle, meditate, hearts; 21:15 → gainsay, resist, adversaries; 21:16 → kinsfolks, betrayed, parents; 21:17 → hated, sake, name; 21:18 → hair, perish, head; 21:19 → patience, souls, possess."
    ],
    [
      "Luke", 21, "21:20–24",
      "Jerusalem will be surrounded by armies, devastated and trodden by Gentiles until the times of the Gentiles are fulfilled.",
      "Partial / ongoing",
      "Destruction fulfilled in AD 70; completion of Gentile times disputed",
      "Rome destroyed Jerusalem and dispersed many inhabitants. Interpretations differ over when the Gentile period ends. Cross-references: 21:20 → Daniel 9:27, Matthew 24:15; 21:21 → Genesis 19:17, Matthew 24:16; 21:22 → Leviticus 26:14, Matthew 1:22; 21:23 → Deuteronomy 28:56, Matthew 21:41; 21:24 → Deuteronomy 28:64, Romans 11:25. Concordances: 21:20 → compassed, armies, desolation; 21:21 → thereinto, judaea, countries; 21:22 → vengeance, fulfilled, written; 21:23 → suck, distress, woe; 21:24 → trodden, edge, captive."
    ],
    [
      "Luke", 21, "21:25–28",
      "Cosmic distress will precede the Son of man's coming with power and great glory.",
      "Future",
      "Future under the usual reading",
      "The final visible coming and associated redemption remain future. Cross-references: 21:25 → Isaiah 5:30, Matthew 24:29; 21:26 → Leviticus 26:36, Matthew 24:29; 21:27 → Daniel 7:13, Matthew 16:27; 21:28 → Isaiah 12:1, Romans 8:19. Concordances: 21:25 → perplexity, roaring, waves; 21:26 → failing, powers, shaken; 21:27 → cloud, coming, power; 21:28 → draweth, redemption, begin."
    ],
    [
      "Luke", 21, "21:29–33",
      "The signs will indicate nearness, and Jesus says that this generation will not pass until all is fulfilled.",
      "Disputed",
      "Timing and meaning of “generation” disputed",
      "Interpretations include the first-century generation, the Jewish people or the generation witnessing the final signs. Cross-references: 21:29 → Matthew 24:32, Mark 13:28; 21:30 → Luke 12:57, Acts 20:30; 21:31 → Matthew 3:2, Hebrews 10:37; 21:32 → Matthew 16:28, Mark 13:30; 21:33 → Isaiah 51:6, Matthew 5:18. Concordances: 21:29 → fig, parable, trees; 21:30 → selves, shoot, summer; 21:31 → nigh, likewise, kingdom; 21:32 → fulfilled, generation, verily; 21:33 → words, heaven, pass."
    ],
    [
      "Luke", 21, "21:34–36",
      "The day will come as a snare upon the world, so disciples must watch and pray.",
      "Future",
      "Future",
      "The universal day of judgment has not yet occurred. Cross-references: 21:34 → Isaiah 28:1, Matthew 24:39; 21:35 → Genesis 7:4, Revelation 16:15; 21:36 → Psalms 1:5, Matthew 24:42. Concordances: 21:34 → overcharged, surfeiting, cares; 21:35 → snare, whole, dwell; 21:36 → accounted, escape, watch."
    ],
    [
      "Luke", 22, "22:15–18",
      "Jesus will not again eat the Passover or drink the fruit of the vine until fulfillment in God's kingdom.",
      "Future",
      "Kingdom fulfillment inaugurated; final banquet future",
      "The Lord's Supper anticipates the completed Messianic banquet. Cross-references: 22:15 → John 4:34, Luke 12:50; 22:16 → John 6:50, Hebrews 10:1; 22:17 → Deuteronomy 8:10, 1 Timothy 4:4; 22:18 → Judges 9:13, Matthew 16:18. Concordances: 22:15 → desired, passover, suffer; 22:16 → fulfilled, kingdom, until; 22:17 → divide, cup, thanks; 22:18 → vine, fruit, kingdom."
    ],
    [
      "Luke", 22, "22:21–22",
      "One at the table will betray the Son of man according to God's determined purpose.",
      "Fulfilled",
      "Fulfilled through Judas",
      "Judas betrayed Jesus while remaining morally responsible. Cross-references: 22:21 → Psalms 41:9, Matthew 26:21; 22:22 → Genesis 3:15, Matthew 26:24. Concordances: 22:21 → betrayeth, table, behold; 22:22 → betrayed, determined, truly."
    ],
    [
      "Luke", 22, "22:28–30",
      "The apostles will receive a kingdom, eat and drink at Christ's table and judge Israel's twelve tribes.",
      "Future",
      "Apostolic authority inaugurated; complete kingdom fulfillment future",
      "The apostles presently serve as foundational witnesses, but the described kingdom judgment remains future. Cross-references: 22:28 → Matthew 19:28, John 8:31; 22:29 → Matthew 24:47, 2 Timothy 2:12; 22:30 → 2 Samuel 9:9, Matthew 8:11. Concordances: 22:28 → temptations, continued, have; 22:29 → appoint, appointed, kingdom; 22:30 → judging, thrones, table."
    ],
    [
      "Luke", 22, "22:31–32",
      "Satan will sift the disciples, but Peter's faith will not finally fail, and he will afterward strengthen his brethren.",
      "Fulfilled",
      "Fulfilled",
      "Peter denied Jesus but repented, was restored and became a leading apostolic witness. Cross-references: 22:31 → Amos 9:9, 1 Peter 5:8; 22:32 → Psalms 32:3, Matthew 26:75. Concordances: 22:31 → sift, satan, desired; 22:32 → converted, strengthen, fail."
    ],
    [
      "Luke", 22, "22:34",
      "Peter will deny knowing Jesus three times before the cock crows.",
      "Fulfilled",
      "Fulfilled exactly",
      "Luke 22:54–62 records the three denials. Cross-references: 22:34 → Matthew 26:34, Mark 14:30. Concordances: 22:34 → crow, cock, thrice."
    ],
    [
      "Luke", 22, "22:35–38",
      "The disciples are entering a more hostile period in which Jesus will be numbered with transgressors.",
      "Fulfilled",
      "Fulfilled in Christ's arrest and crucifixion",
      "Jesus was treated as a criminal and crucified between criminals. Cross-references: 22:35 → Deuteronomy 8:16, Matthew 6:31; 22:36 → Matthew 10:22, John 15:20; 22:37 → Isaiah 53:12, Matthew 26:54; 22:38 → 1 Peter 5:9, Matthew 26:52. Concordances: 22:35 → purse, scrip, lacked; 22:36 → purse, scrip, sell; 22:37 → transgressors, reckoned, accomplished; 22:38 → swords, enough, here."
    ],
    [
      "Luke", 22, "22:37",
      "Isaiah's prophecy that the servant would be numbered with transgressors must be fulfilled in Jesus.",
      "Fulfilled",
      "Explicitly fulfilled",
      "Jesus was condemned as a criminal and crucified with lawbreakers. Cross-references: 22:37 → Isaiah 53:12, Matthew 26:54. Concordances: 22:37 → transgressors, reckoned, accomplished."
    ],
    [
      "Luke", 22, "22:67–69",
      "The Son of man will sit at the right hand of God's power.",
      "Fulfilled",
      "Fulfilled in Christ's exaltation",
      "Jesus rose, ascended and was enthroned at God's right hand. Cross-references: 22:67 → John 12:37, Matthew 11:3; 22:68 → Luke 20:41, Luke 20:3; 22:69 → Psalms 110:1, Matthew 22:44. Concordances: 22:67 → believe, tell, christ; 22:68 → ask, answer, let; 22:69 → hereafter, sit, power."
    ],
    [
      "Luke", 23, "23:27–31",
      "Jerusalem's women and children will face days so terrible that people will call the barren blessed and ask mountains to cover them.",
      "Fulfilled",
      "Fulfilled substantially in Jerusalem's destruction",
      "The Roman siege produced famine, death and extraordinary suffering in AD 70. Cross-references: 23:27 → Matthew 27:55, Mark 15:40; 23:28 → Song of Solomon 1:5, Song of Solomon 2:7; 23:29 → Deuteronomy 28:53, Matthew 24:19; 23:30 → Isaiah 2:19, Revelation 6:16; 23:31 → Jeremiah 25:29, Matthew 3:12. Concordances: 23:27 → bewailed, lamented, company; 23:28 → turning, weep, yourselves; 23:29 → wombs, paps, suck; 23:30 → begin, hills, cover; 23:31 → green, dry, tree."
    ],
    [
      "Luke", 23, "23:43",
      "The repentant criminal will be with Jesus in paradise.",
      "Fulfilled",
      "Fulfilled according to Jesus' promise",
      "The KJV punctuation presents the fulfillment as occurring that day. Some traditions dispute punctuation or the intermediate-state interpretation. Cross-references: 23:43 → Isaiah 1:18, John 14:3. Concordances: 23:43 → paradise, verily, jesus."
    ],
    [
      "Luke", 24, "24:5–8",
      "Jesus' prediction that he would be delivered, crucified and raised on the third day has been fulfilled.",
      "Fulfilled",
      "Explicit fulfillment",
      "The angels remind the women of Jesus' earlier prophecy at the empty tomb. Cross-references: 24:5 → Daniel 8:17, Hebrews 7:8; 24:6 → Matthew 12:40, Mark 8:31; 24:7 → Matthew 16:21, John 2:22; 24:8 → John 2:19, John 12:16. Concordances: 24:5 → faces, bowed, living; 24:6 → risen, galilee, remember; 24:7 → sinful, crucified, must; 24:8 → remembered, words."
    ],
    [
      "Luke", 24, "24:25–27",
      "Moses and the prophets foretold that the Christ would suffer before entering glory.",
      "Fulfilled",
      "Fulfilled in Jesus",
      "Jesus interprets the Old Testament as anticipating his suffering, resurrection and glory. Cross-references: 24:25 → Mark 16:14, Hebrews 5:11; 24:26 → Psalms 22:1, 1 Corinthians 15:3; 24:27 → Genesis 3:15, Acts 3:22. Concordances: 24:25 → slow, fools, believe; 24:26 → suffered, ought, enter; 24:27 → expounded, scriptures, beginning."
    ],
    [
      "Luke", 24, "24:44–47",
      "The law, prophets and Psalms concerning Christ must be fulfilled: he will suffer, rise and have repentance and forgiveness preached among all nations.",
      "Partial / ongoing",
      "Death and resurrection fulfilled; worldwide preaching ongoing",
      "The apostolic mission began at Jerusalem and extended among the nations. Cross-references: 24:44 → Genesis 3:15, Matthew 16:21; 24:45 → Isaiah 29:10, Acts 26:18; 24:46 → Psalms 22:1, 1 Peter 1:3; 24:47 → Genesis 12:3, Matthew 3:2. Concordances: 24:44 → psalms, fulfilled, must; 24:45 → scriptures, understand, opened; 24:46 → behoved, suffer, rise; 24:47 → remission, repentance, preached."
    ],
    [
      "Luke", 24, "24:49",
      "The disciples will be clothed with power from on high after waiting in Jerusalem.",
      "Fulfilled",
      "Fulfilled at Pentecost",
      "The Holy Ghost came upon the disciples in Acts 2. Cross-references: 24:49 → Isaiah 32:15, John 14:16. Concordances: 24:49 → endued, promise, tarry."
    ],
    [
      "John", 1, "1:15, 26–27",
      "John announces that the one coming after him is greater and already stands among the people.",
      "Fulfilled",
      "Fulfilled in Jesus",
      "John identified Jesus as the preexistent and greater Messiah. Cross-references: 1:15 → Isaiah 9:6, Matthew 3:11; 1:26 → Malachi 3:1, Matthew 3:11; 1:27 → Matthew 3:11, Mark 1:7. Concordances: 1:15 → preferred, witness, john; 1:26 → baptize, standeth, john; 1:27 → unloose, latchet, preferred."
    ],
    [
      "John", 1, "1:23",
      "John identifies himself as Isaiah's wilderness voice preparing the Lord's way.",
      "Fulfilled",
      "Fulfilled",
      "John's ministry prepared Israel for Jesus. Cross-references: 1:23 → Isaiah 40:3, Matthew 3:3. Concordances: 1:23 → esaias, straight, crying."
    ],
    [
      "John", 1, "1:29, 35–36",
      "Jesus is identified as God's Lamb who takes away the world's sin.",
      "Fulfilled",
      "Atoning work accomplished; worldwide application ongoing",
      "Jesus offered himself in death, and forgiveness is proclaimed through him throughout the world. Cross-references: 1:29 → Numbers 21:9, Matthew 1:21; 1:35 → Malachi 3:16, John 3:25; 1:36 → Isaiah 45:22, Hebrews 12:2. Concordances: 1:29 → seeth, next, taketh; 1:35 → next, john, disciples; 1:36 → looking, lamb, walked."
    ],
    [
      "John", 1, "1:32–34",
      "The one upon whom the Spirit remains will baptize with the Holy Ghost.",
      "Fulfilled",
      "Fulfilled",
      "The Spirit descended upon Jesus, who poured out the Holy Ghost at Pentecost. Cross-references: 1:32 → Matthew 3:16, Mark 1:10; 1:33 → Matthew 3:11, Mark 1:7; 1:34 → Psalms 2:7, Matthew 27:40. Concordances: 1:32 → descending, dove, record; 1:33 → baptizeth, baptize, descending; 1:34 → record, bare, saw."
    ],
    [
      "John", 1, "1:50–51",
      "Nathanael and the disciples will see greater things, including heaven opened and angels ascending and descending upon the Son of man.",
      "Disputed",
      "Fulfilled through Christ's ministry and exaltation; exact event disputed",
      "Jesus' miracles, resurrection and role as mediator reveal him as the true meeting place between heaven and earth. Some expect a more literal future fulfillment. Cross-references: 1:50 → Matthew 13:12, Luke 1:45; 1:51 → Daniel 7:9, Matthew 16:27. Concordances: 1:50 → believest, fig, greater; 1:51 → ascending, descending, hereafter."
    ],
    [
      "John", 2, "2:19–22",
      "Jesus' bodily temple will be destroyed and raised in three days.",
      "Fulfilled",
      "Fulfilled in the resurrection",
      "John explicitly explains that Jesus spoke of his body. Cross-references: 2:19 → Matthew 12:40, Mark 8:31; 2:20 → 1 Kings 6:38, Matthew 24:1; 2:21 → 1 Corinthians 6:19, 2 Corinthians 6:16; 2:22 → Psalms 16:10, Luke 24:7. Concordances: 2:19 → raise, temple, destroy; 2:20 → rear, building, forty; 2:21 → body, temple, spake; 2:22 → scripture, risen, remembered."
    ],
    [
      "John", 3, "3:14–17",
      "The Son of man will be lifted up like Moses' serpent so that believers receive everlasting life.",
      "Fulfilled",
      "Crucifixion fulfilled; salvation promise ongoing",
      "Jesus was lifted upon the cross, and eternal life is given to those believing in him. Cross-references: 3:14 → Numbers 21:9, Matthew 26:54; 3:15 → Isaiah 45:22, Mark 16:16; 3:16 → Genesis 22:12, Matthew 9:13; 3:17 → Isaiah 49:6, Matthew 1:23. Concordances: 3:14 → serpent, must, lifted; 3:15 → believeth, eternal, perish; 3:16 → begotten, believeth, loved; 3:17 → condemn, saved, world."
    ],
    [
      "John", 3, "3:18–21",
      "Those rejecting God's Son remain condemned, while those coming to the light are shown to belong to truth.",
      "Ongoing",
      "Present judgment with final consequences",
      "A person's response to Christ already reveals spiritual condition, which will be confirmed at final judgment. Cross-references: 3:18 → Mark 16:16, Hebrews 2:3; 3:19 → Isaiah 30:9, Matthew 11:20; 3:20 → Amos 5:10, Luke 11:45; 3:21 → Isaiah 8:20, Galatians 6:8. Concordances: 3:18 → condemned, begotten, already; 3:19 → condemnation, deeds, rather; 3:20 → reproved, hateth, deeds; 3:21 → deeds, manifest, doeth."
    ],
    [
      "John", 3, "3:28–30",
      "Christ's influence will increase while John the Baptist's ministry decreases.",
      "Fulfilled",
      "Fulfilled",
      "Jesus' ministry expanded, while John's public ministry ended with imprisonment and death. Cross-references: 3:28 → Malachi 3:1, Matthew 3:3; 3:29 → Isaiah 54:5, Matthew 9:15; 3:30 → Psalms 72:17, Matthew 13:31. Concordances: 3:28 → witness, yourselves, bear; 3:29 → bride, rejoiceth, bridegroom; 3:30 → decrease, increase, must."
    ],
    [
      "John", 3, "3:36",
      "Believers possess everlasting life, while those refusing the Son remain under God's wrath.",
      "Ongoing",
      "Present spiritual reality with final confirmation",
      "The promise and warning continue wherever the gospel is proclaimed. Cross-references: 3:36 → Psalms 2:12, Luke 2:30. Concordances: 3:36 → abideth, believeth, everlasting."
    ],
    [
      "John", 4, "4:21–24",
      "The hour is coming when true worship will no longer be centered exclusively in Jerusalem or Mount Gerizim but will be in spirit and truth.",
      "Fulfilled",
      "Fulfilled in the new-covenant era",
      "Christian worship spread beyond both locations, and Jerusalem's temple was destroyed in AD 70. Cross-references: 4:21 → Malachi 1:11, Matthew 18:20; 4:22 → Genesis 49:10, Luke 24:47; 4:23 → Isaiah 10:20, Matthew 15:7; 4:24 → Isaiah 57:15, Matthew 15:8. Concordances: 4:21 → hour, worship, mountain; 4:22 → worship, salvation, jews; 4:23 → worshippers, seeketh, true; 4:24 → worship, must, truth."
    ],
    [
      "John", 4, "4:35–38",
      "The disciples will participate in a spiritual harvest prepared through the labor of others.",
      "Fulfilled",
      "Fulfilled and continuing",
      "The apostles gathered believers through the gospel, building upon prophets, John and Christ. Cross-references: 4:35 → Matthew 9:37, Luke 10:2; 4:36 → Daniel 12:3, 1 Thessalonians 2:19; 4:37 → Micah 6:15, Luke 19:21; 4:38 → 2 Chronicles 36:15, Matthew 3:1. Concordances: 4:35 → already, harvest, months; 4:36 → reapeth, soweth, gathereth; 4:37 → reapeth, herein, soweth; 4:38 → labours, bestowed, laboured."
    ],
    [
      "John", 4, "4:50–53",
      "The nobleman's son will live.",
      "Fulfilled",
      "Fulfilled immediately",
      "The child recovered at the exact hour Jesus spoke. Cross-references: 4:50 → 1 Kings 17:16, Matthew 8:13; 4:51 → 1 Kings 17:23, John 4:50; 4:52 → Matthew 8:13, Matthew 17:18; 4:53 → Psalms 33:9, Acts 2:39. Concordances: 4:50 → liveth, believed, spoken; 4:51 → met, liveth, going; 4:52 → amend, yesterday, fever; 4:53 → liveth, hour, believed."
    ],
    [
      "John", 5, "5:21–27",
      "The Son will give life and execute judgment because the Father has committed judgment to him.",
      "Partial / ongoing",
      "Spiritual life given now; universal judgment future",
      "Jesus gives eternal life to believers. His public judgment of humanity remains future. Cross-references: 5:21 → Deuteronomy 32:39, Romans 4:17; 5:22 → Psalms 50:3, Matthew 16:27; 5:23 → Psalms 2:12, Matthew 12:21; 5:24 → Mark 16:16, Romans 8:28; 5:25 → Revelation 3:1, Luke 9:60; 5:26 → Exodus 3:14, 1 Corinthians 15:45; 5:27 → Psalms 2:6, Acts 17:31. Concordances: 5:21 → quickeneth, raiseth, dead; 5:22 → judgeth, committed, judgment; 5:23 → honoureth, honour, sent; 5:24 → condemnation, believeth, heareth; 5:25 → hour, coming, verily; 5:26 → life, given, himself; 5:27 → execute, authority, judgment."
    ],
    [
      "John", 5, "5:25",
      "The spiritually dead will hear the Son of God's voice and live.",
      "Ongoing",
      "Fulfilled in conversion and regeneration",
      "People receive spiritual life through hearing and believing Christ's word. Cross-references: 5:25 → Revelation 3:1, Luke 9:60. Concordances: 5:25 → hour, coming, verily."
    ],
    [
      "John", 5, "5:28–29",
      "All who are in the graves will hear Christ's voice and rise, some to life and others to condemnation.",
      "Future",
      "Future bodily resurrection and judgment",
      "The universal resurrection has not yet occurred. Cross-references: 5:28 → Job 19:25, 1 Corinthians 15:22; 5:29 → Daniel 12:2, Matthew 25:31. Concordances: 5:28 → marvel, graves, hour; 5:29 → damnation, resurrection, life."
    ],
    [
      "John", 6, "6:35–40",
      "Those coming to Christ will receive spiritual satisfaction, preservation and resurrection at the last day.",
      "Partial / ongoing",
      "Spiritual life present; bodily resurrection future",
      "Believers presently possess eternal life, while resurrection remains future. Cross-references: 6:35 → Isaiah 49:10, Matthew 11:28; 6:36 → 1 Peter 1:8, Luke 16:31; 6:37 → Psalms 102:17, Matthew 11:28; 6:38 → Psalms 40:7, Matthew 20:28; 6:39 → 1 Samuel 25:29, Romans 8:11; 6:40 → Numbers 21:9, Mark 16:16. Concordances: 6:35 → hunger, thirst, believeth; 6:36 → believe, seen, also; 6:37 → giveth, wise, cometh; 6:38 → own, heaven, sent; 6:39 → lose, raise, last; 6:40 → believeth, seeth, raise."
    ],
    [
      "John", 6, "6:44–54",
      "Those drawn by the Father and receiving Christ will be raised at the last day.",
      "Future",
      "Spiritual participation present; resurrection future",
      "Believers receive eternal life now, but the promised bodily resurrection awaits the last day. Cross-references: 6:44 → Jeremiah 13:23, Philippians 1:29; 6:45 → Isaiah 2:3, Mark 1:2; 6:46 → 1 Timothy 6:16, Matthew 11:27; 6:47 → Romans 5:9, 1 John 5:12; 6:48 → 1 Corinthians 10:16, John 6:51; 6:49 → Numbers 26:65, 1 Corinthians 10:3; 6:50 → Romans 8:10, John 6:51; 6:51 → Matthew 20:28, Ephesians 5:25; 6:52 → Acts 17:32, 1 Corinthians 2:14; 6:53 → Matthew 5:18, Luke 13:3; 6:54 → Isaiah 25:6, Galatians 2:20. Concordances: 6:44 → raise, except, draw; 6:45 → learned, taught, prophets; 6:46 → save, seen, any; 6:47 → believeth, everlasting, verily; 6:48 → bread, life; 6:49 → manna, wilderness, dead; 6:50 → cometh, die, bread; 6:51 → living, live, world; 6:52 → strove, can, jews; 6:53 → except, verily, drink; 6:54 → drinketh, eateth, eternal."
    ],
    [
      "John", 6, "6:62",
      "The Son of man will ascend to where he was before.",
      "Fulfilled",
      "Fulfilled in Christ's ascension",
      "Acts 1 records Jesus ascending into heaven. Cross-references: 6:62 → Mark 16:19, Acts 1:9. Concordances: 6:62 → ascend, where, see."
    ],
    [
      "John", 6, "6:64, 70–71",
      "Jesus knows that one of the twelve does not believe and will betray him.",
      "Fulfilled",
      "Fulfilled through Judas",
      "Judas later betrayed Jesus. Cross-references: 6:64 → Psalms 139:2, Acts 15:18; 6:70 → Acts 1:17, 1 John 3:8; 6:71 → Psalms 41:9, Matthew 26:14. Concordances: 6:64 → betray, beginning, believed; 6:70 → devil, chosen, twelve; 6:71 → iscariot, betray, judas."
    ],
    [
      "John", 7, "7:33–34",
      "Jesus will remain only a little while, return to the one who sent him and become inaccessible to his opponents.",
      "Fulfilled",
      "Fulfilled through death, resurrection and ascension",
      "Jesus returned to the Father, while unbelieving opponents could not follow. Cross-references: 7:33 → Mark 16:19, John 13:33; 7:34 → Hosea 5:6, Matthew 23:39. Concordances: 7:33 → while, little, yet; 7:34 → thither, find, cannot."
    ],
    [
      "John", 7, "7:37–39",
      "Believers will receive the Holy Ghost like rivers of living water after Jesus is glorified.",
      "Fulfilled",
      "Fulfilled beginning at Pentecost",
      "John explicitly explains the promise as referring to the Spirit, who was poured out after Christ's glorification. Cross-references: 7:37 → Isaiah 12:3, Matthew 3:3; 7:38 → Deuteronomy 18:15, Galatians 5:22; 7:39 → Deuteronomy 18:15, Luke 3:16. Concordances: 7:37 → thirst, last, feast; 7:38 → flow, scripture, believeth; 7:39 → glorified, ghost, believe."
    ],
    [
      "John", 8, "8:21–24",
      "Jesus will depart, and those persisting in unbelief will die in their sins and cannot follow where he goes.",
      "Conditional",
      "Historically and spiritually fulfilled",
      "Jesus ascended to the Father. Those refusing him remain unreconciled to God. Cross-references: 8:21 → Isaiah 65:20, Matthew 23:39; 8:22 → Psalms 22:6, Hebrews 12:3; 8:23 → Psalms 17:4, 1 Corinthians 15:47; 8:24 → Proverbs 8:36, Mark 13:6. Concordances: 8:21 → whither, sins, cannot; 8:22 → kill, whither, cannot; 8:23 → beneath, above, world; 8:24 → believe, sins, die."
    ],
    [
      "John", 8, "8:28",
      "When the Son of man is lifted up, his opponents will know that he is acting under the Father's authority.",
      "Fulfilled",
      "Fulfilled through crucifixion and subsequent vindication",
      "Jesus was lifted upon the cross and vindicated through resurrection, apostolic witness and judgment upon unbelief. Cross-references: 8:28 → Numbers 16:28, 1 Thessalonians 2:15. Concordances: 8:28 → taught, myself, lifted."
    ],
    [
      "John", 8, "8:31–36",
      "Those continuing in Christ's word will know the truth and be made free from slavery to sin.",
      "Conditional",
      "Ongoing spiritual fulfillment",
      "Disciples receive freedom through union with the Son and obedience to his truth. Cross-references: 8:31 → 1 Samuel 12:14, Matthew 24:13; 8:32 → Isaiah 2:3, Matthew 11:29; 8:33 → Genesis 15:13, Matthew 3:9; 8:34 → 1 Kings 21:25, Matthew 5:18; 8:35 → Ezekiel 46:17, Matthew 21:41; 8:36 → Isaiah 49:24, Luke 4:18. Concordances: 8:31 → continue, indeed, believed; 8:32 → free, truth, know; 8:33 → bondage, sayest, free; 8:34 → committeth, verily, whosoever; 8:35 → abideth, ever, servant; 8:36 → free, indeed, make."
    ],
    [
      "John", 8, "8:51",
      "Those keeping Christ's saying will never experience eternal death.",
      "Ongoing",
      "Spiritual promise fulfilled; bodily resurrection future",
      "Believers may die physically but possess eternal life and will be raised. Cross-references: 8:51 → Psalms 89:48, Luke 2:26. Concordances: 8:51 → never, verily, death."
    ],
    [
      "John", 9, "9:4–5",
      "The limited day of Jesus' earthly work will be followed by a night when that public ministry ends.",
      "Fulfilled",
      "Fulfilled through Christ's death and departure",
      "Jesus completed his earthly ministry before crucifixion and ascension. Cross-references: 9:4 → Ecclesiastes 9:10, Luke 13:32; 9:5 → Isaiah 42:6, Matthew 4:16. Concordances: 9:4 → must, while, can; 9:5 → long, light, world."
    ],
    [
      "John", 9, "9:39",
      "Jesus' coming will produce judgment: the blind will see while those claiming sight become blind.",
      "Fulfilled",
      "Fulfilled spiritually and continuing",
      "Humble believers received revelation, while self-confident opponents hardened themselves. Cross-references: 9:39 → Isaiah 6:9, Matthew 11:5. Concordances: 9:39 → blind, world, judgment."
    ],
    [
      "John", 10, "10:14–16",
      "Jesus will gather other sheep outside the present fold, producing one flock under one shepherd.",
      "Partial / ongoing",
      "Fulfilled through Gentile inclusion and continuing",
      "Gentiles entered God's people through the apostolic gospel, uniting Jewish and Gentile believers in Christ. Cross-references: 10:14 → Psalms 1:6, 2 Timothy 1:12; 10:15 → Isaiah 53:4, Matthew 20:28; 10:16 → Genesis 49:10, Acts 15:14. Concordances: 10:14 → shepherd, sheep, known; 10:15 → knoweth, sheep, lay; 10:16 → fold, shepherd, must."
    ],
    [
      "John", 10, "10:27–30",
      "Christ's sheep will receive eternal life and will never finally perish or be taken from his and the Father's hand.",
      "Ongoing",
      "Ongoing salvation promise",
      "The promise grounds the believer's security in Christ's preserving power. Cross-references: 10:27 → 1 Kings 18:21, Matthew 7:23; 10:28 → Psalms 37:28, Mark 13:22; 10:29 → Malachi 1:14, Exodus 18:11; 10:30 → Matthew 28:19, Titus 2:13. Concordances: 10:27 → follow, sheep, voice; 10:28 → pluck, eternal, never; 10:29 → pluck, greater, able; 10:30 → father, one."
    ],
    [
      "John", 11, "11:4",
      "Lazarus's sickness will not end in death's final victory but will glorify God and his Son.",
      "Fulfilled",
      "Fulfilled",
      "Lazarus died temporarily but was raised by Jesus, bringing public attention to Christ's authority. Cross-references: 11:4 → Romans 11:11, 1 Peter 4:14. Concordances: 11:4 → sickness, thereby, glorified."
    ],
    [
      "John", 11, "11:23–26",
      "Lazarus will rise, and all believers in Christ will ultimately live despite physical death.",
      "Partial / ongoing",
      "Lazarus raised temporarily; final resurrection future",
      "Jesus raised Lazarus, while the universal resurrection promise remains future. Cross-references: 11:23 → John 11:43, Daniel 12:2; 11:24 → Isaiah 25:8, Matthew 22:23; 11:25 → Job 19:25, Luke 23:43; 11:26 → Matthew 9:28, Mark 9:23. Concordances: 11:23 → rise, brother, again; 11:24 → martha, resurrection, last; 11:25 → believeth, resurrection, though; 11:26 → believest, believeth, never."
    ],
    [
      "John", 11, "11:49–52",
      "Caiaphas unwittingly prophesies that Jesus will die for the nation and gather God's scattered children into one.",
      "Partial / ongoing",
      "Death fulfilled; worldwide gathering ongoing",
      "Jesus died, and the gospel continues gathering God's people from many nations. Cross-references: 11:49 → Isaiah 5:20, Matthew 26:3; 11:50 → Luke 24:46, Romans 3:8; 11:51 → Isaiah 53:5, Matthew 7:22; 11:52 → Genesis 49:10, Matthew 25:31. Concordances: 11:49 → caiaphas, named, nothing; 11:50 → expedient, consider, perish; 11:51 → prophesied, nation, being; 11:52 → scattered, abroad, nation."
    ],
    [
      "John", 12, "12:7–8",
      "Mary's anointing anticipates Jesus' burial, and the disciples will continue to have the poor among them.",
      "Fulfilled",
      "Burial fulfilled; continuing presence of poverty ongoing",
      "Jesus was buried shortly afterward, and poverty has continued throughout history. Cross-references: 12:7 → Psalms 109:31, Matthew 26:12; 12:8 → Deuteronomy 15:11, Matthew 26:11. Concordances: 12:7 → burying, alone, kept; 12:8 → always, poor, have."
    ],
    [
      "John", 12, "12:23–24",
      "The Son of man will be glorified through death, like a grain producing much fruit after falling into the ground.",
      "Fulfilled",
      "Death and resurrection fulfilled; fruit ongoing",
      "Jesus died and rose, producing a worldwide redeemed people. Cross-references: 12:23 → Isaiah 49:5, Matthew 25:31; 12:24 → Psalms 22:15, 1 Corinthians 15:36. Concordances: 12:23 → glorified, hour, answered; 12:24 → abideth, wheat, bringeth."
    ],
    [
      "John", 12, "12:27–33",
      "Jesus will be lifted up, draw people to himself and cast out the ruler of this world.",
      "Partial / ongoing",
      "Crucifixion and decisive victory fulfilled; worldwide drawing ongoing",
      "John explains that being lifted up signified Jesus' manner of death. His cross defeated Satan's claim, while gospel gathering continues. Cross-references: 12:27 → Isaiah 53:3, Luke 12:49; 12:28 → Isaiah 49:3, Philippians 1:6; 12:29 → Exodus 19:16, Revelation 6:1; 12:30 → 2 Corinthians 8:9, John 5:34; 12:31 → Genesis 3:15, Matthew 12:28; 12:32 → Numbers 21:9, Romans 5:17; 12:33 → John 18:32, John 21:19. Concordances: 12:27 → troubled, hour, save; 12:28 → glorify, glorified, both; 12:29 → thundered, others, angel; 12:30 → sakes, voice, answered; 12:31 → prince, world, judgment; 12:32 → draw, lifted, earth; 12:33 → signifying, die, death."
    ],
    [
      "John", 12, "12:37–41",
      "Isaiah's prophecies of unbelief and blinded hearts are fulfilled in Israel's rejection of Jesus.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "John cites Isaiah 53:1 and Isaiah 6:10. Cross-references: 12:37 → Matthew 11:20, Luke 16:31; 12:38 → Isaiah 40:10, Matthew 15:7; 12:39 → Isaiah 6:9, 2 Peter 2:14; 12:40 → Exodus 4:21, Matthew 13:13; 12:41 → Isaiah 6:9, Luke 24:27. Concordances: 12:37 → miracles, believed, though; 12:38 → esaias, report, revealed; 12:39 → esaias, believe, could; 12:40 → blinded, converted, hardened; 12:41 → esaias, glory, saw."
    ],
    [
      "John", 12, "12:47–48",
      "Christ's word will judge those rejecting him at the last day.",
      "Future",
      "Final fulfillment future",
      "The gospel presently offers salvation, while rejected revelation becomes evidence at judgment. Cross-references: 12:47 → Matthew 20:28, 2 Peter 3:15; 12:48 → Deuteronomy 18:18, Matthew 21:42. Concordances: 12:47 → believe, judge, save; 12:48 → rejecteth, judgeth, receiveth."
    ],
    [
      "John", 13, "13:18–19",
      "The betrayal by one eating bread with Jesus will fulfill Scripture, and Jesus predicts it beforehand to confirm his identity.",
      "Fulfilled",
      "Fulfilled through Judas",
      "Judas's betrayal fulfilled Psalm 41:9. Cross-references: 13:18 → Psalms 41:9, Matthew 10:36; 13:19 → Malachi 3:1, Matthew 24:25. Concordances: 13:18 → heel, scripture, eateth; 13:19 → believe, tell, pass."
    ],
    [
      "John", 13, "13:21–27",
      "One of the disciples, identified through the dipped morsel, will betray Jesus.",
      "Fulfilled",
      "Fulfilled",
      "Judas departed and arranged Jesus' arrest. Cross-references: 13:21 → Matthew 26:21, Mark 14:18; 13:22 → Genesis 42:1, Matthew 26:22; 13:23 → 2 Samuel 12:3, Revelation 1:16; 13:24 → Luke 5:7, Acts 12:17; 13:25 → Genesis 44:4, Esther 7:5; 13:26 → Matthew 26:23, Mark 14:19; 13:27 → 1 Kings 18:27, Matthew 12:45. Concordances: 13:21 → betray, testified, troubled; 13:22 → doubting, looked, disciples; 13:23 → leaning, bosom, loved; 13:24 → beckoned, simon, ask; 13:25 → breast, lying, who; 13:26 → sop, dipped, iscariot; 13:27 → sop, quickly, doest."
    ],
    [
      "John", 13, "13:31–33",
      "Jesus will soon be glorified and go where the disciples cannot yet follow.",
      "Fulfilled",
      "Fulfilled through death, resurrection and ascension",
      "Jesus completed his redemptive work and returned to the Father. Cross-references: 13:31 → Isaiah 49:3, Luke 2:10; 13:32 → Isaiah 53:10, Hebrews 1:2; 13:33 → 1 John 2:1, Galatians 4:19. Concordances: 13:31 → glorified, gone, jesus; 13:32 → glorify, straightway, glorified; 13:33 → whither, cannot, while."
    ],
    [
      "John", 13, "13:36",
      "Peter cannot follow Jesus immediately but will follow afterward.",
      "Fulfilled",
      "Spiritually fulfilled and traditionally linked to Peter's martyrdom",
      "Peter later followed Christ faithfully. John 21:18–19 connects his eventual death with following Jesus. Cross-references: 13:36 → 2 Peter 1:14, John 13:33. Concordances: 13:36 → afterwards, goest, canst."
    ],
    [
      "John", 13, "13:37–38",
      "Peter will deny Jesus three times before the cock crows.",
      "Fulfilled",
      "Fulfilled exactly",
      "John 18:15–27 records the three denials. Cross-references: 13:37 → Matthew 26:31, Mark 10:39; 13:38 → Proverbs 16:18, Matthew 26:34. Concordances: 13:37 → follow, sake, peter; 13:38 → crow, cock, thrice."
    ],
    [
      "John", 14, "14:1–3",
      "Jesus will prepare a place for his followers and come again to receive them to himself.",
      "Future",
      "Preparation and spiritual presence underway; final reception future",
      "Interpretations include Christ's resurrection appearances, the believer's reception at death and especially Christ's future return. Cross-references: 14:1 → Isaiah 12:2, 2 Corinthians 12:9; 14:2 → Luke 14:22, Acts 9:16; 14:3 → Matthew 25:32, Acts 1:11. Concordances: 14:1 → troubled, believe, heart; 14:2 → mansions, prepare, told; 14:3 → prepare, myself, receive."
    ],
    [
      "John", 14, "14:12",
      "Believers will perform Christ's works and greater works after he goes to the Father.",
      "Fulfilled",
      "Fulfilled through apostolic and worldwide gospel ministry",
      "Acts records miraculous works, and the gospel reached far more people geographically after Christ's ascension. Cross-references: 14:12 → Matthew 21:21, Mark 11:13. Concordances: 14:12 → believeth, greater, verily."
    ],
    [
      "John", 14, "14:13–14",
      "Prayer offered in Christ's name will receive answers that glorify the Father.",
      "Conditional",
      "Ongoing prayer promise",
      "Prayer in Christ's name means prayer consistent with his character, mission and will. Cross-references: 14:13 → Matthew 7:7, Mark 11:24; 14:14 → 1 Corinthians 1:4, John 14:13. Concordances: 14:13 → glorified, ask, whatsoever; 14:14 → ask, thing, any."
    ],
    [
      "John", 14, "14:16–18",
      "The Father will send another Comforter to remain with and dwell in Christ's followers.",
      "Fulfilled",
      "Fulfilled beginning at Pentecost",
      "The Holy Ghost was poured out and continues to dwell in believers. Cross-references: 14:16 → Matthew 28:20, Ephesians 1:13; 14:17 → Isaiah 57:15, Matthew 10:20; 14:18 → Isaiah 43:1, Matthew 18:20. Concordances: 14:16 → comforter, abide, pray; 14:17 → seeth, dwelleth, knoweth; 14:18 → comfortless, leave, come."
    ],
    [
      "John", 14, "14:19–20",
      "The world will no longer see Jesus, but his disciples will live because he lives and will know their union with him.",
      "Fulfilled",
      "Resurrection and spiritual union fulfilled",
      "The risen Christ appeared to his disciples, and believers share spiritual life through him. Cross-references: 14:19 → Romans 5:10, 1 Corinthians 15:20; 14:20 → Colossians 1:27, Romans 8:1. Concordances: 14:19 → seeth, while, little; 14:20 → know, father, day."
    ],
    [
      "John", 14, "14:26",
      "The Holy Ghost will teach the apostles and bring Jesus' words to their remembrance.",
      "Fulfilled",
      "Fulfilled in apostolic witness",
      "The apostles preached and preserved authoritative testimony concerning Jesus. Cross-references: 14:26 → Isaiah 54:13, Matthew 1:20. Concordances: 14:26 → comforter, remembrance, teach."
    ],
    [
      "John", 14, "14:27",
      "Jesus will give his followers a peace unlike the world's peace.",
      "Ongoing",
      "Fulfilled spiritually",
      "Believers receive reconciliation with God and inward peace amid trouble. Cross-references: 14:27 → Psalms 72:2, Matthew 10:26. Concordances: 14:27 → troubled, leave, giveth."
    ],
    [
      "John", 14, "14:28–29",
      "Jesus will depart and come again; he predicts this before it occurs so the disciples may believe.",
      "Fulfilled",
      "Departure and resurrection return fulfilled; final-coming dimension possible",
      "Jesus died, rose, appeared to the disciples and later ascended. Cross-references: 14:28 → Psalms 68:18, Matthew 12:18; 14:29 → Matthew 24:24, John 13:19. Concordances: 14:28 → greater, loved, rejoice; 14:29 → believe, told, might."
    ],
    [
      "John", 15, "15:18–25",
      "The world will hate and persecute Christ's followers as it hated him, fulfilling the Scripture that he was hated without cause.",
      "Fulfilled",
      "Fulfilled and continuing",
      "Acts and later church history record extensive persecution. Cross-references: 15:18 → Isaiah 49:7, Matthew 5:11; 15:19 → 1 Peter 2:9, 1 John 4:4; 15:20 → Isaiah 53:1, Mark 10:39; 15:21 → Isaiah 66:5, Matthew 5:11; 15:22 → Ezekiel 2:5, Luke 12:46; 15:23 → 1 John 2:23, 2 John 1:9; 15:24 → Exodus 20:5, Matthew 11:5; 15:25 → Psalms 35:19, Luke 24:44. Concordances: 15:18 → hated, hate, world; 15:19 → hateth, chosen, world; 15:20 → yours, persecuted, persecute; 15:21 → sake, sent, know; 15:22 → cloak, spoken, sin; 15:23 → hateth, father, also; 15:24 → hated, works, seen; 15:25 → hated, fulfilled, cometh."
    ],
    [
      "John", 15, "15:26–27",
      "The Comforter will testify of Christ, and the apostles will also bear witness.",
      "Fulfilled",
      "Fulfilled beginning at Pentecost",
      "Acts records Spirit-empowered apostolic testimony. Cross-references: 15:26 → Luke 24:49, Acts 2:32; 15:27 → Acts 1:8, 1 Peter 5:1. Concordances: 15:26 → comforter, proceedeth, testify; 15:27 → beginning, witness, bear."
    ],
    [
      "John", 16, "16:1–4",
      "Christ's followers will be expelled from synagogues, and some persecutors will believe they serve God by killing them.",
      "Fulfilled",
      "Fulfilled in the apostolic era and afterward",
      "Acts records synagogue opposition, imprisonment and martyrdom, including Saul's persecution before conversion. Cross-references: 16:1 → Matthew 11:6, 1 Peter 2:8; 16:2 → Isaiah 65:5, Matthew 24:9; 16:3 → 2 Thessalonians 1:8, 1 John 3:1; 16:4 → Isaiah 41:22, Matthew 9:15. Concordances: 16:1 → offended, spoken, should; 16:2 → killeth, synagogues, think; 16:3 → known, father, things; 16:4 → beginning, remember, told."
    ],
    [
      "John", 16, "16:5–7",
      "Jesus will depart to the Father, making possible the coming of the Comforter.",
      "Fulfilled",
      "Fulfilled",
      "Jesus ascended, and the Holy Ghost came at Pentecost. Cross-references: 16:5 → Ephesians 4:7, Hebrews 1:3; 16:6 → Luke 22:45, John 14:1; 16:7 → Psalms 68:18, Luke 4:25. Concordances: 16:5 → asketh, goest, whither; 16:6 → sorrow, filled, heart; 16:7 → expedient, comforter, nevertheless."
    ],
    [
      "John", 16, "16:8–11",
      "The Holy Ghost will convict the world concerning sin, righteousness and judgment.",
      "Ongoing",
      "Fulfilled beginning at Pentecost",
      "Spirit-empowered preaching continues exposing sin, proclaiming Christ's righteousness and announcing judgment. Cross-references: 16:8 → Zechariah 12:10, Jude 1:15; 16:9 → Mark 16:16, 1 Thessalonians 2:15; 16:10 → Isaiah 42:21, Acts 2:32; 16:11 → Genesis 3:15, Matthew 12:18. Concordances: 16:8 → reprove, world, judgment; 16:9 → believe, sin, because; 16:10 → righteousness, see, more; 16:11 → judged, prince, world."
    ],
    [
      "John", 16, "16:12–15",
      "The Spirit of truth will guide the apostles into truth, declare things to come and glorify Christ.",
      "Fulfilled",
      "Fulfilled in apostolic revelation",
      "The apostles received understanding and revelation preserved in the New Testament. Cross-references: 16:12 → Mark 4:33, Acts 1:3; 16:13 → Joel 2:28, Acts 2:17; 16:14 → Zechariah 12:10, Acts 2:32; 16:15 → Matthew 28:18, Luke 10:22. Concordances: 16:12 → cannot, bear, many; 16:13 → guide, howbeit, whatsoever; 16:14 → glorify, receive, shew; 16:15 → shew, take, father."
    ],
    [
      "John", 16, "16:16–22",
      "The disciples will experience brief sorrow when they no longer see Jesus, followed by lasting joy when they see him again.",
      "Fulfilled",
      "Fulfilled in death and resurrection",
      "The disciples mourned Jesus' death and rejoiced at his resurrection appearances. Cross-references: 16:16 → Mark 16:19, Acts 1:3; 16:17 → Mark 9:32, Luke 9:45; 16:18 → Luke 24:25, Matthew 16:9; 16:19 → Psalms 139:1, Revelation 2:23; 16:20 → Isaiah 12:1, Matthew 5:4; 16:21 → Genesis 3:16, Galatians 4:27; 16:22 → Isaiah 12:2, Luke 19:26. Concordances: 16:16 → while, little, see; 16:17 → some, while, little; 16:18 → cannot, while, tell; 16:19 → desirous, enquire, ask; 16:20 → lament, sorrowful, weep; 16:21 → remembereth, anguish, travail; 16:22 → sorrow, taketh, joy."
    ],
    [
      "John", 16, "16:23–24",
      "The disciples will ask the Father in Jesus' name and receive, resulting in full joy.",
      "Conditional",
      "Ongoing new-covenant prayer promise",
      "Believers approach the Father through Christ, with answers governed by God's will. Cross-references: 16:23 → Isaiah 65:24, Matthew 7:7; 16:24 → Genesis 32:9, Matthew 7:7. Concordances: 16:23 → ask, verily, whatsoever; 16:24 → hitherto, ask, asked."
    ],
    [
      "John", 16, "16:32",
      "The disciples will scatter and leave Jesus alone, though the Father remains with him.",
      "Fulfilled",
      "Fulfilled",
      "The disciples fled when Jesus was arrested. Cross-references: 16:32 → Isaiah 50:6, Matthew 26:31. Concordances: 16:32 → scattered, hour, alone."
    ],
    [
      "John", 16, "16:33",
      "Christ's followers will have tribulation in the world, but may have peace because he has overcome the world.",
      "Ongoing",
      "Fulfilled and continuing",
      "Christians experience suffering, while Christ's death and resurrection secure ultimate victory. Cross-references: 16:33 → Judges 3:2, Acts 14:22. Concordances: 16:33 → cheer, overcome, tribulation."
    ],
    [
      "John", 18, "18:8–9",
      "Jesus' protection of the disciples fulfills his word that he lost none of those given to him.",
      "Fulfilled",
      "Immediate physical preservation fulfilled; ultimate spiritual preservation ongoing",
      "The arresting group allowed the disciples to leave. John connects this with Jesus' preserving promise. Cross-references: 18:8 → Isaiah 53:6, Matthew 26:56; 18:9 → John 17:12, 1 Samuel 22:23. Concordances: 18:8 → seek, told, answered; 18:9 → gavest, lost, fulfilled."
    ],
    [
      "John", 18, "18:31–32",
      "The Roman role in Jesus' execution fulfills his prediction concerning the manner of his death.",
      "Fulfilled",
      "Fulfilled",
      "Jesus had foretold being lifted up, indicating crucifixion rather than ordinary Jewish execution. Cross-references: 18:31 → Genesis 49:10, Acts 25:18; 18:32 → Psalms 22:16, Matthew 20:19. Concordances: 18:31 → lawful, pilate, judge; 18:32 → signifying, fulfilled, die."
    ],
    [
      "John", 19, "19:23–24",
      "The soldiers' division of Jesus' garments and casting lots fulfill Scripture.",
      "Fulfilled",
      "Fulfilled",
      "John applies Psalm 22:18 to the crucifixion. Cross-references: 19:23 → Exodus 28:32, Matthew 27:35; 19:24 → 2 Kings 15:12, Acts 13:27. Concordances: 19:23 → seam, woven, soldier; 19:24 → vesture, parted, rend."
    ],
    [
      "John", 19, "19:28–30",
      "Jesus receives vinegar so that Scripture concerning his suffering may be fulfilled.",
      "Fulfilled",
      "Fulfilled",
      "The event corresponds especially with Psalm 69:21. Cross-references: 19:28 → Psalms 22:15, Luke 12:50; 19:29 → Exodus 12:22, Matthew 27:34; 19:30 → Genesis 3:15, Matthew 20:28. Concordances: 19:28 → accomplished, thirst, scripture; 19:29 → spunge, vinegar, hyssop; 19:30 → vinegar, finished, bowed."
    ],
    [
      "John", 19, "19:33–36",
      "Jesus' bones remain unbroken in fulfillment of Scripture.",
      "Fulfilled",
      "Fulfilled",
      "The soldiers did not break Jesus' legs. John connects this with the Passover commands and possibly Psalm 34:20. Cross-references: 19:33 → Exodus 12:46, Luke 8:53; 19:34 → Ezekiel 36:25, Matthew 27:62; 19:35 → Hebrews 2:3, 1 Peter 5:1; 19:36 → Exodus 12:46, Matthew 1:22. Concordances: 19:33 → legs, already, brake; 19:34 → pierced, forthwith, soldiers; 19:35 → record, true, knoweth; 19:36 → bone, scripture, fulfilled."
    ],
    [
      "John", 19, "19:34–37",
      "Jesus is pierced, fulfilling the Scripture that people will look upon the one they pierced.",
      "Fulfilled",
      "Crucifixion fulfillment completed; future looking also anticipated",
      "John applies Zechariah 12:10 to the spear wound. Revelation 1:7 connects the same prophecy with Christ's future return. Cross-references: 19:34 → Ezekiel 36:25, Matthew 27:62; 19:35 → Hebrews 2:3, 1 Peter 5:1; 19:36 → Exodus 12:46, Matthew 1:22; 19:37 → Psalms 22:16, Revelation 1:7. Concordances: 19:34 → pierced, forthwith, soldiers; 19:35 → record, true, knoweth; 19:36 → bone, scripture, fulfilled; 19:37 → pierced, scripture, look."
    ],
    [
      "John", 20, "20:8–9",
      "Scripture foretold that Jesus must rise from the dead.",
      "Fulfilled",
      "Fulfilled",
      "The empty tomb and resurrection appearances confirm the prophecy. Cross-references: 20:8 → John 1:50, John 20:29; 20:9 → Psalms 16:10, Matthew 16:21. Concordances: 20:8 → disciple, sepulchre, believed; 20:9 → scripture, must, rise."
    ],
    [
      "John", 20, "20:17",
      "Jesus will ascend to his Father and God.",
      "Fulfilled",
      "Fulfilled",
      "Christ's ascension is recorded in Acts 1. Cross-references: 20:17 → Genesis 17:7, Matthew 25:40. Concordances: 20:17 → ascend, ascended, touch."
    ],
    [
      "John", 20, "20:29",
      "Future believers who do not physically see the risen Jesus yet believe are pronounced blessed.",
      "Ongoing",
      "Fulfilled throughout the church age",
      "Later generations believe through apostolic testimony without seeing Jesus physically. Cross-references: 20:29 → Luke 1:45, Hebrews 11:39. Concordances: 20:29 → thomas, believed, seen."
    ],
    [
      "John", 21, "21:4–6",
      "The disciples will find fish by casting the net on the right side of the ship.",
      "Fulfilled",
      "Fulfilled immediately",
      "They caught a great multitude of fish. Cross-references: 21:4 → Genesis 42:8, Mark 16:12; 21:5 → 1 Kings 19:6, Philippians 4:19; 21:6 → Psalms 8:8, Matthew 7:27. Concordances: 21:4 → shore, knew, morning; 21:5 → meat, answered, any; 21:6 → fishes, net, ship."
    ],
    [
      "John", 21, "21:18–19",
      "Peter will be led unwillingly in old age to a death that glorifies God.",
      "Fulfilled",
      "Fulfilled according to early Christian testimony",
      "Early church tradition consistently reports Peter's martyrdom in Rome, commonly by crucifixion. The New Testament does not narrate his death. Cross-references: 21:18 → Acts 21:11, 2 Corinthians 5:4; 21:19 → Numbers 14:24, Matthew 16:21. Concordances: 21:18 → girdedst, walkedst, gird; 21:19 → signifying, glorify, follow."
    ],
    [
      "John", 21, "21:20–23",
      "Jesus says that Peter must not base his own calling upon what happens to John; the statement does not promise that John will never die.",
      "Disputed",
      "Misunderstood saying clarified by the Gospel",
      "John explicitly corrects the rumor that the beloved disciple would not die. Jesus gave a hypothetical statement, not a prediction of immortality. Cross-references: 21:20 → John 13:23, John 20:2; 21:21 → Luke 13:23, Matthew 24:3; 21:22 → Matthew 16:27, Mark 9:1; 21:23 → Daniel 4:35, Acts 1:15. Concordances: 21:20 → betrayeth, leaned, supper; 21:21 → seeing, peter, what; 21:22 → tarry, follow, till; 21:23 → disciple, tarry, abroad."
    ]
  ];
  /*
   * Add the Gospel rows to the existing data.
   */
  data.push(...pack8Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order through John.
   */
  const pack8BookOrder = [
    "Genesis",
    "Exodus",
    "Leviticus",
    "Numbers",
    "Deuteronomy",
    "Joshua",
    "Judges",
    "Ruth",
    "1 Samuel",
    "2 Samuel",
    "1 Kings",
    "2 Kings",
    "1 Chronicles",
    "2 Chronicles",
    "Ezra",
    "Nehemiah",
    "Esther",
    "Job",
    "Psalms",
    "Proverbs",
    "Ecclesiastes",
    "Song of Solomon",
    "Isaiah",
    "Jeremiah",
    "Lamentations",
    "Ezekiel",
    "Daniel",
    "Hosea",
    "Joel",
    "Amos",
    "Obadiah",
    "Jonah",
    "Micah",
    "Nahum",
    "Habakkuk",
    "Zephaniah",
    "Haggai",
    "Zechariah",
    "Malachi",
    "Matthew",
    "Mark",
    "Luke",
    "John"
  ];
  const pack8ChapterCounts = {
    "Genesis": 50,
    "Exodus": 40,
    "Leviticus": 27,
    "Numbers": 36,
    "Deuteronomy": 34,
    "Joshua": 24,
    "Judges": 21,
    "Ruth": 4,
    "1 Samuel": 31,
    "2 Samuel": 24,
    "1 Kings": 22,
    "2 Kings": 25,
    "1 Chronicles": 29,
    "2 Chronicles": 36,
    "Ezra": 10,
    "Nehemiah": 13,
    "Esther": 10,
    "Job": 42,
    "Psalms": 150,
    "Proverbs": 31,
    "Ecclesiastes": 12,
    "Song of Solomon": 8,
    "Isaiah": 66,
    "Jeremiah": 52,
    "Lamentations": 5,
    "Ezekiel": 48,
    "Daniel": 12,
    "Hosea": 14,
    "Joel": 3,
    "Amos": 9,
    "Obadiah": 1,
    "Jonah": 4,
    "Micah": 7,
    "Nahum": 3,
    "Habakkuk": 3,
    "Zephaniah": 3,
    "Haggai": 2,
    "Zechariah": 14,
    "Malachi": 4,
    "Matthew": 28,
    "Mark": 16,
    "Luke": 24,
    "John": 21
  };
  const pack8NewBooks = [
    "Matthew",
    "Mark",
    "Luke",
    "John"
  ];
  /*
   * Add automatic chapter rows where no separately catalogued
   * prophetic unit exists.
   */
  pack8NewBooks.forEach(book => {
    for (
      let chapter = 1;
      chapter <= pack8ChapterCounts[book];
      chapter++
    ) {
      const chapterHasEntry = data.some(row =>
        row.book === book &&
        Number(row.chapter) === chapter
      );
      if (!chapterHasEntry) {
        data.push({
          book,
          chapter,
          passage: "—",
          prophecy: "No new explicit predictive prophecy.",
          category: "No explicit prophecy",
          status: "—",
          fulfillment:
            "This chapter contains narrative, teaching, miracles, " +
            "dialogue or parables but no separately catalogued " +
            "predictive prophecy under the stated method."
        });
      }
    }
  });
  /*
   * Ensure Future category styling.
   */
  if (!document.getElementById("pack8FutureStyle")) {
    const style = document.createElement("style");
    style.id = "pack8FutureStyle";
    style.textContent = `
      .badge.future {
        color: #7c2d12;
        background: #ffedd5;
      }
    `;
    document.head.appendChild(style);
  }
  /*
   * Status badge classes.
   */
  badgeClass = function(category) {
    const classes = {
      "Fulfilled": "fulfilled",
      "Ongoing": "ongoing",
      "Partial / ongoing": "partial",
      "Conditional": "conditional",
      "Future": "future",
      "Disputed": "disputed",
      "Restatement": "restatement",
      "Introductory": "introductory",
      "No explicit prophecy": "none"
    };
    return classes[category] || "none";
  };
  /*
   * Rebuild category filter.
   */
  const previouslySelectedCategory =
    categoryFilter.value;
  const pack8CategoryOrder = [
    "Fulfilled",
    "Ongoing",
    "Partial / ongoing",
    "Conditional",
    "Future",
    "Disputed",
    "Restatement",
    "Introductory",
    "No explicit prophecy"
  ];
  categoryFilter.innerHTML =
    '<option value="">All status categories</option>';
  pack8CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previouslySelectedCategory &&
    pack8CategoryOrder.includes(
      previouslySelectedCategory
    )
  ) {
    categoryFilter.value = previouslySelectedCategory;
  }
  /*
   * Replace the previous Book filter.
   */
  const previousBookFilter =
    document.getElementById("bookFilter");
  const previouslySelectedBook =
    previousBookFilter.value;
  const bookFilterElement =
    previousBookFilter.cloneNode(false);
  bookFilterElement.id = "bookFilter";
  bookFilterElement.setAttribute(
    "aria-label",
    "Filter by book"
  );
  bookFilterElement.innerHTML =
    '<option value="">All books</option>' +
    pack8BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (
    pack8BookOrder.includes(previouslySelectedBook)
  ) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild the Chapter filter.
   */
  function rebuildPack8ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack8ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack8ChapterCounts));
    chapterFilter.innerHTML =
      '<option value="">All chapters</option>';
    for (
      let chapter = 1;
      chapter <= maximumChapter;
      chapter++
    ) {
      const option = document.createElement("option");
      option.value = chapter;
      option.textContent = "Chapter " + chapter;
      chapterFilter.appendChild(option);
    }
    if (
      previousChapter &&
      Number(previousChapter) <= maximumChapter
    ) {
      chapterFilter.value = previousChapter;
    } else {
      chapterFilter.value = "";
    }
  }
  rebuildPack8ChapterFilter();
  /*
   * Canonical sorting through John.
   */
  compareRows = function(a, b) {
    const bookA = pack8BookOrder.indexOf(a.book);
    const bookB = pack8BookOrder.indexOf(b.book);
    if (sortKey === "book") {
      const bookComparison =
        (bookA - bookB) * sortDirection;
      if (bookComparison !== 0) {
        return bookComparison;
      }
      const chapterComparison =
        (Number(a.chapter) - Number(b.chapter)) *
        sortDirection;
      if (chapterComparison !== 0) {
        return chapterComparison;
      }
      return String(a.passage).localeCompare(
        String(b.passage),
        undefined,
        {
          numeric: true,
          sensitivity: "base"
        }
      ) * sortDirection;
    }
    if (sortKey === "chapter") {
      if (bookA !== bookB) {
        return bookA - bookB;
      }
      const chapterComparison =
        (Number(a.chapter) - Number(b.chapter)) *
        sortDirection;
      if (chapterComparison !== 0) {
        return chapterComparison;
      }
      return String(a.passage).localeCompare(
        String(b.passage),
        undefined,
        {
          numeric: true,
          sensitivity: "base"
        }
      );
    }
    const first = String(a[sortKey] ?? "");
    const second = String(b[sortKey] ?? "");
    const primaryComparison = first.localeCompare(
      second,
      undefined,
      {
        numeric: true,
        sensitivity: "base"
      }
    ) * sortDirection;
    if (primaryComparison !== 0) {
      return primaryComparison;
    }
    if (bookA !== bookB) {
      return bookA - bookB;
    }
    return Number(a.chapter) - Number(b.chapter);
  };
  /*
   * Filtering through John.
   */
  getFilteredRows = function() {
    const query =
      searchInput.value.trim().toLowerCase();
    const selectedBook =
      bookFilterElement.value;
    const selectedChapter =
      chapterFilter.value;
    const selectedCategory =
      categoryFilter.value;
    return data
      .filter(row => {
        const searchableText = [
          row.book,
          row.chapter,
          row.passage,
          row.prophecy,
          row.category,
          row.status,
          row.fulfillment
        ].join(" ").toLowerCase();
        const matchesSearch =
          query === "" ||
          searchableText.includes(query);
        const matchesBook =
          selectedBook === "" ||
          row.book === selectedBook;
        const matchesChapter =
          selectedChapter === "" ||
          Number(row.chapter) ===
            Number(selectedChapter);
        const matchesCategory =
          selectedCategory === "" ||
          row.category === selectedCategory;
        const matchesProphecyOnly =
          !prophecyOnly.checked ||
          row.category !== "No explicit prophecy";
        return (
          matchesSearch &&
          matchesBook &&
          matchesChapter &&
          matchesCategory &&
          matchesProphecyOnly
        );
      })
      .sort(compareRows);
  };
  bookFilterElement.addEventListener(
    "change",
    () => {
      rebuildPack8ChapterFilter();
      renderTable();
    }
  );
  /*
   * Reset support.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack8ChapterFilter();
    renderTable();
  });
  /*
   * Replace previous CSV export button.
   */
  const currentExportButton =
    document.getElementById("exportButton");
  const replacementExportButton =
    currentExportButton.cloneNode(true);
  currentExportButton.parentNode.replaceChild(
    replacementExportButton,
    currentExportButton
  );
  function pack8CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack8CSV() {
    const exportRows = getFilteredRows();
    const headers = [
      "Book",
      "Chapter",
      "Passage",
      "Prophecy or Promise",
      "Category",
      "Status",
      "How Fulfilled or Interpreted"
    ];
    const rows = [
      headers,
      ...exportRows.map(row => [
        row.book,
        row.chapter,
        row.passage,
        row.prophecy,
        row.category,
        row.status,
        row.fulfillment
      ])
    ];
    const csv =
      "\uFEFF" +
      rows
        .map(row =>
          row.map(pack8CSVCell).join(",")
        )
        .join("\r\n");
    const blob = new Blob(
      [csv],
      {
        type: "text/csv;charset=utf-8;"
      }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      "kjv-prophecies-genesis-through-john.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack8CSV
  );
  /*
   * Update title and subtitle.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through John",
    "Books 1–43: Genesis through John — " +
      "book-by-book and chapter-by-chapter"
  );
  /*
   * Add interpretation note.
   */
  const notice = document.querySelector(".notice");
  if (
    notice &&
    !document.getElementById("pack8InterpretationNote")
  ) {
    const note = document.createElement("div");
    note.id = "pack8InterpretationNote";
    note.style.marginTop = "10px";
    note.innerHTML =
      "<strong>Gospels note:</strong> This pack includes " +
      "Old Testament passages that the Gospel writers identify " +
      "as fulfilled, Christ's near-term predictions and his " +
      "prophecies of resurrection, judgment and return. " +
      "Olivet Discourse passages are marked <em>disputed</em> " +
      "or <em>partial</em> where AD 70, futurist and combined " +
      "interpretations differ. Mark 16:9–20 is included because " +
      "the project uses the KJV, with its textual status noted.";
    notice.appendChild(note);
  }
  renderTable();
})();
