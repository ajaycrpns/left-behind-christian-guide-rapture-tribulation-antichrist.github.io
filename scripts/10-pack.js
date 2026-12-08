
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 10: Hebrews through Jude
   *
   * Requires:
   *   Base Genesis file
   *   Data Packs 2–9
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 10 requires the Genesis–Philemon tracker " +
      "with Packs 2–9 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack10Loaded === "true") {
    console.warn("Prophecy Data Pack 10 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack10Loaded = "true";
  const pack10Rows = [
    [
      "Hebrews", 1, "1:1–2",
      "The prophetic revelation formerly given through the prophets has reached its climactic fulfillment in God's Son during the last days.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus is presented as the final and supreme revelation of God, the appointed heir and the one through whom God made the worlds. Cross-references: 1:1 → Genesis 3:15, Luke 1:55; 1:2 → Genesis 49:1, Matthew 21:38. Concordances: 1:1 → sundry, manners, divers; 1:2 → worlds, heir, last."
    ],
    [
      "Hebrews", 1, "1:5",
      "Psalm 2 and the Davidic covenant's Father-Son promise are applied to Christ.",
      "Fulfilled",
      "Fulfilled in Christ's identity and exaltation",
      "Hebrews applies Psalm 2:7 and 2 Samuel 7:14 to Jesus. The language does not mean that Christ began to exist at his exaltation. Cross-references: 1:5 → 2 Samuel 7:14, Acts 13:33. Concordances: 1:5 → begotten, angels, time."
    ],
    [
      "Hebrews", 1, "1:6",
      "God's angels are commanded to worship the firstbegotten Son when he is brought into the world.",
      "Partial / ongoing",
      "Fulfilled in Christ's incarnation and exaltation; timing disputed",
      "Angels worshipped and proclaimed Christ at his birth. Some interpret the verse as also referring to his future return. Cross-references: 1:6 → Deuteronomy 32:43, John 3:16. Concordances: 1:6 → firstbegotten, bringeth, angels."
    ],
    [
      "Hebrews", 1, "1:8–12",
      "Psalm 45 and Psalm 102's descriptions of an everlasting divine throne and unchanging Creator are applied to the Son.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Hebrews identifies Jesus as the eternal royal Son whose years do not fail even when creation changes. Cross-references: 1:8 → Deuteronomy 2:37, Matthew 1:23; 1:9 → Psalms 2:2, Luke 4:18; 1:10 → Isaiah 42:5, Revelation 3:14; 1:11 → Isaiah 34:4, Matthew 24:35; 1:12 → Exodus 3:14, John 8:58. Concordances: 1:8 → sceptre, throne, righteousness; 1:9 → fellows, gladness, hated; 1:10 → foundation, beginning, heavens; 1:11 → remainest, wax, garment; 1:12 → fold, vesture, changed."
    ],
    [
      "Hebrews", 1, "1:13",
      "The Son will remain at God's right hand until all his enemies are made his footstool.",
      "Partial / ongoing",
      "Enthronement fulfilled; complete subjection future",
      "Christ is exalted at God's right hand. 1 Corinthians 15:25–26 says he must reign until every enemy, including death, is defeated. Cross-references: 1:13 → Joshua 10:24, Matthew 22:44. Concordances: 1:13 → footstool, angels, sit."
    ],
    [
      "Hebrews", 2, "2:1–4",
      "Those neglecting the salvation announced by Christ and confirmed by signs will not escape divine judgment.",
      "Conditional",
      "Ongoing warning with final consequences",
      "The warning applies to those who knowingly reject the authenticated gospel. Cross-references: 2:1 → 1 Chronicles 22:13, Luke 9:44; 2:2 → Numbers 11:33, 1 Corinthians 10:5; 2:3 → Isaiah 12:2, Matthew 4:17; 2:4 → Daniel 4:35, Mark 16:20. Concordances: 2:1 → slip, earnest, heed; 2:2 → disobedience, stedfast, recompence; 2:3 → neglect, confirmed, escape; 2:4 → bearing, miracles, divers."
    ],
    [
      "Hebrews", 2, "2:5–9",
      "Psalm 8's promise that all things will be placed under humanity's representative is fulfilled in Jesus, though complete subjection is not yet visible.",
      "Partial / ongoing",
      "Christ crowned with glory; universal subjection future",
      "Jesus was humbled, suffered death and was crowned with glory. Hebrews explicitly says that all things are not yet visibly under him. Cross-references: 2:5 → 2 Peter 3:13, Revelation 11:15; 2:6 → Genesis 50:24, Luke 1:68; 2:7 → Psalms 8:5, 2 Timothy 2:5; 2:8 → Psalms 2:6, Matthew 28:18; 2:9 → Genesis 3:15, Matthew 6:28. Concordances: 2:5 → subjection, whereof, angels; 2:6 → visitest, mindful, testified; 2:7 → crownedst, madest, lower; 2:8 → subjection, nothing, feet; 2:9 → suffering, crowned, lower."
    ],
    [
      "Hebrews", 2, "2:10–13",
      "Psalm 22 and Isaiah's words concerning the Messiah's brethren and children are applied to Christ and his people.",
      "Fulfilled",
      "Fulfilled in Christ's identification with believers",
      "The risen Christ brings many sons to glory and is not ashamed to call the sanctified his brethren. Cross-references: 2:10 → Genesis 18:25, Luke 13:32; 2:11 → Matthew 25:40, Mark 8:38; 2:12 → Psalms 22:22, John 18:20; 2:13 → Isaiah 8:17, Matthew 27:43. Concordances: 2:10 → sufferings, bringing, perfect; 2:11 → sanctifieth, sanctified, ashamed; 2:12 → church, declare, sing; 2:13 → trust, given, again."
    ],
    [
      "Hebrews", 2, "2:14–18",
      "Through death, Christ will destroy the devil's death-holding power, deliver those in bondage to fear and help Abraham's seed.",
      "Partial / ongoing",
      "Decisive victory fulfilled; final destruction future",
      "Christ defeated the devil's condemning claim through his death and resurrection. Revelation 20 describes Satan's final removal. Cross-references: 2:14 → Genesis 3:15, Matthew 25:41; 2:15 → Job 18:11, Luke 1:74; 2:16 → Genesis 22:18, Romans 4:16; 2:17 → Isaiah 11:5, Romans 5:10; 2:18 → John 10:29, 1 Corinthians 10:13. Concordances: 2:14 → partakers, forasmuch, devil; 2:15 → lifetime, subject, bondage; 2:16 → nature, angels, verily; 2:17 → behoved, pertaining, reconciliation; 2:18 → succour, tempted, suffered."
    ],
    [
      "Hebrews", 3, "3:6, 14",
      "Those who hold their confidence and hope firmly to the end will share in Christ's house and covenant benefits.",
      "Conditional",
      "Ongoing perseverance promise",
      "Hebrews presents enduring faith as the evidence of genuine participation in Christ. Cross-references: 3:6 → Psalms 2:6, Matthew 10:22; 3:14 → Romans 11:17, Ephesians 3:6. Concordances: 3:6 → firm, rejoicing, confidence; 3:14 → stedfast, partakers, confidence."
    ],
    [
      "Hebrews", 3, "3:7–19",
      "Psalm 95's wilderness warning is applied to Christians: hardened unbelief prevents entrance into God's rest.",
      "Conditional",
      "Historical example fulfilled; warning ongoing",
      "The unbelieving wilderness generation died without entering Canaan. Hebrews uses their history to warn professing Christians. Cross-references: 3:7 → 2 Samuel 23:2, Matthew 22:43; 3:8 → Numbers 14:22, Matthew 13:15; 3:9 → Numbers 14:33, Acts 13:8; 3:10 → Isaiah 28:7, John 3:19; 3:11 → Numbers 14:20, Deuteronomy 1:34; 3:12 → Genesis 8:21, Matthew 24:4; 3:13 → Obadiah 1:3, 1 Thessalonians 4:18; 3:14 → Romans 11:17, Ephesians 3:6; 3:15 → Psalms 95:7, Hebrews 3:7; 3:16 → Numbers 14:24, Romans 11:4; 3:17 → Numbers 14:22, 1 Corinthians 10:1; 3:18 → Numbers 14:23, Deuteronomy 1:34; 3:19 → Mark 16:16, John 3:18. Concordances: 3:7 → ghost, wherefore, voice; 3:8 → provocation, harden, temptation; 3:9 → proved, tempted, forty; 3:10 → alway, err, grieved; 3:11 → sware, enter, wrath; 3:12 → departing, unbelief, heed; 3:13 → deceitfulness, exhort, hardened; 3:14 → stedfast, partakers, confidence; 3:15 → provocation, harden, hearts; 3:16 → provoke, howbeit, some; 3:17 → carcases, grieved, sinned; 3:18 → sware, believed, enter; 3:19 → unbelief, enter, could."
    ],
    [
      "Hebrews", 4, "4:1–11",
      "A promise of entering God's rest remains, and those who believe enter it while the disobedient fail to enter.",
      "Partial / ongoing",
      "Spiritual rest present; complete rest future",
      "Believers presently rest from attempts at self-justification and await the completed Sabbath-rest of God's kingdom. Cross-references: 4:1 → Numbers 14:34, Matthew 7:21; 4:2 → Acts 3:26, Romans 10:16; 4:3 → Isaiah 28:12, Matthew 11:28; 4:4 → Genesis 2:1, Exodus 20:11; 4:5 → Psalms 95:11, Hebrews 3:11; 4:6 → Numbers 14:31, Matthew 21:43; 4:7 → 2 Samuel 23:1, Matthew 22:43; 4:8 → Deuteronomy 25:19, Acts 7:45; 4:9 → Exodus 16:30, Matthew 1:21; 4:10 → John 19:30, Revelation 14:13; 4:11 → Joshua 7:3, Matthew 7:13. Concordances: 4:1 → short, seem, entering; 4:2 → mixed, profit, preached; 4:3 → although, finished, sworn; 4:4 → seventh, certain, works; 4:5 → enter, rest, again; 4:6 → unbelief, remaineth, preached; 4:7 → limiteth, harden, hearts; 4:8 → afterward, rest, spoken; 4:9 → remaineth, rest, therefore; 4:10 → ceased, entered, works; 4:11 → example, unbelief, labour."
    ],
    [
      "Hebrews", 4, "4:14–16",
      "Those approaching God's throne through the great High Priest will obtain mercy and timely grace.",
      "Conditional",
      "Ongoing new-covenant promise",
      "Believers receive access to God through Jesus' continuing priestly ministry. Cross-references: 4:14 → Ezekiel 46:10, Mark 16:19; 4:15 → Isaiah 53:4, Matthew 8:16; 4:16 → Isaiah 27:11, Matthew 7:7. Concordances: 4:14 → profession, fast, seeing; 4:15 → feeling, points, infirmities; 4:16 → boldly, obtain, need."
    ],
    [
      "Hebrews", 5, "5:5–6",
      "Psalm 2 and Psalm 110's royal and Melchizedek priesthood promises are fulfilled in Christ.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus is identified as God's Son and eternal priest after the order of Melchizedek. Cross-references: 5:5 → Psalms 2:7, John 3:16; 5:6 → Psalms 110:4, Genesis 14:18. Concordances: 5:5 → begotten, glorified, high; 5:6 → melchisedec, order, another."
    ],
    [
      "Hebrews", 5, "5:8–9",
      "The perfected and obedient Son becomes the author of eternal salvation to those who obey him.",
      "Ongoing",
      "Redemption accomplished; salvation applied continually",
      "Christ completed his suffering and now grants eternal salvation to those who belong to him. Cross-references: 5:8 → Isaiah 50:5, John 6:38; 5:9 → Psalms 45:17, Matthew 7:24. Concordances: 5:8 → obedience, learned, suffered; 5:9 → author, eternal, obey."
    ],
    [
      "Hebrews", 6, "6:4–8",
      "Those who receive profound covenant privileges and then decisively fall away face judgment like unproductive ground destined for burning.",
      "Conditional",
      "Ongoing warning; theological interpretation disputed",
      "Calvinist, Arminian and covenantal interpretations differ over whether the people described were regenerate, temporarily enlightened or covenant participants who did not possess saving faith. Cross-references: 6:4 → Numbers 24:15, Matthew 7:21; 6:5 → Matthew 13:20, Mark 4:16; 6:6 → Isaiah 1:28, Matthew 23:31; 6:7 → Genesis 27:27, James 5:7; 6:8 → Genesis 3:17, Matthew 3:10. Concordances: 6:4 → enlightened, tasted, impossible; 6:5 → tasted, powers, world; 6:6 → afresh, renew, crucify; 6:7 → dressed, oft, drinketh; 6:8 → briers, cursing, beareth."
    ],
    [
      "Hebrews", 6, "6:9–12",
      "Faithful believers who continue in love, diligence, faith and patience will inherit God's promises.",
      "Conditional",
      "Inheritance partly possessed; complete fulfillment future",
      "Believers presently possess salvation by promise and await its final realization. Cross-references: 6:9 → Isaiah 57:15, Matthew 5:3; 6:10 → Deuteronomy 32:4, Matthew 10:42; 6:11 → Isaiah 32:17, Matthew 24:13; 6:12 → Jeremiah 6:16, Matthew 22:32. Concordances: 6:9 → accompany, persuaded, beloved; 6:10 → unrighteous, ministered, forget; 6:11 → assurance, diligence, desire; 6:12 → followers, promises, slothful."
    ],
    [
      "Hebrews", 6, "6:13–20",
      "God's oath-bound promise to Abraham guarantees blessing, multiplication and secure hope for the heirs of promise.",
      "Partial / ongoing",
      "Abrahamic promise fulfilled historically and in Christ; final inheritance future",
      "Abraham received descendants, and believers inherit covenant blessing through Christ. The heavenly inheritance remains ahead. Cross-references: 6:13 → 1 Chronicles 16:16, Luke 1:73; 6:14 → Genesis 22:17, Exodus 32:13; 6:15 → Genesis 12:2, Romans 4:17; 6:16 → Ezekiel 17:16, Matthew 23:20; 6:17 → Psalms 110:4, Romans 8:17; 6:18 → Genesis 19:22, Matthew 3:7; 6:19 → Isaiah 12:2, Romans 4:16; 6:20 → Numbers 18:28, John 14:2. Concordances: 6:13 → promise, swear, greater; 6:14 → multiplying, multiply, blessing; 6:15 → patiently, endured, obtained; 6:16 → confirmation, strife, oath; 6:17 → immutability, heirs, confirmed; 6:18 → immutable, impossible, consolation; 6:19 → anchor, veil, stedfast; 6:20 → forerunner, melchisedec, order."
    ],
    [
      "Hebrews", 7, "7:1–17",
      "Psalm 110's promise of an eternal priest after Melchizedek's order is fulfilled in Jesus rather than the temporary Levitical priesthood.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus possesses an indestructible life and permanent priesthood. Cross-references: 7:1 → Isaiah 41:2, Mark 5:7; 7:2 → 1 Samuel 8:15, Romans 3:26; 7:3 → Exodus 6:18, Matthew 4:3; 7:4 → Genesis 12:2, Acts 2:29; 7:5 → Genesis 35:11, Exodus 1:5; 7:6 → Genesis 12:2, Acts 3:25; 7:7 → Genesis 27:20, Luke 24:50; 7:8 → John 11:25, Revelation 1:18; 7:9 → Genesis 14:20, Romans 5:12; 7:10 → Genesis 35:11, 1 Kings 8:19; 7:11 → Galatians 2:21, Colossians 2:10; 7:12 → Isaiah 66:21, Acts 6:13; 7:13 → Numbers 17:5, 2 Chronicles 26:16; 7:14 → Genesis 49:10, Revelation 5:5; 7:15 → Psalms 110:4, Hebrews 7:3; 7:16 → Colossians 2:14, Revelation 1:18; 7:17 → Psalms 110:4, Hebrews 5:6. Concordances: 7:1 → salem, returning, melchisedec; 7:2 → salem, interpretation, tenth; 7:3 → descent, abideth, continually; 7:4 → patriarch, spoils, consider; 7:5 → priesthood, tithes, office; 7:6 → descent, promises, tithes; 7:7 → contradiction, less, better; 7:8 → witnessed, tithes, receiveth; 7:9 → payed, tithes, receiveth; 7:10 → melchisedec, met, loins; 7:11 → levitical, melchisedec, perfection; 7:12 → necessity, priesthood, change; 7:13 → attendance, pertaineth, tribe; 7:14 → evident, sprang, juda; 7:15 → evident, melchisedec, similitude; 7:16 → endless, carnal, commandment; 7:17 → testifieth, melchisedec, order."
    ],
    [
      "Hebrews", 7, "7:18–25",
      "Christ's unchanging priesthood enables him to save completely those who come to God through him.",
      "Ongoing",
      "Fulfilled through Christ's continuing intercession",
      "Unlike mortal Levitical priests, Jesus lives permanently and continually intercedes for believers. Cross-references: 7:18 → Galatians 3:15, 1 Timothy 4:8; 7:19 → Psalms 73:28, Galatians 3:24; 7:20 → Psalms 110:4, Hebrews 7:21; 7:21 → 1 Samuel 15:29, Psalms 110:4; 7:22 → Daniel 9:27, Matthew 26:28; 7:23 → 1 Chronicles 6:3, Nehemiah 12:10; 7:24 → 1 Samuel 2:35, Revelation 1:18; 7:25 → Isaiah 45:22, John 10:29. Concordances: 7:18 → disannulling, unprofitableness, weakness; 7:19 → bringing, draw, perfect; 7:20 → inasmuch, oath, without; 7:21 → melchisedec, repent, oath; 7:22 → testament, surety, better; 7:23 → continue, truly, suffered; 7:24 → unchangeable, continueth, priesthood; 7:25 → intercession, uttermost, liveth."
    ],
    [
      "Hebrews", 7, "7:26–28",
      "The law's temporary and weak high priests are surpassed by the eternally perfected Son.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus' once-for-all self-offering and eternal priesthood complete what the Levitical system anticipated. Cross-references: 7:26 → Psalms 68:18, Mark 16:19; 7:27 → Isaiah 53:10, Ephesians 2:22; 7:28 → Psalms 110:4, Luke 13:32. Concordances: 7:26 → harmless, undefiled, higher; 7:27 → needeth, once, daily; 7:28 → infirmity, consecrated, evermore."
    ],
    [
      "Hebrews", 8, "8:1–6",
      "Christ serves as the heavenly High Priest and mediator of a better covenant founded upon better promises.",
      "Fulfilled",
      "Fulfilled in Christ's exaltation",
      "Jesus is seated at God's right hand and ministers in the true heavenly sanctuary. Cross-references: 8:1 → Psalms 110:1, Revelation 3:21; 8:2 → Exodus 28:1, Luke 24:44; 8:3 → John 6:51, Titus 2:14; 8:4 → Numbers 16:40, 2 Chronicles 26:18; 8:5 → Exodus 25:40, Colossians 2:17; 8:6 → Galatians 3:16, 2 Peter 1:4. Concordances: 8:1 → sum, majesty, heavens; 8:2 → true, pitched, minister; 8:3 → necessity, somewhat, ordained; 8:4 → gifts, seeing, offer; 8:5 → admonished, example, pattern; 8:6 → mediator, promises, ministry."
    ],
    [
      "Hebrews", 8, "8:7–12",
      "Jeremiah's promise of a new covenant, inward law, knowledge of God and forgiven sins is fulfilled through Christ.",
      "Partial / ongoing",
      "New covenant inaugurated; complete Israel-and-Judah scope disputed",
      "Hebrews quotes Jeremiah 31:31–34 and applies it to Christ's covenant. Its complete national application is interpreted differently. Cross-references: 8:7 → Galatians 3:21, Hebrews 7:11; 8:8 → Isaiah 55:3, Luke 17:22; 8:9 → Exodus 34:10, Acts 13:11; 8:10 → Genesis 17:7, Matthew 22:32; 8:11 → 1 Chronicles 28:9, John 6:45; 8:12 → Isaiah 43:25, Romans 11:27. Concordances: 8:7 → faultless, sought, second; 8:8 → finding, fault, new; 8:9 → regarded, continued, lead; 8:10 → laws, write, mind; 8:11 → greatest, least, teach; 8:12 → unrighteousness, merciful, iniquities."
    ],
    [
      "Hebrews", 8, "8:13",
      "The first covenant is made old and is ready to vanish away.",
      "Fulfilled",
      "Covenantal fulfillment in Christ; historical transition completed",
      "Christ established the new covenant, and the Jerusalem temple system ceased with the temple's destruction in AD 70. Cross-references: 8:13 → Isaiah 51:6, Matthew 24:35. Concordances: 8:13 → waxeth, decayeth, vanish."
    ],
    [
      "Hebrews", 9, "9:6–10",
      "The earthly sanctuary and ceremonial ordinances would continue only until the time of reformation.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Christ's priestly work opened direct access to God and fulfilled the temporary tabernacle system. Cross-references: 9:6 → Daniel 8:11, Luke 1:8; 9:7 → Isaiah 3:12, Amos 2:14; 9:8 → Isaiah 63:11, Acts 28:25; 9:9 → Psalms 40:6, 1 Peter 1:11; 9:10 → Ezekiel 4:14, Ephesians 1:10. Concordances: 9:6 → accomplishing, ordained, always; 9:7 → errors, once, alone; 9:8 → holiest, signifying, manifest; 9:9 → figure, pertaining, conscience; 9:10 → drinks, washings, imposed."
    ],
    [
      "Hebrews", 9, "9:11–15",
      "Christ will obtain eternal redemption, cleanse consciences and mediate the promised eternal inheritance through his blood.",
      "Fulfilled",
      "Redemption accomplished; inheritance awaiting completion",
      "Jesus entered the heavenly sanctuary through his own sacrifice and secured redemption for his people. Cross-references: 9:11 → Genesis 49:10, Matthew 2:6; 9:12 → Daniel 9:24, Mark 3:29; 9:13 → Ezekiel 44:26, Acts 15:9; 9:14 → Deuteronomy 31:27, Matthew 7:11; 9:15 → Isaiah 53:10, Matthew 19:29. Concordances: 9:11 → building, greater, perfect; 9:12 → calves, redemption, obtained; 9:13 → sprinkling, sanctifieth, bulls; 9:14 → purge, spot, conscience; 9:15 → mediator, testament, redemption."
    ],
    [
      "Hebrews", 9, "9:24–26",
      "Christ appears in God's presence after offering himself once to put away sin.",
      "Fulfilled",
      "Fulfilled through Christ's death and ascension",
      "Jesus' once-for-all sacrifice replaced repeated animal sacrifices. Cross-references: 9:24 → Psalms 68:18, Mark 16:19; 9:25 → Exodus 30:10, Leviticus 16:2; 9:26 → 2 Samuel 12:13, Matthew 25:34. Concordances: 9:24 → figures, itself, appear; 9:25 → often, entereth, others; 9:26 → often, suffered, foundation."
    ],
    [
      "Hebrews", 9, "9:27–28",
      "Human death is followed by judgment, and Christ will appear a second time to complete the salvation of those awaiting him.",
      "Future",
      "Atoning appearance fulfilled; second appearance future",
      "Christ offered himself once for sin. His return and the complete salvation of believers remain future. Cross-references: 9:27 → Genesis 3:19, Matthew 25:31; 9:28 → Isaiah 25:9, John 14:3. Concordances: 9:27 → once, appointed, judgment; 9:28 → appear, once, offered."
    ],
    [
      "Hebrews", 10, "10:1–10",
      "The law's repeated sacrifices were shadows that could not perfect worshippers, but Psalm 40 is fulfilled in Christ's obedient bodily sacrifice.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus came to do God's will and offered his body once for all. Cross-references: 10:1 → Leviticus 9:16, Colossians 2:17; 10:2 → Isaiah 43:25, Micah 7:19; 10:3 → Exodus 30:10, Matthew 26:28; 10:4 → Isaiah 66:3, John 1:29; 10:5 → Genesis 3:15, Matthew 1:20; 10:6 → Malachi 1:10, Matthew 3:17; 10:7 → Genesis 3:15, John 6:38; 10:8 → Mark 12:33, Hebrews 10:5; 10:9 → Hebrews 7:18, Hebrews 8:7; 10:10 → Zechariah 13:1, John 19:34. Concordances: 10:1 → comers, thereunto, shadow; 10:2 → worshippers, purged, conscience; 10:3 → remembrance, sacrifices, sins; 10:4 → bulls, possible, goats; 10:5 → wouldest, prepared, body; 10:6 → pleasure, sacrifices, offerings; 10:7 → volume, lo, book; 10:8 → hadst, wouldest, pleasure; 10:9 → establish, taketh, lo; 10:10 → once, sanctified, body."
    ],
    [
      "Hebrews", 10, "10:11–13",
      "Christ sits at God's right hand after one sacrifice and waits until his enemies are made his footstool.",
      "Partial / ongoing",
      "Sacrifice and enthronement fulfilled; final victory future",
      "Christ's atonement is complete, while the visible removal of all opposition remains future. Cross-references: 10:11 → Ezekiel 45:4, Luke 1:9; 10:12 → Acts 2:33, Romans 8:34; 10:13 → Psalms 110:1, Matthew 22:44. Concordances: 10:11 → oftentimes, ministering, standeth; 10:12 → offered, sins, sat; 10:13 → expecting, footstool, henceforth."
    ],
    [
      "Hebrews", 10, "10:14–18",
      "Jeremiah's promise of inward law and remembered-no-more sins is fulfilled through Christ's single sacrifice.",
      "Fulfilled",
      "Fulfilled in the new covenant",
      "Christ's offering provides final forgiveness, so no further sin offering is required. Cross-references: 10:14 → Ephesians 5:26, Acts 20:32; 10:15 → 2 Samuel 23:2, John 15:26; 10:16 → Jeremiah 31:33, Romans 11:27; 10:17 → Jeremiah 31:34, Hebrews 8:12; 10:18 → Hebrews 10:2, Hebrews 10:14. Concordances: 10:14 → perfected, sanctified, ever; 10:15 → whereof, ghost, witness; 10:16 → minds, laws, write; 10:17 → iniquities, remember, sins; 10:18 → remission, where, sin."
    ],
    [
      "Hebrews", 10, "10:19–25",
      "The approaching day of Christ requires believers to persevere, gather and encourage one another.",
      "Future",
      "The day remains future; preparation ongoing",
      "The passage directs Christians to live faithfully while anticipating Christ's return and judgment. Cross-references: 10:19 → Galatians 4:6, Ephesians 2:18; 10:20 → Exodus 26:31, John 6:51; 10:21 → Matthew 16:18, 2 Corinthians 6:16; 10:22 → 1 Chronicles 28:9, Matthew 3:11; 10:23 → 1 Corinthians 1:9, 1 Thessalonians 5:24; 10:24 → Psalms 41:1, Acts 11:29; 10:25 → Matthew 18:20, Mark 13:29. Concordances: 10:19 → holiest, boldness, enter; 10:20 → veil, consecrated, new; 10:21 → having, high, priest; 10:22 → assurance, sprinkled, conscience; 10:23 → wavering, profession, promised; 10:24 → provoke, consider, works; 10:25 → forsaking, assembling, approaching."
    ],
    [
      "Hebrews", 10, "10:26–31",
      "Deliberate rejection of Christ after receiving the truth will bring fearful judgment and divine vengeance.",
      "Conditional",
      "Ongoing warning with final fulfillment",
      "The passage warns against apostasy and appeals to Deuteronomy's declaration that vengeance belongs to God. Cross-references: 10:26 → Leviticus 4:2, Matthew 12:31; 10:27 → Numbers 16:35, Matthew 3:10; 10:28 → 2 Samuel 12:9, James 2:13; 10:29 → 2 Kings 9:33, Matthew 12:31; 10:30 → Deuteronomy 32:35, Romans 12:19; 10:31 → Isaiah 33:14, Luke 21:11. Concordances: 10:26 → wilfully, remaineth, received; 10:27 → fearful, fiery, looking; 10:28 → witnesses, despised, died; 10:29 → sorer, despite, unholy; 10:30 → belongeth, recompense, vengeance; 10:31 → fearful, living, fall."
    ],
    [
      "Hebrews", 10, "10:35–39",
      "The coming one will arrive, and the just must live by faith rather than draw back to destruction.",
      "Future",
      "Faithful preservation ongoing; Christ's coming future",
      "Hebrews combines Habakkuk 2 with the expectation of Christ's return. Cross-references: 10:35 → Psalms 19:11, Matthew 5:12; 10:36 → Psalms 37:7, Matthew 7:21; 10:37 → Isaiah 26:20, Luke 18:8; 10:38 → Isaiah 42:1, Matthew 12:18; 10:39 → 1 Samuel 15:11, Mark 16:16. Concordances: 10:35 → recompence, confidence, reward; 10:36 → patience, need, promise; 10:37 → tarry, while, little; 10:38 → pleasure, draw, just; 10:39 → perdition, saving, draw."
    ],
    [
      "Hebrews", 11, "11:8–16",
      "Abraham and the patriarchs looked beyond earthly residence toward a heavenly country and a city prepared by God.",
      "Future",
      "Promise possessed by faith; complete inheritance future",
      "The patriarchs died without receiving the full promise and await the completed heavenly city. Cross-references: 11:8 → Genesis 12:1, Matthew 2:21; 11:9 → Genesis 17:8, Acts 7:5; 11:10 → Isaiah 14:32, John 14:2; 11:11 → Genesis 21:1, Luke 1:36; 11:12 → Genesis 15:5, Romans 4:17; 11:13 → Genesis 25:8, Matthew 13:17; 11:14 → Romans 8:23, 2 Corinthians 4:18; 11:15 → Genesis 32:9, Genesis 11:31; 11:16 → Genesis 17:7, Matthew 22:31. Concordances: 11:8 → obeyed, knowing, whither; 11:9 → heirs, sojourned, tabernacles; 11:10 → builder, maker, foundations; 11:11 → sara, conceive, herself; 11:12 → sky, sprang, innumerable; 11:13 → pilgrims, embraced, confessed; 11:14 → plainly, declare, country; 11:15 → opportunity, mindful, truly; 11:16 → heavenly, prepared, desire."
    ],
    [
      "Hebrews", 11, "11:39–40",
      "The Old Testament faithful will not be made perfect apart from the new-covenant people of God.",
      "Future",
      "Redemption secured; collective perfection future",
      "All God's redeemed people await the common completion associated with resurrection and final glory. Cross-references: 11:39 → 1 Peter 1:12, Luke 10:23; 11:40 → Romans 3:25, Revelation 6:11. Concordances: 11:39 → obtained, report, promise; 11:40 → provided, perfect, better."
    ],
    [
      "Hebrews", 12, "12:18–24",
      "Believers have come to the heavenly Zion, Jesus the mediator and the new-covenant assembly.",
      "Partial / ongoing",
      "Spiritual access fulfilled; complete visible city future",
      "Christians presently belong to the heavenly assembly by faith, while Revelation 21 portrays its final public manifestation. Cross-references: 12:18 → Exodus 19:12, Romans 6:14; 12:19 → Deuteronomy 18:16, 1 Corinthians 15:52; 12:20 → Exodus 19:12, Galatians 3:10; 12:21 → Exodus 19:16, Revelation 1:17; 12:22 → Joshua 3:10, Romans 9:26; 12:23 → Genesis 18:25, Matthew 25:31; 12:24 → Isaiah 55:3, Matthew 23:35. Concordances: 12:18 → blackness, tempest, touched; 12:19 → intreated, trumpet, sound; 12:20 → dart, stoned, endure; 12:21 → quake, exceedingly, terrible; 12:22 → innumerable, sion, heavenly; 12:23 → general, spirits, assembly; 12:24 → sprinkling, mediator, abel."
    ],
    [
      "Hebrews", 12, "12:25–27",
      "Haggai's promise of one final shaking will remove temporary created things so that the unshakable kingdom remains.",
      "Future",
      "Historical shakings occurred; final fulfillment future",
      "Hebrews applies Haggai 2:6 to God's ultimate removal of every unstable created order. Cross-references: 12:25 → Exodus 16:29, 2 Timothy 4:4; 12:26 → Isaiah 2:19, Joel 3:16; 12:27 → Ezekiel 21:27, Matthew 24:35. Concordances: 12:25 → refuse, refused, escape; 12:26 → shook, shake, promised; 12:27 → signifieth, removing, shaken."
    ],
    [
      "Hebrews", 12, "12:28–29",
      "Believers receive an unshakable kingdom, while God's consuming holiness judges irreverence.",
      "Partial / ongoing",
      "Kingdom received by promise; final manifestation future",
      "Christians presently participate in Christ's kingdom and await its universal completion. Cross-references: 12:28 → Psalms 2:11, Matthew 25:34; 12:29 → Numbers 16:35, 2 Thessalonians 1:8. Concordances: 12:28 → acceptably, receiving, reverence; 12:29 → consuming, fire, our."
    ],
    [
      "Hebrews", 13, "13:5–6",
      "God promises never to leave or forsake his people, enabling them to face human threats without fear.",
      "Ongoing",
      "Ongoing covenant promise",
      "Hebrews applies promises from Deuteronomy and Joshua to Christian confidence in God's presence. Cross-references: 13:5 → Genesis 28:15, Matthew 6:25; 13:6 → Deuteronomy 33:26, Matthew 10:28. Concordances: 13:5 → content, covetousness, conversation; 13:6 → helper, boldly, fear."
    ],
    [
      "Hebrews", 13, "13:14",
      "Believers have no permanent earthly city but seek the city that is to come.",
      "Future",
      "Future heavenly city",
      "The final city of God is portrayed in Revelation 21–22. Cross-references: 13:14 → Micah 2:10, 1 Corinthians 7:29. Concordances: 13:14 → continuing, here, seek."
    ],
    [
      "James", 1, "1:5–8",
      "God will give wisdom generously to those who ask in faith without double-mindedness.",
      "Conditional",
      "Ongoing prayer promise",
      "The promise concerns wisdom for faithful endurance rather than unrestricted knowledge of every matter. Cross-references: 1:5 → 1 Chronicles 22:12, Matthew 7:7; 1:6 → Genesis 49:4, Matthew 21:21; 1:7 → Proverbs 15:8, Isaiah 1:15; 1:8 → Isaiah 29:13, 2 Peter 2:14. Concordances: 1:5 → upbraideth, liberally, lack; 1:6 → wavereth, wavering, tossed; 1:7 → think, receive, thing; 1:8 → unstable, minded, double."
    ],
    [
      "James", 1, "1:12",
      "Those who endure temptation while loving God will receive the crown of life.",
      "Future",
      "Endurance ongoing; final reward future",
      "The crown represents the completed life and reward promised by God. Cross-references: 1:12 → Deuteronomy 7:9, Matthew 10:22. Concordances: 1:12 → temptation, tried, promised."
    ],
    [
      "James", 1, "1:15",
      "Sin, when fully developed, produces death.",
      "Ongoing",
      "Continuing moral and judicial consequence",
      "Sin produces spiritual ruin and physical consequences and, without repentance, culminates in final death. Cross-references: 1:15 → Genesis 2:17, Matthew 26:14. Concordances: 1:15 → lust, finished, conceived."
    ],
    [
      "James", 1, "1:25",
      "The person who continues in God's liberating law as an obedient doer will be blessed.",
      "Conditional",
      "Ongoing promise",
      "The blessing accompanies persevering obedience rather than merely hearing religious instruction. Cross-references: 1:25 → 1 Samuel 12:14, Luke 6:47. Concordances: 1:25 → forgetful, hearer, continueth."
    ],
    [
      "James", 2, "2:5",
      "Those who are poor in this world yet rich in faith will inherit the kingdom promised to those who love God.",
      "Future",
      "Kingdom life present; complete inheritance future",
      "Believers presently belong to God's kingdom and await its completed inheritance. Cross-references: 2:5 → Judges 9:7, Matthew 5:3. Concordances: 2:5 → heirs, promised, rich."
    ],
    [
      "James", 2, "2:12–13",
      "Judgment without mercy awaits the persistently unmerciful, while mercy triumphs over judgment.",
      "Conditional",
      "Final fulfillment at judgment",
      "Merciful conduct demonstrates reception of God's mercy; a merciless life exposes an untransformed heart. Cross-references: 2:12 → 2 Peter 1:4, Philippians 4:8; 2:13 → Judges 1:7, Matthew 5:7. Concordances: 2:12 → liberty, judged, law; 2:13 → rejoiceth, shewed, mercy."
    ],
    [
      "James", 3, "3:1",
      "Teachers will receive stricter judgment.",
      "Future",
      "Final accountability future",
      "Those instructing God's people bear increased responsibility for doctrine and conduct. Cross-references: 3:1 → Ezekiel 3:17, Luke 6:37. Concordances: 3:1 → condemnation, masters, knowing."
    ],
    [
      "James", 4, "4:6–10",
      "God will resist the proud, give grace to the humble, cause the devil to flee from resistance and exalt those who humble themselves.",
      "Conditional",
      "Ongoing spiritual promise",
      "The promise operates through submission, repentance and drawing near to God. Cross-references: 4:6 → 2 Chronicles 34:27, Matthew 13:12; 4:7 → Jeremiah 13:18, Matthew 11:29; 4:8 → Genesis 18:23, Hebrews 7:19; 4:9 → Isaiah 22:12, Matthew 5:4; 4:10 → 1 Samuel 2:9, Matthew 23:12. Concordances: 4:6 → resisteth, humble, proud; 4:7 → resist, submit, devil; 4:8 → purify, minded, double; 4:9 → laughter, heaviness, mourn; 4:10 → humble, lift, yourselves."
    ],
    [
      "James", 4, "4:13–16",
      "Human plans remain uncertain because life is like a vapor; only what the Lord wills is assured.",
      "Ongoing",
      "Continuing providential truth",
      "The passage rejects presumptuous predictions and places the future under God's sovereign will. Cross-references: 4:13 → Isaiah 5:5, 1 Corinthians 7:30; 4:14 → 2 Samuel 19:34, 1 Peter 1:24; 4:15 → 2 Samuel 15:25, Acts 18:21; 4:16 → Isaiah 47:7, Revelation 18:7. Concordances: 4:13 → gain, sell, continue; 4:14 → vanisheth, vapour, appeareth; 4:15 → ought, live, say; 4:16 → boastings, rejoicing, rejoice."
    ],
    [
      "James", 5, "5:1–6",
      "Unjust wealth will testify against oppressive rich people, and their stored riches will become corrupted in the last days.",
      "Partial / ongoing",
      "Historical judgments occur; final judgment future",
      "Oppressive wealth repeatedly fails and exposes its owners. Complete recompense awaits final judgment. Cross-references: 5:1 → Deuteronomy 8:12, Luke 6:24; 5:2 → Isaiah 50:9, 1 Peter 1:4; 5:3 → Genesis 49:1, Acts 2:17; 5:4 → Exodus 3:9, Luke 18:7; 5:5 → Ecclesiastes 11:9, 2 Timothy 3:4; 5:6 → Isaiah 53:7, Matthew 21:38. Concordances: 5:1 → miseries, howl, weep; 5:2 → motheaten, corrupted, garments; 5:3 → cankered, heaped, rust; 5:4 → cries, fraud, sabaoth; 5:5 → wanton, nourished, slaughter; 5:6 → resist, condemned, killed."
    ],
    [
      "James", 5, "5:7–9",
      "The Lord's coming and the Judge's arrival are near, so believers must endure patiently.",
      "Future",
      "Future coming",
      "The expected public return of Christ remains future. Cross-references: 5:7 → Deuteronomy 11:14, Matthew 24:27; 5:8 → Genesis 49:18, Romans 8:25; 5:9 → Genesis 4:7, Matthew 6:14. Concordances: 5:7 → husbandman, patient, waiteth; 5:8 → patient, stablish, draweth; 5:9 → grudge, condemned, standeth."
    ],
    [
      "James", 5, "5:12",
      "Careless and false swearing can bring condemnation.",
      "Conditional",
      "Ongoing warning with final consequences",
      "The warning calls for truthful speech before the coming Judge. Cross-references: 5:12 → Matthew 5:33, 1 Corinthians 11:34. Concordances: 5:12 → condemnation, nay, oath."
    ],
    [
      "James", 5, "5:14–16",
      "The prayer of faith will save the sick, the Lord will raise him and confessed sins will receive forgiveness.",
      "Conditional",
      "Ongoing promise; application disputed",
      "God may heal through prayer and elders' ministry, but the passage is not universally understood as guaranteeing immediate physical healing in every case. Cross-references: 5:14 → 2 Kings 5:11, Mark 16:18; 5:15 → Isaiah 33:24, Matthew 21:21; 5:16 → Genesis 18:23, Matthew 7:7. Concordances: 5:14 → anointing, church, sick; 5:15 → forgiven, raise, sick; 5:16 → faults, availeth, effectual."
    ],
    [
      "James", 5, "5:19–20",
      "Turning a wandering sinner back from error will save a soul from death and cover many sins.",
      "Conditional",
      "Ongoing restoration promise",
      "God uses faithful correction to bring straying people to repentance and preservation. Cross-references: 5:19 → Isaiah 3:12, Luke 22:32; 5:20 → Psalms 32:1, John 5:24. Concordances: 5:19 → convert, err, truth; 5:20 → converteth, error, sinner."
    ],
    [
      "1 Peter", 1, "1:3–5",
      "Believers are begotten to a living hope and an incorruptible inheritance reserved in heaven, with salvation ready to be revealed.",
      "Future",
      "New birth present; complete inheritance future",
      "Believers presently possess hope through Christ's resurrection and await final salvation. Cross-references: 1:3 → Isaiah 26:19, Romans 5:10; 1:4 → Ezekiel 47:12, Matthew 25:34; 1:5 → Job 19:25, John 5:24. Concordances: 1:3 → lively, abundant, begotten; 1:4 → incorruptible, fadeth, undefiled; 1:5 → revealed, last, ready."
    ],
    [
      "1 Peter", 1, "1:6–9",
      "Tested faith will result in praise, honor and glory at the appearing of Jesus Christ.",
      "Future",
      "Testing present; final reward future",
      "Christian suffering refines faith that will be publicly vindicated at Christ's return. Cross-references: 1:6 → Psalms 69:20, Matthew 5:12; 1:7 → 1 Samuel 2:30, Matthew 19:28; 1:8 → Song of Solomon 1:7, Matthew 25:35; 1:9 → Hebrews 11:13, Romans 6:22. Concordances: 1:6 → manifold, temptations, heaviness; 1:7 → trial, appearing, perisheth; 1:8 → unspeakable, believing, joy; 1:9 → receiving, souls, salvation."
    ],
    [
      "1 Peter", 1, "1:10–12",
      "The prophets foretold Christ's sufferings and the glories that would follow.",
      "Fulfilled",
      "Sufferings and resurrection glory fulfilled; final glory continuing",
      "Jesus suffered, rose and was exalted according to the prophetic Scriptures. Cross-references: 1:10 → Genesis 49:10, Matthew 13:17; 1:11 → Genesis 3:15, Matthew 26:24; 1:12 → Isaiah 11:2, Mark 16:15. Concordances: 1:10 → searched, enquired, diligently; 1:11 → signify, searching, beforehand; 1:12 → reported, revealed, preached."
    ],
    [
      "1 Peter", 1, "1:13",
      "Grace will be brought to believers at the revelation of Jesus Christ.",
      "Future",
      "Present grace received; complete grace future",
      "The final saving benefit will be revealed when Christ appears. Cross-references: 1:13 → Isaiah 11:5, Luke 12:35. Concordances: 1:13 → revelation, sober, gird."
    ],
    [
      "1 Peter", 1, "1:23–25",
      "Isaiah's contrast between fading humanity and God's enduring word is fulfilled in the permanently abiding gospel.",
      "Ongoing",
      "Fulfilled and continuing",
      "Human generations pass away, while God's gospel word remains. Cross-references: 1:23 → Jeremiah 23:28, Matthew 24:35; 1:24 → 2 Kings 19:26, James 4:14; 1:25 → Psalms 102:12, Matthew 5:18. Concordances: 1:23 → incorruptible, corruptible, abideth; 1:24 → withereth, flower, falleth; 1:25 → endureth, preached, gospel."
    ],
    [
      "1 Peter", 2, "2:4–8",
      "Isaiah and the Psalms' rejected cornerstone becomes precious to believers but a stumbling stone to the disobedient.",
      "Fulfilled",
      "Fulfilled in Christ",
      "Jesus was rejected by leaders but exalted as God's chosen cornerstone. Cross-references: 2:4 → Psalms 118:22, Matthew 11:28; 2:5 → Isaiah 61:6, John 4:22; 2:6 → Psalms 89:19, Matthew 12:18; 2:7 → Psalms 118:22, Matthew 21:42; 2:8 → Exodus 9:16, Luke 2:34. Concordances: 2:4 → disallowed, indeed, precious; 2:5 → lively, priesthood, spiritual; 2:6 → contained, sion, elect; 2:7 → disallowed, disobedient, builders; 2:8 → stumbling, disobedient, offence."
    ],
    [
      "1 Peter", 2, "2:9–10",
      "Hosea's not-a-people and no-mercy language is reversed in the new-covenant people of God.",
      "Fulfilled",
      "Fulfilled through the gospel",
      "Those formerly outside covenant mercy become God's people through Christ. Cross-references: 2:9 → Exodus 19:5, Matthew 4:16; 2:10 → Hosea 1:9, Romans 9:25. Concordances: 2:9 → peculiar, priesthood, marvellous; 2:10 → obtained, past, mercy."
    ],
    [
      "1 Peter", 2, "2:12",
      "God may be glorified in the day of visitation when unbelievers observe believers' good works.",
      "Disputed",
      "Conversion or judgment-day interpretation disputed",
      "The visitation may describe God's gracious visitation bringing conversion or his final visitation in judgment. Cross-references: 2:12 → Isaiah 10:3, Matthew 5:11. Concordances: 2:12 → honest, evildoers, visitation."
    ],
    [
      "1 Peter", 2, "2:20–25",
      "Isaiah's suffering servant prophecy is fulfilled in Christ bearing sins and bringing healing through his wounds.",
      "Fulfilled",
      "Fulfilled in Christ's atoning death",
      "Peter applies Isaiah 53 to Jesus, who suffered innocently and brought wandering sheep back to God. Cross-references: 2:20 → Matthew 5:10, Mark 14:65; 2:21 → Psalms 85:13, Matthew 11:29; 2:22 → Isaiah 53:9, Matthew 27:4; 2:23 → Genesis 18:25, Matthew 27:39; 2:24 → Isaiah 53:4, Matthew 8:17; 2:25 → Isaiah 40:11, Matthew 9:36. Concordances: 2:20 → buffeted, faults, patiently; 2:21 → hereunto, leaving, example; 2:22 → guile, sin, found; 2:23 → threatened, reviled, righteously; 2:24 → self, stripes, healed; 2:25 → bishop, astray, shepherd."
    ],
    [
      "1 Peter", 3, "3:8–12",
      "Those pursuing peace and righteousness will receive divine blessing, while God's face remains against evildoers.",
      "Conditional",
      "Ongoing covenant promise",
      "Peter applies Psalm 34 as a continuing principle for Christian conduct. Cross-references: 3:8 → Psalms 103:13, Matthew 18:33; 3:9 → Proverbs 17:13, Matthew 19:29; 3:10 → Deuteronomy 32:47, Matthew 13:16; 3:11 → Judges 11:14, Matthew 5:9; 3:12 → Leviticus 26:17, James 5:16. Concordances: 3:8 → courteous, pitiful, finally; 3:9 → rendering, railing, contrariwise; 3:10 → refrain, guile, lips; 3:11 → eschew, ensue, seek; 3:12 → prayers, open, ears."
    ],
    [
      "1 Peter", 3, "3:18–22",
      "Christ's resurrection and ascension place angels, authorities and powers under his authority.",
      "Fulfilled",
      "Enthronement fulfilled; final visible subjection future",
      "Jesus rose and entered heaven at God's right hand. The exact meaning of his preaching to imprisoned spirits is disputed. Cross-references: 3:18 → Isaiah 53:4, Acts 22:14; 3:19 → Isaiah 42:7, Revelation 20:7; 3:20 → Genesis 6:3, Matthew 7:14; 3:21 → Ezekiel 36:25, Matthew 28:19; 3:22 → Psalms 110:1, Matthew 22:44. Concordances: 3:18 → quickened, unjust, suffered; 3:19 → spirits, preached, prison; 3:20 → sometime, preparing, disobedient; 3:21 → filth, figure, putting; 3:22 → authorities, powers, subject."
    ],
    [
      "1 Peter", 4, "4:5",
      "Those opposing believers will give account to Christ, who is ready to judge the living and the dead.",
      "Future",
      "Final judgment future",
      "Universal accountability before Christ has not yet been publicly completed. Cross-references: 4:5 → Psalms 1:6, Matthew 25:31. Concordances: 4:5 → quick, account, ready."
    ],
    [
      "1 Peter", 4, "4:7",
      "The end of all things is at hand, requiring sobriety and prayer.",
      "Disputed",
      "Eschatological nearness affirmed; chronological interpretation disputed",
      "The New Testament period is the last-days era, but interpreters differ over whether Peter also anticipated an imminent historical judgment. Cross-references: 4:7 → Ezekiel 7:2, Matthew 24:13. Concordances: 4:7 → sober, watch, prayer."
    ],
    [
      "1 Peter", 4, "4:12–19",
      "Believers will experience fiery trials but will rejoice when Christ's glory is revealed; judgment begins at God's house.",
      "Partial / ongoing",
      "Persecution fulfilled and continuing; final glory future",
      "Christians have repeatedly suffered persecution. Their complete vindication awaits Christ's revelation. Cross-references: 4:12 → Isaiah 28:21, 1 Corinthians 3:13; 4:13 → Isaiah 25:9, Matthew 5:12; 4:14 → Isaiah 11:2, Matthew 5:11; 4:15 → Matthew 5:11, 1 Thessalonians 4:11; 4:16 → Isaiah 24:15, Philippians 1:29; 4:17 → Isaiah 10:12, Matthew 3:9; 4:18 → Psalms 1:4, Matthew 24:22; 4:19 → Isaiah 43:7, Acts 21:11. Concordances: 4:12 → trial, happened, try; 4:13 → inasmuch, sufferings, partakers; 4:14 → resteth, reproached, happy; 4:15 → busybody, evildoer, murderer; 4:16 → christian, behalf, glorify; 4:17 → begin, obey, gospel; 4:18 → scarcely, sinner, ungodly; 4:19 → creator, keeping, doing."
    ],
    [
      "1 Peter", 5, "5:1–4",
      "Faithful elders will receive an unfading crown of glory when the Chief Shepherd appears.",
      "Future",
      "Ministry present; reward future",
      "Christ's public appearing and the elders' final reward remain future. Cross-references: 5:1 → Psalms 73:24, John 15:26; 5:2 → Isaiah 40:11, Acts 21:13; 5:3 → Ezekiel 34:4, Matthew 20:25; 5:4 → Isaiah 40:11, Matthew 25:31. Concordances: 5:1 → partaker, sufferings, exhort; 5:2 → constraint, lucre, oversight; 5:3 → ensamples, heritage, lords; 5:4 → fadeth, shepherd, appear."
    ],
    [
      "1 Peter", 5, "5:5–6",
      "God will resist the proud, give grace to the humble and exalt the humble at the appointed time.",
      "Conditional",
      "Ongoing promise with final vindication",
      "God grants grace now and will ultimately vindicate humble believers. Cross-references: 5:5 → Psalms 132:16, James 4:6; 5:6 → Exodus 3:19, Matthew 23:12. Concordances: 5:5 → resisteth, humility, submit; 5:6 → humble, exalt, due."
    ],
    [
      "1 Peter", 5, "5:8–10",
      "Believers who resist the devil in faith will be restored, strengthened and established after temporary suffering.",
      "Conditional",
      "Ongoing promise; final completion future",
      "God sustains Christians through persecution and will complete their restoration in eternal glory. Cross-references: 5:8 → Isaiah 5:29, Matthew 13:39; 5:9 → Luke 22:32, John 16:33; 5:10 → Micah 7:18, Luke 22:32. Concordances: 5:8 → vigilant, sober, seeking; 5:9 → resist, stedfast, afflictions; 5:10 → settle, stablish, strengthen."
    ],
    [
      "2 Peter", 1, "1:3–4",
      "God's great promises enable believers to escape worldly corruption and participate in the divine nature.",
      "Partial / ongoing",
      "Spiritual transformation present; completion future",
      "Believers presently share God's moral life through the Spirit and await complete conformity to Christ. Cross-references: 1:3 → Ruth 3:11, Matthew 28:18; 1:4 → Ezekiel 36:25, 2 Corinthians 1:20. Concordances: 1:3 → pertain, virtue, divine; 1:4 → divine, nature, promises."
    ],
    [
      "2 Peter", 1, "1:10–11",
      "Those diligently confirming their calling through faithful growth will receive an abundant entrance into Christ's everlasting kingdom.",
      "Conditional",
      "Kingdom participation present; final entrance future",
      "Persevering fruit provides assurance while complete entrance awaits the coming kingdom. Cross-references: 1:10 → Isaiah 56:2, Matthew 7:24; 1:11 → Isaiah 9:7, Matthew 25:34. Concordances: 1:10 → election, diligence, calling; 1:11 → entrance, abundantly, ministered."
    ],
    [
      "2 Peter", 1, "1:16–18",
      "The Transfiguration provided eyewitness confirmation and a preview of Christ's power and coming.",
      "Fulfilled",
      "Preview fulfilled; public coming future",
      "Peter saw Christ's majesty on the holy mountain, anticipating his future royal revelation. Cross-references: 1:16 → Malachi 3:2, Matthew 16:28; 1:17 → Isaiah 42:1, Matthew 12:18; 1:18 → Isaiah 11:9, Matthew 17:6. Concordances: 1:16 → cunningly, eyewitnesses, fables; 1:17 → excellent, pleased, beloved; 1:18 → mount, voice, holy."
    ],
    [
      "2 Peter", 1, "1:19–21",
      "The prophetic word remains reliable like a light until the day dawns and the day star arises.",
      "Partial / ongoing",
      "Prophetic light present; final day future",
      "Scripture guides believers while they await Christ's completed revelation. Cross-references: 1:19 → Isaiah 8:20, Matthew 4:16; 1:20 → Romans 6:6, 1 Timothy 1:9; 1:21 → Numbers 16:28, Mark 12:36. Concordances: 1:19 → dawn, shineth, star; 1:20 → private, prophecy, scripture; 1:21 → prophecy, moved, ghost."
    ],
    [
      "2 Peter", 2, "2:1–3",
      "False teachers will secretly introduce destructive heresies, exploit believers and bring swift judgment upon themselves.",
      "Fulfilled",
      "Fulfilled historically and continuing",
      "False teachers appeared in the apostolic era and have continued throughout church history. Cross-references: 2:1 → Isaiah 9:15, Matthew 7:15; 2:2 → Isaiah 35:8, Matthew 7:14; 2:3 → Deuteronomy 32:35, Luke 18:8. Concordances: 2:1 → damnable, heresies, denying; 2:2 → pernicious, reason, follow; 2:3 → lingereth, slumbereth, feigned."
    ],
    [
      "2 Peter", 2, "2:4–9",
      "Past judgments upon angels, the Flood generation and Sodom guarantee that God will judge the wicked while delivering the godly.",
      "Future",
      "Historical examples fulfilled; final judgment future",
      "The past events demonstrate God's ability to preserve his people and reserve the unjust for judgment. Cross-references: 2:4 → Isaiah 14:12, Matthew 25:41; 2:5 → Genesis 6:1, Matthew 24:37; 2:6 → Genesis 19:24, Luke 17:28; 2:7 → Genesis 19:22, 1 Corinthians 10:13; 2:8 → Ezekiel 9:4, James 5:16; 2:9 → 1 Samuel 29:10, Romans 2:5. Concordances: 2:4 → spared, reserved, chains; 2:5 → preacher, spared, bringing; 2:6 → ensample, gomorrha, turning; 2:7 → filthy, conversation, vexed; 2:8 → unlawful, vexed, deeds; 2:9 → reserve, temptations, godly."
    ],
    [
      "2 Peter", 2, "2:12–17",
      "Corrupt teachers will perish in their corruption and receive the reward of unrighteousness.",
      "Future",
      "Moral destruction already operating; final recompense future",
      "Their conduct brings present ruin and eventual divine judgment. Cross-references: 2:12 → Jeremiah 10:21, John 8:21; 2:13 → Isaiah 3:11, Romans 2:8; 2:14 → Isaiah 34:5, Matthew 25:41; 2:15 → Ezekiel 9:10, Acts 1:18; 2:16 → Hosea 9:7, Luke 16:11; 2:17 → Hosea 6:4, Matthew 8:12. Concordances: 2:12 → brute, natural, corruption; 2:13 → deceivings, blemishes, sporting; 2:14 → beguiling, practices, unstable; 2:15 → bosor, wages, astray; 2:16 → forbad, madness, rebuked; 2:17 → mist, wells, reserved."
    ],
    [
      "2 Peter", 2, "2:17",
      "The darkest judgment is reserved for deceptive teachers who promise freedom while remaining enslaved to corruption.",
      "Future",
      "Final fulfillment future",
      "The passage describes the irreversible end awaiting unrepentant false teachers. Cross-references: 2:17 → Hosea 6:4, Matthew 8:12. Concordances: 2:17 → mist, wells, reserved."
    ],
    [
      "2 Peter", 3, "3:1–4",
      "Scoffers will arise in the last days, follow their lusts and deny the promise of Christ's coming.",
      "Fulfilled",
      "Fulfilled and continuing",
      "Skepticism concerning divine judgment and Christ's return appeared early and remains widespread. Cross-references: 3:1 → Psalms 24:4, Matthew 5:8; 3:2 → Luke 1:70, Acts 3:18; 3:3 → Isaiah 5:19, 1 Timothy 4:1; 3:4 → Isaiah 5:18, Matthew 24:28. Concordances: 3:1 → epistle, minds, stir; 3:2 → mindful, saviour, apostles; 3:3 → scoffers, lusts, walking; 3:4 → creation, asleep, continue."
    ],
    [
      "2 Peter", 3, "3:5–7",
      "Just as the ancient world perished by water, the present heavens and earth are reserved for fire and the judgment of the ungodly.",
      "Future",
      "Flood fulfilled; final fiery judgment future",
      "The present created order has not yet experienced the described final judgment. Cross-references: 3:5 → Genesis 1:6, John 3:19; 3:6 → Genesis 7:10, Matthew 24:38; 3:7 → Psalms 50:3, Matthew 11:22. Concordances: 3:5 → ignorant, willingly, standing; 3:6 → overflowed, perished, whereby; 3:7 → perdition, reserved, ungodly."
    ],
    [
      "2 Peter", 3, "3:8–9",
      "The apparent delay of Christ's promise reflects God's patience and desire for repentance rather than inability to act.",
      "Ongoing",
      "Ongoing period of divine patience",
      "The continued delay provides opportunity for repentance before judgment. Cross-references: 3:8 → Psalms 90:4, Romans 11:25; 3:9 → Isaiah 30:18, Luke 18:7. Concordances: 3:8 → ignorant, beloved, thousand; 3:9 → slackness, slack, longsuffering."
    ],
    [
      "2 Peter", 3, "3:10",
      "The day of the Lord will come like a thief, bringing the passing of the heavens and fiery dissolution of the elements and earth's works.",
      "Future",
      "Future",
      "The cosmic judgment described has not yet occurred. Cross-references: 3:10 → Isaiah 2:12, Matthew 24:35. Concordances: 3:10 → elements, fervent, melt."
    ],
    [
      "2 Peter", 3, "3:11–13",
      "Believers await new heavens and a new earth in which righteousness dwells.",
      "Future",
      "Future renewed creation",
      "The promise corresponds with Isaiah 65–66 and Revelation 21. Cross-references: 3:11 → Psalms 75:3, Philippians 3:20; 3:12 → Psalms 50:3, 1 Corinthians 1:7; 3:13 → Isaiah 60:21, Revelation 21:1. Concordances: 3:11 → dissolved, godliness, conversation; 3:12 → hasting, elements, fervent; 3:13 → promise, dwelleth, nevertheless."
    ],
    [
      "2 Peter", 3, "3:14–18",
      "Those awaiting the new creation must remain diligent, stable and growing rather than being led away by error.",
      "Conditional",
      "Ongoing preparation for future fulfillment",
      "The coming judgment and new creation provide the basis for present holiness and perseverance. Cross-references: 3:14 → Matthew 24:26, Luke 2:29; 3:15 → 1 Kings 3:12, Luke 21:15; 3:16 → Genesis 49:4, Matthew 22:29; 3:17 → Proverbs 1:17, Matthew 7:15; 3:18 → Hosea 14:5, Matthew 28:20. Concordances: 3:14 → diligent, blameless, spot; 3:15 → longsuffering, account, beloved; 3:16 → epistles, unstable, wrest; 3:17 → stedfastness, error, beware; 3:18 → grow, saviour, amen."
    ],
    [
      "1 John", 1, "1:7–10",
      "Those walking in the light and confessing their sins receive cleansing and forgiveness through Christ's blood.",
      "Conditional",
      "Ongoing new-covenant promise",
      "God continues forgiving and cleansing those who come truthfully through Christ. Cross-references: 1:7 → Zechariah 13:1, John 1:29; 1:8 → Isaiah 53:6, Romans 3:23; 1:9 → Leviticus 26:40, Luke 22:57; 1:10 → Job 24:25, Colossians 3:16. Concordances: 1:7 → cleanseth, fellowship, walk; 1:8 → deceive, ourselves, truth; 1:9 → unrighteousness, confess, cleanse; 1:10 → liar, sinned, word."
    ],
    [
      "1 John", 2, "2:1–2",
      "Believers who sin have Jesus Christ as their Advocate and propitiation before the Father.",
      "Ongoing",
      "Fulfilled through Christ's continuing ministry",
      "Christ's completed sacrifice and present advocacy provide the basis for forgiveness. Cross-references: 2:1 → Ezekiel 3:21, John 10:15; 2:2 → Luke 14:22, John 1:29. Concordances: 2:1 → advocate, write, little; 2:2 → propitiation, ours, sins."
    ],
    [
      "1 John", 2, "2:17",
      "The world and its lust are passing away, while the person doing God's will abides for ever.",
      "Partial / ongoing",
      "Present process; final completion future",
      "Worldly systems and desires remain temporary, while eternal life belongs to those in Christ. Cross-references: 2:17 → Psalms 39:6, Matthew 7:21. Concordances: 2:17 → lust, abideth, passeth."
    ],
    [
      "1 John", 2, "2:18–19",
      "Many antichrists have arisen, showing that the last-time conflict foretold to believers is already present.",
      "Fulfilled",
      "Fulfilled in John's day and continuing",
      "Teachers denying apostolic Christology had already separated from the Christian community. Cross-references: 2:18 → Matthew 24:5, Mark 13:6; 2:19 → Psalms 37:28, Matthew 24:24. Concordances: 2:18 → antichrists, antichrist, whereby; 2:19 → doubt, continued, manifest."
    ],
    [
      "1 John", 2, "2:22–25",
      "Those denying the Father and Son remain outside divine life, while those abiding in the apostolic message possess the promise of eternal life.",
      "Conditional",
      "Ongoing promise and warning",
      "Covenant life is inseparable from true confession of Jesus Christ. Cross-references: 2:22 → 2 John 1:7, Jude 1:4; 2:23 → John 5:23, 2 John 1:9; 2:24 → Psalms 119:11, Luke 9:44; 2:25 → Daniel 12:2, Luke 18:30. Concordances: 2:22 → denieth, antichrist, liar; 2:23 → acknowledgeth, denieth, whosoever; 2:24 → continue, abide, remain; 2:25 → promised, eternal, promise."
    ],
    [
      "1 John", 2, "2:28",
      "Christ will appear, and those abiding in him may have confidence rather than shame at his coming.",
      "Future",
      "Future appearing",
      "Christ's public return remains future. Cross-references: 2:28 → Isaiah 25:9, Mark 8:38. Concordances: 2:28 → confidence, appear, abide."
    ],
    [
      "1 John", 3, "3:1–3",
      "When Christ appears, believers will be like him because they will see him as he is.",
      "Future",
      "Future glorification",
      "Believers presently are God's children but have not yet received the complete transformed condition. Cross-references: 3:1 → Hosea 1:10, John 3:16; 3:2 → Job 19:26, Matthew 5:8; 3:3 → Luke 6:36, Romans 15:12. Concordances: 3:1 → bestowed, knoweth, knew; 3:2 → appear, beloved, doth; 3:3 → purifieth, pure, hope."
    ],
    [
      "1 John", 3, "3:14–15",
      "Love for fellow believers demonstrates passage from death to life, while persistent hatred remains associated with death.",
      "Ongoing",
      "Present spiritual reality with final consequences",
      "Love evidences regeneration; unrepentant hatred contradicts possession of eternal life. Cross-references: 3:14 → Psalms 16:3, Matthew 25:40; 3:15 → Genesis 27:41, Galatians 5:20. Concordances: 3:14 → abideth, loveth, passed; 3:15 → abiding, murderer, hateth."
    ],
    [
      "1 John", 3, "3:21–22",
      "Those approaching God with an obedient conscience receive answers to prayer.",
      "Conditional",
      "Ongoing prayer promise",
      "The promise assumes requests consistent with God's will and the believer's abiding relationship with him. Cross-references: 3:21 → Job 22:26, Hebrews 4:16; 3:22 → Isaiah 55:6, Matthew 7:7. Concordances: 3:21 → condemn, confidence, beloved; 3:22 → pleasing, ask, whatsoever."
    ],
    [
      "1 John", 4, "4:1–3",
      "The spirit of antichrist that believers had heard would come is already operating through those denying Christ's incarnation.",
      "Fulfilled",
      "Fulfilled and continuing",
      "False teachers denying the true Jesus were active in John's day and continue to appear. Cross-references: 4:1 → Jeremiah 29:8, Matthew 7:15; 4:2 → John 16:13, 1 Corinthians 12:3; 4:3 → 2 Thessalonians 2:3, 2 John 1:7. Concordances: 4:1 → try, spirits, false; 4:2 → confesseth, hereby, flesh; 4:3 → confesseth, antichrist, already."
    ],
    [
      "1 John", 4, "4:4–6",
      "Those born of God will overcome antichristian teachers because the One within them is greater than the one in the world.",
      "Ongoing",
      "Fulfilled through spiritual preservation",
      "The Spirit enables believers to recognize and resist teaching that contradicts the apostolic Christ. Cross-references: 4:4 → John 10:28, Romans 8:37; 4:5 → Isaiah 30:10, John 8:23; 4:6 → 2 Chronicles 18:21, John 10:16. Concordances: 4:4 → overcome, greater, little; 4:5 → heareth, world, speak; 4:6 → hereby, error, heareth."
    ],
    [
      "1 John", 4, "4:17–18",
      "Mature love gives believers confidence in the day of judgment and drives out condemning fear.",
      "Future",
      "Confidence present; judgment day future",
      "Those perfected in God's love need not expect condemnation when Christ judges. Cross-references: 4:17 → Matthew 11:22, John 15:20; 4:18 → Job 15:21, Luke 1:74. Concordances: 4:17 → herein, boldness, perfect; 4:18 → torment, casteth, feareth."
    ],
    [
      "1 John", 5, "5:4–5",
      "Those born of God overcome the world through faith in Jesus as the Son of God.",
      "Ongoing",
      "Fulfilled spiritually; final victory future",
      "Believers resist the world's unbelieving system, while complete victory will be manifested at Christ's return. Cross-references: 5:4 → John 16:33, Romans 8:35; 5:5 → Acts 8:37, 1 John 4:15. Concordances: 5:4 → overcometh, victory, whatsoever; 5:5 → overcometh, believeth, world."
    ],
    [
      "1 John", 5, "5:11–13",
      "Those possessing the Son possess eternal life and may know that they have it.",
      "Ongoing",
      "Present spiritual fulfillment; resurrection completion future",
      "Eternal life begins through union with Christ and reaches bodily completion in resurrection. Cross-references: 5:11 → Matthew 25:46, John 1:32; 5:12 → Mark 16:16, John 3:15; 5:13 → John 3:18, 2 Corinthians 5:1. Concordances: 5:11 → record, eternal, life; 5:12 → life, son, hath; 5:13 → eternal, believe, written."
    ],
    [
      "1 John", 5, "5:14–15",
      "God hears and answers requests made according to his will.",
      "Conditional",
      "Ongoing prayer promise",
      "The promise concerns requests governed by God's revealed character and purpose. Cross-references: 5:14 → Jeremiah 29:12, Matthew 7:7; 5:15 → Proverbs 15:29, Mark 11:24. Concordances: 5:14 → confidence, heareth, ask; 5:15 → petitions, desired, ask."
    ],
    [
      "1 John", 5, "5:16–17",
      "Prayer may result in life for a believer committing sin not unto death, while John distinguishes a sin unto death.",
      "Disputed",
      "Meaning of sin unto death disputed",
      "Interpretations include physical death under discipline, decisive apostasy, persistent rejection of Christ or blasphemy against the Holy Ghost. Cross-references: 5:16 → Genesis 20:7, Matthew 12:31; 5:17 → Isaiah 1:18, Romans 5:20. Concordances: 5:16 → ask, pray, death; 5:17 → unrighteousness, death, sin."
    ],
    [
      "1 John", 5, "5:18–20",
      "Those born of God are preserved from the wicked one and are given understanding through Christ.",
      "Ongoing",
      "Ongoing spiritual preservation",
      "The promise does not mean sinless perfection but preservation from the devil's ultimate dominion. Cross-references: 5:18 → Leviticus 11:37, 1 Peter 1:23; 5:19 → John 12:31, 2 Corinthians 5:1; 5:20 → Isaiah 9:6, Matthew 13:11. Concordances: 5:18 → sinneth, begotten, toucheth; 5:19 → lieth, wickedness, whole; 5:20 → eternal, true, understanding."
    ],
    [
      "2 John", 1, "1:7",
      "Many deceivers who deny Jesus Christ's true coming in the flesh have entered the world and embody the spirit of antichrist.",
      "Fulfilled",
      "Fulfilled in the apostolic era and continuing",
      "Early false teachers denied essential truths about Christ's incarnation, and comparable teaching has continued. Cross-references: 1:7 → 2 Peter 2:1, 1 John 2:18. Concordances: 1:7 → deceivers, antichrist, deceiver."
    ],
    [
      "2 John", 1, "1:8",
      "Believers who guard the apostolic truth will receive a full reward rather than lose the fruit of faithful labor.",
      "Conditional",
      "Final reward future",
      "The warning calls believers to perseverance so that deception does not diminish their final reward. Cross-references: 1:8 → Daniel 12:3, Matthew 24:4. Concordances: 1:8 → lose, reward, wrought."
    ],
    [
      "2 John", 1, "1:9–11",
      "Those abiding in Christ's doctrine possess the Father and Son, while those abandoning it do not possess God.",
      "Conditional",
      "Ongoing covenant promise and warning",
      "John commands believers not to support teachers who deny the apostolic Christ. Cross-references: 1:9 → John 5:23, Hebrews 3:14; 1:10 → Genesis 24:12, Galatians 1:8; 1:11 → Psalms 50:18, Revelation 18:4. Concordances: 1:9 → transgresseth, abideth, doctrine; 1:10 → speed, bid, doctrine; 1:11 → biddeth, partaker, speed."
    ],
    [
      "Jude", 1, "1:3–4",
      "Certain corrupt teachers marked for condemnation have secretly entered the church.",
      "Fulfilled",
      "Fulfilled in Jude's generation",
      "Jude identifies the presence of teachers who turned grace into immorality and denied the Lord's authority. Cross-references: 1:3 → Isaiah 45:17, Acts 13:46; 1:4 → 2 Samuel 22:5, Matthew 13:25. Concordances: 1:3 → needful, diligence, contend; 1:4 → crept, denying, lasciviousness."
    ],
    [
      "Jude", 1, "1:5–7",
      "Israel's wilderness destruction, fallen angels and Sodom serve as warnings of the judgment awaiting unbelief and immorality.",
      "Future",
      "Historical examples fulfilled; final judgment future",
      "The earlier judgments demonstrate that covenant privilege does not protect persistent rebellion. Cross-references: 1:5 → Numbers 14:22, 1 Corinthians 10:1; 1:6 → Matthew 25:41, Hebrews 10:27; 1:7 → Genesis 19:24, Matthew 11:24. Concordances: 1:5 → remembrance, once, afterward; 1:6 → estate, reserved, chains; 1:7 → gomorrha, suffering, example."
    ],
    [
      "Jude", 1, "1:8–13",
      "Corrupt dreamers and false teachers will perish like earlier rebels and are reserved for the blackness of darkness.",
      "Future",
      "Present corruption active; final judgment future",
      "Jude compares the teachers to Cain, Balaam and Korah and announces their final condemnation. Cross-references: 1:8 → Psalms 2:1, Luke 19:14; 1:9 → Daniel 10:13, 1 Thessalonians 4:16; 1:10 → 2 Peter 2:12, Romans 1:21; 1:11 → Isaiah 3:9, Matthew 11:21; 1:12 → 2 Chronicles 7:20, Matthew 15:13; 1:13 → Isaiah 57:20, 2 Timothy 3:13. Concordances: 1:8 → dreamers, dignities, filthy; 1:9 → contending, archangel, railing; 1:10 → naturally, brute, corrupt; 1:11 → core, greedily, gainsaying; 1:12 → spots, feeding, withereth; 1:13 → foaming, raging, wandering."
    ],
    [
      "Jude", 1, "1:14–15",
      "Enoch's prophecy declares that the Lord will come with ten thousands of his saints to judge and convict the ungodly.",
      "Future",
      "Final fulfillment future",
      "The universal coming and judgment described have not yet occurred. Jude's wording closely parallels 1 Enoch, though 1 Enoch is not part of the standard Protestant KJV canon. Cross-references: 1:14 → Job 19:25, Matthew 16:27; 1:15 → Psalms 98:9, Matthew 12:31. Concordances: 1:14 → enoch, adam, prophesied; 1:15 → convince, speeches, ungodly."
    ],
    [
      "Jude", 1, "1:16–19",
      "The apostles foretold that mockers would arise in the last time, follow ungodly desires and cause divisions.",
      "Fulfilled",
      "Fulfilled in Jude's day and continuing",
      "Jude identifies the divisive false teachers among his readers as the foretold mockers. Cross-references: 1:16 → Isaiah 29:24, 1 Corinthians 10:10; 1:17 → Malachi 4:4, Ephesians 2:20; 1:18 → Psalms 14:1, Acts 20:29; 1:19 → Isaiah 65:5, 1 Corinthians 6:19. Concordances: 1:16 → murmurers, complainers, admiration; 1:17 → apostles, beloved, remember; 1:18 → mockers, ungodly, lusts; 1:19 → sensual, separate, having."
    ],
    [
      "Jude", 1, "1:20–23",
      "Those building themselves in faith, praying in the Holy Ghost and remaining in God's love await Christ's mercy unto eternal life.",
      "Conditional",
      "Perseverance present; final mercy future",
      "Believers are commanded to persevere and rescue others while awaiting complete eternal life. Cross-references: 1:20 → Zechariah 12:10, Acts 26:18; 1:21 → Job 14:14, Matthew 24:42; 1:22 → Ezekiel 34:17, Hebrews 6:4; 1:23 → Amos 4:11, Romans 11:14. Concordances: 1:20 → praying, building, beloved; 1:21 → looking, eternal, yourselves; 1:22 → difference, making, compassion; 1:23 → pulling, hating, spotted."
    ],
    [
      "Jude", 1, "1:24–25",
      "God is able to preserve believers from falling and present them faultless before his glory with great joy.",
      "Future",
      "Preservation ongoing; final presentation future",
      "The doxology grounds the believer's final security and glorification in God's preserving power. Cross-references: 1:24 → Leviticus 14:11, Matthew 5:12; 1:25 → Isaiah 12:2, John 4:22. Concordances: 1:24 → faultless, falling, exceeding; 1:25 → majesty, saviour, dominion."
    ]
  ];
  /*
   * Add Pack 10 rows.
   */
  data.push(...pack10Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Canonical order through Jude.
   */
  const pack10BookOrder = [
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
    "Philemon",
    "Hebrews",
    "James",
    "1 Peter",
    "2 Peter",
    "1 John",
    "2 John",
    "3 John",
    "Jude"
  ];
  const pack10ChapterCounts = {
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
    "Philemon": 1,
    "Hebrews": 13,
    "James": 5,
    "1 Peter": 5,
    "2 Peter": 3,
    "1 John": 5,
    "2 John": 1,
    "3 John": 1,
    "Jude": 1
  };
  const pack10NewBooks = [
    "Hebrews",
    "James",
    "1 Peter",
    "2 Peter",
    "1 John",
    "2 John",
    "3 John",
    "Jude"
  ];
  /*
   * Add automatic rows for chapters without a separately
   * catalogued prophetic unit.
   */
  pack10NewBooks.forEach(book => {
    for (
      let chapter = 1;
      chapter <= pack10ChapterCounts[book];
      chapter++
    ) {
      const chapterHasEntry = data.some(row =>
        row.book === book &&
        Number(row.chapter) === chapter
      );
      if (!chapterHasEntry) {
        let explanation =
          "This chapter contains doctrine, ethical instruction, " +
          "pastoral counsel or historical reflection but no " +
          "separately catalogued predictive prophecy under the " +
          "stated method.";
        if (book === "3 John") {
          explanation =
            "Third John contains personal commendation, rebuke, " +
            "hospitality instruction and travel plans but no new " +
            "explicit divine predictive oracle.";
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
  if (!document.getElementById("pack10FutureStyle")) {
    const style = document.createElement("style");
    style.id = "pack10FutureStyle";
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
  const pack10CategoryOrder = [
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
  pack10CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previouslySelectedCategory &&
    pack10CategoryOrder.includes(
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
    pack10BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (
    pack10BookOrder.includes(previouslySelectedBook)
  ) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild chapter filter.
   */
  function rebuildPack10ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack10ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack10ChapterCounts));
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
  rebuildPack10ChapterFilter();
  /*
   * Canonical sorting through Jude.
   */
  compareRows = function(a, b) {
    const bookA = pack10BookOrder.indexOf(a.book);
    const bookB = pack10BookOrder.indexOf(b.book);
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
   * Filtering through Jude.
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
      rebuildPack10ChapterFilter();
      renderTable();
    }
  );
  /*
   * Reset support.
   */
  resetButton.addEventListener("click", () => {
    bookFilterElement.value = "";
    rebuildPack10ChapterFilter();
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
  function pack10CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack10CSV() {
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
          row.map(pack10CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-jude.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack10CSV
  );
  /*
   * Update title and subtitle.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Jude",
    "Books 1–65: Genesis through Jude — " +
      "book-by-book and chapter-by-chapter"
  );
  /*
   * Add interpretation note.
   */
  const notice = document.querySelector(".notice");
  if (
    notice &&
    !document.getElementById("pack10InterpretationNote")
  ) {
    const note = document.createElement("div");
    note.id = "pack10InterpretationNote";
    note.style.marginTop = "10px";
    note.innerHTML =
      "<strong>Hebrews–Jude note:</strong> This pack " +
      "distinguishes Old Testament prophecies explicitly " +
      "applied to Christ, conditional perseverance warnings, " +
      "present covenant promises and future resurrection or " +
      "judgment passages. Hebrews 6, 1 Peter 4, 2 Peter 3, " +
      "1 John 5 and Jude contain entries marked " +
      "<em>disputed</em> where major interpretations differ.";
    notice.appendChild(note);
  }
  renderTable();
})();
