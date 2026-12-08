
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 3: Joshua through Esther
   *
   * Requires the Genesis–Deuteronomy data and interface.
   */
  if (document.body.dataset.prophecyPack3Loaded === "true") {
    console.warn("Prophecy Data Pack 3 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack3Loaded = "true";
  const pack3Rows = [
    [
      "Joshua", 1, "1:2–4",
      "Israel will cross Jordan and receive the land extending from the wilderness and Lebanon toward the Euphrates and the Mediterranean Sea.",
      "Partial / ongoing",
      "Historically fulfilled in substantial measure; exact extent disputed",
      "Israel crosses Jordan and occupies Canaan. Joshua 21:43–45 describes God's promises as fulfilled, although interpreters disagree about the permanent possession and precise maximum boundaries. Cross-references: 1:2 → Hebrews 7:23, Genesis 17:8; 1:3 → Titus 1:2, Deuteronomy 11:24; 1:4 → Genesis 15:18, Exodus 23:31. Concordances: 1:2 → arise, jordan, dead; 1:3 → sole, tread, foot; 1:4 → euphrates, hittites, coast."
    ],
    [
      "Joshua", 1, "1:5–6",
      "No enemy will successfully stand against Joshua throughout his life, and God will be with him as he was with Moses.",
      "Fulfilled",
      "Fulfilled during Joshua's leadership",
      "Joshua defeats the principal Canaanite coalitions and successfully distributes the land. Joshua 23:9 says no opposing people had been able to stand before Israel. Cross-references: 1:5 → Matthew 28:20, Exodus 3:12; 1:6 → 1 Corinthians 16:13, Genesis 12:7. Concordances: 1:5 → forsake, fail, able; 1:6 → courage, divide, sware."
    ],
    [
      "Joshua", 1, "1:10–11",
      "Israel will cross Jordan within three days to begin possessing the land.",
      "Fulfilled",
      "Fulfilled",
      "The officers prepare Israel, and the nation crosses Jordan in Joshua 3–4. Cross-references: 1:10 → Joshua 3:2, Genesis 40:2; 1:11 → Deuteronomy 3:18, 2 Kings 20:5. Concordances: 1:10 → officers, joshua, commanded; 1:11 → victuals, prepare, possess."
    ],
    [
      "Joshua", 2, "2:12–14, 18–21",
      "Rahab and the members of her household gathered in her house will be preserved when Israel captures Jericho, provided that she keeps the agreement.",
      "Conditional",
      "Conditional and fulfilled",
      "Rahab follows the instructions, and Joshua preserves her household in Joshua 6:22–25. Cross-references: 2:12 → James 2:13, Exodus 12:13; 2:13 → Joshua 2:12, Joshua 6:23; 2:14 → Matthew 5:7, Numbers 10:29; 2:18 → Acts 11:14, Genesis 12:2; 2:19 → Matthew 24:17, Exodus 12:13; 2:20 → Proverbs 11:13, Joshua 2:17; 2:21 → Matthew 7:24, Exodus 12:28. Concordances: 2:12 → token, kindness, swear; 2:13 → sisters, lives, alive; 2:14 → kindly, yours, business; 2:18 → thread, window, line; 2:19 → guiltless, street, doors; 2:20 → quit, business, utter; 2:21 → window, line, scarlet."
    ],
    [
      "Joshua", 3, "3:5",
      "God will perform wonders among Israel on the following day.",
      "Fulfilled",
      "Fulfilled",
      "The Jordan is miraculously stopped, allowing Israel to cross on dry ground in Joshua 3:14–17. Cross-references: 3:5 → John 17:19, Joel 2:16. Concordances: 3:5 → wonders, sanctify, morrow."
    ],
    [
      "Joshua", 3, "3:7–13",
      "God will exalt Joshua before Israel, demonstrate his presence with him and stop the Jordan when the priests enter the water.",
      "Fulfilled",
      "Fulfilled immediately",
      "The waters of Jordan are cut off in Joshua 3:14–17. Joshua's authority is confirmed in Joshua 4:14. Cross-references: 3:7 → Philippians 2:9, 1 Chronicles 29:25; 3:8 → Exodus 14:13, 1 Chronicles 15:11; 3:9 → Deuteronomy 4:1, Deuteronomy 12:8; 3:10 → 1 Thessalonians 1:9, Genesis 15:15; 3:11 → Deuteronomy 9:3, Isaiah 3:12; 3:12 → Numbers 13:2, Joshua 4:2; 3:13 → Exodus 14:19, Isaiah 54:5. Concordances: 3:7 → magnify, begin, joshua; 3:8 → brink, still, command; 3:9 → hither, joshua, hear; 3:10 → girgashites, hereby, hivites; 3:11 → passeth, jordan, ark; 3:12 → tribes, twelve, tribe; 3:13 → soles, heap, soon."
    ],
    [
      "Joshua", 6, "6:2–5",
      "Jericho will be delivered to Israel; after the prescribed seven-day procession, its wall will fall when the people shout.",
      "Fulfilled",
      "Fulfilled",
      "Israel follows the instructions, and Jericho's wall falls in Joshua 6:15–20. Cross-references: 6:2 → Deuteronomy 7:24, 2 Samuel 5:19; 6:3 → 1 Corinthians 1:21, Numbers 14:9; 6:4 → Revelation 1:4, Judges 7:7; 6:5 → 2 Corinthians 10:4, Judges 7:20. Concordances: 6:2 → valour, jericho, joshua; 6:3 → compass, once, six; 6:4 → blow, compass, trumpets; 6:5 → flat, blast, ascend."
    ],
    [
      "Joshua", 6, "6:17, 22–25",
      "Rahab and those in her house will be spared during Jericho's destruction.",
      "Fulfilled",
      "Fulfilled",
      "Rahab, her family and her possessions are brought out safely in Joshua 6:22–25. Cross-references: 6:17 → Matthew 10:41, Genesis 12:3; 6:22 → Hebrews 11:31, Ezekiel 17:13; 6:23 → Acts 27:24, Genesis 12:2; 6:24 → Revelation 17:16, Numbers 31:10; 6:25 → Acts 2:21, Judges 1:24–25. Concordances: 6:17 → rahab, accursed, harlot; 6:22 → spied, harlot, sware; 6:23 → rahab, spies, kindred; 6:24 → treasury, iron, brass; 6:25 → rahab, spy, harlot."
    ],
    [
      "Joshua", 6, "6:26",
      "The man who rebuilds Jericho will lay its foundation at the cost of his firstborn and set up its gates at the cost of his youngest son.",
      "Fulfilled",
      "Explicitly reported as fulfilled",
      "1 Kings 16:34 records that Hiel rebuilt Jericho, laying its foundation in Abiram his firstborn and setting up its gates in Segub his youngest, according to Joshua's word. Cross-references: 6:26 → Matthew 26:63, Malachi 1:4. Concordances: 6:26 → adjured, buildeth, riseth."
    ],
    [
      "Joshua", 7, "7:12–15",
      "Israel will remain unable to stand before its enemies until the accursed thing is removed, and God will identify the guilty person.",
      "Conditional",
      "Condition fulfilled and judgment executed",
      "Achan is identified in Joshua 7:16–21. After the offense is judged, Israel is again given victory. Cross-references: 7:12 → Numbers 14:42–43, Jeremiah 6:8; 7:13 → Matthew 7:5, Joel 2:16; 7:14 → Acts 1:24, 1 Samuel 10:19; 7:15 → Genesis 34:7, Deuteronomy 13:15. Concordances: 7:12 → backs, accursed, except; 7:13 → accursed, canst, sanctify; 7:14 → households, household, taketh; 7:15 → accursed, transgressed, folly."
    ],
    [
      "Joshua", 8, "8:1–2",
      "God will deliver Ai, its king, people, city and land into Joshua's hand.",
      "Fulfilled",
      "Fulfilled",
      "Ai is captured and its king defeated in Joshua 8:18–29. Cross-references: 8:1 → Matthew 8:26, Deuteronomy 7:18; 8:2 → Luke 12:20, Deuteronomy 2:35. Concordances: 8:1 → dismayed, ai, arise; 8:2 → ambush, ai, jericho."
    ],
    [
      "Joshua", 10, "10:8",
      "The Amorite coalition will be delivered into Joshua's hand, and none of them will successfully stand against him.",
      "Fulfilled",
      "Fulfilled",
      "Joshua defeats the coalition in Joshua 10:9–27. Cross-references: 10:8 → Romans 8:31, Deuteronomy 3:2. Concordances: 10:8 → joshua, stand, delivered."
    ],
    [
      "Joshua", 10, "10:12–14",
      "Joshua declares that the sun and moon are to stand still until Israel has avenged itself upon its enemies.",
      "Fulfilled",
      "Fulfilled in the narrative; physical mechanism disputed",
      "Joshua 10:13–14 reports an extraordinary prolonging of the day. Interpretations differ concerning the astronomical or phenomenological mechanism. Cross-references: 10:12 → 1 Samuel 12:18, 2 Kings 20:9–11; 10:13 → Matthew 24:29, Numbers 31:2; 10:14 → Matthew 21:21, Exodus 14:14. Concordances: 10:12 → ajalon, gibeon, moon; 10:13 → jasher, avenged, hasted; 10:14 → fought, hearkened, voice."
    ],
    [
      "Joshua", 11, "11:6",
      "God will deliver the northern Canaanite coalition to Joshua, and by the next day its warriors will be slain.",
      "Fulfilled",
      "Fulfilled",
      "Joshua attacks the coalition and defeats it in Joshua 11:7–15. Cross-references: 11:6 → Judges 20:28, 2 Chronicles 20:16. Concordances: 11:6 → hough, morrow, chariots."
    ],
    [
      "Joshua", 13, "13:1–6",
      "God will drive out the remaining Sidonian and northern peoples, and Joshua is to distribute their territories as an inheritance.",
      "Partial / ongoing",
      "Distribution occurred; complete dispossession was not realized",
      "The territory is assigned to Israel, but Judges records that several populations remained. The relationship between the promise and Israel's incomplete obedience is important to its interpretation. Cross-references: 13:1 → Luke 1:7, Numbers 34:2; 13:2 → Exodus 23:29, Deuteronomy 11:23; 13:3 → Genesis 15:18, Numbers 34:2; 13:4 → Amos 2:10, Judges 1:34; 13:5 → Numbers 34:8, Isaiah 10:9; 13:6 → Genesis 15:18, Exodus 23:30–31. Concordances: 13:1 → stricken, remaineth, possessed; 13:2 → geshuri, remaineth, borders; 13:3 → gazathites, ashdothites, eshkalonites; 13:4 → mearah, sidonians, aphek; 13:5 → giblites, baalgad, sunrising; 13:6 → misrephothmaim, sidonians, israelites."
    ],
    [
      "Joshua", 20, "20:1–9",
      "Cities of refuge are appointed so that anyone who kills a person unintentionally may flee there and be protected until trial.",
      "Restatement",
      "Fulfilled",
      "The command given in Numbers 35:9–14 is carried out, and the cities are named and set apart. Cross-references: 20:1 → Numbers 35:9, Exodus 21:13; 20:2 → Hebrews 6:18, Numbers 35:11; 20:3 → Hebrews 6:18, Numbers 35:12; 20:4 → Hebrews 6:18, Ruth 4:1; 20:5 → Numbers 35:12, Numbers 35:25; 20:6 → Hebrews 9:26, Numbers 35:12; 20:7 → Luke 1:39, Deuteronomy 19:9; 20:8 → Deuteronomy 4:43, 1 Kings 22:3; 20:9 → Numbers 35:15, Joshua 20:4. Concordances: 20:1 → joshua, spake, saying; 20:2 → appoint, refuge, whereof; 20:3 → unwittingly, avenger, unawares; 20:4 → entering, declare, flee; 20:5 → unwittingly, avenger, beforetime; 20:6 → slayer, whence, fled; 20:7 → kirjatharba, kedesh, naphtali; 20:8 → assigned, golan, bezer; 20:9 → avenger, unawares, sojourneth."
    ],
    [
      "Joshua", 23, "23:5",
      "God will continue driving the remaining nations from before Israel so that Israel may possess their land.",
      "Conditional",
      "Conditionally and partially fulfilled",
      "Further territory is obtained, but Israel fails to remove all the inhabitants and increasingly adopts their practices. Cross-references: 23:5 → Exodus 23:30, Numbers 33:52–53. Concordances: 23:5 → expel, promised, drive."
    ],
    [
      "Joshua", 23, "23:12–13",
      "If Israel intermaries with the remaining nations, those nations will become snares, traps, scourges and thorns until Israel perishes from the land.",
      "Conditional",
      "Fulfilled historically",
      "Judges 2:1–3 records that the remaining nations became snares. Israel's later apostasy contributes to Assyrian and Babylonian conquest and exile. Cross-references: 23:12 → Matthew 12:45, Deuteronomy 7:3; 23:13 → Luke 21:24, Exodus 23:33. Concordances: 23:12 → marriages, cleave, else; 23:13 → traps, scourges, certainty."
    ],
    [
      "Joshua", 23, "23:15–16",
      "Just as God's good promises came upon Israel, covenant judgment will come if Israel serves other gods, causing the nation to perish from the land.",
      "Conditional",
      "Fulfilled historically",
      "The northern kingdom is exiled by Assyria and Judah by Babylon after persistent covenant violation. Cross-references: 23:15 → Luke 21:22, Leviticus 26:3; 23:16 → Numbers 33:56, Deuteronomy 4:25–26. Concordances: 23:15 → promised, destroyed, until; 23:16 → transgressed, quickly, kindled."
    ],
    [
      "Joshua", 24, "24:19–20",
      "If Israel forsakes God and serves foreign gods, God will turn and judge the nation rather than continue doing it good.",
      "Conditional",
      "Fulfilled repeatedly",
      "Judges, Kings and Chronicles record repeated apostasy followed by oppression, defeat and eventually exile. Cross-references: 24:19 → Matthew 6:24, Exodus 23:21; 24:20 → Acts 7:42, 1 Samuel 12:25. Concordances: 24:19 → jealous, transgressions, forgive; 24:20 → consume, forsake, hurt."
    ],
    [
      "Judges", 1, "1:1–2",
      "Judah is to go first against the Canaanites, and God will deliver the land into Judah's hand.",
      "Fulfilled",
      "Fulfilled",
      "Judah and Simeon defeat the Canaanites and Perizzites in Judges 1:3–20. Cross-references: 1:1 → Exodus 18:15, Numbers 27:21; 1:2 → Hebrews 7:14, Genesis 49:8. Concordances: 1:1 → canaanites, fight, asked; 1:2 → delivered, judah, behold."
    ],
    [
      "Judges", 2, "2:1–3",
      "Because Israel failed to destroy Canaanite altars, God will not drive out the remaining inhabitants; they and their gods will become snares.",
      "Fulfilled",
      "Fulfilled",
      "The book of Judges repeatedly records Israel being drawn into idolatry and oppressed by surrounding nations. Cross-references: 2:1 → Acts 7:30, Genesis 12:7; 2:2 → 2 Corinthians 6:14, Exodus 23:32–33; 2:3 → Exodus 23:33, Numbers 33:55. Concordances: 2:1 → bochim, gilgal, sware; 2:2 → throw, league, obeyed; 2:3 → snare, thorns, sides."
    ],
    [
      "Judges", 2, "2:20–23",
      "God will leave certain nations in Canaan to test whether Israel will keep his ways.",
      "Fulfilled",
      "Fulfilled",
      "Judges 3:1–6 identifies remaining nations that tested Israel and records Israel's failure through intermarriage and idolatry. Cross-references: 2:20 → Exodus 32:10, Deuteronomy 32:22; 2:21 → Joshua 23:13, Ezekiel 20:24; 2:22 → Deuteronomy 8:16, Malachi 3:2; 2:23 → Exodus 23:29–30, Deuteronomy 7:22. Concordances: 2:20 → hot, transgressed, hearkened; 2:21 → henceforth, drive, died; 2:22 → prove, whether, walk; 2:23 → driving, hastily, joshua."
    ],
    [
      "Judges", 4, "4:6–7",
      "God will draw Sisera and his army to the river Kishon and deliver him into Barak's hand.",
      "Fulfilled",
      "Fulfilled",
      "Sisera's army is defeated in Judges 4:12–16. Cross-references: 4:6 → Acts 13:47, 1 Samuel 10:3; 4:7 → Exodus 14:4, Joshua 10:8. Concordances: 4:6 → kedeshnaphtali, abinoam, tabor; 4:7 → kishon, jabin, sisera."
    ],
    [
      "Judges", 4, "4:8–9",
      "Because Barak insists that Deborah accompany him, the honor of defeating Sisera will go to a woman.",
      "Fulfilled",
      "Fulfilled",
      "Jael kills Sisera in Judges 4:17–22. Cross-references: 4:8 → Matthew 14:30, Exodus 4:10; 4:9 → 1 Samuel 2:30, 2 Samuel 20:21. Concordances: 4:8 → barak, wilt, go; 4:9 → takest, deborah, kedesh."
    ],
    [
      "Judges", 6, "6:14–16",
      "Gideon will save Israel from Midian and will defeat Midian as though it were one man.",
      "Fulfilled",
      "Fulfilled",
      "God uses Gideon and a force of three hundred men to defeat Midian in Judges 7. Cross-references: 6:14 → Hebrews 11:32, Exodus 3:10; 6:15 → Luke 1:34, Jeremiah 1:6; 6:16 → Matthew 28:20, Exodus 3:12. Concordances: 6:14 → midianites, looked, save; 6:15 → oh, least, family; 6:16 → midianites, smite, surely."
    ],
    [
      "Judges", 6, "6:22–23",
      "Gideon is assured that he will not die after seeing the angel of the LORD.",
      "Fulfilled",
      "Fulfilled",
      "Gideon survives the encounter and continues to lead Israel. Cross-references: 6:22 → John 12:41, Genesis 16:13; 6:23 → John 14:27, Genesis 32:30–31. Concordances: 6:22 → alas, perceived, gideon; 6:23 → die, fear, peace."
    ],
    [
      "Judges", 7, "7:7",
      "God will save Israel through Gideon's three hundred men and deliver Midian into his hand.",
      "Fulfilled",
      "Fulfilled",
      "The three hundred men rout the Midianite camp in Judges 7:16–25. Cross-references: 7:7 → Isaiah 41:14, 1 Samuel 14:6. Concordances: 7:7 → lapped, midianites, gideon."
    ],
    [
      "Judges", 9, "9:7–20",
      "Jotham's parable warns that if Abimelech and the men of Shechem have acted treacherously, destructive fire will proceed from each against the other.",
      "Conditional",
      "Fulfilled",
      "Abimelech destroys Shechem, and a woman of Thebez causes Abimelech's death. Judges 9:56–57 explicitly presents these events as God's repayment of their wickedness. Cross-references: 9:7 → Matthew 18:26, Genesis 37:6; 9:8 → 1 Corinthians 12:15, Ezekiel 17:3; 9:9 → Acts 4:27, 1 Kings 19:15; 9:10 → 1 Samuel 2:30, Deuteronomy 20:19; 9:11 → Luke 13:6, Judges 9:9; 9:12 → Judges 9:8–15, 2 Kings 14:9; 9:13 → Numbers 15:5, Psalms 104:15; 9:14 → 2 Kings 14:9, Ecclesiastes 10:6; 9:15 → Matthew 13:32, Isaiah 1:31; 9:16 → Judges 8:35, Isaiah 8:6; 9:17 → Revelation 12:11, Esther 4:16; 9:18 → Psalms 109:4, Judges 9:14; 9:19 → James 4:16, Isaiah 8:6; 9:20 → 2 Chronicles 20:22, Psalms 21:9. Concordances: 9:7 → gerizim, jotham, shechem; 9:8 → anoint, olive, trees; 9:9 → promoted, fatness, olive; 9:10 → fig, trees, reign; 9:11 → sweetness, promoted, fig; 9:12 → vine, trees, reign; 9:13 → cheereth, promoted, vine; 9:14 → bramble, trees, reign; 9:15 → bramble, cedars, anoint; 9:16 → deserving, sincerely, jerubbaal; 9:17 → adventured, midian, fought; 9:18 → maidservant, risen, persons; 9:19 → sincerely, jerubbaal, truly; 9:20 → millo, shechem, abimelech."
    ],
    [
      "Judges", 13, "13:3–5",
      "Manoah's barren wife will bear a son who must be a Nazirite and who will begin delivering Israel from the Philistines.",
      "Fulfilled",
      "Fulfilled",
      "Samson is born in Judges 13:24 and begins striking the Philistines in Judges 14–16. Cross-references: 13:3 → Luke 1:13, Genesis 17:16; 13:4 → Luke 1:15, Leviticus 11:27; 13:5 → Numbers 6:2, 1 Samuel 1:11. Concordances: 13:3 → bearest, conceive, barren; 13:4 → beware, unclean, wine; 13:5 → razor, nazarite, conceive."
    ],
    [
      "Judges", 13, "13:6–7",
      "Manoah's wife repeats the prediction that she will bear a Nazirite son.",
      "Restatement",
      "Restatement fulfilled in Samson's birth",
      "Samson is born in Judges 13:24. Cross-references: 13:6 → Luke 1:19, Joshua 14:6; 13:7 → Amos 2:11, Judges 13:4. Concordances: 13:6 → countenance, terrible, whence; 13:7 → nazarite, conceive, womb."
    ],
    [
      "Judges", 20, "20:28",
      "God will deliver Benjamin into Israel's hand on the following day.",
      "Fulfilled",
      "Fulfilled",
      "After two earlier defeats, Israel defeats Benjamin in Judges 20:29–48. Cross-references: 20:28 → 1 Samuel 23:4, 2 Samuel 5:19. Concordances: 20:28 → phinehas, cease, eleazar."
    ],
    [
      "1 Samuel", 2, "2:10",
      "God will judge the ends of the earth, give strength to his king and exalt the horn of his anointed.",
      "Partial / ongoing",
      "Inaugurated in Israel's monarchy; traditionally Messianic in ultimate scope",
      "Israel later receives a king, especially the Davidic dynasty. Christian interpretation sees ultimate fulfillment in Christ, the Anointed King, and in final judgment. Cross-references: 2:10 → Matthew 25:31, 2 Samuel 7:8. Concordances: 2:10 → thunder, exalt, horn."
    ],
    [
      "1 Samuel", 2, "2:27–34",
      "Eli's priestly house will lose its privileged position; its men will die young, and Eli's two sons will die on the same day as a sign.",
      "Fulfilled",
      "Fulfilled",
      "Hophni and Phinehas die on the same day in 1 Samuel 4:11. The decline of Eli's house culminates in Abiathar's removal in 1 Kings 2:26–27. Cross-references: 2:27 → 2 Peter 1:21, Judges 13:6; 2:28 → Numbers 17:5, 2 Samuel 12:7; 2:29 → Matthew 10:37, Deuteronomy 32:15; 2:30 → John 5:23, Numbers 11:20; 2:31 → 1 Kings 2:26–27, Ezekiel 30:21; 2:32 → 1 Kings 2:26, Zechariah 8:4; 2:33 → Matthew 2:16, 1 Kings 2:26; 2:34 → 1 Kings 13:3, 1 Samuel 3:12. Concordances: 2:27 → plainly, eli, appear; 2:28 → wear, ephod, choose; 2:29 → honourest, kick, chiefest; 2:30 → lightly, esteemed, despise; 2:31 → arm, cut, old; 2:32 → wealth, habitation, enemy; 2:33 → grieve, flower, age; 2:34 → hophni, phinehas, sign."
    ],
    [
      "1 Samuel", 2, "2:35–36",
      "God will raise up a faithful priest with an enduring house, while survivors of Eli's line will seek priestly support.",
      "Fulfilled",
      "Historically fulfilled through Zadok's line; broader applications disputed",
      "Zadok replaces Abiathar in 1 Kings 2:35. Some Christian interpretations also see a broader anticipation of Christ's perfect priesthood. Cross-references: 2:35 → Hebrews 2:17, Numbers 25:13; 2:36 → 1 Kings 2:27, Ezekiel 44:10. Concordances: 2:35 → sure, raise, faithful; 2:36 → crouch, offices, morsel."
    ],
    [
      "1 Samuel", 3, "3:11–14",
      "God will judge Eli's house for the unchecked sins of his sons, and the iniquity of that house will not be removed by sacrifice.",
      "Fulfilled",
      "Fulfilled",
      "Eli's sons die, Eli dies upon hearing the news, and the priestly authority of his family is later removed. Cross-references: 3:11 → Luke 21:26, 2 Kings 21:12; 3:12 → Luke 21:33, Numbers 23:19; 3:13 → Matthew 10:37, Ezekiel 7:3; 3:14 → Hebrews 10:4, Isaiah 22:14. Concordances: 3:11 → tingle, heareth, samuel; 3:12 → begin, eli, perform; 3:13 → restrained, vile, knoweth; 3:14 → purged, eli, sworn."
    ],
    [
      "1 Samuel", 8, "8:10–18",
      "An Israelite king will take sons, daughters, fields, produce, servants and livestock and will impose burdens upon the people.",
      "Fulfilled",
      "Broadly fulfilled under the monarchy",
      "Royal conscription, taxation, forced labor and land control appear during the monarchy, notably under Solomon. 1 Kings 12 records complaints concerning the royal burden. Cross-references: 8:10 → Jeremiah 43:1, Genesis 43:7; 8:11 → Deuteronomy 17:14, 2 Samuel 15:1; 8:12 → 1 Kings 4:7, 1 Chronicles 27:1; 8:13 → Deuteronomy 17:16–17, 1 Samuel 8:11–12; 8:14 → 1 Kings 21:19, Ezekiel 46:18; 8:15 → Isaiah 39:7, Genesis 37:36; 8:16 → Song of Solomon 3:7, 1 Kings 20:3; 8:17 → Hebrews 7:2, 1 Kings 12:4; 8:18 → Luke 13:25, Isaiah 8:21. Concordances: 8:10 → asked, samuel, told; 8:11 → appoint, horsemen, run; 8:12 → fifties, reap, appoint; 8:13 → confectionaries, cooks, bakers; 8:14 → oliveyards, best, vineyards; 8:15 → vineyards, officers, tenth; 8:16 → goodliest, menservants, maidservants; 8:17 → tenth, sheep, servants; 8:18 → chosen, cry, hear."
    ],
    [
      "1 Samuel", 9, "9:15–16",
      "A Benjamite man will come to Samuel on the following day; Samuel is to anoint him as ruler, and he will deliver Israel from Philistine oppression.",
      "Fulfilled",
      "Fulfilled broadly",
      "Saul arrives in 1 Samuel 9:18 and is anointed in chapter 10. Israel wins important victories over the Philistines during Saul's reign. Cross-references: 9:15 → Mark 11:2, 2 Samuel 7:27; 9:16 → Exodus 3:7, 1 Kings 19:15. Concordances: 9:15 → ear, samuel, told; 9:16 → anoint, morrow, captain."
    ],
    [
      "1 Samuel", 10, "10:2–8",
      "Saul will encounter specified people, receive specified items, meet prophets, prophesy and then proceed to Gilgal.",
      "Fulfilled",
      "The confirming signs were fulfilled",
      "1 Samuel 10:9–13 reports that the predicted signs occurred, including Saul prophesying among the prophets. Cross-references: 10:2 → Jeremiah 31:15, Genesis 35:19–20; 10:3 → Judges 4:6, Genesis 28:19; 10:4 → Judges 18:15, Acts 21:7; 10:5 → 1 Corinthians 14:1, 2 Kings 2:3; 10:6 → Matthew 7:22, Numbers 11:25; 10:7 → Matthew 1:23, Deuteronomy 20:1; 10:8 → Joshua 4:19, 2 Samuel 19:16. Concordances: 10:2 → zelzah, sorroweth, wentest; 10:3 → carrying, kids, tabor; 10:4 → loaves, salute, receive; 10:5 → tabret, pipe, garrison; 10:6 → prophesy, turned, another; 10:7 → occasion, signs, serve; 10:8 → gilgal, tarry, sacrifices."
    ],
    [
      "1 Samuel", 12, "12:14–15",
      "If Israel and its king obey God, they will continue under his favor; rebellion will bring God's hand against them.",
      "Conditional",
      "Both alternatives demonstrated historically",
      "Faithful kings experience divine assistance, while rebellion brings defeat and ultimately the destruction and exile of both kingdoms. Cross-references: 12:14 → Romans 2:7, Deuteronomy 28:1; 12:15 → Romans 2:8, Leviticus 26:14. Concordances: 12:14 → rebel, reigneth, continue; 12:15 → rebel, obey, commandment."
    ],
    [
      "1 Samuel", 12, "12:16–18",
      "God will send thunder and rain during the wheat harvest as a sign of Israel's wickedness in requesting a king.",
      "Fulfilled",
      "Fulfilled immediately",
      "The LORD sends thunder and rain that day in 1 Samuel 12:18. Cross-references: 12:16 → Exodus 14:13, 1 Samuel 12:7; 12:17 → James 5:16, Joshua 10:12; 12:18 → Revelation 11:5, Exodus 9:23. Concordances: 12:16 → stand, eyes, thing; 12:17 → asking, thunder, perceive; 12:18 → thunder, feared, rain."
    ],
    [
      "1 Samuel", 12, "12:25",
      "If Israel and its king continue in wickedness, both will be consumed.",
      "Conditional",
      "Fulfilled historically",
      "The monarchy collapses, and Israel and Judah are conquered and exiled after persistent covenant rebellion. Cross-references: 12:25 → Deuteronomy 8:19, Joshua 23:16. Concordances: 12:25 → wickedly, still, consumed."
    ],
    [
      "1 Samuel", 13, "13:13–14",
      "Saul's kingdom will not continue; God has sought a man after his own heart to lead Israel.",
      "Fulfilled",
      "Fulfilled through David",
      "David is chosen and anointed in 1 Samuel 16 and later becomes king over all Israel. Cross-references: 13:13 → Matthew 14:3, 2 Samuel 12:7; 13:14 → Hebrews 2:10, 2 Samuel 7:15. Concordances: 13:13 → foolishly, established, samuel; 13:14 → continue, sought, captain."
    ],
    [
      "1 Samuel", 15, "15:22–29",
      "Because Saul rejected God's command, God has rejected him as king and has given the kingdom to a neighbor better than he.",
      "Fulfilled",
      "Fulfilled through David",
      "David is anointed in 1 Samuel 16 and eventually receives the kingdom after Saul's death. Cross-references: 15:22 → Matthew 9:13, Exodus 19:5; 15:23 → 2 Corinthians 6:16, 2 Samuel 7:15; 15:24 → Matthew 27:4, Genesis 3:17; 15:25 → 2 Samuel 12:20, Exodus 10:17; 15:26 → 2 John 1:11, 2 Samuel 7:15; 15:27 → 1 Kings 11:30, 1 Samuel 28:14; 15:28 → John 19:11, 2 Samuel 3:10; 15:29 → 2 Corinthians 12:9, Numbers 14:28. Concordances: 15:22 → obeying, delight, obey; 15:23 → stubbornness, witchcraft, idolatry; 15:24 → transgressed, obeyed, feared; 15:25 → pardon, worship, turn; 15:26 → rejected, samuel, return; 15:27 → skirt, mantle, rent; 15:28 → rent, better, samuel; 15:29 → repent, lie, strength."
    ],
    [
      "1 Samuel", 16, "16:1, 12–13",
      "God has chosen David to be king, and Samuel is to anoint him.",
      "Fulfilled",
      "Fulfilled",
      "David is anointed in 1 Samuel 16, becomes king of Judah in 2 Samuel 2 and king over all Israel in 2 Samuel 5. Cross-references: 16:1 → Romans 15:12, Genesis 49:8; 16:12 → Acts 4:27, Psalms 2:2; 16:13 → Hebrews 1:9, 2 Samuel 12:7. Concordances: 16:1 → reigning, bethlehemite, provided; 16:12 → ruddy, beautiful, withal; 16:13 → horn, ramah, forward."
    ],
    [
      "1 Samuel", 17, "17:45–47",
      "David declares that God will deliver Goliath to him and give the Philistine army into Israel's hand.",
      "Fulfilled",
      "Fulfilled immediately",
      "David kills Goliath, and Israel routs the Philistine army in 1 Samuel 17:48–53. Cross-references: 17:45 → 2 Corinthians 3:5, Isaiah 37:23; 17:46 → Matthew 24:28, Genesis 40:19; 17:47 → Romans 8:37, Joshua 10:8. Concordances: 17:45 → defied, philistine, comest; 17:46 → carcases, air, wild; 17:47 → saveth, spear, assembly."
    ],
    [
      "1 Samuel", 23, "23:2–5",
      "God will deliver the Philistines at Keilah into David's hand.",
      "Fulfilled",
      "Fulfilled",
      "David attacks the Philistines, rescues Keilah and takes their livestock. Cross-references: 23:2 → Judges 1:1, 2 Samuel 5:19; 23:3 → Psalms 11:1, Jeremiah 12:5; 23:4 → Judges 7:7, 2 Samuel 5:19; 23:5 → 2 Samuel 22:40, Psalms 18:38. Concordances: 23:2 → keilah, enquired, smite; 23:3 → keilah, armies, here; 23:4 → keilah, enquired, arise; 23:5 → keilah, slaughter, fought."
    ],
    [
      "1 Samuel", 23, "23:10–13",
      "If David remains in Keilah, Saul will come and the city's leaders will surrender David to him.",
      "Conditional",
      "A conditional or counterfactual prediction",
      "David leaves Keilah, so the predicted outcome does not occur. The passage demonstrates a forecast based upon conditions that were subsequently changed. Cross-references: 23:10 → Romans 3:15, Genesis 18:24; 23:11 → Matthew 7:7, Psalms 50:15; 23:12 → Hebrews 4:13, Psalms 31:8; 23:13 → 2 Samuel 15:20, Job 5:12. Concordances: 23:10 → keilah, certainly, seeketh; 23:11 → keilah, beseech, tell; 23:12 → keilah, deliver, saul; 23:13 → forbare, keilah, whithersoever."
    ],
    [
      "1 Samuel", 24, "24:20",
      "Saul acknowledges that David will become king and that Israel's kingdom will be established in his hand.",
      "Fulfilled",
      "Fulfilled",
      "David becomes king over Judah and later over all Israel. Cross-references: 24:20 → Matthew 2:3, 2 Samuel 3:17. Concordances: 24:20 → established, well, surely."
    ],
    [
      "1 Samuel", 25, "25:28–31",
      "Abigail says that God will make David a sure house, preserve his life, defeat his enemies and appoint him ruler over Israel.",
      "Fulfilled",
      "Fulfilled",
      "David survives Saul's pursuit, defeats his enemies and becomes king. The promise of an enduring house is later formally developed in 2 Samuel 7. Cross-references: 25:28 → Matthew 5:16, Numbers 23:21; 25:29 → John 10:27, Deuteronomy 33:29; 25:30 → Psalms 89:20, 1 Samuel 13:14; 25:31 → Romans 12:19, Genesis 40:14. Concordances: 25:28 → fighteth, battles, certainly; 25:29 → bundle, sling, middle; 25:30 → ruler, appointed, concerning; 25:31 → causeless, avenged, offence."
    ],
    [
      "1 Samuel", 28, "28:16–19",
      "Samuel announces that Saul's army will be defeated and that Saul and his sons will die on the following day.",
      "Fulfilled",
      "Fulfilled",
      "Israel is defeated, and Saul and his sons die in 1 Samuel 31. Cross-references: 28:16 → Revelation 18:20, Judges 5:31; 28:17 → 2 Samuel 3:10, Proverbs 16:4; 28:18 → 1 Kings 20:42, Jeremiah 48:10; 28:19 → Matthew 26:24, Exodus 9:18. Concordances: 28:16 → dost, ask, enemy; 28:17 → rent, neighbour, kingdom; 28:18 → executedst, obeyedst, amalek; 28:19 → morrow, moreover, host."
    ],
    [
      "1 Samuel", 30, "30:8",
      "David will overtake the Amalekite raiders and recover everything they took.",
      "Fulfilled",
      "Fulfilled",
      "David defeats the raiders and recovers all the people and possessions in 1 Samuel 30:16–20. Cross-references: 30:8 → Judges 20:28, 2 Samuel 5:19. Concordances: 30:8 → troop, overtake, recover."
    ],
    [
      "2 Samuel", 3, "3:9–10, 17–18",
      "Abner recalls that God had promised to transfer the kingdom from Saul's house to David and use David to deliver Israel.",
      "Restatement",
      "Restatement fulfilled through David",
      "David becomes king over all Israel in 2 Samuel 5 and defeats the Philistines and other enemies. Cross-references: 3:9 → 1 Samuel 15:28, Psalms 89:3; 3:10 → 1 Samuel 15:28, Judges 20:1; 3:17 → 1 Samuel 24:20, Psalms 75:7; 3:18 → John 12:42, 1 Samuel 9:16. Concordances: 3:9 → sworn, abner, except; 3:10 → translate, beersheba, dan; 3:17 → communication, past, abner; 3:18 → philistines, save, enemies."
    ],
    [
      "2 Samuel", 5, "5:19",
      "God will deliver the Philistines into David's hand.",
      "Fulfilled",
      "Fulfilled",
      "David defeats the Philistines at Baal-perazim in 2 Samuel 5:20–21. Cross-references: 5:19 → James 4:15, Judges 20:28. Concordances: 5:19 → doubtless, enquired, wilt."
    ],
    [
      "2 Samuel", 5, "5:23–25",
      "When David hears the sound of movement in the mulberry trees, God will have gone before him to defeat the Philistines.",
      "Fulfilled",
      "Fulfilled",
      "David follows the instruction and defeats the Philistines in 2 Samuel 5:25. Cross-references: 5:23 → Matthew 8:23, Joshua 8:2; 5:24 → Philippians 2:11, Judges 4:14; 5:25 → Exodus 12:28, 1 Chronicles 14:16. Concordances: 5:23 → mulberry, fetch, enquired; 5:24 → bestir, mulberry, hearest; 5:25 → gazer, geba, philistines."
    ],
    [
      "2 Samuel", 7, "7:8–11",
      "God will make David's name great, appoint a secure place for Israel, give the nation rest and build David a dynastic house.",
      "Partial / ongoing",
      "Historically fulfilled and covenantally ongoing",
      "David's name becomes great, Israel receives substantial rest from its enemies and the Davidic dynasty is established. The everlasting scope continues into the following promises. Cross-references: 7:8 → 1 Samuel 9:16, 1 Chronicles 17:7; 7:9 → Luke 1:52, Genesis 12:2; 7:10 → Revelation 21:4, Exodus 15:17; 7:11 → 1 Samuel 25:28, 1 Kings 11:38. Concordances: 7:8 → sheepcote, following, ruler; 7:9 → wentest, whithersoever, enemies; 7:10 → beforetime, move, afflict; 7:11 → telleth, judges, since."
    ],
    [
      "2 Samuel", 7, "7:12–13",
      "After David's death, his descendant will succeed him, establish the kingdom and build a house for God's name.",
      "Fulfilled",
      "Fulfilled immediately through Solomon",
      "Solomon succeeds David and builds the temple in 1 Kings 1–8. Cross-references: 7:12 → Matthew 22:42, Genesis 15:4; 7:13 → Matthew 16:18, Genesis 49:10. Concordances: 7:12 → proceed, bowels, establish; 7:13 → stablish, build, throne."
    ],
    [
      "2 Samuel", 7, "7:14–15",
      "God will relate to David's royal son as Father, discipline him when he sins and will not remove covenant mercy as he removed it from Saul.",
      "Fulfilled",
      "Fulfilled in the Davidic dynasty; New Testament application to Christ",
      "Solomon and later Davidic kings are disciplined but David's line is preserved. Hebrews 1:5 applies the Father-Son wording ultimately to Christ. Cross-references: 7:14 → 1 Corinthians 11:32, 1 Chronicles 17:13; 7:15 → Acts 13:34, 1 Samuel 15:23. Concordances: 7:14 → chasten, stripes, commit; 7:15 → depart, mercy, saul."
    ],
    [
      "2 Samuel", 7, "7:16",
      "David's house, kingdom and throne will be established for ever.",
      "Partial / ongoing",
      "Messianic fulfillment inaugurated; final scope disputed",
      "The earthly Davidic monarchy is interrupted by exile, but the New Testament identifies Jesus as David's heir whose kingdom is everlasting; see Luke 1:32–33 and Acts 2:29–36. Cross-references: 7:16 → Matthew 16:18, Genesis 49:10. Concordances: 7:16 → established, throne, kingdom."
    ],
    [
      "2 Samuel", 12, "12:7–12",
      "Because of David's sins, the sword will not depart from his house; evil will arise from his own family, and his wives will be publicly taken.",
      "Fulfilled",
      "Fulfilled",
      "Violence follows through Amnon, Absalom and Adonijah. Absalom publicly takes David's concubines in 2 Samuel 16:20–22. Cross-references: 12:7 → Matthew 14:14, 1 Samuel 13:13; 12:8 → Romans 8:32, 1 Samuel 15:19; 12:9 → Hebrews 10:28, 1 Samuel 15:23; 12:10 → Matthew 6:24, Genesis 20:3; 12:11 → Deuteronomy 28:30, Ezekiel 14:9; 12:12 → 1 Corinthians 4:5, Ecclesiastes 12:14. Concordances: 12:7 → nathan, anointed, delivered; 12:8 → bosom, too, wives; 12:9 → uriah, hittite, despised; 12:10 → uriah, hittite, despised; 12:11 → raise, wives, neighbour; 12:12 → secretly, didst, sun."
    ],
    [
      "2 Samuel", 12, "12:13–14",
      "David will not die for his sin, but the child born to Bathsheba will die.",
      "Fulfilled",
      "Fulfilled",
      "The child becomes ill and dies in 2 Samuel 12:15–23. Cross-references: 12:13 → Hebrews 9:26, 1 Samuel 15:24; 12:14 → Matthew 18:7, Psalms 89:31. Concordances: 12:13 → nathan, sinned, die; 12:14 → blaspheme, deed, occasion."
    ],
    [
      "2 Samuel", 22, "22:50",
      "God's anointed king will give thanks and sing praise to God's name among the Gentiles.",
      "Partial / ongoing",
      "Fulfilled in Christ and the gospel among the nations",
      "The parallel line in Psalm 18:49 is cited in Romans 15:9 and applied to Christ's praise among the Gentiles. Cross-references: 22:50 → Romans 15:9, Psalms 18:49. Concordances: 22:50 → praises, thanks, sing."
    ],
    [
      "2 Samuel", 23, "23:2–5",
      "A ruler who governs justly in the fear of God will be like morning light, and David's house rests upon an everlasting covenant.",
      "Partial / ongoing",
      "Historically exemplified and traditionally Messianic",
      "Davidic rule provides an initial setting, while Christian interpretation associates the perfectly righteous ruler and everlasting covenant with Christ. Cross-references: 23:2 → Matthew 22:43, 1 Kings 1:20; 23:3 → Hebrews 1:8, Exodus 19:5; 23:4 → Luke 1:78, Psalms 72:6; 23:5 → Acts 13:34, Genesis 9:16. Concordances: 23:2 → tongue, spirit, spake; 23:3 → ruling, ruleth, just; 23:4 → springing, shining, riseth; 23:5 → ordered, although, grow."
    ],
    [
      "2 Samuel", 23, "23:6–7",
      "The sons of Belial will ultimately be thrust away and burned.",
      "Partial / ongoing",
      "General judgment historically demonstrated; final scope future in many interpretations",
      "Wicked opponents are repeatedly judged in Israel's history. Many readers understand the language as also anticipating final divine judgment. Cross-references: 23:6 → Matthew 13:41, Genesis 3:18; 23:7 → Matthew 3:10, Isaiah 27:4. Concordances: 23:6 → belial, thorns, thrust; 23:7 → fenced, spear, staff."
    ],
    [
      "2 Samuel", 24, "24:11–15",
      "David must choose one of three judgments: famine, flight before enemies or pestilence. After he chooses, pestilence will fall upon Israel.",
      "Conditional",
      "One offered judgment selected and fulfilled",
      "David chooses to fall into God's hand, and a pestilence kills seventy thousand people before God stops the destroying angel. Cross-references: 24:11 → 1 Samuel 9:9, 1 Chronicles 2:19; 24:12 → Revelation 3:19, Leviticus 26:41; 24:13 → Luke 4:25, Leviticus 26:16; 24:14 → John 12:27, 1 Chronicles 21:13; 24:15 → Matthew 24:7, 1 Chronicles 21:14. Concordances: 24:11 → seer, gad, morning; 24:12 → choose, offer, three; 24:13 → advise, pursue, pestilence; 24:14 → strait, mercies, gad; 24:15 → beersheba, pestilence, seventy."
    ],
    [
      "1 Kings", 2, "2:4",
      "David's descendants will continue upon Israel's throne if they faithfully walk before God.",
      "Conditional",
      "Conditionally maintained; ultimate Davidic promise interpreted Messianically",
      "David's dynasty continues in Judah, but individual kings and the nation repeatedly violate the covenant. Christian interpretation locates the everlasting throne ultimately in Christ. Cross-references: 2:4 → Jude 1:20, Leviticus 26:3. Concordances: 2:4 → continue, fail, heed."
    ],
    [
      "1 Kings", 3, "3:11–14",
      "Solomon will receive exceptional wisdom, riches and honor; prolonged life is promised if he remains obedient.",
      "Conditional",
      "Wisdom, wealth and honor fulfilled; long life was conditional",
      "Solomon's wisdom and wealth are displayed throughout 1 Kings 4–10. His later apostasy means the condition attached to prolonged life was not maintained. Cross-references: 3:11 → Matthew 20:21, Psalms 4:6; 3:12 → Matthew 12:42, 2 Chronicles 1:11; 3:13 → Matthew 6:33, Nehemiah 13:26; 3:14 → 1 Timothy 4:8, Deuteronomy 5:16. Concordances: 3:11 → discern, riches, asked; 3:12 → arise, lo, understanding; 3:13 → riches, asked, honour; 3:14 → lengthen, statutes, commandments."
    ],
    [
      "1 Kings", 5, "5:5",
      "David's son will build the temple for God's name.",
      "Restatement",
      "Restatement fulfilled through Solomon",
      "Solomon builds and dedicates the temple in 1 Kings 6–8. Cross-references: 5:5 → Leviticus 25:18–19, Deuteronomy 33:28. Concordances: 5:5 → room, purpose, build."
    ],
    [
      "1 Kings", 6, "6:11–13",
      "If Solomon obeys God's statutes, God will establish his word with David and dwell among Israel without forsaking the nation.",
      "Conditional",
      "Covenant presence inaugurated; continuing condition violated",
      "God's glory fills the temple, but Solomon and Israel later turn to idolatry. The temple is eventually abandoned to judgment and destroyed. Cross-references: 6:11 → 2 Samuel 7:13, 1 Kings 6:12–13; 6:12 → Colossians 1:23, 1 Samuel 12:14; 6:13 → 2 Corinthians 6:16, Exodus 25:8. Concordances: 6:11 → solomon, word, saying; 6:12 → execute, building, perform; 6:13 → forsake, dwell, among."
    ],
    [
      "1 Kings", 8, "8:25",
      "The promise that David would not lack a man to sit on Israel's throne is recalled as the basis of Solomon's prayer.",
      "Restatement",
      "Restatement of the Davidic promise",
      "This repeats 2 Samuel 7:12–16. The parallel in 2 Chronicles 6:16 is listed as a restatement, and 1 Kings 9:3–5 answers the prayer. Cross-references: 8:25 → Luke 1:68, 1 Chronicles 28:9. Concordances: 8:25 → promisedst, fail, heed."
    ],
    [
      "1 Kings", 9, "9:3–5",
      "If Solomon walks faithfully, God will establish his royal throne according to the Davidic covenant.",
      "Conditional",
      "Conditionally fulfilled",
      "The Davidic dynasty continues in Judah, but Solomon's apostasy brings division of the kingdom. Cross-references: 9:3 → 1 John 5:14, Exodus 29:44; 9:4 → Luke 1:6, Deuteronomy 28:1; 9:5 → 2 Samuel 7:12, 1 Chronicles 22:9. Concordances: 9:3 → perpetually, hallowed, supplication; 9:4 → integrity, uprightness, walked; 9:5 → establish, promised, fail."
    ],
    [
      "1 Kings", 9, "9:6–9",
      "If Israel turns to other gods, the nation will be cut off from the land and the temple will become an astonishment and proverb.",
      "Conditional",
      "Fulfilled historically",
      "Israel and Judah fall into idolatry, suffer exile and see the temple destroyed by Babylon. Cross-references: 9:6 → Joshua 23:15–16, 1 Samuel 2:30; 9:7 → Matthew 24:2, Leviticus 18:24; 9:8 → Deuteronomy 29:23–25, 2 Kings 22:17; 9:9 → Deuteronomy 29:23, 2 Kings 22:17. Concordances: 9:6 → following, worship, statutes; 9:7 → byword, proverb, hallowed; 9:8 → hiss, astonished, passeth; 9:9 → forsook, worshipped, served."
    ],
    [
      "1 Kings", 11, "11:9–13",
      "Because Solomon turned to other gods, most of the kingdom will be torn from his son, while a portion will remain for David and Jerusalem.",
      "Fulfilled",
      "Fulfilled",
      "Ten tribes follow Jeroboam, while Rehoboam retains the Davidic kingdom centered in Judah and Jerusalem in 1 Kings 12. Cross-references: 11:9 → 2 Timothy 4:10, Deuteronomy 3:26; 11:10 → 2 Chronicles 7:17, 1 Kings 6:12; 11:11 → Numbers 14:23, 1 Samuel 2:30; 11:12 → Genesis 12:2, 2 Kings 20:17; 11:13 → Luke 1:32, 2 Samuel 7:15. Concordances: 11:9 → twice, angry, appeared; 11:10 → kept, gods, concerning; 11:11 → rend, forasmuch, statutes; 11:12 → rend, notwithstanding, sake; 11:13 → rend, howbeit, chosen."
    ],
    [
      "1 Kings", 11, "11:29–36",
      "Ahijah's torn garment signifies that Jeroboam will receive ten tribes, while one tribal kingdom remains with David's house.",
      "Fulfilled",
      "Fulfilled",
      "The northern tribes make Jeroboam king in 1 Kings 12. Cross-references: 11:29 → Genesis 4:8, Joshua 18:1; 11:30 → 1 Samuel 15:27, 1 Samuel 24:4; 11:31 → 2 Chronicles 10:15, 1 Kings 11:11; 11:32 → 1 Kings 11:12–13, 1 Kings 12:20; 11:33 → 2 Kings 1:3, 1 Chronicles 28:9; 11:34 → Isaiah 55:3, Job 11:6; 11:35 → Exodus 20:5, 2 Chronicles 10:15; 11:36 → Luke 1:69, 2 Samuel 7:16. Concordances: 11:29 → clad, shilonite, ahijah; 11:30 → ahijah, caught, rent; 11:31 → rend, jeroboam, pieces; 11:32 → tribes, chosen, sake; 11:33 → ashtoreth, milcom, goddess; 11:34 → chose, howbeit, prince; 11:35 → tribes, ten, kingdom; 11:36 → alway, chosen, tribe."
    ],
    [
      "1 Kings", 11, "11:37–38",
      "If Jeroboam obeys God, he will receive an enduring royal house comparable in stability to David's.",
      "Conditional",
      "Condition was not met",
      "Jeroboam institutes idolatrous worship. His dynasty ends when Baasha destroys his house in 1 Kings 15:27–30. Cross-references: 11:37 → Deuteronomy 14:26, 2 Samuel 3:21; 11:38 → Exodus 19:5, Deuteronomy 15:5. Concordances: 11:37 → desireth, reign, soul; 11:38 → sure, command, statutes."
    ],
    [
      "1 Kings", 11, "11:39",
      "David's descendants will be afflicted because of the kingdom's division, but not for ever.",
      "Partial / ongoing",
      "Historical relief and Messianic application proposed",
      "The Davidic kingdom is reduced but not extinguished. Christian interpretation connects the ultimate restoration of Davidic rule with Christ. Cross-references: 11:39 → Luke 1:32, Psalms 89:30. Concordances: 11:39 → afflict, seed, ever."
    ],
    [
      "1 Kings", 13, "13:1–2",
      "A future king named Josiah will desecrate Bethel's altar by sacrificing its priests upon it and burning human bones there.",
      "Fulfilled",
      "Fulfilled by name",
      "Approximately three centuries later, Josiah destroys the altar and burns bones upon it in 2 Kings 23:15–20. Cross-references: 13:1 → 1 Thessalonians 4:15, 1 Samuel 2:27; 13:2 → Luke 19:40, 2 Kings 23:15–16. Concordances: 13:1 → bethel, jeroboam, incense; 13:2 → josiah, bones, incense."
    ],
    [
      "1 Kings", 13, "13:3–5",
      "As an immediate sign, Bethel's altar will split and its ashes will be poured out.",
      "Fulfilled",
      "Fulfilled immediately",
      "The altar splits and its ashes are poured out in 1 Kings 13:5. Cross-references: 13:3 → Matthew 12:38, 1 Samuel 2:34; 13:4 → Matthew 25:40, 2 Chronicles 25:15; 13:5 → Mark 16:20, Exodus 9:18. Concordances: 13:3 → ashes, rent, sign; 13:4 → pull, dried, bethel; 13:5 → ashes, rent, sign."
    ],
    [
      "1 Kings", 13, "13:20–22",
      "The disobedient man of God will not be buried in the tomb of his ancestors.",
      "Fulfilled",
      "Fulfilled",
      "A lion kills him, and he is buried in Bethel rather than in his ancestral tomb in 1 Kings 13:23–31. Cross-references: 13:20 → Matthew 7:22, Numbers 24:16; 13:21 → Galatians 1:8, Numbers 20:12; 13:22 → Isaiah 14:18, Jeremiah 22:18. Concordances: 13:20 → table, back, sat; 13:21 → disobeyed, forasmuch, commandment; 13:22 → carcase, camest, drunk."
    ],
    [
      "1 Kings", 14, "14:6–13",
      "Jeroboam's sick child will die when the child's mother enters the city, while the child alone will receive an honorable burial.",
      "Fulfilled",
      "Fulfilled exactly",
      "The child dies as Jeroboam's wife reaches the threshold in 1 Kings 14:17–18. Cross-references: 14:6 → Mark 14:21, 1 Samuel 15:26; 14:7 → 1 Samuel 2:27, 2 Samuel 12:7; 14:8 → Acts 13:36, 2 Chronicles 17:3; 14:9 → 1 Corinthians 10:22, Deuteronomy 32:16; 14:10 → Luke 14:34, Deuteronomy 32:36; 14:11 → Revelation 19:17, Numbers 23:19; 14:12 → John 4:50, 2 Kings 1:6; 14:13 → 2 Peter 2:8, Numbers 20:29. Concordances: 14:6 → feignest, ahijah, heavy; 14:7 → forasmuch, exalted, jeroboam; 14:8 → rent, followed, commandments; 14:9 → molten, provoke, images; 14:10 → pisseth, dung, taketh; 14:11 → dogs, dieth, air; 14:12 → get, enter, arise; 14:13 → bury, mourn, grave."
    ],
    [
      "1 Kings", 14, "14:10–11, 14",
      "Jeroboam's royal house will be destroyed, and its unburied dead will be consumed by dogs and birds.",
      "Fulfilled",
      "Fulfilled",
      "Baasha destroys Jeroboam's house in 1 Kings 15:27–30, explicitly according to God's word. Cross-references: 14:10 → Luke 14:34, Deuteronomy 32:36; 14:11 → Revelation 19:17, Numbers 23:19; 14:14 → James 5:9, Ezekiel 7:2. Concordances: 14:10 → pisseth, dung, taketh; 14:11 → dogs, dieth, air; 14:14 → raise, jeroboam, moreover."
    ],
    [
      "1 Kings", 14, "14:15–16",
      "Israel will be shaken, uprooted and scattered beyond the river because of Jeroboam's idolatry.",
      "Fulfilled",
      "Fulfilled in the Assyrian exile",
      "Assyria conquers the northern kingdom and deports its population in 2 Kings 17. Cross-references: 14:15 → Matthew 15:13, Leviticus 26:32; 14:16 → Matthew 18:7, Deuteronomy 32:30. Concordances: 14:15 → provoking, shaken, groves; 14:16 → jeroboam, sins, sin."
    ],
    [
      "1 Kings", 16, "16:1–4",
      "Baasha's house will be made like Jeroboam's house, with its dishonored dead exposed to dogs and birds.",
      "Fulfilled",
      "Fulfilled",
      "Zimri destroys Baasha's entire royal house in 1 Kings 16:9–13. Cross-references: 16:1 → 2 Chronicles 16:7, 2 Kings 17:13; 16:2 → Luke 1:52, 1 Samuel 2:27; 16:3 → 2 Kings 9:9, Isaiah 66:24; 16:4 → 1 Kings 14:11, 1 Kings 21:24. Concordances: 16:1 → hanani, baasha, jehu; 16:2 → provoke, forasmuch, exalted; 16:3 → posterity, nebat, baasha; 16:4 → dogs, dieth, baasha."
    ],
    [
      "1 Kings", 17, "17:1",
      "Neither dew nor rain will fall for years except according to Elijah's word.",
      "Fulfilled",
      "Fulfilled",
      "A prolonged drought follows. Rain returns in 1 Kings 18:41–45. Luke 4:25 and James 5:17 describe the drought as lasting three years and six months. Cross-references: 17:1 → Matthew 11:14, 2 Kings 1:3. Concordances: 17:1 → tishbite, dew, elijah."
    ],
    [
      "1 Kings", 17, "17:14",
      "The widow's meal and oil will not fail until God sends rain upon the land.",
      "Fulfilled",
      "Fulfilled",
      "The widow's supplies remain sufficient throughout the drought in 1 Kings 17:15–16. Cross-references: 17:14 → Matthew 14:17, 2 Kings 3:16. Concordances: 17:14 → barrel, cruse, meal."
    ],
    [
      "1 Kings", 18, "18:1",
      "God will send rain after Elijah presents himself to Ahab.",
      "Fulfilled",
      "Fulfilled",
      "Rain returns after the confrontation at Mount Carmel in 1 Kings 18:41–45. Cross-references: 18:1 → Luke 4:25, Leviticus 26:4. Concordances: 18:1 → elijah, ahab, rain."
    ],
    [
      "1 Kings", 19, "19:15–17",
      "Hazael, Jehu and Elisha will become instruments of judgment against apostate Israel.",
      "Partial / ongoing",
      "Fulfilled broadly; exact distribution of actions is complex",
      "Elisha becomes prophet, Hazael becomes king of Syria and Jehu becomes king of Israel. Their ministries and reigns bring extensive judgment, although Elijah does not personally perform every anointing. Cross-references: 19:15 → Acts 9:2, 2 Kings 8:13; 19:16 → Luke 4:27, Judges 7:22; 19:17 → Revelation 19:21, 2 Kings 8:12. Concordances: 19:15 → hazael, comest, anoint; 19:16 → abelmeholah, nimshi, shaphat; 19:17 → escapeth, hazael, elisha."
    ],
    [
      "1 Kings", 19, "19:18",
      "God has preserved seven thousand in Israel who have not worshipped Baal.",
      "Fulfilled",
      "Present divine declaration with continuing significance",
      "The statement identifies a faithful remnant in Elijah's time. Romans 11:2–5 uses it as an example of God's preservation of a remnant by grace. Cross-references: 19:18 → Romans 11:4, Psalms 2:12. Concordances: 19:18 → kissed, knees, baal."
    ],
    [
      "1 Kings", 20, "20:13–14",
      "Ahab will defeat Ben-hadad's enormous Syrian force that day.",
      "Fulfilled",
      "Fulfilled",
      "Israel defeats the Syrians in 1 Kings 20:19–21. Cross-references: 20:13 → Exodus 14:18, Joshua 10:8; 20:14 → 1 Corinthians 1:27, Judges 7:16. Concordances: 20:13 → ahab, prophet, multitude; 20:14 → provinces, order, ahab."
    ],
    [
      "1 Kings", 20, "20:28",
      "Because the Syrians claimed that Israel's God was only a god of the hills, their army will be delivered into Israel's hand.",
      "Fulfilled",
      "Fulfilled",
      "Israel defeats the Syrian army at Aphek in 1 Kings 20:29–30. Cross-references: 20:28 → Exodus 6:7, Deuteronomy 32:27. Concordances: 20:28 → valleys, syrians, hills."
    ],
    [
      "1 Kings", 20, "20:35–36",
      "A man who refuses the prophet's command will be killed by a lion after leaving him.",
      "Fulfilled",
      "Fulfilled immediately",
      "The man is killed by a lion in 1 Kings 20:36. Cross-references: 20:35 → Matthew 16:24, 2 Kings 2:3; 20:36 → 1 Samuel 15:22, 1 Kings 13:21. Concordances: 20:35 → refused, smite, neighbour; 20:36 → obeyed, soon, lion."
    ],
    [
      "1 Kings", 20, "20:42",
      "Because Ahab released Ben-hadad, Ahab's life will be taken in place of Ben-hadad's life, and judgment will affect his people.",
      "Fulfilled",
      "Fulfilled broadly",
      "Ahab dies in battle against Syria in 1 Kings 22. Conflict with Syria continues to bring suffering upon Israel. Cross-references: 20:42 → 2 Kings 8:12, Leviticus 27:29. Concordances: 20:42 → utter, destruction, appointed."
    ],
    [
      "1 Kings", 21, "21:17–19",
      "Dogs will lick Ahab's blood as they licked Naboth's blood.",
      "Fulfilled",
      "Substantially fulfilled; location details are debated",
      "Dogs lick Ahab's blood in 1 Kings 22:37–38. 2 Kings 9:25–26 associates the blood of Naboth and his sons with dynastic judgment on Naboth's property. Cross-references: 21:17 → 2 Kings 5:26, Isaiah 26:21; 21:18 → 2 Samuel 12:1, 2 Chronicles 22:9; 21:19 → Matthew 7:2, Judges 1:7. Concordances: 21:17 → tishbite, elijah, word; 21:18 → naboth, vineyard, ahab; 21:19 → licked, lick, naboth."
    ],
    [
      "1 Kings", 21, "21:21–24",
      "Ahab's royal house will be destroyed like the houses of Jeroboam and Baasha, and Jezebel will be eaten by dogs near Jezreel.",
      "Fulfilled",
      "Fulfilled",
      "Jezebel dies in 2 Kings 9:30–37, and Jehu destroys Ahab's house in 2 Kings 10. Cross-references: 21:21 → Deuteronomy 32:36, 2 Kings 9:7–8; 21:22 → 2 Kings 9:9, 1 Kings 14:16; 21:23 → 2 Kings 9:10, 1 Kings 18:45; 21:24 → Revelation 19:18, Isaiah 14:19. Concordances: 21:21 → pisseth, posterity, ahab; 21:22 → provocation, ahijah, nebat; 21:23 → jezebel, dogs, jezreel; 21:24 → dogs, dieth, air."
    ],
    [
      "1 Kings", 21, "21:27–29",
      "Because Ahab humbles himself, the destruction of his royal house will be delayed until his son's days.",
      "Fulfilled",
      "Fulfilled",
      "Ahab personally dies in battle, but the comprehensive destruction of his house occurs later under Jehu. Cross-references: 21:27 → 2 Samuel 12:16, Isaiah 22:12; 21:28 → 2 Chronicles 12:7, 2 Kings 1:3; 21:29 → 2 Peter 3:9, 2 Kings 9:33. Concordances: 21:27 → softly, fasted, sackcloth; 21:28 → tishbite, elijah, word; 21:29 → humbleth, seest, ahab."
    ],
    [
      "1 Kings", 22, "22:17–23",
      "Micaiah sees Israel scattered without a shepherd and announces that Ahab's prophets have been permitted to deceive him into going to disaster.",
      "Fulfilled",
      "Fulfilled",
      "Ahab dies in battle, and Israel's army returns home without its king in 1 Kings 22:29–37. Cross-references: 22:17 → Matthew 9:36, 2 Chronicles 18:16; 22:18 → Luke 11:45, Proverbs 10:24; 22:19 → Matthew 25:31, 2 Chronicles 18:18; 22:20 → Jeremiah 4:10, Ezekiel 14:9; 22:21 → 2 Chronicles 18:21, Job 1:6; 22:22 → 2 Thessalonians 2:9, Isaiah 19:14; 22:23 → Matthew 13:13, Exodus 4:21. Concordances: 22:17 → shepherd, hills, scattered; 22:18 → jehoshaphat, prophesy, tell; 22:19 → sitting, standing, throne; 22:20 → persuade, ramothgilead, ahab; 22:21 → persuade, stood, spirit; 22:22 → persuade, prevail, lying; 22:23 → lying, concerning, prophets."
    ],
    [
      "1 Kings", 22, "22:24–25",
      "Zedekiah will enter an inner chamber to hide when he learns that Micaiah spoke truth.",
      "Disputed",
      "Direct fulfillment not recorded",
      "The narrative confirms Micaiah's larger prophecy through Ahab's death but does not explicitly narrate Zedekiah hiding in an inner chamber. Cross-references: 22:24 → Matthew 27:42, Isaiah 50:5; 22:25 → 2 Peter 2:1, Isaiah 9:14. Concordances: 22:24 → chenaanah, cheek, micaiah; 22:25 → micaiah, inner, chamber."
    ],
    [
      "1 Kings", 22, "22:28",
      "Micaiah declares that if Ahab returns in peace, the LORD has not spoken through him.",
      "Fulfilled",
      "Micaiah's prophecy vindicated",
      "Ahab does not return alive from the battle. Cross-references: 22:28 → Mark 12:37, Numbers 16:29. Concordances: 22:28 → micaiah, hearken, return."
    ],
    [
      "2 Kings", 1, "1:3–4",
      "Ahaziah will not recover from the bed to which he has gone but will surely die.",
      "Fulfilled",
      "Fulfilled",
      "Ahaziah dies according to Elijah's word in 2 Kings 1:17. Cross-references: 1:3 → Mark 3:22, 1 Samuel 17:46; 1:4 → Genesis 2:17, Numbers 26:65. Concordances: 1:3 → baalzebub, tishbite, ekron; 1:4 → elijah, bed, gone."
    ],
    [
      "2 Kings", 1, "1:10–12",
      "Fire will descend from heaven upon the hostile captains and their groups of fifty.",
      "Fulfilled",
      "Fulfilled immediately",
      "Fire consumes the first two captains and their men. Cross-references: 1:10 → Matthew 21:41, Numbers 16:28; 1:11 → Matthew 2:16, Isaiah 32:7; 1:12 → Leviticus 10:2, Job 1:16. Concordances: 1:10 → consume, elijah, consumed; 1:11 → quickly, captain, fifty; 1:12 → consume, elijah, consumed."
    ],
    [
      "2 Kings", 2, "2:3–5, 9–11",
      "Elijah will be taken away that day, and Elisha will receive his requested portion if he witnesses Elijah's departure.",
      "Fulfilled",
      "Fulfilled",
      "Elisha sees Elijah taken by a whirlwind and subsequently exercises prophetic authority. Cross-references: 2:3 → Acts 22:3, 1 Samuel 10:5; 2:4 → Luke 19:1, Joshua 6:26; 2:5 → Acts 1:11, Genesis 48:19; 2:9 → Luke 24:45, Psalms 72:1; 2:10 → Mark 11:22, John 16:24; 2:11 → Mark 16:19, Habakkuk 3:8. Concordances: 2:3 → elisha, bethel, knowest; 2:4 → tarry, elisha, jericho; 2:5 → elisha, jericho, knowest; 2:9 → double, elisha, elijah; 2:10 → hard, nevertheless, asked; 2:11 → parted, asunder, whirlwind."
    ],
    [
      "2 Kings", 3, "3:16–20",
      "The dry valley will fill with water without visible wind or rain.",
      "Fulfilled",
      "Fulfilled",
      "Water comes by way of Edom the following morning in 2 Kings 3:20. Cross-references: 3:16 → Numbers 2:16, 2 Kings 4:3; 3:17 → Exodus 17:6, Isaiah 41:17; 3:18 → Luke 1:37, 1 Kings 3:13; 3:19 → Numbers 24:17, Judges 6:16; 3:20 → Isaiah 35:6, Exodus 29:39. Concordances: 3:16 → ditches, valley, full; 3:17 → rain, wind, valley; 3:18 → moabites, light, deliver; 3:19 → mar, stop, wells; 3:20 → edom, offered, filled."
    ],
    [
      "2 Kings", 3, "3:18–25",
      "Moab will be delivered into the allied kings' hands, and its cities, trees, wells and fields will be devastated.",
      "Fulfilled",
      "Broadly fulfilled",
      "The allies defeat Moab and devastate its territory, although they withdraw after the disturbing sacrifice at Kir-hareseth. Cross-references: 3:18 → Luke 1:37, 1 Kings 3:13; 3:19 → Numbers 24:17, Judges 6:16; 3:20 → Isaiah 35:6, Exodus 29:39; 3:21 → Ephesians 6:14, 1 Kings 20:11; 3:22 → 2 Kings 7:6, Exodus 34:29; 3:23 → Isaiah 10:14, Exodus 15:9; 3:24 → 1 Thessalonians 5:3, Joshua 8:20; 3:25 → Deuteronomy 2:9, Isaiah 15:1. Concordances: 3:18 → moabites, light, deliver; 3:19 → mar, stop, wells; 3:20 → edom, offered, filled; 3:21 → moabites, armour, upward; 3:22 → shone, moabites, red; 3:23 → smitten, spoil, moab; 3:24 → smiting, israelites, moabites; 3:25 → felled, kirharaseth, slingers."
    ],
    [
      "2 Kings", 4, "4:16–17",
      "The Shunammite woman will embrace a son at the appointed season the following year.",
      "Fulfilled",
      "Fulfilled",
      "She gives birth to a son at the predicted time. Cross-references: 4:16 → Luke 1:13, Genesis 17:16; 4:17 → Luke 1:36, Genesis 21:1. Concordances: 4:16 → embrace, handmaid, nay; 4:17 → conceived, elisha, season."
    ],
    [
      "2 Kings", 4, "4:42–44",
      "One hundred men will eat from the small offering of bread and will have food left over.",
      "Fulfilled",
      "Fulfilled",
      "The men eat and leave some, according to the word of the LORD. Cross-references: 4:42 → Matthew 14:16, Deuteronomy 8:8; 4:43 → Matthew 14:16, Numbers 11:13; 4:44 → Luke 9:17, Genesis 11:8. Concordances: 4:42 → baalshalisha, husk, firstfruits; 4:43 → servitor, leave, hundred; 4:44 → left, eat, set."
    ],
    [
      "2 Kings", 5, "5:10–14",
      "Naaman will be cleansed if he washes seven times in Jordan.",
      "Conditional",
      "Conditional and fulfilled",
      "Naaman eventually obeys, and his flesh is restored. Cross-references: 5:10 → Matthew 15:23, Joshua 6:4; 5:11 → Luke 14:11, Proverbs 1:32; 5:12 → Mark 1:9, Joshua 3:15; 5:13 → Ephesians 5:26, Malachi 1:6; 5:14 → Luke 4:27, Joshua 6:4. Concordances: 5:10 → messenger, elisha, wash; 5:11 → strike, naaman, leper; 5:12 → abana, pharpar, rage; 5:13 → bid, wouldest, rather; 5:14 → dipped, clean, times."
    ],
    [
      "2 Kings", 5, "5:26–27",
      "Naaman's leprosy will cling to Gehazi and his descendants.",
      "Partial / ongoing",
      "Fulfilled immediately in Gehazi; descendants not traceable",
      "Gehazi immediately becomes leprous. Scripture does not provide a genealogy by which the continuing condition of every descendant can be verified. Cross-references: 5:26 → Acts 5:9, Jeremiah 45:5; 5:27 → Matthew 27:3, 1 Samuel 2:30. Concordances: 5:26 → oliveyards, menservants, maidservants; 5:27 → naaman, leper, snow."
    ],
    [
      "2 Kings", 7, "7:1",
      "By the following day, flour and barley will become plentiful and inexpensive at Samaria's gate.",
      "Fulfilled",
      "Fulfilled exactly",
      "The Syrians abandon their camp, and the predicted market prices appear in 2 Kings 7:16. Cross-references: 7:1 → Revelation 6:6, Exodus 8:23. Concordances: 7:1 → shekel, barley, measures."
    ],
    [
      "2 Kings", 7, "7:2",
      "The skeptical officer will see the promised abundance but will not eat from it.",
      "Fulfilled",
      "Fulfilled exactly",
      "The officer is trampled at the gate after seeing the food in 2 Kings 7:17–20. Cross-references: 7:2 → 2 Timothy 2:13, Genesis 7:11. Concordances: 7:2 → leaned, windows, whose."
    ],
    [
      "2 Kings", 8, "8:1–3",
      "A seven-year famine will come upon the land, and the Shunammite woman is to live elsewhere during it.",
      "Fulfilled",
      "Fulfilled",
      "She lives among the Philistines for seven years and returns when the famine ends. Cross-references: 8:1 → Luke 4:25, Genesis 41:25; 8:2 → 1 Timothy 5:8, Judges 3:3; 8:3 → Luke 18:3, Jeremiah 22:16. Concordances: 8:1 → wheresoever, restored, sojourn; 8:2 → sojourned, household, arose; 8:3 → cry, returned, philistines."
    ],
    [
      "2 Kings", 8, "8:10–13",
      "Ben-hadad's illness is not necessarily fatal, yet he will die; Hazael will become king and will inflict severe harm upon Israel.",
      "Fulfilled",
      "Fulfilled",
      "Hazael murders Ben-hadad and becomes king in 2 Kings 8:15. His later warfare against Israel fulfills Elisha's description. Cross-references: 8:10 → Revelation 22:1, Genesis 2:17; 8:11 → Luke 19:41, Genesis 45:2; 8:12 → Isaiah 13:16, Hosea 10:14; 8:13 → Revelation 22:15, 1 Kings 19:15. Concordances: 8:10 → recover, certainly, elisha; 8:11 → settled, stedfastly, countenance; 8:12 → rip, weepeth, dash; 8:13 → dog, hazael, elisha."
    ],
    [
      "2 Kings", 9, "9:6–10",
      "Jehu will become king, destroy Ahab's house and avenge the blood of God's servants; Jezebel will be eaten by dogs.",
      "Fulfilled",
      "Fulfilled",
      "Jehu kills Joram, Jezebel dies and Ahab's royal house is destroyed in 2 Kings 9–10. Cross-references: 9:6 → Acts 23:18, 1 Kings 14:7; 9:7 → Matthew 23:35, Deuteronomy 32:35; 9:8 → Deuteronomy 32:36, 1 Kings 14:10; 9:9 → 1 Kings 14:10, 2 Kings 10:11; 9:10 → 1 Kings 21:23, Jeremiah 22:19. Concordances: 9:6 → poured, anointed, arose; 9:7 → avenge, jezebel, ahab; 9:8 → pisseth, ahab, shut; 9:9 → ahijah, nebat, baasha; 9:10 → jezebel, dogs, jezreel."
    ],
    [
      "2 Kings", 9, "9:25–26",
      "Jehu recalls an earlier divine oracle that Ahab's dynasty would be recompensed upon Naboth's property.",
      "Fulfilled",
      "Fulfilled through Joram's death",
      "Joram's body is thrown into Naboth's field, completing the dynastic judgment. Cross-references: 9:25 → Matthew 11:30, 1 Kings 21:19; 9:26 → 1 Kings 21:19, Exodus 20:5. Concordances: 9:25 → bidkar, jezreelite, rode; 9:26 → plat, yesterday, requite."
    ],
    [
      "2 Kings", 10, "10:30",
      "Because Jehu executed judgment on Ahab's house, his descendants will occupy Israel's throne through the fourth generation.",
      "Fulfilled",
      "Fulfilled exactly",
      "Jehoahaz, Joash, Jeroboam II and Zechariah succeed Jehu. 2 Kings 15:12 explicitly identifies this as fulfillment. Cross-references: 10:30 → 1 Kings 20:42, Ezekiel 29:18. Concordances: 10:30 → executing, jehu, fourth."
    ],
    [
      "2 Kings", 13, "13:14–19",
      "Joash will defeat Syria at Aphek and will win three victories, but his limited striking of the arrows means Syria will not be completely consumed.",
      "Fulfilled",
      "Fulfilled",
      "Joash defeats Ben-hadad three times and recovers Israelite cities in 2 Kings 13:24–25. Cross-references: 13:14 → Acts 13:36, Genesis 49:33; 13:15 → Acts 21:11, Numbers 24:8; 13:16 → Genesis 49:24, Psalms 144:1; 13:17 → John 2:5, 2 Samuel 5:24; 13:18 → Isaiah 20:2, Ezekiel 4:1; 13:19 → Mark 3:5, Leviticus 10:16. Concordances: 13:14 → sickness, joash, elisha; 13:15 → arrows, elisha, bow; 13:16 → elisha, bow, hands; 13:17 → aphek, arrow, deliverance; 13:18 → thrice, stayed, arrows; 13:19 → thrice, hadst, whereas."
    ],
    [
      "2 Kings", 14, "14:25",
      "Israel's border will be restored from the entrance of Hamath to the sea of the plain according to Jonah's prophecy.",
      "Fulfilled",
      "Fulfilled under Jeroboam II",
      "2 Kings 14:25 records the restoration as the fulfillment of Jonah's earlier word. Cross-references: 14:25 → Matthew 12:39, Numbers 34:7–8. Concordances: 14:25 → gathhepher, amittai, jonah."
    ],
    [
      "2 Kings", 19, "19:6–7",
      "Sennacherib will hear a report, return to his own land and fall by the sword there.",
      "Fulfilled",
      "Fulfilled",
      "After his army is destroyed, Sennacherib returns to Nineveh and is assassinated by his sons in 2 Kings 19:35–37. Cross-references: 19:6 → Revelation 13:6, Exodus 14:13; 19:7 → Psalms 50:3, Isaiah 10:16. Concordances: 19:6 → blasphemed, isaiah, assyria; 19:7 → rumour, blast, send."
    ],
    [
      "2 Kings", 19, "19:20–28, 32–34",
      "The Assyrian king will not enter Jerusalem, shoot an arrow into it or build a siege bank against it; he will return by the way he came.",
      "Fulfilled",
      "Fulfilled",
      "The angel of the LORD strikes the Assyrian army, and Sennacherib withdraws without capturing Jerusalem. Cross-references: 19:20 → 1 John 5:14, Isaiah 58:9; 19:21 → Matthew 27:39, Psalms 22:7; 19:22 → 2 Thessalonians 2:4, Exodus 9:17; 19:23 → Isaiah 10:7, Ezekiel 31:3; 19:24 → Isaiah 19:6, Daniel 4:30; 19:25 → Acts 4:27, Isaiah 10:5; 19:26 → 1 Peter 1:24, Jeremiah 37:10; 19:27 → Deuteronomy 28:6, Isaiah 37:28; 19:28 → John 15:18, Psalms 2:1; 19:32 → Luke 19:43, Isaiah 8:7; 19:33 → Proverbs 21:1, 2 Kings 19:7; 19:34 → Ephesians 1:14, Deuteronomy 32:27. Concordances: 19:20 → amoz, sennacherib, isaiah; 19:21 → laughed, scorn, shaken; 19:22 → reproached, blasphemed, exalted; 19:23 → lodgings, tall, reproached; 19:24 → sole, besieged, drunk; 19:25 → ruinous, ago, heaps; 19:26 → blasted, tops, herb; 19:27 → rage, abode, going; 19:28 → hook, bridle, nose; 19:32 → bank, arrow, shoot; 19:33 → return, same, way; 19:34 → defend, sake, save."
    ],
    [
      "2 Kings", 19, "19:29–31",
      "Judah will eat naturally occurring produce for two years, sow normally in the third year and preserve a surviving remnant.",
      "Fulfilled",
      "Broadly fulfilled; detailed agricultural record not preserved",
      "Jerusalem survives the Assyrian crisis, and Judah resumes ordinary life. Scripture does not narrate each agricultural stage separately. Cross-references: 19:29 → Luke 2:12, Exodus 3:12; 19:30 → Isaiah 1:9, 2 Chronicles 32:22; 19:31 → John 2:17, Isaiah 9:7. Concordances: 19:29 → springeth, reap, grow; 19:30 → downward, root, escaped; 19:31 → zeal, escape, remnant."
    ],
    [
      "2 Kings", 20, "20:1–6",
      "Hezekiah is initially told that he will die, but after his prayer God revises the announcement, granting fifteen additional years and deliverance from Assyria.",
      "Conditional",
      "Initial judgment altered after prayer; revised promise fulfilled",
      "Hezekiah recovers and lives fifteen additional years. The narrative presents prayer and divine mercy as changing the announced immediate outcome. Cross-references: 20:1 → John 11:1, Deuteronomy 31:16; 20:2 → Matthew 6:6, Isaiah 38:2; 20:3 → 1 John 3:21, 2 Samuel 12:21; 20:4 → 1 Kings 7:8, 2 Kings 22:14; 20:5 → Matthew 22:32, Exodus 3:7; 20:6 → Acts 27:24, Isaiah 10:24. Concordances: 20:1 → amoz, isaiah, order; 20:2 → prayed, wall, turned; 20:3 → beseech, wept, perfect; 20:4 → afore, middle, isaiah; 20:5 → tears, heal, prayer; 20:6 → defend, fifteen, add."
    ],
    [
      "2 Kings", 20, "20:8–11",
      "The shadow will move backward ten degrees as a sign that Hezekiah will recover.",
      "Fulfilled",
      "Fulfilled in the narrative",
      "The shadow returns ten degrees. The physical mechanism is not explained. Cross-references: 20:8 → Isaiah 7:11, Hosea 6:2; 20:9 → Luke 11:29, Joshua 10:12; 20:10 → John 14:12, Joshua 10:12–13; 20:11 → Acts 9:40, Exodus 14:15. Concordances: 20:8 → isaiah, heal, sign; 20:9 → degrees, isaiah, forward; 20:10 → degrees, backward, nay; 20:11 → dial, degrees, backward."
    ],
    [
      "2 Kings", 20, "20:16–18",
      "Judah's treasures will be carried to Babylon, and some of Hezekiah's descendants will serve in the Babylonian palace.",
      "Fulfilled",
      "Fulfilled in the Babylonian exile",
      "Babylon removes Jerusalem's treasures and royal descendants. Daniel 1 records Judean royal or noble youths serving in Babylon. Cross-references: 20:16 → 1 Kings 22:19, Amos 7:16; 20:17 → Leviticus 26:19, Jeremiah 20:5; 20:18 → 2 Chronicles 33:11, Daniel 1:3. Concordances: 20:16 → isaiah, hezekiah, hear; 20:17 → store, carried, nothing; 20:18 → beget, eunuchs, issue."
    ],
    [
      "2 Kings", 21, "21:10–15",
      "Because of Manasseh's abominations, Jerusalem and Judah will suffer a catastrophe comparable to Samaria's fall and will be handed to enemies.",
      "Fulfilled",
      "Fulfilled",
      "Babylon captures Jerusalem, destroys the temple and exiles Judah in 2 Kings 24–25. Cross-references: 21:10 → Matthew 23:34, 2 Chronicles 33:10; 21:11 → Genesis 15:16, 1 Kings 14:16; 21:12 → Matthew 24:21, 1 Samuel 3:11; 21:13 → Revelation 18:21, 1 Kings 14:10; 21:14 → Leviticus 26:17, Deuteronomy 4:26; 21:15 → Deuteronomy 31:27, Isaiah 24:5. Concordances: 21:10 → prophets, servants, spake; 21:11 → wickedly, amorites, abominations; 21:12 → tingle, bringing, heareth; 21:13 → wiping, wipeth, plummet; 21:14 → forsake, prey, remnant; 21:15 → provoked, since, anger."
    ],
    [
      "2 Kings", 22, "22:15–20",
      "Judah and Jerusalem will suffer the judgments written in the law, but Josiah will be gathered to his grave before seeing the catastrophe.",
      "Fulfilled",
      "Judgment fulfilled; wording about Josiah's peaceful death requires qualification",
      "Jerusalem falls after Josiah's lifetime. Josiah dies in battle, but he is buried honorably and does not witness Jerusalem's final destruction. Interpretations of “in peace” therefore vary. Cross-references: 22:15 → Jeremiah 23:28, 2 Kings 1:6; 22:16 → Leviticus 26:15, Deuteronomy 28:15; 22:17 → 1 Thessalonians 2:16, Deuteronomy 29:24; 22:18 → 2 Chronicles 34:26, Isaiah 3:10; 22:19 → Luke 19:41, Leviticus 26:31; 22:20 → Genesis 25:8, Deuteronomy 31:16. Concordances: 22:15 → tell, sent, thus; 22:16 → read, book, inhabitants; 22:17 → quenched, provoke, kindled; 22:18 → touching, enquire, words; 22:19 → heardest, humbled, tender; 22:20 → grave, gather, gathered."
    ],
    [
      "2 Kings", 23, "23:27",
      "God will remove Judah from his presence and reject Jerusalem and the temple because of persistent sin.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem and the temple are destroyed, and Judah is exiled in 2 Kings 24–25. Cross-references: 23:27 → Deuteronomy 29:27, 1 Kings 9:3. Concordances: 23:27 → remove, removed, chosen."
    ],
    [
      "1 Chronicles", 11, "11:2",
      "David is identified as the one God appointed to shepherd and rule Israel.",
      "Restatement",
      "Fulfilled",
      "David becomes king over all Israel. The passage restates the divine selection recorded in Samuel. Cross-references: 11:2 → Matthew 2:6, 1 Samuel 16:1. Concordances: 11:2 → leddest, broughtest, past."
    ],
    [
      "1 Chronicles", 14, "14:10–11",
      "God will deliver the Philistines into David's hand.",
      "Restatement",
      "Fulfilled",
      "David defeats the Philistines at Baal-perazim. Cross-references: 14:10 → Judges 4:6, 1 Samuel 23:2; 14:11 → Matthew 7:27, Exodus 14:28. Concordances: 14:10 → enquired, wilt, philistines; 14:11 → baalperazim, breaking, broken."
    ],
    [
      "1 Chronicles", 14, "14:14–16",
      "When David hears movement in the mulberry trees, God will have gone before him to strike the Philistines.",
      "Restatement",
      "Fulfilled",
      "David follows the instructions and defeats the Philistines. Cross-references: 14:14 → John 9:6, Joshua 8:2; 14:15 → Acts 2:2, Leviticus 26:36; 14:16 → John 2:5, 2 Samuel 5:25. Concordances: 14:14 → mulberry, enquired, trees; 14:15 → mulberry, tops, sound; 14:16 → gazer, gibeon, host."
    ],
    [
      "1 Chronicles", 16, "16:15–18",
      "God remembers his covenant for ever, the word he commanded to a thousand generations and the land grant sworn to Abraham, Isaac and Jacob.",
      "Restatement",
      "Restatement of the covenant with the patriarchs",
      "David's psalm repeats the covenant and land promise of Genesis 17:7–8 and Psalm 105:8–11. Cross-references: 16:15 → Deuteronomy 7:9, Psalms 105:8; 16:16 → Luke 1:72, Genesis 12:7; 16:17 → Hebrews 13:20, Genesis 17:7; 16:18 → Genesis 12:7, Micah 2:5. Concordances: 16:15 → mindful, always, generations; 16:16 → oath, isaac, abraham; 16:17 → confirmed, everlasting, covenant; 16:18 → canaan, lot, inheritance."
    ],
    [
      "1 Chronicles", 16, "16:31–33",
      "The heavens, the earth, the sea, the fields and the trees will rejoice because the LORD comes to judge the world.",
      "Future",
      "Awaiting the final judgment",
      "The psalm repeats Psalm 96:10–13 and Psalm 98:7–9, whose judgment remains future. Cross-references: 16:31 → Luke 2:10, Psalms 96:10; 16:32 → Psalms 69:35, Isaiah 44:23; 16:33 → 2 Thessalonians 1:8, Genesis 18:25. Concordances: 16:31 → reigneth, glad, heavens; 16:32 → roar, fulness, fields; 16:33 → sing, presence, wood."
    ],
    [
      "1 Chronicles", 17, "17:7–10",
      "God will make David's name great, appoint a secure place for Israel and subdue its enemies.",
      "Restatement",
      "Historically fulfilled",
      "David gains renown and Israel receives substantial security and victory during his reign. Cross-references: 17:7 → Matthew 2:6, 2 Samuel 7:8; 17:8 → Luke 1:52, Genesis 28:15; 17:9 → Ephesians 5:6, Psalms 89:22; 17:10 → 1 Corinthians 15:25, 2 Samuel 7:11. Concordances: 17:7 → sheepcote, following, shouldest; 17:8 → whithersoever, walked, enemies; 17:9 → ordain, plant, waste; 17:10 → subdue, furthermore, judges."
    ],
    [
      "1 Chronicles", 17, "17:11–12",
      "David's descendant will succeed him, establish the kingdom and build God's house.",
      "Restatement",
      "Fulfilled through Solomon",
      "Solomon succeeds David and builds the temple. Cross-references: 17:11 → Acts 2:29, Genesis 15:15; 17:12 → John 2:19, 1 Kings 5:5. Concordances: 17:11 → expired, establish, raise; 17:12 → stablish, build, throne."
    ],
    [
      "1 Chronicles", 17, "17:13–14",
      "David's royal son will stand in a Father-Son relationship with God, and his throne will be established for ever.",
      "Partial / ongoing",
      "Fulfilled in Solomon and ultimately applied to Christ",
      "Solomon is the immediate royal son. Hebrews 1:5 applies the Father-Son language to Christ, whose kingdom is everlasting. Cross-references: 17:13 → Luke 1:32, 1 Samuel 15:28; 17:14 → Luke 1:32, Psalms 2:6. Concordances: 17:13 → mercy, took, take; 17:14 → settle, evermore, established."
    ],
    [
      "1 Chronicles", 21, "21:9–14",
      "David must choose among three years of famine, three months of defeat or three days of pestilence.",
      "Restatement",
      "Selected judgment fulfilled",
      "David chooses to fall into God's hand, and pestilence comes upon Israel. Cross-references: 21:9 → 2 Samuel 24:11, 1 Samuel 9:9; 21:10 → Revelation 3:19, Numbers 20:12; 21:11 → Proverbs 19:20, 1 Chronicles 21:18; 21:12 → Matthew 13:49, Exodus 12:23; 21:13 → John 12:27, Isaiah 47:6; 21:14 → Exodus 12:30, 2 Samuel 24:15. Concordances: 21:9 → seer, gad, spake; 21:10 → choose, tell, offer; 21:11 → choose, gad, thus; 21:12 → overtaketh, advise, foes; 21:13 → strait, mercies, gad; 21:14 → pestilence, seventy, fell."
    ],
    [
      "1 Chronicles", 22, "22:9–10",
      "David will have a son named Solomon, who will enjoy peace, build the temple and receive an established royal throne.",
      "Fulfilled",
      "Immediate elements fulfilled; everlasting scope Messianic",
      "Solomon succeeds David, enjoys broad peace and builds the temple. Christian interpretation connects the everlasting Davidic throne ultimately with Christ. Cross-references: 22:9 → 2 Samuel 7:12, Psalms 72:1; 22:10 → Hebrews 1:5, 2 Samuel 7:13. Concordances: 22:9 → quietness, born, enemies; 22:10 → establish, build, throne."
    ],
    [
      "1 Chronicles", 22, "22:11–13",
      "Solomon will prosper in building the temple if he observes God's statutes and judgments.",
      "Conditional",
      "Temple construction fulfilled; continuing prosperity conditional",
      "Solomon completes the temple but later violates the covenant through idolatry. Cross-references: 22:11 → Matthew 1:23, 1 Samuel 20:13; 22:12 → Luke 21:15, Psalms 72:1; 22:13 → Matthew 3:15, Deuteronomy 31:6–8. Concordances: 22:11 → prosper, build, now; 22:12 → charge, mayest, understanding; 22:13 → takest, dread, courage."
    ],
    [
      "1 Chronicles", 28, "28:6–7",
      "Solomon will build the temple, and his kingdom will be established if he remains constant in obedience.",
      "Conditional",
      "Temple fulfilled; dynastic stability affected by disobedience",
      "Solomon builds the temple, but his apostasy contributes to the division of the kingdom. Cross-references: 28:6 → Hebrews 3:6, 2 Samuel 7:13; 28:7 → Joshua 1:6, 1 Kings 3:14. Concordances: 28:6 → courts, chosen, build; 28:7 → constant, establish, judgments."
    ],
    [
      "1 Chronicles", 28, "28:9",
      "If Solomon seeks God, God will be found by him; if he forsakes God, he will be cast off.",
      "Conditional",
      "Both sides reflected in Solomon's life",
      "Solomon receives divine favor but later turns to other gods and experiences judgment, including the announced division of his kingdom. Cross-references: 28:9 → Matthew 7:7, Genesis 8:21. Concordances: 28:9 → imaginations, searcheth, understandeth."
    ],
    [
      "2 Chronicles", 1, "1:11–12",
      "Solomon will receive wisdom, knowledge, riches, wealth and honor beyond the kings immediately surrounding him.",
      "Fulfilled",
      "Fulfilled",
      "2 Chronicles 9 describes Solomon's renowned wisdom, wealth and international honor. Cross-references: 1:11 → Acts 5:4, 1 Kings 3:11; 1:12 → Matthew 6:33, 1 Kings 10:24. Concordances: 1:11 → wealth, riches, mayest; 1:12 → granted, wealth, riches."
    ],
    [
      "2 Chronicles", 6, "6:16",
      "David's descendants will not lack a ruler before God if they faithfully obey the covenant.",
      "Restatement",
      "Conditional Davidic promise",
      "The Davidic dynasty continues in Judah, but repeated disobedience leads to exile. Christian interpretation sees the permanent throne realized in Christ. Cross-references: 6:16 → John 15:14, 2 Samuel 7:12–13. Concordances: 6:16 → promised, fail, heed."
    ],
    [
      "2 Chronicles", 7, "7:12–16",
      "If God's people humble themselves, pray, seek God and turn from wickedness, God will hear, forgive and heal their land.",
      "Conditional",
      "Conditional covenant promise",
      "The promise directly concerns covenant Israel and the temple setting. Biblical revivals under kings such as Hezekiah and Josiah illustrate its operation. Cross-references: 7:12 → Luke 1:13, 2 Kings 20:5; 7:13 → Luke 4:25, Exodus 10:4; 7:14 → James 4:9, Leviticus 26:40; 7:15 → 1 Peter 3:12, Deuteronomy 11:12; 7:16 → John 2:19, 1 Kings 9:3. Concordances: 7:12 → appeared, prayer, myself; 7:13 → locusts, pestilence, devour; 7:14 → humble, heal, forgive; 7:15 → attent, prayer, open; 7:16 → perpetually, sanctified, chosen."
    ],
    [
      "2 Chronicles", 7, "7:17–18",
      "Solomon's throne will be established if he walks faithfully before God.",
      "Conditional",
      "Condition not consistently maintained",
      "Solomon later turns to other gods, and most of the kingdom is removed from his son's rule. Cross-references: 7:17 → John 14:21, Deuteronomy 4:40; 7:18 → 2 Samuel 7:13, 1 Kings 9:5. Concordances: 7:17 → observe, walked, judgments; 7:18 → covenanted, stablish, fail."
    ],
    [
      "2 Chronicles", 7, "7:19–22",
      "If Israel serves other gods, the nation will be uprooted and the temple will become an astonishment.",
      "Conditional",
      "Fulfilled historically",
      "Judah is exiled and the temple is destroyed by Babylon. Cross-references: 7:19 → Leviticus 26:14, Deuteronomy 28:15; 7:20 → Jude 1:12, Deuteronomy 28:37; 7:21 → Deuteronomy 29:24, 1 Kings 9:8; 7:22 → Jeremiah 1:16, Ezekiel 14:23. Concordances: 7:19 → forsake, worship, statutes; 7:20 → byword, roots, proverb; 7:21 → astonishment, passeth, why; 7:22 → forsook, worshipped, served."
    ],
    [
      "2 Chronicles", 12, "12:5",
      "Because Judah forsook God, God has left the nation in the hand of Shishak.",
      "Fulfilled",
      "Fulfilled",
      "Shishak invades Judah and takes the treasures of the temple and royal palace. Cross-references: 12:5 → Deuteronomy 28:15, 2 Samuel 24:14. Concordances: 12:5 → shishak, shemaiah, rehoboam."
    ],
    [
      "2 Chronicles", 12, "12:7–8",
      "Because the leaders humble themselves, Jerusalem will not be completely destroyed, although Judah will become subject to Shishak.",
      "Fulfilled",
      "Fulfilled",
      "Jerusalem is spared total destruction, but Shishak removes its treasures and imposes subjection. Cross-references: 12:7 → Revelation 14:10, Leviticus 26:41; 12:8 → Deuteronomy 28:47–48, Judges 3:1–2. Concordances: 12:7 → shishak, deliverance, grant; 12:8 → countries, kingdoms, nevertheless."
    ],
    [
      "2 Chronicles", 15, "15:1–7",
      "If Judah seeks God, he will be found; if the nation forsakes him, he will forsake it.",
      "Conditional",
      "Demonstrated repeatedly",
      "Asa's reforms bring peace and restoration, while later apostasy brings conflict and judgment. Cross-references: 15:1 → 2 Peter 1:21, 2 Samuel 23:2; 15:2 → Matthew 7:7, Numbers 14:42–43; 15:3 → Matthew 2:4, Deuteronomy 33:10; 15:4 → Romans 10:20, Deuteronomy 4:29; 15:5 → Matthew 24:6, Deuteronomy 28:19; 15:6 → Matthew 24:7, Isaiah 10:6; 15:7 → Matthew 5:12, Joshua 14:14. Concordances: 15:1 → oded, azariah, spirit; 15:2 → asa, forsake, meet; 15:3 → teaching, season, true; 15:4 → trouble, sought, turn; 15:5 → vexations, countries, times; 15:6 → adversity, vex, nation; 15:7 → rewarded, weak, strong."
    ],
    [
      "2 Chronicles", 16, "16:7–9",
      "Because Asa relied upon Syria instead of God, he will experience wars from that time onward.",
      "Fulfilled",
      "Broadly fulfilled",
      "Asa's final years include conflict, oppression and personal affliction. The historical chronology of particular wars is interpreted in different ways. Cross-references: 16:7 → Ephesians 1:12, 1 Kings 16:1; 16:8 → Psalms 9:9, 2 Chronicles 16:7; 16:9 → 1 Corinthians 15:36, 1 Samuel 13:13. Concordances: 16:7 → relied, hanani, seer; 16:8 → huge, rely, lubims; 16:9 → herein, foolishly, behalf."
    ],
    [
      "2 Chronicles", 18, "18:16–22",
      "Micaiah announces that Israel will be scattered without a shepherd and that Ahab's prophets are leading him toward disaster.",
      "Restatement",
      "Fulfilled",
      "Ahab dies in battle and Israel returns home without its king. Cross-references: 18:16 → Matthew 26:64, 1 Kings 22:17; 18:17 → 1 Kings 22:18, Proverbs 29:1; 18:18 → Acts 7:55, 1 Kings 22:19; 18:19 → 2 Thessalonians 2:11, 1 Kings 22:20; 18:20 → 2 Corinthians 11:13, Job 1:6; 18:21 → 1 John 4:6, 1 Kings 22:21; 18:22 → Matthew 24:24, Exodus 4:21. Concordances: 18:16 → shepherd, scattered, master; 18:17 → jehoshaphat, prophesy, tell; 18:18 → sitting, standing, throne; 18:19 → entice, ramothgilead, ahab; 18:20 → entice, wherewith, stood; 18:21 → entice, prevail, lying; 18:22 → lying, prophets, spoken."
    ],
    [
      "2 Chronicles", 18, "18:27",
      "If Ahab returns in peace, Micaiah has not spoken by the LORD.",
      "Restatement",
      "Micaiah vindicated",
      "Ahab dies from his battle wound. Cross-references: 18:27 → Acts 13:10, Numbers 16:29. Concordances: 18:27 → micaiah, certainly, hearken."
    ],
    [
      "2 Chronicles", 20, "20:14–17",
      "Judah will not need to fight the approaching coalition; the people are to take their position and witness God's deliverance.",
      "Fulfilled",
      "Fulfilled",
      "The enemy armies destroy one another, and Judah gathers the spoil without fighting. Cross-references: 20:14 → Acts 10:4, Isaiah 58:9; 20:15 → Exodus 14:13–14, Deuteronomy 20:1; 20:16 → Joshua 11:6, 2 Samuel 17:20; 20:17 → Matthew 1:23, Exodus 6:1. Concordances: 20:14 → jahaziel, jeiel, mattaniah; 20:15 → yours, dismayed, reason; 20:16 → cliff, ziz, jeruel; 20:17 → dismayed, need, still."
    ],
    [
      "2 Chronicles", 20, "20:37",
      "Because Jehoshaphat joined himself with the wicked Ahaziah, God will destroy their jointly constructed ships.",
      "Fulfilled",
      "Fulfilled",
      "The ships are broken and cannot sail to Tarshish. Cross-references: 20:37 → Revelation 3:19, Joshua 7:11. Concordances: 20:37 → dodavah, mareshah, eliezer."
    ],
    [
      "2 Chronicles", 21, "21:12–15",
      "Jehoram's apostasy and murders will bring a great plague upon his people and family and a painful intestinal disease upon him.",
      "Fulfilled",
      "Fulfilled",
      "The Philistines and Arabians invade, Jehoram's household is devastated and he dies after a severe intestinal disease. Cross-references: 21:12 → 1 Kings 17:1, 2 Kings 2:11; 21:13 → 1 John 3:12, Deuteronomy 31:16; 21:14 → Leviticus 26:21, Hosea 5:11; 21:15 → Acts 1:18, Deuteronomy 28:27. Concordances: 21:12 → writing, asa, elijah; 21:13 → whoring, whoredoms, ahab; 21:14 → goods, plague, smite; 21:15 → disease, sickness, bowels."
    ],
    [
      "2 Chronicles", 25, "25:15–16",
      "Because Amaziah rejects God's warning and worships Edomite gods, God has determined to destroy him.",
      "Fulfilled",
      "Fulfilled",
      "Amaziah is defeated by Israel, later faces conspiracy and is killed in Lachish. Cross-references: 25:15 → 1 Corinthians 8:4, Judges 2:2; 25:16 → Acts 4:28, Exodus 9:16. Concordances: 25:15 → amaziah, kindled, sought; 25:16 → forbare, forbear, determined."
    ],
    [
      "2 Chronicles", 34, "34:23–28",
      "Judah and Jerusalem will experience the covenant curses because of idolatry, but Josiah will be removed before seeing the final catastrophe.",
      "Restatement",
      "Fulfilled",
      "Jerusalem falls after Josiah's death. Although Josiah dies in battle, he receives honorable burial and does not witness the Babylonian destruction. Cross-references: 34:23 → 2 Kings 22:15, Jeremiah 21:3; 34:24 → Leviticus 26:14, Deuteronomy 28:15; 34:25 → Mark 9:43, 2 Kings 22:17; 34:26 → 2 Chronicles 34:23, 2 Chronicles 34:21; 34:27 → James 4:6, 2 Kings 22:18; 34:28 → 1 Kings 21:29, 2 Kings 22:20. Concordances: 34:23 → tell, answered, sent; 34:24 → curses, read, book; 34:25 → quenched, provoke, forsaken; 34:26 → enquire, concerning, words; 34:27 → humbledst, heardest, rend; 34:28 → grave, gather, inhabitants."
    ],
    [
      "Nehemiah", 1, "1:8–9",
      "Nehemiah recalls the Mosaic warning that disobedience would scatter Israel and the promise that repentance would bring the people back to God's chosen place.",
      "Restatement",
      "Dispersion and initial restoration fulfilled",
      "Assyria and Babylon scatter Israel and Judah. The returns under Zerubbabel, Ezra and Nehemiah fulfill the restoration promise in substantial measure. Cross-references: 1:8 → Luke 1:72, Leviticus 26:33; 1:9 → Matthew 24:31, Leviticus 26:3. Concordances: 1:8 → commandedst, transgress, scatter; 1:9 → uttermost, chosen, thence."
    ]
  ];
  /*
   * Convert the data rows to the table's object structure.
   */
  data.push(...pack3Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Complete canonical order through Esther.
   */
  const pack3BookOrder = [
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
    "Esther"
  ];
  const pack3ChapterCounts = {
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
    "Esther": 10
  };
  /*
   * Create chapter rows for chapters without a new explicit
   * prophecy. Existing rows are not duplicated.
   */
  [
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
    "Esther"
  ].forEach(book => {
    for (
      let chapter = 1;
      chapter <= pack3ChapterCounts[book];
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
            "No new explicit divine prediction, covenant forecast " +
            "or prophetic blessing is catalogued in this chapter " +
            "under the stated method."
        });
      }
    }
  });
  /*
   * Replace the previous Book filter.
   * Cloning removes the Pack 2 change listener.
   */
  const previousBookFilter =
    document.getElementById("bookFilter");
  const bookFilterElement =
    previousBookFilter.cloneNode(false);
  bookFilterElement.id = "bookFilter";
  bookFilterElement.setAttribute(
    "aria-label",
    "Filter by book"
  );
  bookFilterElement.innerHTML =
    '<option value="">All books</option>' +
    pack3BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  /*
   * Rebuild the Chapter filter for the selected book.
   */
  function rebuildPack3ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack3ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack3ChapterCounts));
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
  rebuildPack3ChapterFilter();
  /*
   * Canonical sorting through Esther.
   */
  compareRows = function(a, b) {
    const bookA = pack3BookOrder.indexOf(a.book);
    const bookB = pack3BookOrder.indexOf(b.book);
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
   * Filtering through Esther.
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
      rebuildPack3ChapterFilter();
      renderTable();
    }
  );
  /*
   * Extend Reset to include the new Book filter.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack3ChapterFilter();
    renderTable();
  });
  /*
   * Replace the Pack 2 export button so only one CSV
   * download is triggered.
   */
  const currentExportButton =
    document.getElementById("exportButton");
  const replacementExportButton =
    currentExportButton.cloneNode(true);
  currentExportButton.parentNode.replaceChild(
    replacementExportButton,
    currentExportButton
  );
  function pack3CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack3CSV() {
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
          row.map(pack3CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-esther.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack3CSV
  );
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Esther",
    "Books 1–17: Genesis through Esther — " +
      "book-by-book and chapter-by-chapter"
  );
  renderTable();
})();
