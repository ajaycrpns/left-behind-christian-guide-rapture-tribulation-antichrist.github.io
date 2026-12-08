
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 7: Hosea through Malachi
   *
   * Requires:
   *   Base Genesis file
   *   Data Packs 2–6
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 7 requires the Genesis–Daniel tracker " +
      "with Packs 2–6 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack7Loaded === "true") {
    console.warn("Prophecy Data Pack 7 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack7Loaded = "true";
  const pack7Rows = [
    [
      "Hosea", 1, "1:4–5",
      "God will punish the house of Jehu for the bloodshed associated with Jezreel, end Israel's northern kingdom and break its military power in the valley of Jezreel.",
      "Fulfilled",
      "Fulfilled historically",
      "Jehu's dynasty ended with Zechariah in 2 Kings 15:8–12. Assyria then destroyed the northern kingdom and its military power. Cross-references: 1:4 → Matthew 1:21, 2 Kings 15:10; 1:5 → Jeremiah 49:34, Joshua 17:16. Concordances: 1:4 → avenge, jezreel, jehu; 1:5 → jezreel, bow, valley."
    ],
    [
      "Hosea", 1, "1:6",
      "The name Lo-ruhamah signifies that God will no longer continue extending covenant mercy to the northern kingdom.",
      "Fulfilled",
      "Fulfilled through Assyrian conquest",
      "Samaria fell to Assyria in 722 BC, and much of the northern population was deported. Cross-references: 1:6 → 1 Peter 2:10, Isaiah 27:11. Concordances: 1:6 → loruhamah, conceived, utterly."
    ],
    [
      "Hosea", 1, "1:7",
      "God will show mercy to Judah and save it by divine power rather than by ordinary military weapons.",
      "Fulfilled",
      "Likely fulfilled in Jerusalem's deliverance from Assyria",
      "In the days of Hezekiah, Jerusalem was delivered when the angel of the LORD struck the Assyrian army; see 2 Kings 19. Cross-references: 1:7 → Matthew 1:21, Exodus 14:13. Concordances: 1:7 → horsemen, bow, horses."
    ],
    [
      "Hosea", 1, "1:8–9",
      "The name Lo-ammi signifies a broken covenant relationship in which rebellious Israel is declared not to be God's people.",
      "Fulfilled",
      "Fulfilled covenantally through exile",
      "The northern kingdom lost its land, monarchy and organized national covenant life under Assyria. Cross-references: 1:8 → Genesis 21:8, Hosea 1:6; 1:9 → Jeremiah 15:1, 1 Peter 2:10. Concordances: 1:8 → loruhamah, weaned, conceived; 1:9 → loammi, call, name."
    ],
    [
      "Hosea", 1, "1:10–11",
      "Those called not God's people will again be called sons of the living God; Judah and Israel will be gathered under one head.",
      "Partial / ongoing",
      "Restoration inaugurated; New Testament application ongoing",
      "Some Israelites joined the post-exilic community. Romans 9:25–26 and 1 Peter 2:10 apply the restored-people language to those called through the gospel. Complete national reunification remains disputed. Cross-references: 1:10 → Romans 9:25, Genesis 13:16; 1:11 → Romans 11:15, Psalms 22:27. Concordances: 1:10 → sand, measured, numbered; 1:11 → jezreel, appoint, gathered."
    ],
    [
      "Hosea", 2, "2:2–13",
      "Because of spiritual adultery, Israel will lose agricultural blessings, be blocked from its lovers and have its feasts and vineyards destroyed.",
      "Fulfilled",
      "Fulfilled through Assyrian conquest and exile",
      "Foreign alliances failed, Samaria was conquered and Israel's land, worship and national celebrations were disrupted. Cross-references: 2:2 → Matthew 23:37, Isaiah 11:12; 2:3 → Revelation 17:16, Isaiah 32:13; 2:4 → Romans 11:22, Isaiah 27:11; 2:5 → Revelation 2:20, Isaiah 1:21; 2:6 → Luke 19:43, Isaiah 57:3; 2:7 → Luke 15:17, Deuteronomy 6:10; 2:8 → Luke 15:13, Isaiah 1:3; 2:9 → Isaiah 3:18, Ezekiel 16:39; 2:10 → Luke 12:2, Isaiah 3:17; 2:11 → Revelation 18:22, Leviticus 26:20; 2:12 → Isaiah 5:5, Jeremiah 8:13; 2:13 → Deuteronomy 6:12, Isaiah 17:10. Concordances: 2:2 → adulteries, whoredoms, breasts; 2:3 → strip, thirst, naked; 2:4 → whoredoms, mercy, children; 2:5 → shamefully, flax, wool; 2:6 → hedge, paths, thorns; 2:7 → overtake, lovers, follow; 2:8 → multiplied, baal, corn; 2:9 → flax, wool, recover; 2:10 → discover, lewdness, lovers; 2:11 → moons, mirth, solemn; 2:12 → rewards, vines, lovers; 2:13 → decked, forgat, earrings."
    ],
    [
      "Hosea", 2, "2:14–23",
      "God will allure Israel, restore vineyards, remove idolatry, establish peace and reverse the judgments represented by Jezreel, Lo-ruhamah and Lo-ammi.",
      "Partial / ongoing",
      "Restoration and new-covenant fulfillment inaugurated",
      "A remnant returned to covenant relationship. Romans 9:25 and 1 Peter 2:10 apply the restored-people language to God's people in Christ. Universal peace and full national restoration remain future in many interpretations. Cross-references: 2:14 → John 6:44, Isaiah 5:5; 2:15 → John 10:9, Leviticus 26:40; 2:16 → John 3:29, Isaiah 40:2; 2:17 → Zechariah 13:2, Exodus 15:1; 2:18 → Leviticus 26:5, Isaiah 2:4; 2:19 → John 3:29, Isaiah 1:27; 2:20 → 2 Timothy 1:12, Leviticus 26:5–6; 2:21 → Matthew 6:33, Isaiah 55:10; 2:22 → Isaiah 62:4, Jeremiah 24:7; 2:23 → Romans 9:25, Psalms 22:27. Concordances: 2:14 → allure, comfortably, wilderness; 2:15 → achor, vineyards, youth; 2:16 → baali, ishi, call; 2:17 → baalim, remembered, names; 2:18 → safely, creeping, fowls; 2:19 → betroth, lovingkindness, mercies; 2:20 → betroth, faithfulness, know; 2:21 → heavens, hear, pass; 2:22 → jezreel, corn, oil; 2:23 → obtained, sow, mercy."
    ],
    [
      "Hosea", 3, "3:4",
      "Israel will remain many days without a king, prince, sacrifice, image, ephod or teraphim.",
      "Fulfilled",
      "Fulfilled historically and continuing in important respects",
      "The northern monarchy ended with Assyrian conquest. After the second temple's destruction, Jewish sacrificial worship also ceased. Cross-references: 3:4 → Matthew 24:1, Genesis 49:10. Concordances: 3:4 → teraphim, ephod, abide."
    ],
    [
      "Hosea", 3, "3:5",
      "Afterward Israel will return, seek the LORD and David their king and fear God in the latter days.",
      "Partial / ongoing",
      "Messianic fulfillment inaugurated; complete national scope disputed",
      "Christians identify David's promised royal heir with Jesus. Israelites have come to him through the gospel, while many expect a broader future turning of Israel. Cross-references: 3:5 → Acts 15:16, Deuteronomy 4:30. Concordances: 3:5 → latter, goodness, afterward."
    ],
    [
      "Hosea", 4, "4:5–10",
      "Priests and people will fall because they rejected knowledge, and their eating and immorality will not satisfy them.",
      "Fulfilled",
      "Fulfilled through covenant judgment",
      "Israel's priestly and political institutions collapsed, and the land suffered scarcity and conquest. Cross-references: 4:5 → Galatians 4:26, Isaiah 9:13; 4:6 → Matthew 15:8, 1 Samuel 2:28; 4:7 → Philippians 3:19, Deuteronomy 32:15; 4:8 → 2 Peter 2:3, 1 Samuel 2:29; 4:9 → Matthew 15:14, Isaiah 3:10; 4:10 → 2 Peter 2:20, Leviticus 26:26. Concordances: 4:5 → prophet, fall, destroy; 4:6 → reject, lack, rejected; 4:7 → change, increased, shame; 4:8 → iniquity, sin, eat; 4:9 → punish, doings, reward; 4:10 → whoredom, enough, commit."
    ],
    [
      "Hosea", 4, "4:15–19",
      "Ephraim's idolatry will bring shame and captivity, while Judah is warned not to follow it.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "The northern kingdom was conquered and carried away after persisting in idolatry. Cross-references: 4:15 → Luke 12:47, Ezekiel 20:39; 4:16 → Leviticus 26:33, Isaiah 5:17; 4:17 → Revelation 22:11, Psalms 81:12; 4:18 → Deuteronomy 32:32, Isaiah 1:21; 4:19 → Isaiah 1:29, Jeremiah 2:36. Concordances: 4:15 → bethaven, play, offend; 4:16 → slideth, backsliding, heifer; 4:17 → joined, idols, alone; 4:18 → sour, whoredom, rulers; 4:19 → wings, sacrifices, bound."
    ],
    [
      "Hosea", 5, "5:1–7",
      "Israel's rulers and priests will be judged, and their sacrifices will not enable them to find the LORD.",
      "Fulfilled",
      "Fulfilled historically",
      "Israel's corrupt leadership and worship system were overthrown by Assyria. Cross-references: 5:1 → Judges 4:6, 1 Kings 14:7; 5:2 → Revelation 3:19, Isaiah 1:5; 5:3 → Revelation 3:15, Genesis 48:19; 5:4 → John 3:19, Jeremiah 22:15; 5:5 → Matthew 23:31, Isaiah 3:8–9; 5:6 → John 7:34, Isaiah 66:3; 5:7 → Jeremiah 5:11, Ezekiel 12:28. Concordances: 5:1 → tabor, mizpah, net; 5:2 → profound, rebuker, revolters; 5:3 → committest, whoredom, defiled; 5:4 → frame, whoredoms, doings; 5:5 → testify, pride, ephraim; 5:6 → withdrawn, herds, flocks; 5:7 → portions, treacherously, begotten."
    ],
    [
      "Hosea", 5, "5:8–14",
      "Ephraim and Judah will suffer invasion and internal decay; Assyria will be unable to heal them.",
      "Fulfilled",
      "Fulfilled through Assyrian domination",
      "Israel sought Assyrian assistance but was ultimately conquered by Assyria. Judah also suffered Assyrian invasion. Cross-references: 5:8 → Isaiah 10:29, Jeremiah 4:5; 5:9 → John 16:4, Isaiah 28:1; 5:10 → Matthew 7:27, Deuteronomy 27:17; 5:11 → Deuteronomy 28:33, Amos 5:11; 5:12 → Mark 9:43, Isaiah 50:9; 5:13 → Jeremiah 30:12, Ezekiel 23:5; 5:14 → Deuteronomy 28:31, Isaiah 5:29. Concordances: 5:8 → cornet, bethaven, aloud; 5:9 → rebuke, tribes, desolate; 5:10 → remove, pour, bound; 5:11 → willingly, oppressed, walked; 5:12 → rottenness, moth, ephraim; 5:13 → jareb, cure, assyrian; 5:14 → rescue, tear, lion."
    ],
    [
      "Hosea", 5, "5:15",
      "God will withdraw until his people acknowledge their offence and seek him in affliction.",
      "Partial / ongoing",
      "Historically demonstrated; full repentance remains disputed",
      "Exile produced periods of repentance and return, but Hosea's complete picture of national seeking is understood by many as still awaiting fulfillment. Cross-references: 5:15 → Luke 13:25, Leviticus 26:40. Concordances: 5:15 → acknowledge, offence, affliction."
    ],
    [
      "Hosea", 6, "6:1–3",
      "Israel expresses hope that God will revive it after two days and raise it on the third day.",
      "Disputed",
      "Restoration hope; possible typological association with resurrection",
      "The immediate subject is Israel's restoration. Some Christians see a pattern corresponding to Christ's third-day resurrection, but the New Testament does not directly cite this verse as its fulfillment. Cross-references: 6:1 → Deuteronomy 32:39, Isaiah 2:3; 6:2 → John 14:19, 2 Kings 20:5; 6:3 → Matthew 13:11, 2 Samuel 23:4. Concordances: 6:1 → torn, heal, bind; 6:2 → revive, raise, third; 6:3 → latter, former, follow."
    ],
    [
      "Hosea", 6, "6:4–11",
      "Because Ephraim and Judah's goodness is temporary and ritual replaces mercy, judgment and an appointed harvest will come.",
      "Fulfilled",
      "Fulfilled through Assyrian and Babylonian judgments",
      "Both kingdoms experienced conquest after persistent covenant unfaithfulness. Matthew 9:13 and 12:7 quote the principle that God desires mercy rather than sacrifice. Cross-references: 6:4 → Luke 13:7, Isaiah 5:3; 6:5 → Romans 2:5, Genesis 18:25; 6:6 → Matthew 5:7, 1 Samuel 15:22; 6:7 → Hebrews 8:9, Deuteronomy 31:20; 6:8 → Matthew 26:15, Joshua 21:38; 6:9 → Mark 14:1, Jeremiah 11:9; 6:10 → 1 Kings 15:30, Jeremiah 18:13; 6:11 → Revelation 14:15, Jeremiah 30:10. Concordances: 6:4 → dew, goodness, early; 6:5 → hewed, judgments, goeth; 6:6 → desired, knowledge, sacrifice; 6:7 → treacherously, transgressed, dealt; 6:8 → polluted, gilead, iniquity; 6:9 → troops, murder, robbers; 6:10 → horrible, whoredom, defiled; 6:11 → harvest, captivity, returned."
    ],
    [
      "Hosea", 7, "7:8–13",
      "Ephraim will be weakened among foreign nations and caught in God's net when seeking help from Egypt and Assyria.",
      "Fulfilled",
      "Fulfilled",
      "Israel's foreign alliances failed, and Assyria captured the kingdom and deported its inhabitants. Cross-references: 7:8 → Revelation 3:15, Zephaniah 1:5; 7:9 → Isaiah 1:7, 2 Kings 13:3; 7:10 → Romans 3:11, Isaiah 9:12–13; 7:11 → Isaiah 30:1, Jeremiah 2:36; 7:12 → Revelation 3:19, Leviticus 26:14; 7:13 → Matthew 23:37, Isaiah 30:1–2. Concordances: 7:8 → mixed, cake, ephraim; 7:9 → gray, hairs, devoured; 7:10 → testifieth, pride, seek; 7:11 → silly, dove, assyria; 7:12 → chastise, net, fowls; 7:13 → transgressed, lies, redeemed."
    ],
    [
      "Hosea", 7, "7:14–16",
      "Israel's rebellion will bring the fall of its princes and public shame in Egypt.",
      "Fulfilled",
      "Broadly fulfilled",
      "Northern Israel's rulers were repeatedly assassinated or removed, and the kingdom was humiliated before the foreign powers upon which it relied. Cross-references: 7:14 → James 5:1, Isaiah 29:13; 7:15 → Acts 4:25, 2 Kings 14:25; 7:16 → 2 Peter 2:8, Isaiah 3:8. Concordances: 7:14 → howled, beds, rebel; 7:15 → imagine, arms, strengthened; 7:16 → derision, rage, deceitful."
    ],
    [
      "Hosea", 8, "8:1–7",
      "An enemy will come like an eagle because Israel rejected God's covenant; its unauthorized kings and calf-idol will be destroyed.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Assyria ended Israel's monarchy and destroyed Samaria's political and religious system. Cross-references: 8:1 → Matthew 24:28, Deuteronomy 28:49; 8:2 → Matthew 7:21, Micah 3:11; 8:3 → 1 Timothy 5:12, Leviticus 26:36; 8:4 → Matthew 25:12, 2 Kings 15:10; 8:5 → Acts 7:41, Deuteronomy 32:22; 8:6 → Acts 17:29, 2 Kings 23:15; 8:7 → Galatians 6:7, Deuteronomy 28:33. Concordances: 8:1 → trespassed, eagle, transgressed; 8:2 → cry, know, israel; 8:3 → pursue, enemy, cast; 8:4 → idols, knew, princes; 8:5 → innocency, attain, ere; 8:6 → workman, calf, pieces; 8:7 → stalk, bud, meal."
    ],
    [
      "Hosea", 8, "8:8–14",
      "Israel will be swallowed among the nations, return toward bondage and lose its fortified cities to fire.",
      "Fulfilled",
      "Fulfilled through Assyrian and Babylonian conquest",
      "Israel was absorbed into Assyria's deportation system, and Judah's cities were later burned by Babylon. Cross-references: 8:8 → 2 Timothy 2:20, Leviticus 26:33; 8:9 → Isaiah 30:2, Ezekiel 23:5; 8:10 → Isaiah 10:8, Ezekiel 16:37; 8:11 → Deuteronomy 4:28, Isaiah 10:10; 8:12 → Romans 3:1, Isaiah 30:9; 8:13 → 1 Corinthians 11:29, Deuteronomy 28:68; 8:14 → Ephesians 2:10, Deuteronomy 32:18. Concordances: 8:8 → swallowed, vessel, pleasure; 8:9 → lovers, hired, wild; 8:10 → hired, sorrow, burden; 8:11 → altars, ephraim, sin; 8:12 → counted, strange, written; 8:13 → accepteth, visit, sacrifices; 8:14 → buildeth, temples, maker."
    ],
    [
      "Hosea", 9, "9:1–9",
      "Israel will be removed from the LORD's land, lose normal sacrifices and experience captivity in Egypt-like and Assyrian conditions.",
      "Fulfilled",
      "Fulfilled",
      "Assyria deported Israel, bringing a new form of bondage and ending its national sacrificial life. Cross-references: 9:1 → James 4:16, Isaiah 17:11; 9:2 → Isaiah 24:7, Amos 4:5; 9:3 → Acts 10:14, Leviticus 18:28; 9:4 → John 6:51, Isaiah 57:6; 9:5 → Isaiah 10:3, Jeremiah 5:31; 9:6 → Leviticus 26:33, Deuteronomy 28:63; 9:7 → Luke 21:22, Isaiah 10:3; 9:8 → John 15:24, 1 Kings 17:1; 9:9 → Isaiah 24:5, Ezekiel 21:28. Concordances: 9:1 → cornfloor, whoring, reward; 9:2 → winepress, floor, fail; 9:3 → assyria, unclean, ephraim; 9:4 → mourners, pleasing, polluted; 9:5 → solemn, feast, what; 9:6 → memphis, nettles, tabernacles; 9:7 → visitation, recompence, hatred; 9:8 → fowler, watchman, hatred; 9:9 → deeply, corrupted, visit."
    ],
    [
      "Hosea", 9, "9:10–17",
      "Ephraim's population will diminish through barrenness, death and wandering among the nations.",
      "Fulfilled",
      "Fulfilled through war, deportation and dispersion",
      "The northern kingdom lost population and national unity under Assyrian conquest. Cross-references: 9:10 → Romans 6:21, Deuteronomy 32:17; 9:11 → Luke 23:29, Genesis 41:52; 9:12 → Numbers 14:34, Deuteronomy 28:18; 9:13 → Ezekiel 26:1, Amos 7:17; 9:14 → Matthew 24:19, Deuteronomy 28:18; 9:15 → Acts 4:27, Leviticus 26:30; 9:16 → Deuteronomy 32:25, Isaiah 5:24; 9:17 → John 20:17, Deuteronomy 4:25. Concordances: 9:10 → firstripe, baalpeor, grapes; 9:11 → conception, birth, fly; 9:12 → bereave, woe, depart; 9:13 → murderer, tyrus, planted; 9:14 → miscarrying, breasts, dry; 9:15 → revolters, gilgal, doings; 9:16 → dried, root, smitten; 9:17 → wanderers, hearken, nations."
    ],
    [
      "Hosea", 10, "10:1–8",
      "Samaria's king and calf-idol will be removed, its high places overgrown and its people will call upon mountains to cover them.",
      "Fulfilled",
      "Fulfilled through Assyria; judgment language reused in the New Testament",
      "Assyria destroyed Samaria and ended its monarchy and cult. Luke 23:30 and Revelation 6:16 reuse the mountain-covering language for later judgment. Cross-references: 10:1 → John 15:1, Isaiah 5:1; 10:2 → 2 Thessalonians 2:11, Leviticus 26:30; 10:3 → John 19:15, Genesis 49:10; 10:4 → 2 Timothy 3:3, Isaiah 5:7; 10:5 → Revelation 18:11, Zephaniah 1:4; 10:6 → Isaiah 1:29, Jeremiah 2:36; 10:7 → Jude 1:13, 2 Kings 1:3; 10:8 → Luke 23:30, 1 Kings 13:2. Concordances: 10:1 → goodly, empty, increased; 10:2 → faulty, altars, images; 10:3 → feared, should, what; 10:4 → hemlock, swearing, springeth; 10:5 → bethaven, calves, mourn; 10:6 → jareb, shame, present; 10:7 → foam, samaria, cut; 10:8 → aven, thistle, thorn."
    ],
    [
      "Hosea", 10, "10:9–15",
      "War will overtake Israel, its fortresses will be spoiled and its king will be cut off.",
      "Fulfilled",
      "Fulfilled",
      "Assyria captured Israel's fortified cities, removed King Hoshea and ended the kingdom. Cross-references: 10:9 → Matthew 23:31, Genesis 8:21; 10:10 → Matthew 22:7, Deuteronomy 28:63; 10:11 → Romans 16:18, Jeremiah 50:11; 10:12 → Luke 13:24, Psalms 72:6; 10:13 → Galatians 6:7, 1 Samuel 24:14; 10:14 → Isaiah 13:16, Jeremiah 13:14; 10:15 → Romans 7:13, Isaiah 16:14. Concordances: 10:9 → overtake, gibeah, sinned; 10:10 → furrows, chastise, bind; 10:11 → clods, plow, heifer; 10:12 → fallow, reap, sow; 10:13 → reaped, plowed, lies; 10:14 → shalman, betharbel, fortresses; 10:15 → bethel, utterly, wickedness."
    ],
    [
      "Hosea", 11, "11:1",
      "God recalls calling his son Israel out of Egypt.",
      "Fulfilled",
      "Historical statement typologically fulfilled in Christ",
      "The immediate reference is the Exodus. Matthew 2:15 applies the pattern to Jesus returning from Egypt as the representative Son. Cross-references: 11:1 → Matthew 2:15, Exodus 4:22. Concordances: 11:1 → loved, child, egypt."
    ],
    [
      "Hosea", 11, "11:5–7",
      "Because Israel refuses to return to God, Assyria will rule over it and the sword will consume its cities.",
      "Fulfilled",
      "Fulfilled",
      "Assyria conquered Samaria and deported the northern kingdom. Cross-references: 11:5 → Isaiah 8:6, Amos 4:6; 11:6 → Leviticus 26:25, Deuteronomy 28:52; 11:7 → Amos 5:4, 2 Chronicles 30:1. Concordances: 11:5 → assyrian, refused, return; 11:6 → counsels, consume, branches; 11:7 → bent, backsliding, exalt."
    ],
    [
      "Hosea", 11, "11:8–11",
      "God will restrain complete destruction and eventually bring his children trembling from Egypt and Assyria.",
      "Partial / ongoing",
      "Remnant restoration fulfilled; complete gathering disputed",
      "Survivors returned or joined Judah, but many interpreters expect a broader future gathering. Cross-references: 11:8 → Matthew 23:37, Genesis 19:24; 11:9 → Romans 11:28, Exodus 32:10; 11:10 → John 8:12, Psalms 2:11; 11:11 → Isaiah 11:11, Jeremiah 31:12. Concordances: 11:8 → repentings, admah, zeboim; 11:9 → fierceness, execute, enter; 11:10 → roar, tremble, west; 11:11 → dove, bird, tremble."
    ],
    [
      "Hosea", 12, "12:7–14",
      "Ephraim's dishonest prosperity will end in judgment, and its bloodguilt will be repaid.",
      "Fulfilled",
      "Fulfilled through Assyrian conquest",
      "Israel lost its wealth, land and political independence. Cross-references: 12:7 → 1 Timothy 6:9, Genesis 49:18; 12:8 → 1 Timothy 6:17, Deuteronomy 8:17; 12:9 → Hebrews 11:9, Leviticus 26:13; 12:10 → Acts 2:17, 1 Kings 13:1; 12:11 → 1 Kings 17:1, Ezekiel 17:2; 12:12 → Genesis 27:43, Deuteronomy 26:5; 12:13 → Acts 3:22, Amos 2:11; 12:14 → Deuteronomy 18:15, 1 Samuel 2:30. Concordances: 12:7 → balances, merchant, oppress; 12:8 → labours, substance, rich; 12:9 → solemn, tabernacles, feast; 12:10 → similitudes, used, ministry; 12:11 → furrows, heaps, gilgal; 12:12 → syria, served, fled; 12:13 → preserved, prophet, egypt; 12:14 → bitterly, provoked, reproach."
    ],
    [
      "Hosea", 12, "12:9",
      "God declares that Israel will again dwell in tabernacles as in the days of the appointed feast.",
      "Disputed",
      "Exile, restoration or future feast interpretation disputed",
      "The statement may describe reduction to wilderness-like conditions, renewed remembrance of the Exodus or a future restored observance. Cross-references: 12:9 → Hebrews 11:9, Leviticus 26:13. Concordances: 12:9 → solemn, tabernacles, feast."
    ],
    [
      "Hosea", 13, "13:1–8",
      "Ephraim's idolaters will vanish like mist and be attacked with the ferocity of wild beasts.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "The northern kingdom and its idolatrous institutions were violently destroyed. Cross-references: 13:1 → Luke 14:11, Genesis 2:17; 13:2 → Romans 2:5, 1 Kings 19:18; 13:3 → Psalms 1:4, Isaiah 17:13; 13:4 → Acts 4:12, Isaiah 43:3; 13:5 → 1 Corinthians 8:3, Deuteronomy 8:15; 13:6 → Deuteronomy 6:10, Isaiah 17:10; 13:7 → Isaiah 42:13, Job 10:16; 13:8 → Isaiah 5:29, Jeremiah 12:9. Concordances: 13:1 → offended, trembling, baal; 13:2 → craftsmen, calves, kiss; 13:3 → chimney, chaff, floor; 13:4 → saviour, beside, egypt; 13:5 → drought, wilderness, know; 13:6 → pasture, forgotten, exalted; 13:7 → leopard, observe, lion; 13:8 → bereaved, whelps, caul."
    ],
    [
      "Hosea", 13, "13:9–11",
      "Israel's self-chosen monarchy will be removed in divine anger.",
      "Fulfilled",
      "Fulfilled",
      "Assyria captured Hoshea and ended the northern monarchy. Cross-references: 13:9 → Ephesians 1:3, Deuteronomy 33:26; 13:10 → John 1:49, Deuteronomy 32:37; 13:11 → 1 Samuel 15:22–23, 1 Kings 14:7. Concordances: 13:9 → help, destroyed, thyself; 13:10 → saidst, judges, save; 13:11 → wrath, anger, gave."
    ],
    [
      "Hosea", 13, "13:12–16",
      "Samaria will bear guilt, fall by the sword and experience severe wartime atrocities.",
      "Fulfilled",
      "Fulfilled through Assyrian conquest",
      "Samaria was besieged and captured after prolonged resistance. Cross-references: 13:12 → Romans 2:5, Deuteronomy 32:34; 13:13 → 2 Corinthians 6:2, Isaiah 13:8; 13:14 → Romans 11:15, Numbers 23:19; 13:15 → Genesis 41:52, Deuteronomy 33:17; 13:16 → 2 Kings 8:12, Isaiah 7:8. Concordances: 13:12 → bound, hid, ephraim; 13:13 → travailing, unwise, breaking; 13:14 → ransom, plagues, repentance; 13:15 → spring, fountain, fruitful; 13:16 → infants, ripped, dashed."
    ],
    [
      "Hosea", 13, "13:14",
      "God speaks of ransoming his people from the grave and defeating death.",
      "Partial / ongoing",
      "Resurrection promise or rhetorical challenge; interpretation disputed",
      "1 Corinthians 15:54–55 uses Hosea's death-defeat language in connection with the future resurrection. The immediate Hosea context also contains severe judgment, producing debate over whether the original wording is promise or challenge. Cross-references: 13:14 → Romans 11:15, Numbers 23:19. Concordances: 13:14 → ransom, plagues, repentance."
    ],
    [
      "Hosea", 14, "14:1–8",
      "If Israel returns, God will heal its backsliding, love it freely and make it fruitful like flourishing plants.",
      "Conditional",
      "Restoration fulfilled in part and ongoing spiritually",
      "Repentant Israelites received restoration after exile, and the promise continues as a call to covenant repentance. Complete national fruitfulness remains disputed. Cross-references: 14:1 → Acts 26:18, 2 Kings 8:12; 14:2 → Matthew 7:11, 2 Samuel 12:13; 14:3 → John 14:18, 2 Chronicles 16:7; 14:4 → Romans 3:24, Deuteronomy 7:7; 14:5 → Matthew 6:28, 2 Samuel 23:4; 14:6 → Matthew 13:31, Genesis 27:27; 14:7 → John 11:25, Isaiah 32:1; 14:8 → 1 Thessalonians 1:9, Isaiah 41:19. Concordances: 14:1 → fallen, return, iniquity; 14:2 → graciously, calves, render; 14:3 → asshur, ride, findeth; 14:4 → backsliding, freely, heal; 14:5 → lily, roots, dew; 14:6 → smell, olive, beauty; 14:7 → scent, revive, grow; 14:8 → observed, fir, green."
    ],
    [
      "Hosea", 14, "14:9",
      "The righteous will walk safely in God's ways, while transgressors will fall in them.",
      "Ongoing",
      "Continuing moral and covenant principle",
      "The history of Israel and the broader biblical record repeatedly demonstrate the contrast. Cross-references: 14:9 → Matthew 13:11, Genesis 18:25. Concordances: 14:9 → transgressors, prudent, just."
    ],
    [
      "Joel", 1, "1:15–20",
      "The devastating plague and drought anticipate the near day of the LORD.",
      "Partial / ongoing",
      "Historical disaster fulfilled; greater day foreshadowed",
      "Judah experienced catastrophic locust damage and drought. The language also introduces the wider day-of-the-LORD judgment developed in later prophecy. Cross-references: 1:15 → Luke 19:41, Isaiah 13:6; 1:16 → Isaiah 3:7, Amos 4:6; 1:17 → Isaiah 17:10, Genesis 23:16; 1:18 → Romans 8:22, 1 Kings 18:5; 1:19 → Luke 18:7, Jeremiah 9:9–10; 1:20 → 1 Kings 17:7, Job 38:41. Concordances: 1:15 → alas, almighty, destruction; 1:16 → gladness, joy, meat; 1:17 → garners, barns, rotten; 1:18 → perplexed, groan, pasture; 1:19 → pastures, flame, devoured; 1:20 → pastures, dried, devoured."
    ],
    [
      "Joel", 2, "2:1–11",
      "A vast, terrifying army will advance like darkness and fire in the day of the LORD.",
      "Disputed",
      "Locust, human-army and future-apocalyptic interpretations differ",
      "The imagery may intensify the locust plague, describe an invading army or anticipate final judgment. Some interpretations combine these levels. Cross-references: 2:1 → 1 Thessalonians 5:2, Isaiah 2:12; 2:2 → Mark 13:19, Exodus 10:6; 2:3 → Exodus 10:5, Psalms 50:3; 2:4 → Revelation 9:7, Nahum 3:2; 2:5 → Matthew 3:12, Isaiah 5:24; 2:6 → Isaiah 13:8, Jeremiah 30:6; 2:7 → Isaiah 5:26, Jeremiah 5:10; 2:8 → 2 Chronicles 23:10, Nehemiah 4:17; 2:9 → John 10:1, Exodus 10:6; 2:10 → Matthew 24:29, Isaiah 13:10; 2:11 → Revelation 6:17, Numbers 24:23. Concordances: 2:1 → alarm, tremble, blow; 2:2 → gloominess, thick, clouds; 2:3 → devoureth, burneth, eden; 2:4 → appearance, horsemen, run; 2:5 → leap, devoureth, tops; 2:6 → pained, blackness, faces; 2:7 → climb, ranks, march; 2:8 → path, wounded, thrust; 2:9 → climb, fro, windows; 2:10 → quake, withdraw, shining; 2:11 → executeth, utter, terrible."
    ],
    [
      "Joel", 2, "2:12–17",
      "If the people turn to God with fasting and genuine repentance, judgment may be withheld and blessing restored.",
      "Conditional",
      "Conditional call to repentance",
      "The following promise of renewed crops indicates divine response, though the narrative does not provide a separate historical account. Cross-references: 2:12 → James 4:8, Deuteronomy 4:29; 2:13 → Matthew 5:3, 1 Kings 21:27; 2:14 → 2 Corinthians 9:5, Joshua 14:12; 2:15 → Numbers 10:3, 1 Kings 21:9; 2:16 → Matthew 9:15, Joshua 7:13; 2:17 → Matthew 23:35, Deuteronomy 28:37. Concordances: 2:12 → fasting, weeping, mourning; 2:13 → repenteth, slow, rend; 2:14 → repent, blessing, behind; 2:15 → solemn, blow, assembly; 2:16 → closet, bride, suck; 2:17 → ministers, heritage, porch."
    ],
    [
      "Joel", 2, "2:18–27",
      "God will remove the northern destroyer, restore grain, wine and oil and repay the years consumed by locusts.",
      "Fulfilled",
      "Historical restoration broadly fulfilled",
      "Agricultural life recovered after the disaster. The passage also serves as a pattern of God's future restoration. Cross-references: 2:18 → Luke 15:20, Deuteronomy 32:16; 2:19 → Matthew 6:33, Deuteronomy 11:14; 2:20 → Deuteronomy 11:24, 2 Kings 8:13; 2:21 → 1 Samuel 12:16, Psalms 96:11; 2:22 → 1 Corinthians 3:7, Genesis 4:12; 2:23 → Luke 1:46, Leviticus 26:4; 2:24 → Leviticus 25:19, Ezekiel 36:8; 2:25 → Zechariah 10:6, Joel 2:2; 2:26 → Romans 9:33, Leviticus 25:19; 2:27 → 2 Corinthians 6:16, Leviticus 26:11–12. Concordances: 2:18 → jealous, pity, land; 2:19 → therewith, satisfied, reproach; 2:20 → northern, stink, utmost; 2:21 → glad, rejoice, fear; 2:22 → pastures, spring, beareth; 2:23 → moderately, latter, former; 2:24 → floors, vats, overflow; 2:25 → palmerworm, cankerworm, caterpiller; 2:26 → wondrously, plenty, satisfied; 2:27 → else, never, ashamed."
    ],
    [
      "Joel", 2, "2:28–29",
      "God will pour out his Spirit upon all flesh, enabling sons, daughters, old, young and servants to prophesy or receive revelation.",
      "Partial / ongoing",
      "Fulfillment inaugurated at Pentecost",
      "Peter quotes this prophecy in Acts 2:16–21 and identifies Pentecost as its fulfillment. The Spirit continues to be given in the new-covenant era. Cross-references: 2:28 → Luke 3:6, Genesis 37:5; 2:29 → Galatians 3:28, 1 Corinthians 12:13. Concordances: 2:28 → dreams, visions, dream; 2:29 → handmaids, pour, servants."
    ],
    [
      "Joel", 2, "2:30–31",
      "Signs in heaven and earth will precede the great and terrible day of the LORD.",
      "Future",
      "Historical signs may foreshadow it; complete fulfillment future",
      "The New Testament connects cosmic signs with Christ's return and the final day of the Lord. Cross-references: 2:30 → Matthew 24:29, Genesis 19:28; 2:31 → Matthew 24:29, Isaiah 13:9. Concordances: 2:30 → smoke, wonders, pillars; 2:31 → moon, terrible, darkness."
    ],
    [
      "Joel", 2, "2:32",
      "Everyone who calls upon the LORD will be delivered, with salvation associated with Zion and God's called remnant.",
      "Partial / ongoing",
      "Being fulfilled through the gospel",
      "Acts 2:21 and Romans 10:13 quote this promise and apply it to salvation through calling upon the Lord. Cross-references: 2:32 → John 4:22, Isaiah 4:2. Concordances: 2:32 → deliverance, remnant, zion."
    ],
    [
      "Joel", 3, "3:1–8",
      "God will restore Judah and Jerusalem and judge nations that scattered his people and sold them into slavery.",
      "Partial / ongoing",
      "Historical judgments fulfilled; complete gathering disputed",
      "Tyre, Sidon, Philistia and other slave-trading powers suffered conquest. Judah returned from exile, though the passage's full national scope remains debated. Cross-references: 3:1 → Deuteronomy 30:3, Isaiah 11:11; 3:2 → Revelation 11:18, Isaiah 66:16; 3:3 → Revelation 18:13, Amos 2:6; 3:4 → Matthew 11:21, Deuteronomy 32:35; 3:5 → 2 Kings 24:13, Isaiah 11:11; 3:6 → Deuteronomy 28:32, Ezekiel 27:13; 3:7 → 2 Thessalonians 1:6, Judges 1:7; 3:8 → Deuteronomy 32:30, Judges 4:9. Concordances: 3:1 → captivity, those, time; 3:2 → parted, heritage, plead; 3:3 → boy, girl, lots; 3:4 → palestine, swiftly, recompence; 3:5 → temples, goodly, pleasant; 3:6 → grecians, remove, sold; 3:7 → recompence, raise, sold; 3:8 → sabeans, sell, far."
    ],
    [
      "Joel", 3, "3:9–17",
      "The nations will gather for divine judgment in the valley of decision, and the LORD will defend Zion.",
      "Future",
      "Final judgment interpretation common; historical applications disputed",
      "No single ancient event fully corresponds to the universal gathering. The passage is commonly associated with final judgment. Cross-references: 3:9 → Psalms 96:10, Isaiah 8:9; 3:10 → Luke 22:36, Isaiah 2:4; 3:11 → 2 Thessalonians 1:7, Isaiah 10:34; 3:12 → Revelation 19:11, Psalms 2:8; 3:13 → Matthew 13:39, Genesis 15:16; 3:14 → 2 Peter 3:7, Isaiah 34:2; 3:15 → Matthew 24:29, Isaiah 13:10; 3:16 → Hebrews 12:26, 1 Samuel 15:29; 3:17 → Revelation 21:27, Isaiah 4:3. Concordances: 3:9 → wake, proclaim, draw; 3:10 → plowshares, pruninghooks, spears; 3:11 → assemble, ones, thither; 3:12 → wakened, jehoshaphat, sit; 3:13 → fats, ripe, press; 3:14 → decision, multitudes, valley; 3:15 → withdraw, shining, darkened; 3:16 → roar, shake, utter; 3:17 → dwelling, strangers, mountain."
    ],
    [
      "Joel", 3, "3:18–21",
      "Judah and Jerusalem will enjoy enduring blessing, while Egypt and Edom become desolate for violence against Judah.",
      "Partial / ongoing",
      "Enemy judgments fulfilled historically; permanent restoration future",
      "Edom ceased to exist as an independent nation, and Egypt repeatedly lost power. Jerusalem's permanent holiness and uninterrupted security remain future. Cross-references: 3:18 → Revelation 22:1, Exodus 3:8; 3:19 → 2 Thessalonians 1:6, Isaiah 11:15; 3:20 → Isaiah 33:20, Ezekiel 37:25; 3:21 → Revelation 21:3, Isaiah 4:4. Concordances: 3:18 → flow, drop, fountain; 3:19 → innocent, desolation, shed; 3:20 → generation, dwell, ever; 3:21 → cleanse, cleansed, dwelleth."
    ],
    [
      "Amos", 1, "1:3–5",
      "Damascus and the house of Hazael will be destroyed, and Syria's people will go captive to Kir.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Tiglath-pileser III captured Damascus and deported its inhabitants to Kir; see 2 Kings 16:9. Cross-references: 1:3 → 1 Kings 19:17, 2 Kings 8:12; 1:4 → Judges 9:19, 1 Kings 19:15; 1:5 → 2 Kings 16:9, Isaiah 8:4. Concordances: 1:3 → threshed, threshing, punishment; 1:4 → hazael, benhadad, palaces; 1:5 → aven, kir, bar."
    ],
    [
      "Amos", 1, "1:6–8",
      "Gaza, Ashdod, Ashkelon and Ekron will be judged for slave trading, and the Philistine remnant will perish.",
      "Fulfilled",
      "Fulfilled progressively",
      "Assyria, Babylon and later empires conquered the Philistine cities and ended Philistine political independence. Cross-references: 1:6 → Acts 8:26, Isaiah 14:29; 1:7 → Romans 12:19, Deuteronomy 32:35; 1:8 → Isaiah 1:25, Jeremiah 47:4. Concordances: 1:6 → gaza, punishment, transgressions; 1:7 → gaza, palaces, devour; 1:8 → ashkelon, holdeth, sceptre."
    ],
    [
      "Amos", 1, "1:9–10",
      "Tyre will be punished for delivering whole communities into slavery and violating a brotherly covenant.",
      "Fulfilled",
      "Fulfilled through successive conquests",
      "Tyre suffered siege and conquest under Babylon and was decisively captured by Alexander the Great. Cross-references: 1:9 → Matthew 11:21, Isaiah 23:1; 1:10 → Ezekiel 26:12, Zechariah 9:4. Concordances: 1:9 → brotherly, tyrus, punishment; 1:10 → tyrus, palaces, devour."
    ],
    [
      "Amos", 1, "1:11–12",
      "Edom's cities, including Teman and Bozrah, will be consumed because of perpetual hostility toward its brother.",
      "Fulfilled",
      "Fulfilled progressively",
      "Edom suffered conquest, displacement and eventual loss of national identity. Cross-references: 1:11 → Ephesians 4:26, Isaiah 21:11; 1:12 → Isaiah 34:6, Jeremiah 49:7. Concordances: 1:11 → perpetually, tear, punishment; 1:12 → bozrah, teman, palaces."
    ],
    [
      "Amos", 1, "1:13–15",
      "Ammon's capital Rabbah will be destroyed, and its king and princes will go into captivity.",
      "Fulfilled",
      "Fulfilled through Babylonian conquest",
      "Babylon subdued Ammon, which ceased to exist as an independent kingdom. Cross-references: 1:13 → Deuteronomy 2:19, 2 Kings 8:12; 1:14 → Deuteronomy 3:11, Isaiah 9:5; 1:15 → Jeremiah 49:3, Jeremiah 48:7. Concordances: 1:13 → ripped, enlarge, punishment; 1:14 → rabbah, shouting, tempest; 1:15 → captivity, princes, together."
    ],
    [
      "Amos", 2, "2:1–3",
      "Moab's ruler, judges and cities will be destroyed because of its violence.",
      "Fulfilled",
      "Fulfilled through imperial conquest",
      "Moab was conquered by Babylon and later disappeared as an independent nation. Cross-references: 2:1 → Isaiah 11:14, Jeremiah 48:1; 2:2 → Isaiah 9:5, Jeremiah 48:24; 2:3 → Numbers 24:17, Psalms 2:10. Concordances: 2:1 → lime, punishment, transgressions; 2:2 → kirioth, shouting, tumult; 2:3 → slay, judge, princes."
    ],
    [
      "Amos", 2, "2:4–5",
      "Judah and Jerusalem will be consumed by fire because they rejected God's law.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Nebuchadnezzar captured and burned Jerusalem in 586 BC. Cross-references: 2:4 → Romans 1:25, Leviticus 26:14; 2:5 → Jeremiah 17:27, Hosea 8:14. Concordances: 2:4 → punishment, err, transgressions; 2:5 → palaces, devour, send."
    ],
    [
      "Amos", 2, "2:6–16",
      "Israel's injustice and immorality will bring crushing judgment from which warriors, horsemen and the swift cannot escape.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Assyria destroyed the northern kingdom despite its military resources. Cross-references: 2:6 → Isaiah 5:22, Ezekiel 23:5; 2:7 → Romans 2:24, 2 Samuel 12:14; 2:8 → 1 Corinthians 10:7, Isaiah 57:7; 2:9 → Genesis 15:16, Exodus 3:8; 2:10 → Acts 7:42, Exodus 3:8; 2:11 → Matthew 21:34, Deuteronomy 18:18; 2:12 → Isaiah 30:10, Jeremiah 11:21; 2:13 → Isaiah 7:13, Ezekiel 6:9; 2:14 → Isaiah 30:16, Job 11:20; 2:15 → Ezekiel 39:3, Psalms 33:16; 2:16 → Mark 14:52, Judges 4:17. Concordances: 2:6 → pair, shoes, punishment; 2:7 → pant, meek, profane; 2:8 → condemned, pledge, clothes; 2:9 → oaks, amorite, roots; 2:10 → amorite, led, possess; 2:11 → nazarites, raised, prophets; 2:12 → nazarites, prophesy, wine; 2:13 → sheaves, cart, pressed; 2:14 → flight, swift, force; 2:15 → handleth, rideth, swift; 2:16 → courageous, naked, flee."
    ],
    [
      "Amos", 3, "3:9–15",
      "An enemy will surround Samaria, destroy its strongholds and leave only a small remnant.",
      "Fulfilled",
      "Fulfilled",
      "Assyria besieged and captured Samaria, plundering its houses, palaces and religious sites. Cross-references: 3:9 → Deuteronomy 29:24, Jeremiah 22:8; 3:10 → James 5:3, Micah 6:10; 3:11 → Isaiah 7:17, Hosea 11:5; 3:12 → Romans 11:4, 1 Kings 20:30; 3:13 → Acts 2:40, Deuteronomy 8:19; 3:14 → 1 Kings 13:2, 2 Kings 23:15; 3:15 → Isaiah 5:9, Judges 3:20. Concordances: 3:9 → tumults, publish, ashdod; 3:10 → robbery, store, palaces; 3:11 → adversary, palaces, spoiled; 3:12 → couch, legs, corner; 3:13 → testify, hosts, jacob; 3:14 → visit, transgressions, altars; 3:15 → winter, ivory, summer."
    ],
    [
      "Amos", 4, "4:1–3",
      "Samaria's wealthy oppressors will be taken away through breaches in the city.",
      "Fulfilled",
      "Fulfilled through Assyrian captivity",
      "Samaria's elite were deported after the city's fall. Cross-references: 4:1 → James 5:1, Deuteronomy 28:33; 4:2 → Psalms 89:35–36, Isaiah 37:29; 4:3 → Matthew 16:26, 2 Kings 25:4. Concordances: 4:1 → crush, kine, masters; 4:2 → fishhooks, posterity, hooks; 4:3 → cow, breaches, palace."
    ],
    [
      "Amos", 4, "4:4–13",
      "Because Israel failed to return after famine, drought, crop disease, pestilence and war, it must prepare to meet God in judgment.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Earlier disciplinary disasters failed to produce repentance, and the kingdom was finally destroyed. Cross-references: 4:4 → Matthew 23:32, Ecclesiastes 11:9; 4:5 → Matthew 15:9, Hosea 9:1; 4:6 → Revelation 2:21, Leviticus 26:23; 4:7 → John 4:35, Exodus 8:22; 4:8 → Isaiah 9:12, Jeremiah 23:14; 4:9 → Deuteronomy 28:22, Isaiah 1:5; 4:10 → Exodus 8:19, Leviticus 26:16; 4:11 → 1 Corinthians 3:15, Genesis 19:24; 4:12 → Matthew 24:44, Isaiah 47:3; 4:13 → Matthew 9:4, Exodus 10:22. Concordances: 4:4 → transgress, tithes, gilgal; 4:5 → liketh, publish, leaven; 4:6 → cleanness, want, teeth; 4:7 → rained, withholden, whereupon; 4:8 → wandered, satisfied, returned; 4:9 → palmerworm, blasting, mildew; 4:10 → camps, stink, nostrils; 4:11 → firebrand, overthrew, overthrown; 4:12 → prepare, meet, thus; 4:13 → createth, formeth, declareth."
    ],
    [
      "Amos", 5, "5:1–3",
      "Israel's military population will be reduced so severely that only a small portion returns.",
      "Fulfilled",
      "Fulfilled through Assyrian warfare",
      "Assyrian conquest killed or deported much of the northern kingdom's population. Cross-references: 5:1 → Jeremiah 7:29, Ezekiel 26:17; 5:2 → Isaiah 3:8, Jeremiah 9:9; 5:3 → Romans 9:27, Deuteronomy 4:27. Concordances: 5:1 → lamentation, hear, word; 5:2 → virgin, raise, forsaken; 5:3 → leave, ten, thousand."
    ],
    [
      "Amos", 5, "5:4–9",
      "If Israel seeks the LORD rather than the condemned sanctuaries, it will live.",
      "Conditional",
      "Conditional call to repentance",
      "A faithful remnant survived, but the nation as a whole did not repent and was conquered. Cross-references: 5:4 → Matthew 7:8, Deuteronomy 30:1; 5:5 → Revelation 18:17, Leviticus 26:30; 5:6 → Mark 9:43, Deuteronomy 32:22; 5:7 → Isaiah 1:23, Ezekiel 3:20; 5:8 → Matthew 4:16, Genesis 7:11; 5:9 → Hebrews 11:34, 2 Kings 13:17. Concordances: 5:4 → live, seek, thus; 5:5 → beersheba, nought, gilgal; 5:6 → quench, bethel, devour; 5:7 → wormwood, leave, turn; 5:8 → orion, poureth, calleth; 5:9 → strengtheneth, fortress, spoiled."
    ],
    [
      "Amos", 5, "5:10–17",
      "Because justice has been corrupted, vineyards and houses will be lost, and mourning will fill the streets.",
      "Fulfilled",
      "Fulfilled",
      "Assyrian conquest deprived Israel's wealthy oppressors of their possessions and produced widespread death. Cross-references: 5:10 → John 3:20, 2 Chronicles 25:16; 5:11 → Revelation 11:8, Leviticus 26:16; 5:12 → James 5:4, Deuteronomy 31:21; 5:13 → 2 Timothy 3:1, Micah 2:3; 5:14 → Matthew 1:23, Exodus 3:12; 5:15 → Romans 7:15, Jeremiah 18:8; 5:16 → Revelation 18:10, Isaiah 15:2; 5:17 → Exodus 11:4, Isaiah 16:10. Concordances: 5:10 → rebuketh, uprightly, abhor; 5:11 → treading, hewn, burdens; 5:12 → bribe, manifold, afflict; 5:13 → prudent, silence, keep; 5:14 → live, seek, spoken; 5:15 → gracious, establish, hate; 5:16 → husbandman, skilful, highways; 5:17 → wailing, vineyards, through."
    ],
    [
      "Amos", 5, "5:18–20",
      "The anticipated day of the LORD will be darkness rather than light for unrepentant Israel.",
      "Fulfilled",
      "Fulfilled historically with future day-of-the-LORD implications",
      "Assyria's conquest demonstrated that covenant status did not protect an unrepentant nation. The language also informs later expectations of final judgment. Cross-references: 5:18 → 2 Peter 3:4, Isaiah 5:19; 5:19 → Acts 28:4, Joshua 10:18; 5:20 → Matthew 22:13, Isaiah 13:10. Concordances: 5:18 → woe, desire, darkness; 5:19 → bit, leaned, serpent; 5:20 → brightness, dark, darkness."
    ],
    [
      "Amos", 5, "5:21–27",
      "God will reject hypocritical worship and send Israel into captivity beyond Damascus.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Assyria deported Israel beyond Damascus. Acts 7:42–43 quotes this passage while describing Israel's persistent idolatry. Cross-references: 5:21 → Matthew 23:13, Genesis 8:21; 5:22 → 1 Samuel 15:22, Isaiah 66:3; 5:23 → Amos 6:5, Amos 8:3; 5:24 → Mark 12:32, Jeremiah 22:3; 5:25 → Acts 7:42, Deuteronomy 32:17; 5:26 → 1 Kings 11:33, Leviticus 18:21; 5:27 → Acts 7:43, 1 Kings 14:15. Concordances: 5:21 → assemblies, smell, solemn; 5:22 → accept, regard, fat; 5:23 → viols, melody, songs; 5:24 → stream, run, waters; 5:25 → sacrifices, offered, forty; 5:26 → chiun, moloch, star; 5:27 → beyond, damascus, captivity."
    ],
    [
      "Amos", 6, "6:1–7",
      "The complacent wealthy will be the first taken into captivity, and their feasting will end.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Assyria commonly deported leaders and elites first. Cross-references: 6:1 → Luke 6:24, Exodus 19:5; 6:2 → Isaiah 10:9, Ezekiel 31:2; 6:3 → Matthew 24:48, Isaiah 47:7; 6:4 → James 5:5, Isaiah 5:11–12; 6:5 → Revelation 18:22, Isaiah 5:12; 6:6 → Matthew 26:7, Genesis 49:22; 6:7 → Luke 21:24, Deuteronomy 28:41. Concordances: 6:1 → ease, named, woe; 6:2 → calneh, gath, hamath; 6:3 → seat, violence, far; 6:4 → couches, stall, beds; 6:5 → chant, invent, viol; 6:6 → ointments, bowls, anoint; 6:7 → banquet, captive, stretched."
    ],
    [
      "Amos", 6, "6:8–14",
      "Israel's cities will be destroyed, and a nation will afflict the land from Hamath to the wilderness.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Assyria conquered the northern kingdom throughout the stated territorial range. Cross-references: 6:8 → Hebrews 6:13, Leviticus 26:11; 6:9 → 1 Samuel 2:33, Isaiah 14:21; 6:10 → 2 Kings 23:16, Jeremiah 16:6; 6:11 → Luke 19:44, Isaiah 10:5; 6:12 → Acts 7:51, Hosea 10:4; 6:13 → John 16:20, Judges 9:19; 6:14 → Numbers 34:7, 2 Kings 14:25. Concordances: 6:8 → abhor, excellency, palaces; 6:9 → remain, ten, die; 6:10 → uncle, burneth, mention; 6:11 → clefts, commandeth, breaches; 6:12 → hemlock, plow, gall; 6:13 → nought, horns, rejoice; 6:14 → hemath, afflict, entering."
    ],
    [
      "Amos", 7, "7:1–3",
      "Amos sees a threatened locust judgment, but God relents after intercession.",
      "Conditional",
      "Threatened judgment withheld",
      "The locust destruction shown in the vision was not carried out in its announced form. Cross-references: 7:1 → Exodus 10:12, Isaiah 33:4; 7:2 → James 5:15, Exodus 10:15; 7:3 → James 5:16, Exodus 32:14. Concordances: 7:1 → growth, mowings, shooting; 7:2 → eating, forgive, grass; 7:3 → repented, saith, this."
    ],
    [
      "Amos", 7, "7:4–6",
      "Amos sees a consuming fire judgment, but God again relents after intercession.",
      "Conditional",
      "Threatened judgment withheld",
      "The comprehensive fiery judgment was not executed in the form shown. Cross-references: 7:4 → Revelation 4:1, Exodus 9:23; 7:5 → Isaiah 1:9, Jeremiah 30:19; 7:6 → Exodus 32:14, Jeremiah 26:19. Concordances: 7:4 → contend, devoured, deep; 7:5 → beseech, cease, small; 7:6 → repented, saith, also."
    ],
    [
      "Amos", 7, "7:7–9",
      "God's plumbline signifies that Israel will no longer be passed over; its sanctuaries will be desolate and Jeroboam's house will fall by the sword.",
      "Fulfilled",
      "Fulfilled",
      "Jeroboam II's dynasty ended violently, and Assyria destroyed the northern sanctuaries and kingdom. Cross-references: 7:7 → Revelation 11:1, 2 Kings 21:13; 7:8 → 2 Kings 21:13, Isaiah 28:17; 7:9 → Leviticus 26:30, 2 Kings 15:8. Concordances: 7:7 → plumbline, shewed, wall; 7:8 → plumbline, amos, seest; 7:9 → sanctuaries, waste, jeroboam."
    ],
    [
      "Amos", 7, "7:16–17",
      "Amaziah's household will suffer violence and shame, his land will be divided, he will die in a foreign land and Israel will go into captivity.",
      "Fulfilled",
      "Fulfilled broadly through Assyrian conquest",
      "Israel was exiled, its lands redistributed and its religious leadership removed. Amaziah's individual end is not separately narrated. Cross-references: 7:16 → 1 Kings 13:1, Isaiah 30:10; 7:17 → Leviticus 26:33, Isaiah 13:16. Concordances: 7:16 → drop, sayest, prophesy; 7:17 → line, polluted, harlot."
    ],
    [
      "Amos", 8, "8:1–3",
      "The basket of summer fruit signifies that Israel's end has arrived and its songs will become mourning.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "The northern kingdom ended with Samaria's fall. Cross-references: 8:1 → Jeremiah 24:1, Amos 7:1; 8:2 → Genesis 6:13, Isaiah 28:4; 8:3 → Isaiah 37:36, Jeremiah 22:18. Concordances: 8:1 → basket, summer, shewed; 8:2 → amos, basket, summer; 8:3 → howlings, songs, bodies."
    ],
    [
      "Amos", 8, "8:4–10",
      "Dishonest merchants and oppressors will experience trembling land, darkness and national mourning.",
      "Fulfilled",
      "Broadly fulfilled; astronomical details disputed",
      "Assyrian conquest produced death and mourning. The darkened-sun language may be poetic judgment imagery or may include an eclipse or other historical sign. Cross-references: 8:4 → James 5:6, 1 Kings 22:19; 8:5 → Colossians 2:16, Isaiah 58:13; 8:6 → Joel 3:3, Zechariah 5:6; 8:7 → Luke 2:32, Deuteronomy 33:26; 8:8 → Matthew 24:30, Isaiah 5:25; 8:9 → Matthew 24:29, Exodus 10:21; 8:10 → Luke 7:12, Isaiah 15:2. Concordances: 8:4 → swallow, needy, fail; 8:5 → falsifying, balances, making; 8:6 → pair, shoes, refuse; 8:7 → excellency, sworn, forget; 8:8 → drowned, tremble, wholly; 8:9 → darken, clear, noon; 8:10 → baldness, songs, lamentation."
    ],
    [
      "Amos", 8, "8:11–14",
      "A famine of hearing the words of the LORD will come, and people will search unsuccessfully for divine guidance.",
      "Fulfilled",
      "Fulfilled covenantally",
      "Israel lost its prophetic and sanctuary institutions during exile, and its idolatrous worshippers fell. Cross-references: 8:11 → Matthew 9:36, 2 Chronicles 15:3; 8:12 → Matthew 24:23, Daniel 12:4; 8:13 → Deuteronomy 32:25, Isaiah 41:17; 8:14 → Acts 24:14, Deuteronomy 33:11. Concordances: 8:11 → thirst, hearing, famine; 8:12 → wander, fro, run; 8:13 → virgins, thirst, faint; 8:14 → beersheba, swear, dan."
    ],
    [
      "Amos", 9, "9:1–10",
      "No hiding place will enable rebellious Israel to escape judgment, though God will sift and preserve a remnant.",
      "Fulfilled",
      "Fulfilled through Assyria and preservation of survivors",
      "The northern kingdom was destroyed, yet Israelites survived and some later joined the restored covenant community. Cross-references: 9:1 → John 1:32, Joshua 10:18; 9:2 → Luke 10:18, Isaiah 2:19; 9:3 → Isaiah 27:1, Jeremiah 16:16; 9:4 → Exodus 14:24, Leviticus 26:33; 9:5 → Matthew 7:27, Isaiah 8:7; 9:6 → Genesis 7:11, Jeremiah 5:22; 9:7 → 2 Kings 16:9, Isaiah 20:4; 9:8 → Romans 11:1, Genesis 6:7; 9:9 → Luke 22:31, Leviticus 26:33; 9:10 → Matthew 3:10, Isaiah 5:19. Concordances: 9:1 → lintel, escapeth, fleeth; 9:2 → climb, dig, hell; 9:3 → bite, bottom, carmel; 9:4 → command, slay, captivity; 9:5 → drowned, melt, wholly; 9:6 → stories, buildeth, founded; 9:7 → caphtor, kir, ethiopians; 9:8 → sinful, saving, utterly; 9:9 → sifted, sieve, sift; 9:10 → prevent, overtake, sinners."
    ],
    [
      "Amos", 9, "9:11–12",
      "God will raise the fallen tabernacle of David so that the restored people may possess the remnant of Edom and the called nations.",
      "Partial / ongoing",
      "New Testament application to Gentile inclusion",
      "Acts 15:15–18 applies this passage to the inclusion of Gentiles through Christ. The Greek wording quoted in Acts differs from the KJV's Masoretic wording concerning Edom. Cross-references: 9:11 → Luke 1:31, Isaiah 5:5; 9:12 → Acts 15:17, Genesis 27:29. Concordances: 9:11 → ruins, close, breaches; 9:12 → edom, remnant, doeth."
    ],
    [
      "Amos", 9, "9:13–15",
      "Israel will be restored to its cities and land with extraordinary fruitfulness and will ultimately not be uprooted.",
      "Partial / ongoing",
      "Post-exilic restoration fulfilled; permanent security future",
      "Returned exiles rebuilt cities and cultivated the land, but later uprootings show that the absolute final form remains future or spiritually interpreted. Cross-references: 9:13 → John 4:35, Leviticus 26:5; 9:14 → Isaiah 61:4, Jeremiah 16:15; 9:15 → Isaiah 60:21, Jeremiah 16:15. Concordances: 9:13 → reaper, treader, plowman; 9:14 → inhabit, gardens, plant; 9:15 → pulled, plant, given."
    ],
    [
      "Obadiah", 1, "1:1–9",
      "Edom will be brought down from its secure mountain strongholds, robbed by allies and deprived of wisdom and military power.",
      "Fulfilled",
      "Fulfilled progressively",
      "Edom suffered Babylonian, Nabatean and later conquest and lost its historic territory. Cross-references: 1:1 → Matthew 24:6, Isaiah 18:2; 1:2 → Luke 1:51, Numbers 24:18; 1:3 → Revelation 18:7, Isaiah 10:14; 1:4 → Isaiah 14:12, Jeremiah 49:16; 1:5 → Revelation 18:10, Isaiah 14:12; 1:6 → Matthew 6:19, Isaiah 10:13; 1:7 → John 13:18, Isaiah 19:11; 1:8 → 1 Corinthians 3:19, Isaiah 19:3; 1:9 → Deuteronomy 2:5, Isaiah 19:16. Concordances: 1:1 → ambassador, rumour, obadiah; 1:2 → despised, greatly, small; 1:3 → clefts, dwellest, deceived; 1:4 → nest, eagle, exalt; 1:5 → grapegatherers, robbers, stolen; 1:6 → hidden, searched, esau; 1:7 → confederacy, wound, deceived; 1:8 → edom, esau, understanding; 1:9 → teman, dismayed, slaughter."
    ],
    [
      "Obadiah", 1, "1:10–14",
      "Edom will be judged because it rejoiced over Jerusalem's destruction and assisted those attacking and capturing Judah.",
      "Fulfilled",
      "Fulfilled",
      "Edom was conquered, displaced and eventually ceased to exist as an independent nation. Cross-references: 1:10 → Psalms 132:18, Jeremiah 12:14; 1:11 → Joel 3:3, Nahum 3:10; 1:12 → Matthew 27:40, Psalms 22:17; 1:13 → Psalms 22:17, Ezekiel 35:5; 1:14 → Jeremiah 30:7, Amos 1:6. Concordances: 1:10 → violence, cover, shame; 1:11 → foreigners, stoodest, forces; 1:12 → proudly, distress, rejoiced; 1:13 → calamity, substance, shouldest; 1:14 → crossway, distress, escape."
    ],
    [
      "Obadiah", 1, "1:15–16",
      "The day of the LORD is near upon all nations, and the violence done by them will return upon their own heads.",
      "Partial / ongoing",
      "Historically demonstrated; final universal judgment future",
      "Edom and other hostile nations experienced reciprocal judgment, while the worldwide scope points toward final judgment. Cross-references: 1:15 → James 2:13, Judges 1:7; 1:16 → 1 Peter 4:17, Psalms 75:8. Concordances: 1:15 → reward, heathen, near; 1:16 → swallow, drunk, continually."
    ],
    [
      "Obadiah", 1, "1:17–21",
      "Deliverance and holiness will be found on Mount Zion, Jacob will possess its inheritance, Edom will be consumed and the kingdom will belong to the LORD.",
      "Partial / ongoing",
      "Historical restoration and Messianic fulfillment inaugurated",
      "Judah returned to Zion and later gained power over Edomite territory. God's complete universal kingdom remains future. Cross-references: 1:17 → Revelation 21:27, Isaiah 1:27; 1:18 → 1 Corinthians 3:12, Isaiah 5:24; 1:19 → Numbers 24:18, Joshua 13:2; 1:20 → Luke 4:26, Jeremiah 3:18; 1:21 → Luke 1:32, Genesis 25:23. Concordances: 1:17 → possessions, deliverance, holiness; 1:18 → remaining, stubble, kindle; 1:19 → fields, plain, esau; 1:20 → sepharad, zarephath, canaanites; 1:21 → saviours, esau, zion."
    ],
    [
      "Jonah", 3, "3:4–10",
      "Nineveh will be overthrown in forty days.",
      "Conditional",
      "Announced judgment withheld after repentance",
      "The king and people repented, and God did not carry out the threatened destruction. Jesus refers to Nineveh's repentance in Matthew 12:41. Cross-references: 3:4 → Deuteronomy 18:22, 2 Kings 20:1; 3:5 → Matthew 12:41, Exodus 9:18; 3:6 → Matthew 11:21, 1 Kings 21:27; 3:7 → Romans 8:20, Joel 1:18; 3:8 → Matthew 3:8, Isaiah 55:6; 3:9 → Luke 15:18, 2 Samuel 12:22; 3:10 → Luke 11:32, Exodus 32:14. Concordances: 3:4 → overthrown, jonah, nineveh; 3:5 → proclaimed, nineveh, greatest; 3:6 → nineveh, robe, ashes; 3:7 → published, proclaimed, nineveh; 3:8 → mightily, sackcloth, violence; 3:9 → fierce, repent, perish; 3:10 → repented, works, turned."
    ],
    [
      "Micah", 1, "1:2–7",
      "Samaria will become a heap, its foundations exposed and its idols destroyed.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Assyria captured and destroyed Samaria in 722 BC. Cross-references: 1:2 → Revelation 2:7, 1 Kings 22:28; 1:3 → Deuteronomy 33:29, Isaiah 2:10; 1:4 → 2 Peter 3:10, Amos 9:5; 1:5 → 1 Thessalonians 2:15, Isaiah 50:1; 1:6 → Matthew 24:2, 2 Kings 19:25; 1:7 → Revelation 18:3, Leviticus 26:30. Concordances: 1:2 → witness, hearken, temple; 1:3 → tread, places, cometh; 1:4 → cleft, steep, wax; 1:5 → transgression, samaria, sins; 1:6 → plantings, discover, foundations; 1:7 → hires, hire, beaten."
    ],
    [
      "Micah", 1, "1:8–16",
      "Judgment will reach Judah's cities and approach Jerusalem, producing mourning, defeat and exile.",
      "Fulfilled",
      "Fulfilled through Assyrian and Babylonian invasions",
      "Assyria devastated many Judean cities, and Babylon later completed Judah's exile. Cross-references: 1:8 → Isaiah 13:21, Jeremiah 9:10; 1:9 → Isaiah 1:5, Jeremiah 30:11–12; 1:10 → Jeremiah 6:26, Amos 5:13; 1:11 → Isaiah 16:2, Jeremiah 13:22; 1:12 → Isaiah 45:7, Jeremiah 8:15; 1:13 → Revelation 2:14, Genesis 19:17; 1:14 → Isaiah 30:6, Joshua 15:44; 1:15 → Isaiah 7:17, Jeremiah 49:1; 1:16 → Deuteronomy 28:41, Isaiah 3:16. Concordances: 1:8 → wail, owls, stripped; 1:9 → incurable, wound, gate; 1:10 → aphrah, roll, gath; 1:11 → saphir, zaanan, bethezel; 1:12 → maroth, carefully, inhabitant; 1:13 → swift, lachish, inhabitant; 1:14 → moreshethgath, achzib, presents; 1:15 → mareshah, adullam, heir; 1:16 → poll, delicate, baldness."
    ],
    [
      "Micah", 2, "2:1–5",
      "Those who seize fields and houses will lose their own inheritance when disaster comes.",
      "Fulfilled",
      "Fulfilled through conquest and exile",
      "Foreign armies confiscated the land and possessions of Judah's oppressive elites. Cross-references: 2:1 → Matthew 27:1, Deuteronomy 28:32; 2:2 → 1 Timothy 6:10, 2 Kings 9:26; 2:3 → James 2:13, Isaiah 2:11; 2:4 → Mark 12:12, Numbers 23:18; 2:5 → 1 Chronicles 16:18, Hosea 9:3. Concordances: 2:1 → practise, beds, devise; 2:2 → covet, oppress, heritage; 2:3 → haughtily, devise, necks; 2:4 → doleful, lament, turning; 2:5 → cord, lot, congregation."
    ],
    [
      "Micah", 2, "2:6–11",
      "False prophets who reject warnings of judgment will be disgraced, and the polluted land will provide no lasting rest.",
      "Fulfilled",
      "Fulfilled in Judah's exile",
      "Jerusalem's false assurances failed, and the people were removed from the land. Cross-references: 2:6 → 1 Thessalonians 2:15, Isaiah 30:10; 2:7 → Matthew 3:8, Isaiah 50:2; 2:8 → Isaiah 9:21, 2 Samuel 20:19; 2:9 → Matthew 23:13, Jeremiah 10:20; 2:10 → Hebrews 4:1, Leviticus 18:24; 2:11 → 2 Corinthians 11:13, 1 Kings 22:21. Concordances: 2:6 → prophesy, shame, take; 2:7 → straitened, uprightly, walketh; 2:8 → averse, securely, late; 2:9 → pleasant, houses, women; 2:10 → polluted, destruction, sore; 2:11 → falsehood, walking, prophesy."
    ],
    [
      "Micah", 2, "2:12–13",
      "God will gather Jacob's remnant like a flock, and their king will lead them through the opened way.",
      "Partial / ongoing",
      "Post-exilic and Messianic fulfillment",
      "A remnant returned from Babylon. Christians identify the ultimate shepherd-king and breaker with Christ. Cross-references: 2:12 → Isaiah 11:11, Jeremiah 3:18; 2:13 → John 10:27, Exodus 14:19. Concordances: 2:12 → fold, bozrah, assemble; 2:13 → breaker, passed, broken."
    ],
    [
      "Micah", 3, "3:1–4",
      "Corrupt rulers who oppress the people will cry to God but receive no answer during judgment.",
      "Fulfilled",
      "Fulfilled through conquest",
      "Judah's rulers lost authority and protection when Babylon destroyed Jerusalem. Cross-references: 3:1 → 1 Corinthians 6:5, Isaiah 10:2; 3:2 → Luke 19:14, Isaiah 3:15; 3:3 → Isaiah 3:15, Ezekiel 11:3; 3:4 → Matthew 7:22, Deuteronomy 31:17. Concordances: 3:1 → heads, princes, judgment; 3:2 → pluck, skin, bones; 3:3 → chop, flay, caldron; 3:4 → behaved, ill, doings."
    ],
    [
      "Micah", 3, "3:5–7",
      "False prophets will experience darkness, shame and silence because God will not answer them.",
      "Fulfilled",
      "Fulfilled",
      "Their promises of peace were disproved by Jerusalem's destruction. Cross-references: 3:5 → Matthew 7:15, Isaiah 3:12; 3:6 → Isaiah 8:20, Jeremiah 15:9; 3:7 → 2 Timothy 3:8, Exodus 8:18. Concordances: 3:5 → bite, mouths, err; 3:6 → divine, dark, vision; 3:7 → seers, diviners, confounded."
    ],
    [
      "Micah", 3, "3:9–12",
      "Zion will be plowed like a field, Jerusalem will become heaps and the temple mountain will become wooded heights.",
      "Fulfilled",
      "Fulfilled through Babylonian destruction",
      "Jeremiah 26:18 cites this prophecy as spoken by Micah. Babylon destroyed Jerusalem and the temple, though the city was later rebuilt. Cross-references: 3:9 → Exodus 3:16, Leviticus 26:15; 3:10 → John 11:50, Jeremiah 22:13; 3:11 → Matthew 3:9, Isaiah 1:23; 3:12 → Matthew 24:2, Isaiah 2:2. Concordances: 3:9 → pervert, equity, abhor; 3:10 → zion, build, iniquity; 3:11 → divine, lean, hire; 3:12 → plowed, heaps, forest."
    ],
    [
      "Micah", 4, "4:1–5",
      "In the last days, nations will come to the LORD's mountain for instruction, and warfare will give way to peace.",
      "Partial / ongoing",
      "Gospel gathering inaugurated; universal peace future",
      "God's word has gone from Jerusalem to the nations, but universal disarmament and peace have not yet occurred. Cross-references: 4:1 → Acts 2:17, Genesis 49:1; 4:2 → Matthew 28:19, Isaiah 2:3; 4:3 → Matthew 25:31, 1 Samuel 2:10; 4:4 → Leviticus 26:6, 1 Kings 5:5; 4:5 → Colossians 2:6, Jeremiah 32:40. Concordances: 4:1 → flow, exalted, hills; 4:2 → paths, teach, mountain; 4:3 → plowshares, pruninghooks, spears; 4:4 → fig, vine, sit; 4:5 → walk, ever, name."
    ],
    [
      "Micah", 4, "4:6–8",
      "God will gather the lame and outcast remnant and restore dominion to Zion.",
      "Partial / ongoing",
      "Return from exile fulfilled; Messianic kingdom ongoing",
      "The exiles returned, and Christian interpretation associates restored Davidic dominion with Christ. Cross-references: 4:6 → John 10:16, Isaiah 35:3; 4:7 → Luke 1:33, Psalms 2:6; 4:8 → Matthew 21:33, Numbers 24:19. Concordances: 4:6 → halteth, assemble, driven; 4:7 → halted, henceforth, remnant; 4:8 → tower, dominion, flock."
    ],
    [
      "Micah", 4, "4:9–10",
      "Judah will go to Babylon but will afterward be delivered and redeemed from its enemies.",
      "Fulfilled",
      "Fulfilled explicitly",
      "Judah was exiled to Babylon and later released under Cyrus of Persia. Cross-references: 4:9 → Isaiah 3:1, Jeremiah 30:6–7; 4:10 → John 16:20, 2 Kings 20:18. Concordances: 4:9 → pangs, counsellor, aloud; 4:10 → pain, travail, redeem."
    ],
    [
      "Micah", 4, "4:11–13",
      "Nations gathered against Zion will unknowingly be gathered for their own judgment, and Zion will thresh them.",
      "Partial / ongoing",
      "Historical victories possible; final scope disputed",
      "Jewish victories in the post-exilic and Maccabean periods provide partial parallels. Many interpreters expect a future fulfillment. Cross-references: 4:11 → Isaiah 5:25, Ezekiel 38:17; 4:12 → Luke 3:17, Isaiah 10:7; 4:13 → Revelation 2:26, Deuteronomy 33:25. Concordances: 4:11 → defiled, eye, look; 4:12 → sheaves, floor, thoughts; 4:13 → thresh, hoofs, consecrate."
    ],
    [
      "Micah", 5, "5:1",
      "Jerusalem will be besieged, and Israel's ruler or judge will be struck upon the cheek.",
      "Fulfilled",
      "Fulfilled in the humiliation of Judah's monarchy",
      "Jerusalem was besieged, and Zedekiah and the royal house were captured and humiliated by Babylon. Cross-references: 5:1 → Luke 19:43, Genesis 49:10. Concordances: 5:1 → troops, cheek, siege."
    ],
    [
      "Micah", 5, "5:2",
      "A ruler of Israel whose origins are from ancient days will come from Bethlehem Ephratah.",
      "Fulfilled",
      "Fulfilled in Jesus Christ",
      "Matthew 2:1–6 cites the prophecy when Jesus is born in Bethlehem. Cross-references: 5:2 → Matthew 2:6, Genesis 49:10. Concordances: 5:2 → ephratah, goings, bethlehem."
    ],
    [
      "Micah", 5, "5:3–6",
      "The promised ruler will shepherd in the LORD's strength, become great to the ends of the earth and bring peace and deliverance.",
      "Partial / ongoing",
      "Messianic fulfillment inaugurated; universal security future",
      "Jesus fulfills the shepherd-ruler identity. His worldwide visible rule and complete deliverance from hostile powers remain future. Cross-references: 5:3 → Matthew 1:21, 1 Kings 14:16; 5:4 → Matthew 2:6, Exodus 23:21; 5:5 → John 14:27, Psalms 72:7; 5:6 → Luke 1:71, 2 Kings 19:32. Concordances: 5:3 → travaileth, remnant, return; 5:4 → majesty, ends, feed; 5:5 → assyrian, principal, palaces; 5:6 → entrances, nimrod, treadeth."
    ],
    [
      "Micah", 5, "5:7–9",
      "Jacob's remnant will be among many peoples like refreshing dew and a powerful lion.",
      "Partial / ongoing",
      "Diaspora and restored-remnant fulfillment; complete dominance disputed",
      "Jewish communities remained among many nations, and the gospel went outward through a Jewish remnant. The military imagery is interpreted differently. Cross-references: 5:7 → Matthew 28:19, Psalms 72:6; 5:8 → Hebrews 2:3, Genesis 49:9; 5:9 → Luke 19:27, Isaiah 1:25. Concordances: 5:7 → tarrieth, showers, waiteth; 5:8 → teareth, treadeth, forest; 5:9 → adversaries, lifted, enemies."
    ],
    [
      "Micah", 5, "5:10–15",
      "God will remove military dependence, fortified cities, witchcraft and idols and will judge disobedient nations.",
      "Partial / ongoing",
      "Idolatrous institutions judged; final purification future",
      "Exile destroyed Judah's former military and idolatrous structures. Complete purification and judgment of all nations remain future. Cross-references: 5:10 → Hosea 1:7, Zechariah 9:10; 5:11 → Isaiah 2:12, Ezekiel 38:11; 5:12 → Revelation 19:20, Isaiah 2:18; 5:13 → Isaiah 17:7, Ezekiel 6:9; 5:14 → Psalms 149:7, Jeremiah 12:17; 5:15 → 2 Thessalonians 1:8, Psalms 149:7. Concordances: 5:10 → chariots, horses, destroy; 5:11 → throw, holds, strong; 5:12 → witchcrafts, soothsayers, cut; 5:13 → standing, graven, images; 5:14 → groves, pluck, destroy; 5:15 → execute, vengeance, fury."
    ],
    [
      "Micah", 6, "6:9–16",
      "Dishonest wealth and the statutes of Omri and Ahab will bring hunger, failed harvests, desolation and reproach.",
      "Fulfilled",
      "Fulfilled through conquest",
      "Israel and Judah lost their produce, wealth and cities under Assyria and Babylon. Cross-references: 6:9 → Revelation 3:19, Isaiah 9:13; 6:10 → James 5:1, Ezekiel 45:9; 6:11 → Hosea 12:7, Leviticus 19:36; 6:12 → Acts 24:9, Isaiah 1:23; 6:13 → Acts 12:23, Leviticus 26:16; 6:14 → Leviticus 26:26, Deuteronomy 32:22; 6:15 → Leviticus 26:16, Deuteronomy 28:38; 6:16 → Revelation 2:20, 1 Kings 9:8. Concordances: 6:9 → crieth, rod, appointed; 6:10 → scant, abominable, treasures; 6:11 → weights, balances, bag; 6:12 → deceitful, lies, violence; 6:13 → smiting, making, sick; 6:14 → deliverest, casting, satisfied; 6:15 → olives, reap, tread; 6:16 → hissing, counsels, omri."
    ],
    [
      "Micah", 7, "7:8–13",
      "Zion will rise after falling and be vindicated over its enemies, though the land first becomes desolate because of its inhabitants.",
      "Partial / ongoing",
      "Return from exile fulfilled; final vindication future",
      "Jerusalem was restored after Babylon, but the complete international gathering and vindication remain disputed. Cross-references: 7:8 → Matthew 4:16, Psalms 35:19; 7:9 → 1 Corinthians 4:5, Leviticus 26:41; 7:10 → Matthew 27:43, 2 Kings 9:33; 7:11 → Isaiah 54:2, Daniel 9:25; 7:12 → Isaiah 11:16, Jeremiah 3:18; 7:13 → Luke 21:20, Leviticus 26:33. Concordances: 7:8 → enemy, sit, darkness; 7:9 → execute, plead, indignation; 7:10 → mire, trodden, streets; 7:11 → decree, walls, removed; 7:12 → fortified, fortress, assyria; 7:13 → notwithstanding, doings, desolate."
    ],
    [
      "Micah", 7, "7:14–17",
      "God will again show wonders like the Exodus, and the nations will fear and submit.",
      "Partial / ongoing",
      "Historical restoration occurred; full international submission future",
      "The return from Babylon displayed God's preserving power, but the complete response of the nations has not occurred. Cross-references: 7:14 → Matthew 2:6, Numbers 23:9; 7:15 → Exodus 3:20, Isaiah 11:16; 7:16 → Revelation 11:18, Isaiah 52:15; 7:17 → Revelation 3:9, Genesis 3:14. Concordances: 7:14 → solitarily, carmel, heritage; 7:15 → marvellous, coming, shew; 7:16 → deaf, confounded, ears; 7:17 → lick, worms, holes."
    ],
    [
      "Micah", 7, "7:18–20",
      "God will pardon iniquity, cast sins into the sea and fulfill the covenant promises made to Abraham and Jacob.",
      "Partial / ongoing",
      "Fulfilled through restoration and ultimately through Christ",
      "God restored a remnant after exile. Christians understand complete forgiveness and covenant mercy as secured through Christ. Cross-references: 7:18 → Luke 24:47, Numbers 23:21; 7:19 → Titus 2:14, Deuteronomy 30:3; 7:20 → Luke 1:54, Genesis 12:2. Concordances: 7:18 → pardoneth, retaineth, delighteth; 7:19 → subdue, depths, compassion; 7:20 → perform, sworn, wilt."
    ],
    [
      "Nahum", 1, "1:1–8",
      "The LORD will take vengeance upon his enemies while remaining a stronghold for those who trust him.",
      "Fulfilled",
      "Fulfilled against Nineveh with continuing final-judgment implications",
      "Nineveh and Assyria were overthrown, while Judah survived Assyria's earlier attempt to capture Jerusalem. Cross-references: 1:1 → 2 Kings 19:36, Isaiah 10:5; 1:2 → Romans 2:5, Leviticus 26:28; 1:3 → Matthew 26:64, Psalms 50:3; 1:4 → Matthew 8:26, Joshua 3:13; 1:5 → 2 Peter 3:7, Psalms 98:7; 1:6 → Revelation 6:17, Deuteronomy 32:22; 1:7 → Matthew 7:23, 1 Chronicles 5:20; 1:8 → Matthew 7:27, Isaiah 8:7. Concordances: 1:1 → nahum, elkoshite, nineveh; 1:2 → revengeth, reserveth, furious; 1:3 → acquit, slow, storm; 1:4 → drieth, rebuketh, languisheth; 1:5 → quake, melt, hills; 1:6 → fierceness, thrown, rocks; 1:7 → knoweth, trouble, trust; 1:8 → overrunning, pursue, flood."
    ],
    [
      "Nahum", 1, "1:9–15",
      "Assyria's affliction of Judah will end, its yoke will be broken and the wicked messenger will no longer pass through Judah.",
      "Fulfilled",
      "Fulfilled",
      "Nineveh fell in 612 BC, and the Assyrian Empire soon ceased to dominate Judah. Cross-references: 1:9 → Acts 4:25, 1 Samuel 3:12; 1:10 → 1 Thessalonians 5:2, 2 Samuel 23:6; 1:11 → 2 Kings 19:22, Isaiah 10:7; 1:12 → Revelation 7:16, Exodus 12:12; 1:13 → Leviticus 26:13, Isaiah 9:4; 1:14 → Exodus 12:12, Leviticus 26:30; 1:15 → Luke 2:10, Isaiah 29:7. Concordances: 1:9 → imagine, utter, affliction; 1:10 → folden, drunkards, fully; 1:11 → imagineth, counsellor, wicked; 1:12 → quiet, afflict, afflicted; 1:13 → sunder, burst, bonds; 1:14 → vile, sown, molten; 1:15 → publisheth, vows, solemn."
    ],
    [
      "Nahum", 2, "2:1–13",
      "Nineveh will be attacked, its gates opened, palace dissolved, inhabitants scattered and treasures plundered.",
      "Fulfilled",
      "Fulfilled",
      "A coalition of Babylonians and Medes captured and destroyed Nineveh in 612 BC. Cross-references: 2:1 → Isaiah 14:6, Jeremiah 25:9; 2:2 → Genesis 49:22, Isaiah 10:5; 2:3 → Revelation 6:4, Isaiah 14:8; 2:4 → Isaiah 37:24, Jeremiah 4:13; 2:5 → Isaiah 5:27, Jeremiah 46:12; 2:6 → 2 Peter 3:10, Isaiah 45:1; 2:7 → Luke 23:27, Isaiah 32:12; 2:8 → Revelation 17:1, Isaiah 13:14; 2:9 → Isaiah 33:1, Jeremiah 25:34; 2:10 → Revelation 18:21, Joshua 2:11; 2:11 → Genesis 49:9, Isaiah 5:29; 2:12 → Isaiah 10:6, Jeremiah 51:34; 2:13 → Joshua 11:9, 2 Kings 19:23. Concordances: 2:1 → dasheth, munition, fortify; 2:2 → emptiers, marred, emptied; 2:3 → torches, terribly, flaming; 2:4 → justle, torches, lightnings; 2:5 → recount, worthies, stumble; 2:6 → dissolved, palace, rivers; 2:7 → huzzab, tabering, maids; 2:8 → nineveh, pool, flee; 2:9 → furniture, store, pleasant; 2:10 → blackness, melteth, void; 2:11 → feedingplace, whelp, lions; 2:12 → lionesses, ravin, strangled; 2:13 → smoke, lions, devour."
    ],
    [
      "Nahum", 3, "3:1–7",
      "Nineveh, the bloody and deceptive city, will be publicly shamed and made desolate.",
      "Fulfilled",
      "Fulfilled",
      "Nineveh was destroyed and eventually became an abandoned ruin. Cross-references: 3:1 → Isaiah 17:14, Ezekiel 24:6; 3:2 → Isaiah 9:5, Jeremiah 47:3; 3:3 → 2 Kings 19:35, Isaiah 34:3; 3:4 → Revelation 17:1, Isaiah 23:15–16; 3:5 → Isaiah 47:2–3, Jeremiah 13:22; 3:6 → Jude 1:7, 1 Kings 9:7; 3:7 → Revelation 18:10, Numbers 16:34. Concordances: 3:1 → robbery, departeth, bloody; 3:2 → rattling, pransing, jumping; 3:3 → horseman, corpses, glittering; 3:4 → wellfavoured, witchcrafts, selleth; 3:5 → skirts, discover, nakedness; 3:6 → gazingstock, filth, vile; 3:7 → bemoan, comforters, nineveh."
    ],
    [
      "Nahum", 3, "3:8–13",
      "Nineveh will prove no more secure than Egyptian Thebes, and its fortresses and defenders will fail.",
      "Fulfilled",
      "Fulfilled",
      "Despite extensive defenses, Nineveh fell to the Babylonian-Median coalition. Cross-references: 3:8 → Isaiah 19:5, Jeremiah 46:25; 3:9 → Isaiah 20:5, Jeremiah 46:9; 3:10 → 2 Kings 8:12, Isaiah 13:6; 3:11 → Luke 23:30, Psalms 75:8; 3:12 → Revelation 6:13, Isaiah 28:4; 3:13 → Isaiah 19:16, Jeremiah 50:37. Concordances: 3:8 → populous, rampart, situate; 3:9 → lubim, infinite, helpers; 3:10 → dashed, lots, honourable; 3:11 → drunken, enemy, hid; 3:12 → eater, firstripe, holds; 3:13 → wide, bars, devour."
    ],
    [
      "Nahum", 3, "3:14–19",
      "Nineveh's leaders and merchants will disappear, its wound will be incurable and surrounding peoples will celebrate its fall.",
      "Fulfilled",
      "Fulfilled",
      "Assyria never recovered its imperial power after Nineveh's destruction. Cross-references: 3:14 → Isaiah 8:9, Jeremiah 46:3; 3:15 → Exodus 10:13, Joel 2:25; 3:16 → Genesis 15:5, Jeremiah 33:22; 3:17 → Revelation 9:7, Jeremiah 51:27; 3:18 → Revelation 6:15, Exodus 15:16; 3:19 → Revelation 13:7, Isaiah 10:6. Concordances: 3:14 → brickkiln, fortify, morter; 3:15 → cankerworm, locusts, devour; 3:16 → cankerworm, spoileth, fleeth; 3:17 → crowned, hedges, grasshoppers; 3:18 → slumber, gathereth, nobles; 3:19 → bruit, clap, bruise."
    ],
    [
      "Habakkuk", 1, "1:5–11",
      "God will raise the fierce Chaldeans to conquer lands and punish Judah.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Nebuchadnezzar's Babylonian Empire conquered Judah and destroyed Jerusalem. Cross-references: 1:5 → Acts 13:40, Deuteronomy 4:27; 1:6 → Deuteronomy 28:49, Isaiah 23:13; 1:7 → Isaiah 14:17, Zephaniah 2:15; 1:8 → Matthew 24:28, Deuteronomy 28:49; 1:9 → Romans 9:27, Genesis 41:49; 1:10 → 2 Kings 24:12, Isaiah 14:16; 1:11 → Isaiah 10:13, Jeremiah 4:11. Concordances: 1:5 → marvellously, wonder, regard; 1:6 → march, dwellingplaces, hasty; 1:7 → dignity, dreadful, proceed; 1:8 → leopards, swifter, wolves; 1:9 → sup, sand, violence; 1:10 → scoff, deride, scorn; 1:11 → imputing, change, offend."
    ],
    [
      "Habakkuk", 1, "1:12–17",
      "The Babylonian conqueror will gather nations like fish, though Habakkuk questions how long such violence can continue.",
      "Fulfilled",
      "Fulfilled during Babylonian expansion",
      "Babylon conquered numerous Near Eastern kingdoms, including Judah. Cross-references: 1:12 → 1 Timothy 6:16, Deuteronomy 32:30; 1:13 → Acts 2:23, Psalms 50:3; 1:14 → Proverbs 6:7, Ecclesiastes 9:12; 1:15 → Luke 5:5, Isaiah 19:8; 1:16 → Deuteronomy 8:17, Isaiah 10:13; 1:17 → Isaiah 14:6, Jeremiah 25:9. Concordances: 1:12 → correction, ordained, established; 1:13 → purer, lookest, holdest; 1:14 → makest, fishes, creeping; 1:15 → angle, drag, catch; 1:16 → drag, plenteous, net; 1:17 → net, empty, spare."
    ],
    [
      "Habakkuk", 2, "2:2–5",
      "The appointed vision will certainly come; the proud will not endure, while the just will live by faith.",
      "Ongoing",
      "Babylon's fall fulfilled; faith principle applied in the New Testament",
      "Babylon eventually fell. Romans 1:17, Galatians 3:11 and Hebrews 10:37–38 apply the righteous-by-faith principle to life before God. Cross-references: 2:2 → Revelation 1:18, Isaiah 8:1; 2:3 → Luke 2:25, Exodus 12:41; 2:4 → John 3:36, Daniel 4:30; 2:5 → James 4:6, Isaiah 2:11. Concordances: 2:2 → readeth, tables, run; 2:3 → tarry, vision, wait; 2:4 → upright, just, lifted; 2:5 → heapeth, enlargeth, transgresseth."
    ],
    [
      "Habakkuk", 2, "2:6–8",
      "The plundering empire will itself be plundered because it shed blood and seized other nations' possessions.",
      "Fulfilled",
      "Fulfilled through Medo-Persia",
      "Babylon was conquered and its wealth transferred to the Persian Empire. Cross-references: 2:6 → 1 Corinthians 7:29, Numbers 23:18; 2:7 → 1 Thessalonians 5:3, Isaiah 13:1; 2:8 → Revelation 6:10, Isaiah 33:1. Concordances: 2:6 → taunting, ladeth, increaseth; 2:7 → booties, bite, vex; 2:8 → spoiled, violence, remnant."
    ],
    [
      "Habakkuk", 2, "2:9–11",
      "The empire building an arrogant and unjust house will bring shame and judgment upon itself.",
      "Fulfilled",
      "Fulfilled in Babylon's fall",
      "Babylon's apparently secure imperial house did not prevent its overthrow. Cross-references: 2:9 → Acts 1:17, Genesis 19:26; 2:10 → Matthew 27:25, 2 Kings 9:26; 2:11 → Hebrews 12:24, Genesis 4:10. Concordances: 2:9 → coveteth, nest, covetousness; 2:10 → cutting, consulted, shame; 2:11 → beam, timber, answer."
    ],
    [
      "Habakkuk", 2, "2:12–14",
      "Cities founded upon blood will labor for what fire consumes, while the earth will ultimately be filled with the knowledge of God's glory.",
      "Partial / ongoing",
      "Babylon judged; worldwide knowledge of God still incomplete",
      "Babylon's violent achievements were destroyed. The gospel has spread knowledge of God widely, but the earth is not yet universally filled with it. Cross-references: 2:12 → Revelation 17:6, Joshua 6:26; 2:13 → Isaiah 41:5, Jeremiah 51:58; 2:14 → Revelation 11:15, Psalms 22:27. Concordances: 2:12 → stablisheth, buildeth, town; 2:13 → weary, vanity, labour; 2:14 → cover, filled, knowledge."
    ],
    [
      "Habakkuk", 2, "2:15–17",
      "The nation that humiliates others will drink God's cup of shame and receive repayment for violence.",
      "Fulfilled",
      "Fulfilled against Babylon",
      "Babylon was humiliated and conquered by Medo-Persia. Cross-references: 2:15 → Revelation 17:2, Isaiah 28:8; 2:16 → Revelation 18:6, Psalms 75:8; 2:17 → Revelation 18:20, Jeremiah 50:28. Concordances: 2:15 → puttest, bottle, makest; 2:16 → spewing, shameful, foreskin; 2:17 → violence, lebanon, cover."
    ],
    [
      "Habakkuk", 2, "2:18–20",
      "Idols will prove silent and powerless, while all the earth is commanded to be silent before the LORD.",
      "Ongoing",
      "Historically demonstrated with final implications",
      "Babylon's gods could not preserve its empire. The universal acknowledgment of God's rule remains incomplete. Cross-references: 2:18 → 2 Thessalonians 2:9, Isaiah 1:31; 2:19 → Revelation 17:4, Jeremiah 51:47; 2:20 → Ephesians 2:21, Psalms 132:13. Concordances: 2:18 → profiteth, teacher, trusteth; 2:19 → dumb, awake, breath; 2:20 → silence, temple, keep."
    ],
    [
      "Habakkuk", 3, "3:3–15",
      "Habakkuk poetically portrays God coming in glory to judge nations and save his anointed people.",
      "Disputed",
      "Past deliverances recalled and future judgment anticipated",
      "The imagery recalls the Exodus and conquest while also serving as a prophetic picture of God's future intervention. Cross-references: 3:3 → Revelation 5:13, Jeremiah 49:7; 3:4 → 1 Timothy 6:16, Exodus 14:20; 3:5 → Exodus 12:29, Leviticus 26:25; 3:6 → Matthew 24:35, Genesis 49:26; 3:7 → Exodus 15:14, Numbers 31:2; 3:8 → Revelation 6:2, Exodus 7:20; 3:9 → Luke 1:72, Genesis 15:18; 3:10 → Revelation 6:14, Exodus 14:22; 3:11 → Joshua 10:11, Isaiah 28:21; 3:12 → Acts 13:19, Psalms 110:5; 3:13 → Exodus 12:29, Joshua 10:11; 3:14 → Acts 4:27, Exodus 11:4; 3:15 → Exodus 15:8, Psalms 77:19–20. Concordances: 3:3 → paran, teman, selah; 3:4 → hiding, brightness, horns; 3:5 → coals, pestilence, burning; 3:6 → drove, asunder, perpetual; 3:7 → cushan, curtains, tremble; 3:8 → ride, displeased, rivers; 3:9 → oaths, quite, cleave; 3:10 → overflowing, uttered, trembled; 3:11 → glittering, shining, arrows; 3:12 → thresh, march, indignation; 3:13 → woundedst, discovering, wentest; 3:14 → strike, secretly, whirlwind; 3:15 → heap, horses, didst."
    ],
    [
      "Habakkuk", 3, "3:16",
      "Habakkuk waits for the invading people to come against Judah.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "The Chaldeans invaded Judah and destroyed Jerusalem. Cross-references: 3:16 → 2 Thessalonians 1:6, Deuteronomy 28:49. Concordances: 3:16 → quivered, invade, rottenness."
    ],
    [
      "Zephaniah", 1, "1:2–3",
      "God announces sweeping judgment upon humans, animals, birds, fish and the wicked from the land.",
      "Partial / ongoing",
      "Judah's judgment fulfilled; universal language points to final judgment",
      "Babylon devastated Judah, but the comprehensive creation-wide description exceeds that event. Cross-references: 1:2 → Genesis 6:7, 2 Kings 22:16; 1:3 → Matthew 23:39, Genesis 6:7. Concordances: 1:2 → consume, utterly, off; 1:3 → blocks, stumbling, fishes."
    ],
    [
      "Zephaniah", 1, "1:4–13",
      "Judah's idolaters, corrupt officials and complacent inhabitants will be searched out and punished.",
      "Fulfilled",
      "Fulfilled through Babylon",
      "Jerusalem's political, commercial and religious society was destroyed or exiled. Cross-references: 1:4 → 2 Kings 21:13, Isaiah 14:26; 1:5 → Romans 14:11, 1 Kings 11:33; 1:6 → Hebrews 2:3, Joshua 23:12; 1:7 → Matthew 22:4, Isaiah 2:12; 1:8 → 2 Kings 24:12, Isaiah 3:18; 1:9 → Acts 16:19, Amos 3:10; 1:10 → Isaiah 22:4, Amos 8:3; 1:11 → James 5:1, Jeremiah 4:8; 1:12 → 2 Peter 3:4, Isaiah 5:19; 1:13 → Deuteronomy 28:30, Isaiah 5:8. Concordances: 1:4 → chemarims, stretch, baal; 1:5 → malcham, housetops, swear; 1:6 → enquired, sought, back; 1:7 → guests, bid, prepared; 1:8 → apparel, punish, clothed; 1:9 → leap, threshold, masters; 1:10 → crashing, howling, fish; 1:11 → maktesh, merchant, howl; 1:12 → candles, lees, settled; 1:13 → booty, inhabit, goods."
    ],
    [
      "Zephaniah", 1, "1:14–18",
      "The great day of the LORD will be a day of wrath, distress, darkness and destruction from which wealth cannot save.",
      "Partial / ongoing",
      "Babylonian judgment fulfilled; final day future",
      "Jerusalem experienced this judgment in 586 BC. The universal language also anticipates final judgment. Cross-references: 1:14 → Acts 2:20, Isaiah 15:4; 1:15 → Luke 21:22, Isaiah 13:9; 1:16 → Joshua 6:20, Isaiah 2:12; 1:17 → Romans 11:7, Deuteronomy 28:28–29; 1:18 → Matthew 16:26, Genesis 6:7. Concordances: 1:14 → hasteth, bitterly, greatly; 1:15 → wasteness, gloominess, distress; 1:16 → alarm, towers, fenced; 1:17 → dung, distress, blind; 1:18 → speedy, riddance, jealousy."
    ],
    [
      "Zephaniah", 2, "2:1–3",
      "Those who seek the LORD, righteousness and meekness may be hidden in the day of divine anger.",
      "Conditional",
      "A faithful remnant was preserved",
      "Some survived Jerusalem's destruction and exile, though the text presents preservation as a humble hope rather than an unconditional guarantee. Cross-references: 2:1 → Matthew 18:20, Isaiah 1:4; 2:2 → Matthew 24:35, 2 Kings 22:16; 2:3 → Matthew 5:5, Exodus 12:27. Concordances: 2:1 → desired, nation, gather; 2:2 → chaff, fierce, decree; 2:3 → meekness, meek, wrought."
    ],
    [
      "Zephaniah", 2, "2:4–7",
      "Gaza, Ashkelon, Ashdod and Ekron will become desolate, and the coast will later belong to Judah's remnant.",
      "Fulfilled",
      "Broadly fulfilled",
      "Philistine political power ended under Babylon and later empires. Jewish populations later occupied parts of the coastal region. Cross-references: 2:4 → Jeremiah 6:4, Ezekiel 25:15; 2:5 → Mark 12:12, Joshua 13:2–3; 2:6 → Isaiah 5:17, Ezekiel 25:5; 2:7 → Luke 1:68, Genesis 50:24. Concordances: 2:4 → ashkelon, rooted, noon; 2:5 → cherethites, inhabitant, coast; 2:6 → cottages, folds, dwellings; 2:7 → thereupon, ashkelon, visit."
    ],
    [
      "Zephaniah", 2, "2:8–11",
      "Moab and Ammon will become like Sodom and Gomorrah, and the gods of the earth will be weakened as nations worship the LORD.",
      "Partial / ongoing",
      "National judgment fulfilled; worldwide worship ongoing",
      "Moab and Ammon ceased as independent kingdoms. The gospel has brought worship of God among many nations, but universal worship remains future. Cross-references: 2:8 → Isaiah 15:1, Jeremiah 12:14; 2:9 → Romans 14:11, Genesis 19:24–25; 2:10 → 1 Peter 5:5, Exodus 9:17; 2:11 → John 4:21, Deuteronomy 32:38. Concordances: 2:8 → revilings, reproached, magnified; 2:9 → breeding, saltpits, nettles; 2:10 → reproached, magnified, pride; 2:11 → famish, isles, terrible."
    ],
    [
      "Zephaniah", 2, "2:12",
      "The Ethiopians or Cushites will be slain by God's sword.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Cushite and Egyptian forces suffered defeat during the Babylonian period, though the precise campaign is uncertain. Cross-references: 2:12 → Isaiah 10:5, Jeremiah 46:9. Concordances: 2:12 → ethiopians, slain, sword."
    ],
    [
      "Zephaniah", 2, "2:13–15",
      "Assyria and Nineveh will become a dry, desolate habitation for wild creatures.",
      "Fulfilled",
      "Fulfilled",
      "Nineveh fell in 612 BC and became an abandoned ruin. Cross-references: 2:13 → Isaiah 10:5, Ezekiel 31:3; 2:14 → Revelation 18:2, Isaiah 13:19; 2:15 → Matthew 27:39, 1 Kings 9:7. Concordances: 2:13 → nineveh, desolation, stretch; 2:14 → lintels, bittern, thresholds; 2:15 → carelessly, wag, hiss."
    ],
    [
      "Zephaniah", 3, "3:1–8",
      "Jerusalem's corrupt officials, prophets and priests will be judged, and nations will be gathered for God's indignation.",
      "Partial / ongoing",
      "Jerusalem judged historically; universal gathering future",
      "Babylon destroyed corrupt Jerusalem. The pouring of indignation upon all nations points toward a broader final judgment. Cross-references: 3:1 → Isaiah 5:7, Jeremiah 6:6–7; 3:2 → John 3:18, Deuteronomy 28:15; 3:3 → Isaiah 1:23, Jeremiah 22:17; 3:4 → Matthew 7:15, Isaiah 9:15; 3:5 → Luke 12:2, Genesis 18:25; 3:6 → 1 Corinthians 10:6, Leviticus 26:31; 3:7 → Luke 19:42, Isaiah 5:4; 3:8 → Matthew 25:32, Deuteronomy 32:21. Concordances: 3:1 → oppressing, filthy, polluted; 3:2 → correction, trusted, obeyed; 3:3 → gnaw, wolves, roaring; 3:4 → treacherous, polluted, persons; 3:5 → unjust, faileth, just; 3:6 → towers, inhabitant, passeth; 3:7 → howsoever, corrupted, punished; 3:8 → determination, assemble, jealousy."
    ],
    [
      "Zephaniah", 3, "3:9–10",
      "God will give the peoples purified speech so that they may call upon him and serve him together.",
      "Partial / ongoing",
      "Being fulfilled through the gospel; complete unity future",
      "People of many languages now call upon God through Christ, but worldwide unified worship remains incomplete. Cross-references: 3:9 → Revelation 11:15, Psalms 22:27; 3:10 → Romans 11:11, Psalms 72:8. Concordances: 3:9 → consent, language, pure; 3:10 → suppliants, dispersed, ethiopia."
    ],
    [
      "Zephaniah", 3, "3:11–13",
      "God will remove Zion's proud and preserve a humble, truthful remnant that dwells without fear.",
      "Partial / ongoing",
      "Post-exilic remnant preserved; permanent security future",
      "A remnant returned after exile, but the complete absence of fear and wrongdoing remains future. Cross-references: 3:11 → Matthew 3:9, Isaiah 11:9; 3:12 → Matthew 5:3, Isaiah 6:13; 3:13 → Matthew 13:41, Isaiah 6:13. Concordances: 3:11 → haughty, transgressed, pride; 3:12 → afflicted, leave, trust; 3:13 → deceitful, lies, feed."
    ],
    [
      "Zephaniah", 3, "3:14–20",
      "The LORD will dwell as King among his people, remove judgment, gather the outcast and give them praise among the nations.",
      "Partial / ongoing",
      "Restoration and Messianic fulfillment inaugurated",
      "The exiles returned, and Christians identify Jesus as the King dwelling among his people. Complete worldwide honor and permanent security remain future. Cross-references: 3:14 → Matthew 21:9, Isaiah 12:6; 3:15 → John 12:15, Isaiah 13:1; 3:16 → Galatians 6:9, Isaiah 35:3–4; 3:17 → Hebrews 7:25, Genesis 18:14; 3:18 → Romans 11:25, Jeremiah 23:3; 3:19 → Revelation 19:17, Judges 1:7; 3:20 → Isaiah 11:11, Jeremiah 23:3. Concordances: 3:14 → shout, glad, sing; 3:15 → enemy, judgments, taken; 3:16 → slack, zion, fear; 3:17 → singing, joy, rejoice; 3:18 → sorrowful, solemn, assembly; 3:19 → undo, halteth, fame; 3:20 → captivity, back, gather."
    ],
    [
      "Haggai", 1, "1:5–11",
      "Because the returned exiles neglected God's house, their crops, wages and resources will remain inadequate under drought.",
      "Fulfilled",
      "Fulfilled in Haggai's generation",
      "The community experienced agricultural and economic hardship until it resumed temple construction. Cross-references: 1:5 → Luke 15:17, Exodus 9:21; 1:6 → Leviticus 26:20, Deuteronomy 28:17; 1:7 → Philippians 3:1, Isaiah 28:10; 1:8 → Matthew 3:8, Exodus 29:43; 1:9 → 1 Corinthians 11:30, Deuteronomy 28:38; 1:10 → Leviticus 26:19, Deuteronomy 28:23; 1:11 → Deuteronomy 28:22, 1 Kings 17:1. Concordances: 1:5 → consider, ways, hosts; 1:6 → earneth, warm, bag; 1:7 → consider, ways, hosts; 1:8 → glorified, pleasure, mountain; 1:9 → blow, home, waste; 1:10 → stayed, dew, fruit; 1:11 → drought, bringeth, labour."
    ],
    [
      "Haggai", 2, "2:3–9",
      "God will shake heaven, earth and nations, fill the latter house with glory and grant peace there.",
      "Partial / ongoing",
      "Second-temple and Messianic fulfillment; final shaking future",
      "The second temple was built and later greatly expanded. Jesus entered and taught there. Hebrews 12:26–28 applies the shaking language to the removal of created kingdoms and the reception of an unshakable kingdom. Cross-references: 2:3 → Luke 21:5, Ezekiel 7:20; 2:4 → Mark 16:20, Exodus 3:12; 2:5 → Matthew 28:5, Exodus 19:6; 2:6 → Matthew 24:29, Psalms 37:10; 2:7 → Luke 2:10, Genesis 3:15; 2:8 → Isaiah 60:13, 1 Kings 6:20; 2:9 → John 14:27, Isaiah 9:6. Concordances: 2:3 → comparison, nothing, left; 2:4 → josedech, zerubbabel, joshua; 2:5 → covenanted, remaineth, fear; 2:6 → shake, once, dry; 2:7 → shake, fill, desire; 2:8 → silver, hosts, gold; 2:9 → latter, former, greater."
    ],
    [
      "Haggai", 2, "2:7",
      "The desire of all nations will come, and the temple will be filled with glory.",
      "Disputed",
      "Messianic and national-treasure interpretations differ",
      "Traditional Christian interpretation identifies the desire with Christ. Other translations understand the phrase as the treasures or precious things of the nations entering the temple. Cross-references: 2:7 → Luke 2:10, Genesis 3:15. Concordances: 2:7 → shake, fill, desire."
    ],
    [
      "Haggai", 2, "2:10–19",
      "The people's uncleanness had contaminated their work and reduced harvests, but from the renewed temple work onward God will bless them.",
      "Fulfilled",
      "Fulfilled in the restored community",
      "The promise marked a reversal of the agricultural discipline experienced before temple reconstruction resumed. Cross-references: 2:10 → Haggai 2:20, Haggai 1:1; 2:11 → Titus 1:9, Deuteronomy 33:10; 2:12 → Matthew 23:19, Deuteronomy 33:10; 2:13 → Leviticus 22:4, Numbers 5:2; 2:14 → Jude 1:23, Isaiah 66:3; 2:15 → 1 Corinthians 11:31, Isaiah 5:12; 2:16 → Zechariah 8:10, Malachi 2:2; 2:17 → Revelation 2:21, Genesis 42:6; 2:18 → Luke 15:17, Deuteronomy 32:29; 2:19 → Matthew 6:33, Genesis 26:12. Concordances: 2:10 → haggai, darius, ninth; 2:11 → ask, concerning, hosts; 2:12 → pottage, skirt, touch; 2:13 → haggai, touch, body; 2:14 → haggai, nation, unclean; 2:15 → upward, consider, stone; 2:16 → pressfat, press, heap; 2:17 → blasting, mildew, labours; 2:18 → ninth, twentieth, foundation; 2:19 → barn, pomegranate, olive."
    ],
    [
      "Haggai", 2, "2:20–23",
      "God will shake kingdoms, overthrow military power and make Zerubbabel like a chosen signet.",
      "Partial / ongoing",
      "Historical preservation and Messianic-line fulfillment; final kingdom shaking future",
      "Zerubbabel was preserved as governor and became an ancestor of Jesus in Matthew 1 and Luke 3. The complete overthrow of worldly kingdoms remains future. Cross-references: 2:20 → Ezra 5:2, Zechariah 1:1; 2:21 → Hebrews 12:26, Ezekiel 26:15; 2:22 → Matthew 24:7, Exodus 14:17; 2:23 → Matthew 12:18, Isaiah 42:1. Concordances: 2:20 → haggai, twentieth, month; 2:21 → zerubbabel, shake, governor; 2:22 → riders, overthrow, ride; 2:23 → shealtiel, signet, zerubbabel."
    ],
    [
      "Zechariah", 1, "1:2–6",
      "If the returned community turns to God, he will turn to them; the judgments spoken against their ancestors have already overtaken them.",
      "Conditional",
      "Earlier judgments fulfilled; restoration conditional",
      "The Babylonian exile fulfilled the warnings. The returned community received renewed favor as it resumed covenant worship. Cross-references: 1:2 → Matthew 23:30, 2 Kings 22:16–17; 1:3 → James 4:8, Deuteronomy 4:30; 1:4 → Matthew 3:8, Isaiah 30:9; 1:5 → Acts 13:36, 2 Kings 13:14; 1:6 → Matthew 24:35, Numbers 23:19. Concordances: 1:2 → displeased, sore, fathers; 1:3 → turn, hosts, thus; 1:4 → former, doings, hearken; 1:5 → prophets, live, where; 1:6 → doings, dealt, thought."
    ],
    [
      "Zechariah", 1, "1:7–17",
      "God will again comfort Jerusalem, rebuild the temple and cause Judah's cities to prosper.",
      "Fulfilled",
      "Fulfilled in the post-exilic restoration",
      "The temple was completed in 516 BC, and Jerusalem and surrounding settlements were rebuilt. Cross-references: 1:7 → Zechariah 1:1, Ezra 6:14; 1:8 → Revelation 2:1, Genesis 20:3; 1:9 → Revelation 7:13, Genesis 31:11; 1:10 → Hebrews 1:14, Genesis 32:24; 1:11 → Matthew 13:41, Isaiah 14:7; 1:12 → Hebrews 7:25, Exodus 23:20; 1:13 → Isaiah 40:1, Jeremiah 29:10; 1:14 → Isaiah 9:7, Ezekiel 36:5; 1:15 → Revelation 18:7, Isaiah 10:5; 1:16 → Ezra 6:14, Isaiah 12:1; 1:17 → Romans 11:28, Psalms 69:35. Concordances: 1:7 → sebat, berechiah, iddo; 1:8 → myrtle, speckled, riding; 1:9 → talked, angel, shew; 1:10 → myrtle, fro, trees; 1:11 → myrtle, fro, sitteth; 1:12 → indignation, threescore, angel; 1:13 → comfortable, talked, angel; 1:14 → jealous, communed, jealousy; 1:15 → ease, displeased, helped; 1:16 → line, mercies, stretched; 1:17 → prosperity, choose, comfort."
    ],
    [
      "Zechariah", 1, "1:18–21",
      "The horns that scattered Judah will be terrified and cast down by divinely appointed craftsmen.",
      "Disputed",
      "Historical imperial judgment fulfilled broadly; exact identities disputed",
      "Babylon and other oppressive powers were overthrown, permitting Judah's restoration. Interpretations differ concerning the four horns and craftsmen. Cross-references: 1:18 → Daniel 2:37, Joshua 5:13; 1:19 → Revelation 7:13, Jeremiah 50:17; 1:20 → Deuteronomy 33:25, Isaiah 54:15; 1:21 → Psalms 75:4, Lamentations 2:17. Concordances: 1:18 → horns, lifted, four; 1:19 → talked, horns, scattered; 1:20 → carpenters, shewed, four; 1:21 → fray, horn, scatter."
    ],
    [
      "Zechariah", 2, "2:1–5",
      "Jerusalem will become too populous for ordinary walls, and God will be a wall of fire and glory within it.",
      "Partial / ongoing",
      "Post-exilic growth fulfilled; complete supernatural security future",
      "Jerusalem was rebuilt and repopulated, but it later required walls and suffered further attacks. Cross-references: 2:1 → Revelation 11:1, Isaiah 54:16; 2:2 → John 16:5, Jeremiah 31:39; 2:3 → Zechariah 1:8, Zechariah 1:13; 2:4 → 1 Timothy 4:12, Isaiah 33:20; 2:5 → Luke 2:32, Isaiah 4:5. Concordances: 2:1 → measuring, line, looked; 2:2 → goest, measure, length; 2:3 → talked, meet, angel; 2:4 → towns, inhabited, walls; 2:5 → wall, round, midst."
    ],
    [
      "Zechariah", 2, "2:6–9",
      "The exiles are called to flee the northern land, and the nations that spoiled Zion will themselves become spoil.",
      "Fulfilled",
      "Fulfilled through Babylon's fall and the return",
      "Persia conquered Babylon and permitted Jewish exiles to return with restored temple property. Cross-references: 2:6 → 2 Corinthians 6:16, Genesis 19:17; 2:7 → Revelation 18:4, Genesis 19:17; 2:8 → Matthew 25:40, Isaiah 48:15; 2:9 → John 13:19, Isaiah 4:5. Concordances: 2:6 → ho, winds, abroad; 2:7 → dwellest, zion, thyself; 2:8 → apple, toucheth, spoiled; 2:9 → shake, spoil, hosts."
    ],
    [
      "Zechariah", 2, "2:10–13",
      "The LORD will dwell in Zion, many nations will join themselves to him and Judah will again be his inheritance.",
      "Partial / ongoing",
      "Fulfilled in Christ and Gentile inclusion; complete manifestation future",
      "Jesus dwelt among Israel, and Gentiles have joined the people of God through the gospel. God's visible dwelling and universal recognition remain future. Cross-references: 2:10 → Matthew 28:20, Leviticus 26:12; 2:11 → Luke 2:32, Psalms 22:27; 2:12 → Exodus 19:5, Isaiah 17:14; 2:13 → Romans 3:19, Deuteronomy 18:21–22. Concordances: 2:10 → sing, zion, lo; 2:11 → joined, hosts, dwell; 2:12 → choose, inherit, portion; 2:13 → silent, habitation, raised."
    ],
    [
      "Zechariah", 3, "3:6–7",
      "Joshua the high priest will continue in priestly service and receive access among God's attendants if he remains obedient.",
      "Conditional",
      "Fulfilled institutionally",
      "Joshua led the restored priesthood and participated in rebuilding temple worship. Cross-references: 3:6 → Acts 7:35, Genesis 28:13; 3:7 → Matthew 19:28, Genesis 26:5. Concordances: 3:6 → protested, angel, joshua; 3:7 → courts, charge, judge."
    ],
    [
      "Zechariah", 3, "3:8–10",
      "God will bring forth his servant the Branch, remove the land's iniquity in one day and establish peace.",
      "Partial / ongoing",
      "Messianic fulfillment in Christ; universal peace future",
      "Christians identify the Branch with Jesus and the one-day removal of iniquity with his atoning death. Complete peace remains future. Cross-references: 3:8 → Luke 1:78, Isaiah 4:2; 3:9 → Matthew 21:42, 2 Chronicles 16:9; 3:10 → John 1:45, 1 Kings 5:5. Concordances: 3:8 → fellows, wondered, branch; 3:9 → engrave, graving, remove; 3:10 → fig, vine, neighbour."
    ],
    [
      "Zechariah", 4, "4:6–10",
      "Zerubbabel will complete the temple through God's Spirit despite apparently small beginnings.",
      "Fulfilled",
      "Fulfilled",
      "The second temple was completed under Zerubbabel; see Ezra 6:14–15. Cross-references: 4:6 → 1 Peter 1:12, Isaiah 11:2; 4:7 → Matthew 21:21, Ezra 6:15; 4:8 → Zechariah 6:15, Genesis 24:25; 4:9 → Matthew 16:18, Ezra 6:14–15; 4:10 → Matthew 13:31, 2 Chronicles 16:9. Concordances: 4:6 → zerubbabel, power, hosts; 4:7 → headstone, shoutings, zerubbabel; 4:8 → moreover, word, saying; 4:9 → finish, zerubbabel, foundation; 4:10 → plummet, zerubbabel, fro."
    ],
    [
      "Zechariah", 4, "4:11–14",
      "The two olive trees represent two anointed figures standing beside the Lord of the whole earth.",
      "Disputed",
      "Immediate application likely; later apocalyptic reuse",
      "Joshua and Zerubbabel are commonly identified as the priestly and royal leaders. Revelation 11:3–4 reuses the two-olive-tree imagery for two witnesses. Cross-references: 4:11 → Revelation 11:4, Zechariah 4:3; 4:12 → Matthew 20:23, Haggai 1:1; 4:13 → Hebrews 5:11, Zechariah 4:5; 4:14 → Luke 1:19, Joshua 3:11. Concordances: 4:11 → olive, candlestick, trees; 4:12 → pipes, olive, empty; 4:13 → knowest, answered, what; 4:14 → ones, anointed, whole."
    ],
    [
      "Zechariah", 5, "5:1–4",
      "A flying scroll represents a curse entering the houses of thieves and false swearers and consuming them.",
      "Ongoing",
      "Covenant judgment principle",
      "The vision announces removal of covenant-breaking sin from the restored community rather than one separately narrated incident. Cross-references: 5:1 → Revelation 5:1, Isaiah 8:1; 5:2 → 2 Peter 2:3, Jeremiah 1:11; 5:3 → Matthew 25:41, Deuteronomy 11:28; 5:4 → James 5:2, Deuteronomy 28:16. Concordances: 5:1 → flying, roll, looked; 5:2 → flying, roll, seest; 5:3 → stealeth, sweareth, curse; 5:4 → sweareth, falsely, timber."
    ],
    [
      "Zechariah", 5, "5:5–11",
      "Wickedness is symbolically confined in an ephah and transported to Shinar, where a house is prepared for it.",
      "Disputed",
      "Symbolic purification; exact fulfillment disputed",
      "The vision likely portrays removal of wickedness from Judah and its association with Babylon, but interpretations vary. Cross-references: 5:5 → Zechariah 1:9, Zechariah 1:14; 5:6 → Ezekiel 44:10, Amos 8:4–6; 5:7 → Revelation 17:1, Isaiah 13:1; 5:8 → Matthew 23:32, Genesis 15:16; 5:9 → Matthew 24:28, Deuteronomy 28:49; 5:10 → Zechariah 2:2, Zechariah 6:4; 5:11 → Luke 21:24, Deuteronomy 28:59. Concordances: 5:5 → talked, lift, goeth; 5:6 → resemblance, ephah, goeth; 5:7 → talent, ephah, sitteth; 5:8 → ephah, weight, lead; 5:9 → stork, ephah, wings; 5:10 → ephah, talked, whither; 5:11 → shinar, base, established."
    ],
    [
      "Zechariah", 6, "6:1–8",
      "Four heavenly chariots go into the earth to execute divine judgment, with the northern mission bringing rest to God's Spirit.",
      "Disputed",
      "Likely connected with judgment upon Babylon and other nations",
      "Babylon had fallen and Persia controlled the region, but the vision's complete historical identification is uncertain. Cross-references: 6:1 → Acts 4:28, Isaiah 14:26; 6:2 → Revelation 6:2, Zechariah 1:8; 6:3 → Revelation 6:2, Daniel 2:33; 6:4 → Zechariah 1:9, Zechariah 1:19; 6:5 → Matthew 24:31, 1 Kings 22:19; 6:6 → Isaiah 30:6, Jeremiah 1:14; 6:7 → Genesis 13:17, 2 Chronicles 16:9; 6:8 → Revelation 18:21, Isaiah 1:24. Concordances: 6:1 → chariots, brass, looked; 6:2 → black, red, chariot; 6:3 → grisled, bay, chariot; 6:4 → talked, angel, answered; 6:5 → spirits, standing, heavens; 6:6 → grisled, black, white; 6:7 → bay, fro, hence; 6:8 → quieted, north, country."
    ],
    [
      "Zechariah", 6, "6:9–15",
      "The Branch will build the temple of the LORD, bear royal glory and unite priestly and royal authority.",
      "Partial / ongoing",
      "Symbolically anticipated by Joshua; fulfilled Messianically in Christ",
      "Joshua's crowning served as a sign. Christians understand Jesus as the royal priest who builds God's spiritual temple. The passage also connects participation with diligent obedience. Cross-references: 6:9 → Zechariah 8:1, Zechariah 1:1; 6:10 → Acts 24:17, Isaiah 66:20; 6:11 → Hebrews 2:9, Haggai 2:4; 6:12 → Matthew 16:18, 2 Samuel 7:13; 6:13 → John 13:31, 2 Samuel 7:13; 6:14 → Matthew 26:13, 1 Samuel 2:30; 6:15 → Acts 2:39, Deuteronomy 30:10. Concordances: 6:9 → word, saying, came; 6:10 → heldai, tobijah, zephaniah; 6:11 → josedech, crowns, joshua; 6:12 → branch, grow, speaketh; 6:13 → rule, sit, counsel; 6:14 → helem, tobijah, hen; 6:15 → diligently, obey, build."
    ],
    [
      "Zechariah", 8, "8:1–8",
      "God will return to Zion, Jerusalem will become faithful and safe and the scattered people will be gathered from east and west.",
      "Partial / ongoing",
      "Post-exilic restoration fulfilled in part",
      "Jerusalem was rebuilt and repopulated. Permanent safety and the complete gathering remain future in many interpretations. Cross-references: 8:1 → Zechariah 6:9, Exodus 12:41; 8:2 → Isaiah 42:13, Ezekiel 36:5; 8:3 → 2 Corinthians 6:16, Exodus 29:45; 8:4 → Hebrews 12:22, 1 Samuel 2:31; 8:5 → Matthew 11:16, Jeremiah 30:19; 8:6 → Luke 1:20, Genesis 18:14; 8:7 → Romans 11:25, Deuteronomy 30:3; 8:8 → 2 Corinthians 6:16, Genesis 17:8. Concordances: 8:1 → hosts, again, word; 8:2 → jealous, jealousy, fury; 8:3 → mountain, zion, returned; 8:4 → staff, age, streets; 8:5 → girls, boys, playing; 8:6 → marvellous, remnant, hosts; 8:7 → west, east, country; 8:8 → truth, righteousness, dwell."
    ],
    [
      "Zechariah", 8, "8:9–13",
      "After the temple foundation is laid, God will reverse former crop failure and make Judah a blessing.",
      "Fulfilled",
      "Fulfilled in the restored community",
      "Temple reconstruction and renewed covenant life were followed by improved stability and prosperity. Cross-references: 8:9 → Ephesians 6:10, Joshua 1:6; 8:10 → Matthew 10:34, 2 Chronicles 15:5; 8:11 → Isaiah 11:13, Haggai 2:15; 8:12 → Matthew 6:33, Genesis 26:12; 8:13 → Galatians 3:14, Genesis 12:2. Concordances: 8:9 → foundation, built, temple; 8:10 → hire, affliction, neighbour; 8:11 → residue, former, hosts; 8:12 → prosperous, dew, vine; 8:13 → blessing, curse, heathen."
    ],
    [
      "Zechariah", 8, "8:14–17",
      "God intends good toward Jerusalem, while the people must practice truth, justice and peace.",
      "Conditional",
      "Covenant blessing tied to faithful conduct",
      "The restored community received favor but remained accountable for obedience. Cross-references: 8:14 → Isaiah 14:24, Jeremiah 4:28; 8:15 → Luke 12:32, Isaiah 43:1; 8:16 → Matthew 5:9, Isaiah 9:7; 8:17 → Matthew 5:28, Jeremiah 4:2. Concordances: 8:14 → punish, provoked, repented; 8:15 → thought, well, fear; 8:16 → execute, neighbour, gates; 8:17 → imagine, oath, false."
    ],
    [
      "Zechariah", 8, "8:18–19",
      "Former fasts commemorating Jerusalem's disasters will become joyful feasts if the people love truth and peace.",
      "Conditional",
      "Fulfilled in part after restoration",
      "The rebuilding of Jerusalem transformed former mourning into celebration, though continuing obedience remained required. Cross-references: 8:18 → 1 Peter 1:11, Acts 2:5; 8:19 → Luke 1:74, Isaiah 12:1. Concordances: 8:18 → hosts, word, saying; 8:19 → cheerful, feasts, gladness."
    ],
    [
      "Zechariah", 8, "8:20–23",
      "People from many cities and nations will come to seek the LORD in Jerusalem and will recognize that God is with the Jew.",
      "Partial / ongoing",
      "Gentile worship inaugurated; complete international response future",
      "Gentiles came to Jerusalem and later embraced Israel's Messiah. The universal scale has not yet been fully realized. Cross-references: 8:20 → Matthew 8:11, Psalms 22:27; 8:21 → John 1:37, Isaiah 2:3; 8:22 → Galatians 3:8, Isaiah 25:7; 8:23 → Matthew 18:21, Numbers 10:29. Concordances: 8:20 → inhabitants, hosts, cities; 8:21 → speedily, inhabitants, seek; 8:22 → seek, strong, hosts; 8:23 → languages, skirt, jew."
    ],
    [
      "Zechariah", 9, "9:1–8",
      "Syria, Tyre, Sidon and Philistine cities will be conquered, while God protects his house from the passing army.",
      "Fulfilled",
      "Broadly fulfilled during Alexander's conquests",
      "Alexander conquered the listed regions, including strongly fortified Tyre. Jerusalem survived his regional campaign. Cross-references: 9:1 → Isaiah 9:8, Jeremiah 16:19; 9:2 → 2 Kings 23:33, Isaiah 23:1; 9:3 → Isaiah 23:8, Ezekiel 27:27; 9:4 → Isaiah 23:1, Ezekiel 26:3; 9:5 → Revelation 18:9, Isaiah 14:28–29; 9:6 → 1 Peter 5:5, Isaiah 2:12; 9:7 → Galatians 3:28, Isaiah 11:12; 9:8 → Revelation 20:1, Exodus 3:7. Concordances: 9:1 → hadrach, damascus, burden; 9:2 → tyrus, thereby, zidon; 9:3 → heaped, mire, tyrus; 9:4 → devoured, smite, power; 9:5 → ashkelon, expectation, gaza; 9:6 → bastard, ashdod, pride; 9:7 → jebusite, ekron, remaineth; 9:8 → returneth, encamp, oppressor."
    ],
    [
      "Zechariah", 9, "9:9",
      "Zion's righteous and saving King will come humbly, riding upon a donkey and its colt.",
      "Fulfilled",
      "Fulfilled in Jesus' entry into Jerusalem",
      "Matthew 21:4–9 and John 12:14–16 explicitly apply the prophecy to Jesus. Cross-references: 9:9 → Matthew 1:21, Psalms 2:6. Concordances: 9:9 → foal, lowly, riding."
    ],
    [
      "Zechariah", 9, "9:10",
      "The coming King will end warfare and speak peace to the nations, ruling from sea to sea.",
      "Partial / ongoing",
      "Messianic rule inaugurated; universal peace future",
      "Christ's gospel announces peace and his kingdom reaches many nations, but global warfare has not ceased. Cross-references: 9:10 → Romans 15:9, Deuteronomy 11:24. Concordances: 9:10 → horse, ends, dominion."
    ],
    [
      "Zechariah", 9, "9:11–17",
      "God will free prisoners, defend Zion and strengthen its sons against Greece.",
      "Fulfilled",
      "Fulfilled substantially in the Maccabean period; broader Messianic themes remain",
      "Jewish forces resisted and defeated Seleucid Greek oppression, restored temple worship and preserved the covenant community. Cross-references: 9:11 → Luke 4:18, 2 Chronicles 7:17; 9:12 → Hebrews 6:18, Isaiah 40:2; 9:13 → Mark 16:15, Psalms 149:6; 9:14 → Matthew 28:20, Exodus 14:24; 9:15 → Revelation 19:13, 1 Samuel 17:45; 9:16 → John 10:27, Isaiah 11:10; 9:17 → John 3:16, Isaiah 33:17. Concordances: 9:11 → prisoners, pit, wherein; 9:12 → prisoners, double, render; 9:13 → greece, bent, raised; 9:14 → whirlwinds, lightning, arrow; 9:15 → sling, subdue, defend; 9:16 → ensign, crown, flock; 9:17 → cheerful, maids, goodness."
    ],
    [
      "Zechariah", 10, "10:1–5",
      "False shepherds will be judged, while God will strengthen Judah as his battle horse and provide effective leadership.",
      "Partial / ongoing",
      "Post-exilic and Maccabean fulfillment; Messianic application possible",
      "Judah received new leadership and later resisted Greek oppression. Some interpreters see the cornerstone and ruler imagery as Messianic. Cross-references: 10:1 → Matthew 7:7, Deuteronomy 11:13; 10:2 → Matthew 9:36, 1 Kings 22:17; 10:3 → Matthew 25:32, Isaiah 10:12; 10:4 → Ephesians 4:8, Genesis 49:24; 10:5 → Matthew 28:20, Deuteronomy 20:1. Concordances: 10:1 → showers, bright, latter; 10:2 → diviners, dreams, shepherd; 10:3 → punished, visited, shepherds; 10:4 → nail, oppressor, corner; 10:5 → riders, mire, tread."
    ],
    [
      "Zechariah", 10, "10:6–12",
      "God will strengthen Judah, save Joseph and gather his scattered people from distant lands.",
      "Partial / ongoing",
      "Historical return fulfilled; complete tribal gathering disputed",
      "Exiles returned from several regions, but the comprehensive restoration of Judah and Joseph remains future in many interpretations. Cross-references: 10:6 → Romans 11:25, Psalms 89:21; 10:7 → Luke 1:47, Isaiah 25:9; 10:8 → Matthew 11:28, Exodus 1:7; 10:9 → Acts 2:38, Deuteronomy 30:1; 10:10 → Isaiah 11:11, Jeremiah 22:6; 10:11 → Revelation 16:12, Exodus 14:21; 10:12 → Ephesians 6:10, Genesis 24:40. Concordances: 10:6 → strengthen, though, save; 10:7 → glad, ephraim, rejoice; 10:8 → hiss, increased, redeemed; 10:9 → sow, countries, remember; 10:10 → lebanon, gilead, assyria; 10:11 → deeps, sceptre, waves; 10:12 → strengthen, walk, name."
    ],
    [
      "Zechariah", 11, "11:1–3",
      "Lebanon's forest and proud shepherds will be devastated.",
      "Disputed",
      "Historical judgment imagery; precise fulfillment disputed",
      "The passage may refer to regional conquest, the fall of rulers or the later destruction of Jerusalem. Cross-references: 11:1 → Matthew 24:1, Deuteronomy 32:22; 11:2 → Luke 23:31, Isaiah 2:12–13; 11:3 → Matthew 3:7, Isaiah 65:15. Concordances: 11:1 → cedars, lebanon, doors; 11:2 → oaks, vintage, fir; 11:3 → howling, roaring, shepherds."
    ],
    [
      "Zechariah", 11, "11:4–14",
      "The rejected shepherd is valued at thirty pieces of silver, which are cast to the potter in the house of the LORD, and covenant unity is broken.",
      "Fulfilled",
      "Applied to Judas's betrayal of Christ",
      "Matthew 26:14–16 records Judas receiving thirty pieces of silver. Matthew 27:3–10 records the money being thrown into the temple and used for the potter's field, citing a composite prophetic fulfillment. Cross-references: 11:4 → Matthew 23:37, Isaiah 40:9; 11:5 → John 16:2, Jeremiah 23:1; 11:6 → Matthew 10:21, Isaiah 3:5; 11:7 → Matthew 11:5, Isaiah 11:4; 11:8 → Matthew 23:34, Leviticus 26:11; 11:9 → Matthew 13:10, Deuteronomy 28:53; 11:10 → Luke 21:5, Numbers 14:34; 11:11 → Luke 2:25, Leviticus 26:38; 11:12 → Matthew 26:15, Genesis 37:28; 11:13 → Matthew 27:3, Isaiah 53:2; 11:14 → Matthew 24:10, Isaiah 9:21. Concordances: 11:4 → slaughter, feed, flock; 11:5 → possessors, guilty, pity; 11:6 → pity, smite, neighbour; 11:7 → fed, bands, staves; 11:8 → lothed, abhorred, shepherds; 11:9 → dieth, feed, rest; 11:10 → asunder, staff, beauty; 11:11 → waited, flock, knew; 11:12 → weighed, forbear, price; 11:13 → prised, potter, price; 11:14 → brotherhood, asunder, staff."
    ],
    [
      "Zechariah", 11, "11:15–17",
      "A foolish shepherd will neglect and consume the flock and will afterward be judged.",
      "Disputed",
      "Historical and future-antichrist interpretations differ",
      "The image may describe corrupt post-exilic rulers, Roman leadership or a final false ruler. Cross-references: 11:15 → Matthew 15:14, Isaiah 6:10; 11:16 → Luke 12:45, Isaiah 40:11; 11:17 → John 9:39, 1 Samuel 2:31. Concordances: 11:15 → shepherd, instruments, foolish; 11:16 → claws, tear, standeth; 11:17 → leaveth, idol, darkened."
    ],
    [
      "Zechariah", 12, "12:1–9",
      "Jerusalem will become a burdensome stone to attacking nations, and God will defend Judah and destroy its enemies.",
      "Future",
      "Historical, preterist and future interpretations differ",
      "Jerusalem survived several historical attacks, but no event is universally accepted as exhausting the multinational and comprehensive language. Cross-references: 12:1 → Hebrews 1:10, Ecclesiastes 12:7; 12:2 → Revelation 14:10, Psalms 75:8; 12:3 → Matthew 21:44, Isaiah 60:12; 12:4 → Acts 17:30, Deuteronomy 28:28; 12:5 → 2 Corinthians 12:9, Isaiah 1:23; 12:6 → Revelation 19:19, Psalms 149:6; 12:7 → Luke 1:51, Isaiah 2:11; 12:8 → Matthew 1:23, Exodus 23:20; 12:9 → Isaiah 54:15, Haggai 2:22. Concordances: 12:1 → formeth, stretcheth, layeth; 12:2 → siege, trembling, cup; 12:3 → burdensome, burden, pieces; 12:4 → rider, blindness, madness; 12:5 → governors, inhabitants, strength; 12:6 → torch, hearth, sheaf; 12:7 → magnify, tents, inhabitants; 12:8 → defend, feeble, inhabitants; 12:9 → seek, destroy, nations."
    ],
    [
      "Zechariah", 12, "12:10–14",
      "God will pour out the spirit of grace, and the people will look upon the one they pierced and mourn deeply.",
      "Partial / ongoing",
      "Piercing fulfilled in Christ; wider repentance future",
      "John 19:37 applies the pierced-one statement to Jesus' crucifixion. Revelation 1:7 connects it with Christ's future appearing and widespread mourning. Cross-references: 12:10 → Matthew 24:30, Numbers 21:9; 12:11 → 2 Kings 23:29, 2 Chronicles 35:22; 12:12 → Matthew 24:30, Exodus 12:30; 12:13 → Malachi 2:4, Exodus 6:16; 12:14 → Ezekiel 7:16, Proverbs 9:12. Concordances: 12:10 → pierced, mourneth, supplications; 12:11 → hadadrimmon, megiddon, mourning; 12:12 → apart, nathan, mourn; 12:13 → apart, shimei, levi; 12:14 → apart, family, remain."
    ],
    [
      "Zechariah", 13, "13:1",
      "A fountain will be opened for the house of David and Jerusalem for cleansing from sin and uncleanness.",
      "Partial / ongoing",
      "Fulfilled in Christ's atoning work",
      "Christian interpretation identifies the fountain with cleansing made available through Jesus' sacrifice. Full national reception remains disputed. Cross-references: 13:1 → John 1:29, Isaiah 12:3. Concordances: 13:1 → fountain, uncleanness, opened."
    ],
    [
      "Zechariah", 13, "13:2–6",
      "Idolatry and false prophecy will be removed from the land.",
      "Partial / ongoing",
      "National idolatry reduced; complete purification future",
      "Post-exilic Judaism largely abandoned the earlier national pattern of image worship, but complete removal of falsehood has not occurred. Cross-references: 13:2 → Matthew 7:15, Deuteronomy 18:20; 13:3 → Matthew 10:37, Deuteronomy 18:20; 13:4 → Revelation 11:3, Isaiah 20:2; 13:5 → Acts 19:17, Amos 7:14; 13:6 → Revelation 13:16, Psalms 22:16. Concordances: 13:2 → remembered, names, idols; 13:3 → prophesieth, speakest, thrust; 13:4 → rough, wear, deceive; 13:5 → husbandman, youth, taught; 13:6 → wounds, wounded, friends."
    ],
    [
      "Zechariah", 13, "13:7",
      "God's shepherd will be struck, and the sheep will be scattered.",
      "Fulfilled",
      "Fulfilled in Christ's arrest and the disciples' flight",
      "Jesus quotes the prophecy in Matthew 26:31 and Mark 14:27. His disciples fled when he was arrested. Cross-references: 13:7 → Matthew 1:23, Deuteronomy 32:41. Concordances: 13:7 → fellow, awake, shepherd."
    ],
    [
      "Zechariah", 13, "13:8–9",
      "A severe judgment will remove two-thirds from the land, while the surviving third will be refined and restored to covenant relationship.",
      "Disputed",
      "Roman-destruction and future-tribulation interpretations differ",
      "Some apply the passage to the destruction associated with Rome in AD 70; others expect a future purification of Israel. Cross-references: 13:8 → Matthew 3:10, Deuteronomy 28:49; 13:9 → Matthew 22:29, Leviticus 26:12. Concordances: 13:8 → parts, third, therein; 13:9 → refine, refined, try."
    ],
    [
      "Zechariah", 14, "14:1–5",
      "Nations will gather against Jerusalem, the city will be partly captured and the LORD will intervene, standing upon and splitting the Mount of Olives.",
      "Future",
      "Future, symbolic or preterist interpretation disputed",
      "No generally accepted historical event fulfills every geographical and divine-intervention detail. Cross-references: 14:1 → Acts 2:20, Isaiah 2:12; 14:2 → Matthew 22:7, Deuteronomy 28:9; 14:3 → Revelation 6:4, Joshua 10:10; 14:4 → Mark 11:23, Ezekiel 11:23; 14:5 → Matthew 16:27, Numbers 16:34. Concordances: 14:1 → divided, spoil, cometh; 14:2 → rifled, ravished, residue; 14:3 → fought, fight, battle; 14:4 → olives, cleave, remove; 14:5 → azal, reach, earthquake."
    ],
    [
      "Zechariah", 14, "14:6–11",
      "A unique day will bring living waters from Jerusalem, the LORD will become King over all the earth and Jerusalem will dwell safely.",
      "Future",
      "Complete fulfillment future",
      "The worldwide kingship, transformed geography and permanent safety have not yet been realized. Cross-references: 14:6 → Luke 1:78, Isaiah 13:10; 14:7 → Matthew 24:36, Isaiah 9:7; 14:8 → Luke 24:47, Isaiah 35:7; 14:9 → Matthew 1:23, Genesis 49:10; 14:10 → Luke 3:4, Judges 20:45; 14:11 → Revelation 21:4, Deuteronomy 33:28. Concordances: 14:6 → clear, dark, light; 14:7 → evening, known, light; 14:8 → winter, hinder, summer; 14:9 → name, over, earth; 14:10 → winepresses, hananeel, rimmon; 14:11 → safely, inhabited, utter."
    ],
    [
      "Zechariah", 14, "14:12–15",
      "The nations fighting Jerusalem will be struck by a severe plague and mutual confusion.",
      "Future",
      "Future under the usual reading",
      "No historical event is universally accepted as matching all details. Cross-references: 14:12 → Revelation 9:5, Leviticus 26:16; 14:13 → Revelation 17:12, Judges 7:22; 14:14 → Isaiah 23:18, Ezekiel 39:9–10; 14:15 → Zechariah 14:12, 1 Thessalonians 4:14. Concordances: 14:12 → holes, consume, fought; 14:13 → tumult, neighbour, rise; 14:14 → wealth, apparel, abundance; 14:15 → mule, camel, horse."
    ],
    [
      "Zechariah", 14, "14:16–19",
      "Survivors from the nations will worship the King and keep the feast of tabernacles; nations refusing will receive no rain.",
      "Future",
      "Literal and symbolic fulfillment disputed",
      "Some expect future international observance in a Messianic kingdom; others interpret the feast as symbolic of universal worship. Cross-references: 14:16 → John 7:37, Isaiah 60:6; 14:17 → Romans 14:10, Genesis 12:3; 14:18 → Isaiah 60:12, Micah 5:8; 14:19 → John 3:19, Isaiah 66:23. Concordances: 14:16 → tabernacles, worship, feast; 14:17 → whoso, rain, worship; 14:18 → tabernacles, family, plague; 14:19 → punishment, tabernacles, feast."
    ],
    [
      "Zechariah", 14, "14:20–21",
      "Holiness will characterize even ordinary objects, and no Canaanite or unclean merchant will remain in God's house.",
      "Future",
      "Final purification future",
      "The complete sanctification of Jerusalem and worship has not yet occurred. Cross-references: 14:20 → 1 Peter 2:5, Isaiah 23:18; 14:21 → 1 Corinthians 6:9, Isaiah 4:3. Concordances: 14:20 → bells, pots, bowls; 14:21 → seethe, canaanite, pot."
    ],
    [
      "Malachi", 1, "1:2–5",
      "Edom's mountains and inheritance will remain desolate, and attempts to rebuild will be overthrown.",
      "Fulfilled",
      "Fulfilled historically",
      "Edom lost its ancestral territory and ceased to exist as an independent nation. Cross-references: 1:2 → Romans 9:10, Genesis 25:23; 1:3 → Luke 14:26, Isaiah 13:21; 1:4 → James 4:13, Isaiah 9:9; 1:5 → Luke 10:23, 1 Samuel 12:16. Concordances: 1:2 → esau, loved, wherein; 1:3 → dragons, heritage, hated; 1:4 → impoverished, throw, whereas; 1:5 → magnified, border, eyes."
    ],
    [
      "Malachi", 1, "1:6–14",
      "Corrupt priests will be judged, while God's name will become great among the Gentiles and pure worship will arise in every place.",
      "Partial / ongoing",
      "Priestly judgment fulfilled; Gentile worship ongoing",
      "The second-temple priesthood eventually disappeared. Through the gospel, people among many nations worship Israel's God. Christian traditions differ over the meaning of the pure offering. Cross-references: 1:6 → Matthew 6:14, Exodus 4:22; 1:7 → 1 Corinthians 11:27, Ezekiel 41:22; 1:8 → Job 42:8, Jeremiah 14:10; 1:9 → Romans 2:11, Jeremiah 26:19; 1:10 → Hebrews 10:38, Isaiah 56:11; 1:11 → Matthew 28:19, Psalms 22:27; 1:12 → Romans 2:24, 2 Samuel 12:14; 1:13 → Matthew 6:1, 1 Samuel 2:29; 1:14 → Matthew 24:51, Deuteronomy 28:58. Concordances: 1:6 → honoureth, despise, despised; 1:7 → contemptible, polluted, table; 1:8 → lame, accept, person; 1:9 → regard, gracious, means; 1:10 → kindle, accept, nought; 1:11 → rising, going, pure; 1:12 → contemptible, profaned, polluted; 1:13 → snuffed, weariness, torn; 1:14 → voweth, deceiver, sacrificeth."
    ],
    [
      "Malachi", 2, "2:1–9",
      "Disobedient priests will receive curses, humiliation and loss of influence because they corrupted Levi's covenant.",
      "Fulfilled",
      "Broadly fulfilled",
      "The corrupt priestly establishment lost authority and eventually ceased with the temple's destruction. Cross-references: 2:1 → Jeremiah 13:13, Hosea 5:1; 2:2 → Luke 23:28, Leviticus 26:14; 2:3 → Luke 14:35, 1 Samuel 2:29–30; 2:4 → Matthew 3:12, Numbers 25:12; 2:5 → Numbers 25:12, Deuteronomy 33:8–9; 2:6 → Luke 1:16, Deuteronomy 33:10; 2:7 → John 13:20, Isaiah 42:19; 2:8 → Hebrews 3:12, 1 Samuel 2:30; 2:9 → Mark 7:8, 1 Samuel 2:30. Concordances: 2:1 → commandment, priests, now; 2:2 → blessings, already, cursed; 2:3 → dung, solemn, corrupt; 2:4 → levi, commandment, covenant; 2:5 → feared, wherewith, afraid; 2:6 → equity, lips, walked; 2:7 → messenger, lips, knowledge; 2:8 → corrupted, stumble, levi; 2:9 → partial, contemptible, base."
    ],
    [
      "Malachi", 2, "2:10–16",
      "Those who profane the covenant through idolatrous marriage and marital treachery will be cut off or judged.",
      "Conditional",
      "Covenant warning with continuing moral application",
      "The post-exilic community experienced disciplinary reforms concerning covenant unfaithfulness; see Ezra 9–10 and Nehemiah 13. Cross-references: 2:10 → Matthew 3:9, Exodus 19:5; 2:11 → 2 Corinthians 6:14, Exodus 19:5; 2:12 → 2 Timothy 3:13, Numbers 24:5; 2:13 → Jeremiah 6:20, Deuteronomy 15:9; 2:14 → Isaiah 54:6, Jeremiah 8:12; 2:15 → Acts 3:25, Deuteronomy 7:4; 2:16 → Matthew 5:31, Isaiah 28:20. Concordances: 2:10 → profaning, treacherously, created; 2:11 → profaned, treacherously, married; 2:12 → scholar, offereth, tabernacles; 2:13 → regardeth, insomuch, receiveth; 2:14 → companion, treacherously, dealt; 2:15 → godly, treacherously, residue; 2:16 → putting, treacherously, covereth."
    ],
    [
      "Malachi", 3, "3:1",
      "God will send a messenger to prepare the way, after which the Lord and messenger of the covenant will come to his temple.",
      "Fulfilled",
      "Fulfilled through John the Baptist and Jesus",
      "Matthew 11:10, Mark 1:2 and Luke 7:27 apply the preparing messenger to John the Baptist. Jesus subsequently entered and exercised authority in the temple. Cross-references: 3:1 → Matthew 3:1, Exodus 23:20–21. Concordances: 3:1 → messenger, suddenly, delight."
    ],
    [
      "Malachi", 3, "3:2–5",
      "The Lord's coming will refine the priesthood and bring swift judgment against sorcerers, adulterers, liars and oppressors.",
      "Partial / ongoing",
      "Purifying ministry inaugurated; final judgment future",
      "Jesus confronted corrupt worship and established a purified people through the new covenant. Complete judgment of all unrepentant offenders remains future. Cross-references: 3:2 → Matthew 3:7, Genesis 19:28; 3:3 → Luke 3:16, Isaiah 1:25; 3:4 → Isaiah 1:26, Jeremiah 30:18; 3:5 → 1 Corinthians 6:9, Deuteronomy 27:19. Concordances: 3:2 → fullers, refiner, soap; 3:3 → purifier, refiner, purify; 3:4 → former, pleasant, old; 3:5 → swearers, sorcerers, hireling."
    ],
    [
      "Malachi", 3, "3:6–12",
      "If Israel returns to God with faithful tithes, he will open heaven's windows, protect its crops and make the land a blessing.",
      "Conditional",
      "Conditional old-covenant promise",
      "The promise directly concerns covenant Israel's temple and agricultural system. It should not be treated as an unconditional guarantee of individual financial wealth. Cross-references: 3:6 → Romans 5:10, Genesis 15:18; 3:7 → Romans 10:21, Leviticus 26:40; 3:8 → Matthew 22:21, Isaiah 43:23; 3:9 → Deuteronomy 28:15, Joshua 7:12; 3:10 → Matthew 6:33, Genesis 7:11; 3:11 → Deuteronomy 11:14, Jeremiah 8:13; 3:12 → Luke 1:48, Deuteronomy 8:7. Concordances: 3:6 → change, consumed, jacob; 3:7 → ordinances, wherein, kept; 3:8 → rob, robbed, tithes; 3:9 → robbed, cursed, curse; 3:10 → storehouse, herewith, tithes; 3:11 → devourer, sakes, fruits; 3:12 → delightsome, call, hosts."
    ],
    [
      "Malachi", 3, "3:13–18",
      "God will remember those who fear him and distinguish them from the wicked in the day he makes up his treasured possession.",
      "Future",
      "Faithful remnant presently known; final distinction future",
      "God preserves those who fear him, but the public and complete distinction between righteous and wicked awaits final judgment. Cross-references: 3:13 → 2 Thessalonians 2:4, Isaiah 3:8; 3:14 → James 4:9, Joel 2:12; 3:15 → Acts 5:9, Numbers 14:22; 3:16 → Matthew 18:19, Isaiah 26:3; 3:17 → Matthew 25:34, Exodus 19:5; 3:18 → Matthew 25:46, Genesis 18:25. Concordances: 3:13 → stout, much, spoken; 3:14 → mournfully, ordinance, profit; 3:15 → tempt, happy, proud; 3:16 → often, remembrance, feared; 3:17 → spareth, serveth, jewels; 3:18 → serveth, discern, between."
    ],
    [
      "Malachi", 4, "4:1",
      "The coming day will burn like an oven and consume the proud and wicked like stubble.",
      "Future",
      "Final fulfillment future",
      "Historical judgments anticipate the event, but the comprehensive removal of wickedness is associated with final judgment. Cross-references: 4:1 → Matthew 3:12, Psalms 37:9. Concordances: 4:1 → oven, stubble, wickedly."
    ],
    [
      "Malachi", 4, "4:2–3",
      "The Sun of righteousness will arise with healing for those who fear God, and the righteous will triumph over wickedness.",
      "Partial / ongoing",
      "Messianic fulfillment inaugurated; complete triumph future",
      "Christian interpretation associates the healing light with Christ. Believers receive spiritual healing, while complete victory over wickedness remains future. Cross-references: 4:2 → Matthew 4:15, 2 Samuel 23:4; 4:3 → Romans 16:20, Genesis 3:15. Concordances: 4:2 → stall, healing, calves; 4:3 → soles, tread, ashes."
    ],
    [
      "Malachi", 4, "4:5–6",
      "Elijah will come before the great and dreadful day of the LORD to turn hearts and avert a curse.",
      "Partial / ongoing",
      "Fulfilled through John the Baptist; additional future fulfillment disputed",
      "Luke 1:17 says John came in Elijah's spirit and power. Jesus identifies John as the promised Elijah in Matthew 11:14 and 17:10–13, while some interpreters also expect Elijah personally before Christ's return. Cross-references: 4:5 → Matthew 17:10, Isaiah 40:3; 4:6 → Matthew 22:7, Isaiah 11:4. Concordances: 4:5 → dreadful, elijah, coming; 4:6 → curse, smite, lest."
    ]
  ];
  /*
   * Add Pack 7 rows.
   */
  data.push(...pack7Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order through Malachi.
   */
  const pack7BookOrder = [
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
    "Malachi"
  ];
  const pack7ChapterCounts = {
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
    "Malachi": 4
  };
  const pack7NewBooks = [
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
    "Malachi"
  ];
  /*
   * Add automatic rows for chapters without a separately
   * catalogued predictive oracle.
   */
  pack7NewBooks.forEach(book => {
    for (
      let chapter = 1;
      chapter <= pack7ChapterCounts[book];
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
        if (book === "Jonah") {
          explanation =
            "This chapter principally records narrative history, " +
            "prayer or dialogue rather than a new predictive oracle.";
        }
        if (book === "Zechariah" && chapter === 7) {
          explanation =
            "This chapter principally recalls earlier covenant " +
            "warnings and explains why the former generation was " +
            "scattered. It does not introduce a separately catalogued " +
            "new prediction under the stated method.";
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
   * Ensure Future badge styling.
   */
  if (!document.getElementById("pack7FutureStyle")) {
    const style = document.createElement("style");
    style.id = "pack7FutureStyle";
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
  const pack7CategoryOrder = [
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
  pack7CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previouslySelectedCategory &&
    pack7CategoryOrder.includes(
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
    pack7BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (
    pack7BookOrder.includes(previouslySelectedBook)
  ) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild chapter filter.
   */
  function rebuildPack7ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack7ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack7ChapterCounts));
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
  rebuildPack7ChapterFilter();
  /*
   * Canonical sorting through Malachi.
   */
  compareRows = function(a, b) {
    const bookA = pack7BookOrder.indexOf(a.book);
    const bookB = pack7BookOrder.indexOf(b.book);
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
   * Filtering through Malachi.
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
      rebuildPack7ChapterFilter();
      renderTable();
    }
  );
  /*
   * Reset support.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack7ChapterFilter();
    renderTable();
  });
  /*
   * Replace previous CSV button.
   */
  const currentExportButton =
    document.getElementById("exportButton");
  const replacementExportButton =
    currentExportButton.cloneNode(true);
  currentExportButton.parentNode.replaceChild(
    replacementExportButton,
    currentExportButton
  );
  function pack7CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack7CSV() {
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
          row.map(pack7CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-malachi.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack7CSV
  );
  /*
   * Update page title and subtitle.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Malachi",
    "Books 1–39: Genesis through Malachi — " +
      "book-by-book and chapter-by-chapter"
  );
  /*
   * Add interpretation note.
   */
  const notice = document.querySelector(".notice");
  if (
    notice &&
    !document.getElementById("pack7InterpretationNote")
  ) {
    const note = document.createElement("div");
    note.id = "pack7InterpretationNote";
    note.style.marginTop = "10px";
    note.innerHTML =
      "<strong>Minor Prophets note:</strong> Closely related " +
      "verses are grouped into prophetic units. Historical, " +
      "Messianic and future applications are distinguished. " +
      "Joel, Zechariah and Malachi contain passages for which " +
      "preterist, futurist, historicist and symbolic readings " +
      "differ; those entries are marked <em>partial</em>, " +
      "<em>future</em> or <em>disputed</em>.";
    notice.appendChild(note);
  }
  renderTable();
})();
