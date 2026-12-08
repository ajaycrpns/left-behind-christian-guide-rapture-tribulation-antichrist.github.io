
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 5: Isaiah
   *
   * Requires:
   *   Base Genesis file
   *   Data Packs 2–4
   *
   * Closely related verses are grouped as one prophetic unit.
   * Historical, Messianic and eschatological interpretations
   * are distinguished where appropriate.
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 5 requires the Genesis–Song of Solomon " +
      "tracker with Packs 2–4 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack5Loaded === "true") {
    console.warn("Prophecy Data Pack 5 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack5Loaded = "true";
  const pack5Rows = [
    [
      "Isaiah", 1, "1:2–9",
      "Rebellious Judah will experience national desolation, although God will preserve a small remnant.",
      "Fulfilled",
      "Fulfilled historically, with a continuing remnant theme",
      "Assyrian and Babylonian invasions devastated Judah. A remnant survived, preventing Judah from becoming completely like Sodom and Gomorrah. Romans 9:29 cites Isaiah 1:9. Cross-references: 1:2 → Acts 4:20, Deuteronomy 4:26; 1:3 → Matthew 13:13, Deuteronomy 32:28; 1:4 → Matthew 3:7, Deuteronomy 29:25; 1:5 → Revelation 16:8, Ezekiel 24:13; 1:6 → Matthew 9:12, Jeremiah 6:7; 1:7 → Leviticus 26:34, Deuteronomy 28:33; 1:8 → Luke 19:43, Jeremiah 4:17; 1:9 → Matthew 7:14, Genesis 18:26. Concordances: 1:2 → nourished, rebelled, ear; 1:3 → crib, owner, ox; 1:4 → corrupters, laden, sinful; 1:5 → revolt, stricken, faint; 1:6 → bruises, putrifying, mollified; 1:7 → overthrown, devour, strangers; 1:8 → cottage, cucumbers, besieged; 1:9 → gomorrah, sodom, except."
    ],
    [
      "Isaiah", 1, "1:18–20",
      "If the people repent and obey, they will be cleansed and eat the good of the land; if they refuse, they will be consumed by the sword.",
      "Conditional",
      "Both alternatives demonstrated historically",
      "Periods of repentance brought relief, while continuing rebellion eventually brought conquest by Assyria and Babylon. Cross-references: 1:18 → Romans 5:20, Micah 7:18; 1:19 → Hebrews 5:9, Leviticus 25:19; 1:20 → Hebrews 2:1, Exodus 9:2. Concordances: 1:18 → crimson, wool, snow; 1:19 → obedient, willing, eat; 1:20 → rebel, refuse, devoured."
    ],
    [
      "Isaiah", 1, "1:21–26",
      "God will judge Jerusalem's corrupt leaders, purge its impurities and restore righteous judges.",
      "Partial / ongoing",
      "Historically fulfilled in part; complete restoration disputed",
      "Judah's corrupt government was judged through invasion and exile. Reform and restoration occurred under faithful kings and after the exile, but the idealized fullness is understood by many as Messianic. Cross-references: 1:21 → Luke 13:34, Ezekiel 16:35; 1:22 → 2 Corinthians 2:17, Ezekiel 22:18; 1:23 → Matthew 21:13, Jeremiah 22:17; 1:24 → Hebrews 10:13, Deuteronomy 28:63; 1:25 → Matthew 3:12, Ezekiel 20:38; 1:26 → Revelation 21:27, Jeremiah 31:23. Concordances: 1:21 → murderers, lodged, harlot; 1:22 → dross, mixed, become; 1:23 → rewards, followeth, thieves; 1:24 → ah, avenge, ease; 1:25 → purely, tin, dross; 1:26 → counsellors, restore, judges."
    ],
    [
      "Isaiah", 1, "1:27–31",
      "Zion will be redeemed with judgment and righteousness, while idolaters and rebels will be destroyed.",
      "Partial / ongoing",
      "Historically demonstrated; ultimate scope future",
      "Jerusalem experienced judgment and restoration, but the complete separation of the redeemed from persistent rebellion is commonly associated with final judgment. Cross-references: 1:27 → Romans 3:24, Titus 2:14; 1:28 → Luke 12:45, 1 Samuel 12:25; 1:29 → Romans 6:21, Ezekiel 6:13; 1:30 → Matthew 21:19, Jeremiah 31:12; 1:31 → Matthew 3:10, Ezekiel 20:47. Concordances: 1:27 → converts, redeemed, zion; 1:28 → transgressors, sinners, forsake; 1:29 → oaks, gardens, confounded; 1:30 → fadeth, leaf, oak; 1:31 → spark, tow, quench."
    ],
    [
      "Isaiah", 2, "2:1–4",
      "In the last days, the mountain of the LORD's house will be exalted, nations will come to learn God's law and warfare will cease.",
      "Partial / ongoing",
      "Messianic fulfillment inaugurated; worldwide completion future",
      "The gospel has gone from Jerusalem to many nations, fulfilling the gathering and instruction themes in part. Universal peace and the complete ending of warfare have not yet occurred. Cross-references: 2:1 → Micah 4:1, Amos 1:1; 2:2 → Acts 2:17, Genesis 49:1; 2:3 → Matthew 7:24, Deuteronomy 33:19; 2:4 → John 16:8, 1 Samuel 2:10. Concordances: 2:1 → amoz, isaiah, concerning; 2:2 → flow, exalted, hills; 2:3 → paths, teach, mountain; 2:4 → plowshares, pruninghooks, spears."
    ],
    [
      "Isaiah", 2, "2:10–21",
      "The day of the LORD will humble human pride, overthrow idols and cause people to hide from God's majesty.",
      "Partial / ongoing",
      "Historically foreshadowed; final fulfillment future",
      "Judgments on Judah and surrounding nations anticipated the greater day of divine judgment. Revelation 6:15–17 uses similar hiding imagery. Cross-references: 2:10 → Luke 23:30, Hosea 10:8; 2:11 → 1 Peter 5:5, Jeremiah 12:9; 2:12 → Matthew 23:12, Jeremiah 12:9; 2:13 → Ezekiel 31:3, Amos 2:5; 2:14 → 2 Corinthians 10:5, Psalms 110:5; 2:15 → Zephaniah 1:16, Isaiah 25:12; 2:16 → Revelation 18:11, Numbers 33:52; 2:17 → Jeremiah 48:29, Ezekiel 28:2; 2:18 → Ezekiel 6:6, Hosea 14:8; 2:19 → Luke 23:30, Jeremiah 16:16; 2:20 → Philippians 3:7, Hosea 14:8; 2:21 → Hosea 10:8, Exodus 33:22. Concordances: 2:10 → majesty, hide, dust; 2:11 → looks, haughtiness, lofty; 2:12 → lofty, low, proud; 2:13 → oaks, cedars, bashan; 2:14 → hills, lifted, mountains; 2:15 → fenced, tower, wall; 2:16 → pictures, tarshish, ships; 2:17 → loftiness, haughtiness, low; 2:18 → abolish, idols, utterly; 2:19 → terribly, caves, holes; 2:20 → moles, bats, each; 2:21 → ragged, terribly, clefts."
    ],
    [
      "Isaiah", 3, "3:1–7",
      "God will remove Jerusalem's food, military strength, judges, prophets and capable leaders, leaving unstable government.",
      "Fulfilled",
      "Fulfilled historically",
      "Assyrian and especially Babylonian invasions removed Judah's resources and leadership. 2 Kings 24:14–16 records the deportation of rulers, craftsmen and warriors. Cross-references: 3:1 → Leviticus 26:26, Ezekiel 4:16; 3:2 → 2 Kings 24:14, Ezekiel 9:5; 3:3 → 1 Samuel 8:12, Exodus 4:10; 3:4 → 1 Kings 3:7, 2 Chronicles 33:1; 3:5 → James 5:4, Jeremiah 22:17; 3:6 → John 6:15, Judges 11:6; 3:7 → Revelation 10:5, Deuteronomy 32:40. Concordances: 3:1 → stay, staff, doth; 3:2 → prudent, ancient, judge; 3:3 → artificer, orator, eloquent; 3:4 → babes, rule, princes; 3:5 → behave, proudly, base; 3:6 → ruin, clothing, ruler; 3:7 → healer, clothing, swear."
    ],
    [
      "Isaiah", 3, "3:8–15",
      "Jerusalem and Judah will fall because of open sin, and corrupt rulers will be judged for oppressing the poor.",
      "Fulfilled",
      "Fulfilled historically",
      "Jerusalem fell to Babylon, and its political and religious leaders suffered conquest, death and exile. Cross-references: 3:8 → Jude 1:15, Jeremiah 23:36; 3:9 → Romans 6:23, 2 Kings 9:30; 3:10 → Luke 19:19, Deuteronomy 28:1; 3:11 → 2 Corinthians 5:10, Numbers 32:23; 3:12 → Matthew 15:14, Micah 3:5; 3:13 → Psalms 12:5, Proverbs 22:22; 3:14 → Matthew 21:33, Jeremiah 12:10; 3:15 → Amos 2:6–7, Micah 3:2–3. Concordances: 3:8 → ruined, provoke, doings; 3:9 → rewarded, sodom, countenance; 3:10 → doings, fruit, righteous; 3:11 → ill, reward, woe; 3:12 → oppressors, err, paths; 3:13 → standeth, plead, judge; 3:14 → ancients, vineyard, eaten; 3:15 → grind, mean, beat."
    ],
    [
      "Isaiah", 3, "3:16–4:1",
      "The proud daughters of Zion will be humiliated, Jerusalem's men will fall by the sword and the surviving women will greatly outnumber men.",
      "Fulfilled",
      "Broadly fulfilled through war and conquest",
      "The Assyrian and Babylonian wars brought death, captivity, poverty and humiliation upon Jerusalem. Individual poetic details are not separately documented. Cross-references: 3:16 → Matthew 21:5, Ezekiel 16:49; 3:17 → Revelation 16:2, Deuteronomy 28:27; 3:18 → Judges 8:21, Judges 8:26; 3:19 → Genesis 24:22, Exodus 32:2–3; 3:20 → Hosea 2:13, Genesis 35:4; 3:21 → Luke 15:22, Genesis 24:47; 3:22 → Isaiah 3:18–21, 1 Peter 3:3; 3:23 → Revelation 19:8, Genesis 24:65; 3:24 → Revelation 11:3, Leviticus 26:16; 3:25 → Jeremiah 11:22, Amos 9:10; 3:26 → Luke 19:44, Ezekiel 26:16; 4:1 → Luke 21:22, Genesis 30:23. Concordances: 3:16 → mincing, wanton, tinkling; 3:17 → scab, discover, parts; 3:18 → bravery, cauls, tires; 3:19 → mufflers, bracelets, chains; 3:20 → headbands, tablets, bonnets; 3:21 → nose, jewels, rings; 3:22 → changeable, suits, mantles; 3:23 → glasses, hoods, vails; 3:24 → stomacher, girding, stink; 3:25 → war, fall, mighty; 3:26 → lament, mourn, sit; 4:1 → wear, apparel, reproach."
    ],
    [
      "Isaiah", 4, "4:2–6",
      "The Branch of the LORD will be glorious, Jerusalem's remnant will be holy and God will cleanse and protect Zion.",
      "Partial / ongoing",
      "Restoration fulfilled in part; Messianic and future application disputed",
      "A remnant returned after exile. Christian interpretation often identifies the Branch with Christ and understands the complete cleansing and protected Zion as Messianic or eschatological. Cross-references: 4:2 → Matthew 24:22, Psalms 72:16; 4:3 → Luke 10:20, Ezekiel 13:9; 4:4 → Matthew 3:11, Ezekiel 22:15; 4:5 → Matthew 18:20, Exodus 14:19; 4:6 → Matthew 7:24, Ezekiel 11:16. Concordances: 4:2 → comely, beautiful, branch; 4:3 → remaineth, living, zion; 4:4 → filth, purged, washed; 4:5 → create, assemblies, flaming; 4:6 → covert, storm, heat."
    ],
    [
      "Isaiah", 5, "5:1–7",
      "Because God's vineyard produced injustice rather than righteousness, its protection will be removed and it will become desolate.",
      "Fulfilled",
      "Fulfilled through national judgment",
      "Isaiah identifies the vineyard as Israel and Judah. Assyrian and Babylonian invasions devastated the land after persistent covenant rebellion. Cross-references: 5:1 → Matthew 21:33, Deuteronomy 8:7; 5:2 → Matthew 21:19, Numbers 23:9; 5:3 → Matthew 21:40, Psalms 50:4; 5:4 → Matthew 23:37, Ezekiel 24:13; 5:5 → Luke 21:24, Leviticus 26:31; 5:6 → Luke 21:24, Leviticus 26:33; 5:7 → Matthew 3:8, Exodus 3:7. Concordances: 5:1 → wellbeloved, touching, fruitful; 5:2 → choicest, winepress, grapes; 5:3 → betwixt, vineyard, judge; 5:4 → grapes, wild, vineyard; 5:5 → hedge, trodden, vineyard; 5:6 → pruned, briers, digged; 5:7 → oppression, plant, pleasant."
    ],
    [
      "Isaiah", 5, "5:8–24",
      "Judgment will fall upon greedy landowners, drunkards, the morally perverse, the proud and those who corrupt justice.",
      "Fulfilled",
      "Historically fulfilled with continuing moral application",
      "Judah's ruling society was overthrown and exiled. The passage also states general principles of divine judgment that remain applicable. Cross-references: 5:8 → Matthew 23:13, Jeremiah 22:13; 5:9 → Matthew 22:7, Amos 5:11; 5:10 → Leviticus 26:26, Ezekiel 45:10; 5:11 → Luke 21:34, Habakkuk 2:15; 5:12 → Jude 1:12, Hosea 4:10; 5:13 → Luke 19:44, Hosea 4:6; 5:14 → Matthew 7:13, Numbers 16:30; 5:15 → 1 Peter 5:5, Exodus 9:17; 5:16 → Romans 2:5, Ezekiel 28:22; 5:17 → Luke 21:24, Deuteronomy 28:33; 5:18 → John 16:2, 2 Samuel 16:20; 5:19 → 2 Peter 3:3, Jeremiah 5:12; 5:20 → 2 Timothy 3:1, Ezekiel 13:19; 5:21 → Romans 11:25, Job 11:12; 5:22 → Habakkuk 2:15, 1 Kings 20:16; 5:23 → Matthew 23:35, Micah 3:11; 5:24 → Matthew 3:12, Deuteronomy 28:24. Concordances: 5:8 → join, placed, woe; 5:9 → inhabitant, fair, houses; 5:10 → acres, bath, homer; 5:11 → inflame, continue, follow; 5:12 → viol, operation, tabret; 5:13 → famished, honourable, thirst; 5:14 → pomp, descend, enlarged; 5:15 → lofty, mean, humbled; 5:16 → sanctified, exalted, judgment; 5:17 → waste, ones, feed; 5:18 → rope, cart, cords; 5:19 → hasten, speed, draw; 5:20 → bitter, woe, sweet; 5:21 → prudent, woe, wise; 5:22 → mingle, woe, wine; 5:23 → justify, reward, righteous; 5:24 → consumeth, rottenness, blossom."
    ],
    [
      "Isaiah", 5, "5:25–30",
      "God will summon a powerful nation from afar to invade the land swiftly and irresistibly.",
      "Fulfilled",
      "Fulfilled through Assyrian and Babylonian invasions",
      "Assyria first devastated Israel and Judah, and Babylon later captured Jerusalem and completed Judah's exile. Cross-references: 5:25 → 1 Thessalonians 2:16, Leviticus 26:14; 5:26 → Deuteronomy 28:49, Psalms 72:8; 5:27 → Ephesians 6:13, Deuteronomy 32:25; 5:28 → Jeremiah 5:16, Ezekiel 21:9; 5:29 → Genesis 49:9, Numbers 24:9; 5:30 → Matthew 24:29, Exodus 10:21. Concordances: 5:25 → torn, carcases, tremble; 5:26 → swiftly, ensign, speed; 5:27 → latchet, slumber, stumble; 5:28 → flint, hoofs, bent; 5:29 → safe, roaring, roar; 5:30 → roaring, darkened, roar."
    ],
    [
      "Isaiah", 6, "6:9–10",
      "Isaiah's preaching will encounter people whose hearts are hardened, ears dull and eyes closed.",
      "Fulfilled",
      "Fulfilled in Isaiah's generation and applied to rejection of Christ",
      "Matthew 13:14–15, John 12:37–41 and Acts 28:25–27 apply the passage to people who rejected Jesus or the apostolic gospel. Cross-references: 6:9 → Matthew 13:14, Jeremiah 15:1; 6:10 → Matthew 13:15, Exodus 7:3. Concordances: 6:9 → perceive, indeed, understand; 6:10 → convert, heavy, healed."
    ],
    [
      "Isaiah", 6, "6:11–13",
      "Judah's cities will become desolate and its people removed, yet a holy seed will remain.",
      "Fulfilled",
      "Fulfilled through invasion, exile and preservation of a remnant",
      "The Assyrian and Babylonian campaigns devastated the land. A remnant survived and later returned from Babylon. Cross-references: 6:11 → Leviticus 26:31, Deuteronomy 28:62–63; 6:12 → Romans 11:1, Deuteronomy 28:64; 6:13 → Matthew 24:22, Genesis 22:18. Concordances: 6:11 → wasted, inhabitant, utterly; 6:12 → forsaking, removed, far; 6:13 → teil, oak, leaves."
    ],
    [
      "Isaiah", 7, "7:3–9",
      "The alliance of Syria and Ephraim will fail to overthrow Judah, and Ephraim will eventually be broken as a people.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Assyria captured Damascus in 732 BC and Samaria in 722 BC. Later Assyrian resettlement weakened Ephraim's distinct national identity. The calculation of the stated sixty-five years is debated. Cross-references: 7:3 → Romans 9:27, Exodus 7:15; 7:4 → Matthew 24:6, Exodus 14:13; 7:5 → Psalms 2:2, Nahum 1:11; 7:6 → 1 Kings 12:16, 2 Kings 11:2; 7:7 → Acts 4:25, Daniel 4:35; 7:8 → Hosea 1:6, Genesis 14:15; 7:9 → Acts 27:25, 1 Kings 16:24. Concordances: 7:3 → shearjashub, conduit, fuller; 7:4 → fainthearted, firebrands, tails; 7:5 → remaliah, syria, counsel; 7:6 → tabeal, vex, breach; 7:7 → stand, thus, neither; 7:8 → rezin, damascus, syria; 7:9 → remaliah, established, samaria."
    ],
    [
      "Isaiah", 7, "7:10–16",
      "A virgin will conceive and bear a son called Immanuel; before the child matures, the lands of Judah's two threatening kings will be forsaken.",
      "Fulfilled",
      "Immediate sign fulfilled; New Testament fulfillment in Christ",
      "Syria and Ephraim were defeated within the sign's historical horizon. Matthew 1:22–23 explicitly applies the virgin-conception prophecy to Jesus. The identity of any immediate sign-child and the Hebrew terminology remain debated. Cross-references: 7:10 → Hosea 13:2, 2 Kings 16:1; 7:11 → Matthew 12:38, 1 Kings 13:3; 7:12 → Acts 5:9, Malachi 3:15; 7:13 → Luke 1:69, Jeremiah 6:11; 7:14 → Matthew 1:23, Genesis 3:15; 7:15 → Luke 1:35, Amos 5:15; 7:16 → Deuteronomy 1:39, 2 Kings 16:9. Concordances: 7:10 → ahaz, moreover, spake; 7:11 → depth, either, height; 7:12 → tempt, ahaz, ask; 7:13 → weary, small, thing; 7:14 → immanuel, conceive, virgin; 7:15 → butter, refuse, honey; 7:16 → abhorrest, refuse, choose."
    ],
    [
      "Isaiah", 7, "7:17–25",
      "Assyria and Egypt will bring severe devastation upon Judah, leaving formerly cultivated land overgrown.",
      "Fulfilled",
      "Fulfilled historically",
      "Assyrian armies devastated much of Judah. Later Babylonian conquest and exile completed the land's desolation. Cross-references: 7:17 → 1 Kings 12:16, 2 Kings 18:1; 7:18 → Exodus 8:21, Deuteronomy 1:44; 7:19 → Jeremiah 16:16, Micah 7:17; 7:20 → Jeremiah 27:6, Ezekiel 5:1; 7:21 → Jeremiah 39:10, Isaiah 5:17; 7:22 → Matthew 3:4, 2 Samuel 17:29; 7:23 → Matthew 21:33, Genesis 3:18; 7:24 → Genesis 3:18, Genesis 27:3; 7:25 → Zephaniah 2:6, Isaiah 5:17. Concordances: 7:17 → assyria, ephraim, departed; 7:18 → bee, hiss, fly; 7:19 → bushes, holes, rocks; 7:20 → razor, shave, beard; 7:21 → nourish, cow, sheep; 7:22 → butter, milk, honey; 7:23 → silverlings, vines, briers; 7:24 → briers, bows, arrows; 7:25 → mattock, lesser, treading."
    ],
    [
      "Isaiah", 8, "8:1–4",
      "Before Maher-shalal-hash-baz can speak clearly, Assyria will carry away the wealth of Damascus and Samaria.",
      "Fulfilled",
      "Fulfilled",
      "Assyria captured Damascus and later Samaria during the child's early years. Cross-references: 8:1 → Revelation 13:18, Jeremiah 36:28; 8:2 → 2 Corinthians 13:1, Ruth 4:2; 8:3 → Judges 4:4, 2 Kings 22:14; 8:4 → Romans 9:11, Deuteronomy 1:39. Concordances: 8:1 → mahershalalhashbaz, pen, roll; 8:2 → jeberechiah, uriah, record; 8:3 → mahershalalhashbaz, prophetess, conceived; 8:4 → damascus, riches, spoil."
    ],
    [
      "Isaiah", 8, "8:5–10",
      "Assyria will overflow Syria and Israel like a river and invade Judah up to the neck, but plans to destroy Immanuel's land will ultimately fail.",
      "Fulfilled",
      "Fulfilled historically",
      "Assyria conquered Syria and Israel and overran most of Judah but failed to capture Jerusalem in the days of Hezekiah. Cross-references: 8:5 → Isaiah 7:10, Isaiah 8:4; 8:6 → John 9:7, Judges 9:16; 8:7 → Luke 6:48, Genesis 6:17; 8:8 → Matthew 1:23, Jeremiah 51:42; 8:9 → Revelation 17:12, Jeremiah 46:3–4; 8:10 → Matthew 1:23, Deuteronomy 20:1. Concordances: 8:5 → spake, again, saying; 8:6 → shiloah, softly, refuseth; 8:7 → channels, banks, bringeth; 8:8 → stretching, immanuel, overflow; 8:9 → associate, gird, countries; 8:10 → nought, counsel, stand."
    ],
    [
      "Isaiah", 8, "8:13–15",
      "The LORD will be a sanctuary to some but a stone of stumbling and rock of offence to both houses of Israel.",
      "Fulfilled",
      "Applied by the New Testament to Christ",
      "Romans 9:32–33 and 1 Peter 2:6–8 apply the stone-of-stumbling imagery to Christ and to those who reject him. Cross-references: 8:13 → Revelation 15:4, Numbers 20:12; 8:14 → Luke 2:34, Psalms 69:22; 8:15 → Matthew 11:6, Jeremiah 6:21. Concordances: 8:13 → dread, sanctify, hosts; 8:14 → gin, stumbling, offence; 8:15 → snared, stumble, broken."
    ],
    [
      "Isaiah", 8, "8:16–18",
      "Isaiah and the children given to him will serve as signs in Israel.",
      "Fulfilled",
      "Fulfilled in Isaiah's ministry; additionally applied to Christ",
      "The prophetic names of Isaiah's children communicated coming judgment and preservation. Hebrews 2:13 applies Isaiah's words about the children God gave him to Christ and his people. Cross-references: 8:16 → Matthew 13:11, Daniel 9:24; 8:17 → 1 Thessalonians 1:10, Genesis 49:18; 8:18 → Luke 2:34, Psalms 22:30. Concordances: 8:16 → seal, bind, testimony; 8:17 → hideth, wait, look; 8:18 → signs, wonders, dwelleth."
    ],
    [
      "Isaiah", 8, "8:19–22",
      "Those who reject God's word and seek guidance from the dead will experience distress, darkness and anguish.",
      "Fulfilled",
      "Historically fulfilled with continuing application",
      "Israel and Judah's idolatry and occult practices contributed to national judgment. The principle remains a warning against rejecting divine revelation. Cross-references: 8:19 → 1 Thessalonians 1:9, 1 Samuel 28:16; 8:20 → Matthew 22:29, Hosea 6:3; 8:21 → Revelation 9:20, Deuteronomy 28:33; 8:22 → Matthew 8:12, Exodus 10:21–22. Concordances: 8:19 → peep, mutter, wizards; 8:20 → testimony, light, law; 8:21 → bestead, fret, hardly; 8:22 → dimness, anguish, driven."
    ],
    [
      "Isaiah", 9, "9:1–2",
      "The regions of Zebulun and Naphtali, formerly humbled, will see a great light.",
      "Fulfilled",
      "Fulfilled in Jesus' Galilean ministry",
      "Matthew 4:12–16 explicitly says Jesus' ministry in Galilee fulfilled this prophecy. Cross-references: 9:1 → Matthew 4:15, Leviticus 26:24; 9:2 → Matthew 4:16, Amos 5:8. Concordances: 9:1 → dimness, lightly, grievously; 9:2 → shined, shadow, walked."
    ],
    [
      "Isaiah", 9, "9:3–7",
      "A child and Son will be given, bear divine royal titles and establish an everlasting, righteous government upon David's throne.",
      "Partial / ongoing",
      "Messianic fulfillment inaugurated in Christ; universal reign not yet complete",
      "Luke 1:32–33 identifies Jesus as David's everlasting royal heir. Christians understand the child and Son as Christ. His kingdom is inaugurated, while the complete visible rule and universal peace remain future. Cross-references: 9:3 → 1 Peter 1:8, Leviticus 26:13; 9:4 → Genesis 27:40, Leviticus 26:13; 9:5 → Matthew 3:11, Exodus 23:21; 9:6 → Matthew 1:23, 2 Samuel 7:13; 9:7 → Luke 1:32, 2 Samuel 7:16. Concordances: 9:3 → multiplied, divide, increased; 9:4 → oppressor, shoulder, midian; 9:5 → warrior, confused, fuel; 9:6 → government, counsellor, wonderful; 9:7 → government, zeal, justice."
    ],
    [
      "Isaiah", 9, "9:8–21",
      "Northern Israel will suffer repeated judgment because pride, corruption and impenitence continue despite earlier punishment.",
      "Fulfilled",
      "Fulfilled through Assyrian conquest",
      "Assyria destroyed Samaria and exiled the northern kingdom in 722 BC. Cross-references: 9:8 → Matthew 24:35, Zechariah 1:6; 9:9 → 1 Peter 5:5, 1 Kings 22:25; 9:10 → 2 Kings 16:9, Malachi 1:4; 9:11 → 2 Kings 16:9, Isaiah 5:25; 9:12 → Deuteronomy 31:17, Jeremiah 4:8; 9:13 → Deuteronomy 4:29, Jeremiah 29:11; 9:14 → Revelation 18:8, Hosea 1:4; 9:15 → Matthew 7:15, 1 Kings 22:22; 9:16 → Hebrews 7:7, Numbers 6:23; 9:17 → Matthew 12:34, Ezekiel 20:33; 9:18 → Matthew 13:49, Deuteronomy 32:22; 9:19 → Acts 2:20, Leviticus 26:26; 9:20 → Mark 3:24, Leviticus 26:26; 9:21 → Matthew 24:10, Jeremiah 4:8. Concordances: 9:8 → lighted, jacob, sent; 9:9 → stoutness, inhabitant, pride; 9:10 → sycomores, bricks, hewn; 9:11 → rezin, join, adversaries; 9:12 → syrians, devour, stretched; 9:13 → smiteth, turneth, seek; 9:14 → rush, tail, branch; 9:15 → tail, teacheth, ancient; 9:16 → leaders, err, led; 9:17 → evildoer, hypocrite, widows; 9:18 → thickets, lifting, briers; 9:19 → fuel, darkened, spare; 9:20 → snatch, hungry, satisfied; 9:21 → stretched, still, manasseh."
    ],
    [
      "Isaiah", 10, "10:1–4",
      "Unjust rulers will lose their wealth and fall among captives and the slain when judgment arrives.",
      "Fulfilled",
      "Fulfilled through invasion and exile",
      "The governing classes of Israel and Judah suffered death, loss of wealth and deportation under Assyria and Babylon. Cross-references: 10:1 → Matthew 11:21, Jeremiah 22:13; 10:2 → Matthew 23:13, Amos 2:6–7; 10:3 → Luke 19:44, Deuteronomy 28:49; 10:4 → Leviticus 26:17, Deuteronomy 32:30. Concordances: 10:1 → prescribed, grievousness, decrees; 10:2 → rob, widows, needy; 10:3 → visitation, desolation, flee; 10:4 → prisoners, stretched, still."
    ],
    [
      "Isaiah", 10, "10:5–19",
      "Assyria will serve as God's instrument against Israel but will afterward be judged for pride and cruelty.",
      "Fulfilled",
      "Fulfilled historically",
      "Assyria conquered Israel and devastated Judah. Its army was struck near Jerusalem, and the Assyrian Empire later fell to Babylon and the Medes. Cross-references: 10:5 → Numbers 24:24, Jeremiah 51:20; 10:6 → Matthew 15:7, Jeremiah 4:14; 10:7 → Acts 2:23, Daniel 11:12; 10:8 → Ezekiel 26:7, Daniel 2:37; 10:9 → 2 Kings 16:9, Jeremiah 46:2; 10:10 → 2 Kings 18:33, 2 Chronicles 32:12–14; 10:11 → Ezekiel 16:46, 2 Chronicles 12:4; 10:12 → 1 Peter 4:17, Numbers 24:24; 10:13 → Deuteronomy 8:17, 2 Kings 19:22–23; 10:14 → Jeremiah 49:16, Hosea 12:7; 10:15 → Romans 9:20, Jeremiah 51:20; 10:16 → Acts 12:23, Jeremiah 48:14; 10:17 → Matthew 3:12, Numbers 16:35; 10:18 → 2 Kings 19:23, Jeremiah 21:14; 10:19 → Isaiah 13:12, Isaiah 21:17. Concordances: 10:5 → assyrian, indignation, staff; 10:6 → hypocritical, mire, tread; 10:7 → meaneth, think, few; 10:8 → altogether, princes, kings; 10:9 → calno, carchemish, arpad; 10:10 → excel, graven, kingdoms; 10:11 → idols, samaria, done; 10:12 → stout, looks, performed; 10:13 → bounds, robbed, prudent; 10:14 → peeped, eggs, wing; 10:15 → heweth, shaketh, axe; 10:16 → leanness, kindle, burning; 10:17 → briers, flame, thorns; 10:18 → bearer, fainteth, standard; 10:19 → forest, few, write."
    ],
    [
      "Isaiah", 10, "10:20–23",
      "A remnant of Israel will cease relying upon its oppressor and return to the mighty God.",
      "Partial / ongoing",
      "Historically fulfilled in a remnant; used by Paul in a broader salvation context",
      "Survivors remained and some returned after exile. Romans 9:27–28 cites the passage concerning the salvation of a remnant of Israel. Cross-references: 10:20 → Romans 9:27, 2 Kings 19:31; 10:21 → 2 Corinthians 3:14, Jeremiah 50:20; 10:22 → Acts 17:31, Genesis 18:25; 10:23 → Romans 9:28, Daniel 4:35. Concordances: 10:20 → stay, escaped, remnant; 10:21 → remnant, return, mighty; 10:22 → consumption, decreed, overflow; 10:23 → consumption, determined, hosts."
    ],
    [
      "Isaiah", 10, "10:24–34",
      "Although Assyria advances toward Jerusalem, its power will be cut down before it can complete its purpose.",
      "Fulfilled",
      "Fulfilled in Sennacherib's defeat",
      "Isaiah 37 records the destruction of the Assyrian army and Sennacherib's withdrawal from Jerusalem. Cross-references: 10:24 → Hebrews 12:22, Exodus 14:9; 10:25 → Hebrews 10:37, 2 Kings 19:35; 10:26 → Revelation 11:18, Exodus 14:16; 10:27 → Luke 4:18, Psalms 2:1; 10:28 → Micah 1:9, Joshua 7:2; 10:29 → Jeremiah 31:15, Hosea 5:8; 10:30 → 1 Kings 2:26, Joshua 21:18; 10:31 → Joshua 15:31, 1 Chronicles 2:49; 10:32 → Jeremiah 6:23, Micah 1:9; 10:33 → Luke 14:11, 2 Kings 19:21; 10:34 → 2 Thessalonians 1:7, Jeremiah 22:7. Concordances: 10:24 → assyrian, dwellest, staff; 10:25 → indignation, cease, destruction; 10:26 → oreb, scourge, stir; 10:27 → anointing, shoulder, yoke; 10:28 → aiath, migron, carriages; 10:29 → passage, lodging, geba; 10:30 → gallim, laish, anathoth; 10:31 → madmenah, gebim, removed; 10:32 → nob, shake, hill; 10:33 → lop, bough, haughty; 10:34 → thickets, forest, lebanon."
    ],
    [
      "Isaiah", 11, "11:1–5",
      "A Spirit-anointed ruler from Jesse's line will judge with perfect righteousness and defend the poor.",
      "Partial / ongoing",
      "Messianic fulfillment in Christ",
      "Jesus descends from David and Jesse and is presented as the Spirit-anointed righteous judge. The complete public administration of this worldwide judgment remains future. Cross-references: 11:1 → Romans 15:12, Jeremiah 23:5; 11:2 → John 1:32, 2 Samuel 23:3; 11:3 → Luke 2:52, 1 Samuel 16:7; 11:4 → Matthew 5:5, 2 Samuel 23:2; 11:5 → Hebrews 2:17, Hosea 2:20. Concordances: 11:1 → stem, roots, branch; 11:2 → counsel, understanding, knowledge; 11:3 → quick, reprove, hearing; 11:4 → equity, meek, reprove; 11:5 → reins, faithfulness, girdle."
    ],
    [
      "Isaiah", 11, "11:6–9",
      "Predatory hostility will cease, children will be safe and the earth will be full of the knowledge of the LORD.",
      "Future",
      "Future or symbolic Messianic fulfillment; interpretation disputed",
      "The conditions have not been universally realized. Some read the animals literally in a future kingdom, while others understand them symbolically as reconciled peoples and transformed relationships. Cross-references: 11:6 → 1 Corinthians 6:9, Ezekiel 34:25; 11:7 → Isaiah 65:25, Judges 19:19; 11:8 → Job 5:23, Psalms 140:3; 11:9 → Romans 11:25, Psalms 22:27. Concordances: 11:6 → fatling, wolf, leopard; 11:7 → cow, straw, ox; 11:8 → asp, cockatrice, sucking; 11:9 → hurt, cover, mountain."
    ],
    [
      "Isaiah", 11, "11:10",
      "The Root of Jesse will stand as an ensign, and the Gentiles will seek him.",
      "Partial / ongoing",
      "Being fulfilled through the Gentile response to Christ",
      "Romans 15:12 quotes the verse and applies it to Gentile faith in Christ. Cross-references: 11:10 → Matthew 2:1, Genesis 49:10. Concordances: 11:10 → ensign, root, jesse."
    ],
    [
      "Isaiah", 11, "11:11–16",
      "God will gather Israel's dispersed remnant from many nations and remove hostility between Ephraim and Judah.",
      "Partial / ongoing",
      "Post-exilic fulfillment inaugurated; complete application disputed",
      "Returns from Assyria and Babylon provide an initial fulfillment. Many interpreters expect a broader future gathering and reconciliation of Israel. Cross-references: 11:11 → Romans 11:15, Leviticus 26:40; 11:12 → Revelation 5:9, Deuteronomy 32:26; 11:13 → Jeremiah 3:18, Ezekiel 37:16–17; 11:14 → Matthew 8:11, Numbers 24:17; 11:15 → Revelation 16:12, Exodus 14:21–22; 11:16 → Exodus 14:22, Isaiah 11:11. Concordances: 11:11 → pathros, cush, shinar; 11:12 → outcasts, ensign, dispersed; 11:13 → vex, envy, adversaries; 11:14 → shoulders, fly, west; 11:15 → dryshod, streams, egyptian; 11:16 → highway, remnant, assyria."
    ],
    [
      "Isaiah", 12, "12:1–6",
      "In the day of restoration, God's people will praise him, draw water from salvation and declare his works among the nations.",
      "Partial / ongoing",
      "Historically and spiritually fulfilled; complete setting future",
      "The returned remnant praised God, and the gospel proclaims God's salvation among the nations. The passage concludes the restoration vision of Isaiah 11. Cross-references: 12:1 → Romans 11:15, Deuteronomy 30:1; 12:2 → Matthew 1:21, Jeremiah 23:6; 12:3 → John 7:37, Zechariah 13:1; 12:4 → Philippians 2:9, Psalms 22:31; 12:5 → Revelation 11:15, Habakkuk 2:14; 12:6 → Luke 19:37, Numbers 23:21. Concordances: 12:1 → comfortedst, angry, though; 12:2 → jehovah, song, become; 12:3 → wells, draw, joy; 12:4 → mention, doings, exalted; 12:5 → excellent, sing, known; 12:6 → shout, inhabitant, zion."
    ],
    [
      "Isaiah", 13, "13:1–16",
      "God will assemble armies against Babylon, bringing terror, destruction and a day-of-the-LORD judgment.",
      "Fulfilled",
      "Fulfilled historically with broader day-of-the-LORD imagery",
      "Babylon fell to the Medes and Persians in 539 BC. Some cosmic descriptions are poetic judgment language or anticipate a greater final judgment. Cross-references: 13:1 → Revelation 17:1, Jeremiah 23:33; 13:2 → Jeremiah 50:2, Isaiah 5:26; 13:3 → Revelation 17:12, Psalms 149:5; 13:4 → Revelation 9:7, Jeremiah 25:14; 13:5 → Matthew 24:31, Jeremiah 50:3; 13:6 → 1 Thessalonians 5:2, Jeremiah 25:34; 13:7 → Exodus 15:15, Jeremiah 50:43; 13:8 → John 16:21, Jeremiah 30:6; 13:9 → Revelation 17:16, Jeremiah 6:22; 13:10 → Matthew 24:29, Ezekiel 32:7–8; 13:11 → Revelation 12:9, Jeremiah 50:29; 13:12 → 1 Chronicles 1:23, Job 28:16; 13:13 → Matthew 24:29, Psalms 110:5; 13:14 → Revelation 18:9, 1 Kings 22:17; 13:15 → Jeremiah 50:25, Isaiah 14:19; 13:16 → Hosea 10:14, Nahum 3:10. Concordances: 13:1 → amoz, isaiah, burden; 13:2 → banner, exalt, nobles; 13:3 → highness, sanctified, ones; 13:4 → mustereth, tumultuous, kingdoms; 13:5 → weapons, indignation, far; 13:6 → howl, almighty, destruction; 13:7 → melt, faint, hands; 13:8 → flames, travaileth, pangs; 13:9 → cruel, fierce, sinners; 13:10 → constellations, darkened, shine; 13:11 → arrogancy, haughtiness, punish; 13:12 → wedge, ophir, golden; 13:13 → shake, fierce, remove; 13:14 → roe, chased, taketh; 13:15 → joined, thrust, fall; 13:16 → dashed, ravished, spoiled."
    ],
    [
      "Isaiah", 13, "13:17–22",
      "The Medes will overthrow Babylon, and the city will eventually become desolate and uninhabited.",
      "Fulfilled",
      "Fulfilled progressively",
      "The Medo-Persian forces conquered Babylon. The city continued for a period but declined and eventually became ruins. The absolute and poetic details developed over time. Cross-references: 13:17 → Jeremiah 50:9, Daniel 5:28; 13:18 → 2 Kings 8:12, Ezekiel 9:5; 13:19 → Genesis 19:24, Deuteronomy 29:23; 13:20 → Revelation 18:21, Jeremiah 50:3; 13:21 → Revelation 18:2, Zephaniah 2:14; 13:22 → 2 Peter 2:3, Deuteronomy 32:35. Concordances: 13:17 → medes, stir, regard; 13:18 → dash, bows, pity; 13:19 → overthrew, chaldees, gomorrah; 13:20 → arabian, fold, pitch; 13:21 → satyrs, doleful, owls; 13:22 → islands, prolonged, dragons."
    ],
    [
      "Isaiah", 14, "14:1–3",
      "Israel will be restored to its land and receive rest from captivity and oppression.",
      "Fulfilled",
      "Fulfilled in the return from Babylon; larger restoration themes continue",
      "Persian policy allowed Jewish exiles to return and rebuild Jerusalem and the temple. Cross-references: 14:1 → Luke 1:54, Leviticus 26:40; 14:2 → Ephesians 4:8, Psalms 68:18; 14:3 → Revelation 18:20, Deuteronomy 28:48. Concordances: 14:1 → cleave, joined, choose; 14:2 → handmaids, oppressors, captives; 14:3 → bondage, hard, sorrow."
    ],
    [
      "Isaiah", 14, "14:4–23",
      "Babylon's proud king will be brought down to the grave, his dynasty cut off and Babylon reduced to desolation.",
      "Fulfilled",
      "Fulfilled historically; additional satanic interpretation disputed",
      "Babylon's monarchy fell and its city eventually became ruins. The KJV's “Lucifer” occurs within a taunt against Babylon's king; traditional application to Satan is possible as a secondary analogy but is disputed. Cross-references: 14:4 → Revelation 13:15, Jeremiah 24:9; 14:5 → Jeremiah 48:15, Psalms 125:3; 14:6 → James 2:13, Jeremiah 25:9; 14:7 → Revelation 18:20, Psalms 96:11; 14:8 → Ezekiel 31:16, Zechariah 11:2; 14:9 → Jeremiah 50:8, Ezekiel 32:21; 14:10 → Luke 16:20, Ezekiel 32:21; 14:11 → Mark 9:43, Ezekiel 26:13; 14:12 → Luke 10:18, Jeremiah 50:23; 14:13 → Matthew 11:23, Ezekiel 28:2; 14:14 → 2 Thessalonians 2:4, Jeremiah 51:1; 14:15 → Matthew 11:23, Ezekiel 28:8; 14:16 → Jeremiah 50:23, Ezekiel 32:23; 14:17 → Ezekiel 6:14, Joel 2:3; 14:18 → 2 Kings 9:35, Ezekiel 32:18; 14:19 → 1 Kings 21:19, 2 Kings 9:25; 14:20 → 2 Kings 9:35, Psalms 37:28; 14:21 → Matthew 23:35, Leviticus 26:39; 14:22 → 1 Kings 14:10, Jeremiah 50:26; 14:23 → Revelation 14:8, 1 Kings 14:10. Concordances: 14:4 → oppressor, proverb, ceased; 14:5 → sceptre, staff, rulers; 14:6 → hindereth, stroke, ruled; 14:7 → singing, quiet, break; 14:8 → feller, fir, cedars; 14:9 → stirreth, thrones, beneath; 14:10 → weak, become, speak; 14:11 → viols, pomp, worms; 14:12 → lucifer, weaken, fallen; 14:13 → ascend, exalt, sides; 14:14 → heights, ascend, clouds; 14:15 → sides, hell, pit; 14:16 → narrowly, tremble, shake; 14:17 → prisoners, opened, destroyed; 14:18 → lie, kings, nations; 14:19 → abominable, trodden, carcase; 14:20 → renowned, burial, evildoers; 14:21 → fill, slaughter, prepare; 14:22 → nephew, remnant, rise; 14:23 → besom, bittern, sweep."
    ],
    [
      "Isaiah", 14, "14:24–27",
      "Assyria will be broken in God's land, and God's purpose against the nations cannot be stopped.",
      "Fulfilled",
      "Fulfilled",
      "Sennacherib's army was destroyed near Jerusalem, and the Assyrian Empire later collapsed. Cross-references: 14:24 → Acts 4:28, Genesis 41:32; 14:25 → Ezekiel 32:22, Micah 5:5; 14:26 → Jeremiah 25:15, Zephaniah 3:6; 14:27 → Romans 8:28, Jeremiah 4:28. Concordances: 14:24 → purposed, sworn, thought; 14:25 → assyrian, shoulders, tread; 14:26 → purposed, purpose, stretched; 14:27 → disannul, purposed, stretched."
    ],
    [
      "Isaiah", 14, "14:28–32",
      "Philistia must not rejoice over the death of one oppressor, because another stronger ruler will bring famine and judgment.",
      "Disputed",
      "Broad historical fulfillment; exact ruler debated",
      "Philistia suffered campaigns under Hezekiah and Assyrian kings such as Sargon and Sennacherib. The precise identity of the rod, serpent and fiery flying serpent is debated. Cross-references: 14:28 → Ezekiel 25:15, Zechariah 9:5; 14:29 → Joshua 13:3, Ezekiel 26:2; 14:30 → Jeremiah 47:1, Ezekiel 25:15; 14:31 → Jeremiah 1:14, Isaiah 3:26; 14:32 → Matthew 16:18, Psalms 87:5. Concordances: 14:28 → ahaz, burden, died; 14:29 → palestina, cockatrice, flying; 14:30 → safety, needy, root; 14:31 → palestina, dissolved, howl; 14:32 → founded, messengers, nation."
    ],
    [
      "Isaiah", 15, "15:1–9",
      "Moab's cities will be devastated, its people will mourn and flee and further bloodshed will follow.",
      "Fulfilled",
      "Broadly fulfilled; precise campaign uncertain",
      "Moab suffered repeated Assyrian and Babylonian invasions. The exact historical campaign corresponding to every geographical detail is uncertain. Cross-references: 15:1 → 1 Thessalonians 5:1, Exodus 12:29; 15:2 → Jeremiah 7:29, Ezekiel 7:18; 15:3 → Matthew 11:21, Jeremiah 19:13; 15:4 → Revelation 9:6, Deuteronomy 2:32; 15:5 → Luke 19:41, Genesis 19:22; 15:6 → Revelation 8:7, Jeremiah 48:34; 15:7 → Jeremiah 48:36, Nahum 2:12; 15:8 → Numbers 21:16, Jeremiah 48:20; 15:9 → Leviticus 26:18, Jeremiah 15:3. Concordances: 15:1 → kir, ar, silence; 15:2 → bajith, medeba, dibon; 15:3 → tops, gird, howl; 15:4 → elealeh, jahaz, soldiers; 15:5 → mounting, luhith, fugitives; 15:6 → nimrim, hay, faileth; 15:7 → willows, gotten, brook; 15:8 → eglaim, beerelim, howling; 15:9 → dimon, escapeth, lions."
    ],
    [
      "Isaiah", 16, "16:1–5",
      "Moab's fugitives are urged to seek shelter in Zion, where a throne will be established in mercy in David's tabernacle.",
      "Partial / ongoing",
      "Davidic protection historically possible; traditionally Messianic",
      "Judah sometimes sheltered refugees, but the perfectly faithful and righteous Davidic ruler is commonly understood by Christians as Christ. Cross-references: 16:1 → Micah 4:8, 2 Samuel 8:2; 16:2 → Deuteronomy 2:36, Jeremiah 48:20; 16:3 → Matthew 25:35, Judges 9:15; 16:4 → Luke 21:24, Jeremiah 21:12; 16:5 → Luke 1:31, 2 Samuel 7:16. Concordances: 16:1 → sela, ruler, lamb; 16:2 → fords, wandering, nest; 16:3 → bewray, wandereth, noonday; 16:4 → extortioner, outcasts, spoiler; 16:5 → hasting, judging, seeking."
    ],
    [
      "Isaiah", 16, "16:6–12",
      "Moab's pride will end in mourning, ruined vineyards and unanswered worship at its sanctuary.",
      "Fulfilled",
      "Broadly fulfilled historically",
      "Foreign invasions reduced Moab's cities, agriculture and political strength. Cross-references: 16:6 → 1 Peter 5:5, Jeremiah 48:14; 16:7 → 2 Kings 3:25, Jeremiah 48:20; 16:8 → Jeremiah 27:6, Numbers 21:32; 16:9 → Jeremiah 48:32, Judges 9:27; 16:10 → Jeremiah 48:33, Ezekiel 7:7; 16:11 → Philippians 2:1, Jeremiah 31:20; 16:12 → Numbers 24:17, Jeremiah 48:7. Concordances: 16:6 → haughtiness, pride, proud; 16:7 → kirhareseth, stricken, howl; 16:8 → sibmah, languish, plants; 16:9 → sibmah, elealeh, bewail; 16:10 → treaders, presses, plentiful; 16:11 → kirharesh, inward, harp; 16:12 → prevail, weary, sanctuary."
    ],
    [
      "Isaiah", 16, "16:13–14",
      "Within three years, Moab's glory and population will be greatly reduced.",
      "Fulfilled",
      "Historical fulfillment likely; exact campaign disputed",
      "Assyrian pressure severely weakened Moab within Isaiah's era, but the surviving records do not identify the precise campaign with complete certainty. Cross-references: 16:13 → Isaiah 44:8, Jeremiah 48:16; 16:14 → Jeremiah 48:42, Nahum 2:9. Concordances: 16:13 → since, moab, concerning; 16:14 → contemned, hireling, feeble."
    ],
    [
      "Isaiah", 17, "17:1–6",
      "Damascus will cease as a dominant city, and Ephraim's fortress and glory will be diminished, though a small remnant remains.",
      "Fulfilled",
      "Fulfilled through Assyria",
      "Tiglath-pileser III captured Damascus in 732 BC, and Assyria later conquered the northern kingdom. Cross-references: 17:1 → Acts 9:2, 2 Kings 16:9; 17:2 → Deuteronomy 2:36, Jeremiah 7:33; 17:3 → 2 Kings 16:9, Hosea 1:4; 17:4 → Deuteronomy 32:15, Ezekiel 34:20; 17:5 → Matthew 13:30, Jeremiah 51:33; 17:6 → Romans 9:27, Deuteronomy 4:27. Concordances: 17:1 → ruinous, heap, damascus; 17:2 → aroer, forsaken, flocks; 17:3 → fortress, damascus, cease; 17:4 → thin, lean, fatness; 17:5 → harvestman, reapeth, rephaim; 17:6 → berries, outmost, gleaning."
    ],
    [
      "Isaiah", 17, "17:7–11",
      "Judgment will cause people to look toward their Maker, while those who forget God will lose their harvest.",
      "Fulfilled",
      "Historically fulfilled in part",
      "National disaster exposed the failure of idols and foreign alliances. A remnant turned to God, while much of the land's wealth was lost. Cross-references: 17:7 → Jeremiah 3:12, Hosea 3:5; 17:8 → Ezekiel 36:25, Hosea 8:4; 17:9 → Hosea 10:14, Amos 3:11; 17:10 → Leviticus 26:16, Deuteronomy 6:12; 17:11 → Matthew 8:11, Hosea 8:7. Concordances: 17:7 → maker, respect, look; 17:8 → fingers, groves, respect; 17:9 → bough, uppermost, branch; 17:10 → slips, plants, mindful; 17:11 → desperate, flourish, grief."
    ],
    [
      "Isaiah", 17, "17:12–14",
      "The roaring nations that plunder God's people will suddenly be rebuked and disappear.",
      "Fulfilled",
      "Likely fulfilled in Assyria's sudden defeat",
      "The Assyrian threat to Jerusalem ended suddenly when the invading army was struck, as recorded in Isaiah 37. Cross-references: 17:12 → Luke 21:25, Jeremiah 6:23; 17:13 → Mark 4:39, Psalms 1:4; 17:14 → 2 Kings 19:35, Jeremiah 13:25. Concordances: 17:12 → rushing, seas, noise; 17:13 → rolling, rush, rushing; 17:14 → eveningtide, rob, portion."
    ],
    [
      "Isaiah", 18, "18:1–6",
      "God will quietly observe the activity of a distant nation associated with Ethiopia and will cut down its plans at the appointed time.",
      "Disputed",
      "Historical setting and fulfillment disputed",
      "The oracle may concern Ethiopian diplomacy during the Assyrian crisis and God's intervention against Assyria. The identities represented by some images remain uncertain. Cross-references: 18:1 → Matthew 23:37, Ezekiel 30:4; 18:2 → 2 Chronicles 16:8, Ezekiel 30:9; 18:3 → Matthew 13:16, Jeremiah 22:29; 18:4 → 2 Samuel 23:4, Psalms 72:6; 18:5 → Ezekiel 17:6, Song of Solomon 2:13; 18:6 → Revelation 19:17, Jeremiah 7:33. Concordances: 18:1 → shadowing, ethiopia, beyond; 18:2 → bulrushes, peeled, meted; 18:3 → dwellers, bloweth, ensign; 18:4 → clear, herbs, heat; 18:5 → ripening, pruning, sprigs; 18:6 → winter, summer, fowls."
    ],
    [
      "Isaiah", 18, "18:7",
      "A tall and formidable people from beyond Ethiopia's rivers will bring a present to the LORD at Mount Zion.",
      "Partial / ongoing",
      "Possible historical fulfillment; broader inclusion of nations anticipated",
      "Foreigners later brought gifts to Jerusalem, and people from African nations came to worship Israel's God. Some interpreters expect a fuller future fulfillment. Cross-references: 18:7 → Matthew 2:11, Psalms 72:9. Concordances: 18:7 → peeled, meted, hitherto."
    ],
    [
      "Isaiah", 19, "19:1–15",
      "Egypt will experience civil conflict, oppressive rulers, failure of the Nile economy and confusion among its advisers.",
      "Fulfilled",
      "Broad historical fulfillment; exact sequence debated",
      "Egypt underwent repeated internal conflict, foreign domination and economic disruption under Assyrian, Babylonian, Persian and later rulers. Cross-references: 19:1 → Matthew 26:64, Exodus 12:12; 19:2 → Matthew 10:21, Judges 7:22; 19:3 → 1 Corinthians 3:19, 2 Chronicles 25:16; 19:4 → Jeremiah 46:26, Ezekiel 29:19; 19:5 → Jeremiah 51:36, Ezekiel 30:12; 19:6 → Exodus 7:18, 2 Kings 19:24; 19:7 → Joel 1:17, Jeremiah 14:4; 19:8 → Exodus 7:21, Ezekiel 47:10; 19:9 → 1 Kings 10:28, 1 Chronicles 4:21; 19:10 → Exodus 8:5, Deuteronomy 11:10; 19:11 → Acts 7:22, Exodus 8:4; 19:12 → Romans 9:17, Obadiah 1:8; 19:13 → 1 Peter 2:7, Numbers 24:17; 19:14 → 2 Thessalonians 2:11, 1 Kings 22:20; 19:15 → 1 Thessalonians 4:11, Haggai 1:11. Concordances: 19:1 → rideth, melt, swift; 19:2 → egyptians, fight, neighbour; 19:3 → charmers, wizards, familiar; 19:4 → cruel, fierce, rule; 19:5 → wasted, dried, fail; 19:6 → flags, emptied, wither; 19:7 → paper, wither, reeds; 19:8 → angle, languish, fishers; 19:9 → weave, networks, flax; 19:10 → sluices, ponds, purposes; 19:11 → zoan, brutish, counsellors; 19:12 → purposed, tell, wise; 19:13 → seduced, zoan, noph; 19:14 → staggereth, vomit, perverse; 19:15 → rush, tail, branch."
    ],
    [
      "Isaiah", 19, "19:16–17",
      "Egypt will fear Judah because of the LORD's purpose against it.",
      "Disputed",
      "Possible historical fulfillment",
      "Judah's God and prophetic declarations became known in Egypt, but the exact historical occasion intended by this statement is uncertain. Cross-references: 19:16 → Hebrews 10:31, Exodus 11:6; 19:17 → Jeremiah 25:19, Ezekiel 29:6. Concordances: 19:16 → shaketh, shaking, women; 19:17 → mention, terror, determined."
    ],
    [
      "Isaiah", 19, "19:18–22",
      "Egyptian cities will speak Canaan's language, an altar will be dedicated to the LORD, and Egypt will turn to God after judgment.",
      "Partial / ongoing",
      "Partially fulfilled; complete scope disputed",
      "Jewish communities and worship were established in Egypt, and Christianity later spread widely there. The precise meaning of the altar and five cities is debated. Cross-references: 19:18 → Jeremiah 12:16, Zephaniah 3:9; 19:19 → Hebrews 13:10, Genesis 12:7; 19:20 → Luke 2:11, Exodus 3:7; 19:21 → John 4:21, 1 Samuel 17:46; 19:22 → Acts 26:17, Exodus 8:4. Concordances: 19:18 → language, swear, canaan; 19:19 → pillar, border, altar; 19:20 → oppressors, saviour, sign; 19:21 → oblation, vow, perform; 19:22 → intreated, heal, smite."
    ],
    [
      "Isaiah", 19, "19:23–25",
      "Egypt, Assyria and Israel will worship together and become a threefold blessing in the earth.",
      "Partial / ongoing",
      "Spiritual fulfillment inaugurated; complete reconciliation future",
      "The gospel united believers from former enemy nations in one people of God. The full geopolitical and worldwide picture has not been visibly realized. Cross-references: 19:23 → Ephesians 2:18, Micah 7:12; 19:24 → Luke 2:32, Genesis 12:2; 19:25 → Philippians 1:6, Hosea 2:23. Concordances: 19:23 → assyrians, assyrian, highway; 19:24 → blessing, assyria, third; 19:25 → assyria, bless, inheritance."
    ],
    [
      "Isaiah", 20, "20:1–6",
      "Isaiah's three-year sign foretells that Assyria will carry Egyptian and Ethiopian captives away, shaming those who trusted those nations for help.",
      "Fulfilled",
      "Fulfilled through Assyrian conquest",
      "Assyria defeated Egyptian and Ethiopian-supported forces and later invaded Egypt. The sign demonstrated the futility of Judah's reliance upon Egypt. Cross-references: 20:1 → Jeremiah 25:20, Amos 1:8; 20:2 → Revelation 11:3, Jeremiah 19:1; 20:3 → Revelation 11:2, Numbers 14:34; 20:4 → Revelation 3:18, Jeremiah 13:22; 20:5 → 1 Corinthians 3:21, Jeremiah 46:25; 20:6 → Matthew 23:33, Jeremiah 30:15. Concordances: 20:1 → sargon, tartan, ashdod; 20:2 → barefoot, shoe, amoz; 20:3 → barefoot, wonder, ethiopia; 20:4 → buttocks, barefoot, ethiopians; 20:5 → expectation, ethiopia, ashamed; 20:6 → isle, expectation, inhabitant."
    ],
    [
      "Isaiah", 21, "21:1–10",
      "Babylon will fall through forces associated with Elam and Media, bringing an end to its oppression.",
      "Fulfilled",
      "Fulfilled",
      "The Medes and Persians conquered Babylon in 539 BC. Revelation 14:8 and 18:2 later reuse “Babylon is fallen” for a greater symbolic enemy. Cross-references: 21:1 → Jeremiah 51:1, Ezekiel 30:11; 21:2 → Revelation 13:10, Jeremiah 25:25; 21:3 → 1 Thessalonians 5:3, Deuteronomy 28:67; 21:4 → Luke 21:34, Deuteronomy 28:67; 21:5 → 1 Corinthians 15:32, Jeremiah 51:11; 21:6 → Jeremiah 51:12, Ezekiel 3:17; 21:7 → Hebrews 2:1, Isaiah 21:9; 21:8 → 1 Peter 5:8, Jeremiah 4:7; 21:9 → Revelation 14:8, Jeremiah 50:2; 21:10 → Matthew 3:12, Jeremiah 23:28. Concordances: 21:1 → whirlwinds, desert, terrible; 21:2 → dealer, spoileth, media; 21:3 → travaileth, pangs, pain; 21:4 → panted, fearfulness, affrighted; 21:5 → watchtower, anoint, shield; 21:6 → watchman, seeth, declare; 21:7 → couple, diligently, camels; 21:8 → watchtower, daytime, nights; 21:9 → couple, graven, chariot; 21:10 → threshing, floor, declared."
    ],
    [
      "Isaiah", 21, "21:11–12",
      "The watchman announces that morning is coming, but night will also return.",
      "Disputed",
      "Meaning and fulfillment uncertain",
      "The brief oracle concerning Dumah or Edom may promise temporary relief followed by further trouble, but no single historical fulfillment is certain. Cross-references: 21:11 → Genesis 25:14, Numbers 24:18; 21:12 → Acts 17:30, Jeremiah 42:19. Concordances: 21:11 → dumah, watchman, calleth; 21:12 → watchman, enquire, morning."
    ],
    [
      "Isaiah", 21, "21:13–17",
      "Arabian refugees will flee warfare, and within one year Kedar's glory and military strength will largely fail.",
      "Fulfilled",
      "Likely fulfilled through Assyrian campaigns",
      "Assyria conducted campaigns against Arabian tribes, reducing Kedar's strength. The exact operation corresponding to the one-year date is uncertain. Cross-references: 21:13 → Galatians 4:25, Jeremiah 25:23–24; 21:14 → Romans 12:20, Genesis 25:15; 21:15 → Job 6:19, Isaiah 13:14; 21:16 → Genesis 25:13, Jeremiah 49:28; 21:17 → Matthew 24:35, Numbers 23:19. Concordances: 21:13 → dedanim, travelling, arabia; 21:14 → tema, prevented, thirsty; 21:15 → grievousness, bent, swords; 21:16 → hireling, kedar, fail; 21:17 → diminished, archers, kedar."
    ],
    [
      "Isaiah", 22, "22:1–14",
      "Jerusalem will face siege and death because its people trust military preparations rather than the God who appointed the crisis.",
      "Fulfilled",
      "Fulfilled historically; immediate siege debated",
      "The oracle may reflect the Assyrian crisis or anticipate Babylon's later siege. Jerusalem was temporarily delivered from Assyria but eventually fell to Babylon. Cross-references: 22:1 → Romans 3:2, 2 Kings 6:28; 22:2 → Lamentations 2:20, Amos 6:3; 22:3 → 2 Kings 25:4, Jeremiah 39:4–5; 22:4 → Matthew 2:18, Jeremiah 6:26; 22:5 → Matthew 24:16, Jeremiah 30:7; 22:6 → 2 Kings 16:9, Jeremiah 49:35; 22:7 → Ezekiel 4:2–3, Jeremiah 39:1; 22:8 → 1 Kings 7:2, Song of Solomon 4:4; 22:9 → 2 Kings 20:20, 2 Chronicles 32:1; 22:10 → Deuteronomy 32:18, Jeremiah 33:4; 22:11 → 2 Kings 25:4, 2 Chronicles 16:7; 22:12 → James 4:8, Jeremiah 4:8; 22:13 → Luke 17:26, Amos 6:3; 22:14 → John 8:21, 1 Samuel 3:14. Concordances: 22:1 → aileth, housetops, wholly; 22:2 → stirs, tumultuous, joyous; 22:3 → archers, rulers, bound; 22:4 → spoiling, bitterly, weep; 22:5 → perplexity, treading, breaking; 22:6 → kir, quiver, uncovered; 22:7 → choicest, valleys, array; 22:8 → discovered, armour, forest; 22:9 → breaches, lower, pool; 22:10 → fortify, numbered, houses; 22:11 → ditch, fashioned, ago; 22:12 → girding, baldness, weeping; 22:13 → killing, slaying, drinking; 22:14 → purged, revealed, ears."
    ],
    [
      "Isaiah", 22, "22:15–19",
      "Shebna will be removed from his high office and carried into humiliation because of pride.",
      "Fulfilled",
      "Fulfilled",
      "Isaiah 36:3 shows Eliakim as head of the royal household while Shebna holds the lower office of scribe. Cross-references: 22:15 → Acts 8:27, 1 Kings 4:6; 22:16 → Matthew 27:60, Micah 2:10; 22:17 → Jeremiah 10:18, Esther 7:8; 22:18 → Amos 7:17, Isaiah 17:13; 22:19 → Luke 1:52, Psalms 75:6. Concordances: 22:15 → treasurer, shebna, get; 22:16 → graveth, heweth, hewed; 22:17 → cover, carry, captivity; 22:18 → ball, toss, violently; 22:19 → station, state, pull."
    ],
    [
      "Isaiah", 22, "22:20–25",
      "Eliakim will receive authority represented by David's key and become a secure support, although the overloaded peg will eventually be removed.",
      "Partial / ongoing",
      "Eliakim's appointment fulfilled; final removal not directly narrated",
      "Eliakim becomes head of the household. Revelation 3:7 applies the key-of-David imagery ultimately to Christ, whose authority is perfect and permanent. Cross-references: 22:20 → 2 Kings 18:18, Isaiah 36:3; 22:21 → Genesis 41:42, 1 Samuel 18:4; 22:22 → Matthew 16:18, Job 12:14; 22:23 → Luke 22:29, Zechariah 10:4; 22:24 → Matthew 28:18, Ezekiel 15:3; 22:25 → Jeremiah 4:28, Ezekiel 5:13. Concordances: 22:20 → eliakim, hilkiah, call; 22:21 → government, clothe, robe; 22:22 → key, shoulder, shut; 22:23 → fasten, nail, sure; 22:24 → quantity, flagons, cups; 22:25 → nail, fastened, sure."
    ],
    [
      "Isaiah", 23, "23:1–14",
      "Tyre's trade and pride will be overthrown, and its merchants and allies will mourn.",
      "Fulfilled",
      "Fulfilled through successive conquests",
      "Tyre suffered severe attacks from Assyria and Babylon and was decisively conquered by Alexander the Great in 332 BC. Interpreters differ over which campaign is primary. Cross-references: 23:1 → Revelation 18:17, Numbers 24:24; 23:2 → Ezekiel 28:2, Habakkuk 2:20; 23:3 → Revelation 18:11, Ezekiel 27:33; 23:4 → Revelation 18:23, Jeremiah 47:3; 23:5 → Revelation 18:17, Exodus 15:14; 23:6 → Isaiah 16:7, Isaiah 21:15; 23:7 → Joshua 19:29, Ecclesiastes 10:7; 23:8 → Revelation 18:8, Deuteronomy 29:24; 23:9 → Acts 4:28, Exodus 8:4; 23:10 → Romans 5:6, Haggai 2:22; 23:11 → Mark 11:17, Genesis 9:25; 23:12 → Revelation 18:22, Genesis 49:13; 23:13 → Acts 7:4, Psalms 72:9; 23:14 → Revelation 18:11, Ezekiel 27:25. Concordances: 23:1 → chittim, tarshish, howl; 23:2 → replenished, isle, zidon; 23:3 → mart, sihor, revenue; 23:4 → nourish, zidon, virgins; 23:5 → sorely, pained, report; 23:6 → isle, tarshish, howl; 23:7 → antiquity, joyous, ancient; 23:8 → crowning, traffickers, merchants; 23:9 → stain, contempt, purposed; 23:10 → tarshish, river, strength; 23:11 → shook, merchant, holds; 23:12 → chittim, zidon, virgin; 23:13 → founded, ruin, assyrian; 23:14 → tarshish, howl, ships."
    ],
    [
      "Isaiah", 23, "23:15–18",
      "Tyre will be forgotten for seventy years, afterward resume trade, and its profits will eventually be devoted to the LORD.",
      "Partial / ongoing",
      "Commercial restoration fulfilled; sacred use and exact seventy years disputed",
      "Tyre recovered commercial importance after periods of domination. Acts 21:3–6 records Christians in Tyre, but the complete application of its wealth to God's service is uncertain. Cross-references: 23:15 → Revelation 17:10, Jeremiah 25:9; 23:16 → Jeremiah 30:14, Nahum 3:4; 23:17 → Acts 15:14, Jeremiah 25:11; 23:18 → Matthew 25:16, Psalms 72:10. Concordances: 23:15 → tyre, harlot, forgotten; 23:16 → melody, songs, harp; 23:17 → hire, fornication, visit; 23:18 → treasured, sufficiently, durable."
    ],
    [
      "Isaiah", 24, "24:1–20",
      "The earth and its inhabitants will suffer comprehensive judgment because humanity has transgressed God's laws and covenant.",
      "Future",
      "Historical judgments foreshadow a future universal judgment",
      "Assyrian and Babylonian devastation supplied immediate imagery, but the global language is commonly associated with the final day of the LORD. Cross-references: 24:1 → Luke 21:24, Deuteronomy 4:27; 24:2 → Ephesians 6:8, Genesis 41:50; 24:3 → Leviticus 26:30, Deuteronomy 29:23; 24:4 → Jeremiah 4:28, Hosea 4:3; 24:5 → Mark 7:7, Genesis 3:17; 24:6 → Matthew 7:14, Leviticus 26:22; 24:7 → Ezekiel 6:14, Hosea 9:1; 24:8 → Revelation 18:22, Jeremiah 7:34; 24:9 → Ephesians 5:18, Amos 6:5; 24:10 → Matthew 23:34, 2 Kings 25:4; 24:11 → Matthew 22:11, Jeremiah 48:33; 24:12 → Matthew 22:7, Jeremiah 9:11; 24:13 → Matthew 24:22, Jeremiah 44:28; 24:14 → Jeremiah 30:19, Zephaniah 3:14; 24:15 → 1 Peter 1:7, Zephaniah 2:11; 24:16 → Mark 13:27, Psalms 2:8; 24:17 → Leviticus 26:21, 1 Kings 19:17; 24:18 → Genesis 7:11, Deuteronomy 32:22; 24:19 → Revelation 20:11, Jeremiah 4:23; 24:20 → Matthew 23:35, Genesis 41:31. Concordances: 24:1 → upside, scattereth, turneth; 24:2 → taker, lender, borrower; 24:3 → emptied, spoiled, utterly; 24:4 → languish, fadeth, languisheth; 24:5 → laws, ordinance, transgressed; 24:6 → devoured, few, curse; 24:7 → merryhearted, sigh, languisheth; 24:8 → endeth, tabrets, ceaseth; 24:9 → bitter, song, wine; 24:10 → confusion, shut, broken; 24:11 → mirth, darkened, crying; 24:12 → desolation, smitten, destruction; 24:13 → gleaning, shaking, vintage; 24:14 → aloud, majesty, lift; 24:15 → fires, glorify, isles; 24:16 → dealers, leanness, treacherous; 24:17 → inhabitant, snare, pit; 24:18 → fleeth, windows, foundations; 24:19 → dissolved, exceedingly, moved; 24:20 → reel, cottage, drunkard."
    ],
    [
      "Isaiah", 24, "24:21–23",
      "God will punish heavenly powers and earthly kings and will reign gloriously in Mount Zion.",
      "Future",
      "Final fulfillment future",
      "The New Testament describes the defeat of spiritual powers and earthly rulers at Christ's return and the establishment of God's manifest reign. Cross-references: 24:21 → Revelation 6:14, Psalms 149:6; 24:22 → Joshua 10:16, Ezekiel 38:8; 24:23 → Mark 13:24, Ezekiel 32:7. Concordances: 24:21 → punish, ones, host; 24:22 → prisoners, visited, pit; 24:23 → gloriously, ancients, confounded."
    ],
    [
      "Isaiah", 25, "25:1–5",
      "God will reduce the fortified city of violent nations to ruin and become a refuge for the poor.",
      "Partial / ongoing",
      "Repeatedly fulfilled; final identification disputed",
      "Proud cities such as Babylon fell, and God preserved oppressed remnants. The unnamed city may symbolize the whole rebellious world order. Cross-references: 25:1 → Romans 11:25, Numbers 23:19; 25:2 → Revelation 18:2, Jeremiah 51:26; 25:3 → Revelation 11:13, Psalms 72:8; 25:4 → Matthew 7:25, Psalms 72:4; 25:5 → Revelation 16:1, Jeremiah 50:11. Concordances: 25:1 → counsels, faithfulness, wonderful; 25:2 → defenced, ruin, heap; 25:3 → glorify, terrible, strong; 25:4 → blast, storm, heat; 25:5 → heat, branch, low."
    ],
    [
      "Isaiah", 25, "25:6–9",
      "God will prepare a feast for all peoples, remove the covering over the nations, swallow up death and wipe away tears.",
      "Future",
      "Fulfilled in Christ's victory but awaiting complete resurrection fulfillment",
      "1 Corinthians 15:54 applies “Death is swallowed up in victory” to the resurrection. Revelation 21:4 describes God wiping away all tears and abolishing death. Cross-references: 25:6 → Matthew 8:11, Psalms 72:14; 25:7 → Luke 2:32, Acts 17:30; 25:8 → Matthew 5:11, Psalms 69:9; 25:9 → Luke 2:25, Genesis 49:18. Concordances: 25:6 → wines, lees, marrow; 25:7 → vail, covering, spread; 25:8 → wipe, victory, swallow; 25:9 → waited, glad, lo."
    ],
    [
      "Isaiah", 25, "25:10–12",
      "Moab and the strongholds of pride will be brought down under God's hand.",
      "Partial / ongoing",
      "Historical Moabite judgment fulfilled; symbolic completion future",
      "Moab lost its national power under successive empires. The passage also portrays the ultimate humiliation of all opposition to God. Cross-references: 25:10 → Numbers 24:17, Psalms 132:13; 25:11 → Colossians 2:15, Psalms 2:8; 25:12 → Revelation 18:21, Jeremiah 48:1. Concordances: 25:10 → dunghill, straw, trodden; 25:11 → swimmeth, spoils, swim; 25:12 → fort, fortress, low."
    ],
    [
      "Isaiah", 26, "26:1–6",
      "God's people will possess a strong city, while the proud and lofty city will be brought down.",
      "Partial / ongoing",
      "Historical restoration fulfilled; ultimate city contrast continues",
      "Jerusalem was restored after exile, while Babylon fell. The contrast also anticipates the final triumph of God's city over human pride. Cross-references: 26:1 → Matthew 16:18, Numbers 21:17; 26:2 → 1 Peter 2:9, Exodus 19:6; 26:3 → John 14:27, 1 Chronicles 5:20; 26:4 → Matthew 28:18, Deuteronomy 32:15; 26:5 → Revelation 18:2, Jeremiah 50:31; 26:6 → Luke 1:51, Joshua 10:24. Concordances: 26:1 → sung, bulwarks, appoint; 26:2 → keepeth, open, nation; 26:3 → trusteth, stayed, mind; 26:4 → jehovah, everlasting, trust; 26:5 → lofty, layeth, low; 26:6 → tread, needy, steps."
    ],
    [
      "Isaiah", 26, "26:19",
      "The dead belonging to God will live and arise from the dust.",
      "Future",
      "Future bodily resurrection",
      "The New Testament more fully reveals the resurrection of the dead in John 5:28–29, 1 Corinthians 15 and Revelation 20. Cross-references: 26:19 → John 5:28, Deuteronomy 33:13. Concordances: 26:19 → herbs, awake, dew."
    ],
    [
      "Isaiah", 26, "26:20–21",
      "God's people are told to hide briefly while the LORD comes to punish the earth's inhabitants for their sin.",
      "Future",
      "Historical patterns present; final worldwide judgment future",
      "God preserved remnants during historical judgments, but the universal punishment described is commonly associated with the final day of the LORD. Cross-references: 26:20 → Matthew 6:6, Jeremiah 31:14; 26:21 → Luke 11:50, Ezekiel 9:3. Concordances: 26:20 → overpast, moment, indignation; 26:21 → disclose, punish, cover."
    ],
    [
      "Isaiah", 27, "27:1",
      "The LORD will punish Leviathan and slay the dragon associated with the sea.",
      "Future",
      "Symbolic enemy judgment; final application disputed",
      "The imagery may represent oppressive empires, chaos or Satan. Revelation 12 and 20 describe the final defeat of the dragon, but Isaiah does not explicitly identify Leviathan with Satan. Cross-references: 27:1 → Revelation 2:16, Deuteronomy 32:41. Concordances: 27:1 → piercing, leviathan, crooked."
    ],
    [
      "Isaiah", 27, "27:2–6",
      "God will protect his vineyard, cause Israel to take root and fill the world with fruit.",
      "Partial / ongoing",
      "Historically and spiritually fulfilled; complete fruitfulness future",
      "Israel was restored after exile, and salvation went from Israel to the nations through Christ and the apostles. Cross-references: 27:2 → Matthew 21:33, Numbers 21:17; 27:3 → John 10:27, Genesis 6:17; 27:4 → Matthew 3:12, 2 Samuel 23:6–7; 27:5 → Luke 13:34, Joshua 9:24; 27:6 → Galatians 3:29, Jeremiah 30:19. Concordances: 27:2 → red, vineyard, sing; 27:3 → moment, hurt, lest; 27:4 → briers, thorns, fury; 27:5 → hold, strength, peace; 27:6 → blossom, bud, root."
    ],
    [
      "Isaiah", 27, "27:7–11",
      "Israel will be disciplined and scattered so that idolatry is removed, while the unrepentant fortified city becomes desolate.",
      "Fulfilled",
      "Fulfilled through exile and judgment",
      "Assyria and Babylon scattered the people and destroyed idolatrous centers. Post-exilic Judaism largely rejected the former pattern of national idol worship. Cross-references: 27:7 → Jeremiah 30:11, Daniel 2:31; 27:8 → 1 Corinthians 10:13, Jeremiah 4:11; 27:9 → Romans 11:27, Ezekiel 11:18; 27:10 → Luke 19:43, Jeremiah 26:6; 27:11 → Matthew 3:10, Deuteronomy 32:18. Concordances: 27:7 → slaughter, smitten, slain; 27:8 → stayeth, shooteth, debate; 27:9 → chalkstones, sunder, purged; 27:10 → defenced, calf, consume; 27:11 → boughs, withered, formed."
    ],
    [
      "Isaiah", 27, "27:12–13",
      "God will gather the children of Israel one by one, and exiles from Assyria and Egypt will worship at Jerusalem.",
      "Partial / ongoing",
      "Post-exilic fulfillment inaugurated; broader gathering disputed",
      "Exiles returned and worshipped in Jerusalem. Many interpreters understand the great trumpet and wider gathering as having an additional future fulfillment. Cross-references: 27:12 → John 6:37, Genesis 15:18; 27:13 → Matthew 24:31, Jeremiah 31:6. Concordances: 27:12 → channel, stream, beat; 27:13 → blown, outcasts, trumpet."
    ],
    [
      "Isaiah", 28, "28:1–4",
      "The proud crown of Ephraim will be trampled by a mighty invading power.",
      "Fulfilled",
      "Fulfilled by Assyria",
      "Samaria and the northern kingdom fell to Assyria in 722 BC. Cross-references: 28:1 → 2 Kings 14:25, Hosea 5:5; 28:2 → Matthew 7:25, Ezekiel 13:11; 28:3 → Hebrews 10:29, 2 Kings 9:33; 28:4 → Revelation 6:13, Hosea 6:4. Concordances: 28:1 → fading, drunkards, flower; 28:2 → overflowing, storm, destroying; 28:3 → drunkards, trodden, pride; 28:4 → fading, hasty, flower."
    ],
    [
      "Isaiah", 28, "28:5–6",
      "The LORD will become a crown of glory and source of justice and strength to the preserved remnant.",
      "Partial / ongoing",
      "Fulfilled among the remnant; complete ideal future",
      "God preserved faithful people during national collapse. The perfect realization belongs to the Messianic kingdom. Cross-references: 28:5 → Luke 2:32, Zechariah 6:13; 28:6 → John 3:34, Deuteronomy 20:4. Concordances: 28:5 → diadem, residue, beauty; 28:6 → sitteth, battle, gate."
    ],
    [
      "Isaiah", 28, "28:7–13",
      "Because Judah's leaders reject clear instruction, God will speak to them through foreign lips and bring them into captivity.",
      "Fulfilled",
      "Fulfilled through foreign invasion; cited in the New Testament",
      "Assyrian and Babylonian speech became the language of Judah's conquerors. 1 Corinthians 14:21 cites Isaiah 28:11–12 concerning foreign tongues as a sign to unbelievers. Cross-references: 28:7 → Matthew 24:29, Jeremiah 14:14; 28:8 → Jeremiah 48:26, Habakkuk 2:15; 28:9 → John 3:19, Jeremiah 6:10; 28:10 → Matthew 21:34, Jeremiah 11:7; 28:11 → 1 Corinthians 14:21, Deuteronomy 28:49; 28:12 → Matthew 11:28, 2 Chronicles 16:8; 28:13 → Matthew 13:14, Psalms 69:22. Concordances: 28:7 → erred, stumble, err; 28:8 → vomit, filthiness, tables; 28:9 → weaned, drawn, breasts; 28:10 → precept, line, must; 28:11 → stammering, lips, tongue; 28:12 → refreshing, weary, wherewith; 28:13 → precept, snared, backward."
    ],
    [
      "Isaiah", 28, "28:14–22",
      "Jerusalem's false covenant with death will fail, while God lays a tested cornerstone in Zion as the only secure foundation.",
      "Partial / ongoing",
      "Historical judgment fulfilled; cornerstone fulfilled in Christ",
      "Foreign alliances failed to protect Jerusalem. Romans 9:33, Romans 10:11 and 1 Peter 2:6 apply the cornerstone to Christ. Cross-references: 28:14 → Acts 13:41, Ezekiel 16:35; 28:15 → 2 Thessalonians 2:9, Jeremiah 5:12; 28:16 → Matthew 21:42, Genesis 49:10; 28:17 → Matthew 7:27, Exodus 9:18; 28:18 → Revelation 12:15, Jeremiah 2:37; 28:19 → Luke 21:25, 1 Samuel 3:11; 28:20 → Romans 9:30, Jeremiah 7:8; 28:21 → Luke 19:41, Joshua 10:10–12; 28:22 → Matthew 27:39, Jeremiah 25:11. Concordances: 28:14 → scornful, rule, wherefore; 28:15 → agreement, overflowing, scourge; 28:16 → tried, corner, believeth; 28:17 → plummet, sweep, hiding; 28:18 → disannulled, agreement, overflowing; 28:19 → vexation, report, understand; 28:20 → narrower, shorter, wrap; 28:21 → perazim, act, gibeon; 28:22 → mockers, consumption, determined."
    ],
    [
      "Isaiah", 29, "29:1–8",
      "Ariel or Jerusalem will be besieged and humbled, but the multitude attacking it will suddenly disappear like a dream.",
      "Fulfilled",
      "Likely fulfilled in the Assyrian crisis",
      "Sennacherib surrounded Jerusalem, but his army was suddenly destroyed and withdrew. Some details may also anticipate the later Babylonian siege. Cross-references: 29:1 → Hebrews 10:1, Ezekiel 43:15–16; 29:2 → Revelation 19:17, Jeremiah 32:28; 29:3 → Matthew 22:7, 2 Kings 19:32; 29:4 → Psalms 44:25, Lamentations 1:9; 29:5 → 1 Thessalonians 5:3, Psalms 1:4; 29:6 → Matthew 24:7, 1 Samuel 2:10; 29:7 → Revelation 20:8, Jeremiah 25:31; 29:8 → Nahum 2:1, 2 Chronicles 32:21. Concordances: 29:1 → ariel, add, sacrifices; 29:2 → ariel, heaviness, distress; 29:3 → forts, siege, raise; 29:4 → whisper, familiar, low; 29:5 → instant, chaff, passeth; 29:6 → devouring, earthquake, storm; 29:7 → munition, ariel, distress; 29:8 → dreameth, awaketh, appetite."
    ],
    [
      "Isaiah", 29, "29:9–12",
      "Spiritual blindness will fall upon prophets and people so that divine revelation becomes like a sealed book.",
      "Fulfilled",
      "Fulfilled in Judah and applied to later unbelief",
      "Judah's leaders failed to understand God's word. Romans 11:8 cites related language concerning spiritual stupor. Cross-references: 29:9 → Acts 13:40, Jeremiah 13:13; 29:10 → Acts 28:26, Psalms 69:23; 29:11 → Matthew 13:11, Daniel 12:4; 29:12 → John 7:15, Hosea 4:6. Concordances: 29:9 → stagger, wonder, stay; 29:10 → seers, closed, deep; 29:11 → learned, sealed, read; 29:12 → learned, read, book."
    ],
    [
      "Isaiah", 29, "29:13–14",
      "Because the people honor God with their lips while their hearts remain distant, God will perform a marvelous work that confounds human wisdom.",
      "Fulfilled",
      "Applied by Jesus to religious hypocrisy",
      "Matthew 15:7–9 and Mark 7:6–7 quote the passage concerning outward worship that replaces God's commandments with human tradition. Cross-references: 29:13 → Matthew 15:2, Jeremiah 42:20; 29:14 → John 9:39, Jeremiah 19:7. Concordances: 29:13 → precept, forasmuch, draw; 29:14 → proceed, wonder, marvellous."
    ],
    [
      "Isaiah", 29, "29:17–24",
      "The fruitful land will be transformed, the deaf will hear, the blind will see, the meek will rejoice and Jacob will no longer be ashamed.",
      "Partial / ongoing",
      "Messianic signs fulfilled in Christ; complete restoration future",
      "Jesus healed the blind and deaf and preached good news to the poor. Universal transformation and Israel's complete restoration have not yet occurred. Cross-references: 29:17 → Matthew 19:30, Ezekiel 20:46; 29:18 → Matthew 11:5, Jeremiah 31:33; 29:19 → Matthew 5:3, Psalms 22:27; 29:20 → Revelation 12:10, Daniel 7:7; 29:21 → Matthew 26:15, Jeremiah 26:2; 29:22 → Luke 1:68, Jeremiah 30:5; 29:23 → Revelation 11:15, Hosea 3:5; 29:24 → Revelation 20:2, Jeremiah 31:34. Concordances: 29:17 → esteemed, fruitful, forest; 29:18 → obscurity, deaf, blind; 29:19 → meek, increase, joy; 29:20 → scorner, nought, terrible; 29:21 → offender, reproveth, nought; 29:22 → pale, wax, redeemed; 29:23 → seeth, sanctify, jacob; 29:24 → erred, murmured, learn."
    ],
    [
      "Isaiah", 30, "30:1–7",
      "Judah's alliance with Egypt will bring shame because Egypt will not provide effective help.",
      "Fulfilled",
      "Fulfilled during the Assyrian crisis",
      "Egypt failed to protect Judah from Assyrian invasion. Jerusalem survived through divine intervention rather than Egyptian power. Cross-references: 30:1 → Romans 2:5, Jeremiah 4:17; 30:2 → Deuteronomy 28:68, Judges 9:15; 30:3 → Romans 10:11, Jeremiah 2:36; 30:4 → Ezekiel 30:14, Hosea 7:11; 30:5 → Jeremiah 2:36, Isaiah 20:5; 30:6 → Matthew 12:42, Deuteronomy 8:15; 30:7 → Exodus 14:13, Jeremiah 37:7. Concordances: 30:1 → add, rebellious, covering; 30:2 → strengthen, shadow, asked; 30:3 → confusion, shadow, shame; 30:4 → hanes, zoan, ambassadors; 30:5 → profit, reproach, shame; 30:6 → bunches, viper, flying; 30:7 → purpose, egyptians, still."
    ],
    [
      "Isaiah", 30, "30:8–17",
      "Because the people reject God's prophets, sudden collapse will come, and their attempted flight will fail.",
      "Fulfilled",
      "Fulfilled through military judgment",
      "Judah's rejection of warning brought invasion, loss and exile, although a remnant survived. Cross-references: 30:8 → 1 Timothy 4:1, Deuteronomy 4:30; 30:9 → Matthew 23:31, Deuteronomy 31:27; 30:10 → 1 Thessalonians 2:15, 2 Chronicles 25:16; 30:11 → John 15:23, Job 21:14; 30:12 → Luke 10:16, 2 Samuel 12:9; 30:13 → Matthew 7:27, 1 Kings 20:30; 30:14 → Romans 11:21, Psalms 2:9; 30:15 → Matthew 22:3, Exodus 14:14; 30:16 → Deuteronomy 28:25, 2 Kings 25:5; 30:17 → Matthew 24:21, Leviticus 26:8. Concordances: 30:8 → note, table, write; 30:9 → rebellious, lying, law; 30:10 → deceits, seers, smooth; 30:11 → path, aside, cease; 30:12 → perverseness, oppression, stay; 30:13 → swelling, instant, breaking; 30:14 → bursting, sherd, potters; 30:15 → returning, quietness, confidence; 30:16 → swift, ride, pursue; 30:17 → beacon, ensign, rebuke."
    ],
    [
      "Isaiah", 30, "30:18–26",
      "God will again show grace to Zion, answer its cries, provide teachers, restore fertility and heal his people's wounds.",
      "Partial / ongoing",
      "Post-exilic restoration fulfilled in part; complete healing future",
      "Jerusalem was restored and prophetic instruction continued. The extraordinary abundance and universal healing are often understood as Messianic. Cross-references: 30:18 → Luke 2:25, Psalms 2:12; 30:19 → Matthew 7:7, Jeremiah 29:11–12; 30:20 → Acts 14:22, Ezekiel 4:13; 30:21 → 1 John 2:20, Jeremiah 6:16; 30:22 → Revelation 19:20, Ezekiel 7:20; 30:23 → Matthew 6:33, Genesis 41:26; 30:24 → Matthew 3:12, 1 Samuel 8:12; 30:25 → John 7:38, Numbers 24:7; 30:26 → Revelation 21:23, Deuteronomy 32:39. Concordances: 30:18 → gracious, exalted, wait; 30:19 → gracious, weep, answer; 30:20 → adversity, teachers, corner; 30:21 → behind, ears, walk; 30:22 → menstruous, ornament, cloth; 30:23 → pastures, plenteous, large; 30:24 → winnowed, shovel, provender; 30:25 → streams, towers, slaughter; 30:26 → healeth, sevenfold, bindeth."
    ],
    [
      "Isaiah", 30, "30:27–33",
      "God will strike Assyria with his voice and prepare fiery judgment for the king.",
      "Fulfilled",
      "Fulfilled against Assyria with broader judgment imagery",
      "The Assyrian army was destroyed outside Jerusalem. The Tophet and fire imagery also portrays God's judgment of proud rulers generally. Cross-references: 30:27 → 2 Thessalonians 2:8, Deuteronomy 32:22; 30:28 → Matthew 3:12, 1 Kings 22:20; 30:29 → Revelation 15:3, Deuteronomy 32:31; 30:30 → Matthew 24:7, Exodus 9:24; 30:31 → Micah 5:5, Psalms 17:13; 30:32 → Hebrews 12:26, 1 Samuel 10:5; 30:33 → Matthew 18:8, Genesis 19:24. Concordances: 30:27 → devouring, heavy, indignation; 30:28 → sieve, sift, causing; 30:29 → solemnity, pipe, song; 30:30 → scattering, lighting, hailstones; 30:31 → assyrian, beaten, rod; 30:32 → grounded, tabrets, battles; 30:33 → pile, tophet, stream."
    ],
    [
      "Isaiah", 31, "31:1–3",
      "Those who trust Egyptian horses rather than God will fall together with the Egyptians who assist them.",
      "Fulfilled",
      "Fulfilled historically",
      "Egypt proved unable to save Judah from Assyria and later suffered conquest itself. Cross-references: 31:1 → 2 Chronicles 16:7, Ezekiel 17:15; 31:2 → Matthew 24:35, Numbers 23:19; 31:3 → 2 Thessalonians 2:4, Deuteronomy 32:30. Concordances: 31:1 → stay, horsemen, woe; 31:2 → evildoers, help, arise; 31:3 → helpeth, holpen, stretch."
    ],
    [
      "Isaiah", 31, "31:4–9",
      "God will defend Jerusalem, and Assyria will fall by a sword not wielded by ordinary human power.",
      "Fulfilled",
      "Fulfilled",
      "Isaiah 37 records the destruction of the Assyrian army by the angel of the LORD and Sennacherib's retreat. Cross-references: 31:4 → Revelation 5:5, Exodus 14:14; 31:5 → Exodus 12:27, 2 Kings 19:34; 31:6 → Acts 3:19, Jeremiah 3:12; 31:7 → Ezekiel 36:25, Hosea 8:11; 31:8 → Genesis 49:15, 2 Kings 19:34; 31:9 → Deuteronomy 32:31, Ezekiel 22:18. Concordances: 31:4 → abase, roaring, shepherds; 31:5 → defending, flying, defend; 31:6 → deeply, revolted, turn; 31:7 → idols, silver, gold; 31:8 → discomfited, assyrian, mean; 31:9 → ensign, furnace, zion."
    ],
    [
      "Isaiah", 32, "32:1–8",
      "A king will reign in righteousness, rulers will govern justly and moral blindness will be removed.",
      "Partial / ongoing",
      "Foreshadowed under Hezekiah; ultimately Messianic",
      "Hezekiah's reforms provided an immediate approximation, but the perfect righteous reign is traditionally applied to Christ. Cross-references: 32:1 → Romans 5:21, 2 Samuel 23:3; 32:2 → Matthew 7:24, Micah 5:4; 32:3 → Matthew 13:11, Jeremiah 31:34; 32:4 → Luke 21:14, Exodus 4:11; 32:5 → Malachi 3:18, 1 Samuel 25:3; 32:6 → Matthew 12:34, Jeremiah 13:23; 32:7 → Matthew 26:14, Micah 2:1; 32:8 → Acts 11:29, 2 Samuel 9:1. Concordances: 32:1 → rule, reign, princes; 32:2 → hiding, covert, tempest; 32:3 → dim, ears, hearken; 32:4 → stammerers, rash, plainly; 32:5 → churl, bountiful, liberal; 32:6 → villany, practise, hypocrisy; 32:7 → churl, deviseth, devices; 32:8 → liberal, deviseth, stand."
    ],
    [
      "Isaiah", 32, "32:9–14",
      "Complacent women will mourn as productive land and the joyful city become desolate.",
      "Fulfilled",
      "Fulfilled through invasion and exile",
      "Judah's wars and Jerusalem's Babylonian destruction brought the predicted loss and mourning. Cross-references: 32:9 → Matthew 13:9, Deuteronomy 28:56; 32:10 → Jeremiah 8:13, Hosea 2:12; 32:11 → Luke 23:27, Deuteronomy 28:48; 32:12 → Deuteronomy 8:7, Nahum 2:7; 32:13 → Revelation 18:7, Hosea 9:6; 32:14 → Luke 21:20, Micah 3:12. Concordances: 32:9 → careless, ease, speech; 32:10 → careless, vintage, gathering; 32:11 → careless, strip, ease; 32:12 → teats, lament, fruitful; 32:13 → joyous, briers, thorns; 32:14 → forts, dens, towers."
    ],
    [
      "Isaiah", 32, "32:15–20",
      "The Spirit will be poured from on high, the wilderness will become fruitful and righteousness will produce peace and security.",
      "Partial / ongoing",
      "Spirit outpouring inaugurated; complete transformed order future",
      "Acts 2 records the outpouring of the Spirit. The complete agricultural, social and political peace described has not yet been universally realized. Cross-references: 32:15 → Luke 24:49, Ezekiel 37:14; 32:16 → 1 Corinthians 6:9, Jeremiah 31:23; 32:17 → Philippians 4:6, Psalms 72:2–3; 32:18 → Hebrews 4:9, Exodus 9:26; 32:19 → Matthew 7:25, Exodus 9:18; 32:20 → Acts 2:41, Ecclesiastes 11:1. Concordances: 32:15 → fruitful, forest, counted; 32:16 → fruitful, remain, field; 32:17 → assurance, quietness, effect; 32:18 → resting, peaceable, dwellings; 32:19 → hail, forest, low; 32:20 → sow, ox, ass."
    ],
    [
      "Isaiah", 33, "33:1–12",
      "The treacherous destroyer will himself be destroyed, and God will arise to scatter the nations threatening Zion.",
      "Fulfilled",
      "Likely fulfilled against Assyria",
      "Assyria's invasion devastated Judah, but its army was destroyed and its empire later fell. Cross-references: 33:1 → Revelation 13:10, Judges 1:7; 33:2 → 2 Corinthians 1:3, Exodus 14:27; 33:3 → Psalms 46:6, Isaiah 10:13; 33:4 → Joel 2:3, 2 Kings 7:15; 33:5 → Romans 3:26, Exodus 9:16; 33:6 → Matthew 6:33, Jeremiah 22:15; 33:7 → 2 Kings 18:18, Isaiah 29:2; 33:8 → Luke 18:2, Leviticus 26:22; 33:9 → Deuteronomy 3:4, Jeremiah 50:19; 33:10 → Exodus 14:18, Deuteronomy 32:36; 33:11 → James 1:15, Psalms 2:1; 33:12 → 2 Samuel 23:6, Amos 2:1. Concordances: 33:1 → spoilest, dealest, treacherously; 33:2 → gracious, waited, arm; 33:3 → lifting, tumult, scattered; 33:4 → caterpiller, gathering, locusts; 33:5 → dwelleth, exalted, zion; 33:6 → stability, treasure, times; 33:7 → ambassadors, bitterly, valiant; 33:8 → wayfaring, ceaseth, highways; 33:9 → sharon, languisheth, mourneth; 33:10 → exalted, lift, myself; 33:11 → conceive, chaff, stubble; 33:12 → lime, burnings, thorns."
    ],
    [
      "Isaiah", 33, "33:13–16",
      "Sinners in Zion will fear God's consuming holiness, while the righteous will dwell securely.",
      "Partial / ongoing",
      "Historically demonstrated; complete separation future",
      "Divine judgment distinguished the faithful remnant from corrupt leadership. Final and perfect separation awaits God's ultimate judgment. Cross-references: 33:13 → Ephesians 2:11, Exodus 15:14; 33:14 → Matthew 18:8, Deuteronomy 32:21; 33:15 → Matthew 26:15, Malachi 2:6; 33:16 → Luke 12:29, Deuteronomy 33:29. Concordances: 33:13 → acknowledge, far, near; 33:14 → fearfulness, surprised, burnings; 33:15 → oppressions, bribes, stoppeth; 33:16 → munitions, defence, rocks."
    ],
    [
      "Isaiah", 33, "33:17–24",
      "God's people will see the king in beauty, Zion will be secure, sickness removed and sin forgiven.",
      "Future",
      "Messianic fulfillment inaugurated; complete realization future",
      "Forgiveness and the reign of Christ are present realities for believers, but permanent security and the absence of sickness have not yet been fully realized. Cross-references: 33:17 → 2 Corinthians 4:18, Job 19:27; 33:18 → 1 Corinthians 1:20, Genesis 23:16; 33:19 → 1 Corinthians 14:21, Exodus 14:13; 33:20 → Matthew 16:18, Ezekiel 48:35; 33:21 → Acts 7:2, Numbers 23:21; 33:22 → Matthew 1:21, Genesis 18:25; 33:23 → Acts 27:30, 2 Kings 7:16; 33:24 → James 5:14, Deuteronomy 7:15. Concordances: 33:17 → beauty, far, very; 33:18 → receiver, meditate, towers; 33:19 → stammering, deeper, perceive; 33:20 → stakes, solemnities, cords; 33:21 → galley, gallant, oars; 33:22 → lawgiver, judge, save; 33:23 → tacklings, mast, sail; 33:24 → inhabitant, forgiven, sick."
    ],
    [
      "Isaiah", 34, "34:1–8",
      "God will judge all nations, with Edom serving as a particular example of the day of vengeance.",
      "Partial / ongoing",
      "Edom judged historically; universal judgment future",
      "Edom lost its territory and national independence. The worldwide scope and cosmic language point beyond Edom to final judgment. Cross-references: 34:1 → Mark 16:15, Deuteronomy 4:26; 34:2 → Revelation 6:12, Jeremiah 25:15; 34:3 → Revelation 14:20, 2 Kings 9:35; 34:4 → Matthew 24:29, Jeremiah 4:23; 34:5 → Matthew 25:41, Deuteronomy 27:15; 34:6 → Revelation 19:17, Jeremiah 46:10; 34:7 → Numbers 23:22, Deuteronomy 33:17; 34:8 → Luke 18:7, Deuteronomy 32:35. Concordances: 34:1 → hearken, near, therein; 34:2 → indignation, armies, slaughter; 34:3 → stink, melted, carcases; 34:4 → scroll, dissolved, leaf; 34:5 → bathed, idumea, curse; 34:6 → idumea, bozrah, kidneys; 34:7 → soaked, unicorns, bulls; 34:8 → recompences, controversy, vengeance."
    ],
    [
      "Isaiah", 34, "34:9–17",
      "Edom's land will become burning waste and a dwelling for wild creatures, remaining desolate under God's decree.",
      "Fulfilled",
      "Broad historical fulfillment with apocalyptic imagery",
      "Ancient Edom became politically ruined and sparsely inhabited. Whether every description is literal, poetic or awaits final fulfillment is disputed. Cross-references: 34:9 → Luke 17:29, Genesis 19:28; 34:10 → Mark 9:43, Jeremiah 7:20; 34:11 → Revelation 18:2, 2 Kings 21:13; 34:12 → 1 Corinthians 8:4, Jeremiah 27:20; 34:13 → Revelation 18:2, Jeremiah 9:11; 34:14 → Jeremiah 49:33, Malachi 1:3; 34:15 → Deuteronomy 14:13, Isaiah 34:16; 34:16 → Matthew 5:18, Genesis 6:17; 34:17 → Acts 13:19, Jeremiah 13:25. Concordances: 34:9 → streams, brimstone, pitch; 34:10 → quenched, smoke, waste; 34:11 → emptiness, bittern, cormorant; 34:12 → nobles, call, nothing; 34:13 → brambles, fortresses, nettles; 34:14 → satyr, screech, owl; 34:15 → vultures, hatch, mate; 34:16 → mate, want, fail; 34:17 → line, divided, generation."
    ],
    [
      "Isaiah", 35, "35:1–7",
      "The wilderness will blossom, the fearful will be strengthened, the blind and deaf healed and the lame will leap.",
      "Partial / ongoing",
      "Messianic signs fulfilled in Christ; complete creation renewal future",
      "Matthew 11:4–6 connects Jesus' miracles with Isaiah's promised signs. The transformation of the entire wilderness and removal of all disability remain future. Cross-references: 35:1 → Revelation 19:1, Ezekiel 36:35; 35:2 → John 12:41, 1 Chronicles 16:33; 35:3 → Luke 22:32, Zephaniah 3:16; 35:4 → Matthew 1:21, Deuteronomy 32:35; 35:5 → Luke 4:18, Jeremiah 6:10; 35:6 → Matthew 11:5, Exodus 17:6; 35:7 → Matthew 21:43, Hosea 1:10. Concordances: 35:1 → blossom, solitary, desert; 35:2 → blossom, sharon, excellency; 35:3 → confirm, feeble, knees; 35:4 → fearful, recompence, vengeance; 35:5 → unstopped, deaf, blind; 35:6 → leap, hart, streams; 35:7 → rushes, parched, reeds."
    ],
    [
      "Isaiah", 35, "35:8–10",
      "A holy highway will lead the redeemed safely to Zion with everlasting joy and without sorrow.",
      "Partial / ongoing",
      "Return from exile fulfilled in part; complete redemption future",
      "Jewish exiles returned to Zion, but everlasting joy and the final disappearance of sorrow correspond with the ultimate salvation described in Revelation 21. Cross-references: 35:8 → Matthew 1:23, Leviticus 26:6; 35:9 → Galatians 3:13, Leviticus 26:6; 35:10 → Matthew 20:28, Jeremiah 31:11–12. Concordances: 35:8 → wayfaring, highway, err; 35:9 → ravenous, thereon, redeemed; 35:10 → ransomed, sighing, obtain."
    ],
    [
      "Isaiah", 37, "37:6–7",
      "Sennacherib will hear a report, return to his own land and fall by the sword there.",
      "Fulfilled",
      "Fulfilled",
      "Sennacherib withdrew to Nineveh and was later assassinated by his sons in Isaiah 37:36–38. Cross-references: 37:6 → Mark 4:40, Exodus 14:13; 37:7 → 2 Kings 7:6, 2 Chronicles 32:21. Concordances: 37:6 → blasphemed, isaiah, wherewith; 37:7 → rumour, blast, send."
    ],
    [
      "Isaiah", 37, "37:21–32",
      "Assyria's pride will be rebuked, Jerusalem will survive and Judah's remnant will again take root and bear fruit.",
      "Fulfilled",
      "Fulfilled historically",
      "Jerusalem survived Sennacherib's invasion, and Judah continued as a kingdom afterward. Cross-references: 37:21 → Acts 4:31, 2 Kings 19:20; 37:22 → Matthew 21:5, Psalms 2:2; 37:23 → 2 Thessalonians 2:4, Exodus 9:17; 37:24 → 2 Kings 19:22, Jeremiah 22:6; 37:25 → 2 Kings 19:23, Deuteronomy 11:10; 37:26 → Acts 4:27, Genesis 50:20; 37:27 → 1 Peter 1:24, 2 Kings 19:26; 37:28 → Revelation 2:13, Jeremiah 23:23; 37:29 → John 15:22, 2 Kings 19:27; 37:30 → Exodus 3:12, Leviticus 25:20; 37:31 → Romans 9:27, 2 Kings 19:30; 37:32 → 2 Kings 19:31, Joel 2:18. Concordances: 37:21 → amoz, sennacherib, isaiah; 37:22 → laughed, scorn, shaken; 37:23 → reproached, blasphemed, exalted; 37:24 → tall, reproached, choice; 37:25 → sole, besieged, drunk; 37:26 → ruinous, defenced, ago; 37:27 → blasted, housetops, herb; 37:28 → rage, abode, going; 37:29 → hook, bridle, nose; 37:30 → springeth, groweth, reap; 37:31 → downward, root, escaped; 37:32 → zeal, escape, remnant."
    ],
    [
      "Isaiah", 37, "37:33–35",
      "The Assyrian king will not enter Jerusalem, shoot an arrow into it or build a siege bank against it.",
      "Fulfilled",
      "Fulfilled",
      "The Assyrian army was struck, and Sennacherib returned home without capturing Jerusalem. Cross-references: 37:33 → Luke 19:43, 2 Kings 19:32; 37:34 → Proverbs 21:30, Isaiah 33:19; 37:35 → Ephesians 1:14, Deuteronomy 32:27. Concordances: 37:33 → bank, arrow, shoot; 37:34 → return, same, way; 37:35 → defend, sake, save."
    ],
    [
      "Isaiah", 38, "38:1–6",
      "Hezekiah is initially told to prepare for death, but after prayer God promises healing, fifteen additional years and deliverance from Assyria.",
      "Conditional",
      "Initial warning altered after prayer; revised promise fulfilled",
      "Hezekiah recovered and lived fifteen more years. The passage presents the first announcement as a warning to which prayer and divine mercy responded. Cross-references: 38:1 → John 11:1, 2 Kings 20:1; 38:2 → Matthew 6:6, 1 Kings 8:30; 38:3 → Hebrews 6:10, 2 Samuel 12:21; 38:4 → 2 Kings 20:4–5, Isaiah 38:5; 38:5 → Matthew 22:32, 1 Kings 8:25; 38:6 → 2 Timothy 4:17, 2 Chronicles 32:22. Concordances: 38:1 → amoz, isaiah, order; 38:2 → prayed, hezekiah, wall; 38:3 → beseech, wept, perfect; 38:4 → isaiah, word, saying; 38:5 → fifteen, add, tears; 38:6 → defend, assyria, deliver."
    ],
    [
      "Isaiah", 38, "38:7–8",
      "The shadow will move backward ten degrees as a sign that God will heal Hezekiah.",
      "Fulfilled",
      "Fulfilled in the narrative",
      "Isaiah reports that the shadow returned ten degrees. The physical mechanism is not explained. Cross-references: 38:7 → Genesis 9:13, 2 Kings 20:8; 38:8 → Matthew 16:1, Joshua 10:12. Concordances: 38:7 → sign, spoken, thing; 38:8 → dial, degrees, backward."
    ],
    [
      "Isaiah", 39, "39:5–7",
      "Judah's treasures and some of Hezekiah's descendants will be carried to Babylon, where royal descendants will serve in the palace.",
      "Fulfilled",
      "Fulfilled in the Babylonian exile",
      "Babylon removed Jerusalem's wealth and royal family. Daniel 1 records Judean youths of royal or noble descent serving in Babylon. Cross-references: 39:5 → 1 Samuel 13:13, 1 Samuel 15:16; 39:6 → 2 Kings 20:17, Jeremiah 20:5; 39:7 → 2 Kings 24:12, Ezekiel 17:12. Concordances: 39:5 → isaiah, hezekiah, hosts; 39:6 → store, carried, nothing; 39:7 → beget, eunuchs, issue."
    ],
    [
      "Isaiah", 40, "40:1–2",
      "Jerusalem's warfare and disciplinary judgment will end, and comfort and pardon will be announced.",
      "Fulfilled",
      "Fulfilled in return from exile; fuller salvation in Christ",
      "The Babylonian captivity ended under Persia. The New Testament places the following preparation prophecy in the setting of Christ's coming. Cross-references: 40:1 → 1 Thessalonians 4:18, Jeremiah 31:10; 40:2 → 1 Corinthians 6:9, Psalms 102:13–14. Concordances: 40:1 → comfort, saith, people; 40:2 → pardoned, comfortably, warfare."
    ],
    [
      "Isaiah", 40, "40:3–5",
      "A voice in the wilderness will prepare the LORD's way, and God's glory will be revealed.",
      "Fulfilled",
      "Fulfilled through John the Baptist and Christ",
      "Matthew 3:1–3, Mark 1:2–3, Luke 3:3–6 and John 1:23 identify John the Baptist as the wilderness voice preparing for Jesus. Cross-references: 40:3 → Matthew 3:1, Malachi 3:1; 40:4 → Luke 1:52, Ezekiel 17:24; 40:5 → Luke 2:10, 1 Kings 14:11. Concordances: 40:3 → highway, crieth, straight; 40:4 → rough, crooked, straight; 40:5 → revealed, spoken, flesh."
    ],
    [
      "Isaiah", 40, "40:9–11",
      "The Lord GOD will come with power, reward his people and shepherd his flock gently.",
      "Partial / ongoing",
      "Fulfilled in Christ's first coming; final public reign future",
      "Jesus came as the good shepherd and brought salvation. The complete manifestation of divine rule and recompense is associated with his return. Cross-references: 40:9 → Luke 24:47, Judges 9:7; 40:10 → Matthew 28:18, Psalms 2:8; 40:11 → 1 Peter 2:25, Genesis 49:24. Concordances: 40:9 → bringest, tidings, lift; 40:10 → arm, rule, reward; 40:11 → gently, bosom, shepherd."
    ],
    [
      "Isaiah", 41, "41:1–7, 25",
      "God will raise a victorious ruler from the east and north before whom nations and kings will fall.",
      "Fulfilled",
      "Commonly fulfilled through Cyrus; identification inferred from later chapters",
      "Cyrus of Persia conquered kingdoms from the east and north and is explicitly named in Isaiah 44–45. Cross-references: 41:1 → Joel 3:10, Habakkuk 2:20; 41:2 → Hebrews 7:1, Genesis 12:1; 41:3 → Job 5:24, Isaiah 57:2; 41:4 → Matthew 1:23, Deuteronomy 32:7; 41:5 → Exodus 15:14, Joshua 2:10; 41:6 → Acts 19:24, Joel 3:9; 41:7 → Judges 18:17, Jeremiah 10:3; 41:25 → Jeremiah 50:3, Micah 7:10. Concordances: 41:1 → renew, islands, silence; 41:2 → stubble, driven, rule; 41:3 → safely, pursued, passed; 41:4 → calling, last, wrought; 41:5 → isles, ends, feared; 41:6 → courage, helped, neighbour; 41:7 → smootheth, anvil, sodering; 41:25 → treadeth, morter, potter."
    ],
    [
      "Isaiah", 41, "41:8–16",
      "God will preserve Israel, strengthen the nation and reduce its hostile enemies to nothing.",
      "Partial / ongoing",
      "Historically fulfilled in deliverance from Babylon",
      "Babylon fell, and Jewish exiles were permitted to return. The complete elimination of every enemy is understood by some as future. Cross-references: 41:8 → Matthew 3:9, Exodus 19:5; 41:9 → Luke 13:29, Deuteronomy 7:6; 41:10 → Luke 1:13, Genesis 26:24; 41:11 → Acts 13:8, Exodus 11:8; 41:12 → Zephaniah 3:19, Job 20:7; 41:13 → 2 Timothy 4:17, Deuteronomy 33:26; 41:14 → Matthew 7:14, Deuteronomy 7:7; 41:15 → 2 Corinthians 10:4, Judges 6:16; 41:16 → Matthew 3:12, Psalms 1:4. Concordances: 41:8 → friend, chosen, abraham; 41:9 → ends, chosen, chief; 41:10 → uphold, dismayed, strengthen; 41:11 → incensed, strive, confounded; 41:12 → contended, nought, find; 41:13 → help, hold, right; 41:14 → worm, redeemer, help; 41:15 → thresh, instrument, threshing; 41:16 → fan, whirlwind, scatter."
    ],
    [
      "Isaiah", 41, "41:17–20",
      "God will provide water for the poor and transform wilderness into fertile land so that people recognize his work.",
      "Partial / ongoing",
      "Restoration imagery fulfilled in part; complete transformation future",
      "God sustained and restored the returning exiles. Many interpreters also see spiritual salvation or a future transformed creation. Cross-references: 41:17 → Matthew 5:3, Genesis 28:15; 41:18 → Revelation 7:17, Ezekiel 47:1; 41:19 → Ezekiel 17:22, Psalms 92:13; 41:20 → 2 Thessalonians 1:10, Exodus 9:16. Concordances: 41:17 → faileth, thirst, needy; 41:18 → springs, fountains, pool; 41:19 → shittah, myrtle, pine; 41:20 → created, consider, understand."
    ],
    [
      "Isaiah", 41, "41:26–29",
      "God alone declared these things beforehand, and he will give to Jerusalem one that bringeth good tidings.",
      "Partial / ongoing",
      "Declared beforehand; the bringer of good tidings is identified in the New Testament",
      "The passage contrasts God's foreknowledge with the idols. Compare Isaiah 52:7 and Romans 10:15, where the bringer of good tidings is applied to the gospel. Cross-references: 41:26 → Habakkuk 2:18, Isaiah 41:22; 41:27 → Luke 2:10, Nahum 1:15; 41:28 → Daniel 2:10, Isaiah 50:2; 41:29 → Jeremiah 5:13, Habakkuk 2:18. Concordances: 41:26 → declareth, beforetime, sheweth; 41:27 → tidings, bringeth, zion; 41:28 → counsellor, beheld, asked; 41:29 → confusion, molten, images."
    ],
    [
      "Isaiah", 42, "42:1–4",
      "God's chosen, Spirit-endowed servant will bring judgment to the Gentiles gently and faithfully.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Matthew 12:17–21 explicitly quotes the passage and applies it to Jesus' ministry. Cross-references: 42:1 → Matthew 12:18, Psalms 72:4; 42:2 → Matthew 11:29, Zechariah 9:9; 42:3 → Matthew 11:28, Psalms 72:2; 42:4 → Matthew 12:21, Genesis 49:10. Concordances: 42:1 → uphold, delighteth, elect; 42:2 → street, lift, cry; 42:3 → smoking, bruised, flax; 42:4 → discouraged, isles, fail."
    ],
    [
      "Isaiah", 42, "42:5–9",
      "The servant will be a covenant for the people, a light to the Gentiles and a liberator of the blind and imprisoned.",
      "Partial / ongoing",
      "Fulfilled in Christ and continuing through the gospel",
      "Jesus brings the new covenant, spiritual sight and freedom. Luke 2:32 describes him as a light to the Gentiles. Cross-references: 42:5 → Hebrews 1:2, Amos 9:6; 42:6 → Luke 1:69, Psalms 45:6; 42:7 → Matthew 11:5, Zechariah 9:11; 42:8 → John 5:23, Exodus 3:13–14; 42:9 → John 13:19, Joshua 21:45. Concordances: 42:5 → created, breath, stretched; 42:6 → gentiles, hold, light; 42:7 → prisoners, blind, prison; 42:8 → graven, images, praise; 42:9 → spring, former, declare."
    ],
    [
      "Isaiah", 42, "42:10–17",
      "The nations will sing a new song as God goes forth like a warrior, defeats enemies and leads the blind.",
      "Partial / ongoing",
      "Historical deliverance and gospel fulfillment inaugurated; final victory future",
      "Babylon's fall delivered Israel, and the gospel reached the nations. God's complete defeat of all opposition remains future. Cross-references: 42:10 → Romans 15:9, 1 Chronicles 16:32; 42:11 → Genesis 25:23, Psalms 72:8; 42:12 → Romans 15:9, Psalms 22:27; 42:13 → Psalms 110:5, Jeremiah 25:30; 42:14 → Luke 18:7, Jeremiah 15:6; 42:15 → Revelation 6:12, Jeremiah 4:24; 42:16 → Luke 1:78, Jeremiah 31:8–9; 42:17 → Habakkuk 2:18, Exodus 32:4. Concordances: 42:10 → isles, song, sing; 42:11 → inhabit, kedar, shout; 42:12 → islands, declare, praise; 42:13 → stir, roar, prevail; 42:14 → travailing, refrained, holden; 42:15 → pools, islands, herbs; 42:16 → crooked, straight, paths; 42:17 → molten, graven, images."
    ],
    [
      "Isaiah", 42, "42:18–25",
      "Blind and disobedient Israel will be plundered and handed to enemies because it rejected God's law.",
      "Fulfilled",
      "Fulfilled through conquest and exile",
      "Assyria conquered Israel, and Babylon later destroyed Jerusalem and exiled Judah. Cross-references: 42:18 → Revelation 3:17, Exodus 4:11; 42:19 → Matthew 13:14, Jeremiah 5:21; 42:20 → Mark 6:19, Numbers 14:22; 42:21 → Matthew 5:17, Psalms 40:8; 42:22 → Luke 19:41, Deuteronomy 28:29; 42:23 → Acts 3:19, Leviticus 26:40; 42:24 → Matthew 22:7, Deuteronomy 28:49; 42:25 → Revelation 9:18, Leviticus 26:15. Concordances: 42:18 → deaf, blind, look; 42:19 → deaf, messenger, blind; 42:20 → observest, opening, heareth; 42:21 → magnify, honourable, pleased; 42:22 → snared, holes, robbed; 42:23 → ear, hearken, hear; 42:24 → robbers, obedient, spoil; 42:25 → fury, poured, burned."
    ],
    [
      "Isaiah", 43, "43:1–7",
      "God will preserve Israel through danger and gather the dispersed people from every direction.",
      "Partial / ongoing",
      "Return from Babylon fulfilled; broader gathering disputed",
      "Jewish exiles returned from Babylon and other regions. Many understand the worldwide language as anticipating a fuller future gathering. Cross-references: 43:1 → Acts 27:25, Exodus 15:16; 43:2 → Matthew 1:23, Exodus 14:29; 43:3 → Titus 3:4, Hosea 13:4; 43:4 → Titus 2:14, Genesis 12:2; 43:5 → Luke 13:29, Deuteronomy 30:3; 43:6 → Romans 9:7, Jeremiah 3:14; 43:7 → Titus 3:5, Jeremiah 33:16. Concordances: 43:1 → formed, created, redeemed; 43:2 → passest, walkest, overflow; 43:3 → seba, ransom, ethiopia; 43:4 → honourable, since, precious; 43:5 → west, east, gather; 43:6 → ends, north, south; 43:7 → formed, created, yea."
    ],
    [
      "Isaiah", 43, "43:14–21",
      "God will bring down Babylon and create a new exodus, making a way in the wilderness for his people.",
      "Fulfilled",
      "Fulfilled through Babylon's fall and Israel's return",
      "Cyrus conquered Babylon and authorized the exiles' return. The new-exodus imagery also became a pattern for Messianic salvation. Cross-references: 43:14 → Revelation 5:9, Jeremiah 50:2; 43:15 → Matthew 25:34, Jeremiah 51:5; 43:16 → Revelation 16:12, Exodus 14:16; 43:17 → Revelation 19:17, Exodus 14:4; 43:18 → 2 Corinthians 3:10, Deuteronomy 7:18; 43:19 → Luke 3:4, Exodus 17:6; 43:20 → Mark 13:20, Jeremiah 31:9; 43:21 → Luke 1:74, Psalms 102:18–19. Concordances: 43:14 → redeemer, nobles, ships; 43:15 → creator, holy, one; 43:16 → path, maketh, waters; 43:17 → extinct, tow, quenched; 43:18 → former, consider, remember; 43:19 → spring, desert, rivers; 43:20 → owls, dragons, desert; 43:21 → formed, myself, praise."
    ],
    [
      "Isaiah", 43, "43:22–28",
      "Because Jacob has burdened God with sin, its leaders and sanctuary will be given to judgment.",
      "Fulfilled",
      "Fulfilled in the Babylonian destruction",
      "Jerusalem's leaders were disgraced, the temple was destroyed and the people were exiled. Cross-references: 43:22 → John 6:66, Hosea 7:10; 43:23 → Matthew 11:30, Amos 5:21; 43:24 → Jeremiah 6:20, Ezekiel 6:9; 43:25 → Acts 3:19, Jeremiah 31:34; 43:26 → Luke 10:29, Genesis 32:12; 43:27 → Matthew 27:41, Jeremiah 23:11; 43:28 → Luke 21:21, Deuteronomy 28:15. Concordances: 43:22 → weary, jacob, called; 43:23 → honoured, wearied, sacrifices; 43:24 → cane, wearied, bought; 43:25 → blotteth, transgressions, sake; 43:26 → plead, justified, remembrance; 43:27 → teachers, transgressed, sinned; 43:28 → reproaches, profaned, curse."
    ],
    [
      "Isaiah", 44, "44:1–5",
      "God will pour water upon the thirsty land and his Spirit upon Israel's descendants, producing renewed allegiance to the LORD.",
      "Partial / ongoing",
      "Restoration and Spirit outpouring inaugurated",
      "The returned community renewed covenant identity. Acts 2 records the Messianic outpouring of the Spirit, though the complete national scope remains disputed. Cross-references: 44:1 → Luke 13:34, Genesis 17:7; 44:2 → Romans 8:30, Deuteronomy 32:15; 44:3 → Matthew 12:43, Ezekiel 34:26; 44:4 → Acts 2:41, Ezekiel 17:5; 44:5 → 1 Peter 2:9, Jeremiah 50:5. Concordances: 44:1 → chosen, jacob, servant; 44:2 → jesurun, formed, womb; 44:3 → offspring, thirsty, floods; 44:4 → willows, courses, spring; 44:5 → subscribe, surname, call."
    ],
    [
      "Isaiah", 44, "44:21–23",
      "God will blot out Israel's sins and redeem Jacob, causing creation to rejoice.",
      "Partial / ongoing",
      "Historically and spiritually fulfilled",
      "The exile ended, and the New Testament presents forgiveness through Christ as the greater redemption. Complete creation-wide rejoicing remains future. Cross-references: 44:21 → Romans 11:28, Deuteronomy 32:18; 44:22 → Luke 1:73, Deuteronomy 32:43; 44:23 → Luke 2:10, 1 Chronicles 16:32–33. Concordances: 44:21 → formed, forgotten, remember; 44:22 → blotted, thick, transgressions; 44:23 → lower, singing, shout."
    ],
    [
      "Isaiah", 44, "44:24–28",
      "A ruler named Cyrus will order Jerusalem to be rebuilt and the temple's foundation laid.",
      "Fulfilled",
      "Fulfilled by name",
      "Cyrus conquered Babylon and issued a decree permitting the Jewish people to return and rebuild the temple, as recorded in Ezra 1. Cross-references: 44:24 → Hebrews 1:2, Jeremiah 50:34; 44:25 → 1 Corinthians 1:20, Exodus 9:11; 44:26 → Matthew 5:18, Exodus 11:4; 44:27 → Revelation 16:12, Exodus 14:21; 44:28 → Jeremiah 25:9, 2 Chronicles 36:22. Concordances: 44:24 → stretcheth, spreadeth, redeemer; 44:25 → frustrateth, tokens, diviners; 44:26 → decayed, confirmeth, performeth; 44:27 → deep, dry, rivers; 44:28 → cyrus, perform, shepherd."
    ],
    [
      "Isaiah", 45, "45:1–7",
      "God will empower Cyrus to conquer nations, open gates and receive hidden treasures.",
      "Fulfilled",
      "Fulfilled",
      "Cyrus rapidly conquered Media, Lydia and Babylon and gained control of their royal wealth. Cross-references: 45:1 → 1 Kings 19:15, Jeremiah 27:6; 45:2 → Luke 3:5, Jeremiah 51:30; 45:3 → Jeremiah 27:5, Ezekiel 29:19; 45:4 → Matthew 24:22, Exodus 19:5; 45:5 → Hebrews 1:8, Deuteronomy 32:39; 45:6 → 1 Samuel 17:46, Psalms 102:15; 45:7 → Acts 4:28, Exodus 10:21. Concordances: 45:1 → leaved, subdue, holden; 45:2 → sunder, crooked, straight; 45:3 → hidden, treasures, secret; 45:4 → surnamed, elect, sake; 45:5 → girded, else, beside; 45:6 → rising, else, west; 45:7 → create, form, darkness."
    ],
    [
      "Isaiah", 45, "45:9–13",
      "Cyrus will build God's city and release the captives without payment or reward.",
      "Fulfilled",
      "Fulfilled",
      "Cyrus authorized Jerusalem and the temple to be rebuilt and released exiles without requiring a ransom. Cross-references: 45:9 → Romans 9:20, Exodus 9:16; 45:10 → Hebrews 12:9, Deuteronomy 27:16; 45:11 → Mark 11:24, Joshua 10:12; 45:12 → Hebrews 11:3, Jeremiah 27:5; 45:13 → Romans 3:24, 2 Chronicles 36:22–23. Concordances: 45:9 → potsherds, striveth, fashioneth; 45:10 → begettest, woe, woman; 45:11 → maker, ask, command; 45:12 → created, stretched, heavens; 45:13 → direct, price, captives."
    ],
    [
      "Isaiah", 45, "45:14–17",
      "Foreign peoples will acknowledge that God is with Israel, while idol makers will be ashamed and Israel will receive enduring salvation.",
      "Partial / ongoing",
      "Historical acknowledgment and gospel fulfillment inaugurated",
      "Persian rulers acknowledged Israel's God, and people from many nations later came to faith in Israel's Messiah. Complete universal recognition remains future. Cross-references: 45:14 → 1 Thessalonians 1:9, Exodus 11:8; 45:15 → Matthew 1:22, Job 10:13; 45:16 → Psalms 97:7, Jeremiah 2:26; 45:17 → John 5:24, Jeremiah 31:3. Concordances: 45:14 → sabeans, stature, merchandise; 45:15 → hidest, saviour, verily; 45:16 → makers, confusion, confounded; 45:17 → confounded, everlasting, saved."
    ],
    [
      "Isaiah", 45, "45:22–25",
      "All ends of the earth are invited to turn to God, and every knee will bow and every tongue acknowledge him.",
      "Partial / ongoing",
      "Being fulfilled through Christ; universal acknowledgment future",
      "Romans 14:11 cites the passage concerning universal accountability to God. Philippians 2:10–11 applies the every-knee language to Jesus. Cross-references: 45:22 → John 6:40, Numbers 21:8–9; 45:23 → Romans 11:4, Numbers 23:19; 45:24 → Luke 19:27, Genesis 49:10; 45:25 → Romans 3:24, 1 Chronicles 16:13. Concordances: 45:22 → else, ends, saved; 45:23 → knee, sworn, swear; 45:24 → incensed, ashamed, strength; 45:25 → justified, seed, glory."
    ],
    [
      "Isaiah", 46, "46:1–2",
      "Babylon's gods Bel and Nebo will be carried away as burdens and will fail to save their worshippers.",
      "Fulfilled",
      "Fulfilled in Babylon's fall",
      "Persia conquered Babylon, exposing the inability of its idols to defend the empire. Cross-references: 46:1 → Exodus 12:12, Jeremiah 48:1; 46:2 → 2 Samuel 5:21, Jeremiah 43:12. Concordances: 46:1 → stoopeth, loaden, bel; 46:2 → stoop, burden, bow."
    ],
    [
      "Isaiah", 46, "46:8–13",
      "God will call a ravenous bird from the east to accomplish his purpose and bring salvation near to Zion.",
      "Fulfilled",
      "Fulfilled through Cyrus and the return",
      "Cyrus came from the east, conquered Babylon and permitted the restoration of Jerusalem. Cross-references: 46:8 → Luke 15:17, Deuteronomy 32:29; 46:9 → Deuteronomy 33:26, Jeremiah 6:16; 46:10 → Acts 3:23, Genesis 3:15; 46:11 → Acts 4:28, Numbers 23:19; 46:12 → Ephesians 2:13, Amos 5:7; 46:13 → Romans 1:17, Jeremiah 33:9. Concordances: 46:8 → transgressors, mind, remember; 46:9 → former, else, remember; 46:10 → declaring, ancient, pleasure; 46:11 → ravenous, executeth, purposed; 46:12 → stouthearted, hearken, far; 46:13 → tarry, zion, salvation."
    ],
    [
      "Isaiah", 46, "46:3–4",
      "The remnant of the house of Israel, carried by God from the womb, will be borne and delivered even to old age.",
      "Ongoing",
      "Ongoing promise of preservation",
      "The promise of God's sustaining care for the house of Jacob; compare Isaiah 43:1–7. Cross-references: 46:3 → Exodus 19:4, Deuteronomy 1:31; 46:4 → Hebrews 1:12, Malachi 2:16. Concordances: 46:3 → borne, belly, womb; 46:4 → hoar, hairs, age."
    ],
    [
      "Isaiah", 47, "47:1–11",
      "Babylon will suddenly lose its throne, become humiliated and experience widowhood and loss despite its pride.",
      "Fulfilled",
      "Fulfilled",
      "Babylon fell suddenly to Cyrus in 539 BC and permanently lost its position as the ruling imperial capital. Cross-references: 47:1 → Revelation 18:7, Deuteronomy 28:56; 47:2 → Matthew 24:41, Exodus 11:5; 47:3 → Romans 12:19, Deuteronomy 32:35; 47:4 → Jeremiah 31:11, Isaiah 41:14; 47:5 → Matthew 22:12, Jeremiah 8:14; 47:6 → James 2:13, Deuteronomy 28:50; 47:7 → Deuteronomy 32:29, Ezekiel 7:3; 47:8 → Luke 17:27, Jeremiah 50:11; 47:9 → 1 Thessalonians 5:3, Jeremiah 51:29; 47:10 → Romans 1:22, Jeremiah 23:24; 47:11 → Matthew 18:34, Exodus 12:29. Concordances: 47:1 → delicate, virgin, tender; 47:2 → leg, millstones, grind; 47:3 → uncovered, vengeance, nakedness; 47:4 → redeemer, hosts, holy; 47:5 → lady, silent, kingdoms; 47:6 → heavily, ancient, polluted; 47:7 → lady, saidst, latter; 47:8 → carelessly, pleasures, loss; 47:9 → widowhood, sorceries, loss; 47:10 → perverted, trusted, else; 47:11 → riseth, suddenly, mischief."
    ],
    [
      "Isaiah", 47, "47:12–15",
      "Babylon's astrologers, sorceries and commercial partners will be unable to save it from judgment.",
      "Fulfilled",
      "Fulfilled",
      "Babylonian religious experts failed to prevent the Persian conquest. Daniel 5 similarly portrays Babylon's wise men as unable to interpret its final warning. Cross-references: 47:12 → Acts 13:8, Exodus 8:7; 47:13 → Jeremiah 51:58, Ezekiel 24:12; 47:14 → Revelation 18:21, Jeremiah 51:25; 47:15 → Revelation 18:11, Jeremiah 51:6. Concordances: 47:12 → sorceries, enchantments, laboured; 47:13 → stargazers, monthly, prognosticators; 47:14 → coal, warm, stubble; 47:15 → quarter, wander, laboured."
    ],
    [
      "Isaiah", 48, "48:9–11",
      "God will refine Israel through affliction but will restrain complete destruction for his name's sake.",
      "Fulfilled",
      "Fulfilled through exile and preservation",
      "Judah suffered Babylonian captivity but was not extinguished as a covenant people. Cross-references: 48:9 → Ezekiel 20:44, Joshua 7:9; 48:10 → 1 Peter 1:7, Jeremiah 9:7; 48:11 → John 5:23, Deuteronomy 32:26–27. Concordances: 48:9 → defer, refrain, sake; 48:10 → refined, furnace, affliction; 48:11 → polluted, sake, glory."
    ],
    [
      "Isaiah", 48, "48:12–16",
      "The ruler loved and called by God will execute God's purpose against Babylon.",
      "Fulfilled",
      "Fulfilled through Cyrus",
      "Cyrus conquered Babylon and became the instrument of Israel's release. Cross-references: 48:12 → Romans 8:28, Deuteronomy 32:39; 48:13 → Hebrews 1:10, Exodus 20:11; 48:14 → Mark 10:21, Jeremiah 50:21; 48:15 → Jeremiah 50:21, Joshua 1:8; 48:16 → Luke 4:18, Zechariah 2:8. Concordances: 48:12 → last, hearken, jacob; 48:13 → spanned, foundation, heavens; 48:14 → assemble, declared, pleasure; 48:15 → prosperous, spoken, yea; 48:16 → secret, beginning, near."
    ],
    [
      "Isaiah", 48, "48:17–19",
      "If Israel had obeyed, its peace, righteousness and descendants would have been abundant.",
      "Conditional",
      "The condition was not maintained",
      "Israel's persistent rebellion brought conquest and exile instead of uninterrupted covenant prosperity. Cross-references: 48:17 → John 6:45, Deuteronomy 8:17; 48:18 → Matthew 23:37, Deuteronomy 32:29; 48:19 → Romans 9:27, Genesis 13:16. Concordances: 48:17 → leadeth, teacheth, redeemer; 48:18 → hadst, waves, hearkened; 48:19 → gravel, offspring, sand."
    ],
    [
      "Isaiah", 48, "48:20–22",
      "The exiles are commanded to leave Babylon and proclaim God's redemption, while the wicked remain without peace.",
      "Fulfilled",
      "Return fulfilled; moral declaration ongoing",
      "Jewish exiles departed Babylon under Persian rule. The continuing statement that there is no true peace for the wicked is repeated in Isaiah 57:21. Cross-references: 48:20 → Revelation 18:4, Jeremiah 31:10–12; 48:21 → Exodus 17:6, Jeremiah 31:9; 48:22 → Luke 19:42, 2 Kings 9:18–19. Concordances: 48:20 → singing, utter, redeemed; 48:21 → thirsted, gushed, deserts; 48:22 → wicked, peace, saith."
    ],
    [
      "Isaiah", 49, "49:1–6",
      "God's servant will restore Jacob and also become a light to the Gentiles, carrying salvation to the ends of the earth.",
      "Partial / ongoing",
      "Messianic fulfillment in Christ and the worldwide gospel",
      "Luke 2:32 applies light-to-the-Gentiles language to Jesus. Acts 13:47 applies the servant's mission to apostolic gospel proclamation. Cross-references: 49:1 → Matthew 1:20, Jeremiah 1:5; 49:2 → Revelation 1:16, Jeremiah 1:18; 49:3 → Luke 2:10, Zechariah 3:8; 49:4 → Matthew 23:37, Leviticus 26:20; 49:5 → Matthew 21:37, Psalms 110:1; 49:6 → Luke 2:32, 2 Kings 3:18. Concordances: 49:1 → listen, mention, isles; 49:2 → polished, shaft, quiver; 49:3 → glorified, servant, whom; 49:4 → laboured, spent, nought; 49:5 → formed, glorious, womb; 49:6 → preserved, restore, raise."
    ],
    [
      "Isaiah", 49, "49:7",
      "The despised servant will be honored by kings and princes because God has chosen him.",
      "Partial / ongoing",
      "Fulfilled in Christ's exaltation; universal royal acknowledgment future",
      "Jesus was rejected and crucified but exalted and honored by believers and rulers across many nations. Not every ruler yet acknowledges him. Cross-references: 49:7 → Matthew 20:28, Psalms 2:10. Concordances: 49:7 → abhorreth, despiseth, redeemer."
    ],
    [
      "Isaiah", 49, "49:8–13",
      "The servant will become a covenant, restore the land, free prisoners and safely lead God's people.",
      "Partial / ongoing",
      "Fulfilled in Christ and continuing",
      "2 Corinthians 6:2 quotes Isaiah 49:8 concerning the accepted time of salvation. Spiritual liberation is present, while complete restoration remains future. Cross-references: 49:8 → 2 Corinthians 6:2, Psalms 2:8; 49:9 → Luke 1:79, Psalms 102:20; 49:10 → Matthew 5:6, Jeremiah 31:9; 49:11 → Luke 3:4, Psalms 107:4; 49:12 → Matthew 8:11, Psalms 22:27; 49:13 → Luke 15:10, Psalms 96:11–12. Concordances: 49:8 → heritages, acceptable, helped; 49:9 → pastures, prisoners, feed; 49:10 → springs, guide, hunger; 49:11 → highways, exalted, mountains; 49:12 → sinim, west, north; 49:13 → joyful, singing, comforted."
    ],
    [
      "Isaiah", 49, "49:14–23",
      "Zion's children will return in great numbers, and kings and queens will assist and honor them.",
      "Partial / ongoing",
      "Post-exilic fulfillment inaugurated; complete scale disputed",
      "Persian rulers assisted Jewish restoration. The worldwide and royal imagery may also anticipate Gentile support for God's people or a future restoration. Cross-references: 49:14 → Romans 11:1, Psalms 22:1; 49:15 → Matthew 7:11, Leviticus 26:29; 49:16 → Revelation 21:10, Jeremiah 22:24; 49:17 → Ezekiel 28:24, Ezra 1:5; 49:18 → Matthew 13:41, Genesis 13:14; 49:19 → Jeremiah 30:16, Ezekiel 36:3; 49:20 → Matthew 3:9, Hosea 1:10; 49:21 → Matthew 24:29, Jeremiah 31:15; 49:22 → Luke 13:29, Psalms 22:27; 49:23 → Matthew 25:16, Genesis 43:26. Concordances: 49:14 → forgotten, forsaken, zion; 49:15 → sucking, compassion, forget; 49:16 → palms, graven, walls; 49:17 → destroyers, haste, waste; 49:18 → ornament, clothe, bride; 49:19 → narrow, swallowed, too; 49:20 → strait, lost, too; 49:21 → removing, fro, begotten; 49:22 → standard, shoulders, arms; 49:23 → nursing, queens, lick."
    ],
    [
      "Isaiah", 49, "49:24–26",
      "God will rescue captives from powerful oppressors and make all flesh know that he is Israel's Savior.",
      "Partial / ongoing",
      "Fulfilled against Babylon; universal recognition future",
      "Babylon's captives were released under Cyrus. The complete recognition of God by all humanity has not yet occurred. Cross-references: 49:24 → Matthew 12:29, Jeremiah 25:11; 49:25 → Galatians 4:26, Genesis 12:3; 49:26 → Revelation 14:20, Exodus 6:7. Concordances: 49:24 → lawful, captive, prey; 49:25 → contendeth, contend, captives; 49:26 → redeemer, oppress, drunken."
    ],
    [
      "Isaiah", 50, "50:1–3",
      "Israel was sent away because of sin, but God's power remains sufficient to redeem and deliver.",
      "Fulfilled",
      "Exile and deliverance fulfilled",
      "Judah's sins led to Babylonian exile, and God afterward brought the people back through Persia. Cross-references: 50:1 → Matthew 18:25, Deuteronomy 32:30; 50:2 → John 3:19, Genesis 18:14; 50:3 → Revelation 6:12, Exodus 10:21. Concordances: 50:1 → creditors, divorcement, bill; 50:2 → stinketh, shortened, dieth; 50:3 → blackness, clothe, covering."
    ],
    [
      "Isaiah", 50, "50:4–9",
      "The obedient servant will submit to beating, beard-plucking, shame and spitting but will be vindicated by God.",
      "Fulfilled",
      "Traditionally fulfilled in Christ's suffering and resurrection",
      "The Gospel accounts record Jesus being beaten, mocked and spit upon. His resurrection and exaltation vindicated him against his accusers. Cross-references: 50:4 → Matthew 11:28, Deuteronomy 18:17–18; 50:5 → Hebrews 5:8, Deuteronomy 18:17; 50:6 → John 18:22, Psalms 69:8; 50:7 → John 16:33, Psalms 89:21; 50:8 → Revelation 12:10, Exodus 22:9; 50:9 → Hebrews 1:11, Job 13:19. Concordances: 50:4 → wakeneth, learned, weary; 50:5 → rebellious, ear, opened; 50:6 → smiters, spitting, cheeks; 50:7 → flint, confounded, ashamed; 50:8 → justifieth, contend, adversary; 50:9 → moth, wax, condemn."
    ],
    [
      "Isaiah", 51, "51:1–3",
      "God will comfort Zion and transform its desolation into a condition like Eden.",
      "Partial / ongoing",
      "Post-exilic restoration fulfilled in part; complete renewal future",
      "Jerusalem was rebuilt after Babylon, but the Eden-like fullness is commonly understood as Messianic or eschatological. Cross-references: 51:1 → Matthew 5:6, Genesis 17:15; 51:2 → Romans 4:16, Genesis 12:1–2; 51:3 → 1 Peter 1:8, Psalms 102:13–14. Concordances: 51:1 → hole, hewn, digged; 51:2 → sarah, increased, alone; 51:3 → melody, eden, thanksgiving."
    ],
    [
      "Isaiah", 51, "51:4–6",
      "God's law and judgment will reach the nations; the present heavens and earth will pass away, but his salvation will endure.",
      "Partial / ongoing",
      "Gospel fulfillment underway; cosmic completion future",
      "The gospel has reached the nations. 2 Peter 3 and Revelation 21 describe the future passing of the present creation and arrival of a new order. Cross-references: 51:4 → Matthew 12:18, Exodus 19:6; 51:5 → Matthew 3:2, 1 Samuel 2:10; 51:6 → Matthew 24:35, Daniel 9:24. Concordances: 51:4 → proceed, ear, nation; 51:5 → isles, arms, arm; 51:6 → vanish, abolished, wax."
    ],
    [
      "Isaiah", 51, "51:9–11",
      "The LORD's redeemed will return to Zion with everlasting joy, and sorrow will flee away.",
      "Partial / ongoing",
      "Return from exile fulfilled; everlasting joy future",
      "Exiles returned to Jerusalem, but permanent freedom from sorrow corresponds with final redemption. Cross-references: 51:9 → Luke 1:51, Psalms 87:4; 51:10 → Exodus 14:21–22, Micah 7:15; 51:11 → 2 Corinthians 4:17, Jeremiah 30:18–19. Concordances: 51:9 → rahab, dragon, ancient; 51:10 → ransomed, depths, dried; 51:11 → obtain, singing, gladness."
    ],
    [
      "Isaiah", 51, "51:17–23",
      "Jerusalem's cup of judgment will be removed and given to the nations that oppressed it.",
      "Fulfilled",
      "Fulfilled against Babylon",
      "Jerusalem's captivity ended, while Babylon fell to Persia and lost its imperial power. Cross-references: 51:17 → Revelation 14:10, Deuteronomy 28:28; 51:18 → Acts 13:11, Jeremiah 10:20; 51:19 → 2 Corinthians 7:6, Psalms 69:20; 51:20 → Revelation 14:10, Jeremiah 14:16; 51:21 → Lamentations 3:15, Isaiah 29:9; 51:22 → Jeremiah 50:34, Ezekiel 39:29; 51:23 → Revelation 11:2, Joshua 10:24. Concordances: 51:17 → dregs, wrung, trembling; 51:18 → guide, taketh, none; 51:19 → sorry, desolation, comfort; 51:20 → bull, fainted, net; 51:21 → drunken, afflicted, wine; 51:22 → pleadeth, dregs, trembling; 51:23 → afflict, street, bow."
    ],
    [
      "Isaiah", 52, "52:1–6",
      "Zion will be released from captivity without paying a monetary ransom and will again know God's name.",
      "Fulfilled",
      "Fulfilled through Persian release; greater redemption in Christ",
      "Cyrus released the Jewish exiles without ransom. The passage also contributes to the New Testament's language of redemption. Cross-references: 52:1 → Romans 3:22, Jeremiah 31:23; 52:2 → Luke 4:18, Jeremiah 51:6; 52:3 → Romans 7:14, Jeremiah 15:13; 52:4 → John 15:25, Psalms 69:4; 52:5 → Romans 2:24, Exodus 3:7; 52:6 → Hebrews 6:14, Numbers 23:19. Concordances: 52:1 → beautiful, awake, henceforth; 52:2 → loose, shake, bands; 52:3 → nought, redeemed, sold; 52:4 → aforetime, assyrian, sojourn; 52:5 → blasphemed, howl, nought; 52:6 → doth, speak, know."
    ],
    [
      "Isaiah", 52, "52:7–12",
      "Messengers will announce good news, Zion's redemption and God's reign, and the exiles will depart in purity under divine protection.",
      "Fulfilled",
      "Return fulfilled; gospel application ongoing",
      "The exiles left Babylon. Romans 10:15 applies the beautiful-feet passage to gospel preaching, and 2 Corinthians 6:17 echoes the call to depart from uncleanness. Cross-references: 52:7 → Matthew 25:34, Psalms 96:10; 52:8 → 1 Corinthians 13:12, Psalms 102:22; 52:9 → Galatians 4:27, Psalms 96:11; 52:10 → Luke 3:6, Psalms 22:27; 52:11 → 2 Corinthians 6:17, Jeremiah 50:8; 52:12 → Exodus 12:33, Deuteronomy 20:4. Concordances: 52:7 → publisheth, reigneth, beautiful; 52:8 → watchmen, eye, lift; 52:9 → comforted, redeemed, waste; 52:10 → ends, arm, salvation; 52:11 → touch, clean, depart; 52:12 → rereward, flight, haste."
    ],
    [
      "Isaiah", 52, "52:13–15",
      "God's servant will be exalted after extreme disfigurement and will affect many nations and kings.",
      "Partial / ongoing",
      "Fulfilled in Christ's suffering and exaltation; worldwide effect ongoing",
      "Jesus was brutally mistreated, crucified, raised and exalted. Romans 15:21 quotes Isaiah 52:15 concerning people who had not previously heard. Cross-references: 52:13 → Matthew 28:18, Psalms 2:6; 52:14 → Mark 10:32, Psalms 22:6; 52:15 → Matthew 28:19, Psalms 72:9. Concordances: 52:13 → prudently, extolled, deal; 52:14 → visage, marred, astonied; 52:15 → mouths, sprinkle, consider."
    ],
    [
      "Isaiah", 53, "53:1–3",
      "The servant will be unbelieved, despised and rejected despite the revelation of God's arm.",
      "Fulfilled",
      "Fulfilled in Christ's rejection",
      "John 12:37–38 and Romans 10:16 quote Isaiah 53:1 concerning unbelief toward Jesus and the gospel. Cross-references: 53:1 → John 12:38, Romans 1:16; 53:2 → Mark 9:12, Jeremiah 23:5; 53:3 → Matthew 27:9, Deuteronomy 32:15. Concordances: 53:1 → report, revealed, arm; 53:2 → comeliness, form, grow; 53:3 → acquainted, esteemed, sorrows."
    ],
    [
      "Isaiah", 53, "53:4–6",
      "The servant will bear griefs, carry sorrows and be wounded for the sins of others, bringing healing through his suffering.",
      "Fulfilled",
      "Fulfilled in Christ's atoning suffering",
      "Matthew 8:16–17 applies verse 4 to Jesus' healing ministry. 1 Peter 2:24–25 applies the sin-bearing and healing language to Christ's death. Cross-references: 53:4 → Matthew 8:17, Psalms 69:8; 53:5 → Matthew 20:28, Genesis 3:15; 53:6 → James 5:20, Psalms 69:4. Concordances: 53:4 → griefs, esteem, stricken; 53:5 → chastisement, bruised, stripes; 53:6 → astray, sheep, gone."
    ],
    [
      "Isaiah", 53, "53:7–9",
      "The servant will remain silent under oppression, be cut off from the living, die without violence or deceit and be associated with the wicked and the rich in death.",
      "Fulfilled",
      "Fulfilled in Christ's trial, crucifixion and burial",
      "Jesus remained largely silent before his accusers, was crucified between criminals and was buried in the tomb of the wealthy Joseph of Arimathaea. Acts 8:32–35 identifies the servant as Jesus. Cross-references: 53:7 → Acts 8:32, Psalms 38:14–15; 53:8 → John 11:49, Daniel 9:26; 53:9 → 1 Corinthians 15:4, Hebrews 4:15. Concordances: 53:7 → shearers, openeth, dumb; 53:8 → stricken, transgression, prison; 53:9 → deceit, violence, grave."
    ],
    [
      "Isaiah", 53, "53:10–12",
      "After making his soul an offering for sin, the servant will see his seed, prolong his days, justify many, be exalted and intercede for transgressors.",
      "Fulfilled",
      "Fulfilled in Christ's resurrection, exaltation and intercession",
      "Christ rose after offering himself for sin, brings justification to many and intercedes for believers. Luke 22:37 applies the statement that he was numbered with transgressors to Jesus. Cross-references: 53:10 → Luke 1:33, Psalms 16:9; 53:11 → Matthew 20:28, Daniel 9:24; 53:12 → Matthew 12:28, Genesis 3:15. Concordances: 53:10 → bruise, prolong, grief; 53:11 → justify, travail, satisfied; 53:12 → intercession, transgressors, divide."
    ],
    [
      "Isaiah", 54, "54:1–3",
      "The formerly barren woman will have many children and expand beyond her former boundaries.",
      "Partial / ongoing",
      "Applied to the new-covenant people of God",
      "Galatians 4:26–31 quotes Isaiah 54:1 and applies it to the free Jerusalem and the children of promise. Cross-references: 54:1 → Galatians 4:27, Zephaniah 3:14; 54:2 → Jeremiah 10:20, Micah 7:11; 54:3 → Romans 9:25, Genesis 28:14. Concordances: 54:1 → aloud, barren, singing; 54:2 → lengthen, stakes, enlarge; 54:3 → inhabited, inherit, gentiles."
    ],
    [
      "Isaiah", 54, "54:4–10",
      "God will restore Zion like a forsaken wife and establish an enduring covenant of peace and mercy.",
      "Partial / ongoing",
      "Post-exilic and new-covenant fulfillment inaugurated",
      "Israel returned from exile, and Christian interpretation associates the enduring peace covenant with salvation in Christ. Complete national application remains disputed. Cross-references: 54:4 → 1 Peter 2:6, Jeremiah 31:19; 54:5 → Luke 1:32, Joshua 3:11; 54:6 → Matthew 11:28, Jeremiah 30:17; 54:7 → Matthew 23:37, Deuteronomy 30:3; 54:8 → 2 Thessalonians 2:16, Jeremiah 31:3; 54:9 → Hebrews 6:16, Genesis 8:21; 54:10 → Matthew 5:18, 2 Samuel 23:5. Concordances: 54:4 → widowhood, confounded, forget; 54:5 → redeemer, maker, husband; 54:6 → refused, grieved, youth; 54:7 → moment, mercies, forsaken; 54:8 → redeemer, moment, kindness; 54:9 → rebuke, noah, sworn; 54:10 → kindness, hills, removed."
    ],
    [
      "Isaiah", 54, "54:11–17",
      "Afflicted Zion will be beautifully rebuilt, its children taught by God and its enemies ultimately unable to prevail.",
      "Partial / ongoing",
      "Restoration and spiritual fulfillment inaugurated; complete security future",
      "Jerusalem was rebuilt. John 6:45 quotes “they shall be all taught of God.” God's people still experience persecution, so total security remains future. Cross-references: 54:11 → John 16:20, Exodus 3:7; 54:12 → Revelation 21:12, Ezekiel 48:31; 54:13 → Luke 24:45, Jeremiah 31:34; 54:14 → 2 Peter 3:13, Jeremiah 23:3; 54:15 → Revelation 16:14, Ezekiel 38:8; 54:16 → John 19:11, Exodus 9:16; 54:17 → Matthew 16:18, Job 42:7. Concordances: 54:11 → sapphires, tossed, colours; 54:12 → agates, carbuncles, windows; 54:13 → taught, peace, great; 54:14 → oppression, terror, established; 54:15 → sake, gather, whosoever; 54:16 → waster, smith, bloweth; 54:17 → weapon, condemn, heritage."
    ],
    [
      "Isaiah", 55, "55:1–5",
      "God will freely provide life, establish the sure mercies of David and draw nations that did not previously know Israel.",
      "Partial / ongoing",
      "Fulfilled in Christ and the Gentile mission",
      "Acts 13:34 applies the sure mercies of David to Christ's resurrection. The gospel continues to draw nations to David's Messianic heir. Cross-references: 55:1 → John 7:37, Hosea 14:4; 55:2 → Matthew 15:9, Deuteronomy 11:13; 55:3 → Matthew 11:28, Genesis 17:7; 55:4 → Matthew 2:6, Psalms 2:6; 55:5 → Luke 24:26, Genesis 49:10. Concordances: 55:1 → ho, thirsteth, price; 55:2 → satisfieth, spend, fatness; 55:3 → incline, sure, mercies; 55:4 → commander, leader, witness; 55:5 → glorified, run, knowest."
    ],
    [
      "Isaiah", 55, "55:6–7",
      "Those who seek and forsake wickedness will receive abundant mercy and pardon.",
      "Conditional",
      "Ongoing gospel and repentance promise",
      "The promise is fulfilled whenever sinners genuinely turn to God for forgiveness. Cross-references: 55:6 → Matthew 7:7, 1 Chronicles 28:9; 55:7 → Matthew 9:13, 2 Chronicles 7:14. Concordances: 55:6 → call, near, while; 55:7 → unrighteous, pardon, abundantly."
    ],
    [
      "Isaiah", 55, "55:10–13",
      "God's word will accomplish its purpose, and the restored people will go out with joy as creation is poetically renewed.",
      "Partial / ongoing",
      "Return fulfilled; complete creation renewal future",
      "God's promise brought the exiles home. The gospel continues to accomplish God's saving purpose, while the universal transformation of creation awaits completion. Cross-references: 55:10 → 2 Corinthians 9:9, 1 Samuel 23:4; 55:11 → Matthew 24:35, Jeremiah 1:11–13; 55:12 → Luke 15:10, 1 Chronicles 16:32; 55:13 → 1 Corinthians 6:9, Jeremiah 13:11. Concordances: 55:10 → eater, watereth, returneth; 55:11 → whereto, accomplish, void; 55:12 → clap, singing, hills; 55:13 → brier, myrtle, thorn."
    ],
    [
      "Isaiah", 56, "56:1–8",
      "God's salvation will include faithful foreigners and eunuchs, and his house will become a house of prayer for all peoples.",
      "Partial / ongoing",
      "Fulfilled through Gentile inclusion; complete gathering ongoing",
      "Acts 8 records an Ethiopian eunuch receiving the gospel. Jesus quotes the house-of-prayer statement in Matthew 21:13, and Gentiles are included in the church. Cross-references: 56:1 → Matthew 3:2, Hosea 12:7; 56:2 → Luke 12:43, Jeremiah 17:21; 56:3 → Acts 13:47, Jeremiah 39:16; 56:4 → Hebrews 6:17, 2 Samuel 23:5; 56:5 → Matthew 16:18, 1 Samuel 1:8; 56:6 → Romans 8:28, Jeremiah 50:5; 56:7 → Matthew 21:13, Psalms 2:6; 56:8 → John 10:16, Genesis 49:10. Concordances: 56:1 → justice, revealed, salvation; 56:2 → polluting, layeth, doing; 56:3 → eunuch, separated, joined; 56:4 → eunuchs, sabbaths, please; 56:5 → walls, everlasting, better; 56:6 → polluting, join, keepeth; 56:7 → joyful, accepted, sacrifices; 56:8 → outcasts, gathereth, others."
    ],
    [
      "Isaiah", 56, "56:9–12",
      "Blind and selfish watchmen will leave the flock exposed to devouring enemies.",
      "Fulfilled",
      "Fulfilled through judgment on corrupt leadership",
      "Judah's negligent leaders failed to warn or protect the nation, contributing to conquest and exile. Cross-references: 56:9 → Revelation 19:17, Deuteronomy 28:26; 56:10 → Mark 13:34, Jeremiah 6:13; 56:11 → Matthew 13:14, 1 Samuel 2:29; 56:12 → Matthew 24:49, Amos 4:1. Concordances: 56:9 → forest, devour, beasts; 56:10 → bark, loving, sleeping; 56:11 → greedy, quarter, dogs; 56:12 → abundant, fetch, ourselves."
    ],
    [
      "Isaiah", 57, "57:3–13",
      "Idolaters will be exposed and judged, while those who trust God will inherit the land and his holy mountain.",
      "Conditional",
      "Judgment and restoration historically demonstrated",
      "Idolatrous Judah suffered exile, while a remnant returned to Jerusalem and restored worship. Cross-references: 57:3 → Matthew 3:7, Genesis 3:15; 57:4 → Matthew 13:38, Exodus 9:17; 57:5 → Revelation 17:1, Jeremiah 3:13; 57:6 → Deuteronomy 32:37, Jeremiah 9:9; 57:7 → Ezekiel 6:13, Jeremiah 2:20; 57:8 → Ezekiel 8:8, Ezekiel 16:25; 57:9 → Colossians 2:18, Daniel 11:36; 57:10 → Romans 7:9, Jeremiah 2:36; 57:11 → Matthew 25:25, Jeremiah 42:20; 57:12 → Matthew 23:5, Micah 3:2; 57:13 → Psalms 1:4, Ezekiel 20:40. Concordances: 57:3 → sorceress, adulterer, whore; 57:4 → sport, falsehood, wide; 57:5 → enflaming, clifts, slaying; 57:6 → smooth, stream, comfort; 57:7 → lofty, wentest, bed; 57:8 → lovedst, enlarged, sawest; 57:9 → perfumes, debase, wentest; 57:10 → wearied, saidst, greatness; 57:11 → fearest, lied, held; 57:12 → profit, declare, works; 57:13 → criest, companies, putteth."
    ],
    [
      "Isaiah", 57, "57:14–19",
      "God will revive the humble and contrite, heal the repentant and create peace for those far and near.",
      "Partial / ongoing",
      "Fulfilled in restoration and the gospel",
      "Ephesians 2:13–17 echoes peace to those far and near in describing reconciliation through Christ. Cross-references: 57:14 → Luke 3:5, Jeremiah 18:15; 57:15 → Matthew 5:3, Exodus 40:34–35; 57:16 → Hebrews 12:9, Genesis 6:3; 57:17 → Colossians 3:5, Jeremiah 6:13; 57:18 → Romans 5:20, Jeremiah 30:17; 57:19 → Mark 16:15, Jeremiah 30:17. Concordances: 57:14 → stumblingblock, prepare, cast; 57:15 → eternity, inhabiteth, contrite; 57:16 → contend, wroth, always; 57:17 → frowardly, covetousness, wroth; 57:18 → comforts, mourners, heal; 57:19 → create, heal, lips."
    ],
    [
      "Isaiah", 57, "57:20–21",
      "The wicked will remain restless like the troubled sea and will have no true peace.",
      "Ongoing",
      "Continuing moral and judicial condition",
      "The statement describes the continuing absence of reconciliation and lasting peace among those who remain opposed to God. Cross-references: 57:20 → Jude 1:12, Jeremiah 49:23; 57:21 → Romans 3:16, 2 Kings 9:22. Concordances: 57:20 → dirt, mire, troubled; 57:21 → wicked, peace, saith."
    ],
    [
      "Isaiah", 58, "58:6–12",
      "If the people practice genuine justice and mercy, God will bring light, healing, guidance and restoration of ruined places.",
      "Conditional",
      "Conditionally fulfilled",
      "Post-exilic restoration and later reforms demonstrate the promise, although Israel never maintained perfect national obedience. Cross-references: 58:6 → 1 Timothy 6:1, Jeremiah 34:8; 58:7 → Matthew 25:35, Daniel 4:27; 58:8 → Matthew 13:15, Exodus 14:19; 58:9 → Matthew 7:7, Jeremiah 29:12; 58:10 → Luke 18:22, Deuteronomy 15:4; 58:11 → John 16:13, Deuteronomy 15:4; 58:12 → Jeremiah 31:38, Ezekiel 36:4. Concordances: 58:6 → undo, burdens, loose; 58:7 → hungry, seest, naked; 58:8 → rereward, health, speedily; 58:9 → putting, finger, yoke; 58:10 → obscurity, satisfy, noon; 58:11 → satisfy, drought, watered; 58:12 → repairer, restorer, breach."
    ],
    [
      "Isaiah", 58, "58:13–14",
      "Those who honor God's Sabbath rather than pursuing selfish interests will delight in God and receive the heritage of Jacob.",
      "Conditional",
      "Conditional covenant promise",
      "The promise was directed to covenant Israel and connected Sabbath faithfulness with enjoyment of the land and covenant inheritance. Cross-references: 58:13 → Revelation 1:10, Jeremiah 17:21; 58:14 → Matthew 24:35, Deuteronomy 33:29. Concordances: 58:13 → finding, honourable, doing; 58:14 → ride, heritage, delight."
    ],
    [
      "Isaiah", 59, "59:15–20",
      "God will intervene as a warrior, repay his enemies and send the Redeemer to Zion and to those who turn from transgression.",
      "Partial / ongoing",
      "Redeemer fulfilled in Christ; complete judgment and Israel's restoration future",
      "Romans 11:26–27 quotes this passage in discussing the Deliverer from Zion and the removal of Israel's sins. Cross-references: 59:15 → Romans 8:36, Jeremiah 29:26; 59:16 → Mark 6:6, Genesis 18:23; 59:17 → John 2:17, Deuteronomy 32:35; 59:18 → Matthew 16:27, Deuteronomy 32:41; 59:19 → 2 Thessalonians 2:8, Psalms 22:27; 59:20 → Acts 2:36, Deuteronomy 30:1. Concordances: 59:15 → departeth, faileth, displeased; 59:16 → intercessor, sustained, wondered; 59:17 → clad, cloak, helmet; 59:18 → accordingly, repay, islands; 59:19 → standard, rising, flood; 59:20 → redeemer, transgression, zion."
    ],
    [
      "Isaiah", 59, "59:21",
      "God's Spirit and words will remain with his covenant people and their descendants.",
      "Ongoing",
      "New-covenant fulfillment inaugurated",
      "The Spirit and divine word remain among God's people. Christian interpretation associates the promise with the enduring new covenant. Cross-references: 59:21 → John 1:33, Jeremiah 1:9. Concordances: 59:21 → henceforth, depart, seed."
    ],
    [
      "Isaiah", 60, "60:1–3",
      "God's glory will rise upon Zion, and Gentiles and kings will come to its light.",
      "Partial / ongoing",
      "Fulfilled through Christ and the Gentile mission; complete scope future",
      "Christ, Israel's Messiah, became light to the nations, and people from many nations have come to him. Cross-references: 60:1 → Matthew 4:16, Ezekiel 43:4; 60:2 → Acts 17:30, Habakkuk 3:3; 60:3 → Matthew 2:1, Genesis 49:10. Concordances: 60:1 → shine, risen, arise; 60:2 → gross, cover, darkness; 60:3 → brightness, rising, gentiles."
    ],
    [
      "Isaiah", 60, "60:4–9",
      "Zion's dispersed children will return, and the wealth of nations will be brought in honor of God.",
      "Partial / ongoing",
      "Post-exilic and gospel fulfillment inaugurated",
      "Exiles returned with Persian support. The gathering of nations and their treasures is echoed in Revelation 21:24–26. Cross-references: 60:4 → Matthew 8:11, John 4:35; 60:5 → Matthew 25:16, Deuteronomy 33:19; 60:6 → Romans 15:9, Genesis 25:13; 60:7 → Romans 12:1, Genesis 25:13; 60:8 → Luke 13:29, Genesis 8:8; 60:9 → Luke 2:32, Genesis 9:27. Concordances: 60:4 → nursed, lift, gather; 60:5 → converted, enlarged, flow; 60:6 → dromedaries, praises, ephah; 60:7 → acceptance, nebaioth, kedar; 60:8 → doves, fly, windows; 60:9 → tarshish, isles, ships."
    ],
    [
      "Isaiah", 60, "60:10–18",
      "Foreigners will rebuild Zion, former enemies will bow, prosperity will replace abandonment and violence will cease.",
      "Partial / ongoing",
      "Historically fulfilled in part; complete peace future",
      "Persian rulers and resources assisted Jerusalem's rebuilding. Permanent freedom from violence has not yet been achieved. Cross-references: 60:10 → Revelation 21:24, Zechariah 6:15; 60:11 → Revelation 21:25, Psalms 149:8; 60:12 → Matthew 21:44, Psalms 2:12; 60:13 → Hosea 14:6, 1 Chronicles 28:2; 60:14 → Hebrews 12:22, Jeremiah 16:19; 60:15 → Revelation 11:2, Jeremiah 30:17; 60:16 → Ezekiel 34:30, Isaiah 43:3; 60:17 → Hebrews 11:40, Psalms 72:3; 60:18 → Revelation 19:1, 2 Samuel 7:10. Concordances: 60:10 → walls, favour, strangers; 60:11 → forces, continually, shut; 60:12 → wasted, utterly, perish; 60:13 → beautify, pine, box; 60:14 → bending, soles, afflicted; 60:15 → excellency, whereas, eternal; 60:16 → breast, suck, redeemer; 60:17 → exactors, officers, iron; 60:18 → wasting, borders, violence."
    ],
    [
      "Isaiah", 60, "60:19–22",
      "God will become Zion's everlasting light, mourning will end and the righteous people will possess the land.",
      "Future",
      "Final fulfillment future",
      "Revelation 21:23 and 22:5 echo the promise that God's glory replaces the need for ordinary lights in the final holy city. Cross-references: 60:19 → Luke 2:32, Zechariah 2:5; 60:20 → Revelation 7:15, Amos 8:9; 60:21 → Matthew 5:5, 2 Samuel 7:10; 60:22 → Matthew 13:31, Daniel 2:35. Concordances: 60:19 → brightness, moon, everlasting; 60:20 → withdraw, ended, itself; 60:21 → planting, branch, glorified; 60:22 → hasten, small, nation."
    ],
    [
      "Isaiah", 61, "61:1–2a — the acceptable year",
      "The Spirit-anointed one will preach good tidings, heal the brokenhearted, proclaim liberty and announce the acceptable year of the LORD.",
      "Fulfilled",
      "Fulfilled in Christ's ministry",
      "Jesus reads this passage in Luke 4:16–21 and declares, “This day is this scripture fulfilled in your ears.”. Cross-references: 61:1 → Matthew 5:3, Psalms 2:6; 61:2 → Matthew 5:4, Psalms 110:5. Concordances: 61:1 → brokenhearted, opening, meek; 61:2 → proclaim, acceptable, vengeance."
    ],
    [
      "Isaiah", 61, "61:2b — the day of vengeance",
      "The anointed one will also announce the day of God's vengeance.",
      "Future",
      "Separated from the first-coming fulfillment by many Christian interpreters",
      "Jesus stopped his synagogue reading before this clause. Many Christians therefore associate the vengeance portion with his future return and judgment. Cross-references: 61:2 → Matthew 5:4, Psalms 110:5. Concordances: 61:2 → proclaim, acceptable, vengeance."
    ],
    [
      "Isaiah", 61, "61:3–11",
      "Zion's mourners will receive beauty and joy, rebuild ruins, serve as God's priests and display righteousness before the nations.",
      "Partial / ongoing",
      "Post-exilic and gospel fulfillment inaugurated; complete restoration future",
      "Jerusalem was rebuilt, and 1 Peter 2:5–9 describes believers as a holy and royal priesthood. Full worldwide righteousness remains future. Cross-references: 61:3 → Matthew 7:17, Psalms 45:7; 61:4 → Ezekiel 36:23, Amos 9:14; 61:5 → Ephesians 2:12, Isaiah 14:1–2; 61:6 → Acts 11:28, Exodus 19:6; 61:7 → Matthew 25:46, 2 Kings 2:9; 61:8 → Matthew 23:13, Genesis 17:7; 61:9 → Acts 3:26, Genesis 22:18; 61:10 → Luke 1:46, Psalms 132:16; 61:11 → Mark 4:26, Psalms 72:3. Concordances: 61:3 → planting, heaviness, appoint; 61:4 → wastes, desolations, repair; 61:5 → plowmen, vinedressers, alien; 61:6 → boast, ministers, named; 61:7 → double, confusion, everlasting; 61:8 → robbery, direct, hate; 61:9 → offspring, acknowledge, gentiles; 61:10 → decketh, adorneth, ornaments; 61:11 → bud, spring, sown."
    ],
    [
      "Isaiah", 62, "62:1–5",
      "Zion will receive a new name, become a crown of glory and be called married rather than forsaken.",
      "Partial / ongoing",
      "Restoration fulfilled in part; ultimate covenant joy future",
      "Jerusalem was restored after exile. The marriage imagery is also associated with God's final covenant joy over his people. Cross-references: 62:1 → Luke 2:30, Psalms 102:13; 62:2 → Acts 9:15, Genesis 17:5; 62:3 → 1 Thessalonians 2:19, Zechariah 9:16; 62:4 → John 3:29, Deuteronomy 30:9; 62:5 → Hebrews 12:2, Jeremiah 32:41. Concordances: 62:1 → lamp, burneth, brightness; 62:2 → gentiles, new, righteousness; 62:3 → diadem, royal, crown; 62:4 → termed, beulah, hephzibah; 62:5 → marrieth, bride, rejoiceth."
    ],
    [
      "Isaiah", 62, "62:6–9",
      "Jerusalem will be established as praise in the earth, and enemies will no longer consume its grain and wine.",
      "Partial / ongoing",
      "Historically fulfilled in periods; permanent security future",
      "The restored community again enjoyed its produce, but later invasions show that the absolute condition has not yet been permanently realized. Cross-references: 62:6 → Ephesians 4:11, Genesis 32:12; 62:7 → Revelation 11:15, Jeremiah 33:9; 62:8 → Leviticus 26:16, Deuteronomy 28:30–31; 62:9 → Jeremiah 31:5, Deuteronomy 12:7. Concordances: 62:6 → watchmen, mention, silence; 62:7 → establish, till, praise; 62:8 → laboured, sworn, arm; 62:9 → courts, holiness, praise."
    ],
    [
      "Isaiah", 62, "62:10–12",
      "A highway will be prepared, salvation will come with reward and Zion will be called redeemed and no longer forsaken.",
      "Partial / ongoing",
      "Fulfilled in restoration and Christ; complete manifestation future",
      "The exiles returned, and Revelation 22:12 echoes the coming figure whose reward is with him. Cross-references: 62:10 → Matthew 22:9, Exodus 17:15; 62:11 → Matthew 21:5, Zechariah 9:9; 62:12 → Matthew 16:18, Deuteronomy 7:6. Concordances: 62:10 → highway, standard, prepare; 62:11 → proclaimed, reward, zion; 62:12 → redeemed, forsaken, sought."
    ],
    [
      "Isaiah", 63, "63:1–6",
      "The divine warrior will come from Edom with garments stained from executing vengeance upon the nations.",
      "Future",
      "Historical enemy judgment foreshadowed; final fulfillment future",
      "Edom was judged historically, but Revelation 19:13–15 echoes the winepress imagery in portraying Christ's final judgment of rebellious nations. Cross-references: 63:1 → John 10:28, Genesis 49:11; 63:2 → Revelation 19:13, Revelation 19:15; 63:3 → Revelation 14:19, Genesis 49:11; 63:4 → Luke 21:22, Jeremiah 50:15; 63:5 → John 16:32, Hosea 1:7; 63:6 → Revelation 14:10, Psalms 75:8. Concordances: 63:1 → travelling, dyed, bozrah; 63:2 → winefat, treadeth, apparel; 63:3 → trample, stain, winepress; 63:4 → vengeance, redeemed, year; 63:5 → upheld, uphold, wondered; 63:6 → drunk, tread, fury."
    ],
    [
      "Isaiah", 65, "65:1–7",
      "God will be found by people who had not sought him, while persistently rebellious and idolatrous people will receive judgment.",
      "Fulfilled",
      "Applied to Gentile inclusion and Israel's unbelief",
      "Romans 10:20–21 quotes these verses concerning Gentiles finding God and God's continued appeal to disobedient Israel. Cross-references: 65:1 → John 1:29, Psalms 22:27; 65:2 → Matthew 23:37, Deuteronomy 31:27; 65:3 → Matthew 23:32, Deuteronomy 32:16; 65:4 → Matthew 8:28, Ezekiel 4:14; 65:5 → James 4:6, Deuteronomy 32:20; 65:6 → Revelation 20:12, Deuteronomy 32:34; 65:7 → Matthew 23:31, Leviticus 26:39. Concordances: 65:1 → asked, sought, nation; 65:2 → rebellious, walketh, thoughts; 65:3 → provoketh, sacrificeth, brick; 65:4 → monuments, broth, graves; 65:5 → holier, nose, burneth; 65:6 → recompense, silence, bosom; 65:7 → blasphemed, bosom, former."
    ],
    [
      "Isaiah", 65, "65:8–16",
      "God will preserve a faithful remnant to inherit the land, while those who forsake him will face the sword and shame.",
      "Partial / ongoing",
      "Historically fulfilled with final implications",
      "A remnant returned after exile, while apostate portions of the nation suffered conquest. The servant-versus-rebel distinction continues into final judgment. Cross-references: 65:8 → Matthew 24:22, Genesis 18:26; 65:9 → Matthew 24:22, Jeremiah 31:36; 65:10 → Jeremiah 29:13, Ezekiel 34:13; 65:11 → Hebrews 12:22, Deuteronomy 29:24; 65:12 → Matthew 21:34, Leviticus 26:25; 65:13 → Luke 14:23, Daniel 12:2; 65:14 → Matthew 8:12, Jeremiah 31:7; 65:15 → Matthew 21:41, Jeremiah 29:22; 65:16 → Romans 14:11, Psalms 72:17. Concordances: 65:8 → cluster, sakes, blessing; 65:9 → inheritor, elect, inherit; 65:10 → achor, sharon, fold; 65:11 → furnish, troop, forget; 65:12 → delighted, slaughter, choose; 65:13 → thirsty, hungry, ashamed; 65:14 → vexation, howl, sorrow; 65:15 → curse, leave, slay; 65:16 → blesseth, sweareth, troubles."
    ],
    [
      "Isaiah", 65, "65:17–19",
      "God will create new heavens and a new earth, and Jerusalem will become a place of joy without weeping.",
      "Future",
      "Final fulfillment future",
      "2 Peter 3:13 and Revelation 21:1–4 use this promise in describing the final renewed creation. Cross-references: 65:17 → 2 Peter 3:13, Jeremiah 3:16; 65:18 → Revelation 11:15, Psalms 96:10; 65:19 → Revelation 7:17, Jeremiah 31:12. Concordances: 65:17 → create, former, remembered; 65:18 → create, rejoicing, glad; 65:19 → crying, weeping, joy."
    ],
    [
      "Isaiah", 65, "65:20–25",
      "God's people will enjoy extraordinary longevity, fruitful labor, answered prayer and peace throughout creation.",
      "Future",
      "Future fulfillment; millennial and new-earth interpretations differ",
      "These conditions are not presently universal. Some interpret them as a future millennial kingdom before the final state, while others read them as figurative descriptions of the new creation. Cross-references: 65:20 → Romans 2:5, Deuteronomy 4:40; 65:21 → Leviticus 25:19, Deuteronomy 28:30; 65:22 → Revelation 20:3, Genesis 5:5; 65:23 → Acts 2:39, Genesis 12:2; 65:24 → Mark 11:24, 2 Kings 19:20; 65:25 → Romans 16:20, Genesis 3:14. Concordances: 65:20 → infant, accursed, sinner; 65:21 → inhabit, plant, vineyards; 65:22 → inhabit, enjoy, elect; 65:23 → offspring, labour, vain; 65:24 → speaking, answer, call; 65:25 → wolf, straw, serpent."
    ],
    [
      "Isaiah", 66, "66:3–6",
      "Hypocritical worshippers who reject God's word will experience recompense and a voice of judgment from the temple.",
      "Fulfilled",
      "Historically fulfilled with final implications",
      "Jerusalem and its corrupt worship system suffered destruction. The passage also establishes the principle of judgment upon hypocritical religion. Cross-references: 66:3 → Amos 5:21, Haggai 2:14; 66:4 → Matthew 22:2, 1 Kings 22:19; 66:5 → Matthew 5:10, 1 Kings 21:29; 66:6 → Joel 3:7, Amos 1:2. Concordances: 66:3 → sacrificeth, idol, delighteth; 66:4 → delusions, fears, delighted; 66:5 → tremble, glorified, appear; 66:6 → rendereth, recompence, noise."
    ],
    [
      "Isaiah", 66, "66:7–9",
      "Zion will bring forth children with extraordinary suddenness, as though a nation were born in one day.",
      "Disputed",
      "Return, church and future-national interpretations proposed",
      "The sudden restoration from exile supplies one possible fulfillment. Others apply the passage to the rapid birth of the church or to a future restoration of Israel. Cross-references: 66:7 → Galatians 4:26, Revelation 12:1; 66:8 → 1 Corinthians 2:9, Acts 2:41; 66:9 → Genesis 18:14, Isaiah 37:3. Concordances: 66:7 → travailed, pain, child; 66:8 → travailed, once, soon; 66:9 → birth, womb, shut."
    ],
    [
      "Isaiah", 66, "66:10–14",
      "Those who love Jerusalem will rejoice as God comforts and prospers Zion, while his enemies experience indignation.",
      "Partial / ongoing",
      "Restoration fulfilled in part; complete comfort future",
      "Jerusalem's restoration brought joy to the returned exiles, but the permanent prosperity and complete removal of enemies remain unrealized. Cross-references: 66:10 → John 16:20, Deuteronomy 32:43; 66:11 → 1 Peter 2:2, Joel 3:18; 66:12 → Psalms 72:3, Isaiah 9:7; 66:13 → 2 Corinthians 1:4, Psalms 137:6; 66:14 → John 16:22, Ezekiel 37:1. Concordances: 66:10 → mourn, glad, joy; 66:11 → consolations, delighted, suck; 66:12 → dandled, extend, flowing; 66:13 → comforteth, comforted, comfort; 66:14 → flourish, herb, indignation."
    ],
    [
      "Isaiah", 66, "66:15–21",
      "God will come with fire to judge all flesh, gather the nations to see his glory and send survivors to proclaim him among distant peoples.",
      "Partial / ongoing",
      "Gentile mission inaugurated; universal judgment future",
      "The gospel has been carried to distant nations, but the coming with fire and comprehensive judgment of all flesh remain future. Cross-references: 66:15 → Matthew 22:7, Psalms 50:3; 66:16 → Revelation 19:11, Ezekiel 28:18; 66:17 → Leviticus 11:2, Deuteronomy 14:3; 66:18 → Romans 15:8, Deuteronomy 31:21; 66:19 → Matthew 7:11, Psalms 72:10; 66:20 → 1 Peter 2:5, Zephaniah 3:10; 66:21 → Hebrews 7:12, Exodus 19:6. Concordances: 66:15 → flames, whirlwind, render; 66:16 → plead, slain, flesh; 66:17 → mouse, gardens, purify; 66:18 → tongues, thoughts, gather; 66:19 → pul, lud, javan; 66:20 → litters, mules, swift; 66:21 → levites, priests, take."
    ],
    [
      "Isaiah", 66, "66:22–24",
      "In the new heavens and new earth, all flesh will worship before God, while the final state of unrepentant rebels remains a perpetual warning.",
      "Future",
      "Final fulfillment future",
      "Revelation 21–22 describes the new creation and universal worship. Jesus echoes the undying-worm and unquenched-fire language in Mark 9:43–48. Cross-references: 66:22 → Matthew 28:20, Jeremiah 33:20–21; 66:23 → John 4:23, Psalms 22:28; 66:24 → Matthew 3:12, Ezekiel 39:9. Concordances: 66:22 → remain, heavens, new; 66:23 → moon, worship, sabbath; 66:24 → abhorring, worm, quenched."
    ]
  ];
  /*
   * Add Isaiah rows to the existing data.
   */
  data.push(...pack5Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order through Isaiah.
   */
  const pack5BookOrder = [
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
    "Isaiah"
  ];
  const pack5ChapterCounts = {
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
    "Isaiah": 66
  };
  /*
   * Add rows for Isaiah chapters with no separately catalogued
   * predictive oracle. This principally covers narrative or
   * prayer chapters such as Isaiah 36 and 64.
   */
  for (let chapter = 1; chapter <= 66; chapter++) {
    const chapterHasEntry = data.some(row =>
      row.book === "Isaiah" &&
      Number(row.chapter) === chapter
    );
    if (!chapterHasEntry) {
      let explanation =
        "No new explicit predictive oracle is separately " +
        "catalogued in this chapter under the stated method.";
      if (chapter === 36) {
        explanation =
          "This chapter records the Assyrian challenge against " +
          "Jerusalem. Rabshakeh's claims are enemy propaganda, " +
          "not accepted as divine prophecy.";
      }
      if (chapter === 64) {
        explanation =
          "This chapter is primarily a prayer asking God to " +
          "intervene, forgive and restore. Requests and poetic " +
          "expectations are not catalogued as separate predictive " +
          "oracles under the stated method.";
      }
      data.push({
        book: "Isaiah",
        chapter,
        passage: "—",
        prophecy: "No new explicit predictive prophecy.",
        category: "No explicit prophecy",
        status: "—",
        fulfillment: explanation
      });
    }
  }
  /*
   * Ensure the Future category has a visible badge style.
   */
  if (!document.getElementById("pack5FutureStyle")) {
    const futureStyle = document.createElement("style");
    futureStyle.id = "pack5FutureStyle";
    futureStyle.textContent = `
      .badge.future {
        color: #7c2d12;
        background: #ffedd5;
      }
    `;
    document.head.appendChild(futureStyle);
  }
  /*
   * Preserve all available status badge classes.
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
   * Rebuild the category menu.
   */
  const previouslySelectedCategory = categoryFilter.value;
  const pack5CategoryOrder = [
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
  pack5CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previouslySelectedCategory &&
    pack5CategoryOrder.includes(previouslySelectedCategory)
  ) {
    categoryFilter.value = previouslySelectedCategory;
  }
  /*
   * Replace the Pack 4 Book filter.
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
    pack5BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (pack5BookOrder.includes(previouslySelectedBook)) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild the chapter menu according to the selected book.
   */
  function rebuildPack5ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack5ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack5ChapterCounts));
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
  rebuildPack5ChapterFilter();
  /*
   * Canonical sorting through Isaiah.
   */
  compareRows = function(a, b) {
    const bookA = pack5BookOrder.indexOf(a.book);
    const bookB = pack5BookOrder.indexOf(b.book);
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
   * Filtering through Isaiah.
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
      rebuildPack5ChapterFilter();
      renderTable();
    }
  );
  /*
   * Extend Reset to include Isaiah.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack5ChapterFilter();
    renderTable();
  });
  /*
   * Replace the previous CSV button so only one download occurs.
   */
  const currentExportButton =
    document.getElementById("exportButton");
  const replacementExportButton =
    currentExportButton.cloneNode(true);
  currentExportButton.parentNode.replaceChild(
    replacementExportButton,
    currentExportButton
  );
  function pack5CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack5CSV() {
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
          row.map(pack5CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-isaiah.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack5CSV
  );
  /*
   * Update page title and subtitle.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Isaiah",
    "Books 1–23: Genesis through Isaiah — " +
      "book-by-book and chapter-by-chapter"
  );
  /*
   * Add an Isaiah interpretation note once.
   */
  const notice = document.querySelector(".notice");
  if (
    notice &&
    !document.getElementById("isaiahInterpretationNote")
  ) {
    const note = document.createElement("div");
    note.id = "isaiahInterpretationNote";
    note.style.marginTop = "10px";
    note.innerHTML =
      "<strong>Isaiah note:</strong> Closely connected verses " +
      "are grouped as prophetic units. Passages may have an " +
      "immediate historical fulfillment, a New Testament " +
      "Messianic application and a future completion. Where " +
      "those interpretations differ, the entry is marked " +
      "<em>partial</em>, <em>future</em> or <em>disputed</em>.";
    notice.appendChild(note);
  }
  renderTable();
})();
