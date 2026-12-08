
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 4: Job through Song of Solomon
   *
   * Requires:
   *   Base Genesis file
   *   Data Pack 2
   *   Data Pack 3
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 4 requires the Genesis–Esther tracker " +
      "with Packs 2 and 3 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack4Loaded === "true") {
    console.warn("Prophecy Data Pack 4 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack4Loaded = "true";
  const pack4Rows = [
    [
      "Job", 14, "14:12",
      "A person who dies will not rise from death until the heavens are no more.",
      "Future",
      "Future under an eschatological reading; interpretation disputed",
      "The statement describes death continuing until the end of the present order. Daniel 12:2, John 5:28–29 and Revelation 20 teach a future resurrection. Some readers understand Job's wording poetically rather than as a detailed resurrection prophecy. Cross-references: 14:12 → Matthew 24:35, Isaiah 26:19. Concordances: 14:12 → riseth, awake, lieth."
    ],
    [
      "Job", 19, "19:25–27",
      "Job declares that his Redeemer lives, will stand at the latter day upon the earth and that Job will see God after the destruction of his body.",
      "Disputed",
      "Traditionally understood as future resurrection hope",
      "Traditional Christian interpretation sees this as confidence in a living Redeemer and bodily resurrection. Other interpreters understand Job to expect divine vindication before death or translate the bodily language differently. Cross-references: 19:25 → John 5:22, Genesis 3:15; 19:26 → Matthew 5:8, Psalms 16:9; 19:27 → Numbers 24:17, Isaiah 26:19. Concordances: 19:25 → redeemer, latter, liveth; 19:26 → worms, skin, body; 19:27 → reins, consumed, myself."
    ],
    [
      "Job", 42, "42:7–9",
      "Job's friends must offer sacrifices and ask Job to pray for them so that God will not deal with them according to their folly.",
      "Conditional",
      "Conditional and fulfilled",
      "Eliphaz, Bildad and Zophar obey, Job prays for them and the LORD accepts Job. Cross-references: 42:7 → Psalms 51:4, Job 2:11; 42:8 → Hebrews 7:25, Genesis 20:17; 42:9 → Matthew 7:24, Genesis 20:17. Concordances: 42:7 → temanite, eliphaz, friends; 42:8 → accept, folly, bullocks; 42:9 → zophar, naamathite, bildad."
    ],
    [
      "Psalms", 1, "1:4–6",
      "The ungodly will not stand in the judgment, the way of the ungodly will perish and the LORD will preserve the way of the righteous.",
      "Future",
      "General judgment declaration with an ultimate future application",
      "The distinction between the righteous and wicked is repeatedly demonstrated in history. Its complete realization is associated with final judgment; compare Matthew 13:40–43 and Revelation 20:11–15. Cross-references: 1:4 → Matthew 3:12, Isaiah 17:13; 1:5 → Matthew 13:49, Malachi 3:18; 1:6 → Matthew 7:13, Nahum 1:7. Concordances: 1:4 → driveth, chaff, ungodly; 1:5 → ungodly, sinners, righteous; 1:6 → ungodly, knoweth, perish."
    ],
    [
      "Psalms", 2, "2:1–2",
      "The rulers and nations will gather against the LORD and against his anointed.",
      "Fulfilled",
      "New Testament application fulfilled in opposition to Christ",
      "Acts 4:25–28 explicitly applies the passage to Herod, Pontius Pilate, the Gentiles and the people of Israel gathering against Jesus. Cross-references: 2:1 → Matthew 21:38, Isaiah 8:9; 2:2 → Matthew 2:16, Isaiah 61:1. Concordances: 2:1 → imagine, rage, vain; 2:2 → rulers, anointed, counsel."
    ],
    [
      "Psalms", 2, "2:6–9",
      "God's Son and Anointed King will rule the nations and break rebellious powers with a rod of iron.",
      "Partial / ongoing",
      "Messianic reign inaugurated; complete subjection remains future",
      "Acts 13:33 and Hebrews 1:5 apply Psalm 2:7 to Christ. Revelation 2:27, 12:5 and 19:15 apply the rod-of-iron rule to Christ and his kingdom. Not all nations are yet visibly subjected. Cross-references: 2:6 → Matthew 28:18, Isaiah 9:6; 2:7 → John 3:16, 2 Samuel 7:14; 2:8 → John 17:4, Daniel 7:13; 2:9 → Matthew 21:44, Isaiah 30:14. Concordances: 2:6 → hill, zion, holy; 2:7 → begotten, decree, declare; 2:8 → uttermost, parts, possession; 2:9 → dash, potter, vessel."
    ],
    [
      "Psalms", 2, "2:10–12",
      "Earthly rulers are warned to submit to the Son or experience his wrath, while those who trust him are blessed.",
      "Conditional",
      "Ongoing warning with final-judgment implications",
      "The warning applies throughout the Messianic reign. Christian interpretation expects its final enforcement when Christ judges rebellious powers. Cross-references: 2:10 → Isaiah 49:23, Jeremiah 6:8; 2:11 → Hebrews 4:1, Philippians 2:12; 2:12 → John 5:23, 1 Kings 19:18. Concordances: 2:10 → instructed, judges, wise; 2:11 → trembling, rejoice, serve; 2:12 → kiss, angry, kindled."
    ],
    [
      "Psalms", 8, "8:4–6",
      "The Son of man will exercise dominion over the works of God's hands, with all things placed under his feet.",
      "Partial / ongoing",
      "New Testament Messianic fulfillment inaugurated",
      "Hebrews 2:6–9 applies the passage to Jesus, who was made lower than the angels, suffered death and is crowned with glory. Hebrews says humanity does not yet visibly see all things subjected, while Christ's exaltation guarantees the result. See also 1 Corinthians 15:27. Cross-references: 8:4 → Luke 1:68, Genesis 21:1; 8:5 → John 13:31, Genesis 1:26; 8:6 → Matthew 28:18, Genesis 1:28. Concordances: 8:4 → visitest, mindful, what; 8:5 → crowned, lower, angels; 8:6 → madest, dominion, works."
    ],
    [
      "Psalms", 16, "16:8–11",
      "God's Holy One will not be left in hell, nor will his body see corruption.",
      "Fulfilled",
      "Fulfilled in Christ's resurrection",
      "Peter applies the passage to Jesus in Acts 2:25–32, explaining that David died and saw corruption but Christ was raised. Paul gives the same application in Acts 13:35–37. Cross-references: 16:8 → Acts 2:25, Hebrews 11:27; 16:9 → Acts 2:26, Job 19:26; 16:10 → Luke 1:35, Deuteronomy 32:22; 16:11 → Matthew 5:8, Isaiah 2:3. Concordances: 16:8 → always, moved, right; 16:9 → rejoiceth, glad, hope; 16:10 → corruption, hell, suffer; 16:11 → pleasures, path, fulness."
    ],
    [
      "Psalms", 18, "18:49",
      "God's anointed king will praise God among the Gentiles.",
      "Partial / ongoing",
      "Applied by the New Testament to Gentile inclusion",
      "Romans 15:9 quotes this verse as part of Paul's evidence that the Gentiles would glorify God for his mercy through Christ. Cross-references: 18:49 → Romans 15:9, 2 Samuel 22:50. Concordances: 18:49 → praises, thanks, sing."
    ],
    [
      "Psalms", 22, "22:1",
      "The suffering righteous one cries, “My God, my God, why hast thou forsaken me?”",
      "Fulfilled",
      "Applied to Christ's crucifixion",
      "Jesus speaks these words from the cross in Matthew 27:46 and Mark 15:34. Cross-references: 22:1 → Matthew 27:46, Isaiah 46:13. Concordances: 22:1 → helping, roaring, forsaken."
    ],
    [
      "Psalms", 22, "22:6–8",
      "The suffering one will be mocked, scorned and challenged to trust God for deliverance.",
      "Fulfilled",
      "Fulfilled in the mockery of Christ",
      "Matthew 27:39–43 records onlookers and religious leaders mocking Jesus and challenging God to deliver him because he trusted in God. Cross-references: 22:6 → Revelation 15:3, Isaiah 41:14; 22:7 → Matthew 27:39, Isaiah 37:22; 22:8 → Matthew 12:18, Isaiah 42:1. Concordances: 22:6 → worm, despised, reproach; 22:7 → lip, scorn, laugh; 22:8 → delighted, trusted, seeing."
    ],
    [
      "Psalms", 22, "22:14–18",
      "The sufferer is poured out, surrounded by enemies, pierced in his hands and feet, exposed to public view and has his garments divided by lot.",
      "Fulfilled",
      "Fulfilled in Christ's crucifixion under the traditional Christian interpretation",
      "The Gospel accounts describe Jesus' crucifixion and public exposure. Matthew 27:35, Mark 15:24, Luke 23:34 and John 19:23–24 record the division of his garments and casting of lots. Cross-references: 22:14 → John 12:27, Nahum 2:10; 22:15 → John 19:28, Genesis 3:19; 22:16 → Matthew 27:35, Isaiah 53:5; 22:17 → Matthew 27:39, Isaiah 52:14; 22:18 → Matthew 27:35, Mark 15:24. Concordances: 22:14 → joint, melted, wax; 22:15 → potsherd, jaws, cleaveth; 22:16 → inclosed, pierced, dogs; 22:17 → stare, bones, look; 22:18 → vesture, lots, garments."
    ],
    [
      "Psalms", 22, "22:22",
      "The delivered sufferer will declare God's name to his brethren and praise God in the congregation.",
      "Fulfilled",
      "New Testament application to the risen Christ",
      "Hebrews 2:11–12 quotes this verse as the words of Christ concerning those he calls his brethren. Cross-references: 22:22 → Matthew 25:40, John 20:17. Concordances: 22:22 → declare, praise, congregation."
    ],
    [
      "Psalms", 22, "22:27–31",
      "All the ends of the world will remember and turn to the LORD, and future generations will hear of his righteousness.",
      "Partial / ongoing",
      "Being fulfilled through worldwide gospel proclamation; complete scope future",
      "The gospel has spread among the nations, but the universal worship described has not yet been completely realized. Revelation 7:9–10 presents a multinational redeemed multitude. Cross-references: 22:27 → Acts 26:18, Isaiah 29:19; 22:28 → Revelation 11:15, Isaiah 2:2; 22:29 → John 3:36, Isaiah 10:16; 22:30 → Matthew 3:9, Isaiah 53:10; 22:31 → Romans 1:17, Isaiah 44:3. Concordances: 22:27 → kindreds, ends, worship; 22:28 → governor, kingdom, nations; 22:29 → alive, bow, worship; 22:30 → accounted, generation, serve; 22:31 → declare, born, righteousness."
    ],
    [
      "Psalms", 34, "34:20",
      "The bones of the righteous sufferer will be preserved so that none is broken.",
      "Fulfilled",
      "Applied to Christ's crucifixion",
      "John 19:33–36 reports that Jesus' legs were not broken and says this occurred that the Scripture might be fulfilled. The fulfillment may combine Psalm 34 with the Passover-lamb commands of Exodus 12:46 and Numbers 9:12. Cross-references: 34:20 → John 19:36, 1 Samuel 26:24. Concordances: 34:20 → keepeth, bones, broken."
    ],
    [
      "Psalms", 35, "35:19",
      "The righteous sufferer will be hated without a cause.",
      "Fulfilled",
      "Applied by Christ to unjust opposition against him",
      "John 15:25 says the words “They hated me without a cause” were fulfilled in opposition to Jesus. The citation may reflect Psalm 35:19, Psalm 69:4 or both. Cross-references: 35:19 → John 15:25, 1 Samuel 24:11. Concordances: 35:19 → wink, wrongfully, hate."
    ],
    [
      "Psalms", 37, "37:9–11, 22, 28–29, 34, 38",
      "Evildoers will be cut off, while the meek and righteous will inherit the land and dwell securely.",
      "Partial / ongoing",
      "Historically demonstrated with an ultimate kingdom application",
      "The Old Testament repeatedly records judgment upon wicked powers and preservation of a faithful remnant. Matthew 5:5 echoes Psalm 37:11 in Jesus' promise that the meek will inherit the earth. Cross-references: 37:9 → Hebrews 11:16, Numbers 26:65; 37:10 → Hebrews 10:36, 2 Kings 9:25; 37:11 → Matthew 5:5, Isaiah 26:3; 37:22 → Matthew 25:41, Isaiah 57:13; 37:28 → John 5:24, Isaiah 14:20; 37:29 → 2 Peter 3:13, Deuteronomy 30:20; 37:34 → Matthew 24:13, Isaiah 57:13; 37:38 → Matthew 13:30, 2 Chronicles 28:6. Concordances: 37:9 → evildoers, inherit, wait; 37:10 → diligently, consider, while; 37:11 → meek, delight, inherit; 37:22 → inherit, cursed, such; 37:28 → forsaketh, preserved, loveth; 37:29 → inherit, therein, righteous; 37:34 → exalt, inherit, wait; 37:38 → transgressors, destroyed, end."
    ],
    [
      "Psalms", 40, "40:6–8",
      "The obedient servant comes to do God's will in accordance with what is written of him.",
      "Fulfilled",
      "Applied to Christ's incarnation and sacrifice",
      "Hebrews 10:5–10 quotes the passage and applies it to Christ coming to do God's will and offering his body once for all. Hebrews follows the Greek wording “a body hast thou prepared me,” while the KJV Psalm reads “mine ears hast thou opened.”. Cross-references: 40:6 → Matthew 9:13, 1 Samuel 15:22; 40:7 → Luke 24:27, Genesis 3:15; 40:8 → Romans 8:29, Jeremiah 31:33. Concordances: 40:6 → required, didst, desire; 40:7 → volume, lo, book; 40:8 → delight, within, yea."
    ],
    [
      "Psalms", 41, "41:9",
      "A trusted companion who shares bread with the righteous sufferer will betray him.",
      "Fulfilled",
      "Fulfilled through Judas's betrayal of Christ",
      "Jesus quotes the passage in John 13:18 and applies it to Judas Iscariot. Cross-references: 41:9 → Matthew 26:23, Deuteronomy 32:15. Concordances: 41:9 → heel, familiar, trusted."
    ],
    [
      "Psalms", 45, "45:6–7",
      "The divine royal figure possesses an everlasting throne and is anointed above his companions.",
      "Fulfilled",
      "Applied by the New Testament to Christ",
      "Hebrews 1:8–9 directly addresses these words to the Son. Christian interpretation therefore sees their ultimate fulfillment in Christ's everlasting kingship. Cross-references: 45:6 → Luke 1:32, Numbers 24:8; 45:7 → Matthew 7:23, 1 Samuel 16:13. Concordances: 45:6 → sceptre, throne, kingdom; 45:7 → hatest, lovest, fellows."
    ],
    [
      "Psalms", 45, "45:16–17",
      "The royal king will have an enduring line and will be praised among the nations for generations.",
      "Partial / ongoing",
      "Royal and Messianic fulfillment",
      "The Davidic line continued historically, and Christ's name is proclaimed among the nations. The complete universal scope remains ongoing. Cross-references: 45:16 → Matthew 19:29, Isaiah 49:21; 45:17 → Matthew 26:13, Isaiah 59:21. Concordances: 45:16 → instead, mayest, princes; 45:17 → remembered, generations, praise."
    ],
    [
      "Psalms", 50, "50:3–6",
      "God will come openly, summon heaven and earth and judge his covenant people in righteousness.",
      "Future",
      "Historically foreshadowed; ultimately associated with final judgment",
      "God repeatedly judged Israel in history. The universal gathering and open divine judgment are commonly understood as anticipating the final judgment described in the New Testament. Cross-references: 50:3 → Matthew 3:12, Numbers 16:35; 50:4 → John 5:22, Deuteronomy 4:26; 50:5 → Matthew 24:31, Isaiah 13:3; 50:6 → John 5:22, Genesis 18:25. Concordances: 50:3 → tempestuous, silence, devour; 50:4 → heavens, judge, call; 50:5 → saints, gather, sacrifice; 50:6 → selah, declare, heavens."
    ],
    [
      "Psalms", 68, "68:18",
      "The victorious figure ascends on high, leads captivity captive and receives gifts for men.",
      "Fulfilled",
      "Applied to Christ's ascension",
      "Ephesians 4:8–11 applies the passage to Christ's ascension and his giving of ministry gifts to the church. Paul's wording interprets the significance of the Psalm rather than reproducing every word identically. Cross-references: 68:18 → Matthew 9:13, Isaiah 55:7. Concordances: 68:18 → ascended, rebellious, gifts."
    ],
    [
      "Psalms", 69, "69:4",
      "The righteous sufferer will be hated without cause.",
      "Fulfilled",
      "Applied to Christ",
      "John 15:25 applies the words “They hated me without a cause” to opposition against Jesus. Cross-references: 69:4 → John 15:25, Isaiah 53:4. Concordances: 69:4 → wrongfully, hairs, restored."
    ],
    [
      "Psalms", 69, "69:8–9",
      "The righteous sufferer will be alienated from his brethren, consumed by zeal for God's house and bear reproaches directed against God.",
      "Fulfilled",
      "Applied to Christ",
      "John 2:17 applies zeal for God's house to Jesus. Romans 15:3 applies the reproaches of those who reproached God to Christ. Cross-references: 69:8 → Matthew 10:21, Isaiah 50:6; 69:9 → Romans 15:3, 1 Kings 19:10. Concordances: 69:8 → alien, stranger, become; 69:9 → reproaches, reproached, zeal."
    ],
    [
      "Psalms", 69, "69:20–21",
      "The sufferer will be abandoned, given gall for food and vinegar to drink.",
      "Fulfilled",
      "Fulfilled in Christ's crucifixion",
      "Matthew 27:34 records Jesus being offered vinegar or sour wine mingled with gall. John 19:28–30 records Jesus receiving vinegar before his death and connects the event with fulfillment of Scripture. Cross-references: 69:20 → Matthew 26:56, Isaiah 63:5; 69:21 → Matthew 27:34, Jeremiah 8:14. Concordances: 69:20 → comforters, heaviness, pity; 69:21 → vinegar, gall, thirst."
    ],
    [
      "Psalms", 69, "69:22–23",
      "The table of the unresponsive will become a snare, and their eyes will be darkened.",
      "Partial / ongoing",
      "Applied by Paul to judicial hardening",
      "Romans 11:9–10 quotes these verses in explaining the hardening experienced by part of Israel in relation to rejection of the gospel. Cross-references: 69:22 → Romans 11:8, Deuteronomy 28:17; 69:23 → Matthew 13:14, Deuteronomy 28:65. Concordances: 69:22 → trap, welfare, snare; 69:23 → darkened, shake, loins."
    ],
    [
      "Psalms", 69, "69:25",
      "The habitation of the betrayer or wicked enemy will become desolate.",
      "Fulfilled",
      "Applied to Judas Iscariot",
      "Acts 1:16–20 identifies this verse, together with Psalm 109:8, as Scripture fulfilled in Judas's betrayal and death. Cross-references: 69:25 → Matthew 23:38, 1 Kings 9:8. Concordances: 69:25 → habitation, tents, desolate."
    ],
    [
      "Psalms", 69, "69:35–36",
      "God will save Zion, rebuild Judah's cities and establish the inheritance of those who love his name.",
      "Partial / ongoing",
      "Historically fulfilled in restoration; larger scope disputed",
      "The return from Babylon and rebuilding of Jerusalem provide historical fulfillment. Some interpreters also understand a future national or Messianic dimension. Cross-references: 69:35 → Revelation 14:1, 1 Chronicles 16:32; 69:36 → Acts 2:39, Isaiah 44:3. Concordances: 69:35 → possession, zion, build; 69:36 → inherit, therein, seed."
    ],
    [
      "Psalms", 72, "72:1–7",
      "The royal son will judge righteously, defend the poor, bring peace and endure throughout generations.",
      "Partial / ongoing",
      "Partially realized under Solomon; ultimately Messianic",
      "Solomon's reign provides an initial fulfillment through wisdom, justice and peace. The perfect and enduring scope exceeds Solomon and is traditionally applied to Christ. Cross-references: 72:1 → Hebrews 1:8, 2 Samuel 23:3; 72:2 → Revelation 19:11, 2 Samuel 23:3; 72:3 → 2 Corinthians 5:19, Isaiah 32:16–17; 72:4 → Matthew 11:5, Isaiah 9:4; 72:5 → Luke 1:32, 1 Samuel 12:18; 72:6 → 2 Samuel 23:4, Isaiah 5:6; 72:7 → Luke 1:33, Isaiah 2:4. Concordances: 72:1 → judgments, righteousness, give; 72:2 → judge, poor, judgment; 72:3 → hills, mountains, little; 72:4 → oppressor, needy, pieces; 72:5 → endure, moon, generations; 72:6 → mown, showers, grass; 72:7 → flourish, moon, endureth."
    ],
    [
      "Psalms", 72, "72:8–17",
      "The righteous king will rule from sea to sea, receive submission from other kings, deliver the needy and bring blessing to all nations.",
      "Partial / ongoing",
      "Historically foreshadowed; ultimate Messianic fulfillment ongoing and future",
      "Solomon exercised wide influence and received tribute, but the universal and everlasting language is traditionally associated with Christ. The blessing of the nations continues through the gospel. Cross-references: 72:8 → Revelation 11:15, Exodus 23:31; 72:9 → Luke 19:27, Genesis 3:14; 72:10 → Matthew 2:11, Isaiah 42:4; 72:11 → Romans 11:25, Numbers 24:7; 72:12 → Luke 4:18, Isaiah 41:17; 72:13 → Matthew 5:3, Ezekiel 34:16; 72:14 → Matthew 23:30, Genesis 48:16; 72:15 → Matthew 21:9, Isaiah 60:6; 72:16 → Matthew 13:31, Isaiah 2:2; 72:17 → Matthew 1:21, Genesis 12:3. Concordances: 72:8 → ends, dominion, river; 72:9 → lick, bow, dust; 72:10 → seba, presents, tarshish; 72:11 → serve, fall, kings; 72:12 → helper, crieth, needy; 72:13 → needy, spare, souls; 72:14 → deceit, redeem, violence; 72:15 → praised, sheba, daily; 72:16 → handful, flourish, shake; 72:17 → endure, continued, sun."
    ],
    [
      "Psalms", 75, "75:2–10",
      "God will judge uprightly at the appointed time, humble the wicked and exalt the righteous.",
      "Future",
      "Repeatedly demonstrated in history; ultimately future",
      "God's judgments on nations and rulers illustrate the declaration. Its comprehensive realization is associated with final judgment. Cross-references: 75:2 → Acts 17:31, 2 Samuel 23:3; 75:3 → Hebrews 1:3, Genesis 18:25; 75:4 → Daniel 7:20, Zechariah 1:21; 75:5 → Acts 7:51, Exodus 32:9; 75:6 → Jeremiah 48:30, Job 15:26; 75:7 → Luke 1:52, 1 Samuel 15:23; 75:8 → Revelation 14:9, Isaiah 5:22; 75:9 → Jeremiah 25:15, Ezekiel 23:34; 75:10 → Luke 1:69, Jeremiah 48:25. Concordances: 75:2 → uprightly, receive, judge; 75:3 → dissolved, pillars, selah; 75:4 → foolishly, horn, fools; 75:5 → stiff, horn, neck; 75:6 → promotion, west, south; 75:7 → setteth, putteth, judge; 75:8 → mixture, dregs, wring; 75:9 → praises, declare, sing; 75:10 → horns, exalted, righteous."
    ],
    [
      "Psalms", 78, "78:2",
      "The speaker will open his mouth in a parable and utter hidden matters.",
      "Fulfilled",
      "Applied to Christ's parabolic teaching",
      "Matthew 13:34–35 says Jesus' use of parables fulfilled what was spoken by the prophet. Cross-references: 78:2 → Matthew 13:11, Deuteronomy 29:28. Concordances: 78:2 → sayings, dark, utter."
    ],
    [
      "Psalms", 86, "86:9",
      "All nations made by God will come and worship before him and glorify his name.",
      "Partial / ongoing",
      "Being fulfilled among the nations; universal completion remains future",
      "People from many nations worship God through the gospel. Revelation 15:4 echoes the expectation that all nations will come and worship before God. Cross-references: 86:9 → Romans 11:25, Isaiah 2:2. Concordances: 86:9 → glorify, worship, nations."
    ],
    [
      "Psalms", 87, "87:4–6",
      "People from former foreign or hostile nations will be counted as born in Zion.",
      "Partial / ongoing",
      "Prophetic picture of Gentile inclusion; interpretation disputed",
      "The New Testament describes Gentile believers as fellow citizens in God's household in Ephesians 2:11–22 and associates believers with the heavenly Jerusalem in Hebrews 12:22–24. The Psalm's exact national and eschatological application remains debated. Cross-references: 87:4 → Revelation 17:5, 2 Kings 20:17; 87:5 → Matthew 16:18, Isaiah 44:4; 87:6 → Luke 10:20, Isaiah 4:3. Concordances: 87:4 → philistia, rahab, ethiopia; 87:5 → highest, establish, zion; 87:6 → writeth, count, selah."
    ],
    [
      "Psalms", 89, "89:3–4",
      "God's covenant with David will establish David's seed and throne through all generations.",
      "Partial / ongoing",
      "Historically fulfilled in David's dynasty and ultimately in Christ",
      "David's descendants ruled Judah until the exile. Luke 1:32–33 identifies Jesus as David's heir whose kingdom and throne will endure for ever. Cross-references: 89:3 → Matthew 12:18, Judges 2:1; 89:4 → Luke 1:32, 2 Samuel 7:12. Concordances: 89:3 → sworn, chosen, covenant; 89:4 → establish, selah, generations."
    ],
    [
      "Psalms", 89, "89:19–29",
      "David's chosen heir will defeat enemies, be called God's firstborn and possess an enduring seed and throne.",
      "Partial / ongoing",
      "Historically inaugurated; Messianic fulfillment in Christ",
      "David and his dynasty received victory and royal authority. The unique firstborn and everlasting language reaches its ultimate Christian fulfillment in Christ. Cross-references: 89:19 → Luke 1:70, 1 Samuel 16:1; 89:20 → John 3:34, Deuteronomy 17:15; 89:21 → 1 Samuel 16:13, 2 Samuel 7:8; 89:22 → 2 Thessalonians 2:3, 2 Samuel 7:10; 89:23 → Luke 19:14, 2 Samuel 7:9; 89:24 → 2 Corinthians 1:20, Deuteronomy 33:7; 89:25 → Revelation 11:15, 1 Samuel 2:10; 89:26 → Mark 15:34, 2 Samuel 7:14; 89:27 → Romans 8:29, Exodus 4:22; 89:28 → Acts 13:32, 2 Samuel 7:15; 89:29 → Luke 1:32, 2 Samuel 23:5. Concordances: 89:19 → spakest, saidst, exalted; 89:20 → anointed, oil, found; 89:21 → strengthen, arm, established; 89:22 → exact, afflict, enemy; 89:23 → foes, beat, plague; 89:24 → faithfulness, horn, exalted; 89:25 → rivers, right, sea; 89:26 → rock, salvation, cry; 89:27 → higher, firstborn, kings; 89:28 → evermore, fast, mercy; 89:29 → endure, throne, seed."
    ],
    [
      "Psalms", 89, "89:30–37",
      "Disobedient Davidic descendants will be disciplined, but God's covenant mercy and promise to David will not be utterly removed.",
      "Partial / ongoing",
      "Dynastic discipline fulfilled; covenant preserved through Christ",
      "The Davidic kings experience severe discipline, including exile and loss of political rule. The New Testament presents Jesus as the preserved and everlasting Davidic heir. Cross-references: 89:30 → Luke 1:6, 2 Samuel 7:14; 89:31 → Joshua 24:20, 2 Samuel 7:15; 89:32 → 1 Corinthians 11:31, 2 Samuel 7:14; 89:33 → 1 Corinthians 15:25, 1 Samuel 15:29; 89:34 → Matthew 24:35, Leviticus 26:44; 89:35 → 2 Thessalonians 2:13, Numbers 23:19; 89:36 → Luke 1:33, 2 Samuel 3:9; 89:37 → Genesis 9:13, Isaiah 54:9. Concordances: 89:30 → forsake, judgments, walk; 89:31 → statutes, break, commandments; 89:32 → stripes, visit, transgression; 89:33 → faithfulness, lovingkindness, fail; 89:34 → alter, lips, break; 89:35 → holiness, sworn, once; 89:36 → endure, sun, throne; 89:37 → moon, established, selah."
    ],
    [
      "Psalms", 96, "96:10–13",
      "The LORD will come to judge the world with righteousness and truth.",
      "Future",
      "Future in its complete universal scope",
      "Historical judgments anticipate the event, but the comprehensive judgment of the world corresponds with New Testament teaching concerning Christ's return and final judgment. Cross-references: 96:10 → Matthew 3:2, Isaiah 11:3; 96:11 → Luke 2:10, 1 Chronicles 16:32; 96:12 → Isaiah 35:1–2, Psalms 65:12; 96:13 → 1 Thessalonians 4:16, Isaiah 2:4. Concordances: 96:10 → righteously, reigneth, established; 96:11 → roar, fulness, glad; 96:12 → joyful, wood, trees; 96:13 → judge, truth, world."
    ],
    [
      "Psalms", 98, "98:7–9",
      "The LORD will come to judge the earth, the world and its peoples with righteousness.",
      "Future",
      "Future in its complete scope",
      "The passage is commonly understood as anticipating final divine judgment. Cross-references: 98:7 → Isaiah 49:13, Psalms 96:11; 98:8 → Isaiah 55:12, 2 Kings 11:12; 98:9 → Acts 17:31, Isaiah 5:16. Concordances: 98:7 → roar, fulness, therein; 98:8 → clap, floods, joyful; 98:9 → equity, judge, world."
    ],
    [
      "Psalms", 102, "102:13–22",
      "God will arise and have mercy upon Zion, rebuild it and cause nations and kings to fear his glory.",
      "Partial / ongoing",
      "Historically inaugurated; complete scope disputed",
      "The return from Babylon and rebuilding of Jerusalem provide an initial fulfillment. The worldwide gathering and worship described are understood by many as continuing through the gospel or awaiting fuller Messianic fulfillment. Cross-references: 102:13 → Galatians 4:4, Isaiah 14:32; 102:14 → Isaiah 14:1, Jeremiah 29:10; 102:15 → Revelation 11:15, Isaiah 55:5; 102:16 → Isaiah 2:2, Jeremiah 31:4; 102:17 → Deuteronomy 4:29, Isaiah 40:5; 102:18 → 1 Corinthians 10:11, Isaiah 43:7; 102:19 → Hebrews 8:1, 2 Chronicles 16:9; 102:20 → Acts 12:6, Exodus 3:7; 102:21 → 1 Peter 2:9, Exodus 3:16–17; 102:22 → Matthew 24:14, Genesis 49:10. Concordances: 102:13 → favour, arise, zion; 102:14 → pleasure, favour, dust; 102:15 → heathen, kings, glory; 102:16 → appear, zion, build; 102:17 → destitute, regard, despise; 102:18 → created, generation, praise; 102:19 → height, sanctuary, looked; 102:20 → groaning, prisoner, loose; 102:21 → declare, zion, praise; 102:22 → kingdoms, serve, gathered."
    ],
    [
      "Psalms", 109, "109:8",
      "The unfaithful person's office will be taken by another.",
      "Fulfilled",
      "Applied to Judas Iscariot",
      "Acts 1:16–26 cites this verse when Matthias is appointed to take Judas's apostolic office. Cross-references: 109:8 → Matthew 27:5, Acts 1:16. Concordances: 109:8 → office, few, another."
    ],
    [
      "Psalms", 110, "110:1",
      "David's Lord will sit at God's right hand until his enemies are made his footstool.",
      "Partial / ongoing",
      "Christ's enthronement fulfilled; complete defeat of enemies future",
      "Jesus applies the verse to the Messiah in Matthew 22:41–46. Acts 2:34–36 and Hebrews 1:13 apply it to Christ's exaltation. Hebrews 10:12–13 says he waits until his enemies are made his footstool. Cross-references: 110:1 → Matthew 22:42, Zechariah 6:13. Concordances: 110:1 → footstool, sit, enemies."
    ],
    [
      "Psalms", 110, "110:4",
      "The Messianic ruler will be a priest for ever after the order of Melchizedek.",
      "Fulfilled",
      "Fulfilled in Christ's everlasting priesthood",
      "Hebrews 5–7 repeatedly applies this verse to Jesus, whose priesthood is superior to and different from the temporary Levitical order. Cross-references: 110:4 → Hebrews 5:6, Numbers 23:19. Concordances: 110:4 → melchizedek, repent, sworn."
    ],
    [
      "Psalms", 110, "110:5–7",
      "The enthroned ruler will judge rebellious kings and nations.",
      "Future",
      "Historically anticipated; final Messianic judgment future",
      "Christ's victory is inaugurated, but Revelation 19:11–21 portrays the final defeat of hostile rulers and nations. Cross-references: 110:5 → Mark 16:19, Ezekiel 38:18; 110:6 → John 5:22, Genesis 3:15; 110:7 → Matthew 20:22, Isaiah 53:11. Concordances: 110:5 → strike, wrath, kings; 110:6 → wound, bodies, fill; 110:7 → brook, lift, drink."
    ],
    [
      "Psalms", 118, "118:22–23",
      "The stone rejected by the builders will become the head stone of the corner.",
      "Fulfilled",
      "Fulfilled in Christ's rejection and exaltation",
      "Jesus applies the passage to himself in Matthew 21:42. Acts 4:10–11 and 1 Peter 2:4–7 identify Jesus as the rejected stone made the chief cornerstone. Cross-references: 118:22 → Matthew 21:42, Isaiah 28:16; 118:23 → Acts 2:32, Job 5:9. Concordances: 118:22 → builders, refused, corner; 118:23 → marvellous, doing, eyes."
    ],
    [
      "Psalms", 118, "118:26",
      "The coming one who arrives in the LORD's name will be blessed.",
      "Partial / ongoing",
      "Applied to Christ's entry into Jerusalem; possible future application",
      "The crowds use these words at Jesus' triumphal entry in Matthew 21:9, Mark 11:9 and John 12:13. Matthew 23:39 may point to a future acknowledgment of Jesus using the same words. Cross-references: 118:26 → Matthew 21:9, Zechariah 4:7. Concordances: 118:26 → cometh, blessed, name."
    ],
    [
      "Psalms", 132, "132:11–12",
      "God has sworn that a descendant from David's body will sit upon David's throne; obedient descendants will continue upon it.",
      "Partial / ongoing",
      "Fulfilled through Solomon and ultimately through Christ",
      "Solomon is the immediate bodily descendant who occupies David's throne. Acts 2:30–32 says David spoke prophetically of Christ's resurrection and enthronement. Cross-references: 132:11 → Luke 1:32, Numbers 23:19; 132:12 → Luke 1:32, 1 Kings 2:4. Concordances: 132:11 → sworn, body, throne; 132:12 → evermore, testimony, teach."
    ],
    [
      "Psalms", 132, "132:13–18",
      "God will dwell in Zion, bless its provision, clothe its priests, make David's horn flourish and prepare a lamp for his anointed.",
      "Partial / ongoing",
      "Historically inaugurated and traditionally Messianic",
      "The temple and Davidic monarchy provide an initial fulfillment. The enduring horn and anointed ruler are traditionally understood as culminating in Christ. Cross-references: 132:13 → Hebrews 12:22, 1 Kings 11:13; 132:14 → Ephesians 2:22, 1 Kings 9:3; 132:15 → Matthew 5:6, Exodus 23:25; 132:16 → John 16:24, Isaiah 61:10; 132:17 → Luke 1:69, 1 Samuel 2:10; 132:18 → Matthew 28:18, Isaiah 9:6. Concordances: 132:13 → desired, habitation, chosen; 132:14 → desired, here, rest; 132:15 → satisfy, provision, abundantly; 132:16 → clothe, aloud, shout; 132:17 → bud, lamp, horn; 132:18 → flourish, clothe, crown."
    ],
    [
      "Psalms", 138, "138:4–5",
      "The kings of the earth will praise God when they hear his words and recognize his glory.",
      "Partial / ongoing",
      "Partially fulfilled; universal completion future",
      "Some rulers have acknowledged the God of Scripture, and the gospel has reached many nations. The comprehensive response of all earthly rulers has not yet occurred. Cross-references: 138:4 → Revelation 11:15, Isaiah 49:23; 138:5 → Matthew 21:5, Isaiah 52:7. Concordances: 138:4 → praise, kings, mouth; 138:5 → sing, ways, yea."
    ],
    [
      "Psalms", 149, "149:5–9",
      "God's saints will participate in executing written judgment upon nations and kings.",
      "Disputed",
      "Historical or eschatological fulfillment disputed",
      "The passage may refer to Israel's covenant warfare, to the final vindication of God's people or to both. Revelation 2:26–27 and 20:4 portray saints sharing in Christ's rule and judgment. Cross-references: 149:5 → 1 Peter 1:8, Daniel 7:22; 149:6 → Revelation 1:16, Daniel 4:37; 149:7 → Revelation 19:11, Numbers 31:2; 149:8 → Joshua 10:23, Judges 1:6; 149:9 → Revelation 3:21, Deuteronomy 7:1. Concordances: 149:5 → beds, aloud, joyful; 149:6 → edged, praises, sword; 149:7 → punishments, execute, vengeance; 149:8 → fetters, nobles, chains; 149:9 → execute, saints, honour."
    ],
    [
      "Ecclesiastes", 3, "3:17",
      "God will judge both the righteous and the wicked at the appointed time.",
      "Future",
      "Historically demonstrated; final fulfillment future",
      "Temporal judgments occur throughout history, but the comprehensive judgment of the righteous and wicked corresponds with the future judgment taught in Matthew 25:31–46 and Revelation 20:11–15. Cross-references: 3:17 → Matthew 16:27, Genesis 18:25. Concordances: 3:17 → purpose, judge, righteous."
    ],
    [
      "Ecclesiastes", 11, "11:9",
      "A young person may rejoice in youth but will be brought into judgment by God for every chosen course.",
      "Future",
      "Individual accountability culminating in divine judgment",
      "The warning is consistent with Hebrews 9:27 and other New Testament passages teaching that human beings must give account to God. Cross-references: 11:9 → Acts 17:30, Joshua 7:21. Concordances: 11:9 → cheer, youth, rejoice."
    ],
    [
      "Ecclesiastes", 12, "12:7",
      "At death the body will return to dust and the spirit will return to God who gave it.",
      "Ongoing",
      "Fulfilled continually in human death",
      "The statement describes the continuing human condition after the fall. Physical bodies return to the earth while life returns to God's authority. Cross-references: 12:7 → Hebrews 12:23, Genesis 3:19. Concordances: 12:7 → dust, return, gave."
    ],
    [
      "Ecclesiastes", 12, "12:13–14",
      "God will bring every work and every secret thing into judgment, whether good or evil.",
      "Future",
      "Final and complete fulfillment future",
      "The New Testament similarly teaches universal accountability in Romans 2:16, 2 Corinthians 5:10 and Revelation 20:11–15. Cross-references: 12:13 → Luke 1:50, Genesis 22:12; 12:14 → Matthew 10:26, Psalms 96:13. Concordances: 12:13 → conclusion, duty, matter; 12:14 → secret, whether, judgment."
    ]
  ];
  /*
   * Add the prophecy rows to the existing table data.
   */
  data.push(...pack4Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order through Song of Solomon.
   */
  const pack4BookOrder = [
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
    "Song of Solomon"
  ];
  const pack4ChapterCounts = {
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
    "Song of Solomon": 8
  };
  const newPack4Books = [
    "Job",
    "Psalms",
    "Proverbs",
    "Ecclesiastes",
    "Song of Solomon"
  ];
  /*
   * Add a chapter row wherever no explicit prophecy entry exists.
   */
  newPack4Books.forEach(book => {
    for (
      let chapter = 1;
      chapter <= pack4ChapterCounts[book];
      chapter++
    ) {
      const chapterHasEntry = data.some(row =>
        row.book === book &&
        Number(row.chapter) === chapter
      );
      if (!chapterHasEntry) {
        let explanation =
          "No new explicit divine prediction, covenant forecast " +
          "or prophetic blessing is catalogued in this chapter " +
          "under the stated method.";
        if (book === "Psalms") {
          explanation =
            "This chapter may contain prayer, praise, lament, " +
            "imprecation or poetic expectation, but no separate " +
            "explicit prediction is catalogued under the stated method.";
        }
        if (book === "Proverbs") {
          explanation =
            "This chapter contains wisdom maxims and descriptions " +
            "of normal moral consequences rather than a formal " +
            "predictive oracle under the stated method.";
        }
        if (book === "Song of Solomon") {
          explanation =
            "This chapter contains love poetry rather than a new " +
            "explicit predictive oracle. Allegorical interpretations " +
            "are not classified as direct prophecy here.";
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
   * Add styling for the Future category.
   */
  if (!document.getElementById("pack4FutureStyle")) {
    const futureStyle = document.createElement("style");
    futureStyle.id = "pack4FutureStyle";
    futureStyle.textContent = `
      .badge.future {
        color: #7c2d12;
        background: #ffedd5;
      }
    `;
    document.head.appendChild(futureStyle);
  }
  /*
   * Extend the badge function to recognize Future.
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
   * Rebuild the status category filter, including Future.
   */
  const previousSelectedCategory = categoryFilter.value;
  const pack4CategoryOrder = [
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
  pack4CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previousSelectedCategory &&
    pack4CategoryOrder.includes(previousSelectedCategory)
  ) {
    categoryFilter.value = previousSelectedCategory;
  }
  /*
   * Replace the Pack 3 Book filter.
   * Cloning removes its previous change listener.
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
    pack4BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (pack4BookOrder.includes(previouslySelectedBook)) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild the Chapter filter according to the selected book.
   */
  function rebuildPack4ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack4ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack4ChapterCounts));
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
  rebuildPack4ChapterFilter();
  /*
   * Canonical sorting through Song of Solomon.
   */
  compareRows = function(a, b) {
    const bookA = pack4BookOrder.indexOf(a.book);
    const bookB = pack4BookOrder.indexOf(b.book);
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
   * Filtering through Song of Solomon.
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
      rebuildPack4ChapterFilter();
      renderTable();
    }
  );
  /*
   * Ensure Reset includes the Pack 4 Book filter.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack4ChapterFilter();
    renderTable();
  });
  /*
   * Replace the Pack 3 CSV button so that only one download
   * is generated.
   */
  const currentExportButton =
    document.getElementById("exportButton");
  const replacementExportButton =
    currentExportButton.cloneNode(true);
  currentExportButton.parentNode.replaceChild(
    replacementExportButton,
    currentExportButton
  );
  function pack4CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack4CSV() {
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
          row.map(pack4CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-song-of-solomon.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack4CSV
  );
  /*
   * Update page title and subtitle.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Song of Solomon",
    "Books 1–22: Genesis through Song of Solomon — " +
      "book-by-book and chapter-by-chapter"
  );
  renderTable();
})();
