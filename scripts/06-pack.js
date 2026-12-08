
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 6: Jeremiah through Daniel
   *
   * Requires:
   *   Base Genesis file
   *   Data Packs 2–5
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 6 requires the Genesis–Isaiah tracker " +
      "with Packs 2–5 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack6Loaded === "true") {
    console.warn("Prophecy Data Pack 6 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack6Loaded = "true";
  const pack6Rows = [
    [
      "Jeremiah", 1, "1:5–10",
      "Jeremiah is appointed as a prophet to nations and kingdoms, with authority to announce uprooting, destruction, building and planting.",
      "Introductory",
      "Fulfilled through Jeremiah's prophetic ministry",
      "Jeremiah announced the downfall of Judah and surrounding nations and also foretold restoration after exile. Cross-references: 1:5 → Luke 1:15, Isaiah 44:2; 1:6 → Exodus 4:1, 1 Kings 3:7; 1:7 → Matthew 28:20, Ezekiel 2:3; 1:8 → Matthew 10:26, Exodus 3:12; 1:9 → Matthew 10:19, Deuteronomy 18:16–18; 1:10 → Revelation 11:3, 1 Kings 17:1. Concordances: 1:5 → camest, formed, ordained; 1:6 → ah, cannot, child; 1:7 → command, whatsoever, child; 1:8 → faces, afraid, deliver; 1:9 → touched, mouth, words; 1:10 → throw, pull, plant."
    ],
    [
      "Jeremiah", 1, "1:11–12",
      "The almond-rod vision signifies that God is watching over his word to perform it.",
      "Fulfilled",
      "Fulfilled throughout Jeremiah's ministry",
      "The announced Babylonian judgments, exile, fall of nations and eventual restoration occurred according to Jeremiah's prophecies. Cross-references: 1:11 → Numbers 17:8, Isaiah 55:11; 1:12 → Luke 10:28, Deuteronomy 18:17. Concordances: 1:11 → almond, seest, rod; 1:12 → hasten, perform, well."
    ],
    [
      "Jeremiah", 1, "1:13–16",
      "Disaster will break upon Judah from the north because the people have worshipped idols.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Babylonian armies invaded from the north, captured Jerusalem and exiled Judah. Cross-references: 1:13 → 2 Corinthians 13:1, Genesis 41:32; 1:14 → Isaiah 41:25, Joel 2:20; 1:15 → Deuteronomy 28:49, Isaiah 22:7; 1:16 → Matthew 23:35, Deuteronomy 28:20. Concordances: 1:13 → seething, pot, seest; 1:14 → north, break, inhabitants; 1:15 → entering, kingdoms, walls; 1:16 → touching, utter, worshipped."
    ],
    [
      "Jeremiah", 1, "1:17–19",
      "Judah's kings, princes, priests and people will oppose Jeremiah but will not prevail because God will preserve him.",
      "Fulfilled",
      "Fulfilled",
      "Jeremiah experienced imprisonment, threats and persecution but survived Jerusalem's fall and completed his ministry. Cross-references: 1:17 → Luke 12:35, Exodus 3:12; 1:18 → John 1:42, Isaiah 50:7; 1:19 → Joshua 1:9, Psalms 129:2. Concordances: 1:17 → confound, gird, dismayed; 1:18 → defenced, brasen, pillar; 1:19 → prevail, fight, deliver."
    ],
    [
      "Jeremiah", 2, "2:35–37",
      "Judah will be ashamed of trusting Egypt just as it had been ashamed of trusting Assyria.",
      "Fulfilled",
      "Fulfilled historically",
      "Egypt failed to protect Judah from Babylon. Pharaoh's temporary intervention did not prevent Jerusalem's destruction. Cross-references: 2:35 → 1 John 1:8, Job 33:9; 2:36 → Isaiah 20:5, Ezekiel 29:7; 2:37 → Numbers 14:41, Isaiah 10:4. Concordances: 2:35 → plead, innocent, sayest; 2:36 → gaddest, change, assyria; 2:37 → confidences, rejected, prosper."
    ],
    [
      "Jeremiah", 3, "3:12–14",
      "If unfaithful Israel returns to God, he will show mercy and gather a remnant to Zion.",
      "Conditional",
      "Restoration fulfilled in part",
      "A remnant returned after the Babylonian exile. The broader restoration of Israel remains disputed. Cross-references: 3:12 → Romans 5:20, Deuteronomy 4:29; 3:13 → 1 John 1:8, Leviticus 26:40; 3:14 → Romans 9:27, Isaiah 1:9. Concordances: 3:12 → backsliding, proclaim, merciful; 3:13 → acknowledge, transgressed, green; 3:14 → backsliding, married, family."
    ],
    [
      "Jeremiah", 3, "3:14–18",
      "Faithful shepherds will lead God's people, Jerusalem will become the LORD's throne, nations will gather there and Judah and Israel will be reunited.",
      "Partial / ongoing",
      "Post-exilic and Messianic fulfillment inaugurated",
      "Judah returned from exile and some Israelites were reunited with it. The gathering of all nations and complete reunification are understood by many as Messianic or future. Cross-references: 3:14 → Romans 9:27, Isaiah 1:9; 3:15 → Luke 12:42, 1 Samuel 13:14; 3:16 → Matthew 3:9, Isaiah 60:22; 3:17 → Galatians 4:26, Genesis 8:21; 3:18 → Genesis 12:7, Isaiah 11:11. Concordances: 3:14 → backsliding, married, family; 3:15 → pastors, feed, understanding; 3:16 → visit, multiplied, increased; 3:17 → imagination, throne, call; 3:18 → north, walk, inheritance."
    ],
    [
      "Jeremiah", 4, "4:1–4",
      "If Judah sincerely repents and removes its abominations, judgment can be avoided and nations will bless themselves in the LORD.",
      "Conditional",
      "The national condition was not maintained",
      "Some reforms occurred, but persistent rebellion ultimately brought Babylonian conquest. Cross-references: 4:1 → Ephesians 4:22, Deuteronomy 27:15; 4:2 → Galatians 3:8, Genesis 22:18; 4:3 → Galatians 6:7, Genesis 3:18; 4:4 → Mark 9:43, Leviticus 26:28. Concordances: 4:1 → remove, abominations, wilt; 4:2 → swear, liveth, bless; 4:3 → fallow, sow, thorns; 4:4 → foreskins, circumcise, quench."
    ],
    [
      "Jeremiah", 4, "4:5–18",
      "A destroyer from the north will besiege Judah, devastate its cities and bring anguish upon Jerusalem.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Nebuchadnezzar's armies invaded Judah, besieged Jerusalem and destroyed the city. Cross-references: 4:5 → Joshua 10:20, Isaiah 28:19; 4:6 → Isaiah 62:10, Ezekiel 9:1–2; 4:7 → Leviticus 26:31, Isaiah 1:7; 4:8 → Isaiah 5:25, Ezekiel 21:12; 4:9 → Acts 13:41, 2 Kings 25:4; 4:10 → 2 Thessalonians 2:9, Exodus 9:14; 4:11 → Matthew 3:12, Isaiah 22:4; 4:12 → Ezekiel 5:8, Jeremiah 1:16; 4:13 → Matthew 24:30, Deuteronomy 28:49; 4:14 → James 4:8, Isaiah 55:7; 4:15 → Joshua 20:7, Judges 18:29; 4:16 → Deuteronomy 28:49, Isaiah 34:1; 4:17 → Luke 19:43, Isaiah 1:8; 4:18 → Isaiah 50:1, Job 20:5. Concordances: 4:5 → defenced, publish, assemble; 4:6 → retire, standard, stay; 4:7 → thicket, destroyer, inhabitant; 4:8 → lament, gird, howl; 4:9 → wonder, astonished, perish; 4:10 → reacheth, ah, deceived; 4:11 → fan, cleanse, dry; 4:12 → sentence, wind, places; 4:13 → swifter, eagles, whirlwind; 4:14 → lodge, thoughts, wash; 4:15 → publisheth, declareth, dan; 4:16 → watchers, publish, mention; 4:17 → keepers, rebellious, field; 4:18 → procured, reacheth, bitter."
    ],
    [
      "Jeremiah", 4, "4:23–29",
      "Judah's land will become devastated and depopulated, although God will not make a complete end.",
      "Fulfilled",
      "Fulfilled in the Babylonian conquest",
      "Jerusalem and much of Judah became desolate, but survivors remained and a remnant later returned. Cross-references: 4:23 → Matthew 24:29, Isaiah 5:30; 4:24 → Isaiah 5:25, Ezekiel 38:20; 4:25 → Zephaniah 1:2–3, Hosea 4:3; 4:26 → Leviticus 26:31, Deuteronomy 29:23; 4:27 → Romans 9:27, Leviticus 26:31; 4:28 → Ephesians 1:9, Numbers 23:19; 4:29 → Luke 23:30, 2 Kings 25:4. Concordances: 4:23 → form, void, beheld; 4:24 → lightly, trembled, beheld; 4:25 → birds, beheld, heavens; 4:26 → fruitful, fierce, beheld; 4:27 → desolate, whole, full; 4:28 → black, purposed, repent; 4:29 → bowmen, thickets, climb."
    ],
    [
      "Jeremiah", 5, "5:10–19",
      "A powerful nation from afar will consume Judah's harvests, cities and families, but the nation will not be completely destroyed.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Babylon devastated Judah and carried many inhabitants into exile, while a remnant survived. Cross-references: 5:10 → Matthew 22:7, Isaiah 10:5; 5:11 → Hosea 5:7, Isaiah 48:8; 5:12 → 1 Thessalonians 5:2, Isaiah 28:14–15; 5:13 → Hosea 9:7, Job 6:26; 5:14 → Revelation 11:5, 2 Kings 1:10; 5:15 → Matthew 3:9, Deuteronomy 28:49; 5:16 → Romans 3:13, Isaiah 5:28; 5:17 → Leviticus 26:16, Deuteronomy 28:30; 5:18 → Romans 11:1, Ezekiel 9:8; 5:19 → Deuteronomy 4:25, 1 Kings 9:8. Concordances: 5:10 → battlements, walls, destroy; 5:11 → treacherously, dealt, very; 5:12 → belied, famine, sword; 5:13 → wind, become, prophets; 5:14 → devour, wood, hosts; 5:15 → understandest, language, ancient; 5:16 → quiver, sepulchre, open; 5:17 → impoverish, trustedst, vines; 5:18 → nevertheless, full, end; 5:19 → yours, served, strange."
    ],
    [
      "Jeremiah", 5, "5:20–25",
      "Judah's sins will withhold seasonal rain and agricultural blessing.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Jeremiah's period included drought, food shortage and failed harvests connected with covenant rebellion. Cross-references: 5:20 → Jeremiah 4:5, Jeremiah 46:14; 5:21 → Matthew 13:13, Isaiah 6:9; 5:22 → Revelation 15:4, Deuteronomy 28:58; 5:23 → Hebrews 3:12, Deuteronomy 31:27; 5:24 → James 5:7, Genesis 8:22; 5:25 → Deuteronomy 28:23, Lamentations 4:22. Concordances: 5:20 → publish, declare, jacob; 5:21 → foolish, ears, understanding; 5:22 → toss, placed, roar; 5:23 → revolting, revolted, rebellious; 5:24 → reserveth, weeks, latter; 5:25 → withholden, iniquities, sins."
    ],
    [
      "Jeremiah", 6, "6:1–8",
      "An army from the north will prepare a siege against Jerusalem; repentance is urged before the city becomes desolate.",
      "Conditional",
      "Warning fulfilled after repentance failed",
      "Judah did not turn permanently, and Babylon besieged and destroyed Jerusalem. Cross-references: 6:1 → Ezekiel 26:7, Joshua 15:63; 6:2 → Isaiah 1:8, Lamentations 2:1; 6:3 → Luke 19:43, Nahum 3:18; 6:4 → Isaiah 5:26, Joel 3:9; 6:5 → Isaiah 32:14, Hosea 8:14; 6:6 → Ezekiel 4:2, Zephaniah 3:1; 6:7 → James 3:10, Isaiah 1:6; 6:8 → Leviticus 26:34, Deuteronomy 32:29. Concordances: 6:1 → bethhaccerem, tekoa, appeareth; 6:2 → delicate, likened, comely; 6:3 → pitch, shepherds, tents; 6:4 → shadows, noon, evening; 6:5 → palaces, arise, destroy; 6:6 → hew, visited, oppression; 6:7 → wounds, casteth, grief; 6:8 → instructed, inhabited, depart."
    ],
    [
      "Jeremiah", 6, "6:22–26",
      "A cruel northern nation will come against Zion with horses, weapons and organized military power.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Babylonian armies invaded Judah and captured Jerusalem. Cross-references: 6:22 → Ezekiel 23:22, Habakkuk 1:6; 6:23 → Luke 21:25, Isaiah 5:26; 6:24 → 1 Thessalonians 5:3, Isaiah 21:3; 6:25 → Luke 19:43, 2 Chronicles 15:5; 6:26 → James 4:9, Isaiah 3:24. Concordances: 6:22 → sides, raised, north; 6:23 → roareth, cruel, ride; 6:24 → anguish, feeble, wax; 6:25 → enemy, walk, field; 6:26 → wallow, spoiler, lamentation."
    ],
    [
      "Jeremiah", 6, "6:9–21",
      "Israel's remnant will be gleaned like a vine, God will pour out his fury on old and young, the houses and fields will pass to others, evil will come because the people rejected his law, and stumblingblocks will be laid before them.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Jerusalem fell to Babylon and its population was deported. Compare the neighbouring oracles in Jeremiah 6:1–8 and 6:22–26. Cross-references: 6:9 → Revelation 14:18, Obadiah 1:5; 6:10 → Matthew 3:7, Psalms 40:8; 6:11 → Luke 17:34, Ezekiel 9:6; 6:12 → Deuteronomy 28:30, Isaiah 5:25; 6:13 → 2 Peter 2:3, Isaiah 28:7; 6:14 → 2 Peter 2:1, Isaiah 1:6; 6:15 → Matthew 15:14, Isaiah 3:9; 6:16 → Matthew 11:28, Isaiah 8:20; 6:17 → Acts 20:27, Isaiah 21:11; 6:18 → Deuteronomy 29:24, Psalms 50:4; 6:19 → John 3:19, Deuteronomy 4:26; 6:20 → Psalms 40:6, Isaiah 43:23; 6:21 → Romans 9:33, Isaiah 8:14–15. Concordances: 6:9 → grapegatherer, glean, throughly; 6:10 → warning, uncircumcised, delight; 6:11 → holding, aged, weary; 6:12 → stretch, fields, others; 6:13 → dealeth, covetousness, greatest; 6:14 → slightly, hurt, healed; 6:15 → blush, visit, nay; 6:16 → paths, souls, ask; 6:17 → watchmen, trumpet, sound; 6:18 → nations, congregation, hear; 6:19 → rejected, thoughts, hearkened; 6:20 → cane, acceptable, sheba; 6:21 → stumblingblocks, friend, perish."
    ],
    [
      "Jeremiah", 7, "7:12–15",
      "If Judah persists in sin, God will cast away Jerusalem's temple as he had abandoned the sanctuary at Shiloh.",
      "Conditional",
      "Fulfilled",
      "The Babylonians destroyed Solomon's temple in 586 BC. Cross-references: 7:12 → 1 Kings 9:7, Deuteronomy 12:5; 7:13 → Matthew 23:37, Isaiah 50:2; 7:14 → Matthew 24:1, Deuteronomy 28:52; 7:15 → Ezekiel 33:25, Hosea 1:4. Concordances: 7:12 → shiloh, wickedness, where; 7:13 → rising, speaking, early; 7:14 → shiloh, trust, wherein; 7:15 → ephraim, whole, seed."
    ],
    [
      "Jeremiah", 7, "7:20",
      "God's anger will be poured upon Judah's people, animals, trees and produce like an unquenchable fire.",
      "Fulfilled",
      "Fulfilled through Babylonian devastation",
      "War, siege and fire devastated Jerusalem and the surrounding land. Cross-references: 7:20 → Mark 9:43, Leviticus 26:28. Concordances: 7:20 → quenched, fury, poured."
    ],
    [
      "Jeremiah", 7, "7:29–34",
      "Tophet will become the valley of slaughter, corpses will remain unburied and joy will cease from Judah's cities.",
      "Fulfilled",
      "Fulfilled in the Babylonian conquest",
      "Siege and warfare produced widespread death, depopulation and the cessation of ordinary life. Cross-references: 7:29 → Matthew 3:7, Isaiah 15:2; 7:30 → Ezekiel 7:20, Daniel 9:27; 7:31 → 2 Kings 23:20, Isaiah 57:5; 7:32 → Leviticus 26:30, Ezekiel 6:4–5; 7:33 → Revelation 19:17, Deuteronomy 8:20; 7:34 → Revelation 18:23, Leviticus 26:33. Concordances: 7:29 → lamentation, rejected, hair; 7:30 → pollute, abominations, sight; 7:31 → tophet, hinnom, valley; 7:32 → tophet, hinnom, bury; 7:33 → fray, carcases, fowls; 7:34 → bride, mirth, bridegroom."
    ],
    [
      "Jeremiah", 8, "8:1–3",
      "The bones of Judah's kings, priests, prophets and inhabitants will be removed from their graves and exposed before the heavenly bodies they worshipped.",
      "Fulfilled",
      "Broadly fulfilled through desecration by conquerors",
      "Ancient conquerors commonly desecrated tombs and exposed remains. The prophecy portrays Judah's idols as unable to save their worshippers. Cross-references: 8:1 → 1 Kings 13:2, 2 Kings 23:16; 8:2 → Acts 7:42, 2 Kings 9:36–37; 8:3 → Revelation 6:16, Leviticus 26:33. Concordances: 8:1 → graves, bones, inhabitants; 8:2 → dung, moon, worshipped; 8:3 → residue, driven, rather."
    ],
    [
      "Jeremiah", 8, "8:10–17",
      "Judah's possessions will pass to others, and invading forces will bring serpentine, incurable judgment.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Property was seized, cities were captured and the people suffered death and exile. Cross-references: 8:10 → 2 Peter 2:1, Deuteronomy 28:30; 8:11 → Ezekiel 13:10, Micah 2:11; 8:12 → Philippians 3:19, Deuteronomy 32:35; 8:13 → Matthew 21:19, Leviticus 26:20; 8:14 → Matthew 27:34, Deuteronomy 32:32; 8:15 → 1 Thessalonians 5:3, Ezekiel 7:25; 8:16 → 1 Corinthians 10:26, Nahum 1:4; 8:17 → Revelation 9:19, Deuteronomy 32:24. Concordances: 8:10 → dealeth, covetousness, greatest; 8:11 → slightly, hurt, healed; 8:12 → blush, visitation, nay; 8:13 → fade, leaf, figs; 8:14 → silent, defenced, gall; 8:15 → health, trouble, looked; 8:16 → snorting, neighing, trembled; 8:17 → cockatrices, charmed, bite."
    ],
    [
      "Jeremiah", 9, "9:11–16",
      "Jerusalem will become heaps, Judah's cities will be desolate and the people will be scattered among foreign nations.",
      "Fulfilled",
      "Fulfilled",
      "Babylon destroyed Jerusalem and deported Judah's inhabitants. Cross-references: 9:11 → Revelation 18:2, Deuteronomy 29:23; 9:12 → Matthew 24:15, Deuteronomy 29:22; 9:13 → Deuteronomy 31:16, 2 Chronicles 7:19; 9:14 → Romans 1:21, Zechariah 1:4; 9:15 → Revelation 8:11, Deuteronomy 28:36; 9:16 → James 1:1, Leviticus 26:33. Concordances: 9:11 → dragons, den, heaps; 9:12 → perisheth, passeth, understand; 9:13 → obeyed, forsaken, walked; 9:14 → imagination, baalim, taught; 9:15 → wormwood, gall, feed; 9:16 → scatter, consumed, heathen."
    ],
    [
      "Jeremiah", 9, "9:7–10",
      "God will melt and try his people, and the land will be made a waste so that neither man nor beast passes through it.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Judah was devastated and its inhabitants carried away; see Jeremiah 9:11–16. Cross-references: 9:7 → 1 Peter 1:7, Isaiah 1:25; 9:8 → Matthew 26:48, 2 Samuel 3:27; 9:9 → Isaiah 1:24, Joel 1:19; 9:10 → Isaiah 49:19, Ezekiel 6:6. Concordances: 9:7 → melt, try, hosts; 9:8 → peaceably, arrow, shot; 9:9 → avenged, visit, nation; 9:10 → wailing, habitations, lamentation."
    ],
    [
      "Jeremiah", 9, "9:25–26",
      "The days are coming when God will punish all the circumcised together with the uncircumcised, naming Egypt, Judah, Edom, Ammon, Moab and the distant peoples.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "The nations named here, along with Judah, are judged through Babylon in the oracles of Jeremiah 46–49. Cross-references: 9:25 → Romans 2:8, Leviticus 26:41; 9:26 → Acts 7:51, Leviticus 26:41. Concordances: 9:25 → punish, circumcised, uncircumcised; 9:26 → utmost, corners, uncircumcised."
    ],
    [
      "Jeremiah", 10, "10:17–22",
      "Judah's inhabitants will be violently expelled as a northern army makes the cities desolate.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Jerusalem fell and much of Judah's population was killed or exiled. Cross-references: 10:17 → Matthew 24:15, Ezekiel 12:3; 10:18 → Deuteronomy 28:63, 1 Samuel 25:29; 10:19 → Isaiah 8:17, Micah 7:9; 10:20 → Isaiah 49:20, Job 7:8; 10:21 → John 10:12, Isaiah 56:10; 10:22 → Habakkuk 1:6, Malachi 1:3. Concordances: 10:17 → wares, fortress, inhabitant; 10:18 → sling, distress, once; 10:19 → wound, grief, grievous; 10:20 → curtains, cords, spoiled; 10:21 → pastors, brutish, prosper; 10:22 → commotion, bruit, dragons."
    ],
    [
      "Jeremiah", 11, "11:6–13",
      "The curses of the covenant will come upon Judah because the people refused to obey and turned to idols.",
      "Fulfilled",
      "Fulfilled historically",
      "The Babylonian conquest and exile correspond with the covenant curses in Deuteronomy. Cross-references: 11:6 → John 13:17, Deuteronomy 4:1; 11:7 → Ephesians 4:17, Exodus 23:21; 11:8 → Leviticus 26:14, Deuteronomy 28:15; 11:9 → Matthew 21:38, Ezekiel 22:25; 11:10 → Hebrews 8:9, Leviticus 26:15; 11:11 → Luke 13:24, 2 Kings 22:16; 11:12 → Deuteronomy 32:37, Judges 10:14; 11:13 → Deuteronomy 32:16, Hosea 10:1. Concordances: 11:6 → proclaim, streets, covenant; 11:7 → protesting, protested, earnestly; 11:8 → inclined, imagination, obeyed; 11:9 → conspiracy, inhabitants, found; 11:10 → forefathers, refused, iniquities; 11:11 → escape, hearken, able; 11:12 → trouble, incense, cry; 11:13 → shameful, altars, baal."
    ],
    [
      "Jeremiah", 11, "11:14",
      "God will refuse to hear the people when they cry to him in their trouble.",
      "Fulfilled",
      "Fulfilled",
      "Jeremiah is forbidden to intercede for the people, and the judgment falls in Jeremiah 39–44. Cross-references: 11:14 → 1 John 5:16, Exodus 32:10. Concordances: 11:14 → lift, prayer, trouble."
    ],
    [
      "Jeremiah", 11, "11:21–23",
      "The men of Anathoth who sought Jeremiah's death will die by the sword and famine, leaving no surviving remnant among the conspirators.",
      "Fulfilled",
      "Fulfilled during Babylonian judgment",
      "Anathoth lay within the territory devastated by Babylon. Scripture does not separately narrate the death of each conspirator. Cross-references: 11:21 → Matthew 10:21, Isaiah 30:10; 11:22 → 1 Thessalonians 2:15, 2 Chronicles 36:17; 11:23 → Luke 19:44, Isaiah 14:20. Concordances: 11:21 → anathoth, prophesy, seek; 11:22 → punish, famine, daughters; 11:23 → visitation, anathoth, remnant."
    ],
    [
      "Jeremiah", 12, "12:7–13",
      "God will abandon his house and inheritance to enemies, leaving the land desolate because of its rebellion.",
      "Fulfilled",
      "Fulfilled",
      "The temple, Jerusalem and Judah were handed over to Babylonian destruction. Cross-references: 12:7 → Luke 21:24, Deuteronomy 33:12; 12:8 → Hosea 9:15, Amos 6:8; 12:9 → Revelation 17:16, Isaiah 2:11–12; 12:10 → Luke 20:9, Isaiah 3:14; 12:11 → Isaiah 42:25, Malachi 2:2; 12:12 → Matthew 24:21, Leviticus 26:33; 12:13 → Romans 6:21, Leviticus 26:16. Concordances: 12:7 → dearly, heritage, forsaken; 12:8 → crieth, heritage, forest; 12:9 → speckled, assemble, bird; 12:10 → pastors, trodden, pleasant; 12:11 → mourneth, layeth, desolate; 12:12 → spoilers, devour, places; 12:13 → revenues, pain, reap."
    ],
    [
      "Jeremiah", 12, "12:14–17",
      "God will uproot Judah's hostile neighbors but later restore them if they learn the worship of the LORD; persistent disobedience will bring destruction.",
      "Conditional",
      "Partial historical fulfillment",
      "Babylon subdued Judah's neighboring nations. Several peoples continued or were restored, while the complete conversion described remains unrealized. Cross-references: 12:14 → Deuteronomy 30:3, Isaiah 11:11; 12:15 → Deuteronomy 3:20, Isaiah 23:17; 12:16 → Romans 11:17, Isaiah 2:3; 12:17 → Luke 19:27, Psalms 2:8. Concordances: 12:14 → neighbours, pluck, touch; 12:15 → plucked, heritage, compassion; 12:16 → learn, diligently, baal; 12:17 → pluck, obey, utterly."
    ],
    [
      "Jeremiah", 13, "13:9–14",
      "Judah's pride will be ruined, and its inhabitants and rulers will be broken through overwhelming judgment.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "The monarchy collapsed, Jerusalem was destroyed and the population was scattered. Cross-references: 13:9 → James 4:6, Leviticus 26:19; 13:10 → Hebrews 12:25, Ecclesiastes 11:9; 13:11 → 1 Peter 2:9, Exodus 19:5; 13:12 → Ezekiel 24:19, Jeremiah 25:16; 13:13 → Psalms 75:8, Isaiah 29:9; 13:14 → Matthew 10:21, Judges 7:20. Concordances: 13:9 → mar, pride, manner; 13:10 → imagination, refuse, girdle; 13:11 → cleaveth, cleave, girdle; 13:12 → bottle, certainly, filled; 13:13 → drunkenness, fill, sit; 13:14 → dash, pity, spare."
    ],
    [
      "Jeremiah", 13, "13:18–19",
      "The king and queen mother will lose their crowns, southern cities will be shut and Judah will be carried captive.",
      "Fulfilled",
      "Fulfilled",
      "Jehoiachin and the queen mother were deported in 2 Kings 24:12–15, and the kingdom later fell completely. Cross-references: 13:18 → James 4:10, 2 Kings 24:12; 13:19 → Leviticus 26:31, Deuteronomy 28:15. Concordances: 13:18 → principalities, humble, queen; 13:19 → wholly, captive, shut."
    ],
    [
      "Jeremiah", 13, "13:20–27",
      "Jerusalem's shame will be publicly exposed because of its spiritual adultery.",
      "Fulfilled",
      "Fulfilled through conquest and exile",
      "Judah was humiliated before surrounding nations when Babylon captured Jerusalem. Cross-references: 13:20 → John 10:12, Isaiah 56:9; 13:21 → 1 Thessalonians 5:3, Isaiah 10:3; 13:22 → Luke 5:21, Deuteronomy 7:17; 13:23 → Matthew 19:24, Isaiah 1:5; 13:24 → Luke 21:24, Leviticus 26:33; 13:25 → Matthew 24:51, Deuteronomy 32:16; 13:26 → Isaiah 47:3, Ezekiel 16:37; 13:27 → Matthew 11:21, Isaiah 57:7. Concordances: 13:20 → beautiful, flock, lift; 13:21 → sorrows, travail, punish; 13:22 → heels, skirts, discovered; 13:23 → accustomed, spots, leopard; 13:24 → stubble, scatter, passeth; 13:25 → falsehood, trusted, measures; 13:26 → skirts, discover, appear; 13:27 → neighings, adulteries, lewdness."
    ],
    [
      "Jeremiah", 14, "14:10–16",
      "Judah will suffer sword, famine and pestilence, and the false prophets promising peace will die through the same judgments.",
      "Fulfilled",
      "Fulfilled during the Babylonian crisis",
      "Siege, war, hunger and disease devastated Judah despite false assurances of peace. Cross-references: 14:10 → Hebrews 8:12, Hosea 8:13; 14:11 → Exodus 32:10, Jeremiah 11:14; 14:12 → Ezekiel 5:12–13, Micah 3:4; 14:13 → 2 Peter 2:1, Ezekiel 13:10; 14:14 → 2 Thessalonians 2:9, Deuteronomy 18:20; 14:15 → 2 Peter 2:1, Deuteronomy 18:20; 14:16 → Revelation 16:1, Isaiah 9:16. Concordances: 14:10 → refrained, wander, accept; 14:11 → pray, good, people; 14:12 → accept, oblation, pestilence; 14:13 → assured, ah, famine; 14:14 → divination, deceit, nought; 14:15 → prophesy, famine, consumed; 14:16 → bury, pour, streets."
    ],
    [
      "Jeremiah", 15, "15:1–9",
      "Judah will be assigned to death, sword, famine and captivity because of persistent sin, particularly that associated with Manasseh.",
      "Fulfilled",
      "Fulfilled",
      "Babylonian war, siege and deportation brought the stated judgments. Cross-references: 15:1 → Hebrews 9:24, Genesis 19:27; 15:2 → Revelation 6:3, Isaiah 10:4; 15:3 → Revelation 6:8, Leviticus 26:16; 15:4 → Leviticus 26:33, Deuteronomy 28:25; 15:5 → 1 Samuel 10:4, Psalms 69:20; 15:6 → Isaiah 1:4, Ezekiel 12:26; 15:7 → Matthew 3:12, Deuteronomy 28:18; 15:8 → Luke 21:35, Isaiah 3:25; 15:9 → Isaiah 47:9, Lamentations 4:10. Concordances: 15:1 → mind, samuel, could; 15:2 → famine, whither, captivity; 15:3 → kinds, tear, dogs; 15:4 → kingdoms, removed, hezekiah; 15:5 → bemoan, pity, doest; 15:6 → repenting, backward, weary; 15:7 → bereave, fan, since; 15:8 → noonday, spoiler, terrors; 15:9 → languisheth, borne, residue."
    ],
    [
      "Jeremiah", 15, "15:13–14",
      "The nation's substance and treasures will be given up as spoil without price because of its sins, and the people will pass with their enemies into a land they do not know.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "The temple treasury was carried off and Judah deported; see 2 Kings 24:13 and Jeremiah 52:17–23. Cross-references: 15:13 → Isaiah 52:3, Psalms 44:12; 15:14 → Hebrews 12:29, Leviticus 26:38. Concordances: 15:13 → price, borders, substance; 15:14 → kindled, knowest, burn."
    ],
    [
      "Jeremiah", 15, "15:19–21",
      "If Jeremiah remains faithful, God will preserve him from violent opponents.",
      "Conditional",
      "Fulfilled",
      "Jeremiah continued his ministry and survived the fall of Jerusalem. Cross-references: 15:19 → Luke 1:19, 1 Kings 17:1; 15:20 → Acts 18:9, Isaiah 7:14; 15:21 → Romans 16:20, Isaiah 25:3. Concordances: 15:19 → vile, precious, return; 15:20 → brasen, prevail, fenced; 15:21 → redeem, terrible, deliver."
    ],
    [
      "Jeremiah", 16, "16:1–9",
      "Children born in the land and many of their parents will die without ordinary mourning or burial, and normal celebrations will cease.",
      "Fulfilled",
      "Fulfilled during siege and conquest",
      "Babylonian warfare, famine and disease caused widespread death and ended ordinary social life. Cross-references: 16:1 → Jeremiah 1:2, Jeremiah 1:4; 16:2 → Matthew 24:19, Genesis 19:14; 16:3 → Jeremiah 6:21, Jeremiah 16:5; 16:4 → Revelation 19:17, Deuteronomy 28:22; 16:5 → Revelation 6:4, Deuteronomy 31:17; 16:6 → Revelation 6:15, Isaiah 9:14; 16:7 → Ezekiel 24:17, Hosea 9:4; 16:8 → Matthew 24:38, Isaiah 22:12; 16:9 → Revelation 18:22, Isaiah 24:7. Concordances: 16:1 → word, saying, also; 16:2 → daughters, wife, place; 16:3 → mothers, begat, born; 16:4 → deaths, lamented, carcases; 16:5 → bemoan, lament, lovingkindness; 16:6 → bald, lament, small; 16:7 → tear, consolation, mourning; 16:8 → feasting, sit, drink; 16:9 → bride, mirth, bridegroom."
    ],
    [
      "Jeremiah", 16, "16:10–13",
      "Because Judah served foreign gods, the people will be cast into a foreign land where they will serve other gods.",
      "Fulfilled",
      "Fulfilled in Babylonian exile",
      "Judah was deported to Babylon and lived under a pagan imperial system. Cross-references: 16:10 → Deuteronomy 29:24, 1 Kings 9:8; 16:11 → 1 Peter 4:3, Deuteronomy 29:25; 16:12 → 2 Timothy 3:13, Genesis 8:21; 16:13 → Leviticus 18:27, Deuteronomy 4:26. Concordances: 16:10 → pronounced, committed, shew; 16:11 → worshipped, served, forsaken; 16:12 → imagination, worse, hearken; 16:13 → favour, serve, gods."
    ],
    [
      "Jeremiah", 16, "16:14–15",
      "A future restoration from many northern lands will become so significant that it is compared with the Exodus from Egypt.",
      "Partial / ongoing",
      "Return from Babylon fulfilled; broader gathering disputed",
      "Persian decrees allowed Jewish exiles to return. Many interpreters expect a still wider future restoration. Cross-references: 16:14 → Deuteronomy 20:1, Isaiah 43:18; 16:15 → Genesis 28:15, Deuteronomy 30:3. Concordances: 16:14 → liveth, egypt, more; 16:15 → lands, driven, liveth."
    ],
    [
      "Jeremiah", 16, "16:16–18",
      "God will send fishers and hunters to locate Judah's people and repay their idolatry before restoration.",
      "Fulfilled",
      "Fulfilled through invading and deporting armies",
      "Babylonian forces searched the land, captured fugitives and deported survivors. Cross-references: 16:16 → Luke 17:34, Isaiah 7:19; 16:17 → 1 Corinthians 4:5, 2 Chronicles 16:9; 16:18 → Revelation 18:6, Leviticus 18:27. Concordances: 16:16 → hunters, fishers, hunt; 16:17 → hid, ways, iniquity; 16:18 → detestable, carcases, double."
    ],
    [
      "Jeremiah", 16, "16:19–21",
      "Nations will eventually recognize the worthlessness of inherited idols and come to know the LORD's power.",
      "Partial / ongoing",
      "Being fulfilled through the gospel",
      "People from many nations have abandoned idols and worshipped Israel's God through Christ, but universal acknowledgment remains future. Cross-references: 16:19 → Revelation 7:9, Psalms 22:27; 16:20 → Galatians 1:8, Hosea 8:4; 16:21 → Exodus 9:14, Isaiah 43:3. Concordances: 16:19 → inherited, fortress, profit; 16:20 → gods, himself, make; 16:21 → once, cause, might."
    ],
    [
      "Jeremiah", 17, "17:19–27",
      "If Jerusalem keeps the Sabbath, the Davidic city will endure; if it refuses, fire will consume its gates and palaces.",
      "Conditional",
      "Judgment fulfilled after disobedience",
      "Jerusalem continued violating the covenant, and Babylon burned the city and its palaces. Cross-references: 17:19 → Acts 5:20, Proverbs 1:20; 17:20 → Revelation 2:29, Ezekiel 2:7; 17:21 → Mark 4:24, Deuteronomy 11:16; 17:22 → Luke 6:5, Exodus 16:23; 17:23 → John 3:19, Zephaniah 3:7; 17:24 → 2 Peter 1:5, Deuteronomy 11:13; 17:25 → Luke 1:32, 1 Samuel 8:11; 17:26 → 1 Peter 2:5, Isaiah 58:13; 17:27 → Mark 9:43, Deuteronomy 32:22. Concordances: 17:19 → whereby, gates, gate; 17:20 → gates, enter, inhabitants; 17:21 → burden, heed, sabbath; 17:22 → hallow, burden, carry; 17:23 → stiff, inclined, instruction; 17:24 → hallow, diligently, burden; 17:25 → riding, sitting, remain; 17:26 → bringing, plain, sacrifices; 17:27 → hallow, quenched, kindle."
    ],
    [
      "Jeremiah", 17, "17:3–4",
      "God will give Judah's substance and treasures to the spoil, and cause the people to serve their enemies in a land they do not know.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Jerusalem was plundered by Babylon and its people exiled; see 2 Kings 25. Cross-references: 17:3 → Leviticus 26:30, 2 Kings 24:13; 17:4 → Mark 9:43, Leviticus 26:31. Concordances: 17:3 → borders, substance, treasures; 17:4 → discontinue, heritage, kindled."
    ],
    [
      "Jeremiah", 18, "18:7–10",
      "God may withhold announced national judgment when a nation repents or withdraw promised good when a nation turns to evil.",
      "Conditional",
      "Ongoing prophetic principle",
      "Nineveh's repentance in Jonah illustrates judgment withheld, while Judah's rebellion illustrates promised blessing lost. Cross-references: 18:7 → Amos 9:8, Jonah 3:4; 18:8 → Luke 13:3, Exodus 32:14; 18:9 → Amos 9:11, Ecclesiastes 3:2; 18:10 → Numbers 14:22–23, 1 Samuel 2:30. Concordances: 18:7 → instant, pull, pluck; 18:8 → pronounced, repent, thought; 18:9 → instant, plant, nation; 18:10 → benefit, repent, obey."
    ],
    [
      "Jeremiah", 18, "18:11–12",
      "God is preparing disaster against Judah but invites the people to turn from evil.",
      "Conditional",
      "Judgment fulfilled after repentance failed",
      "Judah refused Jeremiah's warning, and Babylon destroyed Jerusalem. Cross-references: 18:11 → James 4:13, 1 Kings 22:23; 18:12 → Luke 1:51, Genesis 8:21. Concordances: 18:11 → frame, device, devise; 18:12 → imagination, devices, hope."
    ],
    [
      "Jeremiah", 18, "18:13–17",
      "God will scatter the people as with an east wind before the enemy and show them the back and not the face in the day of their calamity.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Judah was scattered before its enemies; compare the potter's-house principle stated in Jeremiah 18:7–12. Cross-references: 18:13 → 1 Corinthians 5:1, Isaiah 66:8; 18:14 → John 6:68, Isaiah 8:6; 18:15 → Matthew 15:6, Deuteronomy 32:21; 18:16 → Matthew 27:39, Leviticus 26:32–33; 18:17 → Deuteronomy 28:25, Hosea 13:15. Concordances: 18:13 → horrible, virgin, ask; 18:14 → flowing, cold, snow; 18:15 → stumble, ancient, paths; 18:16 → wag, hissing, thereby; 18:17 → calamity, scatter, enemy."
    ],
    [
      "Jeremiah", 19, "19:1–13",
      "Jerusalem and Tophet will be shattered like a clay vessel, and siege conditions will become so severe that inhabitants consume human flesh.",
      "Fulfilled",
      "Fulfilled",
      "Babylon destroyed Jerusalem. Lamentations 2:20 and 4:10 describe cannibalism during siege. Cross-references: 19:1 → Matthew 27:41, Isaiah 30:14; 19:2 → Matthew 10:27, Joshua 15:8; 19:3 → Matthew 10:18, 1 Samuel 3:11; 19:4 → Matthew 23:34, Deuteronomy 28:20; 19:5 → Ezekiel 38:10, Leviticus 18:21; 19:6 → Isaiah 30:33, Joshua 15:8; 19:7 → Romans 4:14, Leviticus 26:17; 19:8 → Leviticus 26:32, 1 Kings 9:8; 19:9 → Leviticus 26:29, Deuteronomy 28:53; 19:10 → Jeremiah 19:1, Jeremiah 48:12; 19:11 → Revelation 2:27, Psalms 2:9; 19:12 → Jeremiah 10:13, Jeremiah 11:5; 19:13 → Acts 7:42, Isaiah 22:1. Concordances: 19:1 → ancients, earthen, bottle; 19:2 → hinnom, entry, proclaim; 19:3 → tingle, heareth, ears; 19:4 → innocents, estranged, forsaken; 19:5 → baal, mind, burn; 19:6 → tophet, hinnom, slaughter; 19:7 → carcases, void, lives; 19:8 → hissing, hiss, thereby; 19:9 → straiten, straitness, siege; 19:10 → bottle, break, sight; 19:11 → tophet, breaketh, potter; 19:12 → tophet, inhabitants, place; 19:13 → roofs, tophet, defiled."
    ],
    [
      "Jeremiah", 19, "19:14–15",
      "All the announced disaster will come upon Jerusalem because its people refused to hear God.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Jerusalem fell in 586 BC. Cross-references: 19:14 → Luke 21:37, 2 Chronicles 20:5; 19:15 → Acts 7:51, 2 Chronicles 36:16. Concordances: 19:14 → tophet, prophesy, court; 19:15 → pronounced, necks, towns."
    ],
    [
      "Jeremiah", 20, "20:3–6",
      "Pashur will become a terror to himself and his friends, witness their deaths and die in Babylonian captivity.",
      "Fulfilled",
      "Fulfilled broadly during Babylon's conquest",
      "Jerusalem's leaders suffered death or deportation. Scripture does not separately narrate Pashur's final death. Cross-references: 20:3 → Acts 16:30, Genesis 17:5; 20:4 → Matthew 27:4, Deuteronomy 28:32; 20:5 → 2 Kings 20:17, Ezekiel 22:25; 20:6 → Acts 13:8, Leviticus 26:17. Concordances: 20:3 → magormissabib, stocks, pashur; 20:4 → terror, friends, captive; 20:5 → labours, treasures, precious; 20:6 → pashur, prophesied, friends."
    ],
    [
      "Jeremiah", 21, "21:3–10",
      "Nebuchadnezzar will capture and burn Jerusalem; those remaining in the city will die, while those surrendering to Babylon will live.",
      "Conditional",
      "Fulfilled",
      "Jerusalem was captured and burned. Jeremiah 39 records that those who surrendered were treated differently from resisting leaders. Cross-references: 21:3 → 2 Chronicles 34:23, 2 Kings 24:18; 21:4 → Matthew 22:7, Isaiah 5:5; 21:5 → Exodus 6:6, Isaiah 5:25; 21:6 → Luke 21:24, Genesis 6:7; 21:7 → Deuteronomy 28:50, 2 Kings 25:5; 21:8 → Deuteronomy 11:26, Isaiah 1:19; 21:9 → Jeremiah 14:12, Jeremiah 21:7; 21:10 → Leviticus 26:17, Ezekiel 15:7. Concordances: 21:3 → zedekiah, jeremiah, thus; 21:4 → besiege, assemble, weapons; 21:5 → outstretched, arm, fury; 21:6 → pestilence, smite, beast; 21:7 → pity, nebuchadrezzar, spare; 21:8 → death, life, way; 21:9 → besiege, abideth, falleth; 21:10 → burn, babylon, face."
    ],
    [
      "Jeremiah", 21, "21:11–14",
      "David's royal house must practice justice or God's anger will burn against it without remedy.",
      "Conditional",
      "Judgment fulfilled",
      "Judah's monarchy remained corrupt and was overthrown by Babylon. Cross-references: 21:11 → Micah 3:1, Jeremiah 13:18; 21:12 → Mark 9:43, Leviticus 26:28; 21:13 → Isaiah 22:1, Ezekiel 13:8; 21:14 → Galatians 6:7, Isaiah 3:10. Concordances: 21:11 → touching, hear, word; 21:12 → quench, oppressor, execute; 21:13 → habitations, inhabitant, plain; 21:14 → kindle, punish, forest."
    ],
    [
      "Jeremiah", 22, "22:1–5",
      "David's throne may continue if Judah's kings practice justice; otherwise the royal house will become desolate.",
      "Conditional",
      "The condition failed",
      "Judah's kings persisted in injustice, and the Davidic monarchy was removed from political rule at the exile. Cross-references: 22:1 → Mark 6:18, 2 Samuel 24:11; 22:2 → Luke 1:32, 1 Kings 22:19; 22:3 → James 1:27, Deuteronomy 27:19; 22:4 → Jeremiah 17:25, 2 Kings 11:19; 22:5 → Hebrews 3:18, Numbers 14:28. Concordances: 22:1 → speak, word, thus; 22:2 → sittest, gates, enter; 22:3 → oppressor, wrong, execute; 22:4 → riding, sitting, indeed; 22:5 → desolation, swear, myself."
    ],
    [
      "Jeremiah", 22, "22:6–9",
      "The royal palace and Jerusalem will become desolate because Judah abandoned God's covenant.",
      "Fulfilled",
      "Fulfilled",
      "Babylon burned Jerusalem's royal buildings and temple. Cross-references: 22:6 → Isaiah 6:11, Ezekiel 33:27; 22:7 → Matthew 22:7, Isaiah 10:3; 22:8 → Deuteronomy 29:23, 1 Kings 9:8–9; 22:9 → Deuteronomy 29:24–25, 2 Kings 22:17. Concordances: 22:6 → inhabited, lebanon, gilead; 22:7 → destroyers, weapons, choice; 22:8 → neighbour, nations, wherefore; 22:9 → worshipped, served, forsaken."
    ],
    [
      "Jeremiah", 22, "22:10–12",
      "Shallum, also called Jehoahaz, will die in exile and never return to Judah.",
      "Fulfilled",
      "Fulfilled",
      "Jehoahaz was taken to Egypt by Pharaoh-necho and died there; see 2 Kings 23:31–34. Cross-references: 22:10 → Luke 23:28, 2 Kings 22:20; 22:11 → 2 Kings 23:31, 1 Chronicles 3:15; 22:12 → Leviticus 26:38, 2 Kings 23:34. Concordances: 22:10 → native, bemoan, weep; 22:11 → shallum, instead, touching; 22:12 → captive, led, whither."
    ],
    [
      "Jeremiah", 22, "22:13–19",
      "Jehoiakim will receive a dishonorable burial like that of a donkey.",
      "Fulfilled",
      "Fulfilled broadly; exact circumstances not fully narrated",
      "Jehoiakim's death received no honorable royal commemoration. Second Kings does not preserve all details of the disposal of his body. Cross-references: 22:13 → James 5:4, Micah 3:10; 22:14 → Luke 14:28, Isaiah 5:8; 22:15 → Luke 11:41, Deuteronomy 4:40; 22:16 → John 16:3, 1 Chronicles 28:9; 22:17 → 1 Corinthians 6:10, Joshua 7:21; 22:18 → 1 Kings 13:30, 2 Samuel 1:26; 22:19 → 1 Kings 14:10, 2 Kings 9:35. Concordances: 22:13 → useth, buildeth, wages; 22:14 → painted, vermilion, cieled; 22:15 → closest, justice, cedar; 22:16 → needy, judged, poor; 22:17 → covetousness, oppression, innocent; 22:18 → ah, lament, jehoiakim; 22:19 → burial, drawn, beyond."
    ],
    [
      "Jeremiah", 22, "22:24–30",
      "Coniah or Jehoiachin will be exiled, and none of his descendants will successfully reign upon David's throne in Judah.",
      "Fulfilled",
      "Fulfilled",
      "Jehoiachin was deported to Babylon. Although he had children, none ruled as king in Judah; “childless” concerns dynastic success rather than biological childlessness. Cross-references: 22:24 → Matthew 1:11, Haggai 2:23; 22:25 → 2 Kings 24:15, Proverbs 10:24; 22:26 → 2 Kings 24:15, Isaiah 22:17; 22:27 → 2 Kings 25:27, Psalms 86:4; 22:28 → 2 Timothy 2:20, 2 Samuel 5:21; 22:29 → Deuteronomy 4:26, Isaiah 34:1; 22:30 → Luke 1:32, 1 Chronicles 3:16. Concordances: 22:24 → coniah, signet, pluck; 22:25 → fearest, nebuchadrezzar, chaldeans; 22:26 → born, country, bare; 22:27 → whereunto, thither, desire; 22:28 → coniah, idol, vessel; 22:29 → hear, word, earth; 22:30 → ruling, childless, sitting."
    ],
    [
      "Jeremiah", 23, "23:1–4",
      "God will judge corrupt shepherds, gather his scattered flock and appoint faithful shepherds.",
      "Partial / ongoing",
      "Return from exile fulfilled; complete pastoral restoration ongoing",
      "Jewish exiles returned and received new leaders. Christian interpretation also associates the promise with Christ and faithful ministers. Cross-references: 23:1 → Matthew 9:36, Isaiah 56:9; 23:2 → Matthew 25:36, Hosea 2:13; 23:3 → Leviticus 26:9, Deuteronomy 30:3; 23:4 → John 6:39, Leviticus 26:9. Concordances: 23:1 → pastors, pasture, scatter; 23:2 → pastors, visited, visit; 23:3 → folds, fruitful, driven; 23:4 → lacking, dismayed, shepherds."
    ],
    [
      "Jeremiah", 23, "23:5–6",
      "God will raise a righteous Branch from David who will reign wisely, save Judah and be called THE LORD OUR RIGHTEOUSNESS.",
      "Partial / ongoing",
      "Messianic fulfillment in Christ; complete public reign future",
      "The New Testament identifies Jesus as David's royal heir and the source of righteousness. Universal righteous government has not yet been visibly established. Cross-references: 23:5 → Matthew 2:2, 2 Samuel 23:3; 23:6 → Matthew 1:21, Exodus 9:26. Concordances: 23:5 → justice, execute, branch; 23:6 → safely, whereby, saved."
    ],
    [
      "Jeremiah", 23, "23:7–8",
      "The days are coming when Israel will no longer swear by the exodus from Egypt alone, but by the LORD who brought the people back from the north country and from all the lands of exile, and they will dwell in their own land.",
      "Partial / ongoing",
      "Return from exile fulfilled; complete worldwide regathering disputed",
      "A remnant returned from Babylon. Interpretations differ over how fully the worldwide regathering is fulfilled in the present era or awaits a final restoration. Cross-references: 23:7 → Isaiah 11:11, Joel 3:5; 23:8 → Isaiah 11:11, Ezekiel 34:13. Concordances: 23:7 → liveth, egypt, more; 23:8 → driven, countries, led."
    ],
    [
      "Jeremiah", 23, "23:9–32",
      "False prophets who promise peace and speak deceptive dreams will experience divine judgment.",
      "Fulfilled",
      "Fulfilled during Jerusalem's fall",
      "The promised peace did not occur, and the prophetic establishment supporting resistance to Babylon was disgraced and destroyed. Cross-references: 23:9 → Romans 7:9, 2 Kings 22:19; 23:10 → 1 Corinthians 6:9, Isaiah 24:6; 23:11 → Matthew 21:12, Ezekiel 7:20; 23:12 → Jude 1:13, Isaiah 8:22; 23:13 → Isaiah 9:16, Hosea 9:7; 23:14 → Matthew 11:24, Genesis 19:24–25; 23:15 → Matthew 27:34, Psalms 69:21; 23:16 → Matthew 7:15, Ezekiel 13:3; 23:17 → Luke 10:16, Numbers 11:20; 23:18 → John 15:15, 1 Kings 22:24; 23:19 → Isaiah 5:25, Ezekiel 13:13; 23:20 → Genesis 49:1, Deuteronomy 31:29; 23:21 → Romans 10:15, Isaiah 6:8; 23:22 → Acts 26:18, Ezekiel 2:7; 23:23 → 1 Kings 20:28, Ezekiel 20:32; 23:24 → Ephesians 1:23, Isaiah 57:15; 23:25 → Matthew 1:20, Genesis 37:5; 23:26 → Acts 13:10, Isaiah 30:10; 23:27 → Acts 13:8, Deuteronomy 8:11; 23:28 → Matthew 24:45, Isaiah 21:10; 23:29 → Revelation 11:5, Luke 24:32; 23:30 → 1 Peter 3:12, Leviticus 26:17; 23:31 → Deuteronomy 18:20, 2 Chronicles 18:19; 23:32 → Revelation 19:20, Deuteronomy 18:20. Concordances: 23:9 → overcome, drunken, shake; 23:10 → swearing, adulterers, mourneth; 23:11 → profane, wickedness, prophet; 23:12 → slippery, visitation, driven; 23:13 → err, folly, prophesied; 23:14 → horrible, evildoers, gomorrah; 23:15 → profaneness, wormwood, gall; 23:16 → vision, prophesy, vain; 23:17 → imagination, despise, walketh; 23:18 → marked, perceived, counsel; 23:19 → grievously, whirlwind, grievous; 23:20 → perfectly, executed, performed; 23:21 → prophesied, ran, prophets; 23:22 → doings, caused, counsel; 23:23 → afar, off, saith; 23:24 → fill, secret, hide; 23:25 → dreamed, lies, prophesy; 23:26 → deceit, lies, prophesy; 23:27 → dreams, forgotten, forget; 23:28 → faithfully, chaff, wheat; 23:29 → hammer, breaketh, rock; 23:30 → steal, neighbour, prophets; 23:31 → tongues, use, prophets; 23:32 → lightness, dreams, err."
    ],
    [
      "Jeremiah", 23, "23:33–40",
      "Those who mock God's burden will receive everlasting reproach and be cast from his presence.",
      "Fulfilled",
      "Historically fulfilled with continuing judgment implications",
      "Jerusalem's mocking leaders were overthrown and exiled. Cross-references: 23:33 → Deuteronomy 31:17, 2 Kings 23:27; 23:34 → Zechariah 13:3, Lamentations 2:14; 23:35 → Hebrews 8:11, Psalms 85:9; 23:36 → Luke 19:22, Psalms 149:9; 23:37 → Psalms 85:9, Deuteronomy 13:5; 23:38 → 2 Chronicles 11:13, Exodus 18:22; 23:39 → Matthew 25:41, Genesis 6:17; 23:40 → Deuteronomy 28:37, Ezekiel 5:14. Concordances: 23:33 → forsake, burden, ask; 23:34 → punish, burden, prophet; 23:35 → neighbour, spoken, brother; 23:36 → perverted, mention, burden; 23:37 → prophet, spoken, answered; 23:38 → burden, since, sent; 23:39 → forget, forsake, utterly; 23:40 → perpetual, forgotten, reproach."
    ],
    [
      "Jeremiah", 24, "24:4–7",
      "The good-fig exiles will be watched for good, returned to Judah and given a heart to know the LORD.",
      "Partial / ongoing",
      "Return from exile fulfilled; heart renewal ongoing",
      "Exiles and their descendants returned under Persian rule. The deeper spiritual transformation is associated with the new covenant. Cross-references: 24:4 → Jeremiah 24:1, Jeremiah 24:5; 24:5 → Matthew 25:12, Leviticus 26:44; 24:6 → 1 Peter 3:12, 2 Chronicles 16:9; 24:7 → Hebrews 8:10, Deuteronomy 4:29. Concordances: 24:4 → again, word, saying; 24:5 → acknowledge, figs, captive; 24:6 → pull, pluck, plant; 24:7 → return, whole, know."
    ],
    [
      "Jeremiah", 24, "24:8–10",
      "Zedekiah, those remaining in Jerusalem and those living in Egypt will suffer sword, famine, pestilence and dispersion.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem was destroyed, Zedekiah was captured and survivors experienced death, exile and further displacement. Cross-references: 24:8 → Ezekiel 12:12, 1 Chronicles 3:15; 24:9 → Deuteronomy 28:25, 1 Kings 9:7; 24:10 → Deuteronomy 28:21, 1 Kings 14:15. Concordances: 24:8 → figs, residue, zedekiah; 24:9 → taunt, proverb, kingdoms; 24:10 → pestilence, famine, consumed."
    ],
    [
      "Jeremiah", 25, "25:8–11",
      "Nebuchadnezzar will devastate Judah and neighboring nations, and they will serve Babylon for seventy years.",
      "Fulfilled",
      "Fulfilled",
      "Babylon dominated the region and exiled Judah. Daniel 9:2 and Ezra 1 connect the end of captivity with Jeremiah's seventy-year prophecy. Different chronological starting points are proposed. Cross-references: 25:8 → Isaiah 42:24, Zechariah 1:4; 25:9 → Leviticus 26:25, Deuteronomy 28:45; 25:10 → Revelation 18:22, Isaiah 24:7; 25:11 → Isaiah 23:15, Ezekiel 6:14. Concordances: 25:8 → hosts, words, heard; 25:9 → hissing, desolations, astonishment; 25:10 → millstones, bride, mirth; 25:11 → astonishment, desolation, seventy."
    ],
    [
      "Jeremiah", 25, "25:12–14",
      "After seventy years, God will judge Babylon and make its land desolate.",
      "Fulfilled",
      "Fulfilled through Medo-Persia and later decline",
      "Cyrus conquered Babylon in 539 BC. The city subsequently declined and eventually became ruins. Cross-references: 25:12 → Revelation 18:1, Deuteronomy 32:35; 25:13 → Revelation 10:11, Isaiah 55:11; 25:14 → Revelation 18:20, Isaiah 13:4. Concordances: 25:12 → desolations, accomplished, perpetual; 25:13 → pronounced, prophesied, jeremiah; 25:14 → recompense, deeds, serve."
    ],
    [
      "Jeremiah", 25, "25:15–29",
      "Jerusalem and numerous surrounding nations will drink the symbolic cup of God's wrath.",
      "Fulfilled",
      "Fulfilled through Babylonian and subsequent imperial judgments",
      "Judah, Egypt, Philistia, Edom, Moab, Ammon, Tyre and other listed peoples experienced conquest. Cross-references: 25:15 → Revelation 14:10, Psalms 75:8–9; 25:16 → Revelation 14:8, Lamentations 4:21; 25:17 → Ezekiel 29:2, Jeremiah 1:10; 25:18 → 1 Peter 4:17, Joshua 6:18; 25:19 → Ezekiel 29:1–2, Nahum 3:8; 25:20 → Exodus 12:38, Judges 1:18; 25:21 → Isaiah 15:1, Lamentations 4:21; 25:22 → Isaiah 23:1, Ezekiel 26:1; 25:23 → Genesis 25:15, Isaiah 21:13; 25:24 → Genesis 25:12, Isaiah 21:13; 25:25 → Isaiah 11:11, Ezekiel 32:24; 25:26 → Revelation 18:1, Isaiah 13:1; 25:27 → Deuteronomy 32:42, Isaiah 51:21; 25:28 → Acts 4:28, Isaiah 14:24; 25:29 → Luke 23:31, Isaiah 10:12. Concordances: 25:15 → cup, fury, wine; 25:16 → mad, moved, send; 25:17 → cup, nations, drink; 25:18 → hissing, astonishment, wit; 25:19 → pharaoh, princes, servants; 25:20 → azzah, uz, ashkelon; 25:21 → edom, ammon, moab; 25:22 → tyrus, zidon, isles; 25:23 → buz, tema, dedan; 25:24 → arabia, desert, mingled; 25:25 → zimri, medes, elam; 25:26 → sheshach, kingdoms, north; 25:27 → spue, drunken, rise; 25:28 → refuse, certainly, cup; 25:29 → unpunished, begin, utterly."
    ],
    [
      "Jeremiah", 25, "25:30–38",
      "God's judgment will extend from nation to nation, leaving the slain across the earth.",
      "Partial / ongoing",
      "Historically foreshadowed; universal completion future",
      "Ancient imperial wars fulfilled the immediate setting. The worldwide language is also commonly associated with final judgment. Cross-references: 25:30 → Revelation 14:18, 1 Kings 9:3; 25:31 → Isaiah 34:2, Ezekiel 20:35; 25:32 → Luke 21:10, 2 Chronicles 15:6; 25:33 → Revelation 11:9, 2 Kings 9:37; 25:34 → James 5:1, Psalms 2:9; 25:35 → Revelation 6:14, Isaiah 2:12; 25:36 → Zechariah 11:3, Jeremiah 4:8; 25:37 → Isaiah 27:10, Jeremiah 12:10; 25:38 → Hosea 5:14, Amos 8:8. Concordances: 25:30 → mightily, roar, shout; 25:31 → controversy, plead, ends; 25:32 → whirlwind, coasts, raised; 25:33 → lamented, dung, buried; 25:34 → dispersions, wallow, principal; 25:35 → principal, shepherds, escape; 25:36 → howling, principal, pasture; 25:37 → peaceable, habitations, fierce; 25:38 → covert, fierceness, oppressor."
    ],
    [
      "Jeremiah", 26, "26:1–6",
      "If Judah refuses to repent, Jerusalem's temple will become like Shiloh and the city will become a curse among nations.",
      "Conditional",
      "Fulfilled",
      "Judah did not turn permanently, and Babylon destroyed the city and temple. Cross-references: 26:1 → 2 Kings 23:34, 1 Chronicles 3:15; 26:2 → Matthew 28:20, Ezekiel 3:17; 26:3 → 1 Kings 21:27, Ezekiel 12:3; 26:4 → Hebrews 6:18, Leviticus 26:14; 26:5 → Revelation 10:7, 2 Kings 9:7; 26:6 → 2 Kings 22:19, Isaiah 43:28. Concordances: 26:1 → jehoiakim, josiah, beginning; 26:2 → diminish, court, worship; 26:3 → purpose, repent, doings; 26:4 → hearken, walk, law; 26:5 → sending, rising, hearkened; 26:6 → shiloh, curse, nations."
    ],
    [
      "Jeremiah", 26, "26:16–19",
      "The elders cite Micah's earlier prophecy that Zion would be plowed like a field, Jerusalem become heaps and the temple mountain like a forest, and note that Hezekiah did not put Micah to death.",
      "Restatement",
      "Restatement of Micah 3:12; fulfilled when Babylon burned the temple",
      "Micah 3:9–12 is the original oracle and is tracked there. Jerusalem and the temple were destroyed in 586 BC. Cross-references: 26:16 → Matthew 27:23, Esther 4:14; 26:17 → Acts 5:34, Micah 1:1; 26:18 → 2 Kings 19:25, Isaiah 2:2; 26:19 → Matthew 23:35, Exodus 32:14. Concordances: 26:16 → worthy, prophets, princes; 26:17 → assembly, rose, elders; 26:18 → morasthite, plowed, heaps; 26:19 → procure, pronounced, repented."
    ],
    [
      "Jeremiah", 27, "27:2–11",
      "Judah and neighboring nations must submit to Nebuchadnezzar's yoke; resistance will bring sword, famine and pestilence.",
      "Conditional",
      "Fulfilled",
      "Babylon defeated the resisting kingdoms. Peoples who submitted temporarily avoided immediate destruction. Cross-references: 27:2 → 1 Kings 11:30, Isaiah 20:2; 27:3 → Ezekiel 17:15, Amos 1:9; 27:4 → Exodus 5:1, Jeremiah 25:27; 27:5 → Hebrews 1:2, Exodus 6:6; 27:6 → Isaiah 44:28, Ezekiel 29:18; 27:7 → Revelation 13:5, Isaiah 13:1; 27:8 → Ezekiel 14:21, Jeremiah 24:10; 27:9 → Revelation 9:21, Isaiah 8:19; 27:10 → Ezekiel 14:9, Zechariah 10:2; 27:11 → Jeremiah 21:9, Jeremiah 27:2. Concordances: 27:2 → yokes, bonds, neck; 27:3 → tyrus, zidon, ammonites; 27:4 → masters, command, hosts; 27:5 → outstretched, seemed, arm; 27:6 → lands, nebuchadnezzar, beasts; 27:7 → serve, very, kings; 27:8 → punish, pestilence, yoke; 27:9 → enchanters, dreamers, sorcerers; 27:10 → remove, drive, prophesy; 27:11 → yoke, neck, remain."
    ],
    [
      "Jeremiah", 27, "27:12–17",
      "Zedekiah and Jerusalem can remain alive by serving Babylon, but resistance and trust in false prophets will bring ruin.",
      "Conditional",
      "The condition was rejected",
      "Zedekiah rebelled, and Babylon captured and burned Jerusalem. Cross-references: 27:12 → Ezekiel 17:11, 2 Chronicles 36:11; 27:13 → Ezekiel 14:21, Proverbs 8:36; 27:14 → Matthew 7:15, 1 Kings 22:22; 27:15 → Matthew 24:24, 2 Chronicles 18:17; 27:16 → 2 Kings 24:13, Isaiah 9:15; 27:17 → Jeremiah 7:34, Jeremiah 27:11. Concordances: 27:12 → necks, yoke, zedekiah; 27:13 → pestilence, famine, nation; 27:14 → prophesy, hearken, lie; 27:15 → drive, prophesy, perish; 27:16 → shortly, prophesy, vessels; 27:17 → waste, hearken, serve."
    ],
    [
      "Jeremiah", 27, "27:19–22",
      "The remaining temple vessels will be taken to Babylon and remain there until God restores them.",
      "Fulfilled",
      "Fulfilled",
      "Babylon removed the temple vessels, and Ezra 1 records Cyrus returning them for the rebuilt temple. Cross-references: 27:19 → 1 Kings 7:15, 2 Kings 25:13; 27:20 → 2 Kings 24:14, 2 Chronicles 36:10; 27:21 → 2 Kings 20:17, Isaiah 39:6; 27:22 → 2 Kings 24:13, Daniel 9:2. Concordances: 27:19 → bases, residue, pillars; 27:20 → jeconiah, nobles, jehoiakim; 27:21 → remain, vessels, concerning; 27:22 → visit, restore, carried."
    ],
    [
      "Jeremiah", 28, "28:2–4",
      "Hananiah predicts that Babylon's yoke will be broken and the captives and temple vessels returned within two years.",
      "Disputed",
      "False prophecy; not fulfilled",
      "Babylon's rule continued, Jerusalem was destroyed and the exile lasted far beyond two years. Cross-references: 28:2 → Leviticus 26:13, Ezekiel 13:5; 28:3 → 2 Kings 24:13, Genesis 47:9; 28:4 → Genesis 27:40, Leviticus 26:13. Concordances: 28:2 → yoke, speaketh, broken; 28:3 → nebuchadnezzar, vessels, carried; 28:4 → jeconiah, jehoiakim, captives."
    ],
    [
      "Jeremiah", 28, "28:12–14",
      "Hananiah's broken wooden yoke will be replaced by an iron yoke of Babylonian domination.",
      "Fulfilled",
      "Fulfilled",
      "Babylon maintained control and destroyed the kingdoms that resisted. Cross-references: 28:12 → 2 Kings 20:4, Daniel 9:2; 28:13 → Deuteronomy 28:48, Psalms 149:8; 28:14 → Revelation 17:12, Deuteronomy 28:48. Concordances: 28:12 → hananiah, yoke, neck; 28:13 → yokes, hananiah, iron; 28:14 → yoke, nebuchadnezzar, neck."
    ],
    [
      "Jeremiah", 28, "28:15–17",
      "Hananiah will die within that year because he taught rebellion against the LORD.",
      "Fulfilled",
      "Fulfilled exactly",
      "Hananiah died in the seventh month of that year. Cross-references: 28:15 → Deuteronomy 18:20, 1 Kings 22:23; 28:16 → Acts 13:8, Genesis 7:4; 28:17 → Deuteronomy 18:20, 2 Kings 7:20. Concordances: 28:15 → makest, hananiah, jeremiah; 28:16 → rebellion, taught, die; 28:17 → hananiah, seventh, month."
    ],
    [
      "Jeremiah", 29, "29:8–14",
      "After seventy years at Babylon, God will visit the exiles, restore them and answer those who seek him wholeheartedly.",
      "Fulfilled",
      "Historical restoration fulfilled; spiritual principle ongoing",
      "Cyrus authorized the Jewish return and temple rebuilding. The promise of finding God continues to apply to sincere repentance. Cross-references: 29:8 → Matthew 24:4, Micah 2:11; 29:9 → Lamentations 2:14, Jeremiah 23:21; 29:10 → Psalms 102:14, Ezekiel 11:17; 29:11 → Revelation 14:8, Isaiah 27:4; 29:12 → Matthew 7:7, Psalms 102:16; 29:13 → Matthew 7:7, Leviticus 26:40; 29:14 → Romans 10:20, Deuteronomy 30:3. Concordances: 29:8 → diviners, dreamed, dreams; 29:9 → falsely, prophesy, sent; 29:10 → causing, accomplished, visit; 29:11 → expected, thoughts, think; 29:12 → hearken, call, pray; 29:13 → search, find, seek; 29:14 → driven, captive, whence."
    ],
    [
      "Jeremiah", 29, "29:16–19",
      "Those remaining under Zedekiah in Jerusalem will experience sword, famine, pestilence and dispersion.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem was besieged and destroyed, and its population was killed, exiled or scattered. Cross-references: 29:16 → Ezekiel 6:1, 2 Chronicles 36:11; 29:17 → Luke 21:11, Ezekiel 5:12; 29:18 → Luke 21:24, Leviticus 26:33; 29:19 → Hebrews 12:25, Zechariah 1:4. Concordances: 29:16 → sitteth, dwelleth, captivity; 29:17 → vile, figs, pestilence; 29:18 → hissing, astonishment, persecute; 29:19 → sending, rising, hearkened."
    ],
    [
      "Jeremiah", 29, "29:21–23",
      "The false prophets Ahab and Zedekiah will be handed to Nebuchadnezzar and executed by fire.",
      "Fulfilled",
      "Fulfilled according to Jeremiah's oracle",
      "Scripture does not separately narrate the execution, but the prophecy identifies it as an event that would become proverbial among the exiles. Cross-references: 29:21 → Lamentations 2:14, Jeremiah 14:14; 29:22 → 1 Corinthians 16:22, Isaiah 65:15; 29:23 → Jude 1:8, Ezekiel 35:13. Concordances: 29:21 → kolaiah, maaseiah, nebuchadrezzar; 29:22 → roasted, zedekiah, ahab; 29:23 → villany, neighbours, adultery."
    ],
    [
      "Jeremiah", 29, "29:24–32",
      "Shemaiah will be punished, have no surviving descendant among the restored people and will not see the promised good.",
      "Fulfilled",
      "Fulfilled broadly",
      "Shemaiah's opposition did not prevent restoration, and no continuing line of his is recorded among the returned community. Cross-references: 29:24 → Jeremiah 29:31, Acts 13:8; 29:25 → Acts 9:2, 1 Kings 21:8; 29:26 → Revelation 2:10, Hosea 9:7; 29:27 → Matthew 27:63, 2 Chronicles 25:16; 29:28 → Jeremiah 29:10, Jeremiah 29:1; 29:29 → Jeremiah 29:25, 2 Kings 25:18; 29:30 → Jeremiah 28:12, 2 Kings 23:31; 29:31 → 2 Peter 2:1, Ezekiel 13:8; 29:32 → 1 Samuel 2:30, 2 Kings 5:27. Concordances: 29:24 → nehelamite, shemaiah, speak; 29:25 → zephaniah, maaseiah, letters; 29:26 → stocks, mad, jehoiada; 29:27 → reproved, anathoth, maketh; 29:28 → gardens, plant, captivity; 29:29 → zephaniah, letter, read; 29:30 → jeremiah, word, saying; 29:31 → nehelamite, shemaiah, prophesied; 29:32 → nehelamite, rebellion, punish."
    ],
    [
      "Jeremiah", 30, "30:3",
      "God will restore the captivity of Israel and Judah and bring them back to the land promised to their ancestors.",
      "Partial / ongoing",
      "Post-exilic return fulfilled; complete Israelite scope disputed",
      "Judah returned from Babylon. Many interpreters understand the combined restoration of Israel and Judah as having a fuller future realization. Cross-references: 30:3 → Luke 17:22, Deuteronomy 30:3. Concordances: 30:3 → possess, captivity, lo."
    ],
    [
      "Jeremiah", 30, "30:4–11",
      "Jacob will pass through unprecedented trouble but will be saved, freed from foreign bondage and serve the LORD and David their king.",
      "Partial / ongoing",
      "Deliverance from Babylon fulfilled; Davidic and final scope Messianic",
      "Babylon's yoke was broken. Christian interpretation identifies the promised Davidic ruler with Christ; the final deliverance remains future in many readings. Cross-references: 30:4 → Jeremiah 30:1–3, Jeremiah 31:1; 30:5 → Luke 19:41, Isaiah 5:30; 30:6 → John 16:21, Isaiah 13:6; 30:7 → Matthew 24:21, Isaiah 2:12; 30:8 → Isaiah 9:4, Ezekiel 34:27; 30:9 → Luke 1:69, Isaiah 55:3; 30:10 → John 12:15, Deuteronomy 31:6; 30:11 → Matthew 1:23, 2 Samuel 24:12. Concordances: 30:4 → concerning, words, spake; 30:5 → trembling, fear, peace; 30:6 → paleness, travail, loins; 30:7 → alas, saved, trouble; 30:8 → burst, bonds, yoke; 30:9 → raise, serve, whom; 30:10 → dismayed, quiet, afar; 30:11 → correct, unpunished, altogether."
    ],
    [
      "Jeremiah", 30, "30:12–17",
      "Although Israel's wound appears incurable, God will punish its oppressors and restore health to Zion.",
      "Partial / ongoing",
      "Fulfilled in return from exile; complete restoration disputed",
      "Babylon fell and Jerusalem was rebuilt. Permanent national and spiritual healing remains debated. Cross-references: 30:12 → Isaiah 1:5–6, Ezekiel 37:11; 30:13 → 1 Peter 2:24, Deuteronomy 32:39; 30:14 → Revelation 17:12, Ezekiel 9:8; 30:15 → Isaiah 1:4, Hosea 5:12; 30:16 → Revelation 13:10, Exodus 23:22; 30:17 → 1 Peter 2:24, Isaiah 11:12. Concordances: 30:12 → incurable, bruise, wound; 30:13 → medicines, healing, plead; 30:14 → chastisement, cruel, lovers; 30:15 → criest, incurable, increased; 30:16 → adversaries, devoured, devour; 30:17 → outcast, wounds, health."
    ],
    [
      "Jeremiah", 30, "30:18–24",
      "Jerusalem will be rebuilt, thanksgiving restored and its ruler will arise from among the people.",
      "Partial / ongoing",
      "Post-exilic and Messianic fulfillment",
      "Jerusalem was rebuilt after exile. The ruler who approaches God is commonly understood by Christians as anticipating Christ. Cross-references: 30:18 → Psalms 102:13–14, Isaiah 44:26; 30:19 → 1 Peter 1:7, Isaiah 12:1; 30:20 → Genesis 17:5, Psalms 102:18; 30:21 → Matthew 2:2, Genesis 18:27; 30:22 → Matthew 22:32, Ezekiel 11:20; 30:23 → Zechariah 9:14, Psalms 58:9; 30:24 → Genesis 49:1, Deuteronomy 4:30. Concordances: 30:18 → dwellingplaces, heap, builded; 30:19 → proceed, glorify, thanksgiving; 30:20 → aforetime, oppress, punish; 30:21 → engaged, proceed, approach; 30:22 → people, will, god; 30:23 → continuing, pain, whirlwind; 30:24 → intents, performed, latter."
    ],
    [
      "Jeremiah", 31, "31:1–14",
      "God will gather Israel from distant lands, turn mourning into joy and restore agricultural abundance.",
      "Partial / ongoing",
      "Post-exilic fulfillment inaugurated",
      "Returning exiles rebuilt communities and worship. The complete gathering of all Israel and permanent joy remain future in many interpretations. Cross-references: 31:1 → John 20:17, Genesis 17:7; 31:2 → Matthew 11:28, Exodus 12:37; 31:3 → John 6:44, Deuteronomy 7:7; 31:4 → Acts 15:16, 2 Kings 19:21; 31:5 → Deuteronomy 28:30, Isaiah 62:8–9; 31:6 → Acts 8:5, Isaiah 2:2; 31:7 → Romans 9:27, Deuteronomy 28:13; 31:8 → Matthew 12:20, Deuteronomy 30:4; 31:9 → Matthew 3:3, Exodus 4:22; 31:10 → John 10:27, Deuteronomy 30:4; 31:11 → Matthew 20:28, Isaiah 44:23; 31:12 → John 16:22, Isaiah 1:30; 31:13 → John 16:22, Isaiah 12:1; 31:14 → Matthew 5:6, Deuteronomy 33:8. Concordances: 31:1 → families, same, time; 31:2 → grace, rest, wilderness; 31:3 → lovingkindness, drawn, appeared; 31:4 → adorned, tabrets, dances; 31:5 → planters, vines, common; 31:6 → watchmen, arise, zion; 31:7 → publish, shout, gladness; 31:8 → travaileth, lame, coasts; 31:9 → stumble, supplications, straight; 31:10 → isles, shepherd, afar; 31:11 → ransomed, stronger, redeemed; 31:12 → watered, flow, herd; 31:13 → dance, virgin, mourning; 31:14 → satiate, fatness, satisfied."
    ],
    [
      "Jeremiah", 31, "31:15–17",
      "Rachel is pictured weeping for her children, but hope remains that the children will return from enemy territory.",
      "Fulfilled",
      "Historical exile imagery and New Testament application",
      "The lament reflects Israelite deportation. Matthew 2:17–18 applies the weeping language to Herod's killing of the children near Bethlehem. Cross-references: 31:15 → Matthew 2:16, Isaiah 22:4; 31:16 → 1 Thessalonians 4:14, 2 Chronicles 15:7; 31:17 → Matthew 24:22, Psalms 102:13. Concordances: 31:15 → rahel, lamentation, refused; 31:16 → refrain, rewarded, tears; 31:17 → hope, border, end."
    ],
    [
      "Jeremiah", 31, "31:18–22",
      "Repentant Ephraim will be restored, and God will do a new thing in the earth.",
      "Partial / ongoing",
      "Restoration begun; exact meaning of the new thing disputed",
      "Members of Israel were incorporated into the restored community. Interpretations of “a woman shall compass a man” vary widely. Cross-references: 31:18 → Luke 1:17, Psalms 102:19; 31:19 → John 6:44, Leviticus 26:41; 31:20 → Luke 15:24, Leviticus 26:44; 31:21 → Isaiah 48:20, Ezekiel 40:4; 31:22 → Matthew 1:21, Genesis 3:15. Concordances: 31:18 → bemoaning, unaccustomed, chastised; 31:19 → instructed, thigh, repented; 31:20 → dear, earnestly, bowels; 31:21 → waymarks, wentest, highway; 31:22 → backsliding, created, compass."
    ],
    [
      "Jeremiah", 31, "31:23–30",
      "Judah's cities will again be inhabited, and individuals will answer for their own sins rather than rely on a proverb about their ancestors.",
      "Fulfilled",
      "Fulfilled in the restored community",
      "Judah was resettled after exile, and Ezekiel 18 similarly emphasizes individual responsibility. Cross-references: 31:23 → Isaiah 1:21, Obadiah 1:17; 31:24 → Ezekiel 36:10, Zechariah 2:4; 31:25 → Matthew 5:6, Isaiah 32:2; 31:26 → Psalms 17:15, Zechariah 4:1; 31:27 → Ezekiel 36:9–11, Hosea 2:23; 31:28 → Acts 15:16, Psalms 69:35; 31:29 → Deuteronomy 24:16, Lamentations 5:7; 31:30 → Galatians 6:7, Isaiah 3:11. Concordances: 31:23 → justice, use, holiness; 31:24 → husbandmen, itself, flocks; 31:25 → satiated, replenished, sorrowful; 31:26 → awaked, beheld, sleep; 31:27 → sow, beast, seed; 31:28 → throw, watched, pluck; 31:29 → sour, grape, teeth; 31:30 → sour, grape, teeth."
    ],
    [
      "Jeremiah", 31, "31:31–34",
      "God will make a new covenant with Israel and Judah, write his law upon their hearts and forgive their sins.",
      "Partial / ongoing",
      "New-covenant fulfillment inaugurated in Christ",
      "Jesus identifies his blood with the new covenant. Hebrews 8:8–12 and 10:16–17 quote this passage and apply it to Christ's covenant. Cross-references: 31:31 → Hebrews 7:12, Ezekiel 37:26; 31:32 → John 3:29, Exodus 19:5; 31:33 → John 20:17, Genesis 17:7; 31:34 → John 6:45, 1 Chronicles 28:9. Concordances: 31:31 → new, covenant, judah; 31:32 → although, brake, husband; 31:33 → inward, parts, write; 31:34 → greatest, least, forgive."
    ],
    [
      "Jeremiah", 31, "31:35–37",
      "Israel will not cease to be a nation before God as long as the created order remains.",
      "Ongoing",
      "Ongoing covenant assurance",
      "The Jewish people continued through exile, dispersion and later history. Interpretations differ concerning political and ecclesiological implications. Cross-references: 31:35 → Matthew 5:45, Exodus 14:21; 31:36 → Deuteronomy 32:26, Psalms 72:5; 31:37 → Romans 11:1, Isaiah 54:9. Concordances: 31:35 → divideth, roar, ordinances; 31:36 → ordinances, cease, depart; 31:37 → searched, beneath, foundations."
    ],
    [
      "Jeremiah", 31, "31:38–40",
      "Jerusalem will be rebuilt and consecrated and will not again be uprooted or thrown down.",
      "Partial / ongoing",
      "Rebuilding fulfilled; permanent security future",
      "Jerusalem was rebuilt after Babylon, but it later experienced further destruction, indicating that the absolute final form remains future or is interpreted spiritually. Cross-references: 31:38 → Psalms 102:17, Isaiah 44:28; 31:39 → Ezekiel 40:8, Zechariah 2:1; 31:40 → John 18:1, Isaiah 51:22. Concordances: 31:38 → hananeel, corner, tower; 31:39 → goath, gareb, measuring; 31:40 → kidron, thrown, plucked."
    ],
    [
      "Jeremiah", 32, "32:26–35",
      "Jerusalem will be handed to Babylon and burned because of persistent idolatry.",
      "Fulfilled",
      "Fulfilled",
      "Babylon captured and burned Jerusalem in Jeremiah 39 and 52. Cross-references: 32:26 → Jeremiah 32:1, Jeremiah 32:27; 32:27 → Luke 3:6, Numbers 11:23; 32:28 → Isaiah 29:2, 2 Chronicles 36:17; 32:29 → Matthew 22:7, Isaiah 22:1; 32:30 → Acts 7:51, Genesis 8:21; 32:31 → Matthew 23:37, 2 Kings 22:16; 32:32 → Isaiah 1:4, Ezekiel 22:25; 32:33 → John 8:2, 2 Chronicles 36:15; 32:34 → 2 Kings 21:4, 2 Chronicles 33:4; 32:35 → 1 Kings 11:33, 2 Kings 21:11. Concordances: 32:26 → jeremiah, word, saying; 32:27 → hard, too, flesh; 32:28 → nebuchadrezzar, chaldeans, babylon; 32:29 → roofs, provoke, baal; 32:30 → provoked, youth, anger; 32:31 → provocation, remove, fury; 32:32 → provoke, inhabitants, prophets; 32:33 → teaching, instruction, rising; 32:34 → defile, abominations, called; 32:35 → molech, hinnom, baal."
    ],
    [
      "Jeremiah", 32, "32:36–41",
      "God will gather his people, give them one heart and establish an everlasting covenant so that they may dwell securely.",
      "Partial / ongoing",
      "Return and new-covenant fulfillment inaugurated",
      "Exiles returned, and the New Testament associates inner renewal and enduring covenant relationship with Christ. Cross-references: 32:36 → Romans 5:20, Isaiah 43:24; 32:37 → Deuteronomy 30:3, Isaiah 11:11; 32:38 → Hebrews 8:10, Genesis 17:7; 32:39 → Acts 2:39, Genesis 17:7; 32:40 → Luke 1:72, Genesis 17:7; 32:41 → Deuteronomy 30:9, Isaiah 60:21. Concordances: 32:36 → pestilence, whereof, famine; 32:37 → safely, driven, countries; 32:38 → people, will, god; 32:39 → fear, ever, way; 32:40 → everlasting, hearts, depart; 32:41 → assuredly, plant, rejoice."
    ],
    [
      "Jeremiah", 32, "32:42–44",
      "Fields, houses and vineyards will again be bought in Judah after the announced disaster.",
      "Fulfilled",
      "Fulfilled after the exile",
      "The returned community resumed ordinary property ownership and agriculture, as reflected in Ezra and Nehemiah. Cross-references: 32:42 → Matthew 24:35, Zechariah 8:14; 32:43 → Ezekiel 37:11, Jeremiah 32:36; 32:44 → Obadiah 1:20, Psalms 126:1. Concordances: 32:42 → promised, evil, like; 32:43 → bought, fields, chaldeans; 32:44 → subscribe, evidences, seal."
    ],
    [
      "Jeremiah", 33, "33:4–13",
      "Jerusalem will be healed, rebuilt and filled again with joy, shepherds and inhabited communities.",
      "Fulfilled",
      "Fulfilled in the post-exilic restoration",
      "Jerusalem and Judah were resettled and rebuilt after Babylonian captivity. Cross-references: 33:4 → Isaiah 22:10, Ezekiel 4:2; 33:5 → Deuteronomy 31:17–18, Isaiah 8:17; 33:6 → Titus 3:5, Deuteronomy 32:39; 33:7 → Isaiah 1:26, Hosea 2:15; 33:8 → Hebrews 9:11, Isaiah 4:2; 33:9 → Exodus 15:14, Deuteronomy 30:5; 33:10 → Ezekiel 37:11, Psalms 85:7; 33:11 → John 3:29, Isaiah 12:1; 33:12 → Isaiah 65:10, Ezekiel 34:12–13; 33:13 → Luke 15:4, Leviticus 27:32. Concordances: 33:4 → mounts, thrown, houses; 33:5 → bodies, fill, chaldeans; 33:6 → cure, reveal, health; 33:7 → captivity, build, return; 33:8 → pardon, cleanse, transgressed; 33:9 → procure, prosperity, tremble; 33:10 → inhabitant, streets, desolate; 33:11 → bride, bridegroom, gladness; 33:12 → causing, shepherds, habitation; 33:13 → telleth, vale, flocks."
    ],
    [
      "Jeremiah", 33, "33:14–16",
      "A righteous Branch of David will execute justice, save Judah and cause Jerusalem to dwell safely.",
      "Partial / ongoing",
      "Messianic fulfillment in Christ; complete security future",
      "Jesus is identified as David's righteous heir. Jerusalem's permanent safety and universal justice have not yet been fully realized. Cross-references: 33:14 → Luke 1:69, Genesis 22:18; 33:15 → John 5:22, 2 Samuel 23:2; 33:16 → Romans 11:26, Deuteronomy 33:12. Concordances: 33:14 → perform, promised, thing; 33:15 → execute, branch, grow; 33:16 → safely, saved, wherewith."
    ],
    [
      "Jeremiah", 33, "33:17–26",
      "God guarantees the Davidic covenant and the continuing priestly service as firmly as day and night.",
      "Partial / ongoing",
      "Davidic promise fulfilled in Christ; priestly application disputed",
      "Christian interpretation sees the everlasting Davidic throne and perfect priesthood fulfilled in Christ. Interpretations of the Levitical promise vary. Cross-references: 33:17 → Luke 1:32, 2 Samuel 7:12–14; 33:18 → 1 Peter 2:5, Isaiah 56:7; 33:19 → Jeremiah 33:14, Jeremiah 33:20–21; 33:20 → Genesis 8:22, Psalms 89:37; 33:21 → Matthew 24:35, 2 Samuel 23:5; 33:22 → Hebrews 11:12, Genesis 13:16; 33:23 → Jeremiah 33:19, Jeremiah 33:24–26; 33:24 → Romans 11:1, Ezekiel 25:3; 33:25 → Genesis 8:22, Psalms 74:16; 33:26 → Romans 11:32, Genesis 49:10. Concordances: 33:17 → want, never, sit; 33:18 → kindle, want, continually; 33:19 → jeremiah, word, saying; 33:20 → season, break, can; 33:21 → ministers, throne, reign; 33:22 → sand, multiply, measured; 33:23 → jeremiah, moreover, word; 33:24 → considerest, despised, chosen; 33:25 → ordinances, appointed, covenant; 33:26 → rulers, captivity, isaac."
    ],
    [
      "Jeremiah", 34, "34:2–5",
      "Zedekiah will be captured and taken to Babylon, though he will not die by the sword and will receive mourning at death.",
      "Fulfilled",
      "Fulfilled broadly",
      "Zedekiah was captured, blinded and taken to Babylon, where he later died. The biblical record does not separately narrate his funeral rites. Cross-references: 34:2 → 2 Kings 25:9, 2 Chronicles 36:11; 34:3 → 2 Kings 25:4, Ezekiel 12:13; 34:4 → 2 Chronicles 18:18, Hosea 4:1; 34:5 → 2 Kings 22:20, 2 Chronicles 34:28. Concordances: 34:2 → zedekiah, burn, tell; 34:3 → escape, babylon, surely; 34:4 → zedekiah, die, sword; 34:5 → burnings, odours, pronounced."
    ],
    [
      "Jeremiah", 34, "34:8–22",
      "Because Judah re-enslaved released Hebrew servants, sword, pestilence, famine and renewed Babylonian siege will come upon Jerusalem.",
      "Fulfilled",
      "Fulfilled",
      "The Babylonian army returned, captured Jerusalem and burned the city. Cross-references: 34:8 → Isaiah 61:1, Exodus 21:2; 34:9 → 1 Corinthians 6:8, Genesis 14:13; 34:10 → Mark 6:20, Isaiah 29:13; 34:11 → Matthew 12:43, Hosea 6:4; 34:12 → Jeremiah 34:1, Jeremiah 34:13; 34:13 → Hebrews 8:10, Exodus 13:14; 34:14 → Romans 7:14, Isaiah 50:1; 34:15 → Matthew 15:8, 1 Kings 21:27; 34:16 → Matthew 18:28, Ezekiel 3:20; 34:17 → Luke 6:37, Leviticus 26:34; 34:18 → Joshua 23:16, Hosea 6:7; 34:19 → 2 Kings 24:12, Ezekiel 22:27; 34:20 → Revelation 19:17, Deuteronomy 28:26; 34:21 → Ezekiel 17:12, 2 Kings 25:18; 34:22 → Matthew 22:7, Isaiah 6:11. Concordances: 34:8 → proclaim, liberty, zedekiah; 34:9 → hebrewess, manservant, maidservant; 34:10 → manservant, maidservant, obeyed; 34:11 → handmaids, subjection, free; 34:12 → jeremiah, word, therefore; 34:13 → bondmen, covenant, fathers; 34:14 → inclined, hebrew, free; 34:15 → proclaiming, liberty, neighbour; 34:16 → handmaids, subjection, liberty; 34:17 → proclaiming, proclaim, liberty; 34:18 → twain, performed, calf; 34:19 → eunuchs, calf, parts; 34:20 → bodies, fowls, beasts; 34:21 → zedekiah, army, gone; 34:22 → inhabitant, desolation, command."
    ],
    [
      "Jeremiah", 35, "35:18–19",
      "The Rechabite line will not lack a man to stand before God because it obeyed its ancestor's command.",
      "Ongoing",
      "Covenant commendation; continuing lineage difficult to verify",
      "The Rechabites remained a recognized faithful group in the biblical period. Their complete later genealogy is not preserved. Cross-references: 35:18 → Ephesians 6:1, Exodus 20:12; 35:19 → Luke 21:36, 1 Chronicles 2:55. Concordances: 35:18 → rechabites, jonadab, precepts; 35:19 → jonadab, rechab, want."
    ],
    [
      "Jeremiah", 35, "35:17",
      "God will bring upon Judah and Jerusalem all the evil he has pronounced against them, because he spoke and they did not hear.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "The judgment pronounced throughout Jeremiah falls on Jerusalem; see Jeremiah 39 and 52. Cross-references: 35:17 → Luke 13:34, Genesis 6:17. Concordances: 35:17 → pronounced, inhabitants, spoken."
    ],
    [
      "Jeremiah", 36, "36:27–31",
      "Jehoiakim will have no descendant successfully sitting upon David's throne, his body will be dishonored and judgment will fall upon his household.",
      "Fulfilled",
      "Fulfilled",
      "Jehoiachin reigned only briefly before exile, and no descendant of Jehoiakim maintained Davidic rule in Judah. Cross-references: 36:27 → Jeremiah 36:4, 2 Chronicles 36:5; 36:28 → Matthew 24:35, Zechariah 1:5; 36:29 → Acts 5:28, Isaiah 29:21; 36:30 → 2 Kings 24:12, Genesis 31:40; 36:31 → Matthew 23:37, Leviticus 26:14. Concordances: 36:27 → baruch, roll, wrote; 36:28 → roll, jehoiakim, former; 36:29 → roll, certainly, jehoiakim; 36:30 → frost, heat, jehoiakim; 36:31 → pronounced, punish, hearkened."
    ],
    [
      "Jeremiah", 37, "37:6–10",
      "Egypt's army will withdraw, the Babylonians will return and burn Jerusalem despite any appearance of Babylonian weakness.",
      "Fulfilled",
      "Fulfilled",
      "The Chaldeans temporarily withdrew but returned, captured Jerusalem and burned it. Cross-references: 37:6 → Jeremiah 32:3, Jeremiah 32:24; 37:7 → 2 Kings 22:18, Isaiah 30:1; 37:8 → Jeremiah 21:4, Jeremiah 32:29; 37:9 → Matthew 24:4, Obadiah 1:3; 37:10 → Leviticus 26:36, Isaiah 10:4. Concordances: 37:6 → jeremiah, prophet, word; 37:7 → enquire, army, help; 37:8 → chaldeans, fight, burn; 37:9 → deceive, chaldeans, depart; 37:10 → wounded, remained, smitten."
    ],
    [
      "Jeremiah", 38, "38:17–18",
      "If Zedekiah surrenders, he and Jerusalem will survive; if he refuses, the city will be burned and he will not escape.",
      "Conditional",
      "The warning's negative outcome was fulfilled",
      "Zedekiah refused to surrender, Jerusalem was burned and he was captured. Cross-references: 38:17 → 2 Kings 24:12, Amos 5:27; 38:18 → 2 Kings 24:12, Ezekiel 12:13. Concordances: 38:17 → assuredly, zedekiah, burned; 38:18 → escape, chaldeans, burn."
    ],
    [
      "Jeremiah", 38, "38:21–23",
      "Zedekiah's household will be taken by Babylon and the city burned if he refuses God's warning.",
      "Conditional",
      "Fulfilled",
      "Babylon captured the royal household and destroyed Jerusalem. Cross-references: 38:21 → Hebrews 12:25, Exodus 16:28; 38:22 → Psalms 41:9, Isaiah 42:17; 38:23 → 2 Kings 25:7, Ezekiel 14:9. Concordances: 38:21 → refuse, shewed, word; 38:22 → sunk, mire, prevailed; 38:23 → escape, chaldeans, burned."
    ],
    [
      "Jeremiah", 39, "39:15–18",
      "Ebed-melech will be preserved when Jerusalem falls because he trusted God.",
      "Fulfilled",
      "Fulfilled",
      "The oracle assures that Ebed-melech's life would be given to him as a prize during the Babylonian conquest. Cross-references: 39:15 → 2 Timothy 2:9, Jeremiah 32:1; 39:16 → Matthew 24:35, Zechariah 1:6; 39:17 → Matthew 10:40, 2 Samuel 24:14; 39:18 → Romans 2:12, 1 Chronicles 5:20. Concordances: 39:15 → prison, court, shut; 39:16 → ebedmelech, ethiopian, accomplished; 39:17 → afraid, deliver, given; 39:18 → prey, trust, fall."
    ],
    [
      "Jeremiah", 42, "42:7–12",
      "If the remnant remains in Judah, God will protect, plant and restore it.",
      "Conditional",
      "The people rejected the condition",
      "The remnant chose to flee to Egypt instead of remaining in Judah. Cross-references: 42:7 → Isaiah 28:16, Habakkuk 2:3; 42:8 → Jeremiah 40:8, Jeremiah 40:13; 42:9 → 2 Kings 19:6, Jeremiah 42:2; 42:10 → Acts 15:16, Genesis 26:2; 42:11 → Matthew 28:20, Deuteronomy 20:4; 42:12 → Nehemiah 1:11, Psalms 106:45–46. Concordances: 42:7 → jeremiah, ten, word; 42:8 → kareah, forces, greatest; 42:9 → supplication, present, sent; 42:10 → pull, pluck, plant; 42:11 → afraid, save, babylon; 42:12 → mercies, shew, return."
    ],
    [
      "Jeremiah", 42, "42:13–22",
      "If the remnant enters Egypt, the sword, famine and pestilence it fears will follow it there.",
      "Conditional",
      "Fulfilled broadly",
      "The refugees entered Egypt, where Jeremiah announced Babylonian invasion and further judgment. Cross-references: 42:13 → Exodus 5:2, Jeremiah 42:10; 42:14 → Isaiah 30:2, Exodus 16:3; 42:15 → Luke 9:51, Daniel 11:17; 42:16 → John 11:48, Deuteronomy 28:15; 42:17 → Ezekiel 11:8, Jeremiah 24:10; 42:18 → Revelation 14:10, 1 Kings 9:7; 42:19 → Acts 2:40, Deuteronomy 31:21; 42:20 → Galatians 6:7, Numbers 16:38; 42:21 → Acts 20:20, Deuteronomy 11:26; 42:22 → Ezekiel 5:3, Hosea 9:6. Concordances: 42:13 → obey, dwell, voice; 42:14 → hunger, trumpet, sound; 42:15 → wholly, sojourn, faces; 42:16 → close, overtake, whereof; 42:17 → sojourn, pestilence, escape; 42:18 → execration, astonishment, fury; 42:19 → admonished, certainly, remnant; 42:20 → dissembled, declare, hearts; 42:21 → declared, obeyed, voice; 42:22 → certainly, sojourn, pestilence."
    ],
    [
      "Jeremiah", 43, "43:8–13",
      "Nebuchadnezzar will invade Egypt, establish authority there and strike its temples and population.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Babylon campaigned against Egypt during Nebuchadnezzar's reign. The complete scope and date of the invasion are reconstructed from limited records. Cross-references: 43:8 → 2 Timothy 2:9, Ezekiel 29:1; 43:9 → Acts 21:11, 1 Kings 11:29; 43:10 → Matthew 22:7, Isaiah 44:28; 43:11 → Isaiah 19:1, Ezekiel 5:12; 43:12 → Romans 13:12, Exodus 12:12; 43:13 → Isaiah 19:1, Ezekiel 30:13. Concordances: 43:8 → tahpanhes, jeremiah, word; 43:9 → brickkiln, tahpanhes, entry; 43:10 → pavilion, royal, nebuchadrezzar; 43:11 → smite, captivity, such; 43:12 → kindle, array, putteth; 43:13 → bethshemesh, images, egyptians."
    ],
    [
      "Jeremiah", 44, "44:11–14",
      "The Judeans living in Egypt who persist in idolatry will perish by sword and famine, with only a small number escaping.",
      "Fulfilled",
      "Broad historical fulfillment",
      "The refugee community did not become an enduring restored Judean population, though a small remnant survived. Cross-references: 44:11 → Leviticus 26:17, Ezekiel 14:7; 44:12 → Isaiah 1:28, Hosea 4:6; 44:13 → Hosea 9:6, Jeremiah 11:22; 44:14 → Matthew 23:33, Isaiah 4:2. Concordances: 44:11 → hosts, cut, face; 44:12 → execration, greatest, astonishment; 44:13 → punished, punish, pestilence; 44:14 → sojourn, escape, remain."
    ],
    [
      "Jeremiah", 44, "44:29–30",
      "As a sign of judgment, Pharaoh-hophra will be handed to his enemies as Zedekiah was handed to Nebuchadnezzar.",
      "Fulfilled",
      "Fulfilled",
      "Pharaoh Hophra was overthrown and later killed after a rebellion led by Amasis. Cross-references: 44:29 → Matthew 24:15, 1 Samuel 2:34; 44:30 → 2 Kings 25:4, Ezekiel 29:1–2. Concordances: 44:29 → punish, sign, stand; 44:30 → pharaohhophra, nebuchadrezzar, zedekiah."
    ],
    [
      "Jeremiah", 44, "44:26–28",
      "God swears that his name will no longer be invoked by the Judahites in Egypt; he will watch over them for evil rather than good, and they will be consumed by sword and famine, though a small number who escape will return to Judah.",
      "Fulfilled",
      "Fulfilled historically; the escaping remnant is noted in the text itself",
      "The Judean settlers in Egypt were judged, and a remnant returned. Compare the sign given in Jeremiah 44:29–30. Cross-references: 44:26 → Hebrews 3:18, Numbers 14:21; 44:27 → 2 Kings 21:14, Ezekiel 7:6; 44:28 → Matthew 24:35, Numbers 14:28. Concordances: 44:26 → sworn, named, liveth; 44:27 → watch, famine, consumed; 44:28 → theirs, sojourn, escape."
    ],
    [
      "Jeremiah", 45, "45:1–5",
      "God will overthrow what he built and planted, but Baruch's life will be preserved wherever he goes.",
      "Fulfilled",
      "Fulfilled",
      "Judah was overthrown, while Baruch survived Jerusalem's fall and accompanied Jeremiah afterward. Cross-references: 45:1 → 2 Chronicles 36:5, Jeremiah 26:1; 45:2 → Mark 16:7, Isaiah 63:9; 45:3 → 2 Corinthians 4:16, Genesis 37:34; 45:4 → Isaiah 5:2, Hosea 2:14; 45:5 → Matthew 6:25, 2 Kings 5:26. Concordances: 45:1 → neriah, baruch, jehoiakim; 45:2 → baruch, thus, saith; 45:3 → sighing, fainted, added; 45:4 → pluck, planted, break; 45:5 → seekest, goest, prey."
    ],
    [
      "Jeremiah", 46, "46:2–12",
      "Egypt's army will be defeated at Carchemish by Nebuchadnezzar.",
      "Fulfilled",
      "Fulfilled",
      "Babylon defeated Pharaoh-necho's army at Carchemish in 605 BC. Cross-references: 46:2 → Isaiah 10:9, Ezekiel 29:1; 46:3 → Isaiah 8:9, Joel 3:9; 46:4 → Isaiah 8:9, Ezekiel 21:9; 46:5 → Revelation 6:15, Genesis 19:17; 46:6 → Judges 4:15, Isaiah 8:15; 46:7 → Revelation 12:15, Isaiah 8:7; 46:8 → Isaiah 10:13, Ezekiel 29:3; 46:9 → 1 Corinthians 1:8, Isaiah 66:19; 46:10 → Luke 21:22, Deuteronomy 32:42; 46:11 → Matthew 5:26, Isaiah 47:1; 46:12 → Isaiah 10:4, Ezekiel 32:9. Concordances: 46:2 → pharaohnecho, carchemish, euphrates; 46:3 → buckler, shield, order; 46:4 → furbish, brigandines, helmets; 46:5 → apace, dismayed, beaten; 46:6 → swift, stumble, euphrates; 46:7 → flood, rivers, moved; 46:8 → riseth, flood, rivers; 46:9 → lydians, libyans, bend; 46:10 → satiate, avenge, euphrates; 46:11 → medicines, cured, balm; 46:12 → stumbled, fallen, shame."
    ],
    [
      "Jeremiah", 46, "46:13–26",
      "Nebuchadnezzar will invade Egypt, humiliating its gods, cities and rulers.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Babylon later campaigned against Egypt and weakened its regional power. Cross-references: 46:13 → Isaiah 19:1, Jeremiah 43:10–11; 46:14 → Isaiah 1:20, Ezekiel 30:16; 46:15 → Exodus 6:1, Deuteronomy 11:23; 46:16 → Leviticus 26:36–37, Jeremiah 46:6; 46:17 → Isaiah 19:11, Ezekiel 29:3; 46:18 → Matthew 5:35, Judges 4:6; 46:19 → Isaiah 20:4, Ezekiel 12:3; 46:20 → Hosea 10:11, Jeremiah 1:14; 46:21 → Deuteronomy 32:15, Isaiah 10:3; 46:22 → Isaiah 10:15, Micah 1:8; 46:23 → Revelation 9:2, Isaiah 10:18; 46:24 → Ezekiel 29:1, Psalms 137:8; 46:25 → Exodus 12:12, Isaiah 19:1; 46:26 → Ezekiel 29:8, Jeremiah 44:30. Concordances: 46:13 → nebuchadrezzar, smite, jeremiah; 46:14 → migdol, tahpanhes, noph; 46:15 → swept, valiant, drive; 46:16 → oppressing, nativity, arise; 46:17 → noise, appointed, passed; 46:18 → tabor, carmel, mountains; 46:19 → furnish, noph, inhabitant; 46:20 → heifer, fair, destruction; 46:21 → fatted, visitation, calamity; 46:22 → march, axes, hewers; 46:23 → grasshoppers, innumerable, searched; 46:24 → confounded, north, delivered; 46:25 → punish, trust, gods; 46:26 → lives, nebuchadrezzar, inhabited."
    ],
    [
      "Jeremiah", 46, "46:27–28",
      "Israel will be preserved and restored after discipline, while the nations of exile are consumed.",
      "Partial / ongoing",
      "Return from Babylon fulfilled; complete national restoration disputed",
      "Jewish exiles returned under Persia, and the people survived as a nation. Cross-references: 46:27 → Isaiah 11:11, Ezekiel 16:53; 46:28 → Matthew 1:23, Joshua 1:5. Concordances: 46:27 → ease, dismayed, afar; 46:28 → correct, unpunished, wholly."
    ],
    [
      "Jeremiah", 47, "47:1–7",
      "A northern force will overwhelm the Philistines and devastate Gaza, Ashkelon and the coastal region.",
      "Fulfilled",
      "Fulfilled through Babylonian conquest",
      "Nebuchadnezzar's campaigns subdued Philistine cities and ended their independent political power. Cross-references: 47:1 → Ezekiel 25:15, Amos 1:6; 47:2 → James 5:1, Psalms 96:11; 47:3 → Deuteronomy 28:54, Isaiah 5:28; 47:4 → Luke 21:22, Isaiah 10:3; 47:5 → Mark 5:5, Judges 1:18; 47:6 → John 18:11, Deuteronomy 32:41; 47:7 → Isaiah 10:6, Ezekiel 14:17. Concordances: 47:1 → gaza, jeremiah, philistines; 47:2 → overflowing, overflow, howl; 47:3 → stamping, rumbling, feebleness; 47:4 → caphtor, helper, tyrus; 47:5 → ashkelon, baldness, gaza; 47:6 → scabbard, ere, quiet; 47:7 → ashkelon, shore, quiet."
    ],
    [
      "Jeremiah", 48, "48:1–39",
      "Moab's cities, military power, priests and god Chemosh will be humiliated through devastating conquest.",
      "Fulfilled",
      "Broadly fulfilled",
      "Babylon conquered Moab, and Moab eventually ceased to exist as an independent nation. Cross-references: 48:1 → Numbers 24:17, Isaiah 15:1; 48:2 → Isaiah 15:1, Numbers 21:25–26; 48:3 → Isaiah 15:2, Jeremiah 47:2; 48:4 → Numbers 21:27, Esther 8:11; 48:5 → Isaiah 15:5, Jeremiah 48:3; 48:6 → Matthew 24:16, Genesis 19:17; 48:7 → 1 Timothy 6:17, 2 Samuel 5:21; 48:8 → Ezekiel 25:9, Joshua 13:9; 48:9 → Revelation 12:14, Isaiah 16:2; 48:10 → Joshua 10:19, 1 Kings 20:42; 48:11 → Isaiah 16:6, Ezekiel 16:49; 48:12 → Psalms 2:9, Isaiah 16:2; 48:13 → 2 Chronicles 25:15, Isaiah 2:20; 48:14 → Isaiah 10:13, Ezekiel 30:6; 48:15 → James 5:4, Isaiah 34:2; 48:16 → 2 Peter 2:3, Deuteronomy 32:35; 48:17 → Revelation 18:14, Isaiah 9:4; 48:18 → Isaiah 5:13, Genesis 21:16; 48:19 → Deuteronomy 2:36, Numbers 32:34; 48:20 → Deuteronomy 2:36, Isaiah 15:1; 48:21 → Isaiah 15:4, Ezekiel 25:9; 48:22 → Ezekiel 6:14, Numbers 32:34; 48:23 → Genesis 14:5, Numbers 32:38; 48:24 → Isaiah 63:1, Amos 2:2; 48:25 → Psalms 75:10, Ezekiel 30:21; 48:26 → 2 Thessalonians 2:4, Exodus 9:17; 48:27 → Matthew 26:55, Ezekiel 25:8; 48:28 → Isaiah 2:19, Obadiah 1:3; 48:29 → Luke 14:11, Isaiah 2:11; 48:30 → Psalms 75:6, Isaiah 16:6; 48:31 → 2 Kings 3:25, Isaiah 15:5; 48:32 → Isaiah 16:8, Numbers 21:32; 48:33 → Revelation 18:22, Isaiah 5:10; 48:34 → Isaiah 15:4, Genesis 13:10; 48:35 → Isaiah 15:2, Numbers 22:40; 48:36 → James 5:2, 2 Kings 3:25; 48:37 → Revelation 11:3, 1 Kings 21:27; 48:38 → 2 Timothy 2:20, Psalms 2:9; 48:39 → Revelation 18:9, Isaiah 20:4. Concordances: 48:1 → misgab, kiriathaim, nebo; 48:2 → madmen, devised, pursue; 48:3 → horonaim, spoiling, crying; 48:4 → ones, caused, moab; 48:5 → luhith, horonaim, continual; 48:6 → heath, lives, flee; 48:7 → chemosh, trusted, treasures; 48:8 → spoiler, escape, plain; 48:9 → wings, flee, get; 48:10 → deceitfully, keepeth, cursed; 48:11 → lees, scent, settled; 48:12 → wanderers, bottles, wander; 48:13 → chemosh, confidence, bethel; 48:14 → war, strong, mighty; 48:15 → spoiled, slaughter, chosen; 48:16 → hasteth, calamity, affliction; 48:17 → bemoan, beautiful, staff; 48:18 → spoiler, dibon, inhabit; 48:19 → espy, escapeth, fleeth; 48:20 → arnon, howl, confounded; 48:21 → jahazah, holon, mephaath; 48:22 → bethdiblathaim, dibon, nebo; 48:23 → bethgamul, bethmeon, kiriathaim; 48:24 → kerioth, bozrah, moab; 48:25 → horn, arm, moab; 48:26 → wallow, vomit, derision; 48:27 → skippedst, spakest, derision; 48:28 → hole, nest, dove; 48:29 → loftiness, arrogancy, haughtiness; 48:30 → effect, lies, wrath; 48:31 → kirheres, howl, mourn; 48:32 → sibmah, plants, spoiler; 48:33 → winepresses, plentiful, shouting; 48:34 → nimrim, horonaim, elealeh; 48:35 → offereth, burneth, cease; 48:36 → kirheres, pipes, gotten; 48:37 → clipped, cuttings, bald; 48:38 → generally, housetops, lamentation; 48:39 → dismaying, derision, howl."
    ],
    [
      "Jeremiah", 48, "48:40–46",
      "The conqueror will descend upon Moab like an eagle, and escape will be extremely difficult.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Babylonian expansion ended Moab's independent kingdom. Cross-references: 48:40 → Deuteronomy 28:49, Isaiah 8:8; 48:41 → 1 Thessalonians 5:3, Isaiah 13:8; 48:42 → 2 Thessalonians 2:4, Isaiah 7:8; 48:43 → Deuteronomy 32:23, Isaiah 24:17; 48:44 → 1 Kings 19:17, Isaiah 10:3; 48:45 → Matthew 21:42, Numbers 24:17; 48:46 → Numbers 21:29, Judges 11:24. Concordances: 48:40 → fly, eagle, wings; 48:41 → kerioth, surprised, pangs; 48:42 → magnified, moab, destroyed; 48:43 → inhabitant, snare, pit; 48:44 → getteth, fleeth, visitation; 48:45 → tumultuous, force, flame; 48:46 → chemosh, perisheth, captives."
    ],
    [
      "Jeremiah", 48, "48:47",
      "Moab's captivity will be restored in the latter days.",
      "Disputed",
      "Meaning and fulfillment disputed",
      "Moabites continued for a period and some may have been absorbed into later populations. Others interpret the promise spiritually or eschatologically. Cross-references: 48:47 → Deuteronomy 4:30, Job 19:25. Concordances: 48:47 → latter, captivity, moab."
    ],
    [
      "Jeremiah", 49, "49:1–6",
      "Ammon and its god Milcom will go into captivity, but afterward God will restore the Ammonites.",
      "Partial / ongoing",
      "Judgment fulfilled; restoration broadly fulfilled or disputed",
      "Babylon subdued Ammon, but Ammonite identity continued for centuries. The precise scope of restoration is uncertain. Cross-references: 49:1 → Deuteronomy 2:19, Ezekiel 21:25; 49:2 → Deuteronomy 3:11, Isaiah 11:14; 49:3 → James 5:1, Joshua 8:28; 49:4 → 1 Timothy 6:17, Isaiah 28:1; 49:5 → Joshua 2:9, 2 Kings 19:7; 49:6 → Isaiah 19:18, Ezekiel 16:53. Concordances: 49:1 → heir, ammonites, inherit; 49:2 → alarm, heirs, rabbah; 49:3 → hedges, rabbah, lament; 49:4 → gloriest, flowing, backsliding; 49:5 → wandereth, driven, gather; 49:6 → afterward, ammon, captivity."
    ],
    [
      "Jeremiah", 49, "49:7–22",
      "Edom's wisdom and strongholds will fail, and the nation will become desolate under divine judgment.",
      "Fulfilled",
      "Fulfilled progressively",
      "Edom was conquered, displaced and eventually ceased to exist as an independent ethnic kingdom. Cross-references: 49:7 → Romans 1:22, Numbers 24:17; 49:8 → Matthew 24:15, Isaiah 2:21; 49:9 → Isaiah 17:6, Obadiah 1:5; 49:10 → Romans 9:13, Psalms 37:28; 49:11 → 1 Timothy 5:5, Hosea 14:3; 49:12 → 1 Peter 4:17, Lamentations 4:21; 49:13 → Isaiah 34:6, Ezekiel 25:13; 49:14 → Matthew 24:6, Isaiah 13:2; 49:15 → Luke 1:51, 1 Samuel 2:30; 49:16 → Isaiah 2:21, Ezekiel 28:11; 49:17 → 1 Kings 9:8, 2 Chronicles 7:20; 49:18 → 2 Peter 2:6, Genesis 19:24; 49:19 → Revelation 6:17, Joshua 3:15; 49:20 → Acts 4:28, Isaiah 14:24; 49:21 → Revelation 18:10, Isaiah 14:4; 49:22 → 1 Thessalonians 5:3, Deuteronomy 28:49. Concordances: 49:7 → vanished, teman, prudent; 49:8 → dedan, calamity, visit; 49:9 → grapegatherers, gleaning, thieves; 49:10 → uncovered, neighbours, spoiled; 49:11 → widows, preserve, fatherless; 49:12 → assuredly, unpunished, altogether; 49:13 → wastes, bozrah, perpetual; 49:14 → ambassador, rumour, rise; 49:15 → despised, small, heathen; 49:16 → terribleness, clefts, holdest; 49:17 → hiss, plagues, astonished; 49:18 → overthrow, gomorrah, sodom; 49:19 → swelling, appoint, suddenly; 49:20 → purposes, teman, purposed; 49:21 → red, noise, moved; 49:22 → pangs, bozrah, fly."
    ],
    [
      "Jeremiah", 49, "49:23–27",
      "Damascus and Syrian cities will experience fear, military collapse and fire.",
      "Fulfilled",
      "Fulfilled through Babylonian conquest",
      "Babylon subdued Damascus and the Aramean territories. Cross-references: 49:23 → Luke 21:25, Joshua 2:11; 49:24 → Mark 13:8, Genesis 3:16; 49:25 → Revelation 18:10, Isaiah 1:26; 49:26 → Ezekiel 27:27, Amos 4:10; 49:27 → Amos 1:3, 1 Kings 15:18. Concordances: 49:23 → fainthearted, arpad, quiet; 49:24 → seized, anguish, feeble; 49:25 → joy, praise, left; 49:26 → streets, war, fall; 49:27 → kindle, benhadad, palaces."
    ],
    [
      "Jeremiah", 49, "49:28–33",
      "Nebuchadnezzar will strike Kedar and Hazor, scattering their inhabitants and making their settlements desolate.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Babylon conducted campaigns against Arabian tribes and disrupted their settlements. Cross-references: 49:28 → Genesis 25:13, Isaiah 11:14; 49:29 → 2 Corinthians 4:8, 1 Chronicles 5:20; 49:30 → Isaiah 10:7, Jeremiah 25:9; 49:31 → Numbers 23:9, Deuteronomy 33:28; 49:32 → Deuteronomy 28:64, Ezekiel 5:10; 49:33 → Revelation 18:2, Isaiah 13:20. Concordances: 49:28 → kedar, hazor, nebuchadrezzar; 49:29 → curtains, camels, tents; 49:30 → hazor, nebuchadrezzar, purpose; 49:31 → wealthy, care, bars; 49:32 → booty, utmost, calamity; 49:33 → dragons, hazor, desolation."
    ],
    [
      "Jeremiah", 49, "49:34–39",
      "Elam will be scattered by warfare, but in the latter days God will restore its captivity.",
      "Partial / ongoing",
      "Judgment fulfilled; restoration interpretation disputed",
      "Elam came under Babylonian and Persian control. Acts 2:9 later mentions Elamites, showing continued identity, but the full promised restoration is uncertain. Cross-references: 49:34 → Acts 2:9, Isaiah 11:11; 49:35 → Isaiah 21:2, Psalms 46:9–10; 49:36 → Revelation 7:1, Deuteronomy 28:25; 49:37 → Leviticus 26:33, Ezekiel 5:2; 49:38 → Daniel 7:9, Psalms 9:5; 49:39 → Isaiah 2:2, Ezekiel 16:53. Concordances: 49:34 → elam, zedekiah, beginning; 49:35 → elam, bow, break; 49:36 → outcasts, quarters, winds; 49:37 → elam, dismayed, fierce; 49:38 → elam, thence, throne; 49:39 → elam, latter, captivity."
    ],
    [
      "Jeremiah", 50, "50:1–16",
      "Babylon and its gods will be shamed by a northern conqueror, while Israel and Judah seek the LORD and return to Zion.",
      "Fulfilled",
      "Fulfilled through Medo-Persia and the return",
      "Cyrus conquered Babylon and authorized Jewish exiles to return to Jerusalem. Cross-references: 50:1 → 2 Peter 1:21, 2 Samuel 23:2; 50:2 → Revelation 14:6, Isaiah 12:4; 50:3 → Revelation 18:21, Genesis 6:7; 50:4 → James 4:9, 2 Chronicles 7:14; 50:5 → Hebrews 8:6, Genesis 17:7; 50:6 → 1 Peter 2:25, Isaiah 1:3; 50:7 → 1 Timothy 1:1, Isaiah 9:12; 50:8 → 2 Corinthians 6:17, Isaiah 48:20; 50:9 → Isaiah 13:2, 2 Samuel 1:22; 50:10 → Revelation 17:16, Isaiah 33:4; 50:11 → Deuteronomy 32:15, Isaiah 10:6; 50:12 → Galatians 4:26, Isaiah 13:20; 50:13 → Isaiah 14:4, Habakkuk 2:6; 50:14 → Revelation 17:5, Isaiah 5:28; 50:15 → Luke 21:22, Deuteronomy 32:35; 50:16 → Isaiah 13:14, Amos 5:16. Concordances: 50:1 → chaldeans, jeremiah, prophet; 50:2 → merodach, bel, conceal; 50:3 → remove, depart, north; 50:4 → weeping, going, seek; 50:5 → thitherward, join, perpetual; 50:6 → restingplace, astray, lost; 50:7 → offend, justice, adversaries; 50:8 → remove, chaldeans, flocks; 50:9 → expert, array, arrows; 50:10 → chaldea, satisfied, spoil; 50:11 → bellow, destroyers, bulls; 50:12 → hindermost, desert, confounded; 50:13 → hiss, plagues, wholly; 50:14 → bend, shoot, array; 50:15 → thrown, shout, foundations; 50:16 → handleth, oppressing, sower."
    ],
    [
      "Jeremiah", 50, "50:17–34",
      "God will punish Babylon as he punished Assyria, restore Israel and pardon the preserved remnant.",
      "Fulfilled",
      "Fulfilled historically with continuing theological application",
      "Babylon fell to Persia, and Jewish restoration followed. Cross-references: 50:17 → 1 Peter 2:25, Isaiah 7:17; 50:18 → Deuteronomy 32:41, Isaiah 10:12; 50:19 → Isaiah 33:9, Ezekiel 11:17; 50:20 → Acts 3:19, Numbers 23:21; 50:21 → Deuteronomy 33:27, Isaiah 10:6; 50:22 → Isaiah 21:2, Jeremiah 51:54; 50:23 → Revelation 18:16, Isaiah 14:4; 50:24 → 2 Thessalonians 2:4, Isaiah 13:11; 50:25 → Revelation 18:8, Isaiah 13:2; 50:26 → Revelation 14:19, Isaiah 5:26; 50:27 → Revelation 16:17, Isaiah 21:12; 50:28 → Psalms 149:6, Isaiah 48:20; 50:29 → 2 Thessalonians 2:4, Isaiah 14:13; 50:30 → Revelation 6:15, Isaiah 13:15; 50:31 → James 4:6, Isaiah 2:12; 50:32 → Revelation 18:8, Deuteronomy 32:22; 50:33 → Exodus 8:2, Isaiah 14:17; 50:34 → 2 Thessalonians 1:6, Exodus 6:6. Concordances: 50:17 → nebuchadrezzar, lions, driven; 50:18 → punished, punish, assyria; 50:19 → carmel, satisfied, bashan; 50:20 → reserve, pardon, sought; 50:21 → merathaim, pekod, waste; 50:22 → sound, destruction, battle; 50:23 → hammer, asunder, desolation; 50:24 → striven, aware, caught; 50:25 → armoury, weapons, indignation; 50:26 → storehouses, utmost, heaps; 50:27 → visitation, bullocks, slaughter; 50:28 → vengeance, escape, declare; 50:29 → bend, archers, recompense; 50:30 → streets, war, fall; 50:31 → visit, proud, most; 50:32 → stumble, kindle, proud; 50:33 → refused, oppressed, captives; 50:34 → disquiet, throughly, redeemer."
    ],
    [
      "Jeremiah", 50, "50:35–46",
      "Sword, drought and terror will reduce Babylon's power and eventually leave its land desolate.",
      "Fulfilled",
      "Fulfilled progressively",
      "Babylon lost imperial supremacy in 539 BC and later declined into ruins. Some absolute descriptions developed over centuries. Cross-references: 50:35 → Leviticus 26:25, Isaiah 19:11; 50:36 → 2 Thessalonians 2:9, 2 Chronicles 25:16; 50:37 → Isaiah 19:16, Ezekiel 30:5; 50:38 → Revelation 16:12, Isaiah 44:25; 50:39 → Revelation 18:2, Isaiah 13:20; 50:40 → Luke 17:28, Genesis 19:24; 50:41 → Revelation 17:16, Isaiah 13:2; 50:42 → James 2:13, Isaiah 5:28; 50:43 → Isaiah 13:6, Daniel 5:5–6; 50:44 → Isaiah 41:25, Exodus 15:11; 50:45 → Acts 4:28, Isaiah 14:24; 50:46 → Revelation 18:9, Isaiah 14:9. Concordances: 50:35 → chaldeans, inhabitants, wise; 50:36 → dote, liars, dismayed; 50:37 → robbed, mingled, treasures; 50:38 → drought, mad, dried; 50:39 → owls, islands, inhabited; 50:40 → overthrew, gomorrah, sodom; 50:41 → coasts, raised, north; 50:42 → lance, cruel, roar; 50:43 → pangs, anguish, feeble; 50:44 → swelling, appoint, suddenly; 50:45 → purposes, purposed, least; 50:46 → taking, noise, moved."
    ],
    [
      "Jeremiah", 51, "51:1–14",
      "A destroying force will rise against Babylon, repay its violence and rescue Israel.",
      "Fulfilled",
      "Fulfilled through Medo-Persia",
      "Persian-led forces captured Babylon and released exiled peoples. Cross-references: 51:1 → Acts 9:4, 2 Kings 19:7; 51:2 → Matthew 3:12, Isaiah 41:16; 51:3 → James 2:13, Deuteronomy 32:25; 51:4 → Isaiah 13:15, Jeremiah 49:26; 51:5 → Romans 11:1, 1 Kings 6:13; 51:6 → Revelation 16:19, Deuteronomy 32:25; 51:7 → Revelation 14:8, Isaiah 14:4; 51:8 → Revelation 14:8, Isaiah 13:6; 51:9 → Matthew 25:10, Isaiah 13:14; 51:10 → Revelation 14:1, Psalms 102:19; 51:11 → Revelation 17:16, Isaiah 10:26; 51:12 → Isaiah 8:9, Lamentations 2:17; 51:13 → 1 Peter 4:7, Genesis 6:13; 51:14 → Hebrews 6:13, Joel 2:3. Concordances: 51:1 → destroying, raise, wind; 51:2 → fanners, fan, empty; 51:3 → brigandine, bendeth, archer; 51:4 → thrust, streets, chaldeans; 51:5 → forsaken, filled, though; 51:6 → recompence, render, vengeance; 51:7 → mad, drunken, cup; 51:8 → balm, pain, howl; 51:9 → skies, reacheth, forsake; 51:10 → declare, zion, righteousness; 51:11 → device, medes, shields; 51:12 → ambushes, watchmen, devised; 51:13 → abundant, dwellest, covetousness; 51:14 → caterpillers, shout, sworn."
    ],
    [
      "Jeremiah", 51, "51:25–44",
      "Babylon will become a burned and ruined mountain, its walls will fall and its god Bel will surrender what it swallowed.",
      "Fulfilled",
      "Fulfilled progressively",
      "Babylon's empire fell suddenly, while the city itself declined over time and its religious supremacy disappeared. Cross-references: 51:25 → 2 Peter 3:10, Isaiah 13:2; 51:26 → Revelation 18:20, Isaiah 13:19; 51:27 → Revelation 9:7, 2 Kings 19:37; 51:28 → Isaiah 13:17, Daniel 5:28; 51:29 → Revelation 18:2, Isaiah 13:13; 51:30 → Revelation 18:10, Isaiah 13:7; 51:31 → Isaiah 21:3, 1 Samuel 4:12; 51:32 → Isaiah 44:27, Jeremiah 50:37; 51:33 → Matthew 13:30, Isaiah 17:5; 51:34 → Matthew 23:13, Isaiah 24:1; 51:35 → James 2:13, Judges 9:20; 51:36 → Romans 12:19, Deuteronomy 32:35; 51:37 → Revelation 18:2, Isaiah 13:19; 51:38 → Isaiah 35:9, Nahum 2:11; 51:39 → Isaiah 21:4, Nahum 1:10; 51:40 → Isaiah 34:6, Ezekiel 39:18; 51:41 → Revelation 18:10, Deuteronomy 28:37; 51:42 → Luke 21:25, Isaiah 8:7–8; 51:43 → Isaiah 13:20, Ezekiel 29:10; 51:44 → Revelation 18:9, Isaiah 2:2. Concordances: 51:25 → destroyest, destroying, rocks; 51:26 → foundations, corner, desolate; 51:27 → minni, ararat, ashchenaz; 51:28 → medes, dominion, rulers; 51:29 → performed, tremble, inhabitant; 51:30 → forborn, dwellingplaces, failed; 51:31 → post, messenger, run; 51:32 → passages, affrighted, reeds; 51:33 → thresh, threshingfloor, harvest; 51:34 → delicates, crushed, dragon; 51:35 → chaldea, inhabitant, violence; 51:36 → springs, plead, vengeance; 51:37 → dwellingplace, hissing, dragons; 51:38 → yell, whelps, roar; 51:39 → wake, perpetual, heat; 51:40 → slaughter, rams, lambs; 51:41 → sheshach, surprised, astonishment; 51:42 → waves, covered, multitude; 51:43 → thereby, desolation, dwelleth; 51:44 → bel, flow, swallowed."
    ],
    [
      "Jeremiah", 51, "51:20–24",
      "God will use his battle axe and weapons of war to break in pieces nations and kingdoms, and he will render unto Babylon and Chaldea all the evil they did in Zion.",
      "Fulfilled",
      "Fulfilled; the identity of the battle axe is disputed",
      "Babylon fell to the Medes and Persians in 539 BC, and Jeremiah 51:24 promises recompense for what Babylon did to Zion. Interpreters differ over whether the battle axe of 51:20 is Babylon as God's instrument or Israel. Cross-references: 51:20 → Matthew 22:7, Isaiah 10:5; 51:21 → Revelation 19:18, Ezekiel 39:20; 51:22 → Deuteronomy 32:25, Isaiah 13:16; 51:23 → Jeremiah 51:57, Jeremiah 50:16; 51:24 → 1 Thessalonians 2:15, Isaiah 47:6. Concordances: 51:20 → axe, weapons, kingdoms; 51:21 → rider, horse, chariot; 51:22 → maid, pieces, break; 51:23 → husbandman, shepherd, yoke; 51:24 → chaldea, render, zion."
    ],
    [
      "Jeremiah", 51, "51:45–58",
      "God's people are commanded to leave Babylon before its final devastation, and Babylon's broad walls and gates will fail.",
      "Fulfilled",
      "Fulfilled in the return and later ruin",
      "Jewish exiles departed under Cyrus, and Babylon's defenses could not preserve its empire or city. Cross-references: 51:45 → 2 Corinthians 6:17, Isaiah 48:20; 51:46 → Matthew 24:6, Judges 7:22; 51:47 → Isaiah 21:9, Jeremiah 11:22; 51:48 → Revelation 15:1, Isaiah 44:23; 51:49 → James 2:13, Judges 1:7; 51:50 → Revelation 18:4, Deuteronomy 4:29; 51:51 → Revelation 11:1, Isaiah 13:1; 51:52 → Isaiah 13:15, Ezekiel 30:24; 51:53 → Isaiah 10:6, Ezekiel 31:9; 51:54 → Revelation 18:17, Isaiah 13:6; 51:55 → Luke 21:25, Isaiah 15:1; 51:56 → 2 Thessalonians 1:6, Genesis 49:24; 51:57 → Revelation 18:6, Isaiah 21:4; 51:58 → Isaiah 45:1, Habakkuk 2:13. Concordances: 51:45 → fierce, anger, deliver; 51:46 → rumour, faint, violence; 51:47 → confounded, graven, images; 51:48 → spoilers, sing, north; 51:49 → caused, slain, fall; 51:50 → afar, escaped, mind; 51:51 → sanctuaries, confounded, faces; 51:52 → groan, wounded, graven; 51:53 → fortify, spoilers, height; 51:54 → chaldeans, sound, destruction; 51:55 → uttered, roar, waves; 51:56 → recompences, spoiler, requite; 51:57 → wake, perpetual, drunk; 51:58 → folk, broad, weary."
    ],
    [
      "Jeremiah", 51, "51:59–64",
      "The sinking scroll symbolizes that Babylon will sink and not rise again as an imperial power.",
      "Fulfilled",
      "Fulfilled",
      "Babylon never regained its former position as the dominant world empire. Cross-references: 51:59 → Ezra 5:12, Jeremiah 45:1; 51:60 → Revelation 1:19, Isaiah 8:1; 51:61 → Matthew 24:1, Mark 13:1; 51:62 → Revelation 18:20, Isaiah 13:19; 51:63 → Revelation 18:21, Jeremiah 19:10; 51:64 → Revelation 14:8, Nahum 1:8. Concordances: 51:59 → neriah, seraiah, maaseiah; 51:60 → wrote, jeremiah, book; 51:61 → seraiah, comest, read; 51:62 → remain, desolate, beast; 51:63 → reading, euphrates, bind; 51:64 → sink, weary, jeremiah."
    ],
    [
      "Lamentations", 2, "2:17",
      "Jerusalem's destruction is identified as fulfillment of judgments God had commanded in earlier days.",
      "Restatement",
      "Earlier covenant prophecies fulfilled",
      "The Babylonian destruction fulfilled warnings given through Moses and the prophets. Cross-references: 2:17 → Leviticus 26:14, Deuteronomy 28:15. Concordances: 2:17 → pitied, devised, thrown."
    ],
    [
      "Lamentations", 4, "4:21–22",
      "Zion's punishment will reach its appointed end, while Edom's sin will be exposed and judged.",
      "Fulfilled",
      "Judah restored and Edom judged historically",
      "Judah later returned from Babylon, while Edom was conquered and ultimately ceased to exist as an independent nation. Cross-references: 4:21 → Revelation 16:15, Ecclesiastes 11:9; 4:22 → Isaiah 40:2, Jeremiah 32:40. Concordances: 4:21 → uz, dwellest, drunken; 4:22 → discover, punishment, accomplished."
    ],
    [
      "Ezekiel", 2, "2:3–7",
      "Ezekiel is sent to a rebellious people who will resist his message but will know that a prophet was among them.",
      "Introductory",
      "Fulfilled through Ezekiel's ministry",
      "The exiles frequently resisted Ezekiel, while Jerusalem's fall vindicated his warnings. Cross-references: 2:3 → Mark 12:2, Isaiah 30:1; 2:4 → Matthew 10:16, Deuteronomy 31:27; 2:5 → Luke 10:10, 2 Kings 5:8; 2:6 → Luke 10:19, 2 Samuel 23:6; 2:7 → Matthew 28:20, Jeremiah 1:7. Concordances: 2:3 → rebellious, rebelled, transgressed; 2:4 → stiffhearted, impudent, send; 2:5 → forbear, rebellious, whether; 2:6 → looks, scorpions, briers; 2:7 → forbear, rebellious, most."
    ],
    [
      "Ezekiel", 3, "3:16–21",
      "Ezekiel is appointed as a watchman responsible for warning the wicked and righteous of approaching judgment.",
      "Conditional",
      "Ongoing prophetic responsibility fulfilled in Ezekiel's ministry",
      "Ezekiel delivered the required warnings. The hearers' response determined their personal accountability. Cross-references: 3:16 → Jeremiah 42:7, Ezekiel 33:1; 3:17 → Matthew 3:7, Isaiah 21:6; 3:18 → Luke 11:50, Genesis 2:17; 3:19 → Luke 10:10, Isaiah 49:4; 3:20 → Matthew 12:43, 2 Samuel 12:7; 3:21 → Matthew 24:24, Psalms 19:11. Concordances: 3:16 → end, seven, word; 3:17 → warning, watchman, mouth; 3:18 → warning, warn, givest; 3:19 → warn, wickedness, iniquity; 3:20 → block, stumbling, warning; 3:21 → warned, warn, nevertheless."
    ],
    [
      "Ezekiel", 3, "3:22–27",
      "Ezekiel will experience periods of confinement and muteness, speaking publicly when God opens his mouth.",
      "Fulfilled",
      "Fulfilled",
      "Ezekiel's restricted speech continued until the report of Jerusalem's fall, when his mouth was opened in Ezekiel 33:21–22. Cross-references: 3:22 → Acts 9:6, Ezekiel 37:1; 3:23 → Revelation 1:17, Numbers 16:19; 3:24 → Daniel 10:8, Ezekiel 4:1; 3:25 → John 21:18, Acts 9:16; 3:26 → Luke 1:20, Isaiah 1:2; 3:27 → Luke 21:15, Exodus 4:11. Concordances: 3:22 → talk, plain, arise; 3:23 → chebar, plain, river; 3:24 → shut, entered, within; 3:25 → bands, bind, put; 3:26 → reprover, roof, dumb; 3:27 → forbeareth, forbear, rebellious."
    ],
    [
      "Ezekiel", 4, "4:1–8",
      "Ezekiel's model siege and periods of lying on his sides symbolize the siege of Jerusalem and the years of Israel and Judah's iniquity.",
      "Fulfilled",
      "Siege fulfilled; interpretation of the 390 and 40 periods disputed",
      "Babylon besieged and destroyed Jerusalem. Explanations of the symbolic year totals vary. Cross-references: 4:1 → 1 Samuel 15:27, 1 Kings 11:30; 4:2 → Luke 19:42, Isaiah 22:7; 4:3 → Luke 2:34, Isaiah 8:18; 4:4 → Matthew 8:17, Numbers 14:34; 4:5 → Numbers 14:34, Isaiah 53:6; 4:6 → Revelation 9:15, Numbers 14:34; 4:7 → Isaiah 52:10, Ezekiel 4:3; 4:8 → Ezekiel 3:25, Ezekiel 5:2. Concordances: 4:1 → tile, pourtray, lay; 4:2 → battering, fort, siege; 4:3 → pan, siege, besieged; 4:4 → lie, number, bear; 4:5 → ninety, number, bear; 4:6 → accomplished, each, appointed; 4:7 → siege, uncovered, arm; 4:8 → siege, ended, bands."
    ],
    [
      "Ezekiel", 4, "4:9–17",
      "Jerusalem will suffer rationed food, scarce water and defiled bread during siege and exile.",
      "Fulfilled",
      "Fulfilled",
      "Babylon's siege produced severe famine, and the exiles lived among foreign nations. Cross-references: 4:9 → Isaiah 28:25, Ezekiel 4:13; 4:10 → Leviticus 26:26, Deuteronomy 28:51; 4:11 → John 3:34, Isaiah 5:13; 4:12 → Genesis 18:6, Isaiah 36:12; 4:13 → Hosea 9:3, Daniel 1:8; 4:14 → Acts 10:14, Isaiah 65:4; 4:15 → 2 Kings 18:27, Lamentations 1:11; 4:16 → Leviticus 26:26, Isaiah 3:1; 4:17 → Leviticus 26:39, 2 Chronicles 34:24. Concordances: 4:9 → millet, beans, fitches; 4:10 → weight, shekels, twenty; 4:11 → hin, sixth, measure; 4:12 → bake, cakes, dung; 4:13 → drive, defiled, whither; 4:14 → ah, torn, abominable; 4:15 → cow, dung, therewith; 4:16 → care, astonishment, staff; 4:17 → astonied, want, consume."
    ],
    [
      "Ezekiel", 5, "5:1–12",
      "Jerusalem's population will be divided among pestilence and famine, sword and dispersion, with further judgment pursuing survivors.",
      "Fulfilled",
      "Fulfilled broadly",
      "The Babylonian siege caused famine and disease, warfare killed many and survivors were scattered or exiled. Cross-references: 5:1 → Isaiah 7:20, Jeremiah 19:1; 5:2 → Leviticus 26:33, Jeremiah 9:15–16; 5:3 → Matthew 7:14, 2 Kings 25:12; 5:4 → Jeremiah 4:4, 2 Kings 25:25; 5:5 → 1 Corinthians 10:4, Jeremiah 6:6; 5:6 → Jude 1:4, Exodus 16:28; 5:7 → 2 Kings 21:9, 2 Chronicles 33:9; 5:8 → Matthew 22:7, Leviticus 26:17; 5:9 → Matthew 24:21, Lamentations 4:6; 5:10 → Luke 21:24, Leviticus 26:29; 5:11 → Romans 11:12, Numbers 14:28; 5:12 → Leviticus 26:33, Deuteronomy 28:65. Concordances: 5:1 → barber, knife, weigh; 5:2 → knife, siege, scatter; 5:3 → skirts, bind, few; 5:4 → burn, midst, cast; 5:5 → countries, round, nations; 5:6 → refused, changed, countries; 5:7 → multiplied, walked, judgments; 5:8 → execute, judgments, sight; 5:9 → whereunto, abominations, done; 5:10 → winds, execute, scatter; 5:11 → detestable, diminish, pity; 5:12 → winds, scatter, pestilence."
    ],
    [
      "Ezekiel", 5, "5:13–17",
      "Jerusalem will become a reproach and warning among surrounding nations through famine, beasts, pestilence and sword.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem's destruction shocked surrounding peoples and became a biblical example of covenant judgment. Cross-references: 5:13 → Deuteronomy 28:63, Isaiah 1:21; 5:14 → Leviticus 26:31, Deuteronomy 28:37; 5:15 → 1 Corinthians 10:11, Leviticus 26:32; 5:16 → Leviticus 26:26, Deuteronomy 32:23; 5:17 → Matthew 24:35, Exodus 23:29. Concordances: 5:13 → zeal, accomplished, comforted; 5:14 → waste, reproach, moreover; 5:15 → taunt, rebukes, furious; 5:16 → arrows, staff, famine; 5:17 → bereave, pestilence, famine."
    ],
    [
      "Ezekiel", 6, "6:1–7",
      "Israel's high places, altars and idols will be destroyed, and idolaters will fall before them.",
      "Fulfilled",
      "Fulfilled through Assyrian and Babylonian conquest",
      "The invading empires devastated Israel's cities and cultic sites. Cross-references: 6:1 → Jeremiah 29:16, Ezekiel 6:2; 6:2 → Joshua 11:21, Micah 6:1; 6:3 → Leviticus 26:25, Isaiah 27:9; 6:4 → Leviticus 26:30, 1 Kings 13:2; 6:5 → 2 Kings 23:16, Jeremiah 7:32; 6:6 → Leviticus 26:30–31, Isaiah 1:31; 6:7 → Exodus 7:5, Jeremiah 25:33. Concordances: 6:1 → word, saying, came; 6:2 → prophesy, mountains, toward; 6:3 → valleys, hills, rivers; 6:4 → altars, images, idols; 6:5 → carcases, scatter, altars; 6:6 → dwellingplaces, abolished, altars; 6:7 → slain, fall, midst."
    ],
    [
      "Ezekiel", 6, "6:8–14",
      "A remnant will survive among the nations, remember God and recognize the justice of his judgment.",
      "Fulfilled",
      "Fulfilled among the exiles",
      "A surviving community remained in Babylon and later participated in restoration. Cross-references: 6:8 → Romans 9:27, Nehemiah 1:8; 6:9 → 2 Peter 2:14, Leviticus 26:39; 6:10 → Jeremiah 5:12, Zechariah 1:6; 6:11 → Revelation 18:10, Jeremiah 9:10; 6:12 → Isaiah 40:2, Jeremiah 24:10; 6:13 → Isaiah 1:29, Jeremiah 13:27; 6:14 → Isaiah 5:25, Jeremiah 25:11. Concordances: 6:8 → countries, escape, scattered; 6:9 → whorish, lothe, evils; 6:10 → vain, would, evil; 6:11 → stamp, alas, pestilence; 6:12 → accomplish, besieged, remaineth; 6:13 → tops, oak, thick; 6:14 → diblath, habitations, stretch."
    ],
    [
      "Ezekiel", 7, "7:1–13",
      "The end has come upon Israel's land; possessions, commerce and ordinary social structures will fail under judgment.",
      "Fulfilled",
      "Fulfilled in Jerusalem's fall",
      "Babylonian siege and conquest destroyed Judah's economy, property system and government. Cross-references: 7:1 → Revelation 11:6, Jeremiah 2:1; 7:2 → Matthew 24:6, Genesis 6:13; 7:3 → Revelation 20:12, Jeremiah 13:14; 7:4 → Hebrews 10:30, Jeremiah 13:14; 7:5 → Matthew 24:21, 2 Kings 21:12; 7:6 → 2 Peter 2:5, Jeremiah 44:27; 7:7 → 1 Peter 4:17, Genesis 19:24; 7:8 → Revelation 14:10, Isaiah 42:25; 7:9 → Galatians 6:7, Isaiah 9:13; 7:10 → 1 Thessalonians 5:3, Numbers 17:8; 7:11 → James 2:13, Isaiah 5:7; 7:12 → 1 Corinthians 7:29, Isaiah 5:13; 7:13 → Leviticus 25:13, Job 15:25. Concordances: 7:1 → moreover, word, saying; 7:2 → corners, four, end; 7:3 → recompense, abominations, judge; 7:4 → recompense, pity, spare; 7:5 → only, evil, thus; 7:6 → watcheth, end, behold; 7:7 → sounding, dwellest, trouble; 7:8 → accomplish, shortly, recompense; 7:9 → smiteth, recompense, pity; 7:10 → blossomed, budded, pride; 7:11 → wailing, theirs, risen; 7:12 → buyer, seller, draweth; 7:13 → seller, although, touching."
    ],
    [
      "Ezekiel", 7, "7:14–27",
      "Sword, famine, pestilence and captivity will overwhelm the people, and rulers, priests and prophets will be unable to save them.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem's political and religious establishment collapsed before Babylon. Cross-references: 7:14 → Isaiah 24:1, Jeremiah 4:5; 7:15 → Deuteronomy 32:23, Jeremiah 15:2; 7:16 → Isaiah 1:9, Jeremiah 31:9; 7:17 → Hebrews 12:12, Isaiah 13:7; 7:18 → Revelation 6:15, Isaiah 3:24; 7:19 → Romans 11:9, Isaiah 2:20; 7:20 → Isaiah 30:22, Jeremiah 7:14; 7:21 → 2 Kings 24:13, 2 Chronicles 36:18; 7:22 → Jeremiah 18:17, Psalms 10:11; 7:23 → Jeremiah 22:17, Micah 2:2; 7:24 → 2 Chronicles 7:19, Isaiah 5:14; 7:25 → Isaiah 57:21, Jeremiah 8:15; 7:26 → Leviticus 26:18, Deuteronomy 32:23; 7:27 → Romans 2:5, 1 Kings 20:28. Concordances: 7:14 → blown, trumpet, ready; 7:15 → pestilence, devour, famine; 7:16 → doves, valleys, mourning; 7:17 → feeble, knees, weak; 7:18 → horror, baldness, gird; 7:19 → satisfy, stumblingblock, bowels; 7:20 → detestable, ornament, majesty; 7:21 → pollute, prey, strangers; 7:22 → pollute, robbers, defile; 7:23 → crimes, chain, bloody; 7:24 → worst, pomp, defiled; 7:25 → destruction, seek, cometh; 7:26 → rumour, ancients, mischief; 7:27 → deserts, mourn, desolation."
    ],
    [
      "Ezekiel", 9, "9:1–7",
      "Jerusalem's idolaters will be slain, while those marked for grieving over its abominations will be spared.",
      "Fulfilled",
      "Fulfilled symbolically through judgment and remnant preservation",
      "Babylonian destruction killed many, while God preserved a remnant. The visionary mark signifies divine recognition rather than a narrated physical marking. Cross-references: 9:1 → Revelation 14:7, Exodus 12:23; 9:2 → Revelation 15:6, Jeremiah 1:15; 9:3 → Ezekiel 3:23, Ezekiel 11:22; 9:4 → 2 Corinthians 1:22, Exodus 12:13; 9:5 → Deuteronomy 32:39, 1 Samuel 9:15; 9:6 → Luke 12:47, Exodus 12:23; 9:7 → Luke 13:1, Lamentations 2:20. Concordances: 9:1 → weapon, destroying, loud; 9:2 → inkhorn, writer, weapon; 9:3 → inkhorn, writer, threshold; 9:4 → sigh, foreheads, mark; 9:5 → pity, hearing, spare; 9:6 → maids, begin, ancient; 9:7 → courts, defile, fill."
    ],
    [
      "Ezekiel", 9, "9:8–11",
      "God will not spare the persistently violent and idolatrous city merely because the people assume he has abandoned the land.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem was destroyed despite confidence in the temple and city. Cross-references: 9:8 → Genesis 18:23, Jeremiah 4:10; 9:9 → Matthew 23:35, Deuteronomy 31:29; 9:10 → Hebrews 10:30, Deuteronomy 32:41; 9:11 → Revelation 16:2, Isaiah 46:10. Concordances: 9:8 → pouring, slaying, ah; 9:9 → perverseness, seeth, exceeding; 9:10 → recompense, pity, spare; 9:11 → inkhorn, reported, clothed."
    ],
    [
      "Ezekiel", 11, "11:1–13",
      "Jerusalem's corrupt leaders will fall by the sword and be judged at Israel's border.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "The city's leaders were killed or captured when Jerusalem fell. Pelatiah's death in the vision served as an immediate sign. Cross-references: 11:1 → Acts 8:39, Isaiah 1:23; 11:2 → Psalms 2:1, Isaiah 30:1; 11:3 → 2 Peter 3:4, Isaiah 5:19; 11:4 → Hosea 6:5, Isaiah 58:1; 11:5 → Mark 3:22, 1 Samuel 10:6; 11:6 → Matthew 23:35, Micah 3:2; 11:7 → Jeremiah 1:13, Micah 3:2; 11:8 → 1 Thessalonians 2:15, Isaiah 24:17; 11:9 → John 5:27, Deuteronomy 28:36; 11:10 → Numbers 34:8, Joshua 13:5; 11:11 → Ezekiel 11:3, Ezekiel 11:7; 11:12 → Leviticus 18:24, 1 Kings 11:33; 11:13 → Acts 5:10, Numbers 14:35. Concordances: 11:1 → azur, jaazaniah, pelatiah; 11:2 → devise, mischief, counsel; 11:3 → caldron, houses, build; 11:4 → prophesy, therefore, against; 11:5 → mind, fell, spirit; 11:6 → multiplied, streets, filled; 11:7 → caldron, slain, laid; 11:8 → feared, sword, bring; 11:9 → execute, strangers, judgments; 11:10 → border, judge, fall; 11:11 → caldron, border, judge; 11:12 → manners, executed, walked; 11:13 → pelatiah, ah, benaiah."
    ],
    [
      "Ezekiel", 11, "11:14–21",
      "God will be a sanctuary to the exiles, gather them, remove idolatry and give them one heart and a new spirit.",
      "Partial / ongoing",
      "Return fulfilled; inner renewal inaugurated",
      "The exiles returned under Persia. The new-heart promise is associated with spiritual renewal and the new covenant. Cross-references: 11:14 → Ezekiel 11:15–17, Ezekiel 36:24; 11:15 → John 16:2, Isaiah 65:5; 11:16 → Leviticus 26:44, Deuteronomy 4:27; 11:17 → Deuteronomy 30:3, Isaiah 11:11; 11:18 → Colossians 3:5, Isaiah 1:25; 11:19 → John 14:26, Deuteronomy 30:6; 11:20 → Luke 1:74, Genesis 17:8; 11:21 → Hebrews 3:12, Ecclesiastes 11:9. Concordances: 11:14 → again, word, saying; 11:15 → kindred, wholly, possession; 11:16 → although, countries, scattered; 11:17 → assemble, countries, scattered; 11:18 → detestable, abominations, thither; 11:19 → stony, new, within; 11:20 → ordinances, statutes, walk; 11:21 → detestable, recompense, walketh."
    ],
    [
      "Ezekiel", 11, "11:22–25",
      "God's glory departs from Jerusalem before the city's destruction.",
      "Fulfilled",
      "Fulfilled in the prophetic vision and subsequent judgment",
      "The departure signifies withdrawal of temple protection; Babylon later destroyed the city and sanctuary. Cross-references: 11:22 → Ezekiel 9:3, Ezekiel 1:19; 11:23 → Matthew 23:37, Zechariah 14:4; 11:24 → Acts 10:16, Genesis 17:22; 11:25 → Ezekiel 2:7, Ezekiel 3:17. Concordances: 11:22 → wheels, cherubims, wings; 11:23 → mountain, east, stood; 11:24 → chaldea, afterwards, vision; 11:25 → captivity, shewed, spake."
    ],
    [
      "Ezekiel", 12, "12:1–16",
      "Ezekiel's exile sign foretells that Jerusalem's ruler will flee, be captured and taken to Babylon, yet will not see it.",
      "Fulfilled",
      "Fulfilled in Zedekiah",
      "Zedekiah fled Jerusalem, was captured, blinded and then taken to Babylon; see 2 Kings 25:4–7. Cross-references: 12:1 → 2 Kings 13:18, Jeremiah 27:2; 12:2 → Matthew 13:13, Deuteronomy 31:27; 12:3 → Luke 13:8, Deuteronomy 32:29; 12:4 → 2 Kings 25:4, Jeremiah 39:4; 12:5 → 2 Kings 25:4, Job 24:16; 12:6 → Isaiah 8:18, Zechariah 3:8; 12:7 → Matthew 21:6, Jeremiah 32:8; 12:8 → Ezekiel 12:1, Ezekiel 12:9–10; 12:9 → Ezekiel 2:5, Ezekiel 12:1; 12:10 → 2 Kings 9:25, Isaiah 13:1; 12:11 → 2 Kings 25:7, Jeremiah 10:17; 12:12 → 2 Kings 25:4, Jeremiah 42:7; 12:13 → Luke 21:35, 2 Kings 25:5; 12:14 → Leviticus 26:33, 2 Kings 25:4; 12:15 → Psalms 9:16, Ezekiel 5:10; 12:16 → Matthew 7:14, Genesis 13:16. Concordances: 12:1 → word, saying, also; 12:2 → dwellest, rebellious, ears; 12:3 → removing, stuff, rebellious; 12:4 → removing, stuff, captivity; 12:5 → dig, thereby, carry; 12:6 → twilight, shoulders, sign; 12:7 → twilight, stuff, digged; 12:8 → morning, word, saying; 12:9 → rebellious, doest, what; 12:10 → concerneth, burden, prince; 12:11 → remove, sign, captivity; 12:12 → twilight, dig, thereby; 12:13 → net, snare, chaldeans; 12:14 → scatter, bands, draw; 12:15 → disperse, scatter, countries; 12:16 → pestilence, few, abominations."
    ],
    [
      "Ezekiel", 12, "12:17–20",
      "Jerusalem's inhabitants will eat and drink with fear as the land and cities become desolate.",
      "Fulfilled",
      "Fulfilled",
      "Siege, famine and conquest devastated Jerusalem and Judah. Cross-references: 12:17 → Ezekiel 4:16, Ezekiel 12:18–20; 12:18 → Leviticus 26:26, Deuteronomy 28:48; 12:19 → 1 Corinthians 10:26, Isaiah 6:11; 12:20 → Leviticus 26:31, Isaiah 3:26. Concordances: 12:17 → moreover, word, saying; 12:18 → quaking, carefulness, trembling; 12:19 → carefulness, astonishment, violence; 12:20 → inhabited, waste, desolate."
    ],
    [
      "Ezekiel", 12, "12:21–25",
      "The proverb claiming that prophecy is indefinitely delayed will cease because God's words will be fulfilled without further postponement.",
      "Fulfilled",
      "Fulfilled in Jerusalem's near destruction",
      "Jerusalem fell within a few years of Ezekiel's warning. Cross-references: 12:21 → Matthew 23:36, Jeremiah 23:33; 12:22 → 2 Peter 3:3, Isaiah 5:19; 12:23 → Matthew 24:34, Isaiah 28:22; 12:24 → 2 Peter 2:2, 1 Kings 22:17; 12:25 → Matthew 24:35, Numbers 14:28. Concordances: 12:21 → word, saying, came; 12:22 → prolonged, proverb, faileth; 12:23 → effect, proverb, use; 12:24 → flattering, divination, vision; 12:25 → prolonged, rebellious, perform."
    ],
    [
      "Ezekiel", 12, "12:26–28",
      "The people will no longer dismiss Ezekiel's vision as belonging only to a distant future.",
      "Fulfilled",
      "Fulfilled",
      "The Babylonian conquest demonstrated that Ezekiel's warning concerned his own generation. Cross-references: 12:26 → Jeremiah 15:6, Ezekiel 12:25; 12:27 → 2 Peter 3:4, Isaiah 28:14; 12:28 → Matthew 24:48, Jeremiah 1:11–13. Concordances: 12:26 → again, word, saying; 12:27 → prophesieth, seeth, vision; 12:28 → prolonged, spoken, none."
    ],
    [
      "Ezekiel", 13, "13:1–16",
      "False prophets promising peace are compared to builders of a weak wall that will collapse under storm and hail.",
      "Fulfilled",
      "Fulfilled in Jerusalem's fall",
      "The false assurances failed when Babylon destroyed the city. Cross-references: 13:1 → Isaiah 9:15, 1 Kings 22:10; 13:2 → 2 Peter 2:1, 1 Kings 22:19; 13:3 → Matthew 23:13, Jeremiah 23:1; 13:4 → Matthew 7:15, Micah 2:11; 13:5 → 1 Thessalonians 5:2, Isaiah 2:12; 13:6 → Mark 13:6, 1 Kings 22:37; 13:7 → Matthew 24:23, Zechariah 10:2; 13:8 → 1 Timothy 4:1, Jeremiah 50:31; 13:9 → Luke 10:20, 1 Kings 22:24; 13:10 → 1 Timothy 4:1, Isaiah 30:10; 13:11 → Matthew 7:25, Isaiah 25:4; 13:12 → Deuteronomy 32:37, Jeremiah 29:31; 13:13 → Revelation 8:7, Exodus 9:18; 13:14 → Matthew 7:26, Isaiah 28:17; 13:15 → Isaiah 30:13, Jeremiah 14:15; 13:16 → Isaiah 48:22, Jeremiah 6:14. Concordances: 13:1 → word, saying, came; 13:2 → prophesy, hearts, prophets; 13:3 → foolish, follow, woe; 13:4 → deserts, foxes, prophets; 13:5 → gaps, hedge, battle; 13:6 → divination, confirm, lying; 13:7 → albeit, divination, whereas; 13:8 → lies, vanity, seen; 13:9 → divine, writing, assembly; 13:10 → seduced, untempered, daubed; 13:11 → daub, shower, stormy; 13:12 → daubing, daubed, fallen; 13:13 → stormy, shower, hailstones; 13:14 → untempered, daubed, morter; 13:15 → untempered, daubed, morter; 13:16 → wit, visions, prophesy."
    ],
    [
      "Ezekiel", 13, "13:17–23",
      "Women practicing deceptive divination will lose their influence, and those they ensnared will be delivered.",
      "Fulfilled",
      "Fulfilled through the collapse of Jerusalem's false religious system",
      "Babylonian conquest exposed the inability of diviners to protect the people. Cross-references: 13:17 → 2 Peter 2:1, Isaiah 3:16; 13:18 → 2 Timothy 4:3, Jeremiah 4:10; 13:19 → 1 Peter 5:2, Isaiah 5:20; 13:20 → 2 Timothy 3:8, Ezekiel 13:8; 13:21 → Psalms 91:3, Ezekiel 6:7; 13:22 → 2 Peter 2:18, Jeremiah 4:10; 13:23 → Matthew 24:24, Deuteronomy 18:20. Concordances: 13:17 → prophesy, likewise, daughters; 13:18 → sew, armholes, kerchiefs; 13:19 → handfuls, pollute, barley; 13:20 → pillows, hunt, tear; 13:21 → hunted, kerchiefs, tear; 13:22 → promising, sad, strengthened; 13:23 → divinations, divine, vanity."
    ],
    [
      "Ezekiel", 14, "14:6–11",
      "Persistent idolaters and deceptive prophets will be cut off, while repentance remains the way of restoration.",
      "Conditional",
      "Judgment historically fulfilled",
      "Jerusalem's idolatrous society was overthrown, while a faithful remnant survived. Cross-references: 14:6 → Matthew 3:8, Nehemiah 1:8; 14:7 → Jude 1:19, Jeremiah 37:9; 14:8 → Romans 11:22, Leviticus 26:17; 14:9 → 2 Thessalonians 2:9, 2 Samuel 12:11; 14:10 → Revelation 19:19, Jeremiah 6:14; 14:11 → Hebrews 8:10, Genesis 17:7. Concordances: 14:6 → repent, faces, abominations; 14:7 → separateth, stumblingblock, sojourneth; 14:8 → proverb, sign, cut; 14:9 → deceived, stretch, prophet; 14:10 → punishment, seeketh, bear; 14:11 → astray, polluted, transgressions."
    ],
    [
      "Ezekiel", 14, "14:12–23",
      "Even the presence of Noah, Daniel and Job could save only themselves when sword, famine, beasts and pestilence come upon Jerusalem.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem experienced the announced judgments, though surviving children demonstrated reasons for God's action. Cross-references: 14:12 → Jeremiah 24:10, Jeremiah 29:17; 14:13 → Genesis 6:7, Leviticus 26:26; 14:14 → 2 Peter 2:9, Job 42:8; 14:15 → Leviticus 26:22, 1 Kings 20:36; 14:16 → Matthew 18:19, Genesis 18:23; 14:17 → Leviticus 26:25, Jeremiah 25:9; 14:18 → Jeremiah 27:18, Ezekiel 12:15; 14:19 → Matthew 24:7, Deuteronomy 28:21; 14:20 → Acts 10:35, Isaiah 3:10; 14:21 → Revelation 6:4, Isaiah 51:19; 14:22 → Mark 13:20, Deuteronomy 4:31; 14:23 → Romans 2:5, Leviticus 26:40–41. Concordances: 14:12 → again, word, saying; 14:13 → trespassing, grievously, sinneth; 14:14 → noah, job, souls; 14:15 → noisome, spoil, desolate; 14:16 → desolate, though, daughters; 14:17 → beast, cut, sword; 14:18 → though, daughters, live; 14:19 → pestilence, pour, fury; 14:20 → noah, job, souls; 14:21 → noisome, pestilence, famine; 14:22 → comforted, doings, remnant; 14:23 → doings, comfort, ways."
    ],
    [
      "Ezekiel", 15, "15:1–8",
      "Jerusalem, like useless vine wood, will be given to fire and made desolate.",
      "Fulfilled",
      "Fulfilled",
      "Babylon burned Jerusalem and its temple. Cross-references: 15:1 → Hosea 10:1, Ezekiel 21:1; 15:2 → Matthew 21:33, Deuteronomy 32:32; 15:3 → Matthew 5:13, Jeremiah 24:8; 15:4 → Matthew 3:12, Isaiah 1:31; 15:5 → Jeremiah 3:16, Job 34:19; 15:6 → Isaiah 5:1, Jeremiah 4:7; 15:7 → Leviticus 26:17, 1 Kings 19:17; 15:8 → Isaiah 6:11, Jeremiah 25:10. Concordances: 15:1 → word, saying, came; 15:2 → branch, forest, vine; 15:3 → pin, hang, vessel; 15:4 → fuel, devoureth, ends; 15:5 → less, devoured, burned; 15:6 → fuel, forest, vine; 15:7 → devour, face, another; 15:8 → trespass, committed, desolate."
    ],
    [
      "Ezekiel", 16, "16:35–43",
      "Jerusalem's foreign lovers will turn against it, expose it and destroy its idolatrous places.",
      "Fulfilled",
      "Fulfilled through Babylon and former allies",
      "Judah's foreign alliances failed, and Babylon publicly humiliated and destroyed Jerusalem. Cross-references: 16:35 → Revelation 17:5, 1 Kings 22:19; 16:36 → Revelation 3:18, Jeremiah 13:22; 16:37 → Revelation 17:16, Jeremiah 13:22; 16:38 → Revelation 16:6, Nahum 1:2; 16:39 → Leviticus 26:30, Isaiah 3:16; 16:40 → John 8:5, Jeremiah 25:9; 16:41 → 1 Timothy 5:20, Isaiah 1:25; 16:42 → Isaiah 1:24, Zechariah 6:8; 16:43 → Romans 2:8, Deuteronomy 32:21. Concordances: 16:35 → harlot, wherefore, hear; 16:36 → filthiness, discovered, lovers; 16:37 → discover, lovers, nakedness; 16:38 → wedlock, jealousy, shed; 16:39 → eminent, strip, throw; 16:40 → swords, thrust, company; 16:41 → playing, hire, execute; 16:42 → jealousy, quiet, angry; 16:43 → fretted, lewdness, recompense."
    ],
    [
      "Ezekiel", 16, "16:44–59",
      "Jerusalem will bear shame alongside Samaria and Sodom because its sins surpassed theirs.",
      "Fulfilled",
      "Fulfilled through conquest and humiliation",
      "Jerusalem experienced destruction comparable to the judgments it regarded as belonging to more wicked societies. Cross-references: 16:44 → 1 Samuel 24:13, 1 Kings 21:16; 16:45 → Romans 1:30, Isaiah 1:4; 16:46 → Luke 17:28, Genesis 19:24; 16:47 → John 15:21, 1 Kings 16:31; 16:48 → Matthew 11:23, Mark 6:11; 16:49 → Luke 17:28, Deuteronomy 32:15; 16:50 → 2 Peter 2:6, Genesis 19:24; 16:51 → Matthew 12:41, Jeremiah 3:8; 16:52 → Luke 6:37, Jeremiah 23:40; 16:53 → Romans 11:23, Isaiah 1:9; 16:54 → Jeremiah 2:26, Ezekiel 5:7; 16:55 → Malachi 3:4, Ezekiel 16:53; 16:56 → Luke 15:28, Isaiah 65:5; 16:57 → 1 Corinthians 4:5, Isaiah 14:28; 16:58 → Genesis 4:13, Lamentations 5:7; 16:59 → Romans 2:8, Deuteronomy 29:24–25. Concordances: 16:44 → useth, proverbs, proverb; 16:45 → lotheth, lothed, amorite; 16:46 → elder, younger, sodom; 16:47 → corrupted, abominations, walked; 16:48 → sodom, sister, daughters; 16:49 → idleness, fulness, strengthen; 16:50 → haughty, abomination, committed; 16:51 → sisters, justified, multiplied; 16:52 → sisters, abominable, justified; 16:53 → captives, sodom, samaria; 16:54 → confounded, comfort, shame; 16:55 → estate, sisters, sodom; 16:56 → mentioned, pride, sodom; 16:57 → discovered, despise, syria; 16:58 → lewdness, borne, abominations; 16:59 → breaking, oath, deal."
    ],
    [
      "Ezekiel", 16, "16:60–63",
      "God will remember his covenant, establish an everlasting covenant and forgive Jerusalem, producing humility.",
      "Partial / ongoing",
      "Restoration and new-covenant fulfillment inaugurated",
      "The exiles returned, and Christian interpretation associates the everlasting covenant and atonement with Christ. Cross-references: 16:60 → Luke 1:72, Leviticus 26:42; 16:61 → Romans 11:11, Isaiah 2:2; 16:62 → Jeremiah 24:7, Daniel 9:27; 16:63 → Romans 2:1, Deuteronomy 32:43. Concordances: 16:60 → establish, youth, everlasting; 16:61 → sisters, elder, younger; 16:62 → establish, covenant, know; 16:63 → pacified, confounded, never."
    ],
    [
      "Ezekiel", 17, "17:1–21",
      "Zedekiah's rebellion against Babylon and reliance upon Egypt will fail; he will be captured and die in Babylon.",
      "Fulfilled",
      "Fulfilled",
      "Zedekiah's Egyptian alliance failed. He was captured, blinded and taken to Babylon. Cross-references: 17:1 → Ezekiel 17:2, Ezekiel 17:12; 17:2 → Matthew 13:13, Judges 9:8; 17:3 → Matthew 24:28, Deuteronomy 28:49; 17:4 → Revelation 18:3, 2 Kings 24:12; 17:5 → Deuteronomy 8:7, Isaiah 15:7; 17:6 → 2 Chronicles 36:10, Proverbs 16:18; 17:7 → 2 Kings 24:20, 2 Chronicles 26:13; 17:8 → Ezekiel 17:5, Ezekiel 31:4; 17:9 → Numbers 14:41, 2 Kings 25:4; 17:10 → Matthew 21:19, Hosea 13:15; 17:11 → Jeremiah 24:8, 2 Chronicles 36:13; 17:12 → Luke 9:45, Exodus 12:26; 17:13 → 2 Kings 24:15, 2 Chronicles 36:13; 17:14 → Matthew 22:17, Deuteronomy 28:43; 17:15 → Matthew 23:33, Isaiah 30:1; 17:16 → 2 Timothy 3:3, Exodus 8:2; 17:17 → Jeremiah 33:5, Deuteronomy 20:20; 17:18 → 2 Kings 10:15, 1 Chronicles 29:24; 17:19 → Deuteronomy 5:11, 1 Kings 2:32–33; 17:20 → Luke 21:35, Joshua 10:16; 17:21 → 2 Kings 25:5, Jeremiah 48:44. Concordances: 17:1 → word, saying, came; 17:2 → riddle, parable, speak; 17:3 → longwinged, feathers, colours; 17:4 → cropped, twigs, traffick; 17:5 → willow, placed, fruitful; 17:6 → sprigs, spreading, stature; 17:7 → plantation, feathers, bend; 17:8 → soil, goodly, planted; 17:9 → wither, pull, leaves; 17:10 → furrows, wither, grew; 17:11 → moreover, word, saying; 17:12 → mean, rebellious, led; 17:13 → oath, seed, covenant; 17:14 → keeping, base, itself; 17:15 → ambassadors, sending, rebelled; 17:16 → oath, dwelleth, despised; 17:17 → mounts, forts, casting; 17:18 → breaking, escape, oath; 17:19 → recompense, oath, despised; 17:20 → trespassed, plead, net; 17:21 → fugitives, winds, bands."
    ],
    [
      "Ezekiel", 17, "17:22–24",
      "God will plant a tender cedar shoot on Israel's mountain, and it will become a great tree sheltering many.",
      "Partial / ongoing",
      "Traditionally Messianic",
      "The restored Davidic hope and kingdom of Christ are commonly seen in the cedar shoot. The worldwide sheltering imagery continues to be fulfilled through Christ's kingdom. Cross-references: 17:22 → Psalms 2:6, Isaiah 2:2; 17:23 → Matthew 13:32, Genesis 49:10; 17:24 → Matthew 24:35, Psalms 75:6. Concordances: 17:22 → crop, twigs, eminent; 17:23 → wing, boughs, fowl; 17:24 → flourish, dried, green."
    ],
    [
      "Ezekiel", 18, "18:20–24",
      "Each person will answer for personal sin; repentance brings life, while turning from righteousness to wickedness brings death.",
      "Conditional",
      "Ongoing moral and covenant principle",
      "The passage corrects the claim that children were punished without regard to their own conduct and calls each generation to repentance. Cross-references: 18:20 → Matthew 16:27, 1 Kings 14:13; 18:21 → Luke 24:47, Genesis 26:5; 18:22 → Romans 2:6, Isaiah 43:25; 18:23 → Luke 15:10, Jeremiah 31:20; 18:24 → Matthew 7:22, Zephaniah 1:6. Concordances: 18:20 → sinneth, wickedness, bear; 18:21 → lawful, committed, statutes; 18:22 → mentioned, transgressions, committed; 18:23 → pleasure, ways, live; 18:24 → mentioned, trespassed, committeth."
    ],
    [
      "Ezekiel", 18, "18:30–32",
      "Israel can avoid death by repentance and receiving a new heart and spirit.",
      "Conditional",
      "Ongoing call to repentance",
      "A repentant remnant survived spiritually and participated in restoration. Cross-references: 18:30 → Matthew 3:2, Ecclesiastes 3:17; 18:31 → Acts 3:19, Deuteronomy 30:15; 18:32 → 2 Peter 3:9, Isaiah 55:7. Concordances: 18:30 → ruin, repent, transgressions; 18:31 → transgressed, whereby, transgressions; 18:32 → dieth, pleasure, yourselves."
    ],
    [
      "Ezekiel", 20, "20:32–38",
      "God will gather Israel from the nations, bring the people under covenant discipline and purge rebels.",
      "Partial / ongoing",
      "Post-exilic fulfillment inaugurated; complete scope disputed",
      "Exiles returned, but the comprehensive gathering and purging of all Israel remain future in many interpretations. Cross-references: 20:32 → Revelation 9:20, Deuteronomy 4:28; 20:33 → Exodus 6:6, Jeremiah 21:5; 20:34 → Isaiah 27:9, Jeremiah 31:8; 20:35 → Revelation 12:14, Jeremiah 2:35; 20:36 → 1 Corinthians 10:5, Numbers 14:21; 20:37 → Matthew 25:32, Leviticus 26:25; 20:38 → Matthew 3:9, Numbers 14:28. Concordances: 20:32 → countries, mind, wood; 20:33 → arm, rule, fury; 20:34 → countries, arm, fury; 20:35 → plead, wilderness, face; 20:36 → pleaded, plead, wilderness; 20:37 → bond, rod, covenant; 20:38 → rebels, transgress, purge."
    ],
    [
      "Ezekiel", 20, "20:39–44",
      "A purified Israel will worship God on his holy mountain and remember its former sins with shame.",
      "Partial / ongoing",
      "Post-exilic worship restored; complete purification future",
      "Temple worship resumed after the exile, though permanent national holiness was not achieved. Cross-references: 20:39 → 2 Thessalonians 2:11, Isaiah 66:3; 20:40 → Hebrews 12:20, Psalms 2:6; 20:41 → Luke 2:14, Genesis 8:21; 20:42 → 1 John 5:20, Jeremiah 24:7; 20:43 → Luke 18:13, Leviticus 26:39; 20:44 → Ephesians 1:6, Psalms 79:9. Concordances: 20:39 → pollute, hereafter, gifts; 20:40 → oblations, accept, require; 20:41 → accept, savour, countries; 20:42 → lifted, country, fathers; 20:43 → lothe, evils, doings; 20:44 → corrupt, doings, wrought."
    ],
    [
      "Ezekiel", 20, "20:45–49",
      "An unquenchable fire will consume the southern forest, symbolizing judgment upon Judah.",
      "Fulfilled",
      "Fulfilled through Babylonian conquest",
      "Babylon devastated Judah and burned Jerusalem. Cross-references: 20:45 → Ezekiel 20:46–47, Ezekiel 21:2; 20:46 → Isaiah 30:6, Jeremiah 13:19; 20:47 → Mark 9:43, Deuteronomy 32:22; 20:48 → Deuteronomy 29:24, 2 Chronicles 7:20; 20:49 → Matthew 13:13, John 16:25. Concordances: 20:45 → moreover, word, saying; 20:46 → drop, forest, prophesy; 20:47 → flaming, quenched, kindle; 20:48 → quenched, kindled, flesh; 20:49 → ah, parables, doth."
    ],
    [
      "Ezekiel", 21, "21:1–17",
      "God's sharpened sword will strike Jerusalem, its sanctuary, rulers and people.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Nebuchadnezzar's army captured the city and destroyed the temple. Cross-references: 21:1 → Deuteronomy 4:14, Ezekiel 15:1; 21:2 → Acts 6:13, Isaiah 37:24; 21:3 → Leviticus 26:25, Deuteronomy 32:41; 21:4 → Ezekiel 6:11, Ezekiel 7:2; 21:5 → Numbers 14:21, Deuteronomy 29:24; 21:6 → John 11:33, Isaiah 16:11; 21:7 → Luke 21:26, Exodus 15:15; 21:8 → Jeremiah 12:12, Ezekiel 14:17; 21:9 → Deuteronomy 32:41, Isaiah 27:1; 21:10 → Luke 21:34, 2 Samuel 7:14; 21:11 → Isaiah 22:4, Jeremiah 25:9; 21:12 → Isaiah 13:7, Jeremiah 25:34; 21:13 → 2 Corinthians 8:2, Job 9:23; 21:14 → Leviticus 26:21, 1 Kings 20:30; 21:15 → Psalms 22:14, Jeremiah 17:27; 21:16 → Genesis 13:9, Ezekiel 14:17; 21:17 → Deuteronomy 28:63, Isaiah 1:24. Concordances: 21:1 → word, saying, came; 21:2 → drop, prophesy, places; 21:3 → sheath, draw, righteous; 21:4 → sheath, seeing, north; 21:5 → sheath, drawn, return; 21:6 → sigh, breaking, bitterness; 21:7 → sighest, melt, feeble; 21:8 → again, word, saying; 21:9 → sharpened, furbished, prophesy; 21:10 → glitter, contemneth, sharpened; 21:11 → handled, furbished, sharpened; 21:12 → terrors, thigh, howl; 21:13 → contemn, trial, rod; 21:14 → doubled, privy, entereth; 21:15 → ruins, point, wrapped; 21:16 → whithersoever, either, right; 21:17 → fury, smite, rest."
    ],
    [
      "Ezekiel", 21, "21:18–24",
      "The king of Babylon will choose the road to Jerusalem rather than Rabbah and establish a siege.",
      "Fulfilled",
      "Fulfilled",
      "Nebuchadnezzar besieged and captured Jerusalem. Cross-references: 21:18 → Ezekiel 21:19–21, Jeremiah 21:4; 21:19 → Jeremiah 1:10, Ezekiel 4:1; 21:20 → Deuteronomy 3:11, Isaiah 22:10; 21:21 → Acts 16:16, Numbers 23:23; 21:22 → Joshua 6:20, Jeremiah 33:4; 21:23 → Revelation 16:19, Isaiah 28:14; 21:24 → Isaiah 3:9, Jeremiah 6:15. Concordances: 21:18 → again, word, saying; 21:19 → twain, appoint, choose; 21:20 → rabbath, defenced, ammonites; 21:21 → parting, divination, consulted; 21:22 → battering, fort, divination; 21:23 → oaths, divination, sworn; 21:24 → discovered, transgressions, doings."
    ],
    [
      "Ezekiel", 21, "21:25–27",
      "Judah's wicked prince will lose crown and throne until the one comes whose right it is.",
      "Partial / ongoing",
      "Zedekiah's removal fulfilled; ultimate ruler traditionally Messianic",
      "Zedekiah lost the throne. Christian interpreters commonly connect the rightful future ruler with Christ. Cross-references: 21:25 → Jeremiah 24:8, Amos 1:14; 21:26 → Luke 1:52, 2 Kings 25:6; 21:27 → Matthew 28:18, Genesis 49:10. Concordances: 21:25 → profane, prince, iniquity; 21:26 → diadem, abase, exalt; 21:27 → overturn, whose, right."
    ],
    [
      "Ezekiel", 21, "21:28–32",
      "Ammon will also fall by the sword and lose its national remembrance.",
      "Fulfilled",
      "Fulfilled historically",
      "Babylon subdued Ammon, which eventually ceased to exist as an independent nation. Cross-references: 21:28 → Jeremiah 12:12, Hosea 9:9; 21:29 → Isaiah 44:25, Jeremiah 6:7; 21:30 → Genesis 15:14, Jeremiah 47:6; 21:31 → Isaiah 14:4, Jeremiah 4:7; 21:32 → Matthew 3:10, Genesis 49:10. Concordances: 21:28 → furbished, glittering, ammonites; 21:29 → whiles, divine, necks; 21:30 → nativity, sheath, created; 21:31 → skilful, brutish, blow; 21:32 → fuel, remembered, spoken."
    ],
    [
      "Ezekiel", 22, "22:17–22",
      "Jerusalem's people will be melted like impure metal in a furnace of divine anger.",
      "Fulfilled",
      "Fulfilled through siege and conquest",
      "The Babylonian crisis gathered and destroyed Jerusalem's corrupt society. Cross-references: 22:17 → Amos 4:11, Ezekiel 22:16; 22:18 → Isaiah 1:22, Psalms 119:119; 22:19 → Matthew 13:30, Micah 4:12; 22:20 → Isaiah 54:16, Jeremiah 4:11; 22:21 → Deuteronomy 32:22, Psalms 50:3; 22:22 → Revelation 16:1, Hosea 5:10. Concordances: 22:17 → word, saying, came; 22:18 → tin, dross, furnace; 22:19 → dross, become, gather; 22:20 → tin, melt, furnace; 22:21 → melted, blow, gather; 22:22 → melted, furnace, fury."
    ],
    [
      "Ezekiel", 22, "22:13–16",
      "God will scatter Israel among the heathen and disperse them among the countries, consuming its filthiness.",
      "Fulfilled",
      "Fulfilled in the exile",
      "The exile scattered Judah among the nations; the surrounding verses are tracked at Ezekiel 22:17–22 and 22:23–31. Cross-references: 22:13 → 1 Thessalonians 4:6, Isaiah 33:15; 22:14 → Mark 13:31, 1 Samuel 15:29; 22:15 → Matthew 3:12, Leviticus 26:33; 22:16 → Exodus 8:22, 1 Kings 20:13. Concordances: 22:13 → dishonest, gain, smitten; 22:14 → endure, deal, can; 22:15 → disperse, filthiness, scatter; 22:16 → heathen, thyself, inheritance."
    ],
    [
      "Ezekiel", 22, "22:23–31",
      "Because no leader stands in the gap against corruption, God's indignation will be poured upon the land.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem's leaders failed, and the city was destroyed. Cross-references: 22:23 → Ezekiel 22:24–25, Zephaniah 3:3–4; 22:24 → Isaiah 1:5, Zephaniah 3:2; 22:25 → 2 Peter 2:1, 1 Kings 22:23; 22:26 → Romans 2:24, 1 Samuel 2:29; 22:27 → Matthew 21:13, Isaiah 1:23; 22:28 → Isaiah 28:15, Jeremiah 8:10; 22:29 → Matthew 25:43, Isaiah 5:7; 22:30 → Genesis 18:23, Exodus 32:10; 22:31 → Romans 2:8, Isaiah 29:2. Concordances: 22:23 → word, saying, came; 22:24 → rained, cleansed, indignation; 22:25 → ravening, conspiracy, roaring; 22:26 → violated, difference, profaned; 22:27 → dishonest, ravening, wolves; 22:28 → divining, untempered, daubed; 22:29 → exercised, robbery, wrongfully; 22:30 → gap, hedge, sought; 22:31 → recompensed, indignation, poured."
    ],
    [
      "Ezekiel", 23, "23:5–10",
      "Samaria, represented as Aholah, will be handed to Assyria because of its political and spiritual adultery.",
      "Fulfilled",
      "Fulfilled",
      "Assyria conquered Samaria and exiled the northern kingdom. Cross-references: 23:5 → 1 Kings 14:9, Jeremiah 50:38; 23:6 → Ezekiel 23:23, Revelation 9:16; 23:7 → Hosea 5:3, Genesis 10:22; 23:8 → Exodus 32:4, 1 Kings 12:28; 23:9 → Revelation 17:12, Hosea 11:5; 23:10 → Jeremiah 22:8, Hosea 2:3. Concordances: 23:5 → aholah, doted, assyrians; 23:6 → desirable, riding, blue; 23:7 → doted, whoredoms, herself; 23:8 → bruised, virginity, whoredom; 23:9 → doted, assyrians, lovers; 23:10 → famous, executed, discovered."
    ],
    [
      "Ezekiel", 23, "23:22–35",
      "Jerusalem, represented as Aholibah, will be handed to Babylon and former allies for humiliation and destruction.",
      "Fulfilled",
      "Fulfilled",
      "Babylon destroyed Jerusalem and ended Judah's monarchy. Cross-references: 23:22 → Revelation 17:16, Isaiah 10:5; 23:23 → Acts 7:4, Genesis 25:18; 23:24 → 2 Samuel 24:14, Jeremiah 47:3; 23:25 → Revelation 18:8, Deuteronomy 32:21; 23:26 → Revelation 17:16, 2 Kings 24:13; 23:27 → Isaiah 27:9, Micah 5:10; 23:28 → Jeremiah 21:7, Ezekiel 16:37; 23:29 → Deuteronomy 28:47, 2 Samuel 13:15; 23:30 → Jeremiah 16:11, Psalms 106:35; 23:31 → 2 Kings 21:13, Jeremiah 7:14; 23:32 → Matthew 20:22, Deuteronomy 28:37; 23:33 → Isaiah 51:17, Jeremiah 25:15; 23:34 → Revelation 18:7, Psalms 75:8–9; 23:35 → Romans 1:28, Numbers 14:33–34. Concordances: 23:22 → aholibah, alienated, lovers; 23:23 → shoa, koa, pekod; 23:24 → helmet, wagons, buckler; 23:25 → furiously, nose, jealousy; 23:26 → strip, jewels, fair; 23:27 → lewdness, whoredom, cease; 23:28 → hatest, alienated, mind; 23:29 → hatefully, lewdness, discovered; 23:30 → whoring, polluted, idols; 23:31 → cup, sister, walked; 23:32 → containeth, laughed, derision; 23:33 → drunkenness, astonishment, desolation; 23:34 → sherds, suck, breasts; 23:35 → lewdness, whoredoms, forgotten."
    ],
    [
      "Ezekiel", 23, "23:46–49",
      "God will bring up a company against Samaria and Jerusalem to stone them and slay them, to burn their houses and to cause lewdness to cease out of the land.",
      "Fulfilled",
      "Fulfilled in the falls of the two kingdoms",
      "Samaria fell in 722 BC and Jerusalem in 586 BC, consistent with the tracked judgment in Ezekiel 23:22–35. Cross-references: 23:46 → Jeremiah 15:4, Ezekiel 16:40; 23:47 → Jeremiah 32:29, Deuteronomy 13:16; 23:48 → 1 Corinthians 10:6, Micah 5:11; 23:49 → Isaiah 59:18, Psalms 9:16. Concordances: 23:46 → spoiled, company, removed; 23:47 → dispatch, swords, company; 23:48 → lewdness, cease, taught; 23:49 → lewdness, recompense, idols."
    ],
    [
      "Ezekiel", 24, "24:1–14",
      "The boiling-pot sign announces that the final siege of Jerusalem has begun and the city's bloodguilt will be judged.",
      "Fulfilled",
      "Fulfilled",
      "Nebuchadnezzar began the siege on the date identified, and Jerusalem later fell. Cross-references: 24:1 → 2 Kings 24:12, Zechariah 8:19; 24:2 → Isaiah 8:1, Habakkuk 2:2; 24:3 → Mark 12:12, Psalms 78:2; 24:4 → Matthew 7:2, Micah 3:2; 24:5 → Revelation 19:20, Jeremiah 39:6; 24:6 → Matthew 23:35, Joshua 7:16; 24:7 → 1 Kings 21:19, Isaiah 3:9; 24:8 → 1 Corinthians 4:5, Deuteronomy 29:22; 24:9 → Luke 13:34, Isaiah 30:33; 24:10 → Jeremiah 17:3, Lamentations 1:10; 24:11 → Matthew 3:12, Isaiah 1:25; 24:12 → Genesis 8:21, Isaiah 1:5; 24:13 → Matthew 23:37, Isaiah 5:4; 24:14 → Matthew 16:27, Numbers 23:19. Concordances: 24:1 → ninth, tenth, month; 24:2 → write, babylon, same; 24:3 → pot, rebellious, utter; 24:4 → thigh, choice, piece; 24:5 → seethe, boil, choice; 24:6 → scum, bloody, pot; 24:7 → cover, poured, top; 24:8 → vengeance, fury, top; 24:9 → pile, bloody, woe; 24:10 → spice, kindle, heap; 24:11 → scum, filthiness, coals; 24:12 → scum, wearied, herself; 24:13 → purged, filthiness, lewdness; 24:14 → spare, repent, doings."
    ],
    [
      "Ezekiel", 24, "24:15–24",
      "Ezekiel's wife will die suddenly, and his restrained mourning will symbolize the exiles' stunned response to the sanctuary's destruction.",
      "Fulfilled",
      "Fulfilled",
      "Ezekiel's wife died that evening, and Jerusalem and the temple were subsequently destroyed. Cross-references: 24:15 → Ezekiel 24:16–18, Jeremiah 16:5–7; 24:16 → 1 Thessalonians 4:13, Jeremiah 16:5; 24:17 → Jeremiah 16:4–5, Hosea 9:4; 24:18 → 1 Corinthians 7:29, Ezekiel 12:7; 24:19 → Malachi 3:7, Ezekiel 12:9; 24:20 → Ezekiel 24:19, Ezekiel 24:21–24; 24:21 → Acts 6:13, 1 Kings 9:7; 24:22 → Jeremiah 16:4, Amos 6:9; 24:23 → Leviticus 26:39, Job 27:15; 24:24 → Luke 11:29, 1 Samuel 10:2. Concordances: 24:15 → word, saying, also; 24:16 → stroke, tears, mourn; 24:17 → tire, shoes, forbear; 24:18 → died, morning, wife; 24:19 → doest, wilt, tell; 24:20 → answered, word, saying; 24:21 → pitieth, excellency, profane; 24:22 → cover, lips, bread; 24:23 → tires, pine, shoes; 24:24 → ezekiel, sign, cometh."
    ],
    [
      "Ezekiel", 24, "24:25–27",
      "A survivor from Jerusalem will report the city's fall, and Ezekiel's mouth will then be opened.",
      "Fulfilled",
      "Fulfilled",
      "The fugitive arrived in Ezekiel 33:21–22, and Ezekiel's mouth was opened. Cross-references: 24:25 → Deuteronomy 28:32, Jeremiah 11:22; 24:26 → 1 Samuel 4:12, Job 1:15; 24:27 → Luke 21:15, Exodus 6:11. Concordances: 24:25 → minds, whereupon, desire; 24:26 → escapeth, ears, cause; 24:27 → dumb, escaped, sign."
    ],
    [
      "Ezekiel", 25, "25:1–7",
      "Ammon will be handed to eastern peoples and spoiled because it rejoiced over Jerusalem's destruction.",
      "Fulfilled",
      "Fulfilled historically",
      "Babylon subdued Ammon, and eastern peoples later occupied its territory. Cross-references: 25:1 → Jeremiah 12:14, Joel 3:19; 25:2 → Jeremiah 9:25, Amos 1:13; 25:3 → Lamentations 4:21, Micah 7:8; 25:4 → Leviticus 26:16, Deuteronomy 28:33; 25:5 → Deuteronomy 3:11, Isaiah 17:2; 25:6 → Jeremiah 48:27, Obadiah 1:12; 25:7 → Jeremiah 49:2, Amos 1:14. Concordances: 25:1 → again, word, saying; 25:2 → ammonites, prophesy, face; 25:3 → aha, profaned, ammonites; 25:4 → dwellings, palaces, milk; 25:5 → stable, couching, rabbah; 25:6 → clapped, despite, stamped; 25:7 → stretch, countries, spoil."
    ],
    [
      "Ezekiel", 25, "25:8–11",
      "Moab will lose its frontier cities and be handed to eastern peoples.",
      "Fulfilled",
      "Fulfilled historically",
      "Moab was conquered and eventually disappeared as an independent nation. Cross-references: 25:8 → Numbers 24:17, Deuteronomy 2:5; 25:9 → Jeremiah 48:1, Numbers 32:3; 25:10 → Isaiah 23:16, Psalms 83:3; 25:11 → Jude 1:15, Psalms 149:7. Concordances: 25:8 → seir, heathen, moab; 25:9 → frontiers, bethjeshimoth, baalmeon; 25:10 → ammonites, remembered, possession; 25:11 → execute, judgments, moab."
    ],
    [
      "Ezekiel", 25, "25:12–14",
      "Edom will be punished for vengeance against Judah, with Israel participating in its judgment.",
      "Fulfilled",
      "Fulfilled progressively",
      "Edom suffered conquest, displacement and later defeat under Jewish Hasmonean rule. Cross-references: 25:12 → Isaiah 21:11, Jeremiah 49:7; 25:13 → Genesis 6:7, Isaiah 34:1; 25:14 → Hebrews 10:30, Genesis 27:29. Concordances: 25:12 → revenged, taking, offended; 25:13 → dedan, teman, stretch; 25:14 → vengeance, fury, edom."
    ],
    [
      "Ezekiel", 25, "25:15–17",
      "The Philistines will suffer divine vengeance because of their hostility toward Judah.",
      "Fulfilled",
      "Fulfilled",
      "Babylon and later empires ended Philistine political independence. Cross-references: 25:15 → Isaiah 9:12, Jeremiah 25:20; 25:16 → Jeremiah 47:1, Zephaniah 2:4; 25:17 → Psalms 9:16, Ezekiel 5:15. Concordances: 25:15 → despiteful, revenge, hatred; 25:16 → cherethims, stretch, coast; 25:17 → rebukes, furious, execute."
    ],
    [
      "Ezekiel", 26, "26:1–14",
      "Nebuchadnezzar and many nations will attack Tyre; its structures will be cast into the sea and it will become a place for spreading nets.",
      "Fulfilled",
      "Fulfilled progressively; some details debated",
      "Nebuchadnezzar besieged mainland Tyre, and Alexander later used mainland rubble to build a causeway to the island city. Ancient imperial Tyre never recovered its former supremacy, though a modern settlement exists. Cross-references: 26:1 → Amos 1:9, Zechariah 9:2; 26:2 → Acts 2:5, Isaiah 23:1; 26:3 → Luke 21:25, Isaiah 5:30; 26:4 → Isaiah 23:11, Jeremiah 5:10; 26:5 → Ezekiel 25:7, Ezekiel 26:14; 26:6 → Jeremiah 49:2, Ezekiel 16:46; 26:7 → Isaiah 10:8, Jeremiah 4:13; 26:8 → Jeremiah 6:6, 2 Samuel 20:15; 26:9 → 2 Chronicles 26:15, Ezekiel 21:22; 26:10 → Joshua 6:5, Jeremiah 4:13; 26:11 → Isaiah 5:28, Jeremiah 43:13; 26:12 → Revelation 18:11, Isaiah 23:8; 26:13 → James 5:1, Isaiah 5:12; 26:14 → Matthew 24:35, Numbers 23:19. Concordances: 26:1 → eleventh, month, year; 26:2 → replenished, aha, tyrus; 26:3 → tyrus, waves, causeth; 26:4 → scrape, towers, tyrus; 26:5 → spreading, nets, spoil; 26:6 → slain, daughters, field; 26:7 → companies, tyrus, nebuchadrezzar; 26:8 → fort, buckler, lift; 26:9 → engines, axes, towers; 26:10 → breach, wheels, shake; 26:11 → hoofs, garrisons, tread; 26:12 → merchandise, timber, pleasant; 26:13 → songs, harps, noise; 26:14 → nets, top, rock."
    ],
    [
      "Ezekiel", 26, "26:15–21",
      "Tyre's fall will terrify coastal rulers and remove it from its former commercial glory.",
      "Fulfilled",
      "Fulfilled",
      "Tyre's successive defeats profoundly affected Mediterranean trade and ended its independent empire. Cross-references: 26:15 → Hebrews 12:26, Isaiah 2:19; 26:16 → 1 Peter 5:5, Exodus 15:15; 26:17 → Revelation 18:9, Isaiah 14:12; 26:18 → Isaiah 23:5, Ezekiel 26:15; 26:19 → Revelation 17:15, Isaiah 8:7; 26:20 → Luke 10:15, Numbers 16:30; 26:21 → Revelation 18:21, Jeremiah 51:64. Concordances: 26:15 → tyrus, isles, wounded; 26:16 → thrones, broidered, robes; 26:17 → seafaring, haunt, renowned; 26:18 → departure, isles, tremble; 26:19 → inhabited, deep, cover; 26:20 → descend, inhabited, low; 26:21 → terror, never, sought."
    ],
    [
      "Ezekiel", 27, "27:26–36",
      "Commercial Tyre is pictured as a richly loaded ship wrecked in the sea, causing merchants and kings to mourn.",
      "Fulfilled",
      "Fulfilled through Tyre's downfall",
      "Conquest destroyed Tyre's independence and reduced its commercial dominance. Cross-references: 27:26 → Revelation 17:15, Isaiah 33:23; 27:27 → Revelation 18:11, Jeremiah 25:22; 27:28 → Exodus 15:14, Nahum 2:3; 27:29 → Revelation 18:17, Ezekiel 26:16; 27:30 → Revelation 18:9, Isaiah 23:1; 27:31 → Isaiah 15:2, Jeremiah 16:6; 27:32 → Revelation 18:18, Lamentations 1:12; 27:33 → Revelation 18:3, Isaiah 23:3; 27:34 → Zechariah 9:3, Ezekiel 26:12; 27:35 → Revelation 18:9, Isaiah 23:6; 27:36 → 1 Kings 9:8, Psalms 37:10. Concordances: 27:26 → rowers, seas, wind; 27:27 → occupiers, calkers, pilots; 27:28 → pilots, shake, suburbs; 27:29 → oar, pilots, mariners; 27:30 → wallow, bitterly, ashes; 27:31 → bald, wailing, bitterness; 27:32 → wailing, lament, tyrus; 27:33 → filledst, enrich, wares; 27:34 → depths, merchandise, seas; 27:35 → isles, astonished, countenance; 27:36 → hiss, merchants, terror."
    ],
    [
      "Ezekiel", 28, "28:1–10",
      "The proud prince of Tyre, claiming divine status, will die violently at the hands of foreigners.",
      "Fulfilled",
      "Fulfilled in Tyre's royal downfall",
      "Foreign conquest humiliated Tyre's rulers and disproved their claims to invincibility. Cross-references: 28:1 → Jeremiah 25:22, Amos 1:9; 28:2 → 2 Thessalonians 2:4, Deuteronomy 8:14; 28:3 → Zechariah 9:2, 1 Kings 4:29; 28:4 → Deuteronomy 8:17, Habakkuk 1:16; 28:5 → 1 Timothy 6:17, Deuteronomy 6:11; 28:6 → 2 Thessalonians 2:4, Exodus 9:17; 28:7 → Deuteronomy 28:49, Isaiah 23:8; 28:8 → Job 17:16, Psalms 28:1; 28:9 → Acts 12:22, Isaiah 31:3; 28:10 → John 8:24, Leviticus 26:41. Concordances: 28:1 → again, word, saying; 28:2 → tyrus, seas, seat; 28:3 → wiser, secret, daniel; 28:4 → gotten, treasures, riches; 28:5 → traffick, increased, riches; 28:6 → set, thus, heart; 28:7 → brightness, swords, defile; 28:8 → deaths, seas, pit; 28:9 → slayeth, wilt, yet; 28:10 → deaths, uncircumcised, strangers."
    ],
    [
      "Ezekiel", 28, "28:11–19",
      "The king of Tyre, depicted with Edenic and cherubic imagery, will be cast down because of pride and corruption.",
      "Disputed",
      "Historical fulfillment in Tyre; secondary application to Satan disputed",
      "The immediate context concerns Tyre's ruler and commercial pride. Christian tradition often sees an analogy with Satan's fall, but the text does not explicitly identify the figure as Satan. Cross-references: 28:11 → Jeremiah 49:16, Genesis 24:25; 28:12 → 2 Corinthians 1:22, Isaiah 10:13; 28:13 → Revelation 2:7, Isaiah 14:11; 28:14 → John 11:51, Exodus 9:16; 28:15 → 2 Peter 2:4, Isaiah 14:12; 28:16 → 1 Timothy 6:9, Leviticus 18:24; 28:17 → Luke 14:11, Isaiah 14:9; 28:18 → Mark 8:36, Judges 9:15; 28:19 → Revelation 18:9, Isaiah 14:16. Concordances: 28:11 → moreover, word, saying; 28:12 → sealest, tyrus, sum; 28:13 → carbuncle, sardius, diamond; 28:14 → cherub, covereth, anointed; 28:15 → created, perfect, till; 28:16 → merchandise, cherub, profane; 28:17 → corrupted, brightness, beauty; 28:18 → sanctuaries, traffick, ashes; 28:19 → terror, astonished, never."
    ],
    [
      "Ezekiel", 28, "28:20–24",
      "Sidon will suffer pestilence and sword and cease to be a painful threat to Israel.",
      "Fulfilled",
      "Fulfilled through successive conquests",
      "Sidon came under Babylonian, Persian and later imperial domination. Cross-references: 28:20 → Jeremiah 25:22, Ezekiel 28:19; 28:21 → Isaiah 23:2, Jeremiah 25:22; 28:22 → Revelation 19:1, Exodus 9:16; 28:23 → Jeremiah 15:2, Ezekiel 5:12; 28:24 → 2 Corinthians 12:7, Numbers 33:55. Concordances: 28:20 → again, word, saying; 28:21 → zidon, prophesy, face; 28:22 → executed, zidon, glorified; 28:23 → wounded, pestilence, judged; 28:24 → pricking, grieving, brier."
    ],
    [
      "Ezekiel", 28, "28:25–26",
      "Israel will be gathered, dwell securely and recognize God after surrounding enemies are judged.",
      "Partial / ongoing",
      "Post-exilic return fulfilled; permanent security future",
      "Exiles returned, but uninterrupted security has not yet been historically realized. Cross-references: 28:25 → Genesis 28:13, Leviticus 26:44; 28:26 → Exodus 29:46, Leviticus 25:18. Concordances: 28:25 → sanctified, scattered, heathen; 28:26 → executed, safely, despise."
    ],
    [
      "Ezekiel", 29, "29:1–12",
      "Pharaoh and Egypt will be humbled, and Egypt will become desolate for forty years.",
      "Disputed",
      "Egyptian judgment fulfilled; exact forty-year desolation disputed",
      "Egypt lost its regional supremacy and suffered invasion. Historical evidence for a complete forty-year depopulation is debated. Cross-references: 29:1 → Isaiah 19:19, Jeremiah 43:8; 29:2 → Isaiah 18:1, Jeremiah 9:25; 29:3 → Revelation 12:3, Deuteronomy 8:17; 29:4 → 2 Kings 19:28, Isaiah 37:29; 29:5 → Revelation 19:17, Psalms 110:5; 29:6 → Exodus 9:14, Isaiah 20:5; 29:7 → Isaiah 20:5, Nahum 3:9–10; 29:8 → Genesis 6:7, Exodus 12:12; 29:9 → Jeremiah 43:10, Daniel 4:27; 29:10 → Jeremiah 46:14, Habakkuk 3:8; 29:11 → Isaiah 23:15, Jeremiah 25:11; 29:12 → Jeremiah 25:15, Ezekiel 30:7. Concordances: 29:1 → twelfth, tenth, month; 29:2 → prophesy, pharaoh, face; 29:3 → dragon, lieth, rivers; 29:4 → jaws, stick, scales; 29:5 → thrown, fish, fowls; 29:6 → reed, staff, inhabitants; 29:7 → brakest, leaned, madest; 29:8 → beast, cut, sword; 29:9 → waste, desolate, river; 29:10 → syene, ethiopia, tower; 29:11 → inhabited, foot, forty; 29:12 → disperse, scatter, countries."
    ],
    [
      "Ezekiel", 29, "29:13–16",
      "Egyptians will be gathered after forty years, but Egypt will remain a low kingdom and never again dominate the nations.",
      "Fulfilled",
      "Broadly fulfilled",
      "Egypt continued as a nation but remained under Persian, Greek, Roman and later foreign rule rather than regaining its ancient imperial status. Cross-references: 29:13 → Isaiah 19:22, Jeremiah 46:26; 29:14 → Isaiah 11:11, Zechariah 10:11; 29:15 → Daniel 11:42, Nahum 3:8; 29:16 → Hebrews 10:3, Isaiah 20:5. Concordances: 29:13 → scattered, egyptians, whither; 29:14 → pathros, base, habitation; 29:15 → basest, diminish, exalt; 29:16 → confidence, remembrance, bringeth."
    ],
    [
      "Ezekiel", 29, "29:17–21",
      "Nebuchadnezzar will receive Egypt as compensation for his unrewarded campaign against Tyre.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Babylon campaigned against Egypt and gained wealth and influence, though surviving records are limited. Cross-references: 29:17 → Ezekiel 24:1, Ezekiel 29:1; 29:18 → Jeremiah 25:9, Ezekiel 26:7; 29:19 → Jeremiah 43:10, Ezekiel 29:8; 29:20 → 2 Kings 10:30, Isaiah 10:6; 29:21 → Luke 1:69, 1 Samuel 2:10. Concordances: 29:17 → twentieth, month, year; 29:18 → peeled, bald, wages; 29:19 → wages, nebuchadrezzar, prey; 29:20 → served, labour, wrought; 29:21 → opening, bud, horn."
    ],
    [
      "Ezekiel", 30, "30:1–19",
      "The day of the LORD will bring sword and devastation upon Egypt, Ethiopia and their allies.",
      "Fulfilled",
      "Fulfilled through Babylonian and later conquest",
      "Egypt and allied regions suffered invasion and loss of power. Cross-references: 30:1 → Isaiah 19:19, Jeremiah 43:8; 30:2 → James 5:1, Isaiah 13:6; 30:3 → Matthew 24:33, Exodus 14:20; 30:4 → Revelation 18:9, Exodus 15:14; 30:5 → Isaiah 18:1, Jeremiah 25:20; 30:6 → Isaiah 20:3, Jeremiah 48:14; 30:7 → Jeremiah 25:18, Ezekiel 29:12; 30:8 → Deuteronomy 32:22, Isaiah 42:25; 30:9 → 1 Thessalonians 5:2, Isaiah 18:1; 30:10 → Jeremiah 43:11, Ezekiel 28:7; 30:11 → Deuteronomy 28:50, Isaiah 14:4; 30:12 → Revelation 16:12, Isaiah 19:4; 30:13 → Exodus 12:12, Isaiah 19:1; 30:14 → Isaiah 11:11, Jeremiah 46:25; 30:15 → Revelation 16:1, Nahum 1:6; 30:16 → Ezekiel 28:18, Ezekiel 30:8; 30:17 → Jeremiah 43:13, Amos 1:5; 30:18 → Matthew 24:29, Exodus 10:15; 30:19 → Romans 2:5, Psalms 149:7. Concordances: 30:1 → again, word, saying; 30:2 → worth, howl, prophesy; 30:3 → cloudy, heathen, near; 30:4 → ethiopia, pain, foundations; 30:5 → chub, libya, lydia; 30:6 → syene, uphold, tower; 30:7 → wasted, countries, desolate; 30:8 → helpers, destroyed, fire; 30:9 → careless, ethiopians, pain; 30:10 → nebuchadrezzar, cease, multitude; 30:11 → swords, fill, terrible; 30:12 → sell, waste, dry; 30:13 → noph, images, cease; 30:14 → pathros, zoan, execute; 30:15 → pour, fury, strength; 30:16 → noph, distresses, asunder; 30:17 → pibeseth, aven, captivity; 30:18 → tehaphnehes, yokes, pomp; 30:19 → execute, judgments, egypt."
    ],
    [
      "Ezekiel", 30, "30:20–26",
      "God will strengthen Nebuchadnezzar and break Pharaoh's military power, scattering Egyptians among the nations.",
      "Fulfilled",
      "Fulfilled historically",
      "Babylon weakened Egypt, which never recovered its former Near Eastern supremacy. Cross-references: 30:20 → Ezekiel 26:1, Ezekiel 29:1; 30:21 → Revelation 18:21, Isaiah 1:6; 30:22 → Jeremiah 37:7, 2 Kings 24:7; 30:23 → Ezekiel 29:12, Ezekiel 30:17; 30:24 → Deuteronomy 32:41, Isaiah 10:5; 30:25 → Psalms 9:16, Ezekiel 29:16; 30:26 → Daniel 11:42, Ezekiel 6:13. Concordances: 30:20 → eleventh, seventh, month; 30:21 → roller, bind, arm; 30:22 → arms, break, broken; 30:23 → disperse, scatter, countries; 30:24 → groanings, groan, deadly; 30:25 → arms, strengthen, stretch; 30:26 → disperse, scatter, countries."
    ],
    [
      "Ezekiel", 31, "31:1–18",
      "Pharaoh will fall like the great Assyrian cedar and descend among defeated nations.",
      "Fulfilled",
      "Fulfilled",
      "Egypt's power was humbled by Babylon and later empires, just as Assyria had fallen. Cross-references: 31:1 → Isaiah 19:19, Jeremiah 43:8; 31:2 → Revelation 10:11, Isaiah 14:13; 31:3 → Judges 9:15, Isaiah 10:33; 31:4 → Revelation 17:1, Jeremiah 51:36; 31:5 → Isaiah 10:8, Daniel 4:11; 31:6 → Matthew 13:32, Daniel 4:12; 31:7 → Ezekiel 17:5–8, Daniel 4:11–12; 31:8 → Isaiah 10:7, Genesis 2:8; 31:9 → James 4:5, Genesis 26:14; 31:10 → Matthew 23:12, Isaiah 10:12; 31:11 → James 2:13, Leviticus 18:24; 31:12 → Revelation 17:16, Isaiah 34:5; 31:13 → Revelation 19:17, Isaiah 18:6; 31:14 → 1 Corinthians 10:11, Isaiah 14:15; 31:15 → Revelation 18:9, Nahum 2:8; 31:16 → Hebrews 12:26, Isaiah 14:8; 31:17 → Mark 4:32, Isaiah 14:9; 31:18 → Matthew 13:19, Jeremiah 9:25. Concordances: 31:1 → eleventh, third, month; 31:2 → greatness, multitude, pharaoh; 31:3 → shroud, shadowing, assyrian; 31:4 → plants, running, deep; 31:5 → boughs, shot, multiplied; 31:6 → nests, boughs, fowls; 31:7 → greatness, root, fair; 31:8 → chestnut, boughs, fir; 31:9 → envied, eden, garden; 31:10 → shot, boughs, thick; 31:11 → driven, deal, wickedness; 31:12 → boughs, valleys, terrible; 31:13 → ruin, fowls, branches; 31:14 → nether, boughs, shoot; 31:15 → restrained, fainted, floods; 31:16 → descend, nether, eden; 31:17 → hell, arm, shadow; 31:18 → nether, eden, greatness."
    ],
    [
      "Ezekiel", 32, "32:1–16",
      "Pharaoh will be caught like a great sea creature, and Egypt's fall will darken the land and astonish nations.",
      "Fulfilled",
      "Fulfilled through Egypt's imperial decline",
      "Foreign conquest ended Egypt's status as an independent great power for extended periods. Cross-references: 32:1 → Isaiah 19:19, Jeremiah 43:8; 32:2 → Genesis 49:9, Numbers 24:9; 32:3 → Jeremiah 16:16, Hosea 7:12; 32:4 → Revelation 19:17, Psalms 110:5; 32:5 → Ezekiel 31:12, Ezekiel 35:8; 32:6 → Revelation 14:20, Exodus 7:17; 32:7 → Matthew 24:29, Exodus 10:21–22; 32:8 → Exodus 10:22, Isaiah 13:10; 32:9 → Revelation 11:18, Exodus 15:14; 32:10 → Revelation 18:10, Exodus 15:14; 32:11 → Jeremiah 43:10, Ezekiel 26:7; 32:12 → Deuteronomy 28:49, Isaiah 25:2; 32:13 → Ezekiel 29:8, Ezekiel 29:11; 32:14 → Ezekiel 32:2, Ezekiel 32:13–15; 32:15 → Exodus 7:5, Psalms 9:16; 32:16 → 2 Samuel 1:17, 2 Chronicles 35:25. Concordances: 32:1 → twelfth, month, year; 32:2 → troubledst, fouledst, whale; 32:3 → net, company, spread; 32:4 → fill, fowls, remain; 32:5 → valleys, fill, height; 32:6 → swimmest, rivers, wherein; 32:7 → dark, stars, moon; 32:8 → lights, bright, dark; 32:9 → vex, countries, destruction; 32:10 → brandish, horribly, amazed; 32:11 → babylon, sword, thus; 32:12 → pomp, swords, terrible; 32:13 → hoofs, foot, trouble; 32:14 → deep, run, rivers; 32:15 → destitute, whereof, smite; 32:16 → lament, lamentation, wherewith."
    ],
    [
      "Ezekiel", 32, "32:17–32",
      "Egypt will join Assyria, Elam, Meshech, Tubal, Edom and other defeated nations in the realm of the dead.",
      "Fulfilled",
      "Fulfilled as a poetic description of national defeat",
      "Each listed power experienced conquest, death and loss of imperial status. Cross-references: 32:17 → Ezekiel 31:1, Ezekiel 32:1; 32:18 → Luke 19:41, Isaiah 14:15; 32:19 → Isaiah 14:9, Jeremiah 9:25; 32:20 → Jeremiah 22:19, Psalms 28:3; 32:21 → Luke 16:23, Numbers 16:30; 32:22 → Numbers 24:24, Isaiah 14:25; 32:23 → Isaiah 14:15–17, Job 28:13; 32:24 → Isaiah 11:11, Jeremiah 25:25; 32:25 → Revelation 2:22, 2 Samuel 1:20; 32:26 → Genesis 10:2, 1 Chronicles 1:5; 32:27 → John 8:24, Isaiah 14:16; 32:28 → Daniel 2:34, Genesis 17:14; 32:29 → Isaiah 34:1, Jeremiah 49:7; 32:30 → Jeremiah 25:22, Ezekiel 28:21; 32:31 → Lamentations 2:13, Ezekiel 14:22; 32:32 → Hebrews 10:31, Jeremiah 25:15. Concordances: 32:17 → fifteenth, twelfth, month; 32:18 → wail, famous, nether; 32:19 → uncircumcised, beauty, dost; 32:20 → multitudes, draw, slain; 32:21 → uncircumcised, hell, help; 32:22 → asshur, graves, fallen; 32:23 → graves, terror, sides; 32:24 → nether, elam, terror; 32:25 → graves, terror, borne; 32:26 → meshech, tubal, graves; 32:27 → weapons, swords, terror; 32:28 → uncircumcised, lie, slain; 32:29 → uncircumcised, pit, edom; 32:30 → zidonians, terror, uncircumcised; 32:31 → comforted, army, slain; 32:32 → terror, uncircumcised, caused."
    ],
    [
      "Ezekiel", 33, "33:21–22",
      "The predicted report of Jerusalem's fall reaches Ezekiel, and his mouth is opened.",
      "Fulfilled",
      "Explicit fulfillment",
      "A fugitive arrived saying that the city had been struck, completing Ezekiel 24:25–27. Cross-references: 33:21 → 2 Kings 25:4, 2 Chronicles 36:17; 33:22 → Luke 1:64, Ezekiel 3:22. Concordances: 33:21 → twelfth, escaped, fifth; 33:22 → afore, dumb, escaped."
    ],
    [
      "Ezekiel", 33, "33:23–29",
      "The survivors remaining in Judah will not securely inherit the land because of violence and idolatry.",
      "Fulfilled",
      "Fulfilled",
      "Further violence and flight reduced the remnant, and many fled to Egypt. Cross-references: 33:23 → Revelation 22:4, Ezekiel 33:22; 33:24 → Matthew 3:9, Genesis 17:8; 33:25 → Acts 15:20, Jeremiah 7:15; 33:26 → Revelation 21:8, Genesis 27:40; 33:27 → Isaiah 2:19, Jeremiah 15:2; 33:28 → Leviticus 26:19, Isaiah 6:11; 33:29 → Exodus 14:18, Jeremiah 5:25. Concordances: 33:23 → word, saying, came; 33:24 → inherited, wastes, inhabit; 33:25 → shed, idols, possess; 33:26 → defile, abomination, possess; 33:27 → forts, caves, wastes; 33:28 → pomp, cease, most; 33:29 → abominations, committed, most."
    ],
    [
      "Ezekiel", 33, "33:12–20",
      "A righteous man who sins will not be saved by his former righteousness, and a wicked man who turns from his wickedness will not fall by it; God will judge every person after his ways.",
      "Conditional",
      "Conditionally fulfilled; a principle of judgment",
      "This restates the principle already tracked at Ezekiel 18:20–24, and states how God judges rather than naming a dated event. Cross-references: 33:12 → Romans 3:25, 2 Chronicles 7:14; 33:13 → Hebrews 10:38, 1 John 2:19; 33:14 → Matthew 9:13, Isaiah 3:11; 33:15 → Revelation 22:12, Amos 2:8; 33:16 → Romans 5:21, Isaiah 1:18; 33:17 → Matthew 25:24, Job 35:2; 33:18 → Hebrews 10:38, 2 Peter 2:20; 33:19 → Ezekiel 33:14, Ezekiel 18:27; 33:20 → Matthew 16:27, Ecclesiastes 12:14. Concordances: 33:12 → sinneth, thereby, turneth; 33:13 → righteousnesses, remembered, commit; 33:14 → lawful, turn, surely; 33:15 → committing, robbed, pledge; 33:16 → mentioned, lawful, committed; 33:17 → equal, way, yet; 33:18 → committeth, thereby, turneth; 33:19 → thereby, lawful, wickedness; 33:20 → equal, judge, ways."
    ],
    [
      "Ezekiel", 34, "34:1–10",
      "God will remove Israel's selfish shepherds and rescue the flock from their exploitation.",
      "Fulfilled",
      "Fulfilled through judgment on Israel's leaders",
      "The monarchy and corrupt leadership were removed through conquest and exile. Cross-references: 34:1 → Jeremiah 23:1, Zechariah 11:15; 34:2 → Matthew 24:48, Isaiah 40:11; 34:3 → Isaiah 56:11, Jeremiah 22:17; 34:4 → Matthew 21:35, Isaiah 56:10; 34:5 → Acts 20:29, 1 Kings 22:17; 34:6 → John 10:16, Isaiah 51:18; 34:7 → Matthew 23:13, Jeremiah 13:13; 34:8 → 2 Peter 2:13, Jude 1:12; 34:9 → Ezekiel 13:2, Ezekiel 34:7; 34:10 → 1 Peter 3:12, 1 Samuel 2:29. Concordances: 34:1 → word, saying, came; 34:2 → shepherds, feed, flocks; 34:3 → clothe, wool, fed; 34:4 → cruelty, diseased, ruled; 34:5 → shepherd, scattered, became; 34:6 → wandered, search, scattered; 34:7 → shepherds, hear, word; 34:8 → fed, shepherds, shepherd; 34:9 → shepherds, hear, word; 34:10 → feeding, require, shepherds."
    ],
    [
      "Ezekiel", 34, "34:11–16",
      "God will personally seek, gather, feed and heal his scattered sheep.",
      "Partial / ongoing",
      "Return fulfilled; Messianic fulfillment in Christ",
      "Exiles returned, and Jesus identified himself as the good shepherd who seeks and saves the sheep. Cross-references: 34:11 → Matthew 13:11, Genesis 6:17; 34:12 → Acts 2:19, Isaiah 40:11; 34:13 → Isaiah 11:11, Jeremiah 23:3; 34:14 → Revelation 7:16, Isaiah 25:6; 34:15 → John 21:15, Isaiah 11:6; 34:16 → Matthew 15:24, Deuteronomy 32:15. Concordances: 34:11 → search, sheep, seek; 34:12 → cloudy, seeketh, shepherd; 34:13 → inhabited, countries, rivers; 34:14 → fold, pasture, feed; 34:15 → feed, flock, lie; 34:16 → lost, strengthen, driven."
    ],
    [
      "Ezekiel", 34, "34:17–31",
      "God will judge between the sheep, establish one shepherd called David and make a covenant of peace.",
      "Partial / ongoing",
      "Messianic fulfillment inaugurated; complete peace future",
      "Christian interpretation identifies the one Davidic shepherd with Christ. Universal safety and removal of hostile powers remain future. Cross-references: 34:17 → Matthew 25:32, Zechariah 10:3; 34:18 → Matthew 15:6, Isaiah 7:13; 34:19 → Ezekiel 20:41, Joshua 14:9; 34:20 → Matthew 25:31, Psalms 22:12; 34:21 → Luke 13:14, Deuteronomy 33:17; 34:22 → Psalms 72:12, Jeremiah 23:2; 34:23 → 1 Peter 2:25, Isaiah 11:1; 34:24 → Matthew 28:18, Exodus 29:45–46; 34:25 → Hebrews 13:20, Leviticus 25:19; 34:26 → Genesis 9:16, Leviticus 26:4; 34:27 → John 15:5, Leviticus 26:4; 34:28 → Isaiah 32:18, Jeremiah 30:10; 34:29 → Revelation 7:16, Psalms 72:17; 34:30 → Matthew 1:23, Isaiah 8:9; 34:31 → John 10:16, Isaiah 40:11. Concordances: 34:17 → rams, goats, flock; 34:18 → foul, pastures, pasture; 34:19 → fouled, trodden, flock; 34:20 → lean, fat, cattle; 34:21 → pushed, diseased, shoulder; 34:22 → prey, flock, cattle; 34:23 → shepherd, feed, servant; 34:24 → prince, spoken, servant; 34:25 → woods, safely, cease; 34:26 → shower, showers, season; 34:27 → safe, yield, bands; 34:28 → safely, prey, devour; 34:29 → renown, hunger, plant; 34:30 → thus, know, saith; 34:31 → pasture, flock, saith."
    ],
    [
      "Ezekiel", 35, "35:1–15",
      "Mount Seir and Edom will become desolate because of perpetual hostility and violence toward Israel.",
      "Fulfilled",
      "Fulfilled historically",
      "Edom lost its territory, suffered conquest and ceased to exist as an independent nation. Cross-references: 35:1 → 2 Peter 1:21, Isaiah 21:11; 35:2 → Ephesians 6:19, Deuteronomy 2:5; 35:3 → Jeremiah 6:12, Nahum 2:13; 35:4 → Exodus 9:14, Joel 3:19; 35:5 → Daniel 9:24, Amos 1:11; 35:6 → Revelation 16:5, Isaiah 63:2; 35:7 → 2 Chronicles 15:5, Malachi 1:3; 35:8 → Isaiah 34:2, Ezekiel 31:12; 35:9 → Jeremiah 49:13, Zephaniah 2:9; 35:10 → Psalms 132:13, Isaiah 12:6; 35:11 → James 2:13, Amos 1:11; 35:12 → Jeremiah 50:7, Zephaniah 2:8; 35:13 → Jude 1:15, Exodus 16:12; 35:14 → Isaiah 14:7, Jeremiah 51:48; 35:15 → Mark 3:8, Isaiah 34:5. Concordances: 35:1 → moreover, word, saying; 35:2 → seir, prophesy, mount; 35:3 → seir, stretch, most; 35:4 → waste, desolate, lay; 35:5 → calamity, hatred, force; 35:6 → sith, pursue, hated; 35:7 → returneth, seir, passeth; 35:8 → valleys, fill, hills; 35:9 → desolations, perpetual, return; 35:10 → whereas, countries, possess; 35:11 → hatred, envy, used; 35:12 → blasphemies, consume, desolate; 35:13 → boasted, multiplied, mouth; 35:14 → rejoiceth, desolate, whole; 35:15 → idumea, seir, didst."
    ],
    [
      "Ezekiel", 36, "36:1–15",
      "Israel's mountains will again become fruitful and inhabited, while hostile nations bear shame.",
      "Partial / ongoing",
      "Post-exilic restoration fulfilled; complete scope disputed",
      "Returning exiles resettled and cultivated portions of the land. The idealized fullness remains disputed. Cross-references: 36:1 → Jeremiah 22:29, Ezekiel 6:2–3; 36:2 → Isaiah 58:14, Jeremiah 49:1; 36:3 → Matthew 27:39, Leviticus 26:43; 36:4 → Isaiah 6:11, Jeremiah 25:9; 36:5 → Isaiah 34:1–2, Jeremiah 12:14; 36:6 → Psalms 74:10, Ezekiel 34:29; 36:7 → Revelation 10:5, Deuteronomy 32:40; 36:8 → Hebrews 10:37, Isaiah 4:2; 36:9 → Romans 8:31, Hosea 2:21; 36:10 → Isaiah 27:6, Jeremiah 30:19; 36:11 → Hebrews 8:8, Deuteronomy 30:5; 36:12 → Isaiah 65:9, Jeremiah 15:7; 36:13 → Numbers 13:32, Ezekiel 36:12; 36:14 → Isaiah 60:21, Amos 9:15; 36:15 → Isaiah 54:4, Micah 7:8. Concordances: 36:1 → prophesy, mountains, hear; 36:2 → aha, ours, ancient; 36:3 → talkers, infamy, swallowed; 36:4 → wastes, derision, valleys; 36:5 → despiteful, idumea, minds; 36:6 → valleys, jealousy, borne; 36:7 → shame, heathen, lifted; 36:8 → shoot, yield, branches; 36:9 → tilled, sown, turn; 36:10 → wastes, inhabited, multiply; 36:11 → estates, beginnings, settle; 36:12 → bereave, henceforth, possess; 36:13 → devourest, bereaved, nations; 36:14 → bereave, devour, nations; 36:15 → reproach, shame, heathen."
    ],
    [
      "Ezekiel", 36, "36:16–24",
      "God will gather Israel from the nations for the honor of his holy name rather than because of Israel's merit.",
      "Partial / ongoing",
      "Return from Babylon fulfilled; broader gathering disputed",
      "Jewish exiles returned under Persia. Many interpreters expect a more comprehensive future gathering. Cross-references: 36:16 → Ezekiel 36:17–19, Leviticus 18:25; 36:17 → Leviticus 18:24–25, Isaiah 24:5; 36:18 → Revelation 14:10, 2 Chronicles 34:26; 36:19 → Romans 2:6, Leviticus 26:38; 36:20 → Romans 2:24, 2 Samuel 12:14; 36:21 → Deuteronomy 32:26, Isaiah 37:35; 36:22 → Deuteronomy 7:7, 2 Kings 19:34; 36:23 → 1 Peter 2:9, Numbers 20:12; 36:24 → Romans 11:25, Deuteronomy 30:3–4. Concordances: 36:16 → moreover, word, saying; 36:17 → uncleanness, doings, defiled; 36:18 → polluted, shed, fury; 36:19 → dispersed, doings, countries; 36:20 → profaned, entered, whither; 36:21 → profaned, pity, whither; 36:22 → profaned, sakes, whither; 36:23 → profaned, sanctified, sanctify; 36:24 → countries, heathen, gather."
    ],
    [
      "Ezekiel", 36, "36:25–38",
      "God will cleanse his people, give them a new heart and Spirit, cause obedience and rebuild desolate cities.",
      "Partial / ongoing",
      "New-covenant fulfillment inaugurated",
      "Jerusalem was rebuilt, and the New Testament associates spiritual cleansing and the indwelling Spirit with salvation in Christ. Cross-references: 36:25 → Ephesians 5:26, Isaiah 2:18; 36:26 → Revelation 21:5, Deuteronomy 30:6; 36:27 → Galatians 5:5, Deuteronomy 30:8; 36:28 → Matthew 22:32, Jeremiah 24:7; 36:29 → Matthew 1:21, Isaiah 65:23; 36:30 → Leviticus 25:19, Deuteronomy 29:23; 36:31 → Luke 18:13, Leviticus 26:39; 36:32 → Romans 6:21, Deuteronomy 9:5; 36:33 → Isaiah 58:12, Jeremiah 32:43; 36:34 → Deuteronomy 29:23, Jeremiah 25:9; 36:35 → Isaiah 51:3, Jeremiah 23:8; 36:36 → Matthew 24:35, Numbers 23:19; 36:37 → Matthew 7:7, Deuteronomy 30:5; 36:38 → John 10:16, Jeremiah 30:19. Concordances: 36:25 → filthiness, sprinkle, cleanse; 36:26 → stony, new, within; 36:27 → judgments, statutes, within; 36:28 → dwell, gave, fathers; 36:29 → uncleannesses, famine, increase; 36:30 → multiply, famine, reproach; 36:31 → lothe, doings, iniquities; 36:32 → sakes, confounded, ashamed; 36:33 → wastes, cleansed, builded; 36:34 → tilled, whereas, desolate; 36:35 → ruined, eden, inhabited; 36:36 → ruined, plant, desolate; 36:37 → enquired, increase, flock; 36:38 → solemn, feasts, waste."
    ],
    [
      "Ezekiel", 37, "37:1–14",
      "The valley of dry bones symbolizes Israel's national restoration, with God opening graves and placing his Spirit within the people.",
      "Partial / ongoing",
      "National return fulfilled; resurrection imagery has broader application",
      "The exiles returned and the nation was reconstituted. Some also see an analogy or anticipation of bodily resurrection. Cross-references: 37:1 → Luke 4:1, Jeremiah 7:32; 37:2 → Deuteronomy 11:30, Psalms 141:7; 37:3 → John 5:21, Deuteronomy 32:29; 37:4 → Matthew 21:21, 1 Kings 13:2; 37:5 → John 20:22, Isaiah 26:19; 37:6 → 1 Kings 20:28, Isaiah 26:19; 37:7 → Acts 2:2, 1 Kings 19:11; 37:8 → Genesis 2:7, Ezekiel 37:9–10; 37:9 → John 3:8, Psalms 104:30; 37:10 → Revelation 11:11, Psalms 104:30; 37:11 → Romans 11:26, Isaiah 49:14; 37:12 → 1 Thessalonians 4:16, Deuteronomy 32:39; 37:13 → Psalms 126:2, Ezekiel 16:62; 37:14 → Acts 2:16, Isaiah 32:15. Concordances: 37:1 → bones, valley, carried; 37:2 → dry, caused, open; 37:3 → bones, knowest, can; 37:4 → dry, prophesy, bones; 37:5 → breath, bones, enter; 37:6 → sinews, breath, skin; 37:7 → shaking, bone, prophesied; 37:8 → sinews, breath, beheld; 37:9 → breathe, winds, breath; 37:10 → breath, prophesied, lived; 37:11 → lost, dried, parts; 37:12 → graves, prophesy, open; 37:13 → graves, opened, know; 37:14 → performed, live, spoken."
    ],
    [
      "Ezekiel", 37, "37:15–22",
      "Judah and Joseph will become one nation under one king and will no longer remain divided.",
      "Partial / ongoing",
      "Post-exilic reunification begun; complete scope disputed",
      "People from multiple tribes joined the restored community, but the comprehensive reunification remains future in many interpretations. Cross-references: 37:15 → Ezekiel 37:4, Ezekiel 37:14; 37:16 → Numbers 17:2, 1 Kings 12:16; 37:17 → Isaiah 11:13, Jeremiah 50:4; 37:18 → Ezekiel 12:9, Ezekiel 17:12; 37:19 → Ephesians 2:13, Jeremiah 3:18; 37:20 → Hosea 12:10, Numbers 17:6; 37:21 → Deuteronomy 30:3, Isaiah 11:11; 37:22 → Mark 3:24, Genesis 49:10. Concordances: 37:15 → again, word, saying; 37:16 → stick, companions, write; 37:17 → stick, join, become; 37:18 → meanest, wilt, shew; 37:19 → stick, fellows, tribes; 37:20 → writest, sticks, whereon; 37:21 → whither, heathen, gather; 37:22 → kingdoms, divided, nation."
    ],
    [
      "Ezekiel", 37, "37:23–25",
      "A cleansed Israel will live under one Davidic shepherd and dwell in the land permanently.",
      "Partial / ongoing",
      "Messianic fulfillment in Christ; territorial permanence disputed",
      "Jesus fulfills the Davidic shepherd theme. The land and national dimensions are interpreted differently. Cross-references: 37:23 → Ephesians 5:26, Genesis 17:7; 37:24 → Luke 1:32, Deuteronomy 30:6; 37:25 → Luke 1:32, Genesis 48:4. Concordances: 37:23 → dwellingplaces, detestable, cleanse; 37:24 → shepherd, observe, judgments; 37:25 → prince, wherein, dwelt."
    ],
    [
      "Ezekiel", 37, "37:26–28",
      "God will establish an everlasting covenant of peace and place his sanctuary among his people for ever.",
      "Partial / ongoing",
      "New covenant inaugurated; final dwelling future",
      "Christ established the new covenant, and God's Spirit dwells among believers. Revelation 21 portrays God's final permanent dwelling with humanity. Cross-references: 37:26 → John 14:27, Genesis 9:16; 37:27 → 2 Corinthians 6:16, Leviticus 26:11; 37:28 → Romans 11:15, Exodus 15:17. Concordances: 37:26 → evermore, multiply, everlasting; 37:27 → tabernacle, yea, also; 37:28 → evermore, sanctify, sanctuary."
    ],
    [
      "Ezekiel", 38, "38:1–9",
      "Gog of Magog will lead a vast multinational invasion against a restored and apparently secure Israel.",
      "Future",
      "Future or symbolic fulfillment disputed",
      "No historical event is universally accepted as the complete fulfillment. Interpretations include a future military invasion, symbolic opposition to God's people or an apocalyptic recapitulation. Cross-references: 38:1 → Revelation 16:12, Isaiah 11:14; 38:2 → Revelation 20:8, Isaiah 66:19; 38:3 → Ezekiel 13:8, Ezekiel 29:3; 38:4 → 2 Kings 19:28, Isaiah 37:29; 38:5 → Nahum 3:9, Genesis 10:6; 38:6 → Daniel 11:40, Genesis 10:2; 38:7 → Psalms 2:1, Isaiah 8:9; 38:8 → 1 Peter 2:9, Genesis 49:1; 38:9 → Isaiah 8:9, Jeremiah 4:13. Concordances: 38:1 → word, saying, came; 38:2 → magog, meshech, tubal; 38:3 → meshech, tubal, gog; 38:4 → handling, bucklers, jaws; 38:5 → libya, helmet, ethiopia; 38:6 → togarmah, gomer, quarters; 38:7 → assembled, guard, prepare; 38:8 → safely, visited, latter; 38:9 → ascend, storm, bands."
    ],
    [
      "Ezekiel", 38, "38:10–23",
      "God will defeat Gog through earthquake, internal warfare, pestilence, hail, fire and brimstone.",
      "Future",
      "Future or apocalyptic fulfillment disputed",
      "Revelation 20:7–10 reuses Gog and Magog for the final rebellion, though interpretations differ on whether it describes the same event. Cross-references: 38:10 → Acts 5:9, Isaiah 10:7; 38:11 → Romans 3:15, Isaiah 37:24; 38:12 → Isaiah 1:24, Jeremiah 30:16; 38:13 → Isaiah 10:6, Jeremiah 15:13; 38:14 → Isaiah 4:1, Jeremiah 23:6; 38:15 → Revelation 16:14, Daniel 11:40; 38:16 → 1 Timothy 4:1, Exodus 14:4; 38:17 → Psalms 110:5, Isaiah 27:1; 38:18 → Hebrews 12:29, Deuteronomy 32:22; 38:19 → Hebrews 12:26, Isaiah 42:13; 38:20 → Revelation 6:12, Isaiah 30:25; 38:21 → Judges 7:22, Haggai 2:22; 38:22 → Matthew 7:27, Genesis 19:24; 38:23 → Revelation 15:3, Exodus 14:4. Concordances: 38:10 → think, thought, mind; 38:11 → unwalled, safely, bars; 38:12 → gotten, inhabited, goods; 38:13 → dedan, tarshish, merchants; 38:14 → gog, safely, dwelleth; 38:15 → riding, parts, army; 38:16 → gog, latter, sanctified; 38:17 → prophesied, prophets, spoken; 38:18 → gog, fury, same; 38:19 → shaking, jealousy, wrath; 38:20 → steep, creep, thrown; 38:21 → throughout, mountains, call; 38:22 → hailstones, overflowing, brimstone; 38:23 → magnify, sanctify, myself."
    ],
    [
      "Ezekiel", 39, "39:1–10",
      "Gog's armies will fall upon Israel's mountains, and their weapons will supply fuel for seven years.",
      "Future",
      "Future or symbolic fulfillment disputed",
      "No agreed historical event matches all details. Literal, symbolic and recapitulation interpretations exist. Cross-references: 39:1 → Isaiah 24:21, Nahum 2:13; 39:2 → Isaiah 37:29, Daniel 11:40; 39:3 → Jeremiah 21:4, Hosea 1:5; 39:4 → Revelation 19:17, Isaiah 34:2; 39:5 → Isaiah 24:21, Jeremiah 8:2; 39:6 → Psalms 72:10, Isaiah 66:19; 39:7 → Isaiah 12:6, Exodus 20:7; 39:8 → 2 Peter 3:8, Isaiah 33:10; 39:9 → Joshua 11:6, Isaiah 66:24; 39:10 → Revelation 13:10, Exodus 3:22. Concordances: 39:1 → meshech, tubal, gog; 39:2 → sixth, parts, leave; 39:3 → arrows, bow, smite; 39:4 → ravenous, sort, birds; 39:5 → open, fall, field; 39:6 → carelessly, magog, isles; 39:7 → pollute, heathen, known; 39:8 → whereof, spoken, done; 39:9 → handstaves, bucklers, bows; 39:10 → forests, rob, robbed."
    ],
    [
      "Ezekiel", 39, "39:11–20",
      "Gog's dead will be buried for seven months in a named valley, and birds and beasts will consume the defeated armies.",
      "Future",
      "Future or apocalyptic fulfillment disputed",
      "Revelation 19:17–21 contains a related invitation to birds after the defeat of rebellious armies. Cross-references: 39:11 → Luke 5:1, Numbers 11:34; 39:12 → Numbers 19:11, Deuteronomy 21:23; 39:13 → 1 Peter 1:7, Psalms 149:6; 39:14 → Numbers 19:11, Ezekiel 39:12; 39:15 → Luke 11:44, Ezekiel 39:11; 39:16 → Numbers 19:16, Ezekiel 39:12; 39:17 → Revelation 19:17, 1 Samuel 17:46; 39:18 → Revelation 19:17, Isaiah 34:6–7; 39:19 → Isaiah 51:20, Luke 17:8; 39:20 → Revelation 19:18, Haggai 2:22. Concordances: 39:11 → noses, hamongog, passengers; 39:12 → burying, cleanse, months; 39:13 → renown, bury, glorified; 39:14 → employment, sever, passengers; 39:15 → buriers, hamongog, passengers; 39:16 → hamonah, cleanse, thus; 39:17 → feathered, assemble, fowl; 39:18 → fatlings, bullocks, bashan; 39:19 → drunken, sacrificed, fat; 39:20 → table, chariots, horses."
    ],
    [
      "Ezekiel", 39, "39:21–29",
      "God will restore Israel, hide his face no longer and pour his Spirit upon the people.",
      "Partial / ongoing",
      "Restoration and Spirit outpouring inaugurated; complete scope future",
      "Israel returned from exile, and the Spirit was poured out in the new-covenant era. The absolute national language remains future in many interpretations. Cross-references: 39:21 → Exodus 7:4, Malachi 1:5; 39:22 → 1 John 5:20, Jeremiah 24:7; 39:23 → Leviticus 26:25, Deuteronomy 31:17–18; 39:24 → Leviticus 26:24, Deuteronomy 31:17; 39:25 → Romans 11:26, Isaiah 14:1; 39:26 → Leviticus 26:5, Deuteronomy 28:47; 39:27 → Isaiah 5:16, Leviticus 10:3; 39:28 → Romans 11:1, Deuteronomy 30:3; 39:29 → Acts 2:17, Isaiah 32:15. Concordances: 39:21 → executed, heathen, laid; 39:22 → forward, know, day; 39:23 → trespassed, captivity, hid; 39:24 → uncleanness, transgressions, hid; 39:25 → jealous, captivity, whole; 39:26 → trespasses, trespassed, safely; 39:27 → lands, sanctified, gathered; 39:28 → led, caused, captivity; 39:29 → hide, poured, face."
    ],
    [
      "Ezekiel", 40, "40:1–49",
      "Ezekiel sees a precisely measured future temple complex.",
      "Disputed",
      "Fulfillment and interpretation disputed",
      "The second temple did not match every measurement. Interpretations include a future millennial temple, an idealized restored sanctuary, the church or the final presence of God. Cross-references: 40:1 → Revelation 1:10, Exodus 12:41; 40:2 → Acts 2:17, Isaiah 2:2; 40:3 → Revelation 1:15, Isaiah 8:20; 40:4 → Matthew 10:27, Isaiah 21:10; 40:5 → Revelation 21:12, Deuteronomy 3:11; 40:6 → Jeremiah 19:2, 1 Kings 6:8; 40:7 → 1 Kings 6:5, 1 Chronicles 9:26; 40:8 → Jeremiah 31:39, 1 Chronicles 28:11; 40:9 → Ezekiel 45:19, Ezekiel 41:1; 40:10 → Ezekiel 40:21, Ezekiel 40:29; 40:11 → Ezekiel 40:9–10, Ezekiel 40:20; 40:12 → Ezekiel 40:16, Ezekiel 40:29; 40:13 → Ezekiel 40:7, Ezekiel 40:12; 40:14 → 1 Chronicles 28:6, Isaiah 62:9; 40:15 → 1 Chronicles 28:11, 1 Kings 22:10; 40:16 → 1 Corinthians 13:12, 1 Kings 6:4; 40:17 → Revelation 11:2, Exodus 27:9; 40:18 → Ezekiel 40:17, Ezekiel 42:3; 40:19 → Ezekiel 40:23, Ezekiel 40:27; 40:20 → Ezekiel 40:6, Exodus 27:9; 40:21 → Ezekiel 40:7, Ezekiel 40:10; 40:22 → Revelation 7:9, 1 Kings 6:29; 40:23 → Exodus 27:9, Ezekiel 40:19; 40:24 → Ezekiel 40:6, Ezekiel 40:20; 40:25 → 1 Corinthians 13:12, 1 Kings 7:4; 40:26 → 2 Peter 3:18, Psalms 92:12; 40:27 → Ezekiel 40:19, Ezekiel 40:23; 40:28 → Exodus 27:9, 1 Kings 6:36; 40:29 → 1 Kings 7:4, 1 Chronicles 28:11; 40:30 → Ezekiel 40:21, Ezekiel 40:25; 40:31 → Ezekiel 40:22, Ezekiel 40:26; 40:32 → Ezekiel 40:28, Ezekiel 40:35; 40:33 → 1 Kings 7:4, Ezekiel 40:21; 40:34 → Ezekiel 40:6, Ezekiel 40:16; 40:35 → Ezekiel 40:27, Ezekiel 40:32; 40:36 → 1 Kings 7:4, Ezekiel 40:7; 40:37 → Ezekiel 40:31, Ezekiel 40:34; 40:38 → Hebrews 10:22, Leviticus 1:9; 40:39 → Luke 22:30, Isaiah 53:5; 40:40 → Ezekiel 44:4, Jeremiah 19:2; 40:41 → Ezekiel 40:39, Exodus 25:23; 40:42 → Exodus 20:25, Ezekiel 40:39; 40:43 → Leviticus 1:6, Leviticus 1:8; 40:44 → Ephesians 5:19, 1 Chronicles 6:31; 40:45 → Revelation 1:6, Malachi 2:4; 40:46 → Ephesians 2:13, 1 Kings 2:35; 40:47 → Exodus 40:29, Ezekiel 40:19; 40:48 → 1 Kings 6:3, 2 Chronicles 3:4; 40:49 → Revelation 3:12, Jeremiah 52:17. Concordances: 40:1 → selfsame, fourteenth, twentieth; 40:2 → frame, visions, south; 40:3 → flax, measuring, line; 40:4 → intent, seest, hither; 40:5 → outside, measuring, reed; 40:6 → stairs, threshold, reed; 40:7 → threshold, reed, broad; 40:8 → reed, porch, measured; 40:9 → inward, porch, posts; 40:10 → eastward, posts, chambers; 40:11 → entry, thirteen, measured; 40:12 → space, cubit, chambers; 40:13 → roof, measured, chamber; 40:14 → post, posts, threescore; 40:15 → entrance, porch, inner; 40:16 → narrow, post, arches; 40:17 → pavement, outward, chambers; 40:18 → pavement, lower, length; 40:19 → forefront, lower, northward; 40:20 → outward, measured, length; 40:21 → arches, posts, chambers; 40:22 → arches, windows, looketh; 40:23 → inner, measured, court; 40:24 → arches, measures, posts; 40:25 → arches, windows, length; 40:26 → arches, palm, steps; 40:27 → inner, measured, court; 40:28 → inner, measures, measured; 40:29 → arches, windows, broad; 40:30 → arches, broad, cubits; 40:31 → arches, palm, steps; 40:32 → inner, measures, measured; 40:33 → arches, windows, broad; 40:34 → arches, outward, palm; 40:35 → measures, measured, north; 40:36 → arches, windows, posts; 40:37 → palm, steps, posts; 40:38 → entries, posts, washed; 40:39 → porch, tables, thereon; 40:40 → entry, porch, tables; 40:41 → whereupon, tables, sacrifices; 40:42 → hewn, whereupon, cubit; 40:43 → hooks, fastened, broad; 40:44 → prospect, inner, singers; 40:45 → prospect, keepers, chamber; 40:46 → prospect, keepers, chamber; 40:47 → foursquare, broad, measured; 40:48 → post, porch, measured; 40:49 → eleven, porch, whereby."
    ],
    [
      "Ezekiel", 41, "41:1–26",
      "The vision describes the inner temple, sanctuary, chambers and ornamentation.",
      "Disputed",
      "Fulfillment and interpretation disputed",
      "No historical temple is generally considered an exact fulfillment of every feature. Cross-references: 41:1 → Ephesians 2:20, Zechariah 6:12; 41:2 → John 10:7, Exodus 26:36; 41:3 → Ezekiel 40:16, Ezekiel 41:1; 41:4 → Revelation 21:16, Exodus 26:33; 41:5 → 1 Kings 6:5, Ezekiel 41:6; 41:6 → 1 Peter 1:5, 1 Kings 6:5; 41:7 → Matthew 13:32, 1 Kings 6:8; 41:8 → Revelation 21:16, Ezekiel 40:5; 41:9 → Ezekiel 41:11, Ezekiel 42:1; 41:10 → Ezekiel 40:17, Ezekiel 42:1; 41:11 → Ezekiel 41:9, Ezekiel 42:4; 41:12 → Revelation 21:27, Ezekiel 41:13; 41:13 → Ezekiel 40:47, Ezekiel 42:2; 41:14 → Ezekiel 41:12–13, Ezekiel 41:15; 41:15 → Zechariah 3:7, Song of Solomon 1:17; 41:16 → 1 Corinthians 13:12, 1 Kings 6:4; 41:17 → Ezekiel 42:15, Ezekiel 41:15; 41:18 → Revelation 4:7, 1 Kings 6:29; 41:19 → 1 Kings 7:29, Ezekiel 1:10; 41:20 → Ezekiel 41:18, 1 Kings 6:29; 41:21 → 1 Kings 6:33, Ezekiel 40:14; 41:22 → Revelation 3:20, Malachi 1:7; 41:23 → 1 Kings 6:31, 2 Chronicles 4:22; 41:24 → 1 Kings 6:23, 2 Chronicles 4:22; 41:25 → Ezekiel 41:18, 1 Kings 7:6; 41:26 → 1 Kings 7:4, Ezekiel 40:16. Concordances: 41:1 → broad, posts, measured; 41:2 → measured, sides, length; 41:3 → post, inward, measured; 41:4 → measured, length, breadth; 41:5 → measured, chamber, breadth; 41:6 → chambers, order, entered; 41:7 → enlarging, winding, lowest; 41:8 → reed, foundations, height; 41:9 → thickness, chamber, chambers; 41:10 → wideness, chambers, cubits; 41:11 → chambers, doors, breadth; 41:12 → ninety, separate, broad; 41:13 → separate, building, measured; 41:14 → separate, breadth, cubits; 41:15 → porches, galleries, separate; 41:16 → galleries, cieled, stories; 41:17 → inner, measure, wall; 41:18 → cherub, palm, cherubims; 41:19 → palm, lion, tree; 41:20 → palm, cherubims, trees; 41:21 → squared, appearance, posts; 41:22 → corners, walls, table; 41:23 → doors, sanctuary, temple; 41:24 → apiece, leaves, turning; 41:25 → planks, palm, porch; 41:26 → planks, narrow, windows."
    ],
    [
      "Ezekiel", 42, "42:1–20",
      "Priestly chambers and a holy boundary separate the sacred complex from common space.",
      "Disputed",
      "Fulfillment and interpretation disputed",
      "Literal future-temple and symbolic holiness interpretations differ. Cross-references: 42:1 → Revelation 11:2, Ezekiel 40:2; 42:2 → Ezekiel 41:13, Genesis 6:15; 42:3 → 2 Chronicles 7:3, Song of Solomon 1:17; 42:4 → Matthew 7:14, Luke 13:24; 42:5 → Ezekiel 41:7, Ezekiel 40:7; 42:6 → 1 Kings 6:8, Ezekiel 41:6; 42:7 → Ezekiel 42:10, Ezekiel 42:12; 42:8 → Ezekiel 41:13, Exodus 27:18; 42:9 → Ezekiel 44:5, Ezekiel 46:19; 42:10 → Ezekiel 40:17, Ezekiel 41:12; 42:11 → Ezekiel 42:4, Numbers 34:9; 42:12 → Ephesians 2:21, Ezekiel 42:7; 42:13 → Exodus 29:31, Leviticus 2:3; 42:14 → Romans 3:22, Isaiah 61:10; 42:15 → 2 Chronicles 4:9, Ezekiel 40:5–6; 42:16 → Revelation 11:1, Zechariah 2:1; 42:17 → Ezekiel 42:15–16, Ezekiel 45:2; 42:18 → Ezekiel 42:16–17, Ezekiel 42:19–20; 42:19 → Exodus 27:9, Ezekiel 42:16; 42:20 → 2 Corinthians 6:17, Isaiah 25:1. Concordances: 42:1 → separate, building, utter; 42:2 → length, breadth, north; 42:3 → gallery, stories, pavement; 42:4 → inward, cubit, chambers; 42:5 → shorter, middlemost, galleries; 42:6 → middlemost, stories, straitened; 42:7 → forepart, utter, chambers; 42:8 → utter, chambers, length; 42:9 → entry, utter, chambers; 42:10 → thickness, separate, building; 42:11 → fashions, goings, appearance; 42:12 → directly, entereth, chambers; 42:13 → approach, separate, chambers; 42:14 → approach, utter, garments; 42:15 → prospect, measuring, inner; 42:16 → measuring, reeds, reed; 42:17 → measuring, reeds, reed; 42:18 → measuring, reeds, reed; 42:19 → measuring, reeds, reed; 42:20 → reeds, separation, broad."
    ],
    [
      "Ezekiel", 43, "43:1–12",
      "The glory of the LORD will return from the east and dwell permanently among a purified Israel.",
      "Partial / ongoing",
      "Divine-presence fulfillment inaugurated; complete visible fulfillment disputed",
      "God's presence returned to the post-exilic community in a limited sense, and the New Testament presents Christ and the Spirit as God's dwelling. The visible temple setting remains debated. Cross-references: 43:1 → Ezekiel 40:6, Ezekiel 42:15; 43:2 → John 12:41, Isaiah 60:1; 43:3 → Revelation 11:3, Jeremiah 1:10; 43:4 → Exodus 40:34–35, Isaiah 60:1; 43:5 → Acts 8:39, Exodus 40:34; 43:6 → Revelation 16:1, Isaiah 66:6; 43:7 → Matthew 28:20, Exodus 25:8; 43:8 → 2 Kings 16:14, 2 Chronicles 33:4; 43:9 → 2 Corinthians 6:16, Exodus 29:45; 43:10 → Romans 6:21, Exodus 25:40; 43:11 → Matthew 28:20, Hebrews 8:5; 43:12 → Revelation 21:27, Joel 3:17. Concordances: 43:1 → looketh, afterward, east; 43:2 → shined, noise, east; 43:3 → chebar, visions, appearance; 43:4 → prospect, east, gate; 43:5 → inner, court, filled; 43:6 → speaking, stood, heard; 43:7 → soles, carcases, whoredom; 43:8 → setting, thresholds, post; 43:9 → carcases, whoredom, far; 43:10 → pattern, iniquities, measure; 43:11 → comings, forms, fashion; 43:12 → limit, top, mountain."
    ],
    [
      "Ezekiel", 43, "43:13–27",
      "A specified altar will be consecrated through seven days of sacrifices.",
      "Disputed",
      "Future literal or symbolic fulfillment disputed",
      "The relationship of these sacrifices to Christ's once-for-all sacrifice is interpreted differently among Christian traditions. Cross-references: 43:13 → Exodus 27:1, 2 Chronicles 4:1; 43:14 → Ezekiel 45:9, Ezekiel 45:19; 43:15 → Isaiah 29:1, Exodus 27:1–2; 43:16 → Isaiah 29:1, Exodus 27:1; 43:17 → Exodus 20:26, 1 Kings 6:8; 43:18 → Hebrews 9:13, Exodus 40:29; 43:19 → Hebrews 7:27, 1 Samuel 2:35; 43:20 → Hebrews 9:21, Exodus 29:12; 43:21 → Hebrews 13:11, Exodus 29:14; 43:22 → 1 Peter 1:19, Isaiah 53:6; 43:23 → Exodus 29:1, Mark 1:44; 43:24 → Matthew 5:13, Leviticus 2:13; 43:25 → Exodus 29:35, Leviticus 8:33; 43:26 → Exodus 29:24, Leviticus 8:33–34; 43:27 → 1 Peter 2:5, Job 42:8. Concordances: 43:13 → span, higher, bottom; 43:14 → lesser, settle, lower; 43:15 → upward, horns, cubits; 43:16 → squares, square, broad; 43:17 → squares, settle, stairs; 43:18 → ordinances, sprinkle, thereon; 43:19 → approach, zadok, bullock; 43:20 → settle, purge, cleanse; 43:21 → bullock, appointed, burn; 43:22 → cleanse, kid, blemish; 43:23 → cleansing, blemish, ram; 43:24 → salt, offer, burnt; 43:25 → goat, blemish, prepare; 43:26 → purify, consecrate, purge; 43:27 → expired, accept, eighth."
    ],
    [
      "Ezekiel", 44, "44:1–31",
      "The eastern gate remains shut, the prince uses it in a restricted manner and Zadokite priests perform sanctuary duties.",
      "Disputed",
      "Future-temple and symbolic interpretations disputed",
      "No generally accepted historical fulfillment corresponds exactly with the entire arrangement. Cross-references: 44:1 → Acts 21:28, 2 Chronicles 4:9; 44:2 → Exodus 24:10, Isaiah 6:1; 44:3 → Revelation 3:20, Isaiah 23:18; 44:4 → Revelation 1:17, Haggai 2:7; 44:5 → Matthew 28:20, Exodus 9:21; 44:6 → 1 Peter 4:3, Ezekiel 2:5; 44:7 → John 6:52, Leviticus 26:15; 44:8 → 1 Timothy 6:13, Leviticus 22:2; 44:9 → Mark 16:16, Joel 3:17; 44:10 → 1 Timothy 5:22, Isaiah 53:11; 44:11 → Numbers 3:5, 1 Chronicles 26:1; 44:12 → Revelation 10:5, Deuteronomy 32:40; 44:13 → Numbers 18:3, 2 Kings 23:9; 44:14 → Numbers 18:4, 1 Chronicles 23:28; 44:15 → Revelation 2:1, 1 Samuel 2:35; 44:16 → Revelation 1:6, Deuteronomy 33:8; 44:17 → Revelation 4:4, Exodus 28:39; 44:18 → 1 Corinthians 11:4, Isaiah 3:20; 44:19 → Matthew 23:17, Exodus 29:37; 44:20 → 1 Corinthians 11:14, Leviticus 21:5; 44:21 → Luke 1:15, Leviticus 10:9; 44:22 → 1 Timothy 3:2, Leviticus 21:7; 44:23 → 2 Timothy 2:24, Deuteronomy 33:10; 44:24 → 1 Timothy 3:15, Isaiah 58:13; 44:25 → 1 Thessalonians 4:13, Leviticus 21:1; 44:26 → Hebrews 9:13, Numbers 6:10; 44:27 → Hebrews 7:26, Leviticus 4:3; 44:28 → 1 Peter 5:2, Numbers 18:20; 44:29 → 1 Corinthians 9:13, Leviticus 2:3; 44:30 → James 1:18, Exodus 13:12; 44:31 → Romans 14:20, Exodus 22:31. Concordances: 44:1 → outward, looketh, shut; 44:2 → shut, entered, opened; 44:3 → porch, prince, sit; 44:4 → north, looked, filled; 44:5 → laws, ordinances, mark; 44:6 → suffice, rebellious, abominations; 44:7 → pollute, uncircumcised, abominations; 44:8 → keepers, charge, sanctuary; 44:9 → uncircumcised, stranger, sanctuary; 44:10 → astray, idols, far; 44:11 → ministering, ministers, charge; 44:12 → ministered, caused, idols; 44:13 → office, abominations, committed; 44:14 → keepers, charge, service; 44:15 → astray, zadok, charge; 44:16 → table, charge, minister; 44:17 → whiles, wool, inner; 44:18 → sweat, breeches, bonnets; 44:19 → ministered, utter, chambers; 44:20 → poll, shave, locks; 44:21 → inner, court, enter; 44:22 → maidens, widow, wives; 44:23 → difference, discern, profane; 44:24 → assemblies, controversy, hallow; 44:25 → defile, person, sister; 44:26 → reckon, cleansed, seven; 44:27 → inner, minister, court; 44:28 → possession, inheritance, give; 44:29 → theirs, dedicated, trespass; 44:30 → oblations, dough, sort; 44:31 → torn, fowl, itself."
    ],
    [
      "Ezekiel", 45, "45:1–25",
      "The restored land will include a holy district, sanctuary, city and prince's portion with regulated offerings and feasts.",
      "Disputed",
      "Fulfillment disputed",
      "Some expect a literal future administration; others understand it as an idealized picture of holy and just worship. Cross-references: 45:1 → Joshua 13:6, Zechariah 14:20; 45:2 → Ezekiel 27:28, Ezekiel 42:15–16; 45:3 → 1 Kings 6:16, Ezekiel 48:10; 45:4 → Numbers 16:5, Ezekiel 40:45; 45:5 → 1 Corinthians 9:13, Numbers 35:2; 45:6 → Ezekiel 48:15, Ezekiel 48:30; 45:7 → Luke 1:32, Psalms 2:8; 45:8 → James 5:1, Isaiah 11:3; 45:9 → Luke 3:14, Jeremiah 22:3; 45:10 → Isaiah 5:10, Amos 8:4; 45:11 → Exodus 16:36, Isaiah 5:10; 45:12 → Exodus 30:13–14, Leviticus 27:25; 45:13 → Ezekiel 45:11–14, Ezekiel 45:16; 45:14 → 1 Kings 7:26, Ezra 7:22; 45:15 → Romans 5:10, Daniel 9:24; 45:16 → Isaiah 16:1, Exodus 30:14; 45:17 → John 6:51, Psalms 22:15; 45:18 → Matthew 6:33, Exodus 12:2; 45:19 → Leviticus 16:16, Ezekiel 43:14; 45:20 → Romans 16:18, Leviticus 4:27; 45:21 → 1 Corinthians 5:7, Exodus 12:1–2; 45:22 → Matthew 20:28, Leviticus 4:13–14; 45:23 → Hebrews 10:8, Job 42:8; 45:24 → Numbers 28:12, Ezekiel 46:5; 45:25 → John 7:37, Zechariah 14:16. Concordances: 45:1 → reeds, oblation, borders; 45:2 → square, suburbs, length; 45:3 → measure, length, breadth; 45:4 → ministers, portion, minister; 45:5 → ministers, chambers, length; 45:6 → oblation, broad, appoint; 45:7 → portions, westward, oblation; 45:8 → oppress, possession, tribes; 45:9 → exactions, suffice, justice; 45:10 → bath, balances, ephah; 45:11 → bath, homer, contain; 45:12 → maneh, gerahs, fifteen; 45:13 → homer, oblation, ephah; 45:14 → cor, bath, homer; 45:15 → reconciliation, pastures, flock; 45:16 → oblation, prince, give; 45:17 → solemnities, reconciliation, moons; 45:18 → cleanse, blemish, bullock; 45:19 → settle, inner, corners; 45:20 → erreth, reconcile, simple; 45:21 → fourteenth, unleavened, passover; 45:22 → prepare, bullock, prince; 45:23 → kid, bullocks, blemish; 45:24 → hin, ephah, prepare; 45:25 → fifteenth, feast, seventh."
    ],
    [
      "Ezekiel", 46, "46:1–24",
      "The prince and people will follow specified Sabbath, new-moon, festival and inheritance regulations.",
      "Disputed",
      "Fulfillment disputed",
      "The system differs in some respects from Mosaic arrangements and has not been fully reproduced historically. Cross-references: 46:1 → Hebrews 4:9, Genesis 3:19; 46:2 → Matthew 26:39, 1 Kings 8:22; 46:3 → Hebrews 10:19, Psalms 96:8; 46:4 → Numbers 28:9–10, Ezekiel 45:17; 46:5 → Leviticus 14:21, Numbers 6:21; 46:6 → Numbers 28:11, Ezekiel 46:1; 46:7 → Ezekiel 45:24, Ezekiel 46:5; 46:8 → Colossians 1:18, Ezekiel 44:1; 46:9 → Philippians 3:13, Exodus 23:14; 46:10 → Matthew 18:20, 2 Samuel 6:14; 46:11 → Leviticus 23:1, Numbers 15:1; 46:12 → Romans 12:1, Leviticus 1:3; 46:13 → John 1:29, Isaiah 50:4; 46:14 → Numbers 28:5, Daniel 8:11; 46:15 → Hebrews 7:27, Exodus 29:38; 46:16 → Matthew 25:34, Genesis 25:5; 46:17 → Matthew 25:14, Leviticus 25:10; 46:18 → John 10:28, 1 Kings 21:19; 46:19 → Ezekiel 40:44, Ezekiel 42:9; 46:20 → Exodus 29:31, Leviticus 2:1; 46:21 → Ezekiel 40:17, Ezekiel 10:5; 46:22 → Ezekiel 46:21, Ezekiel 46:23–24; 46:23 → Ezekiel 46:22, Ezekiel 46:24; 46:24 → Matthew 24:45, 1 Peter 5:2. Concordances: 46:1 → working, looketh, inner; 46:2 → post, threshold, porch; 46:3 → moons, sabbaths, worship; 46:4 → blemish, lambs, ram; 46:5 → hin, ephah, lambs; 46:6 → moon, blemish, lambs; 46:7 → attain, hin, ephah; 46:8 → porch, prince, enter; 46:9 → entereth, solemn, feasts; 46:10 → prince, midst, forth; 46:11 → solemnities, hin, ephah; 46:12 → voluntarily, voluntary, looketh; 46:13 → blemish, daily, prepare; 46:14 → temper, hin, perpetual; 46:15 → continual, prepare, lamb; 46:16 → gift, possession, prince; 46:17 → liberty, gift, prince; 46:18 → oppression, thrust, scattered; 46:19 → entry, westward, sides; 46:20 → bake, boil, utter; 46:21 → corner, corners, utter; 46:22 → courts, broad, corners; 46:23 → boiling, row, rows; 46:24 → boil, ministers, places."
    ],
    [
      "Ezekiel", 47, "47:1–12",
      "A life-giving river will flow from the temple, heal the waters and produce abundant trees and food.",
      "Future",
      "Future literal or symbolic fulfillment disputed",
      "Revelation 22:1–2 uses closely related river-and-tree imagery for the final holy city. Cross-references: 47:1 → John 7:37, Isaiah 2:3; 47:2 → Ezekiel 44:2, Ezekiel 44:4; 47:3 → Luke 24:49, Zechariah 2:1; 47:4 → Acts 19:10, Romans 15:19; 47:5 → Matthew 13:31, Isaiah 11:9; 47:6 → Matthew 13:51, Jeremiah 1:11; 47:7 → Revelation 22:2, Genesis 2:9; 47:8 → Matthew 13:15, Joshua 3:16; 47:9 → John 3:16, Isaiah 12:3; 47:10 → Matthew 4:19, Numbers 34:6; 47:11 → Mark 9:48, Deuteronomy 29:23; 47:12 → Revelation 22:2, Isaiah 1:6. Concordances: 47:1 → issued, forefront, threshold; 47:2 → northward, looketh, eastward; 47:3 → ankles, line, eastward; 47:4 → knees, measured, loins; 47:5 → swim, measured, risen; 47:6 → brink, caused, river; 47:7 → bank, trees, river; 47:8 → issue, desert, healed; 47:9 → moveth, whithersoever, fish; 47:10 → eneglaim, engedi, fishers; 47:11 → marishes, miry, salt; 47:12 → medicine, fade, issued."
    ],
    [
      "Ezekiel", 47, "47:13–23",
      "Israel's tribes and resident foreigners will receive a newly defined inheritance in the land.",
      "Future",
      "Future or idealized fulfillment disputed",
      "No historical distribution exactly matches the vision. Interpretations differ between literal territorial and symbolic covenant readings. Cross-references: 47:13 → Genesis 49:26, Numbers 34:12; 47:14 → Genesis 12:7, Exodus 6:8; 47:15 → Numbers 34:8, Ezekiel 48:1; 47:16 → Acts 9:2, Numbers 34:8; 47:17 → Numbers 34:9, Ezekiel 48:1; 47:18 → Joel 2:20, Genesis 13:10; 47:19 → Numbers 34:5, Deuteronomy 33:8; 47:20 → Numbers 34:6, Ezekiel 48:1; 47:21 → Ezekiel 45:1, Ezekiel 48:29; 47:22 → Romans 10:12, Isaiah 14:1; 47:23 → Leviticus 19:34, Ezekiel 47:22. Concordances: 47:13 → portions, whereby, inherit; 47:14 → inherit, lifted, inheritance; 47:15 → hethlon, zedad, north; 47:16 → berothah, sibraim, hazarhatticon; 47:17 → hazarenan, northward, hamath; 47:18 → hauran, damascus, measure; 47:19 → kadesh, southward, tamar; 47:20 → hamath, west, border; 47:21 → divide, tribes, according; 47:22 → beget, sojourn, divide; 47:23 → sojourneth, stranger, tribe."
    ],
    [
      "Ezekiel", 48, "48:1–35",
      "The tribes, sanctuary and city will receive ordered allotments, and the city's name will be THE LORD IS THERE.",
      "Future",
      "Final or millennial fulfillment disputed",
      "The arrangement has not been historically implemented. Many connect its conclusion with God's final dwelling among his people in Revelation 21–22. Cross-references: 48:1 → Revelation 7:4, Numbers 34:7; 48:2 → Genesis 30:12, Joshua 19:24; 48:3 → Genesis 30:7, Joshua 19:32; 48:4 → Genesis 41:51, Joshua 13:29; 48:5 → Joshua 16:1, Joshua 16:8–9; 48:6 → Genesis 49:3, Joshua 13:15; 48:7 → Joshua 19:9, Genesis 29:35; 48:8 → 2 Corinthians 6:16, Isaiah 12:6; 48:9 → Joshua 21:2, Ezekiel 44:28; 48:10 → Matthew 10:10, Numbers 35:1; 48:11 → Matthew 24:45, 2 Timothy 4:7; 48:12 → Leviticus 27:21, Ezekiel 45:4; 48:13 → Luke 10:7, Exodus 23:19; 48:14 → Malachi 3:8, Exodus 22:29; 48:15 → 1 Timothy 3:15, Ezekiel 22:26; 48:16 → Revelation 21:16, Ezekiel 48:30; 48:17 → Numbers 35:4–5, Ezekiel 48:15–16; 48:18 → Joshua 9:27, Ezra 2:43; 48:19 → 1 Kings 4:7, Nehemiah 11:1; 48:20 → Revelation 21:16, Hebrews 12:17; 48:21 → Hosea 1:11, Ezekiel 34:23; 48:22 → Numbers 35:2, Ezekiel 48:21; 48:23 → Genesis 35:16, Joshua 18:11; 48:24 → Genesis 49:5, Joshua 19:1; 48:25 → Genesis 30:14, Joshua 19:17; 48:26 → Genesis 30:19, Joshua 19:10; 48:27 → Genesis 30:10, Joshua 13:24; 48:28 → Genesis 15:18, Numbers 34:5; 48:29 → Numbers 34:2, Joshua 13:1; 48:30 → Revelation 21:16, Genesis 35:23; 48:31 → Revelation 21:12–13, Isaiah 26:1; 48:32 → Ezekiel 48:30, Joshua 18:20; 48:33 → Ezekiel 48:31–32, Revelation 21:12–13; 48:34 → Ezekiel 48:31–33, Revelation 21:12–13; 48:35 → Revelation 21:3, Numbers 23:21. Concordances: 48:1 → hethlon, hazarenan, northward; 48:2 → asher, dan, west; 48:3 → asher, naphtali, west; 48:4 → naphtali, west, portion; 48:5 → west, portion, border; 48:6 → west, reuben, portion; 48:7 → west, reuben, portion; 48:8 → reeds, parts, west; 48:9 → oblation, length, breadth; 48:10 → oblation, west, length; 48:11 → astray, zadok, sanctified; 48:12 → oblation, border, most; 48:13 → length, breadth, border; 48:14 → alienate, exchange, firstfruits; 48:15 → profane, dwelling, suburbs; 48:16 → measures, west, north; 48:17 → west, suburbs, north; 48:18 → westward, oblation, residue; 48:19 → tribes, serve, city; 48:20 → foursquare, oblation, possession; 48:21 → portions, westward, oblation; 48:22 → possession, prince, border; 48:23 → west, portion, tribes; 48:24 → simeon, west, portion; 48:25 → issachar, simeon, west; 48:26 → issachar, zebulun, west; 48:27 → zebulun, west, gad; 48:28 → kadesh, southward, tamar; 48:29 → portions, divide, lot; 48:30 → goings, measures, north; 48:31 → northward, levi, reuben; 48:32 → dan, gates, east; 48:33 → measures, issachar, zebulun; 48:34 → asher, naphtali, west; 48:35 → eighteen, measures, round."
    ],
    [
      "Daniel", 2, "2:31–38",
      "Nebuchadnezzar is the golden head of a great statue representing a sequence of earthly kingdoms.",
      "Fulfilled",
      "Babylonian identification explicitly fulfilled",
      "Daniel directly identifies Nebuchadnezzar and Babylon as the head of gold. Cross-references: 2:31 → Matthew 4:8, Isaiah 13:11; 2:32 → Revelation 17:4, Isaiah 14:4; 2:33 → Daniel 2:40–41, Daniel 7:7; 2:34 → Matthew 16:18, Psalms 2:8; 2:35 → 1 Corinthians 15:25, Psalms 1:4; 2:36 → Genesis 40:12, Daniel 2:31; 2:37 → Revelation 1:5, Isaiah 10:8; 2:38 → Jeremiah 27:5–6, Psalms 50:10. Concordances: 2:31 → sawest, brightness, form; 2:32 → thighs, breast, arms; 2:33 → legs, clay, iron; 2:34 → sawest, clay, brake; 2:35 → threshingfloors, chaff, summer; 2:36 → interpretation, dream, tell; 2:37 → strength, power, kings; 2:38 → wheresoever, fowls, ruler."
    ],
    [
      "Daniel", 2, "2:39–43",
      "Babylon will be followed by inferior kingdoms symbolized by silver, brass, iron and divided iron mixed with clay.",
      "Partial / ongoing",
      "Historical fulfillment broadly recognized; exact identification debated",
      "Traditional interpretation identifies Medo-Persia, Greece and Rome. Other schemes differ concerning the fourth kingdom and final divided stage. Cross-references: 2:39 → Isaiah 44:28, Zechariah 6:3; 2:40 → John 11:48, Amos 1:3; 2:41 → Revelation 12:3, Daniel 2:33; 2:42 → Revelation 13:1, Daniel 7:24; 2:43 → Daniel 2:33, Daniel 2:41–42. Concordances: 2:39 → inferior, rule, brass; 2:40 → subdueth, bruise, breaketh; 2:41 → potters, miry, toes; 2:42 → partly, toes, clay; 2:43 → mingle, miry, mixed."
    ],
    [
      "Daniel", 2, "2:44–45",
      "During the period represented by the kingdoms, God will establish an indestructible kingdom that ultimately replaces all human empires.",
      "Partial / ongoing",
      "Messianic kingdom inaugurated; complete visible triumph future",
      "Jesus proclaimed God's kingdom, and Christianity understands Christ as the stone. Human kingdoms have not yet been completely removed. Cross-references: 2:44 → Matthew 3:2, Genesis 49:10; 2:45 → Matthew 24:35, Genesis 41:26. Concordances: 2:44 → consume, kingdoms, never; 2:45 → hereafter, sawest, clay."
    ],
    [
      "Daniel", 4, "4:10–17",
      "Nebuchadnezzar's tree will be cut down, and he will live like an animal for seven times until he recognizes God's sovereignty.",
      "Fulfilled",
      "Fulfilled",
      "Daniel 4:28–37 records Nebuchadnezzar's humiliation and restoration after the appointed period. Cross-references: 4:10 → Isaiah 10:33, Ezekiel 31:3; 4:11 → Matthew 11:23, Deuteronomy 9:1; 4:12 → Matthew 13:32, Jeremiah 27:6; 4:13 → Matthew 25:31, Zechariah 14:5; 4:14 → Matthew 3:10, Jeremiah 27:5; 4:15 → Ezekiel 29:14, Job 14:7; 4:16 → Hebrews 1:11, Isaiah 6:10; 4:17 → Revelation 4:8, Exodus 9:16. Concordances: 4:10 → visions, height, bed; 4:11 → reached, grew, height; 4:12 → leaves, boughs, fed; 4:13 → watcher, visions, bed; 4:14 → hew, leaves, aloud; 4:15 → stump, wet, band; 4:16 → changed, times, beast; 4:17 → watchers, basest, demand."
    ],
    [
      "Daniel", 4, "4:24–27",
      "Daniel interprets the tree dream as judgment upon Nebuchadnezzar and urges repentance that might lengthen his tranquility.",
      "Conditional",
      "Judgment fulfilled after warning",
      "Twelve months later Nebuchadnezzar boasted and immediately experienced the announced humiliation. Cross-references: 4:24 → Psalms 2:7, Isaiah 14:24; 4:25 → Mark 5:3, Psalms 75:7; 4:26 → Matthew 21:20, Luke 15:18; 4:27 → Matthew 3:8, Deuteronomy 8:17. Concordances: 4:24 → interpretation, decree, most; 4:25 → wet, ruleth, whomsoever; 4:26 → stump, roots, whereas; 4:27 → lengthening, tranquillity, shewing."
    ],
    [
      "Daniel", 4, "4:34–37",
      "Nebuchadnezzar's reason and kingdom will be restored when he acknowledges heaven's rule.",
      "Fulfilled",
      "Fulfilled",
      "His understanding returned, and he was restored to royal authority. Cross-references: 4:34 → Luke 1:33, Isaiah 2:11; 4:35 → Acts 4:28, Isaiah 14:24; 4:36 → Matthew 6:33, 1 Samuel 2:30; 4:37 → James 4:6, Exodus 8:4. Concordances: 4:34 → honoured, praised, dominion; 4:35 → reputed, stay, doest; 4:36 → added, counsellors, brightness; 4:37 → extol, abase, pride."
    ],
    [
      "Daniel", 5, "5:24–28",
      "Belshazzar's kingdom has been numbered, weighed and divided between the Medes and Persians.",
      "Fulfilled",
      "Fulfilled immediately",
      "Belshazzar was killed that night, and the Medo-Persian power received the kingdom. Cross-references: 5:24 → Daniel 5:5, Jeremiah 51:8; 5:25 → Luke 1:51, 1 Samuel 28:19; 5:26 → Acts 15:18, Isaiah 13:1; 5:27 → Matthew 22:11, Ezekiel 22:18; 5:28 → Isaiah 13:17, Jeremiah 25:13. Concordances: 5:24 → writing, part, written; 5:25 → upharsin, mene, tekel; 5:26 → mene, interpretation, finished; 5:27 → tekel, wanting, balances; 5:28 → peres, persians, medes."
    ],
    [
      "Daniel", 7, "7:1–8, 17",
      "Four great beasts represent four kingdoms that will arise from the earth.",
      "Partial / ongoing",
      "Historical fulfillment broadly recognized; identifications disputed",
      "Traditional interpretation connects the beasts with Babylon, Medo-Persia, Greece and Rome. Alternative interpretations exist. Cross-references: 7:1 → Acts 2:17, Isaiah 8:1; 7:2 → Revelation 7:1, Isaiah 17:12; 7:3 → Revelation 13:1, Zechariah 6:1; 7:4 → Matthew 24:28, Deuteronomy 28:49; 7:5 → Isaiah 13:17–18, Jeremiah 50:21; 7:6 → Revelation 13:2, Ezekiel 17:3; 7:7 → Revelation 12:3, Zechariah 2:1; 7:8 → 2 Thessalonians 2:4, 1 Samuel 2:3; 7:17 → Revelation 13:1, Psalms 17:14. Concordances: 7:1 → belshazzar, sum, matters; 7:2 → strove, winds, daniel; 7:3 → diverse, beasts, four; 7:4 → plucked, eagle, beheld; 7:5 → ribs, teeth, itself; 7:6 → leopard, fowl, beheld; 7:7 → diverse, dreadful, stamped; 7:8 → considered, roots, plucked; 7:17 → beasts, arise, four."
    ],
    [
      "Daniel", 7, "7:8, 19–25",
      "A little horn will arise from the fourth kingdom, speak against God, persecute the saints and attempt to change times and laws.",
      "Disputed",
      "Historical, papal and future-antichrist interpretations differ",
      "Preterist readings often relate it to Antiochus or Roman power; historicist readings to later ecclesiastical power; futurist readings to a final Antichrist. Cross-references: 7:8 → 2 Thessalonians 2:4, 1 Samuel 2:3; 7:19 → Daniel 2:40, Daniel 7:7; 7:20 → Daniel 7:8, Daniel 7:11; 7:21 → Revelation 11:7, Daniel 8:9; 7:22 → Matthew 19:28, Psalms 149:5; 7:23 → Luke 2:1, Daniel 2:40; 7:24 → 2 Thessalonians 2:3, 1 Timothy 4:1; 7:25 → 2 Thessalonians 2:4, Isaiah 37:23. Concordances: 7:8 → considered, roots, plucked; 7:19 → diverse, dreadful, nails; 7:20 → stout, fellows, horn; 7:21 → horn, prevailed, beheld; 7:22 → ancient, possessed, saints; 7:23 → diverse, tread, kingdoms; 7:24 → diverse, subdue, horns; 7:25 → dividing, wear, laws."
    ],
    [
      "Daniel", 7, "7:9–12",
      "The Ancient of days will convene judgment, destroy the arrogant beast and remove the other beasts' dominion.",
      "Future",
      "Historical judgments foreshadow final judgment",
      "Earthly empires have fallen, but the universal heavenly court and final destruction of rebellion remain future in most interpretations. Cross-references: 7:9 → Acts 2:30, 1 Kings 22:19; 7:10 → Matthew 25:31, 1 Kings 22:19; 7:11 → 2 Thessalonians 2:8, Jude 1:16; 7:12 → Daniel 7:4, Daniel 8:7. Concordances: 7:9 → thrones, wool, fiery; 7:10 → issued, books, stream; 7:11 → flame, horn, beheld; 7:12 → prolonged, lives, dominion."
    ],
    [
      "Daniel", 7, "7:13–14",
      "One like the Son of man will come with the clouds, receive everlasting dominion and be served by all peoples and nations.",
      "Partial / ongoing",
      "Fulfilled in Christ's exaltation; universal public rule future",
      "Jesus repeatedly used “Son of man” and applied cloud-coming language to himself. His heavenly authority is established, but universal visible submission remains future. Cross-references: 7:13 → Matthew 13:41, Psalms 2:8; 7:14 → Matthew 28:18, Psalms 2:6. Concordances: 7:13 → visions, ancient, clouds; 7:14 → languages, dominion, everlasting."
    ],
    [
      "Daniel", 7, "7:18, 26–27",
      "After judgment, the saints of the Most High will receive and possess the everlasting kingdom.",
      "Future",
      "Kingdom participation inaugurated; complete possession future",
      "Believers presently share Christ's kingdom spiritually. Revelation 20–22 portrays their future reign and final inheritance. Cross-references: 7:18 → 2 Timothy 2:11, Psalms 45:16; 7:26 → 2 Thessalonians 2:8, Revelation 11:13; 7:27 → Luke 1:33, Psalms 2:6. Concordances: 7:18 → saints, possess, most; 7:26 → consume, dominion, sit; 7:27 → dominions, greatness, dominion."
    ],
    [
      "Daniel", 8, "8:3–4, 20",
      "The two-horned ram represents the kings of Media and Persia and will expand westward, northward and southward.",
      "Fulfilled",
      "Fulfilled",
      "The Medo-Persian Empire expanded extensively in the stated directions. Cross-references: 8:3 → Isaiah 13:17, Jeremiah 51:11; 8:4 → Deuteronomy 33:17, Isaiah 10:13; 8:20 → Daniel 2:39, Daniel 5:28. Concordances: 8:3 → higher, horns, last; 8:4 → pushing, southward, northward; 8:20 → media, sawest, persia."
    ],
    [
      "Daniel", 8, "8:5–8, 21–22",
      "The male goat represents Greece; its first great king will conquer Persia, after which his kingdom will divide into four parts.",
      "Fulfilled",
      "Fulfilled through Alexander and his successors",
      "Alexander the Great conquered Persia and died without establishing a lasting hereditary succession. His empire was divided among major successor kingdoms. Cross-references: 8:5 → Daniel 2:32, Daniel 2:39; 8:6 → Daniel 8:3–5, Daniel 8:20–21; 8:7 → Leviticus 26:37, Joshua 8:20; 8:8 → Matthew 24:31, Deuteronomy 31:20; 8:21 → Zechariah 9:13, Daniel 2:39; 8:22 → Daniel 7:7, Daniel 8:3. Concordances: 8:5 → considering, notable, goat; 8:6 → standing, horns, ran; 8:7 → choler, stamped, close; 8:8 → notable, winds, goat; 8:21 → grecia, rough, goat; 8:22 → whereas, kingdoms, nation."
    ],
    [
      "Daniel", 8, "8:9–14",
      "A little horn will attack the holy people, interrupt sacrifice and desecrate the sanctuary for a limited period.",
      "Fulfilled",
      "Commonly fulfilled through Antiochus IV; exact 2,300-period calculation disputed",
      "Antiochus IV persecuted the Jews and desecrated the temple, which was later cleansed in the Maccabean period. Cross-references: 8:9 → Psalms 48:2, Jeremiah 3:19; 8:10 → Revelation 12:4, Isaiah 14:13; 8:11 → Luke 21:5, 2 Kings 19:22; 8:12 → 2 Thessalonians 2:10, 1 Samuel 23:9; 8:13 → Matthew 24:15, Isaiah 6:11; 8:14 → Romans 11:26, Isaiah 1:27. Concordances: 8:9 → horn, waxed, pleasant; 8:10 → stamped, waxed, stars; 8:11 → magnified, daily, prince; 8:12 → practised, prospered, transgression; 8:13 → saint, trodden, desolation; 8:14 → cleansed, sanctuary, thousand."
    ],
    [
      "Daniel", 8, "8:23–25",
      "A fierce ruler will destroy many, oppose the Prince of princes and finally be broken without human hand.",
      "Fulfilled",
      "Fulfilled in Antiochus IV; possible final-antichrist pattern",
      "Antiochus persecuted the Jewish people and died without being overthrown in ordinary battle. Some regard him as a type of a final Antichrist. Cross-references: 8:23 → Matthew 23:32, Genesis 15:16; 8:24 → Revelation 13:3, Psalms 37:35; 8:25 → Revelation 17:14, Jeremiah 48:26. Concordances: 8:23 → sentences, transgressors, latter; 8:24 → wonderfully, practise, prosper; 8:25 → policy, craft, magnify."
    ],
    [
      "Daniel", 9, "9:2",
      "Jeremiah's seventy-year prophecy concerning Jerusalem's desolations is approaching fulfillment.",
      "Restatement",
      "Fulfilled",
      "Babylon fell, and Cyrus permitted the Jewish return and temple rebuilding. Cross-references: 9:2 → Matthew 24:15, Isaiah 6:11. Concordances: 9:2 → books, desolations, accomplish."
    ],
    [
      "Daniel", 9, "9:24",
      "Seventy weeks are determined to address transgression, sin, reconciliation, everlasting righteousness, vision and the most holy.",
      "Partial / ongoing",
      "Messianic fulfillment claimed; chronology disputed",
      "Christian interpretation connects these purposes with Christ's atoning work. Different systems calculate the seventy weeks and remaining elements differently. Cross-references: 9:24 → Matthew 1:21, Numbers 14:34. Concordances: 9:24 → reconciliation, finish, weeks."
    ],
    [
      "Daniel", 9, "9:25",
      "From a decree to restore Jerusalem until Messiah the Prince there will be seven weeks and sixty-two weeks, with the city rebuilt during troubled times.",
      "Fulfilled",
      "Messianic fulfillment claimed; starting decree and chronology disputed",
      "Jerusalem was rebuilt under Persian authority, and Christian interpreters calculate the period toward Jesus' ministry or death using different decrees and calendars. Cross-references: 9:25 → Matthew 24:15, Isaiah 9:6. Concordances: 9:25 → troublous, messiah, weeks."
    ],
    [
      "Daniel", 9, "9:26",
      "Messiah will be cut off, and afterward the city and sanctuary will be destroyed by the people of a coming prince.",
      "Fulfilled",
      "Fulfilled in Christ's death and Rome's destruction of Jerusalem",
      "Jesus was crucified, and Roman forces destroyed Jerusalem and the second temple in AD 70. Cross-references: 9:26 → Matthew 22:2, Psalms 22:15. Concordances: 9:26 → messiah, desolations, weeks."
    ],
    [
      "Daniel", 9, "9:27",
      "A covenant, cessation of sacrifice and abomination of desolation will occur during the final week.",
      "Disputed",
      "Antiochene, Roman, Messianic and future-antichrist interpretations differ",
      "Some apply the verse to Antiochus IV, some to Christ and Rome, and futurists to a final ruler who breaks a covenant midway through a future seven-year period. Cross-references: 9:27 → Matthew 24:15, Leviticus 26:14. Concordances: 9:27 → overspreading, consummation, week."
    ],
    [
      "Daniel", 10, "10:12–14",
      "The angelic messenger reveals spiritual conflict involving the princes of Persia and Greece and comes to explain what will happen to Daniel's people in later days.",
      "Introductory",
      "Introduces the prophecy of Daniel 11–12",
      "The following chapters describe Persian, Greek and later conflicts affecting the Jewish people. Cross-references: 10:12 → Matthew 28:5, Isaiah 35:4; 10:13 → 1 Peter 3:22, Ezra 4:4–5; 10:14 → 2 Timothy 3:1, Genesis 49:1. Concordances: 10:12 → chasten, daniel, understand; 10:13 → withstood, michael, persia; 10:14 → befall, latter, vision."
    ],
    [
      "Daniel", 10, "10:20–21",
      "Conflict associated with Persia will be followed by the prince of Greece.",
      "Fulfilled",
      "Fulfilled historically",
      "Persian domination was followed by the Greek conquests of Alexander. Cross-references: 10:20 → Acts 12:23, Isaiah 37:36; 10:21 → Acts 15:15, Isaiah 41:22. Concordances: 10:20 → grecia, persia, knowest; 10:21 → noted, holdeth, michael."
    ],
    [
      "Daniel", 11, "11:2",
      "Several Persian kings will arise, and a particularly wealthy fourth ruler will stir the empire against Greece.",
      "Fulfilled",
      "Commonly fulfilled in the Persian royal succession",
      "The wealthy king is commonly identified with Xerxes I, whose invasion of Greece was exceptionally large. Cross-references: 11:2 → Revelation 21:5, Ezra 4:5–7. Concordances: 11:2 → richer, grecia, realm."
    ],
    [
      "Daniel", 11, "11:3–4",
      "A mighty Greek king will arise, but his empire will be broken and divided toward the four winds rather than inherited by his descendants.",
      "Fulfilled",
      "Fulfilled through Alexander the Great",
      "Alexander's empire divided among successor rulers after his death, rather than passing intact to his children. Cross-references: 11:3 → Hebrews 2:4, Ephesians 1:11; 11:4 → Matthew 12:25, Jeremiah 12:15. Concordances: 11:3 → dominion, rule, stand; 11:4 → posterity, ruled, winds."
    ],
    [
      "Daniel", 11, "11:5–20",
      "The kings of the south and north will engage in repeated alliances, marriages, betrayals and wars.",
      "Fulfilled",
      "Fulfilled through the Ptolemaic and Seleucid kingdoms",
      "The detailed conflicts correspond closely with wars between Hellenistic Egypt and Syria following Alexander's death. Cross-references: 11:5 → Zechariah 6:6, Daniel 11:3; 11:6 → Ezekiel 30:21, Zechariah 11:16; 11:7 → Luke 12:20, Psalms 109:8; 11:8 → Exodus 12:12, 2 Samuel 5:21; 11:9 → Revelation 17:14, Zechariah 6:6; 11:10 → Isaiah 8:7, Jeremiah 46:7; 11:11 → 1 Kings 20:13, Jeremiah 27:6; 11:12 → 1 Peter 5:5, Deuteronomy 8:14; 11:13 → Daniel 4:16, Daniel 11:6; 11:14 → Acts 4:25, Revelation 17:17; 11:15 → Joshua 1:5, Jeremiah 5:10; 11:16 → Joshua 1:5, Isaiah 8:8; 11:17 → Matthew 12:30, Ezekiel 4:3; 11:18 → Matthew 7:2, Judges 1:7; 11:19 → Jeremiah 46:6, Ezekiel 26:21; 11:20 → Isaiah 60:17, Deuteronomy 15:2. Concordances: 11:5 → dominion, south, above; 11:6 → agreement, retain, join; 11:7 → estate, fortress, roots; 11:8 → continue, captives, precious; 11:9 → south, return, kingdom; 11:10 → overflow, fortress, forces; 11:11 → choler, moved, fight; 11:12 → strengthened, thousands, lifted; 11:13 → certainly, former, greater; 11:14 → robbers, exalt, establish; 11:15 → withstand, arms, fenced; 11:16 → glorious, consumed, stand; 11:17 → corrupting, upright, ones; 11:18 → behalf, isles, cease; 11:19 → fort, stumble, fall; 11:20 → raiser, taxes, estate."
    ],
    [
      "Daniel", 11, "11:21–35",
      "A contemptible northern ruler will gain power through intrigue, invade the land, desecrate the sanctuary and persecute those loyal to God.",
      "Fulfilled",
      "Fulfilled through Antiochus IV Epiphanes",
      "Antiochus seized power, intervened in Judea, prohibited Jewish worship and desecrated the temple. Jewish resistance led to the Maccabean revolt. Cross-references: 11:21 → 1 Samuel 3:13, Isaiah 32:5; 11:22 → Revelation 12:15, Isaiah 8:7; 11:23 → 2 Thessalonians 2:9, Ezekiel 17:13; 11:24 → Matthew 9:4, Ezekiel 38:10; 11:25 → Proverbs 15:18, Daniel 11:2; 11:26 → Matthew 26:23, Psalms 41:9; 11:27 → Acts 17:31, Ezekiel 17:9; 11:28 → Acts 3:25, Daniel 8:12; 11:29 → Acts 17:26, Isaiah 14:31; 11:30 → Matthew 24:10, Numbers 24:24; 11:31 → Matthew 24:15, Ezekiel 7:20; 11:32 → 2 Thessalonians 2:9, 1 Chronicles 28:9; 11:33 → Matthew 10:21, Isaiah 32:3; 11:34 → Matthew 7:15, Acts 20:29; 11:35 → Matthew 26:56, Deuteronomy 8:16. Concordances: 11:21 → flatteries, peaceably, estate; 11:22 → overflown, arms, flood; 11:23 → deceitfully, league, small; 11:24 → fattest, forecast, peaceably; 11:25 → forecast, devices, stir; 11:26 → overflow, army, feed; 11:27 → mischief, prosper, lies; 11:28 → exploits, riches, return; 11:29 → latter, former, appointed; 11:30 → intelligence, chittim, ships; 11:31 → pollute, arms, daily; 11:32 → exploits, flatteries, wickedly; 11:33 → instruct, flame, understand; 11:34 → flatteries, holpen, cleave; 11:35 → purge, try, white."
    ],
    [
      "Daniel", 11, "11:32–35",
      "People who know God will resist the persecutor, while wise teachers will suffer but purify and instruct many.",
      "Fulfilled",
      "Fulfilled in the Maccabean persecution; broader recurring application",
      "Faithful Jews resisted Antiochus and suffered martyrdom. The pattern is also applied by some to later persecution. Cross-references: 11:32 → 2 Thessalonians 2:9, 1 Chronicles 28:9; 11:33 → Matthew 10:21, Isaiah 32:3; 11:34 → Matthew 7:15, Acts 20:29; 11:35 → Matthew 26:56, Deuteronomy 8:16. Concordances: 11:32 → exploits, flatteries, wickedly; 11:33 → instruct, flame, understand; 11:34 → flatteries, holpen, cleave; 11:35 → purge, try, white."
    ],
    [
      "Daniel", 11, "11:36–39",
      "A self-exalting king will magnify himself above every god, speak against God and honor military power.",
      "Disputed",
      "Antiochus, Roman and future-antichrist interpretations differ",
      "Some continue the reference to Antiochus IV; others see a later Roman ruler or final Antichrist. Cross-references: 11:36 → John 6:38, Isaiah 10:5; 11:37 → 2 Thessalonians 2:4, Genesis 3:16; 11:38 → 1 Timothy 4:1, Isaiah 44:9; 11:39 → Revelation 18:9, Daniel 11:10. Concordances: 11:36 → magnify, marvellous, accomplished; 11:37 → magnify, regard, desire; 11:38 → estate, forces, pleasant; 11:39 → acknowledge, holds, gain."
    ],
    [
      "Daniel", 11, "11:40–45",
      "At the time of the end, the king will enter many lands, establish his position near the holy mountain and come to his end without help.",
      "Disputed",
      "Fulfillment disputed or future",
      "The details do not correspond unambiguously to Antiochus's known death, leading many interpreters to expect a future fulfillment. Cross-references: 11:40 → Revelation 9:16, Isaiah 5:28; 11:41 → Isaiah 11:13–14, Jeremiah 9:26; 11:42 → Revelation 11:8, Ezekiel 29:14; 11:43 → Exodus 11:8, Jeremiah 46:9; 11:44 → Revelation 16:12, Ezekiel 38:9; 11:45 → 2 Thessalonians 2:4, Numbers 34:5. Concordances: 11:40 → push, overflow, whirlwind; 11:41 → overthrown, glorious, countries; 11:42 → stretch, countries, escape; 11:43 → libyans, ethiopians, steps; 11:44 → tidings, fury, utterly; 11:45 → seas, tabernacles, plant."
    ],
    [
      "Daniel", 12, "12:1",
      "Michael will arise during an unparalleled time of trouble, and everyone found written in the book will be delivered.",
      "Future",
      "Historical patterns exist; final fulfillment future",
      "Antiochene persecution may foreshadow the event, while Matthew 24:21 and Revelation associate unparalleled trouble and final deliverance with the end. Cross-references: 12:1 → Matthew 24:21, Isaiah 4:3. Concordances: 12:1 → michael, standeth, since."
    ],
    [
      "Daniel", 12, "12:2–3",
      "The dead will awaken, some to everlasting life and others to shame, while the wise will shine like the stars.",
      "Future",
      "Future bodily resurrection and judgment",
      "Jesus echoes this twofold resurrection in John 5:28–29. Revelation 20 describes resurrection and final judgment. Cross-references: 12:2 → Matthew 22:29, Job 19:25; 12:3 → Matthew 13:43, Jeremiah 23:22. Concordances: 12:2 → contempt, awake, sleep; 12:3 → firmament, brightness, shine."
    ],
    [
      "Daniel", 12, "12:4",
      "Daniel's words will be sealed until the time of the end, when many will run to and fro and knowledge will increase.",
      "Disputed",
      "Interpretation disputed",
      "The verse may describe intensified study and understanding of Daniel's prophecy rather than general technological or scientific advancement. Cross-references: 12:4 → Matthew 24:14, Isaiah 8:16. Concordances: 12:4 → fro, seal, increased."
    ],
    [
      "Daniel", 12, "12:5–10",
      "The period of final oppression will last a time, times and a half, and the wise will understand while the wicked remain uncomprehending.",
      "Future",
      "Antiochene and end-time applications debated",
      "The period corresponds broadly with Antiochus's persecution and also appears in Revelation's end-time chronology. Cross-references: 12:5 → Daniel 10:4, Daniel 10:10; 12:6 → 1 Peter 1:12, Ezekiel 9:2; 12:7 → Luke 21:14, Deuteronomy 7:6; 12:8 → John 12:16, 1 Peter 1:11; 12:9 → Revelation 10:4, Isaiah 8:16; 12:10 → Mark 4:11, Isaiah 1:18. Concordances: 12:5 → bank, daniel, looked; 12:6 → wonders, clothed, linen; 12:7 → accomplished, scatter, finished; 12:8 → understood, end, heard; 12:9 → closed, sealed, daniel; 12:10 → purified, tried, wickedly."
    ],
    [
      "Daniel", 12, "12:11–12",
      "There will be 1,290 days from the removal of daily sacrifice and establishment of the abomination, with a blessing upon the one reaching 1,335 days.",
      "Disputed",
      "Chronology and fulfillment disputed",
      "Interpretations connect the periods with Antiochus IV, Roman events or a future tribulation. No calculation is universally accepted. Cross-references: 12:11 → Matthew 24:15, Exodus 29:38; 12:12 → Romans 11:15, Isaiah 30:18. Concordances: 12:11 → ninety, daily, abomination; 12:12 → waiteth, thirty, cometh."
    ],
    [
      "Daniel", 12, "12:13",
      "Daniel will rest in death and stand in his allotted inheritance at the end of the days.",
      "Future",
      "Daniel's death fulfilled; resurrection and inheritance future",
      "Daniel completed his earthly life, while his promised resurrection and final inheritance await the end. Cross-references: 12:13 → Matthew 19:28, Exodus 33:14. Concordances: 12:13 → lot, till, rest."
    ]
  ];
  /*
   * Add Pack 6 rows.
   */
  data.push(...pack6Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order through Daniel.
   */
  const pack6BookOrder = [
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
    "Daniel"
  ];
  const pack6ChapterCounts = {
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
    "Daniel": 12
  };
  const pack6NewBooks = [
    "Jeremiah",
    "Lamentations",
    "Ezekiel",
    "Daniel"
  ];
  /*
   * Add chapter rows where no separate prophecy is catalogued.
   */
  pack6NewBooks.forEach(book => {
    for (
      let chapter = 1;
      chapter <= pack6ChapterCounts[book];
      chapter++
    ) {
      const chapterHasEntry = data.some(row =>
        row.book === book &&
        Number(row.chapter) === chapter
      );
      if (!chapterHasEntry) {
        let explanation =
          "No new explicit predictive oracle is separately " +
          "catalogued in this chapter under the stated method.";
        if (book === "Jeremiah" && chapter === 52) {
          explanation =
            "This chapter principally records the historical " +
            "fulfillment of Jeremiah's earlier prophecies through " +
            "Jerusalem's fall, exile and the removal of temple vessels.";
        }
        if (book === "Lamentations") {
          explanation =
            "This chapter is primarily poetic lament, prayer or " +
            "reflection upon Jerusalem's already accomplished " +
            "destruction rather than a new predictive oracle.";
        }
        if (
          book === "Ezekiel" &&
          [1, 8, 10, 19].includes(chapter)
        ) {
          explanation =
            "This chapter principally contains a throne vision, " +
            "a vision of existing abominations, the departure of " +
            "glory or a poetic lament rather than a separately " +
            "catalogued new prediction.";
        }
        if (
          book === "Daniel" &&
          [1, 3, 6].includes(chapter)
        ) {
          explanation =
            "This chapter principally records narrative history " +
            "rather than a new divinely interpreted predictive oracle.";
        }
        data.push({
          book,
          chapter,
          passage: "—",
          prophecy: "No new explicit predictive prophecy.",
          category: "No explicit prophecy",
          status: "—",
          fulfillment: explanation
        });
      }
    }
  });
  /*
   * Ensure badge styling for Future.
   */
  if (!document.getElementById("pack6FutureStyle")) {
    const style = document.createElement("style");
    style.id = "pack6FutureStyle";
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
  const pack6CategoryOrder = [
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
  pack6CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previouslySelectedCategory &&
    pack6CategoryOrder.includes(
      previouslySelectedCategory
    )
  ) {
    categoryFilter.value = previouslySelectedCategory;
  }
  /*
   * Replace previous Book filter.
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
    pack6BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (
    pack6BookOrder.includes(previouslySelectedBook)
  ) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild chapter filter.
   */
  function rebuildPack6ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack6ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack6ChapterCounts));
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
  rebuildPack6ChapterFilter();
  /*
   * Canonical sorting.
   */
  compareRows = function(a, b) {
    const bookA = pack6BookOrder.indexOf(a.book);
    const bookB = pack6BookOrder.indexOf(b.book);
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
   * Filtering.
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
      rebuildPack6ChapterFilter();
      renderTable();
    }
  );
  /*
   * Reset support.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack6ChapterFilter();
    renderTable();
  });
  /*
   * Replace previous CSV export listener.
   */
  const currentExportButton =
    document.getElementById("exportButton");
  const replacementExportButton =
    currentExportButton.cloneNode(true);
  currentExportButton.parentNode.replaceChild(
    replacementExportButton,
    currentExportButton
  );
  function pack6CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack6CSV() {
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
          row.map(pack6CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-daniel.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack6CSV
  );
  /*
   * Update title and description.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Daniel",
    "Books 1–27: Genesis through Daniel — " +
      "book-by-book and chapter-by-chapter"
  );
  /*
   * Add interpretation note.
   */
  const notice = document.querySelector(".notice");
  if (
    notice &&
    !document.getElementById("pack6InterpretationNote")
  ) {
    const note = document.createElement("div");
    note.id = "pack6InterpretationNote";
    note.style.marginTop = "10px";
    note.innerHTML =
      "<strong>Jeremiah–Daniel note:</strong> Historical " +
      "judgments, Messianic applications and future or " +
      "apocalyptic interpretations are distinguished. " +
      "Ezekiel 38–48 and portions of Daniel 7–12 are marked " +
      "<em>future</em> or <em>disputed</em> where futurist, " +
      "preterist, historicist and idealist interpretations differ.";
    notice.appendChild(note);
  }
  renderTable();
})();
