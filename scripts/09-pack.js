
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 9: Acts through Philemon
   *
   * Requires:
   *   Base Genesis file
   *   Data Packs 2–8
   *
   * Closely related verses are grouped into prophetic units.
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 9 requires the Genesis–John tracker " +
      "with Packs 2–8 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack9Loaded === "true") {
    console.warn("Prophecy Data Pack 9 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack9Loaded = "true";
  const pack9Rows = [
    [
      "Acts", 1, "1:4–5",
      "The disciples will soon be baptized with the Holy Ghost.",
      "Fulfilled",
      "Fulfilled at Pentecost",
      "The Holy Ghost came upon the disciples in Acts 2. Cross-references: 1:4 → Numbers 9:22, Matthew 10:20; 1:5 → Joel 2:28, Matthew 3:11. Concordances: 1:4 → assembled, promise, wait; 1:5 → hence, truly, baptized."
    ],
    [
      "Acts", 1, "1:8",
      "The disciples will receive power from the Holy Ghost and become Christ's witnesses in Jerusalem, Judaea, Samaria and the uttermost part of the earth.",
      "Partial / ongoing",
      "Geographic sequence fulfilled; worldwide witness ongoing",
      "Acts records witness expanding from Jerusalem to Judaea, Samaria and the Gentile world. Worldwide gospel proclamation continues. Cross-references: 1:8 → Psalms 22:27, Matthew 24:14. Concordances: 1:8 → uttermost, judaea, witnesses."
    ],
    [
      "Acts", 1, "1:9–11",
      "Jesus will return from heaven in a manner corresponding to his visible ascension.",
      "Future",
      "Future return",
      "Jesus ascended visibly into heaven. His promised visible return remains future. Cross-references: 1:9 → Psalms 68:18, Mark 16:19; 1:10 → 2 Kings 2:11, Revelation 3:4; 1:11 → Daniel 7:13, Matthew 16:27. Concordances: 1:9 → beheld, cloud, received; 1:10 → stedfastly, apparel, white; 1:11 → gazing, galilee, manner."
    ],
    [
      "Acts", 1, "1:16–20",
      "Scriptures concerning Judas's betrayal, desolate habitation and replacement in office are identified as requiring fulfillment.",
      "Fulfilled",
      "Fulfilled through Judas's death and Matthias's appointment",
      "Acts applies Psalm 69:25 and Psalm 109:8 to Judas. Matthias was selected to take his apostolic office. Cross-references: 1:16 → 2 Samuel 23:2, Matthew 26:54; 1:17 → John 6:70, Ephesians 4:11; 1:18 → Joshua 7:21, Matthew 25:15; 1:19 → 2 Samuel 2:16, Matthew 28:15; 1:20 → Psalms 69:25, Luke 20:42. Concordances: 1:16 → needs, guide, scripture; 1:17 → ministry, obtained, numbered; 1:18 → headlong, gushed, purchased; 1:19 → aceldama, dwellers, proper; 1:20 → bishoprick, psalms, habitation."
    ],
    [
      "Acts", 2, "2:16–18",
      "Joel's prophecy of the Spirit being poured upon sons, daughters, servants, young and old begins to be fulfilled.",
      "Partial / ongoing",
      "Fulfillment inaugurated at Pentecost",
      "Peter explicitly identifies Pentecost as “that which was spoken by the prophet Joel.” The Spirit continues to be given in the new-covenant era. Cross-references: 2:16 → Joel 2:28, Acts 1:5; 2:17 → Genesis 49:1, Luke 3:6; 2:18 → Galatians 3:28, 1 Corinthians 7:21. Concordances: 2:16 → joel, prophet, spoken; 2:17 → dreams, visions, dream; 2:18 → handmaidens, pour, prophesy."
    ],
    [
      "Acts", 2, "2:19–21",
      "Cosmic signs will precede the great day of the Lord, and everyone calling upon the Lord will be saved.",
      "Partial / ongoing",
      "Salvation promise ongoing; complete cosmic signs future",
      "The gospel presently offers salvation to everyone who calls upon the Lord. The complete day-of-the-Lord signs remain future under the usual interpretation. Cross-references: 2:19 → Joel 2:30, Zephaniah 1:14; 2:20 → Isaiah 2:12, Matthew 24:29; 2:21 → Joel 2:32, Matthew 28:19. Concordances: 2:19 → vapour, beneath, smoke; 2:20 → notable, moon, darkness; 2:21 → saved, whosoever, call."
    ],
    [
      "Acts", 2, "2:25–32",
      "Psalm 16 foretold that God's Holy One would not remain in hell or experience bodily corruption.",
      "Fulfilled",
      "Fulfilled in Christ's resurrection",
      "Peter explains that David died and saw corruption but spoke prophetically of Christ, whom God raised. Cross-references: 2:25 → Psalms 16:8, John 16:32; 2:26 → Psalms 16:9, Psalms 22:22; 2:27 → Job 19:25, Matthew 11:23; 2:28 → Psalms 16:11, John 11:25; 2:29 → 1 Kings 2:10, Hebrews 7:4; 2:30 → 2 Samuel 7:11, Matthew 22:43; 2:31 → Psalms 16:10, 1 Peter 1:11; 2:32 → Luke 24:46, John 15:27. Concordances: 2:25 → foresaw, always, speaketh; 2:26 → glad, hope, tongue; 2:27 → corruption, hell, suffer; 2:28 → countenance, joy, ways; 2:29 → patriarch, freely, sepulchre; 2:30 → sworn, knowing, oath; 2:31 → corruption, resurrection, hell; 2:32 → witnesses, whereof, raised."
    ],
    [
      "Acts", 2, "2:30–36",
      "David's promised descendant has been raised and exalted to God's right hand as both Lord and Christ.",
      "Fulfilled",
      "Fulfilled in Christ's resurrection and exaltation",
      "Peter applies the Davidic covenant and Psalm 110:1 to Jesus. Cross-references: 2:30 → 2 Samuel 7:11, Matthew 22:43; 2:31 → Psalms 16:10, 1 Peter 1:11; 2:32 → Luke 24:46, John 15:27; 2:33 → Psalms 89:19, Matthew 28:18; 2:34 → Psalms 110:1, Matthew 22:42; 2:35 → Genesis 3:15, Luke 19:27; 2:36 → Psalms 2:1, Matthew 28:18. Concordances: 2:30 → sworn, knowing, oath; 2:31 → corruption, resurrection, hell; 2:32 → witnesses, whereof, raised; 2:33 → promise, shed, exalted; 2:34 → ascended, sit, heavens; 2:35 → foes, footstool, until; 2:36 → assuredly, crucified, same."
    ],
    [
      "Acts", 2, "2:34–35",
      "The exalted Messiah will remain at God's right hand until his enemies are made his footstool.",
      "Partial / ongoing",
      "Enthronement fulfilled; complete subjection future",
      "Christ is exalted at God's right hand. 1 Corinthians 15:25–26 says he reigns until every enemy, including death, is defeated. Cross-references: 2:34 → Psalms 110:1, Matthew 22:42; 2:35 → Genesis 3:15, Luke 19:27. Concordances: 2:34 → ascended, sit, heavens; 2:35 → foes, footstool, until."
    ],
    [
      "Acts", 2, "2:38–39",
      "Repentant believers are promised forgiveness and the gift of the Holy Ghost, with the promise extending to those whom God calls.",
      "Ongoing",
      "Fulfilled throughout the gospel era",
      "Acts records Jews, Samaritans and Gentiles receiving salvation and the Holy Ghost. Cross-references: 2:38 → Isaiah 32:15, Matthew 3:2; 2:39 → Genesis 17:7, Romans 8:30. Concordances: 2:38 → remission, repent, baptized; 2:39 → promise, afar, call."
    ],
    [
      "Acts", 3, "3:18",
      "The prophets' predictions that Christ would suffer have been fulfilled.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "Jesus suffered and died as foretold in passages such as Isaiah 53 and Psalm 22. Cross-references: 3:18 → Genesis 3:15, Luke 24:26. Concordances: 3:18 → fulfilled, suffer, shewed."
    ],
    [
      "Acts", 3, "3:19–21",
      "Times of refreshing and the restitution of all things will accompany God's final purpose through Christ.",
      "Future",
      "Salvation inaugurated; complete restoration future",
      "Repentance presently brings forgiveness and spiritual refreshment. The restoration of all things is generally associated with Christ's return. Cross-references: 3:19 → Deuteronomy 4:29, Matthew 13:15; 3:20 → Matthew 16:27, Mark 13:26; 3:21 → Isaiah 1:26, Matthew 17:11. Concordances: 3:19 → refreshing, blotted, converted; 3:20 → preached, send, christ; 3:21 → restitution, since, must."
    ],
    [
      "Acts", 3, "3:22–23",
      "The Prophet like Moses must be heard, and those refusing him will be cut off.",
      "Fulfilled",
      "Prophet fulfilled in Christ; final warning ongoing",
      "Peter applies Deuteronomy 18:15–19 to Jesus. Final judgment upon those rejecting him remains future. Cross-references: 3:22 → Deuteronomy 18:15, Luke 13:33; 3:23 → Deuteronomy 18:19, Mark 16:16. Concordances: 3:22 → truly, raise, whatsoever; 3:23 → destroyed, prophet, soul."
    ],
    [
      "Acts", 3, "3:24–26",
      "The prophets and Abrahamic covenant anticipated blessing through the Messiah turning people from sin.",
      "Partial / ongoing",
      "Fulfilled in Christ and continuing through the gospel",
      "God sent the risen Christ's saving message first to Israel, and Abrahamic blessing continues among the nations. Cross-references: 3:24 → Jeremiah 15:1, Luke 24:27; 3:25 → Genesis 12:3, Matthew 3:9; 3:26 → Psalms 72:17, Matthew 1:21. Concordances: 3:24 → foretold, follow, likewise; 3:25 → kindreds, prophets, abraham; 3:26 → turning, iniquities, raised."
    ],
    [
      "Acts", 4, "4:25–28",
      "Psalm 2's prophecy of rulers and nations gathering against the Lord's Anointed is fulfilled in opposition to Jesus.",
      "Fulfilled",
      "Explicitly identified as fulfilled",
      "The believers apply Psalm 2 to Herod, Pontius Pilate, Gentiles and people of Israel opposing Jesus. Cross-references: 4:25 → Psalms 2:1, Acts 1:16; 4:26 → Psalms 2:2, Luke 4:18; 4:27 → Psalms 2:2, Matthew 2:13; 4:28 → Isaiah 5:19, Matthew 26:24. Concordances: 4:25 → imagine, rage, vain; 4:26 → rulers, gathered, kings; 4:27 → pontius, herod, pilate; 4:28 → determined, counsel, whatsoever."
    ],
    [
      "Acts", 5, "5:9–10",
      "Peter announces that those who buried Ananias will immediately carry Sapphira out as well.",
      "Fulfilled",
      "Fulfilled immediately",
      "Sapphira fell dead and was buried beside her husband. Cross-references: 5:9 → Numbers 14:22, Romans 10:15; 5:10 → Acts 5:5, 2 Kings 5:27. Concordances: 5:9 → agreed, tempt, carry; 5:10 → carrying, yielded, straightway."
    ],
    [
      "Acts", 7, "7:6–7",
      "Abraham's descendants would live in a foreign land, suffer bondage and afterward come out to serve God.",
      "Restatement",
      "Fulfilled in the Exodus",
      "Stephen recounts the fulfillment of Genesis 15:13–14 through Israel's bondage and deliverance from Egypt. Cross-references: 7:6 → Genesis 15:13, Galatians 3:17; 7:7 → Genesis 15:14, Exodus 3:12. Concordances: 7:6 → entreat, sojourn, bondage; 7:7 → bondage, nation, judge."
    ],
    [
      "Acts", 7, "7:37",
      "Moses foretold that God would raise a Prophet like him from among Israel.",
      "Fulfilled",
      "Applied to Christ",
      "Stephen applies Deuteronomy 18:15 to Jesus. Cross-references: 7:37 → Deuteronomy 18:15, Matthew 17:3. Concordances: 7:37 → raise, prophet, hear."
    ],
    [
      "Acts", 9, "9:15–16",
      "Saul will carry Christ's name before Gentiles, kings and Israel and will suffer greatly for Christ.",
      "Fulfilled",
      "Fulfilled through Paul's ministry",
      "Acts records Paul's witness throughout the Gentile world, before rulers and to Jewish communities, together with extensive suffering. Cross-references: 9:15 → Jeremiah 1:5, Matthew 10:18; 9:16 → Isaiah 33:1, Matthew 5:11. Concordances: 9:15 → vessel, chosen, gentiles; 9:16 → suffer, must, sake."
    ],
    [
      "Acts", 11, "11:13–14",
      "Cornelius is told that Peter will speak words by which he and his household may be saved.",
      "Fulfilled",
      "Fulfilled",
      "Peter preached Christ, and Cornelius's household believed and received the Holy Ghost. Cross-references: 11:13 → Hebrews 1:14, Acts 9:43; 11:14 → Genesis 17:7, Mark 16:16. Concordances: 11:13 → surname, joppa, simon; 11:14 → whereby, saved, tell."
    ],
    [
      "Acts", 11, "11:27–30",
      "Agabus foretells a great famine throughout the Roman world.",
      "Fulfilled",
      "Fulfilled during Claudius's reign",
      "Acts says the famine came to pass in the days of Claudius Caesar, prompting relief for Judaean believers. Cross-references: 11:27 → Matthew 23:34, Ephesians 4:11; 11:28 → Genesis 41:30, Matthew 24:14; 11:29 → Ezra 2:69, Matthew 25:17; 11:30 → James 5:14, 1 Peter 5:1. Concordances: 11:27 → antioch, prophets, jerusalem; 11:28 → agabus, signified, claudius; 11:29 → relief, ability, determined; 11:30 → barnabas, elders, saul."
    ],
    [
      "Acts", 13, "13:6–12",
      "Elymas will become temporarily blind because he opposed the gospel.",
      "Fulfilled",
      "Fulfilled immediately",
      "A mist and darkness fell upon Elymas, and he sought someone to lead him by the hand. Cross-references: 13:6 → 1 Kings 22:22, Matthew 7:15; 13:7 → Hosea 14:9, 1 Thessalonians 5:21; 13:8 → 1 Kings 22:24, John 1:41; 13:9 → Micah 3:8, Luke 20:17; 13:10 → Genesis 3:15, Matthew 3:7; 13:11 → Exodus 9:3, John 9:39; 13:12 → Matthew 7:28, Luke 4:22. Concordances: 13:6 → barjesus, paphos, sorcerer; 13:7 → sergius, paulus, deputy; 13:8 → elymas, sorcerer, deputy; 13:9 → ghost, filled, paul; 13:10 → subtilty, pervert, mischief; 13:11 → mist, seeking, season; 13:12 → deputy, astonished, doctrine."
    ],
    [
      "Acts", 13, "13:32–37",
      "The promises to Israel concerning God's Son and the Holy One not seeing corruption are fulfilled in Jesus' resurrection.",
      "Fulfilled",
      "Fulfilled",
      "Paul applies Psalm 2:7, Isaiah 55:3 and Psalm 16:10 to Christ's resurrection. Cross-references: 13:32 → Genesis 3:15, Luke 1:19; 13:33 → Psalms 2:7, Hebrews 1:5; 13:34 → 2 Samuel 7:14, Romans 6:9; 13:35 → Psalms 16:10, Luke 2:26; 13:36 → Genesis 3:19, Matthew 25:16; 13:37 → Acts 2:24, Acts 13:30. Concordances: 13:32 → tidings, promise, glad; 13:33 → psalm, begotten, fulfilled; 13:34 → corruption, sure, mercies; 13:35 → psalm, corruption, suffer; 13:36 → corruption, served, sleep; 13:37 → corruption, raised, saw."
    ],
    [
      "Acts", 13, "13:40–41",
      "Habakkuk's warning of an unbelievable divine work is applied to those who might reject the gospel.",
      "Conditional",
      "Ongoing warning",
      "Paul warns his hearers not to repeat the unbelief condemned in Habakkuk 1:5. Cross-references: 13:40 → Isaiah 29:14, Matthew 3:9; 13:41 → Isaiah 5:24, Matthew 21:41. Concordances: 13:40 → beware, prophets, lest; 13:41 → despisers, wonder, declare."
    ],
    [
      "Acts", 13, "13:46–48",
      "Isaiah's servant prophecy concerning light and salvation to the ends of the earth is applied to the Gentile mission.",
      "Partial / ongoing",
      "Fulfilled and continuing",
      "Gentiles received the gospel, and Christian witness continues throughout the world. Cross-references: 13:46 → Exodus 32:9, Matthew 21:43; 13:47 → Psalms 22:27, Matthew 28:19; 13:48 → Psalms 138:2, Matthew 28:16. Concordances: 13:46 → unworthy, bold, necessary; 13:47 → ends, shouldest, gentiles; 13:48 → ordained, eternal, glorified."
    ],
    [
      "Acts", 14, "14:22",
      "Christians must enter God's kingdom through much tribulation.",
      "Ongoing",
      "Fulfilled repeatedly and continuing",
      "The apostles and later Christians experienced persecution while persevering toward the final kingdom. Cross-references: 14:22 → Isaiah 35:3, Matthew 10:21. Concordances: 14:22 → confirming, exhorting, tribulation."
    ],
    [
      "Acts", 15, "15:13–18",
      "Amos's prophecy concerning the restored tabernacle of David and the seeking Gentiles is fulfilled in Gentile inclusion.",
      "Partial / ongoing",
      "Fulfillment inaugurated through the Gentile mission",
      "James applies Amos 9:11–12 to God's calling of a people from among the Gentiles. Cross-references: 15:13 → Mark 15:40, 1 Corinthians 14:30; 15:14 → Isaiah 43:21, Luke 1:68; 15:15 → Romans 15:8, Acts 13:47; 15:16 → 2 Samuel 7:11, Matthew 1:20; 15:17 → Genesis 22:18, Numbers 24:23; 15:18 → Numbers 23:19, Matthew 13:35. Concordances: 15:13 → james, held, hearken; 15:14 → visit, declared, simeon; 15:15 → agree, prophets, written; 15:16 → ruins, fallen, build; 15:17 → residue, doeth, gentiles; 15:18 → beginning, known, works."
    ],
    [
      "Acts", 16, "16:30–34",
      "The jailer is promised salvation through faith in the Lord Jesus, with the gospel also presented to his household.",
      "Conditional",
      "Conditional and fulfilled",
      "The jailer and his household heard the word, believed and were baptized. Cross-references: 16:30 → Isaiah 58:6, Matthew 3:8; 16:31 → Genesis 17:7, Mark 16:16; 16:32 → Mark 16:15, Romans 1:16; 16:33 → Isaiah 11:6, Matthew 25:35; 16:34 → Isaiah 12:1, 1 Peter 1:6. Concordances: 16:30 → sirs, saved, must; 16:31 → saved, believe, christ; 16:32 → spake, word, house; 16:33 → stripes, straightway, washed; 16:34 → believing, rejoiced, meat."
    ],
    [
      "Acts", 17, "17:30–31",
      "God has appointed a day when he will judge the world in righteousness through the risen Christ.",
      "Future",
      "Final fulfillment future",
      "Christ's resurrection guarantees the coming universal judgment. Cross-references: 17:30 → Isaiah 21:12, Matthew 3:2; 17:31 → Psalms 96:13, Matthew 25:31. Concordances: 17:30 → winked, commandeth, ignorance; 17:31 → assurance, ordained, whereof."
    ],
    [
      "Acts", 18, "18:9–11",
      "God assures Paul that no opponent in Corinth will successfully harm him because God has many people in the city.",
      "Fulfilled",
      "Fulfilled during Paul's Corinthian ministry",
      "Paul remained there for eighteen months. Although opponents brought him before Gallio, their action did not remove or injure him. Cross-references: 18:9 → Jeremiah 1:17, 2 Corinthians 12:1; 18:10 → Joshua 1:5, Matthew 1:23; 18:11 → Acts 20:31, Acts 14:3. Concordances: 18:9 → vision, paul, hold; 18:10 → hurt, much, set; 18:11 → teaching, continued, months."
    ],
    [
      "Acts", 20, "20:22–24",
      "The Holy Ghost testifies that bonds and afflictions await Paul in Jerusalem and other cities.",
      "Fulfilled",
      "Fulfilled",
      "Paul was arrested in Jerusalem, imprisoned and repeatedly tried before authorities. Cross-references: 20:22 → Luke 12:50, James 4:14; 20:23 → John 16:33, 1 Thessalonians 3:3; 20:24 → 1 Chronicles 11:18, Luke 2:10. Concordances: 20:22 → befall, knowing, bound; 20:23 → witnesseth, afflictions, bonds; 20:24 → dear, finish, move."
    ],
    [
      "Acts", 20, "20:25, 38",
      "Paul says that the Ephesian elders will see his face no more.",
      "Disputed",
      "Apparently fulfilled; later travel reconstruction disputed",
      "Acts records no further meeting. Some reconstructions of Paul's later ministry allow another visit to the region, so the statement's precise scope is debated. Cross-references: 20:25 → Matthew 4:17, Luke 9:60; 20:38 → 1 Corinthians 16:11, Acts 20:25. Concordances: 20:25 → preaching, gone, kingdom; 20:38 → sorrowing, accompanied, ship."
    ],
    [
      "Acts", 20, "20:29–31",
      "After Paul's departure, destructive teachers will arise from outside and within the church.",
      "Fulfilled",
      "Fulfilled in the apostolic era and continuing",
      "The Pastoral Epistles and Revelation 2 show continuing conflict with false teaching in and around Ephesus. Cross-references: 20:29 → Jeremiah 13:20, Matthew 7:15; 20:30 → Proverbs 19:1, Matthew 26:21; 20:31 → Ezekiel 3:17, Matthew 3:7. Concordances: 20:29 → sparing, wolves, departing; 20:30 → selves, perverse, speaking; 20:31 → warn, space, ceased."
    ],
    [
      "Acts", 21, "21:4",
      "Disciples at Tyre speak through the Spirit concerning Paul's journey to Jerusalem.",
      "Disputed",
      "Warning or prohibition disputed",
      "Some understand their words as a Spirit-given warning interpreted by the disciples as a prohibition; others view them as a direct command Paul should have obeyed. Cross-references: 21:4 → Matthew 10:11, 2 Timothy 1:17. Concordances: 21:4 → finding, tarried, paul."
    ],
    [
      "Acts", 21, "21:10–14",
      "Agabus foretells that the Jews will bind Paul in Jerusalem and deliver him into Gentile hands.",
      "Fulfilled",
      "Fulfilled broadly",
      "Paul was seized through Jewish opposition and placed under Roman custody. Cross-references: 21:10 → Acts 11:28, Acts 21:4; 21:11 → 1 Samuel 15:27, Matthew 20:18; 21:12 → Matthew 16:21, Acts 20:22; 21:13 → Isaiah 3:15, Romans 8:35; 21:14 → Genesis 43:14, Matthew 6:10. Concordances: 21:10 → agabus, tarried, judaea; 21:11 → owneth, girdle, bind; 21:12 → besought, both, heard; 21:13 → mean, weep, ready; 21:14 → persuaded, ceased, would."
    ],
    [
      "Acts", 22, "22:14–15",
      "Paul will see the Just One, hear his voice and become a witness to all people.",
      "Fulfilled",
      "Fulfilled through Paul's ministry",
      "Paul testified concerning Christ throughout the eastern Roman Empire and before rulers. Cross-references: 22:14 → Jeremiah 1:5, 1 Corinthians 15:3; 22:15 → Luke 24:47, John 15:27. Concordances: 22:14 → shouldest, just, chosen; 22:15 → witness, seen, heard."
    ],
    [
      "Acts", 23, "23:11",
      "Paul must bear witness to Christ in Rome as he did in Jerusalem.",
      "Fulfilled",
      "Fulfilled",
      "Paul arrived in Rome and proclaimed God's kingdom and Jesus Christ. Cross-references: 23:11 → Isaiah 41:10, Matthew 28:20. Concordances: 23:11 → rome, cheer, testified."
    ],
    [
      "Acts", 24, "24:14–15",
      "There will be a resurrection of both the just and the unjust.",
      "Future",
      "Future bodily resurrection",
      "The universal resurrection remains future. Cross-references: 24:14 → Amos 8:14, Matthew 10:32; 24:15 → Job 19:25, Matthew 22:31. Concordances: 24:14 → heresy, believing, confess; 24:15 → allow, unjust, resurrection."
    ],
    [
      "Acts", 26, "26:16–18",
      "Paul is appointed to witness to Jews and Gentiles, opening eyes and turning people from darkness to light.",
      "Fulfilled",
      "Fulfilled and continuing through Paul's writings",
      "Paul preached throughout the Gentile world and established churches. His writings continue to bear witness. Cross-references: 26:16 → Ezekiel 2:1, Colossians 1:23; 26:17 → Jeremiah 1:8, Romans 11:13; 26:18 → Isaiah 9:2, Matthew 4:16. Concordances: 26:16 → purpose, appear, appeared; 26:17 → delivering, gentiles, send; 26:18 → forgiveness, satan, sanctified."
    ],
    [
      "Acts", 26, "26:22–23",
      "Moses and the prophets foretold that Christ would suffer, rise first from the dead and proclaim light to Jews and Gentiles.",
      "Fulfilled",
      "Fulfilled in Christ and the gospel",
      "Jesus suffered and rose, and the apostolic message went to Israel and the nations. Cross-references: 26:22 → 1 Samuel 7:12, Luke 24:27; 26:23 → Genesis 3:15, Luke 2:32. Concordances: 26:22 → witnessing, obtained, continue; 26:23 → suffer, gentiles, rise."
    ],
    [
      "Acts", 27, "27:21–26",
      "An angel assures Paul that everyone sailing with him will survive, although the ship will be lost and they must land upon an island.",
      "Fulfilled",
      "Fulfilled exactly",
      "The ship was destroyed, all 276 people reached land safely and the island was identified as Melita. Cross-references: 27:21 → Genesis 42:22, Psalms 107:5; 27:22 → Isaiah 43:1, 2 Corinthians 1:4; 27:23 → Exodus 19:5, 1 Corinthians 6:20; 27:24 → Genesis 12:2, Matthew 10:18; 27:25 → Numbers 23:19, Luke 1:45; 27:26 → Acts 27:17, Acts 27:29. Concordances: 27:21 → abstinence, crete, sirs; 27:22 → loss, cheer, exhort; 27:23 → serve, angel, whose; 27:24 → sail, caesar, must; 27:25 → sirs, cheer, believe; 27:26 → island, howbeit, must."
    ],
    [
      "Acts", 27, "27:30–32",
      "Unless the sailors remain in the ship, the others cannot be saved from the storm.",
      "Conditional",
      "Condition obeyed",
      "The soldiers cut away the boat, causing the sailors to remain and assist during the shipwreck. Cross-references: 27:30 → Acts 27:32, Acts 27:16; 27:31 → Jeremiah 29:11, Luke 1:34; 27:32 → Luke 16:8, Philippians 3:7. Concordances: 27:30 → foreship, shipmen, anchors; 27:31 → centurion, soldiers, ship; 27:32 → boat, ropes, soldiers."
    ],
    [
      "Acts", 27, "27:33–37",
      "Paul assures the passengers that none of them will lose a hair from the head.",
      "Fulfilled",
      "Fulfilled",
      "Every person aboard escaped safely to land. Cross-references: 27:33 → Esther 4:16, Matthew 15:32; 27:34 → 1 Kings 1:52, Luke 21:18; 27:35 → 1 Samuel 9:13, Romans 1:16; 27:36 → Psalms 27:14, 2 Corinthians 1:4; 27:37 → 1 Peter 3:20, Romans 13:1. Concordances: 27:33 → fasting, fourteenth, continued; 27:34 → health, hair, some; 27:35 → thanks, presence, began; 27:36 → cheer, some, meat; 27:37 → sixteen, ship, souls."
    ],
    [
      "Acts", 28, "28:25–27",
      "Isaiah's prophecy of hearing without understanding and seeing without perceiving is applied to resistant hearers.",
      "Fulfilled",
      "Applied to rejection of the apostolic gospel",
      "Paul applies Isaiah 6:9–10 to Jewish hearers in Rome who rejected his testimony. Cross-references: 28:25 → Matthew 15:7, Mark 7:6; 28:26 → Isaiah 6:9, Matthew 13:14; 28:27 → Isaiah 6:10, Acts 3:19. Concordances: 28:25 → agreed, esaias, ghost; 28:26 → perceive, hearing, understand; 28:27 → dull, gross, converted."
    ],
    [
      "Acts", 28, "28:28",
      "God's salvation is sent to the Gentiles, who will hear it.",
      "Fulfilled",
      "Fulfilled and continuing",
      "Gentiles throughout the Roman world received the gospel. Cross-references: 28:28 → Isaiah 49:6, Matthew 21:41. Concordances: 28:28 → gentiles, salvation, known."
    ],
    [
      "Romans", 1, "1:16–17",
      "Habakkuk's declaration that the just will live by faith is fulfilled and revealed in the gospel.",
      "Fulfilled",
      "Fulfilled in the gospel",
      "Paul applies Habakkuk 2:4 to justification and life through faith in Christ. Cross-references: 1:16 → Isaiah 53:1, Mark 8:38; 1:17 → Numbers 21:9, John 3:36. Concordances: 1:16 → greek, jew, believeth; 1:17 → revealed, just, therein."
    ],
    [
      "Romans", 2, "2:5–11",
      "A future day of wrath will reveal God's righteous judgment and repay every person according to works.",
      "Future",
      "Final fulfillment future",
      "God's impartial judgment of every person awaits the appointed day. Cross-references: 2:5 → Exodus 14:17, Hebrews 3:13; 2:6 → Isaiah 3:10, Matthew 16:27; 2:7 → Psalms 37:34, Matthew 24:12; 2:8 → Nahum 1:6, John 3:18; 2:9 → Proverbs 1:27, Matthew 11:20; 2:10 → 1 Samuel 2:30, Luke 1:79; 2:11 → Deuteronomy 10:17, Galatians 6:7. Concordances: 2:5 → impenitent, treasurest, hardness; 2:6 → render, deeds, according; 2:7 → continuance, immortality, patient; 2:8 → contentious, unrighteousness, indignation; 2:9 → gentile, anguish, tribulation; 2:10 → gentile, jew, worketh; 2:11 → respect, persons, there."
    ],
    [
      "Romans", 2, "2:16",
      "God will judge human secrets through Jesus Christ.",
      "Future",
      "Final fulfillment future",
      "The complete disclosure and judgment of secret conduct and motives have not yet occurred. Cross-references: 2:16 → Genesis 18:25, Matthew 16:27. Concordances: 2:16 → secrets, gospel, judge."
    ],
    [
      "Romans", 3, "3:21–26",
      "The righteousness witnessed by the law and prophets is manifested through faith in Jesus Christ.",
      "Fulfilled",
      "Fulfilled in Christ's atoning work",
      "Christ's death demonstrates God's righteousness and provides justification for believers. Cross-references: 3:21 → Deuteronomy 18:15, Luke 24:44; 3:22 → Isaiah 61:10, Matthew 22:11; 3:23 → Ecclesiastes 7:20, Galatians 3:22; 3:24 → Isaiah 53:11, Matthew 20:28; 3:25 → Psalms 22:31, John 6:47; 3:26 → Isaiah 42:21, Galatians 3:8. Concordances: 3:21 → witnessed, manifested, prophets; 3:22 → difference, believe, faith; 3:23 → short, sinned, glory; 3:24 → freely, redemption, justified; 3:25 → forbearance, propitiation, remission; 3:26 → justifier, believeth, just."
    ],
    [
      "Romans", 4, "4:13–17",
      "Abraham will become heir of the world and father of many nations through the promise received by faith.",
      "Partial / ongoing",
      "Historically and spiritually fulfilled",
      "Many physical nations descended from Abraham, and believers from many nations are counted as his children through faith. Cross-references: 4:13 → Genesis 12:3, Galatians 3:16; 4:14 → Isaiah 55:11, Hebrews 7:19; 4:15 → Jeremiah 4:8, John 3:36; 4:16 → Isaiah 51:2, Galatians 3:7; 4:17 → Genesis 17:4, Matthew 3:9. Concordances: 4:13 → heir, promise, abraham; 4:14 → heirs, effect, void; 4:15 → worketh, transgression, wrath; 4:16 → sure, promise, grace; 4:17 → quickeneth, calleth, believed."
    ],
    [
      "Romans", 5, "5:9–10",
      "Those justified through Christ's blood will be saved from future wrath and finally saved through his life.",
      "Future",
      "Justification present; final deliverance future",
      "Believers are presently reconciled and await complete deliverance at judgment. Cross-references: 5:9 → John 5:24, Ephesians 2:13; 5:10 → Ezekiel 45:20, John 5:26. Concordances: 5:9 → justified, saved, wrath; 5:10 → reconciled, saved, enemies."
    ],
    [
      "Romans", 5, "5:17–21",
      "Grace through Jesus Christ will result in justification, righteousness and eternal life for those receiving it.",
      "Ongoing",
      "Fulfilled spiritually; final life completed in resurrection",
      "Believers presently receive justification and eternal life and await bodily resurrection. Cross-references: 5:17 → Genesis 3:19, Matthew 25:34; 5:18 → John 12:32, 1 Corinthians 15:22; 5:19 → Isaiah 53:10, Revelation 7:9; 5:20 → Numbers 21:9, Matthew 9:13; 5:21 → John 10:28, Titus 2:11. Concordances: 5:17 → offence, gift, abundance; 5:18 → justification, condemnation, offence; 5:19 → disobedience, obedience, sinners; 5:20 → abounded, abound, offence; 5:21 → eternal, grace, reign."
    ],
    [
      "Romans", 6, "6:5–8",
      "Those united with Christ in his death will also share his resurrection life.",
      "Partial / ongoing",
      "Spiritual resurrection present; bodily resurrection future",
      "Believers presently walk in newness of life and will ultimately be raised bodily. Cross-references: 6:5 → Isaiah 5:2, Matthew 15:13; 6:6 → 2 Kings 5:17, John 8:34; 6:7 → Colossians 3:1, 1 Peter 4:1; 6:8 → John 14:19, 1 Thessalonians 4:14. Concordances: 6:5 → likeness, planted, resurrection; 6:6 → henceforth, crucified, knowing; 6:7 → freed, dead, sin; 6:8 → believe, live, dead."
    ],
    [
      "Romans", 8, "8:11",
      "The Spirit who raised Jesus will give life to believers' mortal bodies.",
      "Future",
      "Spiritual life present; bodily resurrection future",
      "The promise will reach completion when believers are raised from death. Cross-references: 8:11 → Isaiah 26:19, John 5:21. Concordances: 8:11 → mortal, quicken, bodies."
    ],
    [
      "Romans", 8, "8:17–25",
      "Believers will be glorified with Christ, and creation will be delivered from corruption into liberty.",
      "Future",
      "Future creation renewal",
      "Creation still groans under corruption. The promised liberation awaits the revealing and resurrection of God's children. Cross-references: 8:17 → Matthew 25:21, Luke 22:29; 8:18 → Matthew 5:11, Acts 20:24; 8:19 → Isaiah 65:17, Matthew 25:31; 8:20 → Genesis 3:17, Isaiah 24:5; 8:21 → Acts 3:21, 2 Peter 3:13; 8:22 → Leviticus 26:35, Mark 16:15; 8:23 → Luke 20:36, 2 Corinthians 5:2; 8:24 → Zechariah 9:12, 2 Corinthians 4:18; 8:25 → Genesis 49:18, Luke 21:19. Concordances: 8:17 → joint, heirs, glorified; 8:18 → compared, reckon, sufferings; 8:19 → manifestation, earnest, waiteth; 8:20 → subjected, subject, willingly; 8:21 → corruption, liberty, creature; 8:22 → groaneth, creation, travaileth; 8:23 → adoption, groan, waiting; 8:24 → seeth, saved, hope; 8:25 → patience, wait, hope."
    ],
    [
      "Romans", 8, "8:28–30",
      "God works all things for the good of those called according to his purpose and will bring them to final glorification.",
      "Partial / ongoing",
      "Providential work ongoing; glorification future",
      "Believers presently experience God's sanctifying purpose and await final glorification. Cross-references: 8:28 → Deuteronomy 8:16, Acts 13:48; 8:29 → Psalms 1:6, Matthew 7:23; 8:30 → Isaiah 41:9, John 5:24. Concordances: 8:28 → purpose, love, work; 8:29 → foreknow, predestinate, conformed; 8:30 → predestinate, justified, glorified."
    ],
    [
      "Romans", 8, "8:35–39",
      "No created power will separate believers from God's love in Christ.",
      "Ongoing",
      "Ongoing preservation promise",
      "Tribulation, persecution and death cannot overturn the believer's covenant relationship with God in Christ. Cross-references: 8:35 → Jeremiah 31:3, Matthew 5:10; 8:36 → Isaiah 53:7, John 16:2; 8:37 → Isaiah 25:8, John 16:33; 8:38 → John 10:28, 1 Corinthians 15:54; 8:39 → Exodus 9:16, Matthew 24:24. Concordances: 8:35 → peril, persecution, tribulation; 8:36 → accounted, slaughter, killed; 8:37 → conquerors, nay, loved; 8:38 → principalities, powers, persuaded; 8:39 → depth, creature, separate."
    ],
    [
      "Romans", 9, "9:25–26",
      "Hosea's restoration language concerning those formerly called not God's people is applied to God's calling from Jews and Gentiles.",
      "Fulfilled",
      "Fulfilled through the gospel",
      "Paul applies Hosea 1–2 to the formation of God's people in Christ. Cross-references: 9:25 → Hosea 2:23, 1 Peter 2:10; 9:26 → Isaiah 43:6, John 11:52. Concordances: 9:25 → osee, beloved, call; 9:26 → living, where, called."
    ],
    [
      "Romans", 9, "9:27–29",
      "Isaiah's prophecy that only a remnant of Israel will be saved is being fulfilled.",
      "Partial / ongoing",
      "Fulfilled in a believing remnant",
      "Jewish believers received Christ even though much of Israel did not. Cross-references: 9:27 → Genesis 22:17, Isaiah 1:9; 9:28 → Isaiah 5:16, Matthew 24:21; 9:29 → Genesis 19:24, James 5:4. Concordances: 9:27 → crieth, esaias, sand; 9:28 → finish, short, righteousness; 9:29 → sodoma, sabaoth, gomorrha."
    ],
    [
      "Romans", 9, "9:30–33",
      "Isaiah's stone in Zion becomes a stumbling stone to unbelief but security to those who believe.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Many stumbled over Christ, while believers received righteousness through faith. Cross-references: 9:30 → Isaiah 51:1, 1 Corinthians 6:9; 9:31 → Isaiah 51:1, Galatians 3:10; 9:32 → Luke 2:34, Acts 16:30; 9:33 → Psalms 118:22, Matthew 21:42. Concordances: 9:30 → attained, followed, gentiles; 9:31 → attained, followed, righteousness; 9:32 → stumblingstone, stumbled, sought; 9:33 → stumblingstone, sion, offence."
    ],
    [
      "Romans", 10, "10:9–13",
      "Those confessing the Lord Jesus and believing in his resurrection will be saved; everyone calling upon the Lord will be saved.",
      "Conditional",
      "Ongoing gospel promise",
      "Paul applies Joel 2:32 to salvation through Christ. Cross-references: 10:9 → Matthew 10:32, Luke 12:8; 10:10 → John 3:19, Hebrews 3:12; 10:11 → Isaiah 28:16, 1 Peter 2:6; 10:12 → Isaiah 55:6, 1 Corinthians 15:47; 10:13 → Joel 2:32, Acts 2:21. Concordances: 10:9 → confess, raised, saved; 10:10 → confession, believeth, salvation; 10:11 → scripture, believeth, ashamed; 10:12 → difference, greek, jew; 10:13 → saved, whosoever, call."
    ],
    [
      "Romans", 10, "10:18–21",
      "Moses and Isaiah foretold Gentile reception and Israel's resistance to God's message.",
      "Fulfilled",
      "Fulfilled in the apostolic mission",
      "Gentiles received the gospel, while many in Israel remained disobedient despite God's appeal. Cross-references: 10:18 → Psalms 22:27, Matthew 24:14; 10:19 → Deuteronomy 32:21, 1 Corinthians 7:29; 10:20 → Isaiah 49:6, Matthew 22:9; 10:21 → Deuteronomy 31:27, Matthew 21:33. Concordances: 10:18 → yes, ends, sound; 10:19 → jealousy, provoke, foolish; 10:20 → bold, esaias, manifest; 10:21 → gainsaying, disobedient, stretched."
    ],
    [
      "Romans", 11, "11:1–10",
      "God preserves a remnant of Israel by grace while others experience hardening.",
      "Ongoing",
      "Fulfilled in Paul's day and continuing",
      "Paul and other Jewish believers demonstrated that God had not rejected every Israelite. Cross-references: 11:1 → 2 Kings 23:27, Acts 22:3; 11:2 → Genesis 44:15, Acts 13:48; 11:3 → 1 Kings 18:4, Nehemiah 9:26; 11:4 → 1 Kings 19:18, Jeremiah 19:5; 11:5 → Ephesians 1:5, Romans 9:11; 11:6 → Deuteronomy 9:4, Titus 3:5; 11:7 → Isaiah 6:10, Matthew 13:14; 11:8 → Isaiah 6:9, Matthew 13:13; 11:9 → Deuteronomy 6:10, 1 Timothy 6:17; 11:10 → Deuteronomy 28:64, 2 Peter 2:4. Concordances: 11:1 → israelite, forbid, benjamin; 11:2 → foreknew, intercession, wot; 11:3 → digged, altars, killed; 11:4 → knee, reserved, baal; 11:5 → election, remnant, present; 11:6 → otherwise, grace, works; 11:7 → blinded, election, obtained; 11:8 → slumber, ears, written; 11:9 → trap, stumblingblock, recompence; 11:10 → darkened, alway, bow."
    ],
    [
      "Romans", 11, "11:11–15",
      "Israel's stumbling will bring salvation and riches to the Gentiles, while Israel's future reception will bring greater blessing.",
      "Partial / ongoing",
      "Gentile inclusion fulfilled; future reception disputed",
      "Israel's rejection helped move the gospel toward Gentiles. The nature and timing of Israel's fullness remain debated. Cross-references: 11:11 → Ezekiel 18:23, Acts 13:46; 11:12 → Isaiah 11:11, Colossians 1:27; 11:13 → Acts 9:15, Galatians 1:16; 11:14 → 1 Timothy 4:16, Titus 3:5; 11:15 → Ezekiel 37:1, Ephesians 1:10. Concordances: 11:11 → stumbled, jealousy, forbid; 11:12 → diminishing, fulness, riches; 11:13 → inasmuch, apostle, magnify; 11:14 → emulation, means, provoke; 11:15 → reconciling, receiving, casting."
    ],
    [
      "Romans", 11, "11:17–22",
      "Gentile participants who abandon faith must not presume upon their position but may be cut off.",
      "Conditional",
      "Ongoing covenant warning",
      "Participation in covenant blessing requires persevering in God's goodness rather than pride or unbelief. Cross-references: 11:17 → Deuteronomy 8:8, Matthew 8:11; 11:18 → Zechariah 8:20, John 4:22; 11:19 → Romans 11:11, Romans 11:17; 11:20 → Isaiah 2:11, Acts 13:46; 11:21 → Jeremiah 25:29, 1 Corinthians 10:1; 11:22 → Deuteronomy 32:39, Matthew 3:9. Concordances: 11:17 → partakest, graffed, fatness; 11:18 → bearest, boast, root; 11:19 → graffed, branches, broken; 11:20 → highminded, standest, unbelief; 11:21 → spared, natural, spare; 11:22 → severity, otherwise, continue."
    ],
    [
      "Romans", 11, "11:23–24",
      "Unbelieving Israelites can be grafted in again if they do not continue in unbelief.",
      "Conditional",
      "Fulfilled whenever Israelites receive Christ",
      "Jewish believers are restored to covenant blessing through faith in the Messiah. Cross-references: 11:23 → Zechariah 12:10, Matthew 23:39; 11:24 → Romans 11:17, Romans 11:30. Concordances: 11:23 → graff, graffed, unbelief; 11:24 → graffed, nature, natural."
    ],
    [
      "Romans", 11, "11:25–27",
      "A partial hardening of Israel continues until the fullness of the Gentiles enters, after which all Israel will be saved and the Deliverer will remove sin.",
      "Future",
      "Meaning and future fulfillment disputed",
      "Interpretations include a future large-scale conversion of ethnic Israel, the total elect people of God or the continuing salvation of a Jewish remnant throughout history. Cross-references: 11:25 → Psalms 22:27, Luke 21:24; 11:26 → Isaiah 11:11, Matthew 1:21; 11:27 → Isaiah 27:9, John 1:29. Concordances: 11:25 → conceits, blindness, happened; 11:26 → ungodliness, sion, deliverer; 11:27 → sins, covenant, take."
    ],
    [
      "Romans", 12, "12:19",
      "God will repay wrongdoing and execute vengeance.",
      "Future",
      "Historical judgments occur; final recompense future",
      "Paul cites Deuteronomy 32:35 and commands believers to leave vengeance to God. Cross-references: 12:19 → Deuteronomy 32:35, Hebrews 10:30. Concordances: 12:19 → repay, dearly, avenge."
    ],
    [
      "Romans", 13, "13:11–12",
      "The night is far spent, the day approaches and believers' final salvation is nearer.",
      "Future",
      "Future consummation approaching",
      "The day of Christ and complete salvation remain future. Cross-references: 13:11 → Isaiah 21:11, Matthew 24:42; 13:12 → Isaiah 2:20, John 3:19. Concordances: 13:11 → nearer, awake, knowing; 13:12 → spent, armour, darkness."
    ],
    [
      "Romans", 14, "14:9–12",
      "All people will stand before Christ's judgment seat, every knee will bow and every tongue will confess to God.",
      "Future",
      "Final fulfillment future",
      "Paul applies Isaiah 45:23 to universal accountability before God. Cross-references: 14:9 → Isaiah 53:10, Matthew 28:18; 14:10 → Ecclesiastes 12:14, Matthew 25:31; 14:11 → Numbers 14:21, Matthew 10:32; 14:12 → Ecclesiastes 11:9, Matthew 16:27. Concordances: 14:9 → revived, rose, living; 14:10 → nought, seat, dost; 14:11 → knee, confess, bow; 14:12 → account, himself, give."
    ],
    [
      "Romans", 15, "15:8–12",
      "Old Testament prophecies that Gentiles would glorify God and hope in Jesse's Root are fulfilled through Christ.",
      "Partial / ongoing",
      "Fulfilled and continuing",
      "Paul cites Psalms, Deuteronomy and Isaiah as support for Gentile inclusion in Christ. Cross-references: 15:8 → Isaiah 24:15, Matthew 20:28; 15:9 → 2 Samuel 22:50, Matthew 9:8; 15:10 → Deuteronomy 32:43, Psalms 138:4; 15:11 → Psalms 117:1, Psalms 96:1; 15:12 → Genesis 49:10, Matthew 12:21. Concordances: 15:8 → confirm, promises, circumcision; 15:9 → glorify, confess, sing; 15:10 → gentiles, rejoice, again; 15:11 → laud, gentiles, praise; 15:12 → esaias, root, jesse."
    ],
    [
      "Romans", 15, "15:20–21",
      "Isaiah's prophecy that those who had not heard would see and understand is fulfilled through pioneer gospel mission.",
      "Partial / ongoing",
      "Fulfilled in Paul's ministry and continuing",
      "Paul preached Christ in previously unreached regions, and missionary work continues. Cross-references: 15:20 → Ephesians 2:20, 1 Corinthians 3:9; 15:21 → Isaiah 52:15, Isaiah 65:1. Concordances: 15:20 → strived, preach, foundation; 15:21 → understand, written, spoken."
    ],
    [
      "Romans", 16, "16:20",
      "The God of peace will bruise Satan under believers' feet shortly.",
      "Partial / ongoing",
      "Victory inaugurated; complete defeat future",
      "Christ's cross and the gospel defeated Satan decisively, while Revelation 20 describes his final destruction. The meaning of “shortly” is interpreted differently. Cross-references: 16:20 → Genesis 3:15, Luke 10:19. Concordances: 16:20 → bruise, shortly, satan."
    ],
    [
      "1 Corinthians", 1, "1:7–9",
      "Christ will be revealed, and God will preserve believers blameless to the day of the Lord Jesus Christ.",
      "Future",
      "Preservation ongoing; final presentation future",
      "The church awaits Christ's return and final vindication. Cross-references: 1:7 → Genesis 49:18, Matthew 25:1; 1:8 → Psalms 37:28, Luke 17:24; 1:9 → Numbers 23:19, Matthew 24:35. Concordances: 1:7 → waiting, gift, behind; 1:8 → confirm, blameless, end; 1:9 → fellowship, faithful, christ."
    ],
    [
      "1 Corinthians", 2, "2:9",
      "God has prepared things beyond ordinary human perception for those who love him.",
      "Partial / ongoing",
      "Revealed spiritually; final inheritance future",
      "The Spirit presently reveals God's saving wisdom, while the complete inheritance remains future. Cross-references: 2:9 → Isaiah 65:17, Matthew 20:23. Concordances: 2:9 → eye, prepared, entered."
    ],
    [
      "1 Corinthians", 3, "3:12–15",
      "The coming day will test every person's work by fire, rewarding enduring work and exposing worthless labor.",
      "Future",
      "Final evaluation future",
      "The prophecy concerns Christ's examination of Christian service. Cross-references: 3:12 → Isaiah 54:11, Acts 20:30; 3:13 → Isaiah 8:20, Luke 2:35; 3:14 → Daniel 12:3, Matthew 24:45; 3:15 → Amos 4:11, Acts 27:21. Concordances: 3:12 → hay, stubble, foundation; 3:13 → try, sort, manifest; 3:14 → thereupon, abide, reward; 3:15 → loss, suffer, burned."
    ],
    [
      "1 Corinthians", 4, "4:5",
      "When the Lord comes, he will expose hidden things and reveal the counsels of hearts.",
      "Future",
      "Final fulfillment future",
      "Complete disclosure and divine praise await Christ's coming. Cross-references: 4:5 → Ecclesiastes 11:9, Matthew 24:30. Concordances: 4:5 → counsels, hidden, manifest."
    ],
    [
      "1 Corinthians", 5, "5:5",
      "The disciplined offender is delivered to Satan for bodily destruction so that his spirit may be saved in the day of the Lord.",
      "Conditional",
      "Disciplinary purpose; specific outcome uncertain",
      "The judgment seeks repentance and final salvation. Second Corinthians may describe the same man's restoration, though the identification is disputed. Cross-references: 5:5 → Leviticus 13:21, Acts 26:18. Concordances: 5:5 → satan, destruction, saved."
    ],
    [
      "1 Corinthians", 6, "6:9–10",
      "The persistently unrighteous will not inherit God's kingdom.",
      "Future",
      "Final exclusion future",
      "Paul warns that unrepentant sinful practice is incompatible with the kingdom inheritance. Cross-references: 6:9 → Isaiah 10:1, Matthew 19:29; 6:10 → Isaiah 1:23, Matthew 21:19. Concordances: 6:9 → effeminate, abusers, fornicators; 6:10 → revilers, extortioners, drunkards."
    ],
    [
      "1 Corinthians", 6, "6:14",
      "God will raise believers by the same power through which he raised the Lord.",
      "Future",
      "Future bodily resurrection",
      "Christ has been raised; the resurrection of believers awaits the appointed day. Cross-references: 6:14 → John 5:28, Acts 17:31. Concordances: 6:14 → raise, raised, power."
    ],
    [
      "1 Corinthians", 6, "6:15–20",
      "Believers' bodies belong to Christ and are temples of the Holy Ghost, forming the basis for final bodily redemption.",
      "Ongoing",
      "Present spiritual fulfillment",
      "The Spirit presently dwells in believers, who await resurrection. Cross-references: 6:15 → Genesis 44:17, Luke 20:16; 6:16 → Genesis 2:24, Matthew 19:5; 6:17 → John 3:6, Galatians 2:20; 6:18 → Genesis 39:12, Colossians 3:5; 6:19 → 1 Kings 20:4, John 2:21; 6:20 → Galatians 3:13, Hebrews 9:12. Concordances: 6:15 → members, bodies, forbid; 6:16 → harlot, joined, body; 6:17 → joined, spirit, one; 6:18 → committeth, sinneth, fornication; 6:19 → ghost, body, temple; 6:20 → glorify, price, bought."
    ],
    [
      "1 Corinthians", 7, "7:29–31",
      "The present form of this world is passing away, so earthly conditions must not be treated as permanent.",
      "Future",
      "Process ongoing; final passing future",
      "The present order remains temporary and will give way to God's completed kingdom. Cross-references: 7:29 → Ecclesiastes 12:7, Luke 14:20; 7:30 → Isaiah 25:8, Luke 6:21; 7:31 → Ecclesiastes 11:9, Matthew 24:48. Concordances: 7:29 → short, remaineth, wives; 7:30 → possessed, weep, rejoiced; 7:31 → abusing, fashion, use."
    ],
    [
      "1 Corinthians", 10, "10:1–12",
      "Israel's wilderness judgments serve as prophetic examples warning Christians against idolatry, immorality and unbelief.",
      "Ongoing",
      "Historical events fulfilled; warning remains active",
      "Paul says these events were written for those upon whom the ends of the world have come. Cross-references: 10:1 → Exodus 14:19, Romans 11:21; 10:2 → Exodus 14:31, Galatians 3:27; 10:3 → Exodus 16:4, John 6:22; 10:4 → Genesis 40:12, Matthew 13:38; 10:5 → Numbers 14:28, Hebrews 3:17; 10:6 → Numbers 11:31, Hebrews 4:11; 10:7 → Exodus 32:4, 1 John 5:21; 10:8 → Numbers 25:1, Revelation 2:14; 10:9 → Exodus 23:20, Hebrews 3:8; 10:10 → Exodus 12:23, Matthew 13:39; 10:11 → Genesis 19:35, Romans 13:11; 10:12 → Proverbs 16:18, Romans 11:20. Concordances: 10:1 → ignorant, cloud, passed; 10:2 → baptized, cloud, sea; 10:3 → spiritual, meat, same; 10:4 → drank, spiritual, rock; 10:5 → overthrown, pleased, well; 10:6 → examples, lusted, intent; 10:7 → idolaters, play, rose; 10:8 → fornication, commit, committed; 10:9 → serpents, tempt, tempted; 10:10 → destroyer, murmur, murmured; 10:11 → ensamples, admonition, happened; 10:12 → thinketh, standeth, heed."
    ],
    [
      "1 Corinthians", 10, "10:13",
      "God will not allow believers to be tempted beyond what they can bear but will provide a way of escape.",
      "Conditional",
      "Ongoing promise",
      "The promise guarantees sufficient grace for faithfulness, not freedom from every trial. Cross-references: 10:13 → Genesis 19:20, Matthew 24:21. Concordances: 10:13 → temptation, common, tempted."
    ],
    [
      "1 Corinthians", 11, "11:26",
      "The Lord's death will be proclaimed through the supper until he comes.",
      "Future",
      "Proclamation ongoing; Christ's return future",
      "The church continues observing the Lord's Supper while awaiting his return. Cross-references: 11:26 → John 14:3, Acts 1:11. Concordances: 11:26 → often, cup, till."
    ],
    [
      "1 Corinthians", 11, "11:27–32",
      "Irreverent participation may bring weakness, sickness and death as divine discipline.",
      "Fulfilled",
      "Fulfilled in the Corinthian church; warning ongoing",
      "Paul says many Corinthians were already weak, sick or asleep because they failed to judge themselves. Cross-references: 11:27 → Leviticus 10:1, Matthew 22:11; 11:28 → Haggai 1:5, Matthew 5:23; 11:29 → Ecclesiastes 8:5, James 3:1; 11:30 → Numbers 20:12, Acts 13:36; 11:31 → Jeremiah 31:18, 1 John 1:9; 11:32 → Isaiah 1:5, 1 John 5:19. Concordances: 11:27 → unworthily, guilty, cup; 11:28 → examine, cup, drink; 11:29 → unworthily, discerning, damnation; 11:30 → sickly, weak, sleep; 11:31 → ourselves, judged, judge; 11:32 → chastened, condemned, judged."
    ],
    [
      "1 Corinthians", 13, "13:8–12",
      "Prophecies, tongues and partial knowledge will cease when completeness comes and believers see face to face.",
      "Future",
      "Final completion future; timing of gifts disputed",
      "Interpretations of “that which is perfect” include the completed canon, Christian maturity or, most commonly, Christ's return and the final state. Cross-references: 13:8 → Jeremiah 49:7, Luke 22:32; 13:9 → Job 11:7, 1 Peter 1:10; 13:10 → Isaiah 24:23, Revelation 21:22; 13:11 → Ecclesiastes 11:10, Galatians 4:1; 13:12 → Ezekiel 17:2, Matthew 5:8. Concordances: 13:8 → prophecies, vanish, faileth; 13:9 → prophesy, part, know; 13:10 → perfect, part, done; 13:11 → childish, understood, thought; 13:12 → darkly, glass, part."
    ],
    [
      "1 Corinthians", 14, "14:21–22",
      "Isaiah's foreign-tongue judgment is applied to tongues as a sign for unbelievers.",
      "Fulfilled",
      "Applied in the apostolic church",
      "Paul cites Isaiah 28:11–12 while explaining the sign function of tongues. Cross-references: 14:21 → Deuteronomy 28:49, John 10:34; 14:22 → Mark 16:17, Acts 2:32. Concordances: 14:21 → tongues, lips, written; 14:22 → prophesying, serveth, tongues."
    ],
    [
      "1 Corinthians", 15, "15:3–4",
      "Christ died for sins, was buried and rose on the third day according to the Scriptures.",
      "Fulfilled",
      "Fulfilled",
      "Jesus' crucifixion, burial and resurrection fulfilled the Old Testament's redemptive pattern and promises. Cross-references: 15:3 → Genesis 3:15, Matthew 20:18; 15:4 → Psalms 2:7, Matthew 12:40. Concordances: 15:3 → scriptures, received, sins; 15:4 → scriptures, buried, rose."
    ],
    [
      "1 Corinthians", 15, "15:20–23",
      "Christ's resurrection guarantees that those belonging to him will be raised at his coming.",
      "Future",
      "Christ raised; believers' resurrection future",
      "Jesus is the firstfruits of the coming resurrection harvest. Cross-references: 15:20 → Acts 26:23, Romans 8:11; 15:21 → John 11:25, Romans 5:12; 15:22 → Genesis 2:17, John 5:21; 15:23 → Isaiah 26:19, Galatians 3:29. Concordances: 15:20 → firstfruits, slept, risen; 15:21 → resurrection, since, dead; 15:22 → adam, alive, die; 15:23 → firstfruits, order, afterward."
    ],
    [
      "1 Corinthians", 15, "15:24–28",
      "Christ will defeat every rule and enemy, destroy death and deliver the completed kingdom to the Father.",
      "Future",
      "Reign inaugurated; complete victory future",
      "Christ presently reigns, but death and every hostile power have not yet been finally removed. Cross-references: 15:24 → Isaiah 9:7, Matthew 10:22; 15:25 → Psalms 2:6, Matthew 22:44; 15:26 → Isaiah 25:8, Luke 20:36; 15:27 → Psalms 8:6, Matthew 28:18; 15:28 → Psalms 2:8, Matthew 13:41. Concordances: 15:24 → authority, rule, power; 15:25 → must, reign, till; 15:26 → last, enemy, destroyed; 15:27 → excepted, manifest, feet; 15:28 → subject, subdued, under."
    ],
    [
      "1 Corinthians", 15, "15:35–49",
      "The dead will be raised with an incorruptible, glorious, powerful and spiritual body bearing the heavenly man's image.",
      "Future",
      "Future bodily resurrection",
      "The transformation described has not yet occurred for the general body of believers. Cross-references: 15:35 → Ezekiel 37:3, Matthew 22:29; 15:36 → Job 14:8, Luke 24:25; 15:37 → Leviticus 11:37, Mark 4:27; 15:38 → Isaiah 61:11, Mark 4:26; 15:39 → Genesis 1:20, Genesis 5:3; 15:40 → Daniel 12:3, Genesis 47:18; 15:41 → Isaiah 24:23, Luke 19:19; 15:42 → Genesis 3:19, Matthew 13:43; 15:43 → Daniel 12:1, Matthew 13:43; 15:44 → Luke 24:31, John 20:19; 15:45 → Genesis 2:7, John 5:21; 15:46 → Romans 6:6, Ephesians 4:22; 15:47 → Genesis 3:19, Matthew 1:23; 15:48 → Genesis 5:3, Philippians 3:20; 15:49 → Genesis 5:3, Matthew 13:43. Concordances: 15:35 → raised, body, some; 15:36 → sowest, quickened, fool; 15:37 → sowest, chance, grain; 15:38 → pleased, giveth, body; 15:39 → birds, fishes, kind; 15:40 → celestial, terrestrial, bodies; 15:41 → differeth, star, stars; 15:42 → incorruption, corruption, sown; 15:43 → weakness, dishonour, sown; 15:44 → natural, spiritual, sown; 15:45 → quickening, adam, last; 15:46 → natural, spiritual, howbeit; 15:47 → earthy, second, first; 15:48 → earthy, heavenly, such; 15:49 → earthy, heavenly, borne."
    ],
    [
      "1 Corinthians", 15, "15:50–54",
      "At the last trumpet, the dead will be raised incorruptible and living believers will be changed.",
      "Future",
      "Future",
      "The universal transformation awaits Christ's coming. Cross-references: 15:50 → 2 Corinthians 5:1, Matthew 16:17; 15:51 → Ephesians 1:9, Philippians 3:21; 15:52 → Isaiah 18:3, Matthew 24:31; 15:53 → Romans 2:7, 2 Corinthians 5:2; 15:54 → Isaiah 25:8, Luke 20:36. Concordances: 15:50 → incorruption, corruption, inherit; 15:51 → mystery, changed, sleep; 15:52 → twinkling, trump, incorruptible; 15:53 → incorruption, immortality, mortal; 15:54 → incorruption, immortality, mortal."
    ],
    [
      "1 Corinthians", 15, "15:54–57",
      "Isaiah and Hosea's promises of death being swallowed in victory will be fulfilled through resurrection.",
      "Future",
      "Victory secured by Christ; final fulfillment future",
      "Christ's resurrection defeated death decisively, while death's complete disappearance awaits the resurrection of believers. Cross-references: 15:54 → Isaiah 25:8, Luke 20:36; 15:55 → Hosea 13:14, Acts 2:27; 15:56 → Genesis 3:17, John 8:21; 15:57 → 1 Chronicles 22:11, John 16:33. Concordances: 15:54 → incorruption, immortality, mortal; 15:55 → sting, victory, grave; 15:56 → sting, strength, death; 15:57 → victory, thanks, giveth."
    ],
    [
      "1 Corinthians", 15, "15:58",
      "Labor performed faithfully in the Lord will not be in vain.",
      "Ongoing",
      "Present assurance with final reward",
      "Resurrection guarantees the lasting value of faithful Christian service. Cross-references: 15:58 → 2 Chronicles 15:7, Matthew 10:40. Concordances: 15:58 → unmoveable, abounding, stedfast."
    ],
    [
      "2 Corinthians", 1, "1:20–22",
      "God's promises find their confirmation in Christ, and the Spirit is given as the earnest of future inheritance.",
      "Partial / ongoing",
      "Promises confirmed; inheritance awaiting completion",
      "Believers presently receive the Spirit as a pledge of complete redemption. Cross-references: 1:20 → Genesis 3:15, Luke 1:68; 1:21 → Psalms 45:7, 1 Thessalonians 3:13; 1:22 → Romans 8:23, Ephesians 1:13. Concordances: 1:20 → promises, amen, yea; 1:21 → stablisheth, anointed, christ; 1:22 → earnest, sealed, hearts."
    ],
    [
      "2 Corinthians", 3, "3:14–16",
      "The veil over hearts is removed whenever people turn to the Lord.",
      "Ongoing",
      "Fulfilled through conversion",
      "Those receiving Christ are enabled to understand the old covenant in light of him. Cross-references: 3:14 → Psalms 69:23, Matthew 13:11; 3:15 → Acts 13:27, Deuteronomy 29:4; 3:16 → Deuteronomy 4:30, John 6:45. Concordances: 3:14 → untaken, blinded, reading; 3:15 → vail, read, heart; 3:16 → vail, nevertheless, turn."
    ],
    [
      "2 Corinthians", 4, "4:14",
      "The God who raised Jesus will also raise believers and present them together.",
      "Future",
      "Future bodily resurrection",
      "Christ has been raised, while believers await final resurrection. Cross-references: 4:14 → Isaiah 26:19, John 11:25. Concordances: 4:14 → knowing, raise, raised."
    ],
    [
      "2 Corinthians", 4, "4:16–18",
      "Present affliction will produce an eternal weight of glory beyond temporary suffering.",
      "Future",
      "Spiritual renewal present; complete glory future",
      "Believers are inwardly renewed while awaiting eternal glory. Cross-references: 4:16 → Job 19:26, 1 Corinthians 15:58; 4:17 → Isaiah 54:8, Matthew 5:12; 4:18 → Leviticus 16:25, Matthew 25:46. Concordances: 4:16 → renewed, outward, inward; 4:17 → moment, worketh, eternal; 4:18 → temporal, eternal, look."
    ],
    [
      "2 Corinthians", 5, "5:1–5",
      "Believers will receive an eternal dwelling from God and have mortality swallowed by life.",
      "Future",
      "Future resurrection or heavenly embodiment",
      "The Spirit serves as the pledge of this future transformation. Cross-references: 5:1 → Genesis 3:19, John 14:2; 5:2 → Job 10:11, Romans 8:23; 5:3 → Genesis 3:7, Revelation 3:18; 5:4 → Isaiah 25:8, 1 Corinthians 15:53; 5:5 → Isaiah 29:23, Romans 8:23. Concordances: 5:1 → earthly, dissolved, building; 5:2 → groan, desiring, earnestly; 5:3 → naked, clothed, being; 5:4 → unclothed, mortality, burdened; 5:5 → earnest, selfsame, wrought."
    ],
    [
      "2 Corinthians", 5, "5:8–10",
      "Believers will be present with the Lord, and everyone will appear before Christ's judgment seat.",
      "Future",
      "Final evaluation future",
      "Interpretations distinguish the believer's state after death from the later resurrection, but universal accountability before Christ remains future. Cross-references: 5:8 → Psalms 16:11, Matthew 25:21; 5:9 → Isaiah 56:7, Romans 15:20; 5:10 → Genesis 18:25, Matthew 16:27. Concordances: 5:8 → confident, absent, willing; 5:9 → absent, accepted, labour; 5:10 → bad, appear, seat."
    ],
    [
      "2 Corinthians", 6, "6:2",
      "Isaiah's acceptable time and day of salvation have arrived through the gospel.",
      "Fulfilled",
      "Fulfilled in the new-covenant era",
      "Paul applies Isaiah 49:8 to the present opportunity to receive salvation. Cross-references: 6:2 → Isaiah 49:8, Luke 4:19. Concordances: 6:2 → succoured, accepted, salvation."
    ],
    [
      "2 Corinthians", 6, "6:14–18",
      "Those separating from idolatry and uncleanness are promised God's dwelling, reception and fatherly relationship.",
      "Conditional",
      "Ongoing covenant promise",
      "The promise applies to believers who belong exclusively to God. Cross-references: 6:14 → Deuteronomy 7:2, John 15:18; 6:15 → 1 Samuel 5:2, Mark 16:16; 6:16 → Genesis 17:7, Romans 8:11; 6:17 → Isaiah 52:11, John 6:37; 6:18 → 2 Samuel 7:14, Romans 8:29. Concordances: 6:14 → unequally, yoked, communion; 6:15 → concord, infidel, belial; 6:16 → agreement, idols, living; 6:17 → separate, touch, unclean; 6:18 → almighty, daughters, sons."
    ],
    [
      "2 Corinthians", 9, "9:6–11",
      "Generous sowing will produce generous reaping, and God will supply resources for continued generosity.",
      "Conditional",
      "Ongoing providential promise",
      "The passage promises sufficiency for good works rather than guaranteed personal wealth. Cross-references: 9:6 → Psalms 41:1, Luke 6:38; 9:7 → Isaiah 32:5, James 5:9; 9:8 → Haggai 2:8, 1 Corinthians 15:58; 9:9 → Psalms 112:3, Galatians 5:5; 9:10 → Isaiah 55:10, 1 Thessalonians 3:12; 9:11 → Malachi 3:10, Matthew 25:17. Concordances: 9:6 → sparingly, bountifully, soweth; 9:7 → purposeth, grudgingly, giver; 9:8 → sufficiency, abound, always; 9:9 → dispersed, remaineth, abroad; 9:10 → ministereth, sower, sown; 9:11 → bountifulness, enriched, thanksgiving."
    ],
    [
      "2 Corinthians", 11, "11:13–15",
      "False apostles disguised as righteous servants will receive an end according to their works.",
      "Future",
      "False teachers present; final judgment future",
      "Deceptive teachers already existed, while their complete recompense awaits judgment. Cross-references: 11:13 → Matthew 25:24, Acts 20:30; 11:14 → Genesis 3:1, Galatians 1:8; 11:15 → 2 Kings 5:13, Matthew 7:15. Concordances: 11:13 → transforming, deceitful, workers; 11:14 → transformed, marvel, satan; 11:15 → transformed, ministers, works."
    ],
    [
      "2 Corinthians", 12, "12:7–10",
      "Christ's grace will remain sufficient for Paul, with divine strength displayed through weakness.",
      "Fulfilled",
      "Fulfilled throughout Paul's ministry",
      "The thorn remained, but Paul received sustaining grace and power. Cross-references: 12:7 → Numbers 33:55, 1 Corinthians 5:5; 12:8 → 2 Samuel 12:16, Matthew 20:21; 12:9 → Deuteronomy 33:25, Matthew 5:11; 12:10 → Luke 6:22, John 15:21. Concordances: 12:7 → revelations, buffet, thorn; 12:8 → thrice, besought, depart; 12:9 → weakness, gladly, sufficient; 12:10 → necessities, persecutions, reproaches."
    ],
    [
      "Galatians", 1, "1:8–9",
      "Anyone preaching a gospel contrary to the apostolic gospel stands under a curse.",
      "Ongoing",
      "Continuing apostolic warning",
      "The warning applies to every teacher who corrupts the gospel. Cross-references: 1:8 → Genesis 9:25, Matthew 25:41; 1:9 → Deuteronomy 4:2, Revelation 22:18. Concordances: 1:8 → accursed, preach, preached; 1:9 → accursed, preach, gospel."
    ],
    [
      "Galatians", 3, "3:6–9",
      "Scripture preached beforehand that all nations would be blessed in Abraham.",
      "Partial / ongoing",
      "Fulfilled through Gentile justification by faith",
      "Gentiles receive Abrahamic blessing through faith in Christ. Cross-references: 3:6 → Genesis 15:6, Romans 9:32; 3:7 → Psalms 100:3, Luke 21:31; 3:8 → Genesis 12:3, John 7:38; 3:9 → Romans 4:16, Galatians 3:7. Concordances: 3:6 → accounted, believed, abraham; 3:7 → abraham, faith, same; 3:8 → foreseeing, justify, scripture; 3:9 → faithful, abraham, faith."
    ],
    [
      "Galatians", 3, "3:10–14",
      "Christ redeems believers from the law's curse so that Abraham's blessing and the promised Spirit may reach the Gentiles.",
      "Fulfilled",
      "Fulfilled through Christ's crucifixion and the Spirit's gift",
      "Paul applies Deuteronomy's curse and the Abrahamic promise to Christ's redemptive work. Cross-references: 3:10 → Deuteronomy 11:26, Matthew 25:41; 3:11 → Isaiah 53:6, Romans 1:17; 3:12 → Leviticus 18:5, Romans 4:14; 3:13 → Joshua 10:26, Matthew 27:5; 3:14 → Genesis 12:2, Luke 2:10. Concordances: 3:10 → continueth, cursed, curse; 3:11 → evident, justified, just; 3:12 → doeth, faith, live; 3:13 → hangeth, redeemed, cursed; 3:14 → promise, blessing, gentiles."
    ],
    [
      "Galatians", 3, "3:16",
      "The Abrahamic promise concerning the Seed finds its ultimate fulfillment in Christ.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Paul explicitly identifies the promised Seed as Christ. Cross-references: 3:16 → Genesis 12:3, Luke 1:55. Concordances: 3:16 → seeds, promises, abraham."
    ],
    [
      "Galatians", 3, "3:22–29",
      "Those belonging to Christ become Abraham's seed and heirs according to promise.",
      "Ongoing",
      "Fulfilled in believers",
      "Jewish and Gentile believers receive covenant inheritance through union with Christ. Cross-references: 3:22 → Psalms 143:2, Mark 16:16; 3:23 → Hebrews 11:13, 1 Peter 1:11; 3:24 → Matthew 5:17, Colossians 2:17; 3:25 → Hebrews 7:11, Romans 6:14; 3:26 → John 20:17, 2 Corinthians 6:18; 3:27 → Isaiah 61:10, Matthew 28:19; 3:28 → John 10:16, Romans 1:16; 3:29 → Genesis 21:10, Romans 4:16. Concordances: 3:22 → concluded, scripture, promise; 3:23 → afterwards, revealed, shut; 3:24 → schoolmaster, justified, faith; 3:25 → schoolmaster, longer, faith; 3:26 → faith, christ, jesus; 3:27 → baptized, many, christ; 3:28 → greek, bond, female; 3:29 → heirs, promise, abraham."
    ],
    [
      "Galatians", 4, "4:4–7",
      "At the fullness of time, God sent his Son to redeem those under the law and grant adoption.",
      "Fulfilled",
      "Fulfilled in Christ's incarnation and redemption",
      "Jesus came at the appointed time and established the believer's status as God's child and heir. Cross-references: 4:4 → Genesis 3:15, Matthew 1:23; 4:5 → Matthew 20:28, Luke 1:68; 4:6 → Isaiah 44:3, Matthew 6:6; 4:7 → Genesis 17:7, 2 Corinthians 6:16. Concordances: 4:4 → fulness, woman, under; 4:5 → adoption, redeem, receive; 4:6 → abba, crying, hearts; 4:7 → heir, wherefore, through."
    ],
    [
      "Galatians", 4, "4:21–31",
      "Isaiah's barren woman with many children is applied to the free Jerusalem and children of promise.",
      "Fulfilled",
      "New-covenant application",
      "Paul applies Isaiah 54:1 to those born through God's promise rather than bondage. Cross-references: 4:21 → Matthew 21:42, John 15:25; 4:22 → Genesis 16:15, Genesis 21:1; 4:23 → Genesis 17:15, Romans 9:7; 4:24 → Genesis 16:15, Matthew 13:35; 4:25 → Deuteronomy 33:2, Matthew 23:37; 4:26 → Isaiah 2:2, John 8:36; 4:27 → Isaiah 49:21, 1 Timothy 5:5; 4:28 → Acts 3:25, Romans 4:13; 4:29 → Genesis 21:9, Matthew 23:34; 4:30 → Genesis 21:10, John 8:35; 4:31 → John 8:36, Hebrews 2:14. Concordances: 4:21 → desire, tell, under; 4:22 → bondmaid, freewoman, abraham; 4:23 → freewoman, bondwoman, promise; 4:24 → allegory, gendereth, agar; 4:25 → agar, arabia, answereth; 4:26 → free, above, mother; 4:27 → travailest, bearest, barren; 4:28 → promise, isaac, brethren; 4:29 → persecuted, born, flesh; 4:30 → freewoman, bondwoman, heir; 4:31 → bondwoman, free, brethren."
    ],
    [
      "Galatians", 5, "5:5",
      "Believers wait through the Spirit for the hope of righteousness.",
      "Future",
      "Justification present; final vindication future",
      "Believers presently stand righteous in Christ and await its public completion. Cross-references: 5:5 → Genesis 49:18, John 16:8. Concordances: 5:5 → wait, hope, faith."
    ],
    [
      "Galatians", 5, "5:19–21",
      "Those characterized by unrepentant works of the flesh will not inherit God's kingdom.",
      "Future",
      "Final exclusion future",
      "Persistent rebellion is incompatible with the kingdom inheritance. Cross-references: 5:19 → Psalms 17:4, 1 Corinthians 6:9; 5:20 → 1 Samuel 15:23, 2 Peter 2:1; 5:21 → Isaiah 3:11, Matthew 25:34. Concordances: 5:19 → lasciviousness, fornication, adultery; 5:20 → emulations, seditions, variance; 5:21 → envyings, revellings, murders."
    ],
    [
      "Galatians", 6, "6:7–10",
      "People will reap what they sow: corruption from the flesh or everlasting life from the Spirit.",
      "Conditional",
      "Ongoing principle with final harvest",
      "Present choices produce moral consequences and will be fully recompensed at judgment. Cross-references: 6:7 → Jeremiah 37:9, Luke 21:8; 6:8 → Isaiah 32:20, Matthew 19:29; 6:9 → Leviticus 26:4, Matthew 10:22; 6:10 → Psalms 37:3, Matthew 25:40. Concordances: 6:7 → soweth, mocked, reap; 6:8 → soweth, corruption, reap; 6:9 → reap, due, doing; 6:10 → opportunity, especially, household."
    ],
    [
      "Ephesians", 1, "1:9–10",
      "In the fullness of times, God will gather all things in heaven and earth together in Christ.",
      "Future",
      "Unity inaugurated; complete gathering future",
      "Christ presently unites believers, while the reconciliation and ordering of all creation remain incomplete. Cross-references: 1:9 → Isaiah 14:24, Matthew 13:11; 1:10 → Genesis 49:10, Matthew 25:32. Concordances: 1:9 → purposed, mystery, pleasure; 1:10 → dispensation, fulness, times."
    ],
    [
      "Ephesians", 1, "1:13–14",
      "The Holy Spirit seals believers as the earnest of their future inheritance and redemption.",
      "Partial / ongoing",
      "Seal given; complete inheritance future",
      "Believers presently receive the Spirit while awaiting bodily redemption. Cross-references: 1:13 → Joel 2:28, Mark 16:15; 1:14 → Leviticus 25:24, Luke 21:28. Concordances: 1:13 → sealed, trusted, promise; 1:14 → earnest, purchased, redemption."
    ],
    [
      "Ephesians", 1, "1:20–23",
      "God has exalted Christ above every power and placed all things under his feet.",
      "Partial / ongoing",
      "Enthronement fulfilled; complete visible subjection future",
      "Christ possesses authority now, though rebellious powers have not yet been finally removed. Cross-references: 1:20 → Psalms 16:9, Matthew 22:43; 1:21 → Daniel 7:27, Matthew 12:32; 1:22 → Genesis 3:15, Matthew 16:18; 1:23 → 1 Corinthians 15:28, John 1:16. Concordances: 1:20 → heavenly, raised, wrought; 1:21 → principality, dominion, named; 1:22 → church, feet, head; 1:23 → filleth, fulness, body."
    ],
    [
      "Ephesians", 3, "3:4–6",
      "The previously hidden mystery that Gentiles would become fellow heirs and members of the same body is now revealed.",
      "Fulfilled",
      "Fulfilled through the gospel",
      "Gentiles entered the church with equal covenant standing in Christ. Cross-references: 3:4 → Matthew 13:11, Luke 2:10; 3:5 → Matthew 13:17, Luke 2:26; 3:6 → Galatians 3:14, 1 John 2:25. Concordances: 3:4 → mystery, whereby, read; 3:5 → ages, revealed, apostles; 3:6 → fellowheirs, partakers, promise."
    ],
    [
      "Ephesians", 4, "4:8–13",
      "Psalm 68 is fulfilled in Christ's ascension and giving of ministry gifts until the church reaches maturity and unity.",
      "Partial / ongoing",
      "Ascension fulfilled; church maturation ongoing",
      "Christ ascended and gave apostles, prophets, evangelists, pastors and teachers. Cross-references: 4:8 → Psalms 68:18, Colossians 2:15; 4:9 → Psalms 8:5, Matthew 12:40; 4:10 → Matthew 24:34, Luke 24:44; 4:11 → 2 Chronicles 15:3, Matthew 28:20; 4:12 → Luke 22:32, Acts 1:17; 4:13 → Isaiah 53:11, John 16:3. Concordances: 4:8 → ascended, gifts, captive; 4:9 → descended, lower, ascended; 4:10 → descended, ascended, fill; 4:11 → evangelists, pastors, teachers; 4:12 → perfecting, edifying, ministry; 4:13 → unity, stature, fulness."
    ],
    [
      "Ephesians", 5, "5:5–6",
      "The persistently immoral and idolatrous will not inherit Christ's kingdom, and God's wrath will come upon disobedience.",
      "Future",
      "Present warnings with final fulfillment",
      "God's judgment is already revealed against sin and will be completed at final judgment. Cross-references: 5:5 → 1 Corinthians 6:9, Galatians 5:19; 5:6 → Jeremiah 23:14, Matthew 24:4. Concordances: 5:5 → whoremonger, idolater, covetous; 5:6 → disobedience, deceive, vain."
    ],
    [
      "Ephesians", 5, "5:25–27",
      "Christ will sanctify and present the church to himself glorious, holy and without blemish.",
      "Future",
      "Sanctification ongoing; final presentation future",
      "Christ presently cleanses his people and will complete their holiness. Cross-references: 5:25 → Genesis 2:24, Matthew 20:28; 5:26 → Ezekiel 36:25, Acts 26:18; 5:27 → Isaiah 60:15, 2 Corinthians 4:14. Concordances: 5:25 → husbands, church, loved; 5:26 → washing, cleanse, sanctify; 5:27 → wrinkle, spot, glorious."
    ],
    [
      "Ephesians", 6, "6:2–3",
      "Those honoring father and mother receive the commandment's promise of well-being and long life.",
      "Conditional",
      "General covenant promise",
      "The promise describes God's normal blessing rather than guaranteeing identical longevity to every obedient individual. Cross-references: 6:2 → Exodus 20:12, Matthew 15:4; 6:3 → Deuteronomy 4:40, Isaiah 3:10. Concordances: 6:2 → promise, honour, commandment; 6:3 → mayest, long, live."
    ],
    [
      "Ephesians", 6, "6:7–8",
      "The Lord will reward every good act of faithful service.",
      "Future",
      "Providential reward present; complete recompense future",
      "Final reward will be given by Christ without regard to earthly status. Cross-references: 6:7 → 2 Kings 5:13, Colossians 3:23; 6:8 → Isaiah 3:11, Matthew 5:12. Concordances: 6:7 → doing, service, good; 6:8 → bond, knowing, free."
    ],
    [
      "Philippians", 1, "1:6",
      "God will complete the good work begun in believers until the day of Jesus Christ.",
      "Future",
      "Sanctification ongoing; completion future",
      "God continues transforming believers and will complete the work at Christ's day. Cross-references: 1:6 → Psalms 138:8, Romans 8:28. Concordances: 1:6 → confident, begun, perform."
    ],
    [
      "Philippians", 1, "1:28",
      "The opponents' hostility signifies their destruction and believers' salvation.",
      "Future",
      "Final outcomes future",
      "Persevering faith will be vindicated, while unrepentant opposition faces judgment. Cross-references: 1:28 → Genesis 49:18, Matthew 5:10. Concordances: 1:28 → terrified, evident, perdition."
    ],
    [
      "Philippians", 1, "1:29–30",
      "Believers are appointed not only to believe in Christ but also to suffer for him.",
      "Ongoing",
      "Fulfilled and continuing",
      "Philippian believers and Christians throughout history have experienced suffering for Christ. Cross-references: 1:29 → Matthew 5:11, John 6:44; 1:30 → John 16:33, Romans 8:35. Concordances: 1:29 → behalf, suffer, believe; 1:30 → conflict, having, same."
    ],
    [
      "Philippians", 2, "2:9–11",
      "Every knee in heaven, earth and under the earth will bow, and every tongue will confess Jesus Christ as Lord.",
      "Partial / ongoing",
      "Voluntary confession ongoing; universal acknowledgment future",
      "Millions presently confess Christ, but universal acknowledgment awaits final judgment and kingdom. Cross-references: 2:9 → Genesis 3:15, Matthew 28:18; 2:10 → Isaiah 45:23, Matthew 12:40; 2:11 → Psalms 18:49, Matthew 10:32. Concordances: 2:9 → highly, exalted, above; 2:10 → knee, bow, under; 2:11 → confess, tongue, glory."
    ],
    [
      "Philippians", 3, "3:10–14",
      "Paul and believers press toward the future resurrection and heavenly prize.",
      "Future",
      "Future resurrection and reward",
      "Paul had not yet attained bodily resurrection or final perfection. Cross-references: 3:10 → Matthew 20:23, John 5:21; 3:11 → Psalms 49:7, Luke 20:35; 3:12 → Isaiah 51:1, Acts 9:15; 3:13 → Psalms 27:4, 2 Peter 3:8; 3:14 → Romans 8:28, 2 Corinthians 4:17. Concordances: 3:10 → conformable, sufferings, fellowship; 3:11 → attain, means, resurrection; 3:12 → apprehend, apprehended, attained; 3:13 → forgetting, apprehended, reaching; 3:14 → prize, press, calling."
    ],
    [
      "Philippians", 3, "3:20–21",
      "Christ will return from heaven and transform believers' lowly bodies to be like his glorious body.",
      "Future",
      "Future",
      "The promised bodily transformation awaits Christ's return. Cross-references: 3:20 → Psalms 16:11, Acts 1:11; 3:21 → Isaiah 25:8, Matthew 22:29. Concordances: 3:20 → conversation, saviour, whence; 3:21 → fashioned, subdue, vile."
    ],
    [
      "Philippians", 4, "4:6–7",
      "Prayer with thanksgiving will result in God's peace guarding believers' hearts and minds.",
      "Conditional",
      "Ongoing spiritual promise",
      "The promise concerns divine peace amid circumstances rather than the automatic removal of every difficulty. Cross-references: 4:6 → Genesis 32:7, Matthew 6:25; 4:7 → Isaiah 26:3, Luke 1:79. Concordances: 4:6 → requests, careful, thanksgiving; 4:7 → minds, passeth, hearts."
    ],
    [
      "Philippians", 4, "4:19",
      "God will supply the needs of the generous Philippian believers according to his riches in glory.",
      "Conditional",
      "Providential promise",
      "The immediate context is the Philippians' generous support of gospel ministry, not an unrestricted promise of material wealth. Cross-references: 4:19 → Malachi 3:10, John 20:17. Concordances: 4:19 → supply, need, riches."
    ],
    [
      "Colossians", 1, "1:5, 12",
      "A hope and inheritance are reserved in heaven for God's saints.",
      "Future",
      "Present possession by promise; complete inheritance future",
      "Believers presently belong to Christ and await the full inheritance. Cross-references: 1:5 → Psalms 31:19, Acts 24:15; 1:12 → Isaiah 60:19, Matthew 25:34. Concordances: 1:5 → whereof, gospel, hope; 1:12 → partakers, giving, thanks."
    ],
    [
      "Colossians", 1, "1:22–23",
      "Christ will present believers holy and blameless if they continue grounded in the faith.",
      "Conditional",
      "Sanctification ongoing; final presentation future",
      "Paul connects final presentation with persevering faith in the gospel. Cross-references: 1:22 → Job 15:15, Luke 1:75; 1:23 → Deuteronomy 2:25, Matthew 7:24. Concordances: 1:22 → unreproveable, unblameable, present; 1:23 → grounded, settled, creature."
    ],
    [
      "Colossians", 1, "1:26–27",
      "The formerly hidden mystery, Christ among the Gentiles as the hope of glory, is now revealed.",
      "Partial / ongoing",
      "Mystery revealed; final glory future",
      "Gentiles presently receive Christ, while complete glory awaits resurrection. Cross-references: 1:26 → Psalms 25:14, Matthew 13:11; 1:27 → Psalms 16:9, Matthew 13:11. Concordances: 1:26 → ages, mystery, manifest; 1:27 → mystery, riches, gentiles."
    ],
    [
      "Colossians", 2, "2:14–17",
      "Old-covenant ordinances and ceremonial shadows find their substance and fulfillment in Christ.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Christ's cross canceled the condemning record, and the ceremonial shadows point to him. Cross-references: 2:14 → Isaiah 43:25, Acts 3:19; 2:15 → Genesis 3:15, Luke 10:18; 2:16 → Ezekiel 4:14, Romans 14:10; 2:17 → Matthew 11:28, Hebrews 4:1. Concordances: 2:14 → blotting, handwriting, nailing; 2:15 → triumphing, principalities, powers; 2:16 → holyday, respect, moon; 2:17 → shadow, body, christ."
    ],
    [
      "Colossians", 2, "2:15",
      "Christ has disarmed hostile principalities and powers and triumphed over them through the cross.",
      "Fulfilled",
      "Decisive victory fulfilled; final removal future",
      "The cross broke the hostile powers' claim, although their final destruction remains future. Cross-references: 2:15 → Genesis 3:15, Luke 10:18. Concordances: 2:15 → triumphing, principalities, powers."
    ],
    [
      "Colossians", 3, "3:4",
      "When Christ appears, believers will also appear with him in glory.",
      "Future",
      "Future",
      "Christ's visible appearing and the public glorification of believers remain future. Cross-references: 3:4 → Isaiah 25:8, Matthew 13:43. Concordances: 3:4 → appear, glory, life."
    ],
    [
      "Colossians", 3, "3:5–7",
      "God's wrath will come because of persistent sexual immorality, greed and idolatry.",
      "Future",
      "Historical judgments occur; final wrath future",
      "The warning points toward final judgment upon unrepentant sin. Cross-references: 3:5 → Exodus 37:22, Romans 6:6; 3:6 → Isaiah 57:4, Ephesians 5:6; 3:7 → Romans 6:19, 1 Corinthians 6:11. Concordances: 3:5 → mortify, inordinate, concupiscence; 3:6 → disobedience, sake, wrath; 3:7 → lived, walked, some."
    ],
    [
      "Colossians", 3, "3:23–25",
      "Faithful servants will receive the inheritance from Christ, while wrongdoers will receive for their wrongdoing.",
      "Future",
      "Final recompense future",
      "Christ will judge impartially, regardless of earthly social position. Cross-references: 3:23 → 2 Chronicles 31:21, Matthew 6:16; 3:24 → Genesis 15:1, Matthew 5:12; 3:25 → Leviticus 19:15, Romans 2:11. Concordances: 3:23 → heartily, whatsoever, do; 3:24 → knowing, reward, receive; 3:25 → wrong, respect, persons."
    ],
    [
      "1 Thessalonians", 1, "1:9–10",
      "Believers await God's risen Son from heaven, who delivers them from the coming wrath.",
      "Future",
      "Resurrection fulfilled; heavenly return and final deliverance future",
      "Jesus has been raised and will return to save his people from final wrath. Cross-references: 1:9 → Isaiah 2:17, Acts 26:17; 1:10 → Genesis 49:18, Matthew 1:21. Concordances: 1:9 → entering, true, idols; 1:10 → raised, wait, wrath."
    ],
    [
      "1 Thessalonians", 2, "2:14–16",
      "Persistent persecutors face divine wrath to the uttermost.",
      "Partial / ongoing",
      "Historical judgment occurred; final wrath future",
      "Jerusalem's destruction may form part of the historical judgment, while final accountability remains future. Cross-references: 2:14 → Acts 8:1, 1 Corinthians 7:17; 2:15 → Esther 3:8, Matthew 5:12; 2:16 → Genesis 15:16, Matthew 3:7. Concordances: 2:14 → countrymen, followers, churches; 2:15 → persecuted, contrary, please; 2:16 → forbidding, alway, uttermost."
    ],
    [
      "1 Thessalonians", 2, "2:19–20",
      "Faithful converts will be Paul's joy and crown before Christ at his coming.",
      "Future",
      "Spiritual fruit present; final reward future",
      "The Thessalonian church already brought Paul joy, while presentation before Christ awaits his return. Cross-references: 2:19 → Isaiah 62:3, Matthew 16:27; 2:20 → Proverbs 17:6, 1 Corinthians 11:7. Concordances: 2:19 → rejoicing, crown, coming; 2:20 → joy, glory, our."
    ],
    [
      "1 Thessalonians", 3, "3:3–4",
      "Christians are appointed to affliction, as Paul had previously foretold.",
      "Fulfilled",
      "Fulfilled and continuing",
      "The Thessalonians experienced persecution, confirming Paul's warning. Cross-references: 3:3 → Job 23:14, Matthew 24:9; 3:4 → John 16:1, Acts 20:24. Concordances: 3:3 → thereunto, afflictions, moved; 3:4 → tribulation, suffer, verily."
    ],
    [
      "1 Thessalonians", 3, "3:12–13",
      "God will establish believers blameless in holiness at Christ's coming with all his saints.",
      "Future",
      "Sanctification ongoing; complete establishment future",
      "The church awaits Christ's coming and final holiness. Cross-references: 3:12 → Psalms 115:4, 2 Corinthians 9:10; 3:13 → Zechariah 14:5, 1 Corinthians 1:7. Concordances: 3:12 → abound, increase, love; 3:13 → unblameable, stablish, holiness."
    ],
    [
      "1 Thessalonians", 4, "4:13–18",
      "At the Lord's descent, dead believers will rise first and living believers will be caught up with them to meet the Lord and remain with him.",
      "Future",
      "Future resurrection and gathering",
      "Interpretations differ over the timing relative to tribulation and millennium, but the event itself remains future. Cross-references: 4:13 → 2 Samuel 12:19, John 11:24; 4:14 → Genesis 49:19, Matthew 24:31; 4:15 → 1 Kings 13:1, 1 Corinthians 15:51; 4:16 → Numbers 23:21, Matthew 16:27; 4:17 → 2 Kings 2:11, Matthew 26:64; 4:18 → Isaiah 40:1, Luke 21:28. Concordances: 4:13 → ignorant, asleep, sorrow; 4:14 → sleep, rose, believe; 4:15 → prevent, asleep, remain; 4:16 → archangel, trump, descend; 4:17 → caught, air, clouds; 4:18 → comfort, wherefore, another."
    ],
    [
      "1 Thessalonians", 5, "5:1–5",
      "The day of the Lord will come unexpectedly upon the unprepared like a thief and sudden labor pains.",
      "Future",
      "Future",
      "The appointed time remains unknown. Cross-references: 5:1 → Matthew 24:36, Mark 13:30; 5:2 → Joshua 11:7, Matthew 24:42; 5:3 → Joshua 8:20, Matthew 23:33; 5:4 → Deuteronomy 28:15, Acts 26:18; 5:5 → Leviticus 11:16, Acts 26:18. Concordances: 5:1 → seasons, need, write; 5:2 → perfectly, thief, yourselves; 5:3 → sudden, safety, travail; 5:4 → overtake, thief, darkness; 5:5 → darkness, light, night."
    ],
    [
      "1 Thessalonians", 5, "5:9–10",
      "God has appointed believers to salvation through Christ rather than final wrath.",
      "Future",
      "Salvation possessed now; final deliverance future",
      "Christ died so that his people may live with him at his coming. Cross-references: 5:9 → Exodus 9:16, Matthew 26:24; 5:10 → Matthew 20:28, John 10:15. Concordances: 5:9 → obtain, appointed, salvation; 5:10 → wake, sleep, whether."
    ],
    [
      "1 Thessalonians", 5, "5:23–24",
      "God will sanctify and preserve believers blameless unto Christ's coming.",
      "Future",
      "Sanctification ongoing; completion future",
      "The promise rests upon God's faithfulness while calling believers to persevering holiness. Cross-references: 5:23 → Ezekiel 37:28, Luke 1:46; 5:24 → Numbers 23:19, Matthew 24:35. Concordances: 5:23 → blameless, preserved, wholly; 5:24 → calleth, faithful, who."
    ],
    [
      "2 Thessalonians", 1, "1:5–10",
      "At Christ's revelation from heaven with mighty angels, persecuted believers will receive rest and unrepentant opponents will receive judgment.",
      "Future",
      "Final fulfillment future",
      "Christ's universally visible return and final recompense have not yet occurred. Cross-references: 1:5 → Psalms 50:6, Luke 20:35; 1:6 → Exodus 23:22, Colossians 3:25; 1:7 → Isaiah 57:2, Matthew 5:10; 1:8 → Deuteronomy 4:30, Matthew 25:41; 1:9 → Genesis 4:16, Matthew 7:23; 1:10 → Numbers 23:23, Matthew 7:22. Concordances: 1:5 → token, manifest, counted; 1:6 → tribulation, recompense, trouble; 1:7 → revealed, troubled, angels; 1:8 → flaming, taking, vengeance; 1:9 → punished, everlasting, destruction; 1:10 → admired, glorified, testimony."
    ],
    [
      "2 Thessalonians", 1, "1:10–12",
      "Christ will be glorified in his saints at his coming.",
      "Future",
      "Future",
      "The public glorification of Christ in his completed people awaits his return. Cross-references: 1:10 → Numbers 23:23, Matthew 7:22; 1:11 → Isaiah 25:9, Mark 4:28; 1:12 → Genesis 18:18, Philippians 2:9. Concordances: 1:10 → admired, glorified, testimony; 1:11 → fulfil, calling, count; 1:12 → glorified, grace, christ."
    ],
    [
      "2 Thessalonians", 2, "2:1–4",
      "The day of Christ will not arrive until the falling away occurs and the man of sin is revealed and exalts himself in God's temple.",
      "Future",
      "Fulfillment and interpretation disputed",
      "Preterist, historicist and futurist interpretations identify the falling away, temple and man of sin differently. Cross-references: 2:1 → Genesis 49:10, Matthew 24:31; 2:2 → Isaiah 26:3, Matthew 24:4; 2:3 → Daniel 7:25, Matthew 24:4; 2:4 → Isaiah 14:13, Revelation 13:6. Concordances: 2:1 → gathering, beseech, coming; 2:2 → shaken, letter, soon; 2:3 → perdition, falling, deceive; 2:4 → opposeth, exalteth, shewing."
    ],
    [
      "2 Thessalonians", 2, "2:5–8",
      "A restraining power will operate until removed, after which the wicked one will be revealed and destroyed by Christ's coming.",
      "Future",
      "Future or partially historical; identity disputed",
      "Proposed restrainers include the Roman order, civil government, the Holy Ghost, angelic power and divine timing. Cross-references: 2:5 → Luke 24:6, John 16:4; 2:6 → 2 Thessalonians 2:3, 2 Thessalonians 2:8; 2:7 → Acts 20:29, 1 John 2:18; 2:8 → 2 Samuel 23:7, Matthew 13:38. Concordances: 2:5 → remember, told, yet; 2:6 → withholdeth, revealed, might; 2:7 → letteth, mystery, already; 2:8 → brightness, revealed, consume."
    ],
    [
      "2 Thessalonians", 2, "2:9–12",
      "The lawless one's coming will involve satanic signs and deception, while those rejecting truth will receive strong delusion and judgment.",
      "Future",
      "Historical patterns exist; complete fulfillment disputed",
      "Deceptive religious power has appeared throughout history, but futurists expect a climactic final fulfillment. Cross-references: 2:9 → Exodus 8:7, Matthew 24:24; 2:10 → Proverbs 1:7, Matthew 13:11; 2:11 → 1 Kings 22:18, Matthew 24:5; 2:12 → Deuteronomy 32:35, Mark 16:16. Concordances: 2:9 → working, satan, signs; 2:10 → deceivableness, unrighteousness, saved; 2:11 → delusion, believe, lie; 2:12 → damned, unrighteousness, pleasure."
    ],
    [
      "2 Thessalonians", 2, "2:13–14",
      "Those called through the gospel will obtain the glory of the Lord Jesus Christ.",
      "Future",
      "Salvation underway; final glory future",
      "Believers presently receive sanctification and await glorification. Cross-references: 2:13 → Deuteronomy 33:12, Luke 1:75; 2:14 → Psalms 16:11, Matthew 25:21. Concordances: 2:13 → belief, sanctification, alway; 2:14 → obtaining, whereunto, gospel."
    ],
    [
      "2 Thessalonians", 3, "3:3",
      "The faithful Lord will establish believers and protect them from evil.",
      "Ongoing",
      "Ongoing preservation promise",
      "The promise concerns spiritual establishment and protection without guaranteeing absence of persecution. Cross-references: 3:3 → Genesis 48:16, 1 Corinthians 1:9. Concordances: 3:3 → stablish, faithful, keep."
    ],
    [
      "1 Timothy", 2, "2:15",
      "The woman will be saved in childbearing if believers continue in faith, love, holiness and sobriety.",
      "Disputed",
      "Meaning disputed",
      "Interpretations include preservation through childbirth, salvation through the birth of the Messiah, or perseverance in faithful domestic vocation. The verse is not a guarantee that every godly woman survives childbirth. Cross-references: 2:15 → Genesis 3:15, Matthew 1:21. Concordances: 2:15 → childbearing, sobriety, charity."
    ],
    [
      "1 Timothy", 4, "4:1–5",
      "In later times, some will depart from the faith, follow deceiving spirits and forbid marriage and certain foods.",
      "Fulfilled",
      "Fulfilled historically and continuing",
      "Ascetic and apostate teachings appeared early in church history and have recurred. Cross-references: 4:1 → Deuteronomy 4:30, Matthew 24:5; 4:2 → 1 Kings 22:22, Matthew 7:15; 4:3 → Daniel 11:37, John 8:31; 4:4 → Genesis 1:31, Acts 11:7; 4:5 → Genesis 1:25, Luke 4:4. Concordances: 4:1 → seducing, expressly, doctrines; 4:2 → seared, hypocrisy, conscience; 4:3 → forbidding, commanding, abstain; 4:4 → thanksgiving, creature, refused; 4:5 → sanctified, prayer, word."
    ],
    [
      "1 Timothy", 4, "4:8",
      "Godliness carries promise for the present life and the life to come.",
      "Partial / ongoing",
      "Present spiritual benefit fulfilled; future life awaiting completion",
      "Godliness does not guarantee freedom from suffering but possesses enduring value and eternal promise. Cross-references: 4:8 → Deuteronomy 28:1, Matthew 5:3. Concordances: 4:8 → bodily, profiteth, exercise."
    ],
    [
      "1 Timothy", 4, "4:16",
      "Timothy's perseverance in sound teaching will save both himself and those hearing him.",
      "Conditional",
      "Ongoing ministry promise",
      "The language describes God's use of faithful gospel ministry, not salvation earned by Timothy. Cross-references: 4:16 → Isaiah 55:11, Mark 13:9. Concordances: 4:16 → doing, continue, doctrine."
    ],
    [
      "1 Timothy", 5, "5:24–25",
      "Some sins and good works are immediately visible, while others will be revealed later.",
      "Future",
      "Partly fulfilled continually; complete disclosure future",
      "Hidden conduct is sometimes exposed in history and will be fully disclosed at judgment. Cross-references: 5:24 → Jeremiah 2:34, Acts 1:16; 5:25 → Psalms 37:5, Matthew 5:16. Concordances: 5:24 → beforehand, follow, going; 5:25 → beforehand, otherwise, manifest."
    ],
    [
      "1 Timothy", 6, "6:6–10",
      "Those pursuing riches through covetousness will fall into temptation, destruction and sorrow.",
      "Ongoing",
      "Continuing moral warning",
      "The results appear throughout history and culminate in judgment for unrepentant greed. Cross-references: 6:6 → Exodus 2:21, Matthew 6:32; 6:7 → Job 1:21, Luke 12:20; 6:8 → Genesis 28:20, Matthew 6:25; 6:9 → Isaiah 5:8, Matthew 26:15; 6:10 → 2 Kings 5:27, Acts 1:16. Concordances: 6:6 → contentment, godliness, gain; 6:7 → carry, certain, can; 6:8 → content, therewith, food; 6:9 → drown, hurtful, perdition; 6:10 → coveted, pierced, erred."
    ],
    [
      "1 Timothy", 6, "6:13–16",
      "Jesus Christ will appear at the divinely appointed time as King of kings and Lord of lords.",
      "Future",
      "Future appearing",
      "Christ's public return remains future. Cross-references: 6:13 → Deuteronomy 32:39, John 5:21; 6:14 → 1 Chronicles 28:9, 1 Corinthians 1:8; 6:15 → Jeremiah 46:18, Revelation 17:14; 6:16 → Deuteronomy 32:40, John 6:46. Concordances: 6:13 → quickeneth, pontius, witnessed; 6:14 → unrebukeable, appearing, spot; 6:15 → potentate, lords, times; 6:16 → immortality, approach, dwelling."
    ],
    [
      "1 Timothy", 6, "6:17–19",
      "Generous believers will store treasure for the future and lay hold upon eternal life.",
      "Conditional",
      "Present obedience with future reward",
      "Generosity demonstrates hope in God and prepares for the coming age. Cross-references: 6:17 → Deuteronomy 6:10, Matthew 6:32; 6:18 → Isaiah 32:8, Acts 11:29; 6:19 → Psalms 17:14, Matthew 10:41. Concordances: 6:17 → uncertain, richly, highminded; 6:18 → communicate, distribute, willing; 6:19 → laying, store, eternal."
    ],
    [
      "2 Timothy", 1, "1:12",
      "Christ is able to preserve what Paul entrusted to him until the final day.",
      "Future",
      "Preservation ongoing; final vindication future",
      "Paul's confidence extends beyond death to Christ's judgment and kingdom. Cross-references: 1:12 → Isaiah 12:2, Matthew 7:22. Concordances: 1:12 → persuaded, committed, suffer."
    ],
    [
      "2 Timothy", 2, "2:11–13",
      "Those who die with Christ will live with him; those who endure will reign; those denying him will be denied.",
      "Conditional",
      "Spiritual life present; resurrection and reign future",
      "The saying combines present union with Christ and future reward or judgment. Cross-references: 2:11 → John 14:19, Romans 6:5; 2:12 → Proverbs 30:9, Matthew 10:33; 2:13 → Numbers 23:19, Matthew 24:35. Concordances: 2:11 → faithful, live, dead; 2:12 → deny, suffer, reign; 2:13 → deny, abideth, faithful."
    ],
    [
      "2 Timothy", 2, "2:19–21",
      "Those cleansing themselves from dishonor will become vessels prepared for the Master's use.",
      "Conditional",
      "Ongoing spiritual promise",
      "Faithful separation from error prepares believers for useful service. Cross-references: 2:19 → Psalms 1:6, Matthew 7:23; 2:20 → Exodus 27:3, Ephesians 2:22; 2:21 → Isaiah 1:25, Acts 9:15. Concordances: 2:19 → nameth, seal, standeth; 2:20 → dishonour, vessels, wood; 2:21 → purge, use, vessel."
    ],
    [
      "2 Timothy", 3, "3:1–5",
      "Perilous times will come in the last days, characterized by self-love, greed, pride, rebellion and empty religion.",
      "Fulfilled",
      "Fulfilled and continuing",
      "These characteristics were already appearing in the apostolic era and have continued. Cross-references: 3:1 → Genesis 49:1, 2 Thessalonians 2:3; 3:2 → Isaiah 10:15, Romans 11:18; 3:3 → Genesis 49:7, Matthew 10:21; 3:4 → Romans 11:20, 1 Timothy 6:17; 3:5 → Isaiah 29:13, Matthew 7:15. Concordances: 3:1 → perilous, last, times; 3:2 → boasters, blasphemers, unthankful; 3:3 → trucebreakers, incontinent, despisers; 3:4 → traitors, heady, highminded; 3:5 → denying, godliness, form."
    ],
    [
      "2 Timothy", 3, "3:12",
      "All who desire to live godly lives in Christ Jesus will suffer persecution.",
      "Ongoing",
      "Fulfilled repeatedly",
      "Christian disciples throughout history have experienced varying forms of hostility and persecution. Cross-references: 3:12 → Joshua 17:14, Matthew 5:10. Concordances: 3:12 → persecution, godly, suffer."
    ],
    [
      "2 Timothy", 3, "3:13",
      "Evil people and deceivers will grow worse, deceiving and being deceived.",
      "Ongoing",
      "Fulfilled and continuing",
      "The prophecy describes the continuing development and mutual corruption of false teachers. Cross-references: 3:13 → Ezekiel 14:9, 2 Thessalonians 2:6. Concordances: 3:13 → seducers, deceiving, wax."
    ],
    [
      "2 Timothy", 4, "4:1",
      "Jesus Christ will judge the living and the dead at his appearing and kingdom.",
      "Future",
      "Final fulfillment future",
      "The universal judgment has not yet occurred. Cross-references: 4:1 → Psalms 50:6, Matthew 16:27. Concordances: 4:1 → appearing, quick, charge."
    ],
    [
      "2 Timothy", 4, "4:3–4",
      "A time will come when people reject sound doctrine and gather teachers who satisfy their own desires.",
      "Fulfilled",
      "Fulfilled and continuing",
      "Selective, desire-driven rejection of apostolic teaching appeared early and continues. Cross-references: 4:3 → 1 Kings 22:18, Luke 6:26; 4:4 → Proverbs 1:32, 2 Peter 1:16. Concordances: 4:3 → itching, teachers, lusts; 4:4 → fables, ears, truth."
    ],
    [
      "2 Timothy", 4, "4:6–8",
      "Paul's death is near, and a crown of righteousness awaits him and all who love Christ's appearing.",
      "Partial / ongoing",
      "Paul's death fulfilled; final crown future",
      "Early Christian testimony reports Paul's martyrdom under Nero. The crown will be awarded by Christ at the final day. Cross-references: 4:6 → Genesis 50:24, Philippians 1:23; 4:7 → Judges 3:2, Acts 20:24; 4:8 → Genesis 18:25, Matthew 7:22. Concordances: 4:6 → departure, ready, offered; 4:7 → course, finished, fought; 4:8 → appearing, henceforth, crown."
    ],
    [
      "2 Timothy", 4, "4:18",
      "The Lord will preserve Paul unto his heavenly kingdom.",
      "Fulfilled",
      "Spiritual preservation fulfilled",
      "Paul did not claim immunity from execution but confidence that evil could not prevent his final entrance into Christ's kingdom. Cross-references: 4:18 → Psalms 37:28, Matthew 13:43. Concordances: 4:18 → heavenly, preserve, amen."
    ],
    [
      "Titus", 2, "2:11–14",
      "Believers await the blessed hope and glorious appearing of the great God and Savior Jesus Christ.",
      "Future",
      "Redemption accomplished; appearing future",
      "Christ gave himself to redeem and purify a people and will appear in glory. Cross-references: 2:11 → Psalms 96:10, Matthew 28:19; 2:12 → Isaiah 55:6, Matthew 3:8; 2:13 → Job 19:25, Matthew 16:27; 2:14 → Exodus 15:16, Matthew 1:21. Concordances: 2:11 → appeared, bringeth, salvation; 2:12 → worldly, soberly, denying; 2:13 → appearing, looking, saviour; 2:14 → peculiar, zealous, purify."
    ],
    [
      "Titus", 3, "3:4–7",
      "Those justified by God's grace become heirs according to the hope of eternal life.",
      "Future",
      "Justification present; full inheritance future",
      "Believers presently possess eternal life by promise and await its complete inheritance. Cross-references: 3:4 → Romans 5:20, Hebrews 9:26; 3:5 → Isaiah 57:12, Luke 1:50; 3:6 → Isaiah 32:15, John 7:37; 3:7 → Romans 3:24, Galatians 3:29. Concordances: 3:4 → saviour, kindness, appeared; 3:5 → regeneration, renewing, washing; 3:6 → abundantly, saviour, shed; 3:7 → heirs, justified, eternal."
    ]
  ];
  /*
   * Add Pack 9 rows.
   */
  data.push(...pack9Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order through Philemon.
   */
  const pack9BookOrder = [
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
    "John",
    "Acts",
    "Romans",
    "1 Corinthians",
    "2 Corinthians",
    "Galatians",
    "Ephesians",
    "Philippians",
    "Colossians",
    "1 Thessalonians",
    "2 Thessalonians",
    "1 Timothy",
    "2 Timothy",
    "Titus",
    "Philemon"
  ];
  const pack9ChapterCounts = {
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
    "John": 21,
    "Acts": 28,
    "Romans": 16,
    "1 Corinthians": 16,
    "2 Corinthians": 13,
    "Galatians": 6,
    "Ephesians": 6,
    "Philippians": 4,
    "Colossians": 4,
    "1 Thessalonians": 5,
    "2 Thessalonians": 3,
    "1 Timothy": 6,
    "2 Timothy": 4,
    "Titus": 3,
    "Philemon": 1
  };
  const pack9NewBooks = [
    "Acts",
    "Romans",
    "1 Corinthians",
    "2 Corinthians",
    "Galatians",
    "Ephesians",
    "Philippians",
    "Colossians",
    "1 Thessalonians",
    "2 Thessalonians",
    "1 Timothy",
    "2 Timothy",
    "Titus",
    "Philemon"
  ];
  /*
   * Add automatic rows for chapters without a separately
   * catalogued prophetic unit.
   */
  pack9NewBooks.forEach(book => {
    for (
      let chapter = 1;
      chapter <= pack9ChapterCounts[book];
      chapter++
    ) {
      const chapterHasEntry = data.some(row =>
        row.book === book &&
        Number(row.chapter) === chapter
      );
      if (!chapterHasEntry) {
        let explanation =
          "This chapter contains narrative, doctrine, ethical " +
          "instruction or pastoral counsel but no separately " +
          "catalogued predictive prophecy under the stated method.";
        if (book === "Philemon") {
          explanation =
            "Paul expresses a personal hope that he may be restored " +
            "to Philemon through prayer, but the letter contains no " +
            "new explicit divine predictive oracle.";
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
  if (!document.getElementById("pack9FutureStyle")) {
    const style = document.createElement("style");
    style.id = "pack9FutureStyle";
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
  const pack9CategoryOrder = [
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
  pack9CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previouslySelectedCategory &&
    pack9CategoryOrder.includes(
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
    pack9BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (
    pack9BookOrder.includes(previouslySelectedBook)
  ) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild chapter filter.
   */
  function rebuildPack9ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack9ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack9ChapterCounts));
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
  rebuildPack9ChapterFilter();
  /*
   * Canonical sorting through Philemon.
   */
  compareRows = function(a, b) {
    const bookA = pack9BookOrder.indexOf(a.book);
    const bookB = pack9BookOrder.indexOf(b.book);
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
   * Filtering through Philemon.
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
      rebuildPack9ChapterFilter();
      renderTable();
    }
  );
  /*
   * Reset support.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack9ChapterFilter();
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
  function pack9CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack9CSV() {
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
          row.map(pack9CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-philemon.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack9CSV
  );
  /*
   * Update title and subtitle.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Philemon",
    "Books 1–57: Genesis through Philemon — " +
      "book-by-book and chapter-by-chapter"
  );
  /*
   * Add interpretation note.
   */
  const notice = document.querySelector(".notice");
  if (
    notice &&
    !document.getElementById("pack9InterpretationNote")
  ) {
    const note = document.createElement("div");
    note.id = "pack9InterpretationNote";
    note.style.marginTop = "10px";
    note.innerHTML =
      "<strong>Acts–Philemon note:</strong> This pack " +
      "distinguishes apostolic fulfillment of Old Testament " +
      "prophecy, short-term Spirit-given predictions, gospel " +
      "promises and future resurrection or judgment passages. " +
      "Romans 11, 1 Corinthians 13, 1 Thessalonians 4 and " +
      "2 Thessalonians 2 are marked <em>future</em>, " +
      "<em>partial</em> or <em>disputed</em> where major " +
      "interpretive systems differ.";
    notice.appendChild(note);
  }
  renderTable();
})();
