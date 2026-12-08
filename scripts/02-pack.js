
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 2: Exodus through Deuteronomy
   *
   * Row format:
   * [
   *   book,
   *   chapter,
   *   passage,
   *   prophecy,
   *   category,
   *   status,
   *   fulfillment
   * ]
   */
  const pack2Rows = [
    [
      "Exodus", 3, "3:7–10",
      "God will deliver Israel from Egyptian oppression and bring the nation into the land of the Canaanites and neighboring peoples.",
      "Fulfilled",
      "Fulfilled historically",
      "Israel is delivered in Exodus 12–14. Entry into Canaan is recorded in Joshua. Cross-references: 3:7 → Hebrews 4:15, 1 Samuel 9:16; 3:8 → John 6:38, Genesis 13:14; 3:9 → 2 Kings 20:5, Jeremiah 50:33; 3:10 → Acts 7:34, Judges 6:14. Concordances: 3:7 → taskmasters, sorrows, reason; 3:8 → flowing, hivites, perizzites; 3:9 → oppress, oppression, egyptians; 3:10 → mayest, send, pharaoh."
    ],
    [
      "Exodus", 3, "3:12",
      "After Moses brings Israel out of Egypt, the people will serve God upon this mountain.",
      "Fulfilled",
      "Fulfilled",
      "Israel arrives at Mount Sinai and worships there in Exodus 19. Cross-references: 3:12 → Matthew 28:20, Genesis 26:3. Concordances: 3:12 → token, certainly, mountain."
    ],
    [
      "Exodus", 3, "3:16–17",
      "God will visit Israel and bring the people out of Egypt into the promised land.",
      "Fulfilled",
      "Fulfilled",
      "The Exodus fulfills the deliverance portion; Joshua records Israel's entrance into Canaan. Cross-references: 3:16 → Luke 1:68, Genesis 21:1; 3:17 → Genesis 15:13, Leviticus 20:24. Concordances: 3:16 → visited, appeared, isaac; 3:17 → flowing, hivites, perizzites."
    ],
    [
      "Exodus", 3, "3:19–22",
      "Pharaoh will initially refuse to release Israel; God will strike Egypt with wonders, and Israel will depart with Egyptian wealth.",
      "Fulfilled",
      "Fulfilled",
      "Pharaoh repeatedly refuses in Exodus 5–11. God sends the plagues, and the Egyptians give Israel valuables in Exodus 11:2–3 and 12:35–36. Cross-references: 3:19 → Psalms 136:11, Isaiah 63:12; 3:20 → Acts 7:1, Genesis 15:14; 3:21 → Acts 7:10, Genesis 15:14; 3:22 → Genesis 15:14, Isaiah 33:1. Concordances: 3:19 → sure, mighty, egypt; 3:20 → stretch, wonders, smite; 3:21 → empty, favour, egyptians; 3:22 → borrow, sojourneth, jewels."
    ],
    [
      "Exodus", 4, "4:21–23",
      "Pharaoh's heart will be hardened, he will refuse to release Israel, and Egypt's firstborn will be threatened with death.",
      "Fulfilled",
      "Fulfilled",
      "Pharaoh repeatedly refuses to release Israel, and the firstborn die in Exodus 12:29–30. The relationship between divine hardening and Pharaoh's own choices is interpreted differently. Cross-references: 4:21 → John 12:40, Genesis 6:3; 4:22 → 2 Corinthians 6:18, Jeremiah 31:9; 4:23 → Psalms 78:51, Exodus 7:16. Concordances: 4:21 → harden, goest, wonders; 4:22 → firstborn, pharaoh, thus; 4:23 → refuse, firstborn, slay."
    ],
    [
      "Exodus", 6, "6:1",
      "Pharaoh will eventually release Israel and urgently drive the people out of Egypt.",
      "Fulfilled",
      "Fulfilled",
      "After the death of the firstborn, Pharaoh commands Israel to leave in Exodus 12:31–33. Cross-references: 6:1 → Numbers 23:23, Deuteronomy 32:39. Concordances: 6:1 → drive, pharaoh, strong."
    ],
    [
      "Exodus", 6, "6:6–8",
      "God will redeem Israel with judgments, take the people as his own and bring them into the land promised to Abraham, Isaac and Jacob.",
      "Partial / ongoing",
      "Deliverance and historical land possession fulfilled",
      "The Exodus fulfills the redemption from Egypt. Israel later enters Canaan under Joshua. The permanent and complete application of the land promise remains disputed. Cross-references: 6:6 → Deuteronomy 7:8, Isaiah 9:12; 6:7 → Matthew 22:32, Genesis 17:7–8; 6:8 → Genesis 15:18, Numbers 10:29. Concordances: 6:6 → rid, burdens, bondage; 6:7 → burdens, bringeth, egyptians; 6:8 → heritage, swear, isaac."
    ],
    [
      "Exodus", 7, "7:3–5",
      "God will multiply signs and judgments in Egypt before bringing Israel out, and the Egyptians will know that he is the LORD.",
      "Fulfilled",
      "Fulfilled",
      "The plagues and deliverance are recorded in Exodus 7–14. Cross-references: 7:3 → John 4:48, Deuteronomy 7:19; 7:4 → Revelation 15:4, Ezekiel 14:21; 7:5 → Ezekiel 25:17, Psalms 9:16. Concordances: 7:3 → harden, multiply, signs; 7:4 → armies, judgments, hearken; 7:5 → stretch, egyptians, egypt."
    ],
    [
      "Exodus", 7, "7:14–18",
      "God will smite the waters of the river, and they will be turned to blood.",
      "Fulfilled",
      "Fulfilled",
      "Moses stretches out the rod, and the river is turned to blood in Exodus 7:20–21. Cross-references: 7:14 → Hebrews 12:25, Deuteronomy 2:30; 7:15 → Ezekiel 29:3, Exodus 8:20; 7:16 → Acts 4:21, Isaiah 45:13; 7:17 → Revelation 8:8, 1 Samuel 17:46; 7:18 → Numbers 11:20, Exodus 7:21. Concordances: 7:14 → refuseth, hardened, pharaoh; 7:15 → brink, serpent, rod; 7:16 → hitherto, hebrews, wouldest; 7:17 → rod, smite, river; 7:18 → lothe, stink, fish."
    ],
    [
      "Exodus", 8, "8:1–4",
      "God will smite Egypt's borders with frogs if Pharaoh refuses to release Israel.",
      "Fulfilled",
      "Fulfilled",
      "The frogs come up and cover Egypt in Exodus 8:5–7. Cross-references: 8:1 → Joshua 8:18, Jeremiah 1:17; 8:2 → Revelation 16:13, Psalms 78:45; 8:3 → Psalms 105:30, Exodus 7:11; 8:4 → Acts 12:22, Isaiah 19:11. Concordances: 8:1 → serve, pharaoh, spake; 8:2 → frogs, refuse, borders; 8:3 → ovens, kneadingtroughs, bedchamber; 8:4 → frogs, both, servants."
    ],
    [
      "Exodus", 8, "8:16–19",
      "Striking the dust of the land will cause lice to come upon man and beast throughout Egypt.",
      "Fulfilled",
      "Fulfilled",
      "Aaron stretches out his rod, and the dust becomes lice throughout the land in Exodus 8:17–18. Cross-references: 8:16 → Psalms 105:31, Exodus 4:23; 8:17 → Acts 12:23, Isaiah 23:9; 8:18 → Luke 10:18, Isaiah 19:12; 8:19 → Matthew 12:28, Genesis 41:24. Concordances: 8:16 → lice, stretch, rod; 8:17 → lice, stretched, rod; 8:18 → lice, enchantments, magicians; 8:19 → magicians, finger, hardened."
    ],
    [
      "Exodus", 8, "8:20–24",
      "God will send swarms of flies upon Egypt, but will set apart the land of Goshen where Israel dwells.",
      "Fulfilled",
      "Fulfilled",
      "The swarms come in Exodus 8:24, and Israel in Goshen is spared exactly as promised in Exodus 8:22–23. Cross-references: 8:20 → Psalms 78:45, Exodus 7:15; 8:21 → Isaiah 7:18, Psalms 78:45; 8:22 → Ezekiel 30:19, Malachi 3:18; 8:23 → 2 Kings 7:1, Exodus 9:5; 8:24 → Psalms 78:45, Exodus 8:4. Concordances: 8:20 → early, rise, lo; 8:21 → swarms, flies, whereon; 8:22 → sever, swarms, flies; 8:23 → division, sign, morrow; 8:24 → swarm, flies, corrupted."
    ],
    [
      "Exodus", 9, "9:1–7",
      "The hand of the LORD will bring a grievous murrain on Egypt's cattle at a set time, and will sever between the cattle of Israel and the cattle of Egypt.",
      "Fulfilled",
      "Fulfilled at the appointed time",
      "The LORD does it on the morrow, and all the cattle of Egypt die while not one of Israel's cattle dies; see Exodus 9:6–7. Cross-references: 9:1 → Exodus 4:22–23, Exodus 8:1; 9:2 → Romans 2:8, Leviticus 26:14; 9:3 → Acts 13:11, Amos 4:10; 9:4 → Isaiah 65:13, Malachi 3:18; 9:5 → Matthew 27:63, Jeremiah 28:16; 9:6 → Psalms 78:48, Exodus 9:19; 9:7 → Romans 9:18, Job 9:4. Concordances: 9:1 → hebrews, serve, tell; 9:2 → refuse, still, hold; 9:3 → murrain, grievous, camels; 9:4 → sever, cattle, between; 9:5 → morrow, appointed, thing; 9:6 → morrow, cattle, died; 9:7 → israelites, hardened, cattle."
    ],
    [
      "Exodus", 9, "9:8–12",
      "Ashes sprinkled toward heaven will become a boil breaking forth with blains upon man and beast throughout Egypt.",
      "Fulfilled",
      "Fulfilled",
      "The ashes become a boil upon man and beast, and even the magicians cannot stand before Moses; see Exodus 9:10–11. Cross-references: 9:8 → Exodus 8:16, Ezekiel 10:2; 9:9 → Revelation 16:2, Deuteronomy 28:27; 9:10 → Deuteronomy 28:27, Exodus 15:26; 9:11 → Revelation 16:2, Isaiah 47:12; 9:12 → Revelation 16:10, Psalms 81:11. Concordances: 9:8 → handfuls, furnace, sprinkle; 9:9 → blains, boil, breaking; 9:10 → blains, boil, breaking; 9:11 → boils, magicians, boil; 9:12 → hardened, hearkened, pharaoh."
    ],
    [
      "Exodus", 9, "9:13–19",
      "A devastating hailstorm will strike Egypt, while those who heed the warning and shelter their servants and livestock will be protected.",
      "Conditional",
      "Conditional and fulfilled",
      "Some Egyptians heed the warning in Exodus 9:20–21. The hail falls in Exodus 9:22–26, destroying what remained outside. Cross-references: 9:13 → Exodus 7:15, Exodus 8:20; 9:14 → Revelation 18:8, Leviticus 26:18; 9:15 → 2 Kings 19:35, 2 Samuel 7:23; 9:16 → 1 Peter 2:8, Numbers 14:21; 9:17 → Acts 12:23, Isaiah 10:15; 9:18 → 2 Kings 7:1, 1 Kings 19:2; 9:19 → Habakkuk 3:2, Exodus 9:6. Concordances: 9:13 → hebrews, early, rise; 9:14 → plagues, mayest, send; 9:15 → pestilence, stretch, smite; 9:16 → deed, declared, raised; 9:17 → exaltest, thyself, wilt; 9:18 → hail, grievous, foundation; 9:19 → hail, home, cattle."
    ],
    [
      "Exodus", 10, "10:4–6",
      "Locusts will cover Egypt and consume what escaped the hail.",
      "Fulfilled",
      "Fulfilled",
      "The locust plague is recorded in Exodus 10:12–15. Cross-references: 10:4 → Revelation 9:3, Joel 2:2; 10:5 → Joel 2:25, Exodus 9:32; 10:6 → Hebrews 11:27, Joel 2:2. Concordances: 10:4 → locusts, refuse, else; 10:5 → groweth, residue, hail; 10:6 → fill, since, egyptians."
    ],
    [
      "Exodus", 10, "10:21–23",
      "Stretching out the hand toward heaven will bring a thick darkness over Egypt for three days, while Israel has light in its dwellings.",
      "Fulfilled",
      "Fulfilled in the narrative",
      "Thick darkness covers Egypt for three days, but all the children of Israel have light in their dwellings; see Exodus 10:22–23. Cross-references: 10:21 → 2 Peter 2:4, Deuteronomy 28:29; 10:22 → Revelation 16:10, Isaiah 8:22; 10:23 → 1 Peter 2:9, Isaiah 42:16. Concordances: 10:21 → felt, stretch, darkness; 10:22 → thick, stretched, darkness; 10:23 → dwellings, rose, light."
    ],
    [
      "Exodus", 11, "11:1",
      "One final plague will cause Pharaoh to release and drive Israel out of Egypt.",
      "Fulfilled",
      "Fulfilled",
      "The death of the firstborn is followed by Israel's urgent expulsion in Exodus 12:29–33. Cross-references: 11:1 → Revelation 16:9, Genesis 15:14. Concordances: 11:1 → afterwards, hence, altogether."
    ],
    [
      "Exodus", 11, "11:4–8",
      "Every Egyptian firstborn will die, Israel will be distinguished from Egypt, and Pharaoh's servants will urge Israel to leave.",
      "Fulfilled",
      "Fulfilled",
      "The firstborn die in Exodus 12:29–30, Israel is protected, and the Egyptians urge the people to depart. Cross-references: 11:4 → Matthew 25:6, 2 Samuel 5:24; 11:5 → Matthew 24:41, Isaiah 47:2; 11:6 → Luke 13:28, Isaiah 15:4; 11:7 → 1 Corinthians 4:7, Joshua 10:21; 11:8 → Revelation 3:9, Deuteronomy 29:24. Concordances: 11:4 → midnight, midst, egypt; 11:5 → mill, maidservant, sitteth; 11:6 → throughout, cry, such; 11:7 → difference, move, dog; 11:8 → follow, bow, get."
    ],
    [
      "Exodus", 12, "12:12–13",
      "God will judge Egypt's firstborn and its gods, but households marked with the Passover blood will be spared.",
      "Conditional",
      "Conditional and fulfilled",
      "The judgment and preservation of Israelite households are recorded in Exodus 12:23–30. Cross-references: 12:12 → John 10:34, Isaiah 19:1; 12:13 → 1 Thessalonians 1:10, Joshua 2:12. Concordances: 12:12 → execute, firstborn, smite; 12:13 → token, plague, smite."
    ],
    [
      "Exodus", 12, "12:25",
      "Israel will enter the land that God promised to give the nation.",
      "Restatement",
      "Restatement later fulfilled historically",
      "This repeats the land promise. Israel enters Canaan in Joshua. Cross-references: 12:25 → Deuteronomy 4:5, Joshua 5:10. Concordances: 12:25 → promised, service, keep."
    ],
    [
      "Exodus", 13, "13:5",
      "Israel will keep the ordinance of unleavened bread when the LORD brings the nation into the land he swore to its fathers to give.",
      "Restatement",
      "Restatement later fulfilled historically",
      "This repeats the land promise with its accompanying obligations. Israel enters Canaan under Joshua. Cross-references: 13:5 → Genesis 15:18, Numbers 14:30. Concordances: 13:5 → flowing, hivites, hittites."
    ],
    [
      "Exodus", 13, "13:11–16",
      "Israel will set apart the firstborn to the LORD after being brought into the land of the Canaanites, as God swore to its fathers.",
      "Restatement",
      "Restatement later fulfilled historically",
      "The land promise and the law of the firstborn restate the oath to the patriarchs. Israel enters the land under Joshua. Cross-references: 13:11 → Exodus 13:5, Genesis 10:18; 13:12 → Luke 2:23, Ezekiel 44:30; 13:13 → Revelation 14:4, Numbers 3:46; 13:14 → Deuteronomy 6:12, Jeremiah 34:13; 13:15 → Numbers 18:15, Exodus 3:19; 13:16 → Matthew 23:5, Deuteronomy 5:15. Concordances: 13:11 → canaanites, sware, fathers; 13:12 → matrix, firstling, apart; 13:13 → firstling, redeem, neck; 13:14 → asketh, bondage, strength; 13:15 → matrix, hardly, openeth; 13:16 → frontlets, token, between."
    ],
    [
      "Exodus", 13, "13:19",
      "Moses carries Joseph's bones out of Egypt because Joseph had made Israel swear that God would surely visit them.",
      "Restatement",
      "Oath recalled and fulfilled",
      "This recalls the oath of Genesis 50:25. Joseph's bones are buried at Shechem in Joshua 24:32. Cross-references: 13:19 → Luke 1:58, Genesis 50:24–25. Concordances: 13:19 → straitly, hence, visit."
    ],
    [
      "Exodus", 14, "14:4",
      "God will harden Pharaoh so that he pursues Israel, and God will gain honor through Pharaoh's defeat.",
      "Fulfilled",
      "Fulfilled",
      "Pharaoh pursues Israel and is defeated at the sea in Exodus 14:5–31. Cross-references: 14:4 → Romans 11:8, Judges 4:7. Concordances: 14:4 → honoured, harden, follow."
    ],
    [
      "Exodus", 14, "14:13–18",
      "God will save Israel, overthrow the pursuing Egyptians and make his power known through the event.",
      "Fulfilled",
      "Fulfilled",
      "Israel crosses the sea and the Egyptian force is destroyed in Exodus 14:21–31. Cross-references: 14:13 → Matthew 28:5, Genesis 26:24; 14:14 → Deuteronomy 20:4, Joshua 10:10; 14:15 → 2 Kings 20:11, Joshua 7:10; 14:16 → Isaiah 10:26, Numbers 20:8; 14:17 → Genesis 6:17, Leviticus 26:28; 14:18 → Ezekiel 28:22, Exodus 6:7. Concordances: 14:13 → egyptians, still, salvation; 14:14 → fight, hold, peace; 14:15 → criest, forward, wherefore; 14:16 → divide, stretch, dry; 14:17 → harden, horsemen, follow; 14:18 → gotten, horsemen, egyptians."
    ],
    [
      "Exodus", 15, "15:14–16",
      "The peoples of Philistia, Edom, Moab and Canaan will fear because of God's deliverance of Israel.",
      "Fulfilled",
      "Broadly fulfilled",
      "Rahab reports Canaanite fear in Joshua 2:9–11, and Joshua 5:1 records that the kings of Canaan lost courage. Cross-references: 15:14 → Deuteronomy 2:25, Joshua 2:9; 15:15 → Joshua 2:9, Isaiah 13:7; 15:16 → Titus 2:14, Deuteronomy 2:25. Concordances: 15:14 → palestina, sorrow, hold; 15:15 → dukes, melt, amazed; 15:16 → dread, purchased, greatness."
    ],
    [
      "Exodus", 15, "15:17–18",
      "God will plant Israel in its inheritance, establish his sanctuary and reign for ever.",
      "Partial / ongoing",
      "Historically inaugurated; ultimate scope ongoing",
      "Israel is established in Canaan, and the sanctuary is later established there. God's everlasting reign has broader theological and eschatological significance. Cross-references: 15:17 → Psalms 132:13, Isaiah 5:1; 15:18 → Revelation 11:15, Isaiah 57:15. Concordances: 15:17 → plant, established, mountain; 15:18 → reign, ever, shall."
    ],
    [
      "Exodus", 16, "16:4",
      "God will rain bread from heaven for Israel and use it to test the people's obedience.",
      "Fulfilled",
      "Fulfilled",
      "Manna begins to fall in Exodus 16:13–36. Cross-references: 16:4 → Matthew 6:32, Deuteronomy 8:16. Concordances: 16:4 → rate, prove, rain."
    ],
    [
      "Exodus", 16, "16:12",
      "Israel will eat flesh in the evening and bread in the morning.",
      "Fulfilled",
      "Fulfilled immediately",
      "Quail arrive in the evening and manna appears the following morning in Exodus 16:13–15. Cross-references: 16:12 → Jeremiah 31:24, Ezekiel 34:30. Concordances: 16:12 → murmurings, filled, morning."
    ],
    [
      "Exodus", 17, "17:6",
      "Water will come from the rock at Horeb when Moses strikes it.",
      "Fulfilled",
      "Fulfilled immediately",
      "Moses strikes the rock and water comes out in Exodus 17:6. Cross-references: 17:6 → John 7:37, Deuteronomy 8:15. Concordances: 17:6 → horeb, rock, smite."
    ],
    [
      "Exodus", 19, "19:5–6",
      "If Israel obeys God's covenant, the nation will be his peculiar treasure, a kingdom of priests and a holy nation.",
      "Conditional",
      "Covenantal vocation inaugurated; application continues",
      "Israel is constituted as God's covenant nation. Israel repeatedly violates the covenant. 1 Peter 2:9 applies similar language to believers in Christ. Cross-references: 19:5 → Titus 2:14, Leviticus 20:24; 19:6 → 1 Peter 2:5, Leviticus 20:24. Concordances: 19:5 → peculiar, treasure, obey; 19:6 → nation, kingdom, priests."
    ],
    [
      "Exodus", 20, "20:12",
      "Those who honor father and mother are promised prolonged days in the land.",
      "Conditional",
      "Conditional covenant promise",
      "The promise concerns covenantal well-being and longevity. Ephesians 6:2–3 repeats it as the first commandment with promise. Cross-references: 20:12 → Matthew 15:4, Genesis 50:12. Concordances: 20:12 → giveth, honour, long."
    ],
    [
      "Exodus", 23, "23:20–23",
      "God's angel will guide Israel into Canaan, and God will oppose the nations occupying the land.",
      "Fulfilled",
      "Broadly fulfilled",
      "God guides Israel through the wilderness, and the conquest is recorded in Joshua. Cross-references: 23:20 → Matthew 25:34, Genesis 15:18; 23:21 → Matthew 1:23, Numbers 14:35; 23:22 → Acts 9:4, Genesis 12:3; 23:23 → Genesis 15:19, Deuteronomy 9:3. Concordances: 23:20 → prepared, angel, send; 23:21 → pardon, beware, provoke; 23:22 → adversary, adversaries, obey; 23:23 → hivites, perizzites, hittites."
    ],
    [
      "Exodus", 23, "23:25–26",
      "If Israel serves God, he will bless food and water, remove sickness, grant fertility and fulfill the people's days.",
      "Conditional",
      "Conditional covenant promise",
      "These are national covenant blessings tied to obedience rather than unconditional guarantees to every individual. Cross-references: 23:25 → Matthew 4:10, Deuteronomy 7:13; 23:26 → Genesis 25:8, Deuteronomy 7:14. Concordances: 23:25 → sickness, bless, serve; 23:26 → barren, fulfil, number."
    ],
    [
      "Exodus", 23, "23:27–31",
      "God will send fear and the hornet before Israel, drive out the nations gradually and establish Israel's boundaries.",
      "Partial / ongoing",
      "Broad historical fulfillment; exact extent disputed",
      "Joshua 2:9–11 records fear, and Joshua 24:12 mentions the hornet. Israel gains Canaan gradually, but the complete territorial extent is disputed. Cross-references: 23:27 → Deuteronomy 2:25, Joshua 2:9; 23:28 → Deuteronomy 7:20, Joshua 24:11–12; 23:29 → Deuteronomy 7:22, Judges 3:1; 23:30 → Joshua 13:6, Joshua 23:5; 23:31 → Genesis 15:18, Numbers 34:2–3. Concordances: 23:27 → backs, send, destroy; 23:28 → hornets, hivite, canaanite; 23:29 → multiply, drive, become; 23:30 → increased, drive, inherit; 23:31 → bounds, desert, red."
    ],
    [
      "Exodus", 23, "23:32–33",
      "If Israel allows the Canaanite peoples and gods to remain, they will become a snare.",
      "Conditional",
      "Condition occurred and warning was fulfilled",
      "Israel fails to remove all the inhabitants. Judges 2:1–3 records that the remaining peoples and their gods became snares. Cross-references: 23:32 → 2 Corinthians 6:15, Deuteronomy 7:1–2; 23:33 → 2 Timothy 2:26, Deuteronomy 7:2. Concordances: 23:32 → gods, covenant, make; 23:33 → snare, serve, gods."
    ],
    [
      "Exodus", 25, "25:8",
      "If Israel constructs the sanctuary, God will dwell among the people.",
      "Fulfilled",
      "Fulfilled",
      "God's glory fills the completed tabernacle in Exodus 40:34–38. Cross-references: 25:8 → 2 Corinthians 6:16, 1 Kings 6:13. Concordances: 25:8 → sanctuary, dwell, among."
    ],
    [
      "Exodus", 29, "29:43–46",
      "God will sanctify the tabernacle and priesthood and dwell among Israel.",
      "Fulfilled",
      "Fulfilled covenantally",
      "The glory of the LORD fills the tabernacle in Exodus 40:34–38, and the priesthood begins its ministry. Cross-references: 29:43 → 1 John 3:2, Isaiah 60:1; 29:44 → Revelation 1:5, 1 Kings 9:3; 29:45 → John 14:17, Leviticus 26:11–12; 29:46 → Leviticus 26:12, Jeremiah 31:33. Concordances: 29:43 → sanctified, meet, tabernacle; 29:44 → office, sanctify, minister; 29:45 → dwell, among, children; 29:46 → dwell, egypt, know."
    ],
    [
      "Exodus", 32, "32:9–10",
      "God threatens to consume rebellious Israel and make a great nation from Moses.",
      "Conditional",
      "Threatened judgment withheld after intercession",
      "Moses intercedes, and Exodus 32:14 says the LORD repented of the immediate destruction he had threatened. Subsequent judgment still falls upon the offenders. Cross-references: 32:9 → Acts 7:51, Deuteronomy 31:27; 32:10 → James 5:16, Genesis 12:2. Concordances: 32:9 → stiffnecked, seen, moses; 32:10 → wax, hot, consume."
    ],
    [
      "Exodus", 33, "33:14",
      "God's presence will go with Moses and give Israel rest.",
      "Fulfilled",
      "Fulfilled historically",
      "God continues to guide Israel. Joshua 21:44 later says that the LORD gave Israel rest according to his promises. Cross-references: 33:14 → Matthew 11:28, Deuteronomy 3:20. Concordances: 33:14 → presence, rest, give."
    ],
    [
      "Exodus", 34, "34:10",
      "God will perform extraordinary works before Israel during the renewed covenant.",
      "Fulfilled",
      "Broadly fulfilled",
      "God continues to provide for Israel and gives victories during the wilderness journey and conquest. Cross-references: 34:10 → Deuteronomy 32:30, Joshua 6:20. Concordances: 34:10 → marvels, terrible, nation."
    ],
    [
      "Exodus", 34, "34:11",
      "God will drive the Amorites, Canaanites, Hittites, Perizzites, Hivites and Jebusites from before Israel.",
      "Partial / ongoing",
      "Historically fulfilled in substantial measure",
      "Joshua records extensive conquest, but Judges shows that Israel did not remove every inhabitant. The promise operated within the covenant's obedience requirements. Cross-references: 34:11 → Matthew 28:20, Genesis 15:18. Concordances: 34:11 → perizzite, hivite, amorite."
    ],
    [
      "Exodus", 34, "34:24",
      "God will enlarge Israel's borders and protect the land while the males attend the appointed feasts.",
      "Conditional",
      "Conditional; broad fulfillment with limited direct verification",
      "Israel's territory expands, especially under David and Solomon. Scripture does not record a comprehensive test of every feast-period protection. Cross-references: 34:24 → Acts 18:10, Genesis 15:18. Concordances: 34:24 → enlarge, thrice, borders."
    ],
    [
      "Leviticus", 18, "18:24–28",
      "Canaan will expel its inhabitants because of their abominations, and Israel will likewise be expelled if it adopts the same sins.",
      "Conditional",
      "Fulfilled for Canaan and later for Israel",
      "The Canaanite nations are dispossessed during the conquest. Israel's later Assyrian and Babylonian exiles fulfill the warning against Israel. Cross-references: 18:24 → Matthew 15:18, Ezekiel 36:17; 18:25 → Romans 8:22, Psalms 89:32; 18:26 → Luke 8:15, Deuteronomy 4:40; 18:27 → Deuteronomy 27:15, Ezekiel 16:50; 18:28 → Romans 8:22, Ezekiel 36:13. Concordances: 18:24 → defile, defiled, yourselves; 18:25 → vomiteth, visit, itself; 18:26 → sojourneth, commit, abominations; 18:27 → defiled, abominations, done; 18:28 → spued, spue, defile."
    ],
    [
      "Leviticus", 20, "20:22–24",
      "If Israel rejects God's statutes, the land will expel the nation; God nevertheless appoints Israel to possess Canaan as a separated people.",
      "Restatement",
      "Possession and later exile fulfilled",
      "Israel possesses Canaan under Joshua but is later removed from much of the land because of covenant violation. Cross-references: 20:22 → Deuteronomy 28:25, Ezekiel 36:27; 20:23 → Zechariah 11:8, Deuteronomy 9:5; 20:24 → John 15:19, Exodus 3:8. Concordances: 20:22 → spue, whither, judgments; 20:23 → manners, abhorred, committed; 20:24 → floweth, separated, milk."
    ],
    [
      "Leviticus", 25, "25:18–19",
      "Obedience to the sabbatical regulations will bring safety and sufficient produce.",
      "Conditional",
      "Conditional covenant promise",
      "The promise depended upon Israel's observance of the land sabbaths. Cross-references: 25:18 → Deuteronomy 28:1, 1 Kings 5:5; 25:19 → 1 Kings 5:5, Isaiah 1:19. Concordances: 25:18 → safety, judgments, statutes; 25:19 → safety, yield, fill."
    ],
    [
      "Leviticus", 25, "25:20–22",
      "God will command an abundant crop in the sixth year sufficient for the sabbatical year and following seasons.",
      "Conditional",
      "Conditional; no comprehensive narrative verification",
      "The promise is attached to faithful observance of the sabbatical year. Scripture does not preserve a complete agricultural record by which every occurrence can be tested. Cross-references: 25:20 → Matthew 6:25, 2 Kings 7:2; 25:21 → 2 Corinthians 9:10, Genesis 26:12; 25:22 → 2 Kings 19:29, Isaiah 37:30. Concordances: 25:20 → sow, increase, seventh; 25:21 → sixth, blessing, command; 25:22 → store, ninth, sow."
    ],
    [
      "Leviticus", 26, "26:3–13",
      "If Israel obeys, God will give rain, abundance, peace, victory, population growth and his covenant presence.",
      "Conditional",
      "Conditionally and periodically fulfilled",
      "Israel experiences notable prosperity and security during periods of covenant faithfulness, especially under David and Solomon, but the nation does not maintain continuous obedience. Cross-references: 26:3 → Matthew 7:24, Deuteronomy 7:12; 26:4 → James 5:7, Deuteronomy 11:13–14; 26:5 → Matthew 23:37, Deuteronomy 11:15; 26:6 → John 14:27, Exodus 23:29; 26:7 → Deuteronomy 28:7, Judges 4:16; 26:8 → Deuteronomy 28:7, Judges 7:19; 26:9 → Luke 1:72, Genesis 6:18; 26:10 → Luke 12:17, 2 Kings 19:29; 26:11 → Ephesians 2:22, Exodus 25:8; 26:12 → Matthew 22:32, Genesis 17:7; 26:13 → 1 Corinthians 6:19, Exodus 14:8. Concordances: 26:3 → statutes, commandments, walk; 26:4 → yield, due, season; 26:5 → sowing, vintage, threshing; 26:6 → rid, beasts, lie; 26:7 → chase, fall, enemies; 26:8 → chase, flight, ten; 26:9 → fruitful, respect, multiply; 26:10 → store, new, old; 26:11 → abhor, tabernacle, soul; 26:12 → walk, among, people; 26:13 → bondmen, bands, yoke."
    ],
    [
      "Leviticus", 26, "26:14–17",
      "Persistent disobedience will bring disease, failed crops, defeat and foreign domination.",
      "Conditional",
      "Fulfilled repeatedly",
      "Judges, Kings and Chronicles record disease, crop failure, defeat and domination during periods of national apostasy. Cross-references: 26:14 → Acts 3:23, Deuteronomy 28:15; 26:15 → Acts 13:41, Exodus 19:5; 26:16 → Hebrews 10:31, Deuteronomy 28:21; 26:17 → Deuteronomy 28:25, 1 Samuel 12:15. Concordances: 26:14 → hearken, commandments, these; 26:15 → abhor, despise, judgments; 26:16 → ague, consumption, terror; 26:17 → pursueth, hate, flee."
    ],
    [
      "Leviticus", 26, "26:18–20",
      "Continued rebellion will bring intensified punishment, drought and unproductive land.",
      "Conditional",
      "Fulfilled broadly",
      "Drought and agricultural failure occur repeatedly, including the drought in the days of Elijah and conditions described by the prophets. Cross-references: 26:18 → Exodus 9:14, Isaiah 5:25; 26:19 → Luke 4:25, Deuteronomy 11:17; 26:20 → 1 Corinthians 3:6, Genesis 4:12. Concordances: 26:18 → punish, times, hearken; 26:19 → pride, iron, brass; 26:20 → spent, yield, fruits."
    ],
    [
      "Leviticus", 26, "26:21–22",
      "Further rebellion will bring dangerous beasts, death and depopulation.",
      "Conditional",
      "Broadly fulfilled",
      "2 Kings 17:25 records lions attacking inhabitants of depopulated Samaria. Other applications may be general rather than tied to one event. Cross-references: 26:21 → Exodus 9:14, Isaiah 5:25; 26:22 → Deuteronomy 32:24, 2 Chronicles 15:5. Concordances: 26:21 → plagues, contrary, times; 26:22 → rob, wild, few."
    ],
    [
      "Leviticus", 26, "26:23–26",
      "If Israel remains uncorrected, God will bring the sword, pestilence and severe food shortages.",
      "Conditional",
      "Fulfilled repeatedly",
      "Assyrian and Babylonian invasions, sieges and epidemics broadly fulfill these covenant judgments. Cross-references: 26:23 → Ezekiel 24:13, Amos 4:6; 26:24 → 2 Samuel 22:27, Job 9:4; 26:25 → Luke 21:11, Deuteronomy 28:21; 26:26 → Isaiah 3:1, Jeremiah 14:12. Concordances: 26:23 → reformed, contrary, walk; 26:24 → contrary, punish, times; 26:25 → quarrel, avenge, pestilence; 26:26 → bake, oven, staff."
    ],
    [
      "Leviticus", 26, "26:27–33",
      "Extreme rebellion will bring famine, cannibalism, destroyed cities, a desolate sanctuary and dispersion among the nations.",
      "Conditional",
      "Fulfilled historically",
      "Cannibalism during siege appears in 2 Kings 6:28–29 and Lamentations 4:10. Jerusalem and the temple are destroyed, and the people are exiled by Babylon. Cross-references: 26:27 → Deuteronomy 8:20, Leviticus 26:21; 26:28 → Isaiah 27:4, Jeremiah 7:20; 26:29 → Matthew 24:19, Deuteronomy 28:53; 26:30 → 1 Kings 13:2, 2 Kings 23:16; 26:31 → Matthew 24:1, Genesis 8:21; 26:32 → Luke 21:20, Deuteronomy 28:37; 26:33 → Luke 21:24, Deuteronomy 4:27. Concordances: 26:27 → contrary, hearken, walk; 26:28 → chastise, contrary, fury; 26:29 → daughters, flesh, eat; 26:30 → abhor, carcases, images; 26:31 → sanctuaries, odours, smell; 26:32 → astonished, desolation, therein; 26:33 → scatter, waste, draw."
    ],
    [
      "Leviticus", 26, "26:34–35",
      "During Israel's exile, the neglected land will enjoy its sabbaths.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "2 Chronicles 36:20–21 connects the Babylonian exile directly with this sabbath-rest prophecy. Cross-references: 26:34 → 2 Chronicles 36:21, Leviticus 26:43; 26:35 → Romans 8:22, Isaiah 24:5. Concordances: 26:34 → enjoy, sabbaths, lieth; 26:35 → sabbaths, lieth, desolate."
    ],
    [
      "Leviticus", 26, "26:36–39",
      "The surviving exiles will experience fear, weakness and suffering in enemy lands.",
      "Fulfilled",
      "Broadly fulfilled",
      "The historical exiles and later descriptions in Esther, Daniel and the prophets reflect life under foreign rule. Cross-references: 26:36 → Deuteronomy 1:44, Joshua 2:9; 26:37 → Numbers 14:42, Joshua 7:12; 26:38 → Deuteronomy 4:26, Isaiah 27:13; 26:39 → Matthew 23:35, Deuteronomy 8:20. Concordances: 26:36 → faintness, fleeing, chase; 26:37 → pursueth, fall, power; 26:38 → perish, heathen, enemies; 26:39 → pine, lands, iniquities."
    ],
    [
      "Leviticus", 26, "26:40–45",
      "If the exiles confess their sins and humble themselves, God will remember his covenant and will not utterly destroy them.",
      "Partial / ongoing",
      "Restoration historically inaugurated",
      "The returns under Zerubbabel, Ezra and Nehemiah demonstrate covenant remembrance. The complete theological and eschatological scope remains disputed. Cross-references: 26:40 → 1 John 1:8, Deuteronomy 4:29; 26:41 → Matthew 23:12, Deuteronomy 30:6; 26:42 → Luke 1:72, Genesis 9:16; 26:43 → John 15:23, Jeremiah 31:19; 26:44 → Romans 11:2, Genesis 17:7; 26:45 → Luke 1:72, Genesis 12:2. Concordances: 26:40 → trespassed, contrary, confess; 26:41 → contrary, punishment, humbled; 26:42 → isaac, remember, abraham; 26:43 → enjoy, abhorred, punishment; 26:44 → abhor, utterly, break; 26:45 → ancestors, sakes, remember."
    ],
    [
      "Numbers", 10, "10:29",
      "God has promised good to Israel in the land toward which the nation is traveling.",
      "Restatement",
      "Restatement historically fulfilled",
      "This repeats the land promise, which is substantially realized in Joshua. Cross-references: 10:29 → Hebrews 6:18, Genesis 12:7. Concordances: 10:29 → raguel, midianite, hobab."
    ],
    [
      "Numbers", 11, "11:18–20",
      "Israel will eat meat for an extended period until it becomes loathsome because the people rejected God.",
      "Fulfilled",
      "Fulfilled",
      "Quail are provided and judgment follows at Kibroth-hattaavah in Numbers 11:31–34. Cross-references: 11:18 → Acts 7:39, Joshua 7:13; 11:19 → Psalms 78:29, Exodus 38:18; 11:20 → Acts 13:41, Exodus 16:13. Concordances: 11:18 → sanctify, wept, morrow; 11:19 → ten, twenty, five; 11:20 → loathsome, nostrils, despised."
    ],
    [
      "Numbers", 12, "12:14–15",
      "Miriam will remain excluded from the camp for seven days.",
      "Fulfilled",
      "Fulfilled immediately",
      "Miriam is shut out for seven days in Numbers 12:15. Cross-references: 12:14 → Matthew 26:67, Isaiah 50:6; 12:15 → Exodus 20:12, Micah 7:8. Concordances: 12:14 → spit, shut, ashamed; 12:15 → miriam, journeyed, shut."
    ],
    [
      "Numbers", 14, "14:20–25",
      "The unbelieving generation will not enter Canaan, while Caleb will enter because he followed God fully.",
      "Fulfilled",
      "Fulfilled",
      "The wilderness generation dies, and Caleb receives Hebron in Joshua 14:6–14. Cross-references: 14:20 → James 5:16, Exodus 32:14; 14:21 → Matthew 6:10, Exodus 9:16; 14:22 → 1 Corinthians 10:5, Exodus 14:11; 14:23 → Hebrews 3:17, Deuteronomy 1:35; 14:24 → Colossians 3:23, Deuteronomy 1:36; 14:25 → Deuteronomy 1:40, Judges 11:16. Concordances: 14:20 → pardoned, word, according; 14:21 → truly, filled, live; 14:22 → tempted, miracles, hearkened; 14:23 → provoked, sware, surely; 14:24 → whereinto, fully, caleb; 14:25 → tomorrow, amalekites, red."
    ],
    [
      "Numbers", 14, "14:28–35",
      "Israel will wander forty years; the rebellious adults will die in the wilderness, while their children will enter the land.",
      "Fulfilled",
      "Fulfilled",
      "Numbers 26:63–65 records the death of the numbered generation except Joshua and Caleb. Their children enter Canaan under Joshua. Cross-references: 14:28 → Hebrews 3:17, Deuteronomy 1:35; 14:29 → 1 Corinthians 10:5, Psalms 106:26; 14:30 → Deuteronomy 1:36, Genesis 14:22; 14:31 → Matthew 22:5, Deuteronomy 1:39; 14:32 → 1 Corinthians 10:5, Psalms 106:26; 14:33 → Joshua 14:10, Ezekiel 23:35; 14:34 → Hebrews 4:1, Deuteronomy 31:16; 14:35 → 1 Corinthians 10:5, Exodus 23:21. Concordances: 14:28 → truly, ears, live; 14:29 → murmured, carcases, upward; 14:30 → doubtless, jephunneh, nun; 14:31 → despised, prey, ones; 14:32 → carcases, fall, wilderness; 14:33 → wander, wasted, carcases; 14:34 → searched, breach, each; 14:35 → consumed, gathered, surely."
    ],
    [
      "Numbers", 14, "14:41–43",
      "Israel's unauthorized attempt to invade Canaan without God's presence will fail.",
      "Fulfilled",
      "Fulfilled immediately",
      "The Amalekites and Canaanites defeat Israel in Numbers 14:44–45. Cross-references: 14:41 → Jeremiah 2:37, 1 Samuel 15:19; 14:42 → Deuteronomy 1:42, Joshua 7:12; 14:43 → Leviticus 26:17, Deuteronomy 28:25. Concordances: 14:41 → transgress, prosper, commandment; 14:42 → smitten, enemies, among; 14:43 → amalekites, canaanites, fall."
    ],
    [
      "Numbers", 16, "16:28–35",
      "The earth will swallow Korah's rebellious company, and fire will consume the 250 men offering incense.",
      "Fulfilled",
      "Fulfilled immediately",
      "The predicted judgments occur in the same passage. Cross-references: 16:28 → John 6:38, Exodus 3:12; 16:29 → 1 Kings 22:28, 2 Chronicles 18:27; 16:30 → Isaiah 28:21, Jeremiah 31:22; 16:31 → Deuteronomy 11:6, Psalms 106:17; 16:32 → Revelation 12:16, Isaiah 5:14; 16:33 → Jude 1:11, Isaiah 14:9; 16:34 → Revelation 6:15, Isaiah 33:3; 16:35 → Leviticus 10:2, Psalms 106:18. Concordances: 16:28 → hereby, mind, works; 16:29 → visitation, common, visited; 16:30 → appertain, quick, swallow; 16:31 → clave, asunder, speaking; 16:32 → appertained, swallowed, korah; 16:33 → appertained, closed, perished; 16:34 → swallow, fled, cry; 16:35 → consumed, incense, offered."
    ],
    [
      "Numbers", 17, "17:5",
      "The rod of the man chosen by God will blossom, confirming God's choice of priesthood.",
      "Fulfilled",
      "Fulfilled",
      "Aaron's rod buds, blossoms and produces almonds in Numbers 17:8. Cross-references: 17:5 → Isaiah 5:24, Ezekiel 16:41. Concordances: 17:5 → blossom, murmurings, murmur."
    ],
    [
      "Numbers", 18, "18:20",
      "Aaron and the Levites will have no ordinary territorial inheritance among Israel because the LORD is their inheritance.",
      "Fulfilled",
      "Fulfilled institutionally",
      "The Levites receive dispersed cities rather than a continuous tribal territory; see Joshua 13:33 and Joshua 21. Cross-references: 18:20 → Revelation 21:3, Joshua 13:33. Concordances: 18:20 → part, inheritance, aaron."
    ],
    [
      "Numbers", 20, "20:12",
      "Moses and Aaron will not bring Israel into the promised land because they failed to sanctify God at Meribah.",
      "Fulfilled",
      "Fulfilled",
      "Aaron dies in Numbers 20:24–29, and Moses dies outside Canaan in Deuteronomy 34. Cross-references: 20:12 → Luke 1:20, Deuteronomy 1:37. Concordances: 20:12 → sanctify, believed, aaron."
    ],
    [
      "Numbers", 21, "21:8",
      "Anyone bitten by the serpents who looks upon the bronze serpent will live.",
      "Conditional",
      "Conditional and fulfilled",
      "Those who look live in Numbers 21:9. John 3:14–15 uses the event typologically in relation to Christ. Cross-references: 21:8 → John 3:14, 2 Kings 18:4. Concordances: 21:8 → pole, bitten, fiery."
    ],
    [
      "Numbers", 21, "21:16–18",
      "God will provide water for Israel at Beer.",
      "Fulfilled",
      "Fulfilled immediately",
      "Israel gathers at the well and receives water in the same passage. Cross-references: 21:16 → John 7:37, Exodus 17:6; 21:17 → James 5:13, Isaiah 12:1; 21:18 → 1 Timothy 6:17, Isaiah 33:22. Concordances: 21:16 → beer, whereof, thence; 21:17 → sang, spring, song; 21:18 → direction, mattanah, lawgiver."
    ],
    [
      "Numbers", 23, "23:8–10",
      "Israel cannot be cursed contrary to God's will, will dwell as a distinct people and will become exceedingly numerous.",
      "Fulfilled",
      "Broadly fulfilled",
      "Balaam is unable to curse Israel. Israel remains a distinct covenant nation and grows numerous. Cross-references: 23:8 → Isaiah 44:25, Proverbs 26:2; 23:9 → Romans 15:8, Exodus 19:5; 23:10 → Luke 2:29, Genesis 13:16. Concordances: 23:8 → defy, defied, cursed; 23:9 → rocks, reckoned, hills; 23:10 → count, fourth, last."
    ],
    [
      "Numbers", 23, "23:18–24",
      "God's blessing upon Israel cannot be reversed; Israel will rise with strength and overcome opposition.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Israel enters Canaan and defeats numerous enemies under Joshua and later rulers. Cross-references: 23:18 → Judges 3:20, Genesis 4:23; 23:19 → Luke 21:33, Genesis 26:3; 23:20 → John 10:27, Genesis 12:2; 23:21 → Matthew 1:23, Exodus 29:45; 23:22 → Exodus 9:16, Deuteronomy 33:17; 23:23 → Matthew 16:18, Genesis 3:15; 23:24 → Revelation 5:5, Genesis 49:9. Concordances: 23:18 → zippor, balak, parable; 23:19 → repent, lie, spoken; 23:20 → reverse, bless, received; 23:21 → perverseness, shout, beheld; 23:22 → unicorn, strength, egypt; 23:23 → enchantment, divination, wrought; 23:24 → prey, lion, lift."
    ],
    [
      "Numbers", 24, "24:5–9",
      "Israel will prosper, its kingdom will be exalted, and it will defeat hostile nations.",
      "Partial / ongoing",
      "Historically fulfilled through Israel's monarchy",
      "Israel's kingdom rises under Saul and especially David. The reference to Agag corresponds with the Amalekite monarchy, although some details are interpreted more broadly. Cross-references: 24:5 → Deuteronomy 33:29, Malachi 2:12; 24:6 → Isaiah 41:19, Jeremiah 31:12; 24:7 → Philippians 2:10, 1 Kings 4:21; 24:8 → Exodus 23:22, Deuteronomy 7:1; 24:9 → Matthew 25:40, Genesis 12:3. Concordances: 24:5 → tabernacles, goodly, tents; 24:6 → lign, aloes, gardens; 24:7 → buckets, agag, higher; 24:8 → pierce, unicorn, arrows; 24:9 → couched, blesseth, curseth."
    ],
    [
      "Numbers", 24, "24:15–19",
      "A Star and Sceptre will arise from Jacob, defeat Moab and Edom and exercise dominion.",
      "Partial / ongoing",
      "Fulfilled in David; traditionally Messianic in ultimate scope",
      "David defeats Moab and Edom in 2 Samuel 8. Jewish and Christian traditions have also interpreted the Star and Sceptre Messianically; the complete scope is disputed. Cross-references: 24:15 → Matthew 13:35, Job 27:1; 24:16 → 1 Corinthians 8:1, Genesis 14:18; 24:17 → Matthew 2:2, Genesis 49:10; 24:18 → Genesis 27:29, 2 Samuel 8:14; 24:19 → Matthew 25:46, Genesis 49:10. Concordances: 24:15 → beor, parable, balaam; 24:16 → trance, falling, almighty; 24:17 → sheth, sceptre, star; 24:18 → valiantly, seir, edom; 24:19 → remaineth, dominion, destroy."
    ],
    [
      "Numbers", 24, "24:20",
      "Amalek, though first among hostile nations, will ultimately perish.",
      "Partial / ongoing",
      "Fulfilled gradually; exact completion disputed",
      "Amalek is defeated under Saul, David and the sons of Simeon. After 1 Chronicles 4:43, Amalek ceases to appear as an identifiable biblical nation. Cross-references: 24:20 → 1 Samuel 30:17, 1 Chronicles 4:43. Concordances: 24:20 → amalek, latter, parable."
    ],
    [
      "Numbers", 24, "24:21–22",
      "The Kenites will enjoy a secure dwelling but will eventually be carried away by Asshur.",
      "Disputed",
      "Historical identification uncertain",
      "Kenite groups are later associated with Israel, but the precise event meant by their removal through Asshur is uncertain. Cross-references: 24:21 → Genesis 15:19, Judges 1:16; 24:22 → Hosea 14:3, Genesis 10:11. Concordances: 24:21 → dwellingplace, kenites, puttest; 24:22 → kenite, asshur, wasted."
    ],
    [
      "Numbers", 24, "24:23–24",
      "Ships from Chittim will afflict Asshur and Eber, but the invading power will also perish.",
      "Disputed",
      "Fulfillment disputed",
      "Interpretations identify Chittim with various western Mediterranean powers, including Greeks or Romans. No single interpretation commands universal agreement. Cross-references: 24:23 → Malachi 3:2, 2 Kings 5:1; 24:24 → Matthew 24:15, Isaiah 10:5. Concordances: 24:23 → alas, parable, doeth; 24:24 → chittim, asshur, eber."
    ],
    [
      "Numbers", 25, "25:12–13",
      "Phinehas receives a covenant of peace and an enduring priesthood because of his zeal.",
      "Fulfilled",
      "Fulfilled through his priestly descendants",
      "Phinehas's descendants continue in the priesthood. The later Zadokite priesthood belongs to the same Aaronic line. Cross-references: 25:12 → Isaiah 54:10, Ezekiel 34:25; 25:13 → John 2:17, Joshua 7:12. Concordances: 25:12 → covenant, wherefore, peace; 25:13 → zealous, priesthood, atonement."
    ],
    [
      "Numbers", 27, "27:12–14",
      "Moses will see the promised land but will die without entering it because of his rebellion at Meribah.",
      "Fulfilled",
      "Fulfilled",
      "Moses views Canaan and dies in Moab in Deuteronomy 34. Cross-references: 27:12 → Genesis 17:8, Deuteronomy 3:27; 27:13 → Genesis 25:8, Deuteronomy 31:16; 27:14 → Deuteronomy 1:37, Exodus 17:7. Concordances: 27:12 → abarim, get, mount; 27:13 → gathered, seen, aaron; 27:14 → meribah, zin, kadesh."
    ],
    [
      "Numbers", 31, "31:1–2",
      "Israel will take vengeance upon Midian, after which Moses will be gathered to his people.",
      "Fulfilled",
      "Fulfilled",
      "Midian is defeated in Numbers 31, and Moses later dies in Deuteronomy 34. Cross-references: 31:1 → Judges 6:1, 1 Kings 8:44; 31:2 → Luke 21:22, Genesis 15:15. Concordances: 31:1 → spake, moses, saying; 31:2 → avenge, midianites, afterward."
    ],
    [
      "Numbers", 32, "32:20–24",
      "If Reuben and Gad fight alongside the other tribes until Canaan is subdued, they may retain their inheritance east of Jordan; refusal will bring guilt.",
      "Conditional",
      "Condition fulfilled through obedience",
      "The eastern tribes participate in the conquest and are released to return home in Joshua 22. Cross-references: 32:20 → Deuteronomy 3:18, Joshua 1:13; 32:21 → Joshua 1:13, Joshua 1:14; 32:22 → Deuteronomy 3:20, Joshua 2:19; 32:23 → Romans 2:9, Leviticus 26:14; 32:24 → Numbers 30:2, Numbers 32:16. Concordances: 32:20 → armed, war, thing; 32:21 → armed, driven, jordan; 32:22 → guiltless, subdued, afterward; 32:23 → sure, sinned, find; 32:24 → folds, proceeded, ones."
    ],
    [
      "Numbers", 33, "33:50–54",
      "Israel is to dispossess Canaan's inhabitants and inherit the land by lot.",
      "Partial / ongoing",
      "Substantially fulfilled",
      "Joshua records conquest and distribution by lot. Judges shows that the dispossession was incomplete. Cross-references: 33:50 → Joshua 11:15, Numbers 22:1; 33:51 → Deuteronomy 7:1, Joshua 3:17; 33:52 → Exodus 23:31, Deuteronomy 7:2; 33:53 → Matthew 20:15, Deuteronomy 3:18; 33:54 → Joshua 15:1, Numbers 26:53–55. Concordances: 33:50 → plains, jericho, moab; 33:51 → canaan, passed, jordan; 33:52 → pictures, quite, pluck; 33:53 → dispossess, possess, inhabitants; 33:54 → fewer, less, falleth."
    ],
    [
      "Numbers", 33, "33:55–56",
      "If Israel fails to remove Canaan's inhabitants, the survivors will become irritants and snares, and Israel will face the judgment intended for them.",
      "Conditional",
      "Fulfilled",
      "Judges 2:1–3 records the surviving nations becoming snares. Israel later suffers conquest and exile because of covenant unfaithfulness. Cross-references: 33:55 → Exodus 23:33, Deuteronomy 7:4; 33:56 → Luke 21:23, Leviticus 18:28. Concordances: 33:55 → pricks, vex, thorns; 33:56 → thought, moreover, pass."
    ],
    [
      "Numbers", 34, "34:2–12",
      "Canaan is assigned to Israel with stated territorial boundaries.",
      "Partial / ongoing",
      "Historical possession substantial; exact extent disputed",
      "Israel settles the land, but interpreters disagree whether every boundary was fully and permanently possessed. Cross-references: 34:2 → Acts 26:18, Genesis 13:15; 34:3 → Exodus 23:31, Joshua 3:16; 34:4 → Joshua 15:3, Judges 1:36; 34:5 → Genesis 15:18, Isaiah 27:12; 34:6 → Joshua 1:4, Ezekiel 47:10; 34:7 → Ezekiel 47:15, Numbers 34:3; 34:8 → Joshua 13:5, 2 Kings 14:25; 34:9 → Ezekiel 47:17, Numbers 34:7; 34:10 → Joshua 15:5, 1 Chronicles 27:27; 34:11 → Matthew 14:34, 2 Kings 23:33; 34:12 → Genesis 19:24, Exodus 23:31. Concordances: 34:2 → coasts, canaan, command; 34:3 → outmost, quarter, zin; 34:4 → hazaraddar, akrabbim, azmon; 34:5 → azmon, goings, fetch; 34:6 → western, west, border; 34:7 → point, hor, north; 34:8 → zedad, point, entrance; 34:9 → ziphron, hazarenan, goings; 34:10 → shepham, hazarenan, point; 34:11 → shepham, chinnereth, ain; 34:12 → goings, salt, coasts."
    ],
    [
      "Numbers", 35, "35:9–14",
      "When Israel passes over Jordan into Canaan, cities of refuge will be appointed for anyone who kills a person unintentionally.",
      "Restatement",
      "Restatement; fulfilled historically",
      "The command repeats the land-entry setting of Numbers 33:50–54. Joshua 20:1–9 records the appointment of the cities of refuge. Cross-references: 35:9 → Joshua 20:1, Deuteronomy 19:1; 35:10 → Joshua 20:2, Leviticus 14:34; 35:11 → Joshua 20:2, Exodus 21:13; 35:12 → Joshua 20:3, Deuteronomy 19:6; 35:13 → 1 Chronicles 6:57, Numbers 35:6; 35:14 → Deuteronomy 19:8, Joshua 20:7. Concordances: 35:9 → spake, moses, saying; 35:10 → canaan, jordan, speak; 35:11 → unawares, slayer, killeth; 35:12 → manslayer, avenger, refuge; 35:13 → refuge, six, cities; 35:14 → refuge, canaan, jordan."
    ],
    [
      "Deuteronomy", 1, "1:34–40",
      "The unbelieving generation will not enter Canaan; Caleb, Joshua and the children will enter.",
      "Fulfilled",
      "Fulfilled",
      "The older generation dies in the wilderness. Caleb, Joshua and the younger generation enter Canaan. Cross-references: 1:34 → Hebrews 3:8, Numbers 14:22; 1:35 → Psalms 95:11, Ezekiel 20:15; 1:36 → Numbers 14:24, Joshua 14:6; 1:37 → Numbers 20:12, Psalms 106:32; 1:38 → Numbers 14:30, Joshua 1:6; 1:39 → Romans 9:11, Numbers 14:31; 1:40 → Numbers 14:25, Deuteronomy 2:1. Concordances: 1:34 → wroth, sware, voice; 1:35 → sware, generation, surely; 1:36 → jephunneh, trodden, wholly; 1:37 → sakes, angry, thither; 1:38 → encourage, nun, standeth; 1:39 → prey, ones, thither; 1:40 → red, journey, turn."
    ],
    [
      "Deuteronomy", 1, "1:42–44",
      "Israel will be defeated if it presumptuously attacks the Amorites without God's presence.",
      "Fulfilled",
      "Fulfilled",
      "The Amorites pursue and defeat Israel in Deuteronomy 1:43–44, recounting Numbers 14. Cross-references: 1:42 → Leviticus 26:17, Numbers 14:41; 1:43 → Acts 7:51, Numbers 14:44; 1:44 → Numbers 14:45, Isaiah 7:18. Concordances: 1:42 → smitten, fight, lest; 1:43 → presumptuously, rebelled, hill; 1:44 → bees, hormah, chased."
    ],
    [
      "Deuteronomy", 2, "2:5",
      "Israel will not receive Mount Seir because God has given it to Esau.",
      "Fulfilled",
      "Fulfilled historically",
      "Israel is commanded to bypass Edom, and Edom continues to occupy Mount Seir. Cross-references: 2:5 → Acts 7:5, Jeremiah 27:5. Concordances: 2:5 → meddle, seir, breadth."
    ],
    [
      "Deuteronomy", 2, "2:9, 19",
      "Israel will not receive the territories assigned to Moab and Ammon.",
      "Fulfilled",
      "Fulfilled historically",
      "Israel does not conquer the territories identified as the divine allotments of Moab and Ammon. Cross-references: 2:9 → Isaiah 15:1, Genesis 19:36–37; 2:19 → Isaiah 15:1, Genesis 19:36. Concordances: 2:9 → ar, contend, moabites; 2:19 → meddle, comest, distress."
    ],
    [
      "Deuteronomy", 2, "2:24–31",
      "God will deliver Sihon and his territory to Israel and place fear of Israel upon surrounding peoples.",
      "Fulfilled",
      "Fulfilled",
      "Sihon is defeated and his territory occupied in Deuteronomy 2:32–37. Cross-references: 2:24 → Joshua 6:16, Jeremiah 27:5; 2:25 → Revelation 3:9, Exodus 15:14; 2:26 → Luke 10:10, Numbers 21:21; 2:27 → Numbers 21:21, Judges 11:19; 2:28 → Numbers 20:17, Numbers 20:19; 2:29 → Exodus 20:12, Joshua 1:11; 2:30 → Romans 9:17, Exodus 4:21; 2:31 → Deuteronomy 2:24, Deuteronomy 1:8. Concordances: 2:24 → amorite, contend, arnon; 2:25 → dread, anguish, begin; 2:26 → kedemoth, sihon, heshbon; 2:27 → along, turn, right; 2:28 → sell, money, feet; 2:29 → ar, moabites, seir; 2:30 → obstinate, appeareth, hardened; 2:31 → begun, begin, sihon."
    ],
    [
      "Deuteronomy", 3, "3:2",
      "God will deliver Og of Bashan and his people into Israel's hand.",
      "Fulfilled",
      "Fulfilled immediately",
      "Og is defeated in Deuteronomy 3:3–11. Cross-references: 3:2 → Acts 18:9, Joshua 10:8. Concordances: 3:2 → sihon, heshbon, amorites."
    ],
    [
      "Deuteronomy", 3, "3:18–20",
      "The eastern tribes will help their brethren conquer Canaan and afterward return to their own possession.",
      "Conditional",
      "Conditional and fulfilled",
      "The eastern tribes assist in the conquest and return home in Joshua 22. Cross-references: 3:18 → Numbers 32:20, Genesis 15:7; 3:19 → Numbers 32:16, Numbers 32:26; 3:20 → Numbers 32:18, Joshua 22:2. Concordances: 3:18 → armed, possess, meet; 3:19 → ones, abide, wives; 3:20 → beyond, possession, possess."
    ],
    [
      "Deuteronomy", 3, "3:26–28",
      "Moses will not cross Jordan; Joshua will lead Israel and divide the inheritance.",
      "Fulfilled",
      "Fulfilled",
      "Moses dies outside Canaan in Deuteronomy 34. Joshua leads the conquest and distribution of the land. Cross-references: 3:26 → Matthew 20:22, Numbers 27:12; 3:27 → Genesis 13:14, Numbers 27:12; 3:28 → 1 Timothy 6:13, Joshua 1:2. Concordances: 3:26 → suffice, sakes, wroth; 3:27 → pisgah, southward, northward; 3:28 → encourage, strengthen, inherit."
    ],
    [
      "Deuteronomy", 4, "4:25–28",
      "If Israel turns to idolatry, the nation will perish from the land, be scattered and serve false gods among foreign nations.",
      "Conditional",
      "Fulfilled historically",
      "The northern kingdom is exiled by Assyria and Judah by Babylon because of persistent idolatry and covenant violation. Cross-references: 4:25 → 1 Corinthians 10:22, 2 Kings 21:14; 4:26 → Luke 21:24, Leviticus 18:28; 4:27 → Leviticus 26:33, Nehemiah 1:8; 4:28 → Acts 7:42, Jeremiah 16:13. Concordances: 4:25 → beget, likeness, corrupt; 4:26 → prolong, whereunto, soon; 4:27 → scatter, lead, few; 4:28 → smell, wood, stone."
    ],
    [
      "Deuteronomy", 4, "4:29–31",
      "Scattered Israel will find God when seeking him wholeheartedly; in the latter days God will show mercy and remember the covenant.",
      "Partial / ongoing",
      "Historically inaugurated; complete scope disputed",
      "Repentance and return occur after the Babylonian exile. Some interpreters expect a broader future restoration. Cross-references: 4:29 → Leviticus 26:39, 2 Chronicles 15:2; 4:30 → Acts 3:19, Genesis 49:1; 4:31 → Luke 1:72, Exodus 6:8. Concordances: 4:29 → thence, find, seek; 4:30 → obedient, tribulation, latter; 4:31 → merciful, forget, forsake."
    ],
    [
      "Deuteronomy", 4, "4:40",
      "Obedience will bring well-being and prolonged tenure in the land.",
      "Conditional",
      "Conditional covenant promise",
      "Israel's continued enjoyment of the land is repeatedly tied to covenant obedience. Cross-references: 4:40 → Ephesians 6:3, Exodus 20:12. Concordances: 4:40 → prolong, command, mayest."
    ],
    [
      "Deuteronomy", 5, "5:16",
      "Honoring father and mother is associated with long life and well-being in the land.",
      "Conditional",
      "Conditional covenant promise",
      "The New Testament repeats the command and promise in Ephesians 6:2–3. Cross-references: 5:16 → Matthew 15:4, Exodus 20:12. Concordances: 5:16 → prolonged, giveth, honour."
    ],
    [
      "Deuteronomy", 6, "6:10–12",
      "Israel will receive cities, houses, wells and agricultural resources it did not build or establish.",
      "Fulfilled",
      "Fulfilled",
      "Joshua records Israel taking possession of established Canaanite cities and territories. Cross-references: 6:10 → Genesis 13:15, Joshua 24:13; 6:11 → Matthew 19:23, Joshua 24:13; 6:12 → Colossians 2:8, Exodus 13:14. Concordances: 6:10 → buildedst, goodly, sware; 6:11 → diggedst, filledst, plantedst; 6:12 → beware, bondage, forget."
    ],
    [
      "Deuteronomy", 7, "7:1–5",
      "God will deliver the seven Canaanite nations to Israel for judgment and dispossession.",
      "Partial / ongoing",
      "Substantially fulfilled; incomplete because of disobedience",
      "Joshua records extensive conquest. Judges records Israel's failure to remove all the inhabitants. Cross-references: 7:1 → Acts 13:19, Genesis 15:18; 7:2 → Genesis 14:20, Exodus 23:32; 7:3 → 2 Corinthians 6:14, Joshua 23:12; 7:4 → Judges 2:20, Exodus 20:5; 7:5 → Exodus 23:24, Leviticus 26:1. Concordances: 7:1 → girgashites, mightier, hivites; 7:2 → utterly, smite, shew; 7:3 → marriages, daughter, neither; 7:4 → suddenly, following, kindled; 7:5 → groves, altars, graven."
    ],
    [
      "Deuteronomy", 7, "7:6–15",
      "If Israel keeps the covenant, God will grant love, fertility, agricultural abundance and protection from Egyptian diseases.",
      "Conditional",
      "Conditionally fulfilled",
      "Israel experiences periods of abundance and strength during covenant faithfulness, but not uninterrupted fulfillment because obedience was inconsistent. Cross-references: 7:6 → 1 Corinthians 6:19, Exodus 19:5; 7:7 → Matthew 7:14, Isaiah 51:2; 7:8 → Luke 1:55, Exodus 12:41; 7:9 → Romans 8:28, Genesis 17:7; 7:10 → John 15:23, Isaiah 59:18; 7:11 → John 14:15, Deuteronomy 8:11; 7:12 → Luke 1:55, Leviticus 26:3; 7:13 → Matthew 6:33, Exodus 23:25; 7:14 → Exodus 23:26, Leviticus 26:9; 7:15 → Exodus 9:11, Leviticus 26:3. Concordances: 7:6 → special, chosen, above; 7:7 → fewest, choose, number; 7:8 → bondmen, sworn, oath; 7:9 → keepeth, faithful, generations; 7:10 → repayeth, repay, slack; 7:11 → command, judgments, statutes; 7:12 → sware, judgments, hearken; 7:13 → kine, multiply, womb; 7:14 → female, barren, male; 7:15 → diseases, sickness, knowest."
    ],
    [
      "Deuteronomy", 7, "7:17–24",
      "God will drive out Canaan's nations gradually, and no opposing king will be able to stand if Israel obeys.",
      "Conditional",
      "Broadly fulfilled",
      "The conquest occurs progressively under Joshua and later leaders. Incomplete dispossession is attributed to Israel's unfaithfulness. Cross-references: 7:17 → Luke 9:47, Numbers 33:53; 7:18 → Joshua 8:1, Isaiah 41:10; 7:19 → Exodus 6:6, Joshua 3:10; 7:20 → Exodus 23:28, Joshua 24:12; 7:21 → 1 Corinthians 14:25, Numbers 14:42; 7:22 → Exodus 23:29, Joshua 15:63; 7:23 → 2 Thessalonians 1:9, Joshua 10:10; 7:24 → Romans 8:37, Joshua 1:5. Concordances: 7:17 → dispossess, can, nations; 7:18 → remember, afraid, pharaoh; 7:19 → temptations, whereby, signs; 7:20 → hornet, hide, destroyed; 7:21 → affrighted, terrible, mighty; 7:22 → consume, once, increase; 7:23 → destruction, destroyed, destroy; 7:24 → able, destroyed, destroy."
    ],
    [
      "Deuteronomy", 8, "8:1, 7–10",
      "Israel will enter and multiply in a fertile and resource-rich land.",
      "Fulfilled",
      "Fulfilled historically",
      "Israel enters Canaan and enjoys its agricultural resources. Cross-references: 8:1 → 1 Thessalonians 4:1, Psalms 119:4; 8:7 → Exodus 3:8, Isaiah 5:1; 8:8 → John 6:9, Isaiah 7:23; 8:9 → Joshua 22:8, Judges 18:10; 8:10 → 1 Timothy 4:4, Isaiah 5:1. Concordances: 8:1 → multiply, observe, sware; 8:7 → brooks, fountains, depths; 8:8 → vines, pomegranates, olive; 8:9 → scarceness, dig, lack; 8:10 → eaten, bless, full."
    ],
    [
      "Deuteronomy", 8, "8:11–20",
      "If Israel forgets God after becoming prosperous, the nation will perish like the Canaanite nations.",
      "Conditional",
      "Fulfilled historically",
      "Israel and Judah turn to idolatry and are conquered and exiled. Cross-references: 8:11 → Jeremiah 23:27, Hosea 2:8; 8:12 → Luke 17:28, Jeremiah 22:14; 8:13 → Luke 12:13, Genesis 13:1; 8:14 → 1 Corinthians 4:7, Jeremiah 23:27; 8:15 → 1 Corinthians 10:4, Isaiah 35:7; 8:16 → Romans 8:28, Exodus 16:15; 8:17 → 1 Corinthians 4:7, Isaiah 10:8; 8:18 → Jeremiah 23:27, Hosea 2:8; 8:19 → Luke 12:47, Joshua 23:13; 8:20 → Leviticus 26:27, Jeremiah 7:33. Concordances: 8:11 → keeping, beware, forget; 8:12 → goodly, eaten, houses; 8:13 → herds, multiply, multiplied; 8:14 → bondage, forget, lifted; 8:15 → flint, scorpions, drought; 8:16 → manna, humble, prove; 8:17 → gotten, wealth, power; 8:18 → wealth, establish, sware; 8:19 → testify, forget, worship; 8:20 → destroyeth, obedient, perish."
    ],
    [
      "Deuteronomy", 9, "9:1–3",
      "God will go before Israel and defeat strong nations, including the Anakim.",
      "Fulfilled",
      "Fulfilled broadly",
      "Joshua 10–11 records the defeat of major Canaanite coalitions and the Anakim. Cross-references: 9:1 → Numbers 33:51, Joshua 1:11; 9:2 → Exodus 9:11, Daniel 8:4; 9:3 → 2 Thessalonians 1:8, Exodus 23:23. Concordances: 9:1 → mightier, fenced, greater; 9:2 → tall, anak, anakims; 9:3 → consuming, quickly, drive."
    ],
    [
      "Deuteronomy", 11, "11:13–17",
      "Covenant obedience will bring seasonal rain and abundance; idolatry will bring drought and removal from the land.",
      "Conditional",
      "Both blessing and curse historically experienced",
      "Israel experiences prosperity during faithfulness and drought during apostasy, including the drought of 1 Kings 17. Exile later removes the nation from the land. Cross-references: 11:13 → Leviticus 26:4, Psalms 119:4; 11:14 → James 5:7, Leviticus 26:3–4; 11:15 → Leviticus 26:5, Joel 1:18; 11:16 → Luke 21:8, 1 Samuel 12:21; 11:17 → Leviticus 26:19–20, Joshua 23:13. Concordances: 11:13 → diligently, command, hearken; 11:14 → due, latter, season; 11:15 → grass, fields, mayest; 11:16 → deceived, aside, heed; 11:17 → yield, quickly, kindled."
    ],
    [
      "Deuteronomy", 11, "11:22–25",
      "Continued obedience will bring expanded territory and victory over opposing peoples.",
      "Conditional",
      "Partially fulfilled",
      "Israel's dominion reaches its broadest biblical extent under David and Solomon. Exact fulfillment of every boundary remains disputed. Cross-references: 11:22 → 2 Timothy 4:8, Genesis 2:24; 11:23 → Exodus 23:27, Joshua 23:9; 11:24 → Genesis 15:18, Exodus 23:31; 11:25 → Exodus 23:27, Joshua 1:5. Concordances: 11:22 → cleave, diligently, command; 11:23 → mightier, drive, greater; 11:24 → soles, yours, euphrates; 11:25 → dread, tread, able."
    ],
    [
      "Deuteronomy", 11, "11:26–28",
      "Israel faces a covenant choice between blessing for obedience and a curse for disobedience.",
      "Conditional",
      "Both outcomes occur historically",
      "Israel experiences covenant blessings during faithfulness and covenant judgments during rebellion. Cross-references: 11:26 → Galatians 3:10, Deuteronomy 30:1; 11:27 → Matthew 5:3, Leviticus 26:3; 11:28 → Matthew 25:41, Leviticus 26:14. Concordances: 11:26 → blessing, curse, set; 11:27 → blessing, obey, command; 11:28 → obey, aside, curse."
    ],
    [
      "Deuteronomy", 14, "14:2",
      "Israel is a holy people whom the LORD has chosen to be his peculiar possession above all the nations on the earth.",
      "Restatement",
      "Restatement of the covenant election",
      "This repeats the election stated in Deuteronomy 7:6 and Exodus 19:5–6. Cross-references: 14:2 → Titus 2:14, Exodus 19:5. Concordances: 14:2 → peculiar, chosen, above."
    ],
    [
      "Deuteronomy", 15, "15:4–6",
      "If Israel carefully obeys, poverty will be absent or greatly relieved, and Israel will lend to and rule over nations.",
      "Conditional",
      "Conditional and incompletely realized",
      "The stated condition was never maintained continuously. Periods of national wealth occurred, especially under Solomon. Cross-references: 15:4 → Isaiah 58:10–11, Proverbs 11:24; 15:5 → Philippians 1:27, Leviticus 26:3; 15:6 → Luke 6:35, 1 Kings 4:21. Concordances: 15:4 → greatly, possess, bless; 15:5 → carefully, observe, command; 15:6 → borrow, blesseth, lend."
    ],
    [
      "Deuteronomy", 15, "15:11",
      "Poor people will never cease entirely from the land.",
      "Ongoing",
      "Fulfilled and ongoing",
      "Poverty continues throughout biblical and subsequent history. Jesus cites the continuing presence of the poor in Matthew 26:11. Cross-references: 15:11 → Matthew 26:11, Exodus 23:11. Concordances: 15:11 → wide, needy, cease."
    ],
    [
      "Deuteronomy", 17, "17:14–15",
      "After entering Canaan, Israel will desire and appoint a king.",
      "Fulfilled",
      "Fulfilled",
      "Israel requests a king in 1 Samuel 8, and Saul is appointed. Cross-references: 17:14 → Leviticus 14:34, Joshua 1:13; 17:15 → Matthew 22:17, 1 Samuel 9:15. Concordances: 17:14 → possess, giveth, therein; 17:15 → choose, mayest, stranger."
    ],
    [
      "Deuteronomy", 18, "18:15–19",
      "God will raise up a Prophet like Moses from among Israel, and the people will be accountable for hearing him.",
      "Fulfilled",
      "New Testament application to Christ; broader prophetic application debated",
      "Acts 3:20–23 and Acts 7:37 apply the prophecy to Jesus. Some interpreters also see an immediate reference to the succession of Israelite prophets. Cross-references: 18:15 → Luke 2:32, Hosea 12:14; 18:16 → Hebrews 12:19, Jeremiah 1:9; 18:17 → Isaiah 50:4–5, Jeremiah 1:9; 18:18 → John 8:28, Psalms 2:6; 18:19 → Mark 16:16, Joshua 22:23. Concordances: 18:15 → raise, hearken, prophet; 18:16 → desiredst, horeb, assembly; 18:17 → well, spoken, have; 18:18 → raise, command, prophet; 18:19 → require, hearken, whosoever."
    ],
    [
      "Deuteronomy", 18, "18:20–22",
      "A presumptuous prophet whose prediction fails is exposed as false and is subject to judgment.",
      "Conditional",
      "Ongoing prophetic test",
      "The passage establishes a continuing test of predictive claims rather than forecasting one particular false prophet. Cross-references: 18:20 → Matthew 7:15, Jeremiah 14:14–15; 18:21 → 1 Thessalonians 5:24, Zechariah 2:13; 18:22 → 1 Kings 22:28, 2 Kings 20:1. Concordances: 18:20 → presume, gods, prophet; 18:21 → spoken, how, word; 18:22 → presumptuously, speaketh, follow."
    ],
    [
      "Deuteronomy", 19, "19:8–9",
      "If Israel faithfully obeys and God enlarges its territory, three additional cities of refuge are to be established.",
      "Conditional",
      "Fulfillment disputed",
      "Scripture does not clearly record the establishment of the three additional cities under the precise conditions stated. Cross-references: 19:8 → Genesis 15:18, Exodus 23:31; 19:9 → Joshua 20:7, Deuteronomy 11:22. Concordances: 19:8 → enlarge, sworn, promised; 19:9 → add, command, beside."
    ],
    [
      "Deuteronomy", 20, "20:1–4",
      "When Israel goes to covenant warfare under God's command, God will fight for the nation and grant victory.",
      "Conditional",
      "Conditionally fulfilled",
      "Israel receives major victories when acting under divine command, while unauthorized or unfaithful warfare often ends in defeat. Cross-references: 20:1 → Romans 8:31, Genesis 26:3; 20:2 → Numbers 10:8, Judges 20:27; 20:3 → Mark 16:6, Exodus 14:13; 20:4 → Romans 8:37, Exodus 14:14. Concordances: 20:1 → seest, goest, chariots; 20:2 → approach, nigh, battle; 20:3 → terrified, approach, tremble; 20:4 → fight, goeth, save."
    ],
    [
      "Deuteronomy", 25, "25:17–19",
      "Israel will eventually receive rest and blot out Amalek's remembrance.",
      "Partial / ongoing",
      "Gradually fulfilled; exact completion disputed",
      "Amalek is attacked under Saul, David and the sons of Simeon. Amalek later disappears as an identifiable biblical nation. Cross-references: 25:17 → Numbers 24:20, Exodus 17:8; 25:18 → Romans 3:18, Exodus 17:8; 25:19 → Joshua 6:3, 1 Chronicles 4:43. Concordances: 25:17 → amalek, remember, egypt; 25:18 → hindmost, feeble, faint; 25:19 → blot, amalek, remembrance."
    ],
    [
      "Deuteronomy", 27, "27:15–26",
      "Covenant curses rest upon those who commit specified idolatrous, immoral, violent or dishonest acts.",
      "Conditional",
      "Covenant sanctions ongoing",
      "These are judicial covenant declarations rather than one-time forecasts. Galatians 3:10 cites Deuteronomy 27:26 concerning the law's curse. Cross-references: 27:15 → Matthew 24:15, Genesis 9:25; 27:16 → Matthew 15:4, Exodus 20:12; 27:17 → Hosea 5:10, Job 24:2; 27:18 → Revelation 2:14, Isaiah 56:10; 27:19 → Micah 3:9, Malachi 3:5; 27:20 → 1 Corinthians 5:1, Genesis 49:4; 27:21 → Exodus 22:18–19, Leviticus 18:23; 27:22 → Leviticus 18:9, 2 Samuel 13:1; 27:23 → Leviticus 18:17, Leviticus 20:14; 27:24 → 2 Samuel 12:9, Exodus 20:13; 27:25 → Matthew 26:15, Micah 3:10; 27:26 → Matthew 25:41, Ezekiel 18:24. Concordances: 27:15 → craftsman, putteth, molten; 27:16 → setteth, cursed, amen; 27:17 → landmark, removeth, cursed; 27:18 → wander, cursed, amen; 27:19 → perverteth, fatherless, widow; 27:20 → uncovereth, skirt, lieth; 27:21 → lieth, cursed, amen; 27:22 → lieth, cursed, amen; 27:23 → lieth, cursed, amen; 27:24 → smiteth, secretly, cursed; 27:25 → innocent, person, cursed; 27:26 → confirmeth, cursed, amen."
    ],
    [
      "Deuteronomy", 28, "28:1–14",
      "Full covenant obedience will bring national prosperity, fertility, victory, leadership and agricultural abundance.",
      "Conditional",
      "Conditionally and periodically fulfilled",
      "Israel experiences substantial prosperity under faithful rulers, particularly David and Solomon, but never maintains perfect national obedience. Cross-references: 28:1 → Romans 2:7, Exodus 23:22; 28:2 → 1 Timothy 4:8, Zechariah 1:6; 28:3 → Genesis 26:12, Isaiah 65:21; 28:4 → 1 Timothy 4:8, Genesis 22:17; 28:5 → Deuteronomy 28:17, Deuteronomy 28:45; 28:6 → Numbers 22:12, 2 Samuel 3:25; 28:7 → Leviticus 26:7, Joshua 8:22; 28:8 → Matthew 6:26, Leviticus 25:21; 28:9 → 2 Thessalonians 3:3, Genesis 17:7; 28:10 → Revelation 3:9, Exodus 12:33; 28:11 → Leviticus 26:9, Psalms 132:11; 28:12 → Leviticus 26:4, Joel 2:23; 28:13 → Philippians 1:27, Numbers 24:18; 28:14 → Isaiah 30:21, Joshua 23:6. Concordances: 28:1 → diligently, observe, command; 28:2 → blessings, overtake, hearken; 28:3 → field, blessed, city; 28:4 → kine, flocks, increase; 28:5 → basket, store, blessed; 28:6 → comest, goest, blessed; 28:7 → smitten, flee, rise; 28:8 → storehouses, settest, blessing; 28:9 → establish, sworn, commandments; 28:10 → afraid, see, called; 28:11 → plenteous, goods, sware; 28:12 → borrow, lend, treasure; 28:13 → tail, beneath, observe; 28:14 → aside, command, serve."
    ],
    [
      "Deuteronomy", 28, "28:15–24",
      "Disobedience will bring disease, fever, drought, crop failure and frustration.",
      "Conditional",
      "Fulfilled repeatedly",
      "Kings, Chronicles and the prophets record epidemics, droughts and crop failures during periods of covenant rebellion. Cross-references: 28:15 → Romans 2:8, Leviticus 26:14; 28:16 → Genesis 3:17, 1 Kings 17:1; 28:17 → Luke 16:25, Psalms 69:22; 28:18 → Luke 23:29, Leviticus 26:19; 28:19 → 2 Chronicles 15:5, Judges 5:6; 28:20 → John 3:36, Leviticus 26:31; 28:21 → Matthew 26:7, Leviticus 26:25; 28:22 → Leviticus 26:16, Jeremiah 14:12; 28:23 → Leviticus 26:19, 1 Kings 17:1; 28:24 → Genesis 19:24, Isaiah 5:24. Concordances: 28:15 → curses, overtake, observe; 28:16 → cursed, field, city; 28:17 → basket, store, cursed; 28:18 → kine, cursed, flocks; 28:19 → comest, goest, cursed; 28:20 → settest, cursing, vexation; 28:21 → cleave, pestilence, goest; 28:22 → extreme, inflammation, consumption; 28:23 → iron, brass, head; 28:24 → powder, rain, dust."
    ],
    [
      "Deuteronomy", 28, "28:25–35",
      "Disobedient Israel will suffer military defeat, oppression, robbery, family loss and physical affliction.",
      "Conditional",
      "Fulfilled repeatedly",
      "The periods of the judges, the Assyrian invasions and the Babylonian conquest exhibit these judgments. Cross-references: 28:25 → Luke 21:24, Leviticus 26:17; 28:26 → 1 Samuel 17:46, Isaiah 34:3; 28:27 → Exodus 9:9–11, Isaiah 3:17; 28:28 → Luke 21:25, Isaiah 6:9; 28:29 → Romans 11:7, Psalms 69:23; 28:30 → Isaiah 5:9, Jeremiah 6:12; 28:31 → Judges 6:1, Job 1:14; 28:32 → Jeremiah 15:7, Ezekiel 24:25; 28:33 → Leviticus 26:16, Isaiah 1:7; 28:34 → Revelation 16:10, Isaiah 33:14; 28:35 → Isaiah 1:6, Job 2:6–7. Concordances: 28:25 → kingdoms, smitten, removed; 28:26 → fray, carcase, air; 28:27 → itch, botch, scab; 28:28 → blindness, madness, astonishment; 28:29 → gropeth, grope, noonday; 28:30 → betroth, grapes, plant; 28:31 → rescue, violently, restored; 28:32 → longing, fail, look; 28:33 → crushed, labours, alway; 28:34 → mad, sight, eyes; 28:35 → botch, sole, legs."
    ],
    [
      "Deuteronomy", 28, "28:36–37",
      "Israel and its king will be taken to a foreign nation, where the people will become an astonishment and proverb.",
      "Conditional",
      "Fulfilled historically",
      "Israelite and Judean kings are taken captive, and the people are exiled by Assyria and Babylon. Cross-references: 28:36 → 1 Samuel 12:25, 2 Kings 24:12; 28:37 → 1 Kings 9:7, 2 Chronicles 7:20. Concordances: 28:36 → nation, wood, stone; 28:37 → byword, proverb, astonishment."
    ],
    [
      "Deuteronomy", 28, "28:38–48",
      "Agricultural failure and economic servitude to foreign enemies will follow persistent disobedience.",
      "Conditional",
      "Fulfilled historically",
      "The prophets describe failed harvests, taxation, siege and service to foreign powers before and during the exiles. Cross-references: 28:38 → Exodus 10:14, Isaiah 5:10; 28:39 → Isaiah 5:10, Joel 2:2; 28:40 → Micah 6:15, Psalms 23:5; 28:41 → 2 Kings 24:14, Isaiah 65:23; 28:42 → Amos 4:9, 1 Kings 8:37; 28:43 → John 18:31, Judges 2:3; 28:44 → Lamentations 1:5, Deuteronomy 28:12; 28:45 → Leviticus 26:28, Isaiah 1:20; 28:46 → 1 Corinthians 10:11, Isaiah 8:18; 28:47 → 1 Timothy 6:17, 2 Chronicles 12:8; 28:48 → Matthew 11:29, 2 Chronicles 12:8. Concordances: 28:38 → locust, consume, carry; 28:39 → worms, dress, grapes; 28:40 → anoint, olive, coasts; 28:41 → beget, enjoy, captivity; 28:42 → locust, consume, trees; 28:43 → low, get, stranger; 28:44 → tail, lend, head; 28:45 → hearkenedst, curses, overtake; 28:46 → wonder, sign, seed; 28:47 → servedst, joyfulness, gladness; 28:48 → hunger, want, thirst."
    ],
    [
      "Deuteronomy", 28, "28:49–57",
      "A fierce nation from afar will besiege Israel's cities, causing extreme famine and cannibalism.",
      "Conditional",
      "Fulfilled; precise applications disputed",
      "Assyrian and Babylonian invasions broadly fulfill the passage. Cannibalism during siege is recorded in 2 Kings 6:28–29 and Lamentations 4:10. Some interpreters also apply the eagle imagery to Rome. Cross-references: 28:49 → Matthew 24:28, Numbers 24:24; 28:50 → Luke 19:44, Isaiah 47:6; 28:51 → Leviticus 26:26, Isaiah 1:7; 28:52 → Matthew 22:7, Leviticus 26:25; 28:53 → Matthew 24:19, Leviticus 26:29; 28:54 → Matthew 7:9, Isaiah 49:15; 28:55 → Jeremiah 5:10, Jeremiah 34:2; 28:56 → Isaiah 3:16, Lamentations 4:3; 28:57 → Genesis 49:10, Isaiah 49:15. Concordances: 28:49 → flieth, swift, eagle; 28:50 → regard, fierce, countenance; 28:51 → kine, either, flocks; 28:52 → trustedst, besiege, fenced; 28:53 → straitness, siege, distress; 28:54 → delicate, bosom, tender; 28:55 → straitness, siege, distress; 28:56 → delicateness, tenderness, adventure; 28:57 → straitness, siege, secretly."
    ],
    [
      "Deuteronomy", 28, "28:58–68",
      "Continued rebellion will bring extraordinary plagues, population reduction, worldwide scattering, fear and a return toward Egyptian bondage.",
      "Partial / ongoing",
      "Broadly fulfilled; some details disputed",
      "Assyrian and Babylonian conquest, later diaspora and forced displacement correspond to much of the warning. Jeremiah 43 records a remnant returning to Egypt. The reference to ships and unsuccessful sale into slavery has several interpretations. Cross-references: 28:58 → Hebrews 10:30, Leviticus 26:14; 28:59 → Mark 13:19, 1 Kings 9:7; 28:60 → Exodus 9:14, Deuteronomy 7:15; 28:61 → Deuteronomy 4:25, Deuteronomy 29:21; 28:62 → Mark 13:20, Leviticus 26:22; 28:63 → Luke 15:6, Isaiah 1:24; 28:64 → Luke 21:24, Leviticus 26:33; 28:65 → Matthew 24:8, Leviticus 26:16; 28:66 → Hebrews 10:27, Lamentations 1:13; 28:67 → Revelation 9:6, Job 7:3–4; 28:68 → Luke 21:24, Jeremiah 44:12. Concordances: 28:58 → fearful, glorious, observe; 28:59 → continuance, sicknesses, wonderful; 28:60 → diseases, cleave, moreover; 28:61 → sickness, plague, destroyed; 28:62 → whereas, wouldest, stars; 28:63 → plucked, nought, multiply; 28:64 → scatter, wood, stone; 28:65 → failing, sole, ease; 28:66 → assurance, doubt, hang; 28:67 → wherewith, morning, sight; 28:68 → bondwomen, bondmen, ships."
    ],
    [
      "Deuteronomy", 29, "29:22–28",
      "Future generations and foreign visitors will see the land's devastation and understand that Israel was exiled for abandoning the covenant.",
      "Fulfilled",
      "Fulfilled historically",
      "Jerusalem and the land are devastated by Babylon. Biblical writers explicitly attribute the exile to covenant violation. Cross-references: 29:22 → Genesis 19:24, Jeremiah 19:8; 29:23 → Luke 17:29, Genesis 19:24; 29:24 → Romans 2:5, Leviticus 26:32; 29:25 → Hebrews 8:9, 1 Kings 9:8; 29:26 → Jeremiah 19:3, Judges 2:12; 29:27 → Leviticus 26:14, 1 Kings 14:15; 29:28 → Luke 21:23, 1 Kings 14:15. Concordances: 29:22 → sicknesses, plagues, generation; 29:23 → admah, zeboim, overthrew; 29:24 → meaneth, heat, anger; 29:25 → forsaken, covenant, fathers; 29:26 → worshipped, served, knew; 29:27 → curses, kindled, book; 29:28 → rooted, indignation, wrath."
    ],
    [
      "Deuteronomy", 30, "30:1–5",
      "After experiencing blessing, curse and dispersion, repentant Israel will be gathered and restored to the land.",
      "Partial / ongoing",
      "Historically inaugurated; full scope disputed",
      "The return from Babylon fulfills the prophecy in part. Jewish and Christian interpreters disagree concerning a broader future gathering. Cross-references: 30:1 → Luke 15:17, Nehemiah 1:9; 30:2 → 2 Corinthians 3:16, Leviticus 26:40; 30:3 → Romans 11:23, Isaiah 27:12; 30:4 → Nehemiah 1:9, Isaiah 11:11; 30:5 → Jeremiah 29:14, Ezekiel 36:11. Concordances: 30:1 → driven, blessing, curse; 30:2 → obey, command, return; 30:3 → compassion, scattered, captivity; 30:4 → outmost, fetch, driven; 30:5 → possessed, multiply, possess."
    ],
    [
      "Deuteronomy", 30, "30:6–10",
      "God will circumcise the people's hearts, restore blessing and place covenant judgments upon their enemies.",
      "Partial / ongoing",
      "Spiritual and eschatological application disputed",
      "Post-exilic restoration provides an initial fulfillment. Romans 2:29 and related passages use heart-circumcision language spiritually. Some interpreters expect a future national fulfillment. Cross-references: 30:6 → Romans 8:28, Jeremiah 4:4; 30:7 → Numbers 24:9, Isaiah 10:12; 30:8 → Romans 11:26, Isaiah 1:25; 30:9 → Luke 15:6, Leviticus 26:4; 30:10 → Acts 3:19, Nehemiah 1:9. Concordances: 30:6 → circumcise, mayest, live; 30:7 → curses, persecuted, hate; 30:8 → obey, command, commandments; 30:9 → plenteous, rejoiced, cattle; 30:10 → statutes, hearken, commandments."
    ],
    [
      "Deuteronomy", 30, "30:15–20",
      "Choosing obedience and covenant faithfulness will bring life in the land; turning away will bring death and loss of the land.",
      "Conditional",
      "Both outcomes historically demonstrated",
      "Israel enjoys the land under covenant blessing but later suffers conquest and exile because of persistent disobedience. Cross-references: 30:15 → Mark 16:16, Jeremiah 21:8; 30:16 → Matthew 22:37, Joshua 23:11; 30:17 → John 3:19, 1 Samuel 12:25; 30:18 → Joshua 23:15, Isaiah 63:17; 30:19 → Acts 2:39, Isaiah 1:2; 30:20 → John 11:25, Leviticus 18:5. Concordances: 30:15 → death, life, see; 30:16 → multiply, goest, possess; 30:17 → drawn, worship, serve; 30:18 → denounce, passest, prolong; 30:19 → cursing, record, choose; 30:20 → cleave, obey, length."
    ],
    [
      "Deuteronomy", 31, "31:3–6",
      "God will go before Israel, Joshua will lead, and the Canaanite nations will be delivered into Israel's hand.",
      "Fulfilled",
      "Fulfilled",
      "Joshua leads Israel across Jordan and defeats major Canaanite powers. Cross-references: 31:3 → Hebrews 4:8, Joshua 1:2; 31:4 → Exodus 23:28, Joshua 24:12; 31:5 → Exodus 23:32, Numbers 33:52; 31:6 → Hebrews 13:5, Genesis 26:24. Concordances: 31:3 → possess, joshua, destroy; 31:4 → og, sihon, amorites; 31:5 → commandments, face, commanded; 31:6 → courage, forsake, fail."
    ],
    [
      "Deuteronomy", 31, "31:7–8",
      "Joshua will bring Israel into the promised land and distribute its inheritance.",
      "Fulfilled",
      "Fulfilled",
      "The book of Joshua records the conquest and division of Canaan. Cross-references: 31:7 → John 1:17, Joshua 1:6; 31:8 → Romans 8:31, Genesis 28:15. Concordances: 31:7 → courage, sworn, inherit; 31:8 → dismayed, forsake, fail."
    ],
    [
      "Deuteronomy", 31, "31:16–18",
      "After Moses' death, Israel will turn to foreign gods, break the covenant and experience divine judgment.",
      "Fulfilled",
      "Fulfilled repeatedly",
      "Judges, Kings and Chronicles record Israel's repeated apostasy and resulting oppression, conquest and exile. Cross-references: 31:16 → Acts 13:36, Genesis 25:8; 31:17 → Numbers 14:42, 1 Chronicles 28:9; 31:18 → Isaiah 5:25, Jeremiah 33:5. Concordances: 31:16 → whoring, forsake, sleep; 31:17 → evils, befall, troubles; 31:18 → evils, hide, wrought."
    ],
    [
      "Deuteronomy", 31, "31:20–21",
      "After becoming prosperous in the land, Israel will turn to other gods, and the Song of Moses will testify against the nation.",
      "Fulfilled",
      "Fulfilled",
      "Israel's prosperity is followed by idolatry under the judges and kings. Later biblical writers repeatedly appeal to the covenant's warnings. Cross-references: 31:20 → Exodus 3:8, Jeremiah 31:32; 31:21 → Acts 4:28, Genesis 8:21. Concordances: 31:20 → waxen, floweth, provoke; 31:21 → befallen, evils, troubles."
    ],
    [
      "Deuteronomy", 31, "31:27–29",
      "Israel will become corrupt after Moses' death, and evil will befall the nation in later days.",
      "Fulfilled",
      "Fulfilled historically; ultimate scope disputed",
      "The nation's corruption begins during the period of the judges and continues through the monarchy and exiles. Whether “latter days” has an additional end-time application is disputed. Cross-references: 31:27 → Acts 7:51, 1 Samuel 12:15; 31:28 → Luke 19:40, Genesis 49:1; 31:29 → Luke 19:42, Genesis 49:1. Concordances: 31:27 → stiff, rebellion, rebellious; 31:28 → record, officers, tribes; 31:29 → befall, corrupt, latter."
    ],
    [
      "Deuteronomy", 32, "32:15–18",
      "Prosperous Israel, called Jeshurun, will forsake God and turn to strange gods.",
      "Fulfilled",
      "Fulfilled",
      "Israel repeatedly adopts Canaanite and foreign worship during the judges and monarchy. Cross-references: 32:15 → Acts 28:27, 1 Samuel 2:29; 32:16 → 1 Corinthians 10:22, Leviticus 18:27; 32:17 → 1 Timothy 4:1, Jeremiah 19:4; 32:18 → Isaiah 17:10, Hosea 8:14. Concordances: 32:15 → kicked, jeshurun, lightly; 32:16 → jealousy, provoked, strange; 32:17 → newly, sacrificed, devils; 32:18 → unmindful, formed, forgotten."
    ],
    [
      "Deuteronomy", 32, "32:19–26",
      "God will respond to Israel's idolatry with rejection, jealousy, famine, pestilence, violence and national calamity.",
      "Fulfilled",
      "Fulfilled historically",
      "These judgments occur throughout Israel's later history. Romans 10:19 cites the statement about provoking Israel through a people who were not previously God's covenant nation. Cross-references: 32:19 → Revelation 3:16, Leviticus 26:11; 32:20 → Luke 18:8, Isaiah 7:9; 32:21 → Romans 9:25, 1 Kings 14:9; 32:22 → Matthew 18:9, Numbers 16:35; 32:23 → Matthew 24:7, Leviticus 26:18; 32:24 → Genesis 3:14, Leviticus 26:22; 32:25 → 2 Corinthians 7:5, Leviticus 26:25; 32:26 → Luke 21:24, Leviticus 26:33. Concordances: 32:19 → provoking, abhorred, daughters; 32:20 → froward, hide, generation; 32:21 → vanities, move, jealousy; 32:22 → lowest, foundations, consume; 32:23 → mischiefs, spend, heap; 32:24 → poison, serpents, hunger; 32:25 → suckling, gray, hairs; 32:26 → corners, scatter, remembrance."
    ],
    [
      "Deuteronomy", 32, "32:27–35",
      "God will limit enemy boasting and reserve vengeance and recompense for the appointed time.",
      "Partial / ongoing",
      "Historically demonstrated; ultimate judgment ongoing",
      "Powers used to discipline Israel, including Assyria and Babylon, are themselves judged. The passage also supports the broader biblical expectation of final divine judgment. Cross-references: 32:27 → 1 Kings 20:28, Isaiah 10:8; 32:28 → Matthew 13:14, Isaiah 27:11; 32:29 → Luke 19:41, Isaiah 10:3; 32:30 → Matthew 18:25, Leviticus 26:8; 32:31 → Exodus 8:6, Numbers 23:8; 32:32 → Matthew 11:24, Isaiah 5:4; 32:33 → Romans 3:13, Jeremiah 8:14; 32:34 → Romans 2:5, Hosea 13:12; 32:35 → Luke 18:7, Isaiah 5:19. Concordances: 32:27 → strangely, behave, adversaries; 32:28 → void, nation, counsel; 32:29 → understood, latter, consider; 32:30 → chase, flight, except; 32:31 → judges, rock, enemies; 32:32 → clusters, gall, gomorrah; 32:33 → venom, asps, poison; 32:34 → store, sealed, treasures; 32:35 → slide, calamity, recompence."
    ],
    [
      "Deuteronomy", 32, "32:36–43",
      "God will judge, vindicate his servants, avenge his enemies and show mercy to his land and people.",
      "Partial / ongoing",
      "Historically inaugurated; final scope disputed",
      "Israel experiences repeated deliverance and restoration. Hebrews 10:30 cites the language of divine vengeance, and Romans 15:10 cites the call for nations to rejoice with God's people. Cross-references: 32:36 → Hebrews 10:30, Exodus 32:14; 32:37 → Jeremiah 11:12, Judges 10:14; 32:38 → Hosea 2:8, Zephaniah 2:11; 32:39 → John 8:24, 2 Kings 20:5; 32:40 → Hebrews 6:17, Exodus 6:8; 32:41 → Mark 1:2, Psalms 149:9; 32:42 → Isaiah 34:6, Jeremiah 16:10; 32:43 → Luke 2:10, Genesis 12:3. Concordances: 32:36 → repent, seeth, shut; 32:37 → trusted, rock, gods; 32:38 → protection, drank, sacrifices; 32:39 → wound, heal, alive; 32:40 → lift, live, ever; 32:41 → whet, glittering, render; 32:42 → revenges, drunk, arrows; 32:43 → avenge, render, adversaries."
    ],
    [
      "Deuteronomy", 33, "33:6 — Reuben",
      "Reuben is blessed to survive and continue as a tribe.",
      "Fulfilled",
      "Broadly fulfilled",
      "Reuben continues as an identifiable tribe in Israel, although it does not attain national leadership. Cross-references: 33:6 → Genesis 49:3, Numbers 32:31. Concordances: 33:6 → few, reuben, live."
    ],
    [
      "Deuteronomy", 33, "33:7 — Judah",
      "Judah will receive divine help against its enemies and be brought to its people.",
      "Fulfilled",
      "Broadly fulfilled",
      "Judah becomes the leading royal tribe and receives repeated victories, especially under David. Cross-references: 33:7 → Luke 19:27, Genesis 49:8. Concordances: 33:7 → sufficient, blessing, help."
    ],
    [
      "Deuteronomy", 33, "33:8–11 — Levi",
      "Levi will teach God's law, offer incense and sacrifices and receive protection in priestly service.",
      "Fulfilled",
      "Fulfilled institutionally",
      "The Levites and Aaronic priests teach the law and conduct sanctuary worship throughout Israel's history. Cross-references: 33:8 → Hebrews 7:26, Psalms 16:10; 33:9 → Matthew 10:37, Malachi 2:5; 33:10 → Hebrews 7:25, 1 Samuel 2:28; 33:11 → Luke 10:10, Isaiah 29:21. Concordances: 33:8 → massah, thummim, meribah; 33:9 → observed, acknowledge, knew; 33:10 → teach, incense, judgments; 33:11 → accept, substance, loins."
    ],
    [
      "Deuteronomy", 33, "33:12 — Benjamin",
      "Benjamin will dwell safely near the LORD and under divine protection.",
      "Fulfilled",
      "Broad historical fulfillment",
      "Jerusalem and the temple area lie on or near the border of Benjamin, giving the tribe a special association with the sanctuary. Cross-references: 33:12 → Matthew 23:37, 2 Chronicles 15:2. Concordances: 33:12 → safety, shoulders, cover."
    ],
    [
      "Deuteronomy", 33, "33:13–17 — Joseph",
      "The tribes of Joseph will receive fertile land, strength and prominence among Israel.",
      "Fulfilled",
      "Broadly fulfilled",
      "Ephraim and Manasseh possess extensive and productive territories and become powerful tribes. Cross-references: 33:13 → Genesis 27:28, Isaiah 18:4; 33:14 → 1 Timothy 6:17, Leviticus 26:4; 33:15 → James 5:7, Genesis 49:26; 33:16 → Mark 12:26, Genesis 49:26; 33:17 → Genesis 48:19, Numbers 23:22. Concordances: 33:13 → coucheth, beneath, dew; 33:14 → fruits, moon, precious; 33:15 → lasting, ancient, hills; 33:16 → bush, fulness, separated; 33:17 → unicorns, firstling, push."
    ],
    [
      "Deuteronomy", 33, "33:18–19 — Zebulun and Issachar",
      "Zebulun and Issachar will prosper through their activities, call peoples to the mountain and benefit from seas and hidden treasures.",
      "Disputed",
      "Broad fulfillment claimed; details uncertain",
      "The blessing is commonly associated with northern trade, agriculture and worship, but the exact meaning of several expressions is debated. Cross-references: 33:18 → Genesis 49:13, Joshua 19:11; 33:19 → 1 Peter 2:5, Exodus 15:17. Concordances: 33:18 → issachar, zebulun, tents; 33:19 → suck, seas, sand."
    ],
    [
      "Deuteronomy", 33, "33:20–21 — Gad",
      "Gad will receive enlarged territory, act with military strength and occupy an eastern portion.",
      "Fulfilled",
      "Broadly fulfilled",
      "Gad receives territory east of Jordan and becomes known for capable warriors. Cross-references: 33:20 → Genesis 9:26, 1 Chronicles 5:18; 33:21 → Numbers 32:1, Joshua 1:14. Concordances: 33:20 → enlargeth, teareth, dwelleth; 33:21 → seated, lawgiver, provided."
    ],
    [
      "Deuteronomy", 33, "33:22 — Dan",
      "Dan is compared to a lion's whelp leaping from Bashan.",
      "Disputed",
      "Possible tribal fulfillment",
      "The language may anticipate Dan's later northward migration near Bashan, recorded in Judges 18, but the connection is not explicit. Cross-references: 33:22 → Genesis 49:16, Judges 13:24. Concordances: 33:22 → whelp, leap, bashan."
    ],
    [
      "Deuteronomy", 33, "33:23 — Naphtali",
      "Naphtali will be satisfied with favor and possess territory toward the west and south.",
      "Fulfilled",
      "Broad geographical fulfillment",
      "Naphtali receives fertile territory in northern Canaan. The precise geographical wording varies in interpretation. Cross-references: 33:23 → Matthew 4:13, Genesis 49:21. Concordances: 33:23 → satisfied, naphtali, blessing."
    ],
    [
      "Deuteronomy", 33, "33:24–25 — Asher",
      "Asher will be blessed with children, oil, security and enduring strength.",
      "Fulfilled",
      "Broadly fulfilled",
      "Asher receives agriculturally rich territory known for olive production. Some details remain poetic rather than tied to one event. Cross-references: 33:24 → Acts 7:10, Genesis 49:20; 33:25 → 1 Corinthians 10:13, Joshua 14:11. Concordances: 33:24 → dip, acceptable, asher; 33:25 → shoes, iron, brass."
    ],
    [
      "Deuteronomy", 33, "33:26–29 — Israel",
      "Israel will dwell in safety under God's protection and triumph over enemies.",
      "Partial / ongoing",
      "Historically fulfilled in periods; ultimate scope disputed",
      "Israel experiences security and victory under Joshua, David and other faithful leaders. Continuous and final fulfillment is interpreted in different ways. Cross-references: 33:26 → Exodus 8:6, Isaiah 19:1; 33:27 → Luke 13:34, Genesis 49:24; 33:28 → Revelation 21:27, Genesis 27:28; 33:29 → Revelation 1:16, Numbers 23:20. Concordances: 33:26 → jeshurun, sky, rideth; 33:27 → underneath, arms, refuge; 33:28 → drop, safety, fountain; 33:29 → liars, excellency, happy."
    ],
    [
      "Deuteronomy", 34, "34:4",
      "The LORD confirms that the land shown to Moses is the land he swore to Abraham, Isaac and Jacob, saying, I will give it to your seed.",
      "Restatement",
      "Restatement; the land is later possessed under Joshua",
      "Moses sees the land but dies outside it. The oath repeats the patriarchal land promise, and Israel enters under Joshua. Cross-references: 34:4 → John 1:17, Genesis 12:7. Concordances: 34:4 → sware, caused, thither."
    ]
  ];
  /*
   * Convert rows into the object structure used by the original app.
   */
  data.push(...pack2Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order and chapter counts.
   * Missing chapters automatically receive a "no new prophecy" row.
   */
  const addedBookOrder = [
    "Genesis",
    "Exodus",
    "Leviticus",
    "Numbers",
    "Deuteronomy"
  ];
  const addedChapterCounts = {
    Genesis: 50,
    Exodus: 40,
    Leviticus: 27,
    Numbers: 36,
    Deuteronomy: 34
  };
  addedBookOrder.forEach(book => {
    for (
      let chapter = 1;
      chapter <= addedChapterCounts[book];
      chapter++
    ) {
      const chapterAlreadyExists = data.some(row =>
        row.book === book && row.chapter === chapter
      );
      if (!chapterAlreadyExists) {
        data.push({
          book,
          chapter,
          passage: "—",
          prophecy: "No new explicit predictive prophecy.",
          category: "No explicit prophecy",
          status: "—",
          fulfillment:
            "No new explicit divine prediction, covenant forecast or " +
            "prophetic blessing is catalogued in this chapter under the " +
            "stated method."
        });
      }
    }
  });
  /*
   * Add a Book filter to the existing controls.
   */
  const controlsContainer = document.querySelector(".controls");
  controlsContainer.style.gridTemplateColumns =
    "repeat(auto-fit, minmax(170px, 1fr))";
  const bookFilterElement = document.createElement("select");
  bookFilterElement.id = "bookFilter";
  bookFilterElement.setAttribute("aria-label", "Filter by book");
  bookFilterElement.innerHTML =
    '<option value="">All books</option>' +
    addedBookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  controlsContainer.insertBefore(
    bookFilterElement,
    chapterFilter
  );
  /*
   * Rebuild the chapter filter whenever a book is selected.
   */
  function rebuildChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? addedChapterCounts[selectedBook]
      : Math.max(...Object.values(addedChapterCounts));
    chapterFilter.innerHTML =
      '<option value="">All chapters</option>';
    for (let chapter = 1; chapter <= maximumChapter; chapter++) {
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
  rebuildChapterFilter();
  /*
   * Replace the original sorting function so canonical book order
   * is preserved.
   */
  compareRows = function(a, b) {
    const bookA = addedBookOrder.indexOf(a.book);
    const bookB = addedBookOrder.indexOf(b.book);
    if (sortKey === "book") {
      const bookDifference = (bookA - bookB) * sortDirection;
      if (bookDifference !== 0) {
        return bookDifference;
      }
      const chapterDifference =
        (Number(a.chapter) - Number(b.chapter)) * sortDirection;
      if (chapterDifference !== 0) {
        return chapterDifference;
      }
      return String(a.passage).localeCompare(
        String(b.passage),
        undefined,
        { numeric: true, sensitivity: "base" }
      ) * sortDirection;
    }
    if (sortKey === "chapter") {
      if (bookA !== bookB) {
        return bookA - bookB;
      }
      const chapterDifference =
        (Number(a.chapter) - Number(b.chapter)) * sortDirection;
      if (chapterDifference !== 0) {
        return chapterDifference;
      }
      return String(a.passage).localeCompare(
        String(b.passage),
        undefined,
        { numeric: true, sensitivity: "base" }
      );
    }
    const first = String(a[sortKey] ?? "");
    const second = String(b[sortKey] ?? "");
    const primaryComparison = first.localeCompare(
      second,
      undefined,
      { numeric: true, sensitivity: "base" }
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
   * Replace the original filter function so it recognizes books.
   */
  getFilteredRows = function() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedBook = bookFilterElement.value;
    const selectedChapter = chapterFilter.value;
    const selectedCategory = categoryFilter.value;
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
          query === "" || searchableText.includes(query);
        const matchesBook =
          selectedBook === "" ||
          row.book === selectedBook;
        const matchesChapter =
          selectedChapter === "" ||
          row.chapter === Number(selectedChapter);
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
  bookFilterElement.addEventListener("change", () => {
    rebuildChapterFilter();
    renderTable();
  });
  /*
   * Ensure Reset also resets the added Book filter.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildChapterFilter();
    renderTable();
  });
  /*
   * Replace the old Genesis-only CSV export button listener.
   */
  const replacementExportButton = exportButton.cloneNode(true);
  exportButton.parentNode.replaceChild(
    replacementExportButton,
    exportButton
  );
  function quoteCSV(value) {
    return '"' + String(value).replace(/"/g, '""') + '"';
  }
  function exportPentateuchCSV() {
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
    const csv = "\uFEFF" + rows
      .map(row => row.map(quoteCSV).join(","))
      .join("\r\n");
    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      "kjv-prophecies-genesis-through-deuteronomy.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPentateuchCSV
  );
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Deuteronomy",
    "Books 1–5: Genesis through Deuteronomy — " +
      "book-by-book and chapter-by-chapter"
  );
  renderTable();
})();
