
(() => {
  /*
   * KJV Prophecy Tracker
   * Data Pack 11: Revelation
   *
   * Requires:
   *   Base Genesis file
   *   Data Packs 2–10
   *
   * Revelation explicitly identifies itself as prophecy:
   * Revelation 1:3; 22:7, 10, 18–19.
   *
   * Interpretive systems represented:
   *
   *   Preterist:
   *     Much of Revelation concerns Rome, Jerusalem and events
   *     near the first-century readers.
   *
   *   Historicist:
   *     Revelation portrays successive periods of church and
   *     world history.
   *
   *   Futurist:
   *     Much of Revelation 4–22 awaits a future tribulation,
   *     return of Christ, millennium and final state.
   *
   *   Idealist:
   *     Revelation symbolically portrays recurring conflict
   *     between God's kingdom and rebellious world powers.
   *
   * Entries are marked Disputed where these systems result
   * in substantially different fulfillment conclusions.
   */
  if (
    typeof data === "undefined" ||
    typeof renderTable === "undefined" ||
    !document.getElementById("bookFilter")
  ) {
    console.error(
      "Data Pack 11 requires the Genesis–Jude tracker " +
      "with Packs 2–10 installed."
    );
    return;
  }
  if (document.body.dataset.prophecyPack11Loaded === "true") {
    console.warn("Prophecy Data Pack 11 is already loaded.");
    return;
  }
  document.body.dataset.prophecyPack11Loaded = "true";
  const pack11Rows = [
    [
      "Revelation", 1, "1:1–3",
      "The Revelation concerns things that must shortly come to pass; those who read, hear and keep its words are blessed because the time is at hand.",
      "Disputed",
      "Fulfillment timing disputed",
      "Preterists emphasize events near the first-century readers. Futurists understand “shortly” as rapid execution once events begin or as prophetic imminence. Idealists see recurring fulfillment throughout the church age. Cross-references: 1:1 → Psalms 25:14, John 3:32; 1:2 → John 1:32, Acts 22:15; 1:3 → Jeremiah 51:61, Romans 13:11. Concordances: 1:1 → signified, revelation, shortly; 1:2 → record, testimony, bare; 1:3 → readeth, prophecy, therein."
    ],
    [
      "Revelation", 1, "1:4–6",
      "Jesus Christ is the faithful witness, the first begotten of the dead and ruler of earthly kings who redeemed his people by his blood.",
      "Fulfilled",
      "Fulfilled in Christ's death, resurrection and exaltation",
      "Jesus died, rose as the firstfruits of resurrection and was exalted to divine authority. The complete visible submission of earthly rulers remains future. Cross-references: 1:4 → Isaiah 11:2, Hebrews 1:10; 1:5 → Deuteronomy 7:8, Matthew 28:18; 1:6 → Exodus 19:6, John 5:23. Concordances: 1:4 → asia, churches, spirits; 1:5 → begotten, washed, faithful; 1:6 → dominion, amen, kings."
    ],
    [
      "Revelation", 1, "1:7",
      "Jesus will come with clouds, every eye will see him, including those who pierced him, and all kindreds of the earth will mourn.",
      "Future",
      "Final public fulfillment future",
      "Christ's universally visible cloud-coming has not yet occurred. Some preterists see an anticipatory fulfillment in Jerusalem's judgment, but Revelation also points toward Christ's final appearing. Cross-references: 1:7 → Numbers 24:17, Matthew 24:30. Concordances: 1:7 → wail, pierced, kindreds."
    ],
    [
      "Revelation", 1, "1:12–18",
      "The risen Christ appears among the lampstands, declares himself alive for evermore and possesses the keys of hell and death.",
      "Fulfilled",
      "Fulfilled in Christ's resurrection and authority",
      "Jesus died and rose permanently. His possession of the keys signifies authority over death and the realm of the dead. Cross-references: 1:12 → Ezekiel 43:5, Micah 6:9; 1:13 → Isaiah 11:5, Hebrews 2:14; 1:14 → Daniel 7:9, Matthew 28:3; 1:15 → Isaiah 17:13, Ezekiel 40:3; 1:16 → Isaiah 11:4, Matthew 17:2; 1:17 → Exodus 14:13, John 13:23; 1:18 → Job 19:25, Matthew 16:19. Concordances: 1:12 → candlesticks, golden, turned; 1:13 → girt, paps, candlesticks; 1:14 → wool, hairs, snow; 1:15 → furnace, sound, burned; 1:16 → twoedged, shineth, sharp; 1:17 → last, fell, feet; 1:18 → keys, evermore, hell."
    ],
    [
      "Revelation", 1, "1:19–20",
      "John is commanded to record what he has seen, present realities and things that will occur afterward; the lampstands represent churches and the stars their angels.",
      "Introductory",
      "Introduces the book's prophetic structure",
      "Interpretations differ over whether the three clauses form a strict chronological outline. The seven lampstands are explicitly identified as the seven churches. Cross-references: 1:19 → Revelation 4:1, Revelation 1:11; 1:20 → Malachi 2:7, Matthew 13:11. Concordances: 1:19 → hereafter, write, seen; 1:20 → candlesticks, sawest, mystery."
    ],
    [
      "Revelation", 2, "2:1–5",
      "If the church at Ephesus does not repent and recover its first love and works, Christ will remove its candlestick.",
      "Conditional",
      "Exact historical fulfillment not recorded",
      "The congregation was required to repent. Christianity later disappeared from ancient Ephesus, but Scripture does not identify a particular event as the direct removal of this lampstand. Cross-references: 2:1 → Ezekiel 28:13, Matthew 18:20; 2:2 → Psalms 1:6, Matthew 7:23; 2:3 → Micah 7:9, Luke 21:19; 2:4 → Jeremiah 2:2, Matthew 24:12; 2:5 → Isaiah 1:26, Matthew 21:41. Concordances: 2:1 → holdeth, candlesticks, ephesus; 2:2 → liars, tried, patience; 2:3 → fainted, laboured, borne; 2:4 → somewhat, nevertheless, love; 2:5 → candlestick, quickly, repent."
    ],
    [
      "Revelation", 2, "2:6–7",
      "The one who overcomes will eat from the tree of life in God's paradise.",
      "Future",
      "Final inheritance future",
      "Revelation 22 portrays the tree of life in the New Jerusalem, where God's servants receive permanent access to it. Cross-references: 2:6 → 2 Chronicles 19:2, 2 John 1:9; 2:7 → Ezekiel 28:13, Matthew 13:43. Concordances: 2:6 → nicolaitanes, hatest, deeds; 2:7 → paradise, overcometh, churches."
    ],
    [
      "Revelation", 2, "2:8–10",
      "The church at Smyrna will experience imprisonment and tribulation for ten days but is promised the crown of life if faithful unto death.",
      "Disputed",
      "Local persecution likely fulfilled; exact ten-day meaning disputed",
      "The period may describe ten literal days, a short complete period or, in some historicist readings, a longer era. The final crown of life awaits Christ's judgment. Cross-references: 2:8 → Revelation 1:17, Revelation 2:1; 2:9 → Luke 4:18, John 16:33; 2:10 → Habakkuk 2:3, Matthew 10:22. Concordances: 2:8 → smyrna, church, last; 2:9 → blasphemy, poverty, tribulation; 2:10 → tried, tribulation, devil."
    ],
    [
      "Revelation", 2, "2:11",
      "The faithful overcomer will not be hurt by the second death.",
      "Future",
      "Final fulfillment future",
      "Revelation 20:14 and 21:8 identify the lake of fire as the second death. Those belonging to Christ will be delivered from it. Cross-references: 2:11 → Mark 7:16, Revelation 2:7. Concordances: 2:11 → overcometh, churches, hurt."
    ],
    [
      "Revelation", 2, "2:12–16",
      "Unless the church at Pergamos repents of corrupt teaching, Christ will fight against the offenders with the sword of his mouth.",
      "Conditional",
      "Local outcome not recorded; warning remains applicable",
      "Scripture does not narrate the congregation's later response. Revelation 19:15 portrays Christ using the sword of his mouth in final judgment. Cross-references: 2:12 → Isaiah 11:4, Hebrews 4:12; 2:13 → Matthew 10:23, Luke 21:17; 2:14 → Isaiah 57:14, Matthew 18:7; 2:15 → Revelation 2:6, Acts 6:5; 2:16 → Isaiah 11:4, Acts 17:30. Concordances: 2:12 → pergamos, edges, sharp; 2:13 → antipas, martyr, holdest; 2:14 → balac, stumblingblock, fornication; 2:15 → nicolaitanes, doctrine, hate; 2:16 → quickly, repent, else."
    ],
    [
      "Revelation", 2, "2:17",
      "The overcomer will receive hidden manna, a white stone and a new name known to the recipient.",
      "Future",
      "Ultimate covenant reward future",
      "The symbols are interpreted as heavenly provision, acquittal, admission, victory or personal covenant identity. No single interpretation is universally accepted. Cross-references: 2:17 → Isaiah 56:4, Matthew 13:11. Concordances: 2:17 → overcometh, saving, hidden."
    ],
    [
      "Revelation", 2, "2:18–23",
      "Christ will judge the false prophetess called Jezebel and her followers with affliction and death unless they repent.",
      "Conditional",
      "Local disciplinary fulfillment uncertain",
      "The warning concerned an actual corrupting influence in Thyatira, though no later narrative records the outcome. Historicist and symbolic interpretations apply Jezebel to broader corrupt religious systems. Cross-references: 2:18 → Psalms 2:7, Luke 1:35; 2:19 → Job 17:9, 2 Peter 3:18; 2:20 → 1 Kings 21:23, Acts 15:20; 2:21 → Jeremiah 8:4, 1 Peter 3:20; 2:22 → Ezekiel 16:37, Luke 13:3; 2:23 → 1 Chronicles 28:9, Matthew 16:27. Concordances: 2:18 → thyatira, flame, church; 2:19 → charity, patience, last; 2:20 → sufferest, seduce, prophetess; 2:21 → space, fornication, repented; 2:22 → tribulation, adultery, deeds; 2:23 → searcheth, reins, churches."
    ],
    [
      "Revelation", 2, "2:24–25",
      "The faithful in Thyatira must hold what they possess until Christ comes.",
      "Ongoing",
      "Command remains applicable until Christ's coming",
      "The original believers were called to perseverance, and the same principle applies throughout the church age. Cross-references: 2:24 → 2 Corinthians 11:13, 2 Thessalonians 2:9; 2:25 → John 14:3, Acts 11:28. Concordances: 2:24 → thyatira, depths, satan; 2:25 → already, fast, till."
    ],
    [
      "Revelation", 2, "2:26–29",
      "The overcomer will receive authority over the nations, rule with a rod of iron and receive the morning star.",
      "Future",
      "Future participation in Christ's kingdom",
      "The promise echoes Psalm 2. Revelation 20:4 and 22:5 portray the saints reigning with Christ. Cross-references: 2:26 → Psalms 2:8, Matthew 19:28; 2:27 → Psalms 2:8, Luke 22:29; 2:28 → Luke 1:78, 2 Peter 1:19; 2:29 → Mark 7:16, Revelation 2:7. Concordances: 2:26 → overcometh, keepeth, works; 2:27 → shivers, potter, rule; 2:28 → star, morning, give; 2:29 → churches, ear, spirit."
    ],
    [
      "Revelation", 3, "3:1–3",
      "If the church at Sardis does not watch and repent, Christ will come upon it unexpectedly like a thief.",
      "Conditional",
      "Local fulfillment not recorded",
      "The warning concerns disciplinary visitation rather than necessarily Christ's final return, although the thief imagery also appears in end-time teaching. Cross-references: 3:1 → John 1:33, Acts 2:33; 3:2 → Deuteronomy 3:28, Matthew 24:42; 3:3 → Ezekiel 16:61, Matthew 24:42. Concordances: 3:1 → sardis, livest, spirits; 3:2 → watchful, strengthen, remain; 3:3 → thief, repent, watch."
    ],
    [
      "Revelation", 3, "3:4–6",
      "Faithful overcomers will walk with Christ in white, remain confessed before the Father and angels and not have their names blotted from the book of life.",
      "Future",
      "Final vindication future",
      "The promise concerns acceptance before God and participation in eternal life. Interpretations differ over whether the wording implies that genuine believers can lose salvation. Cross-references: 3:4 → 1 Kings 19:18, Luke 20:35; 3:5 → Malachi 3:17, Matthew 10:32; 3:6 → Mark 7:16, Revelation 2:7. Concordances: 3:4 → sardis, few, white; 3:5 → overcometh, blot, confess; 3:6 → churches, ear, spirit."
    ],
    [
      "Revelation", 3, "3:7–9",
      "Christ will give Philadelphia an open door and cause hostile members of the synagogue of Satan to acknowledge that Christ loved the church.",
      "Disputed",
      "Likely local vindication; broader fulfillment disputed",
      "The open door may represent gospel opportunity or secure kingdom access. The promised acknowledgment may have occurred locally, while some place its completion at final judgment. Cross-references: 3:7 → Psalms 16:10, Matthew 16:19; 3:8 → Daniel 11:34, Matthew 26:70; 3:9 → Exodus 11:8, Acts 16:37. Concordances: 3:7 → philadelphia, key, shutteth; 3:8 → denied, shut, open; 3:9 → synagogue, satan, loved."
    ],
    [
      "Revelation", 3, "3:10",
      "Because Philadelphia kept Christ's word, it will be kept from the hour of temptation coming upon the whole world.",
      "Disputed",
      "Fulfillment and nature of preservation disputed",
      "Pretribulation interpreters see removal before a future worldwide tribulation. Others understand protection through trial, preservation from first-century crisis or a promise to the faithful church generally. Cross-references: 3:10 → Isaiah 24:17, Matthew 24:14. Concordances: 3:10 → temptation, try, patience."
    ],
    [
      "Revelation", 3, "3:11–13",
      "Christ will come quickly; the overcomer will become a pillar in God's temple and bear God's name, the New Jerusalem's name and Christ's new name.",
      "Future",
      "Final fulfillment future",
      "Revelation 21–22 describes the New Jerusalem and permanent dwelling of God's people in his presence. Cross-references: 3:11 → Zephaniah 1:14, 2 Timothy 4:8; 3:12 → Isaiah 65:15, Galatians 4:26; 3:13 → Mark 7:16, Revelation 2:7. Concordances: 3:11 → quickly, crown, fast; 3:12 → overcometh, pillar, write; 3:13 → churches, ear, spirit."
    ],
    [
      "Revelation", 3, "3:14–16",
      "Christ will spue the lukewarm Laodicean church from his mouth unless its condition changes.",
      "Conditional",
      "Local outcome not recorded",
      "The congregation was warned against spiritually useless self-sufficiency. The same warning continues to apply to professing churches. Cross-references: 3:14 → Isaiah 55:4, 2 Corinthians 1:20; 3:15 → Hosea 7:8, Matthew 24:12; 3:16 → Jeremiah 15:1, Zechariah 11:8. Concordances: 3:14 → laodiceans, creation, amen; 3:15 → cold, hot, works; 3:16 → lukewarm, spue, cold."
    ],
    [
      "Revelation", 3, "3:17–20",
      "Christ promises fellowship to those who hear his voice, repent and open the door.",
      "Conditional",
      "Ongoing spiritual fulfillment",
      "The immediate context addresses a church needing restored fellowship. The invitation is also commonly applied evangelistically. Cross-references: 3:17 → Deuteronomy 8:12, Matthew 5:3; 3:18 → Isaiah 47:3, Matthew 25:9; 3:19 → 2 Samuel 7:14, Matthew 25:7; 3:20 → Song of Solomon 5:2, Matthew 24:33. Concordances: 3:17 → wretched, miserable, sayest; 3:18 → eyesalve, tried, anoint; 3:19 → chasten, zealous, repent; 3:20 → sup, knock, open."
    ],
    [
      "Revelation", 3, "3:21–22",
      "The overcomer will sit with Christ upon his throne as Christ overcame and sat with the Father.",
      "Future",
      "Future kingdom participation",
      "Christ is already exalted with the Father. The saints' complete participation in his reign awaits the coming kingdom. Cross-references: 3:21 → Daniel 7:13, Matthew 19:28; 3:22 → Mark 7:16, Revelation 2:7. Concordances: 3:21 → overcame, overcometh, grant; 3:22 → churches, ear, spirit."
    ],
    [
      "Revelation", 4, "4:1",
      "John is called through an open heavenly door to see things that must occur hereafter.",
      "Introductory",
      "Introduces the following visions",
      "Futurists commonly treat this as a transition to future events. Preterist, historicist and idealist interpreters structure the following visions differently. Cross-references: 4:1 → Exodus 1:1, John 16:13. Concordances: 4:1 → talking, hereafter, trumpet."
    ],
    [
      "Revelation", 4, "4:2–11",
      "John sees God's heavenly throne, twenty-four elders and four living creatures continually worshipping the eternal Creator.",
      "Ongoing",
      "Heavenly reality presented as ongoing",
      "The vision reveals God's continuing sovereignty and worship. Interpretations differ over whether the elders represent redeemed humanity, heavenly rulers or both. Cross-references: 4:2 → 1 Kings 22:19, Hebrews 8:1; 4:3 → Genesis 9:13, Isaiah 54:9; 4:4 → Esther 8:15, Matthew 19:28; 4:5 → Joel 3:16, Matthew 3:11; 4:6 → Exodus 38:8, 1 Kings 7:23; 4:7 → Genesis 49:9, 1 Corinthians 9:9; 4:8 → Isaiah 13:6, Acts 20:31; 4:9 → Exodus 15:18, Hebrews 7:8; 4:10 → Psalms 72:11, Matthew 2:11; 4:11 → Genesis 1:1, Hebrews 1:2. Concordances: 4:2 → immediately, throne, sat; 4:3 → sardine, rainbow, emerald; 4:4 → crowns, seats, sitting; 4:5 → thunderings, proceeded, lightnings; 4:6 → crystal, glass, behind; 4:7 → flying, eagle, calf; 4:8 → each, almighty, wings; 4:9 → thanks, liveth, honour; 4:10 → crowns, liveth, worship; 4:11 → created, pleasure, worthy."
    ],
    [
      "Revelation", 5, "5:1–5",
      "The Lion of Judah and Root of David has prevailed and is worthy to open the sealed book.",
      "Fulfilled",
      "Fulfilled in Christ's victory",
      "Jesus prevailed through his obedient life, sacrificial death, resurrection and exaltation. Cross-references: 5:1 → Isaiah 8:16, Daniel 12:4; 5:2 → Isaiah 29:11, Job 41:15; 5:3 → Isaiah 41:28, Romans 11:34; 5:4 → Daniel 12:8, Revelation 4:1; 5:5 → Genesis 49:9, Luke 23:28. Concordances: 5:1 → backside, seals, sealed; 5:2 → proclaiming, seals, loose; 5:3 → thereon, open, look; 5:4 → thereon, worthy, read; 5:5 → seals, juda, loose."
    ],
    [
      "Revelation", 5, "5:6–10",
      "The slain Lamb has redeemed people from every kindred, tongue, people and nation and made them kings and priests who will reign upon the earth.",
      "Partial / ongoing",
      "Redemption fulfilled; worldwide gathering ongoing; reign future",
      "Christ's sacrifice accomplished redemption, and the gospel gathers people from all nations. The complete earthly reign remains future or is spiritually present under some interpretations. Cross-references: 5:6 → 1 Samuel 2:10, Luke 1:69; 5:7 → Revelation 4:2, Revelation 5:1; 5:8 → Psalms 33:2, John 5:23; 5:9 → Isaiah 42:10, Matthew 20:28; 5:10 → Exodus 19:6, 1 Peter 2:5. Concordances: 5:6 → spirits, beheld, horns; 5:7 → throne, book, sat; 5:8 → vials, odours, harps; 5:9 → sung, seals, kindred; 5:10 → reign, kings, priests."
    ],
    [
      "Revelation", 5, "5:11–14",
      "Every creature in heaven, earth, under the earth and sea will worship God and the Lamb.",
      "Future",
      "Worship occurring now; universal acknowledgment future",
      "Heavenly beings and believers worship Christ presently, but universal creation-wide acknowledgment has not yet occurred. Cross-references: 5:11 → 1 Kings 22:19, Hebrews 12:22; 5:12 → Zechariah 13:7, Matthew 28:18; 5:13 → Psalms 96:11, Philippians 2:10; 5:14 → Revelation 4:9, Revelation 5:6. Concordances: 5:11 → beheld, thousands, angels; 5:12 → loud, blessing, worthy; 5:13 → creature, sitteth, blessing; 5:14 → worshipped, amen, liveth."
    ],
    [
      "Revelation", 5, "5:1–7",
      "The Lamb's opening of the seven-sealed book will set the following judgments and kingdom purposes into motion.",
      "Disputed",
      "Fulfillment framework disputed",
      "Futurists place most seals in a future tribulation. Preterists connect them with first-century Roman and Jewish events, historicists with successive eras and idealists with recurring judgments. Cross-references: 5:1 → Isaiah 8:16, Daniel 12:4; 5:2 → Isaiah 29:11, Job 41:15; 5:3 → Isaiah 41:28, Romans 11:34; 5:4 → Daniel 12:8, Revelation 4:1; 5:5 → Genesis 49:9, Luke 23:28; 5:6 → 1 Samuel 2:10, Luke 1:69; 5:7 → Revelation 4:2, Revelation 5:1. Concordances: 5:1 → backside, seals, sealed; 5:2 → proclaiming, seals, loose; 5:3 → thereon, open, look; 5:4 → thereon, worthy, read; 5:5 → seals, juda, loose; 5:6 → spirits, beheld, horns; 5:7 → throne, book, sat."
    ],
    [
      "Revelation", 6, "6:1–2",
      "The first seal releases a white-horse rider who goes forth conquering.",
      "Disputed",
      "Identity and fulfillment disputed",
      "Interpretations identify the rider as Christ or the gospel, a counterfeit Messiah, imperial conquest or a recurring spirit of conquest. Cross-references: 6:1 → Acts 4:20, Revelation 4:5; 6:2 → Isaiah 25:8, Matthew 28:18. Concordances: 6:1 → seals, thunder, noise; 6:2 → conquering, conquer, horse."
    ],
    [
      "Revelation", 6, "6:3–4",
      "The second seal releases a red-horse rider who removes peace and produces widespread killing.",
      "Disputed",
      "Historical, recurring and future fulfillments proposed",
      "War has characterized human history. Preterists connect the vision with first-century conflict, historicists with particular wars and futurists with future worldwide warfare. Cross-references: 6:3 → Revelation 4:7, Revelation 6:1; 6:4 → Exodus 9:16, Matthew 10:34. Concordances: 6:3 → seal, opened, beast; 6:4 → horse, red, thereon."
    ],
    [
      "Revelation", 6, "6:5–6",
      "The third seal releases a black-horse rider bringing scarcity and extreme food prices.",
      "Disputed",
      "Famine fulfilled repeatedly; specific fulfillment disputed",
      "The vision may describe first-century scarcity, recurring famine, economic oppression or a future tribulation famine. Cross-references: 6:5 → Leviticus 26:26, Ezekiel 4:10; 6:6 → Psalms 76:10, Revelation 4:6. Concordances: 6:5 → pair, balances, black; 6:6 → penny, barley, measures."
    ],
    [
      "Revelation", 6, "6:7–8",
      "The fourth seal releases Death and Hell with authority over a fourth of the earth through sword, hunger, death and beasts.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "No single historical event is universally accepted as fulfilling every detail. Many futurists expect a future catastrophe of extraordinary scale. Cross-references: 6:7 → Revelation 4:7, Revelation 6:1; 6:8 → Leviticus 26:22, Matthew 11:23. Concordances: 6:7 → seal, fourth, opened; 6:8 → pale, hunger, horse."
    ],
    [
      "Revelation", 6, "6:9–11",
      "Martyred saints will rest until the appointed number of fellow servants who will also be killed is completed.",
      "Partial / ongoing",
      "Martyrdom ongoing; final vindication future",
      "Christians have been martyred throughout history. Their complete vindication awaits God's final judgment. Cross-references: 6:9 → Leviticus 4:7, John 16:2; 6:10 → Deuteronomy 32:36, Luke 18:7; 6:11 → Isaiah 26:20, Matthew 10:21. Concordances: 6:9 → seal, held, fifth; 6:10 → avenge, dost, loud; 6:11 → fellowservants, robes, season."
    ],
    [
      "Revelation", 6, "6:12–17",
      "The sixth seal brings a great earthquake, cosmic upheaval and terror among all classes at the Lamb's great day of wrath.",
      "Future",
      "Final fulfillment future; historical symbolism also proposed",
      "Preterists and idealists may interpret the imagery as political and covenantal collapse. The universal scope is commonly associated with Christ's final judgment. Cross-references: 6:12 → Isaiah 13:9, Matthew 24:7; 6:13 → Isaiah 33:9, Matthew 24:29; 6:14 → Isaiah 2:14, Hebrews 1:11; 6:15 → Joshua 10:16, Hebrews 11:38; 6:16 → Psalms 2:9, Matthew 26:64; 6:17 → Isaiah 13:6, Luke 21:36. Concordances: 6:12 → earthquake, black, seal; 6:13 → untimely, casteth, shaken; 6:14 → scroll, island, rolled; 6:15 → bondman, dens, rocks; 6:16 → rocks, sitteth, hide; 6:17 → able, wrath, stand."
    ],
    [
      "Revelation", 7, "7:1–3",
      "Four destructive winds are restrained until God's servants are sealed.",
      "Disputed",
      "Protective sealing and timing disputed",
      "The sealing may describe spiritual preservation of believers, protection of a Jewish remnant or protection during a future tribulation. Cross-references: 7:1 → Isaiah 11:12, Matthew 24:31; 7:2 → Malachi 3:1, 2 Corinthians 1:22; 7:3 → Exodus 9:4, Matthew 24:22. Concordances: 7:1 → holding, winds, corners; 7:2 → ascending, seal, loud; 7:3 → foreheads, sealed, hurt."
    ],
    [
      "Revelation", 7, "7:4–8",
      "One hundred forty-four thousand servants are sealed from the twelve tribes of Israel.",
      "Disputed",
      "Identity and fulfillment disputed",
      "Interpretations include a literal Jewish remnant, the symbolic totality of God's redeemed people or a special group of end-time witnesses. Cross-references: 7:4 → Genesis 15:5, Matthew 19:28; 7:5 → Exodus 1:2, 1 Corinthians 2:1; 7:6 → Luke 2:36, Genesis 48:5; 7:7 → Genesis 49:5, Joshua 19:1; 7:8 → Genesis 48:19, Numbers 1:36. Concordances: 7:4 → sealed, tribes, forty; 7:5 → juda, sealed, gad; 7:6 → aser, manasses, nephthalim; 7:7 → sealed, issachar, simeon; 7:8 → zabulon, sealed, benjamin."
    ],
    [
      "Revelation", 7, "7:9–14",
      "A countless multitude from every nation stands before the Lamb after coming out of great tribulation.",
      "Partial / ongoing",
      "Worldwide redemption underway; final assembly future",
      "The gospel has gathered believers from every region. Interpretations differ over whether “great tribulation” means Christian suffering generally or a specific final period. Cross-references: 7:9 → Genesis 13:16, Luke 21:36; 7:10 → Isaiah 45:15, Luke 3:6; 7:11 → Psalms 45:11, John 5:23; 7:12 → Isaiah 51:3, 2 Corinthians 9:11; 7:13 → Judges 13:6, John 7:28; 7:14 → Isaiah 1:18, Matthew 24:21. Concordances: 7:9 → palms, kindreds, robes; 7:10 → sitteth, loud, lamb; 7:11 → faces, worshipped, angels; 7:12 → thanksgiving, blessing, amen; 7:13 → arrayed, robes, white; 7:14 → robes, sir, tribulation."
    ],
    [
      "Revelation", 7, "7:15–17",
      "The redeemed will serve God, dwell under his protection, hunger and thirst no more and have every tear wiped away.",
      "Future",
      "Final fulfillment future",
      "Revelation 21:3–4 repeats these promises in the final new-creation setting. Cross-references: 7:15 → Exodus 29:45, 2 Corinthians 6:16; 7:16 → Isaiah 4:5, Matthew 5:6; 7:17 → Isaiah 12:3, Matthew 2:6. Concordances: 7:15 → sitteth, throne, temple; 7:16 → hunger, heat, thirst; 7:17 → wipe, fountains, tears."
    ],
    [
      "Revelation", 8, "8:1–6",
      "The seventh seal brings silence in heaven, followed by judgments connected with the prayers of the saints.",
      "Disputed",
      "Prophetic sequence and fulfillment disputed",
      "Futurists place the scene in a future tribulation. Other interpretations connect it with Roman-era events, successive history or recurring divine responses to persecuted saints. Cross-references: 8:1 → Habakkuk 2:20, Zechariah 2:13; 8:2 → Numbers 10:1, Luke 1:19; 8:3 → Amos 9:1, Hebrews 4:15; 8:4 → Exodus 30:1, Luke 1:10; 8:5 → Isaiah 29:6, Matthew 24:7; 8:6 → Revelation 8:2, Isaiah 27:13. Concordances: 8:1 → seal, space, silence; 8:2 → trumpets, angels, stood; 8:3 → censer, prayers, golden; 8:4 → ascended, prayers, smoke; 8:5 → thunderings, censer, earthquake; 8:6 → trumpets, sound, angels."
    ],
    [
      "Revelation", 8, "8:7",
      "The first trumpet brings hail and fire mixed with blood, burning a third of the trees and all green grass.",
      "Disputed",
      "Literal, historical and symbolic interpretations differ",
      "No fulfillment is universally accepted. Proposed applications include warfare, ecological disaster, Roman-era judgment or future supernatural catastrophe. Cross-references: 8:7 → Exodus 9:23, Matthew 7:25. Concordances: 8:7 → sounded, hail, green."
    ],
    [
      "Revelation", 8, "8:8–9",
      "The second trumpet casts something like a burning mountain into the sea, turning a third of the sea to blood and destroying ships and marine life.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "Interpretations range from the fall of a great empire to volcanic or supernatural maritime catastrophe. Cross-references: 8:8 → Exodus 7:17, Mark 11:23; 8:9 → Exodus 7:21, Isaiah 2:16. Concordances: 8:8 → sounded, burning, became; 8:9 → creatures, ships, third."
    ],
    [
      "Revelation", 8, "8:10–11",
      "The third trumpet brings the star Wormwood, making a third of the waters bitter and causing many deaths.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "Interpretations include corrupt teaching, a fallen ruler, environmental poisoning, an astronomical event or supernatural judgment. Cross-references: 8:10 → Exodus 7:20, Luke 10:18; 8:11 → Jeremiah 9:15, Hebrews 12:15. Concordances: 8:10 → lamp, star, fountains; 8:11 → wormwood, star, bitter."
    ],
    [
      "Revelation", 8, "8:12",
      "The fourth trumpet darkens a third of the sun, moon and stars.",
      "Disputed",
      "Symbolic, historical and future interpretations differ",
      "The imagery may represent political collapse, diminished light or a literal future cosmic judgment. Cross-references: 8:12 → Exodus 10:21, Matthew 24:29. Concordances: 8:12 → shone, sounded, darkened."
    ],
    [
      "Revelation", 8, "8:13",
      "Three greater woes will follow the remaining trumpet blasts.",
      "Future",
      "Future within the vision; historical placement disputed",
      "The prophecy introduces the fifth, sixth and seventh trumpets. Cross-references: 8:13 → Psalms 103:20, Hebrews 1:14. Concordances: 8:13 → inhabiters, flying, voices."
    ],
    [
      "Revelation", 9, "9:1–12",
      "The fifth trumpet opens the bottomless pit and releases locust-like beings that torment unsealed people for five months.",
      "Disputed",
      "Identity and fulfillment disputed",
      "Interpretations include demonic beings, invading armies, oppressive religious forces or a future supernatural plague. The text explicitly distinguishes them from ordinary locusts. Cross-references: 9:1 → Isaiah 14:12, Luke 10:18; 9:2 → Genesis 19:28, Acts 2:19; 9:3 → Exodus 10:4, Luke 10:19; 9:4 → Exodus 12:23, Matthew 24:24; 9:5 → Daniel 7:6, John 19:11; 9:6 → Isaiah 2:19, Luke 23:30; 9:7 → Daniel 7:4, Joel 2:4; 9:8 → 2 Kings 9:30, 1 Corinthians 11:14; 9:9 → Isaiah 9:5, Joel 2:5; 9:10 → 2 Chronicles 10:11, Luke 11:12; 9:11 → Job 26:6, John 12:31; 9:12 → Revelation 8:13, Revelation 9:13. Concordances: 9:1 → key, bottomless, star; 9:2 → bottomless, darkened, furnace; 9:3 → scorpions, locusts, smoke; 9:4 → foreheads, seal, green; 9:5 → scorpion, striketh, tormented; 9:6 → flee, desire, find; 9:7 → shapes, crowns, locusts; 9:8 → lions, teeth, hair; 9:9 → breastplates, running, wings; 9:10 → stings, tails, scorpions; 9:11 → abaddon, apollyon, bottomless; 9:12 → woes, hereafter, past."
    ],
    [
      "Revelation", 9, "9:13–19",
      "The sixth trumpet releases four bound angels at Euphrates and an enormous mounted army that kills a third of humanity.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "Historicists apply the imagery to military powers arising near Euphrates. Futurists often expect a future literal or demonic army. Cross-references: 9:13 → Exodus 30:2, Hebrews 9:24; 9:14 → Jeremiah 51:63, Genesis 2:14; 9:15 → Revelation 8:7, Revelation 8:9; 9:16 → Ezekiel 23:6, Daniel 7:10; 9:17 → Genesis 19:24, Isaiah 5:28; 9:18 → Revelation 9:15, Revelation 9:17; 9:19 → Isaiah 9:15, Ephesians 4:14. Concordances: 9:13 → sounded, sixth, horns; 9:14 → euphrates, loose, sixth; 9:15 → loosed, hour, angels; 9:16 → horsemen, army, number; 9:17 → breastplates, jacinth, issued; 9:18 → issued, brimstone, mouths; 9:19 → tails, serpents, hurt."
    ],
    [
      "Revelation", 9, "9:20–21",
      "The surviving population will refuse to repent of idolatry, murder, sorcery, fornication and theft despite the trumpet judgments.",
      "Future",
      "Response fulfilled in recurring patterns; final setting disputed",
      "Human refusal to repent after judgment is repeatedly demonstrated in history. Its specific trumpet-setting fulfillment depends upon the interpretation of the preceding visions. Cross-references: 9:20 → Deuteronomy 31:29, 1 Timothy 4:1; 9:21 → Isaiah 47:9, Galatians 5:20. Concordances: 9:20 → plagues, repented, devils; 9:21 → thefts, murders, sorceries."
    ],
    [
      "Revelation", 10, "10:1–4",
      "Seven thunders utter messages that John is commanded to seal rather than write.",
      "Introductory",
      "Content intentionally unrevealed",
      "Because Scripture seals the messages, proposed identifications or fulfillment claims concerning the seven thunders are speculative. Cross-references: 10:1 → Genesis 9:11, Luke 21:27; 10:2 → Psalms 2:8, Matthew 28:18; 10:3 → Isaiah 5:29, Jeremiah 25:30; 10:4 → Isaiah 8:1, Daniel 12:4. Concordances: 10:1 → rainbow, clothed, pillars; 10:2 → foot, open, book; 10:3 → roareth, thunders, uttered; 10:4 → thunders, uttered, voices."
    ],
    [
      "Revelation", 10, "10:5–7",
      "There will be no further delay when the seventh angel begins to sound; God's mystery announced through the prophets will be finished.",
      "Future",
      "Completion future; timing within Revelation disputed",
      "The seventh trumpet announces the world's kingdom becoming Christ's. The KJV phrase “time no longer” is commonly understood as no further delay rather than the end of sequence or duration itself. Cross-references: 10:5 → Exodus 6:8, Hebrews 6:13; 10:6 → Revelation 4:9, Revelation 4:11; 10:7 → Amos 3:7, Luke 24:44. Concordances: 10:5 → lifted, angel, stand; 10:6 → longer, created, sware; 10:7 → mystery, begin, declared."
    ],
    [
      "Revelation", 10, "10:8–11",
      "John must eat the little book and prophesy again concerning many peoples, nations, tongues and kings.",
      "Fulfilled",
      "Fulfilled through John's continuing prophecy",
      "John received the message and continued recording the visions that follow. Cross-references: 10:8 → Isaiah 30:21, Revelation 10:2; 10:9 → Job 23:12, Colossians 3:6; 10:10 → Psalms 19:10, Proverbs 16:24; 10:11 → Jeremiah 1:9, Ezekiel 37:4. Concordances: 10:8 → standeth, open, book; 10:9 → bitter, belly, honey; 10:10 → ate, bitter, belly; 10:11 → peoples, tongues, prophesy."
    ],
    [
      "Revelation", 11, "11:1–2",
      "The temple and worshippers are measured, while the outer court and holy city are given to Gentiles for forty-two months.",
      "Disputed",
      "Historical, symbolic and future-temple interpretations differ",
      "Preterists associate the passage with first-century Jerusalem, idealists with preservation of the church amid persecution and futurists with a future temple and tribulation. Cross-references: 11:1 → Isaiah 28:17, 2 Corinthians 6:16; 11:2 → Numbers 14:34, Luke 21:24. Concordances: 11:1 → reed, measure, rod; 11:2 → tread, months, measure."
    ],
    [
      "Revelation", 11, "11:3–6",
      "Two witnesses will prophesy for 1,260 days with miraculous authority comparable to Moses and Elijah.",
      "Disputed",
      "Identity and fulfillment disputed",
      "Interpretations include two literal end-time prophets, Moses and Elijah, Elijah and Enoch, the witnessing church, the Old and New Testaments or other symbolic representatives. Cross-references: 11:3 → Isaiah 22:12, John 15:27; 11:4 → Exodus 8:22, Romans 11:17; 11:5 → Numbers 16:28, Acts 9:4; 11:6 → Exodus 7:17, Luke 4:25. Concordances: 11:3 → witnesses, sackcloth, clothed; 11:4 → candlesticks, olive, standing; 11:5 → devoureth, proceedeth, hurt; 11:6 → often, prophecy, plagues."
    ],
    [
      "Revelation", 11, "11:7–12",
      "The beast will kill the two witnesses; after three and a half days God will raise and call them into heaven before their enemies.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "Futurists usually expect literal future events. Historicists and idealists understand the witnesses' apparent defeat and vindication symbolically. Cross-references: 11:7 → Daniel 7:21, Luke 13:32; 11:8 → Genesis 19:24, Luke 13:33; 11:9 → Isaiah 33:1, Matthew 7:2; 11:10 → 1 Kings 22:18, Matthew 10:22; 11:11 → Joshua 2:9, Romans 8:11; 11:12 → Exodus 14:25, Acts 1:9. Concordances: 11:7 → ascendeth, bottomless, overcome; 11:8 → spiritually, bodies, street; 11:9 → kindreds, graves, bodies; 11:10 → tormented, merry, gifts; 11:11 → entered, half, fell; 11:12 → ascended, beheld, hither."
    ],
    [
      "Revelation", 11, "11:8",
      "The witnesses' bodies will lie in the great city spiritually called Sodom and Egypt, where the Lord was crucified.",
      "Disputed",
      "Jerusalem indicated; symbolic significance disputed",
      "The crucifixion reference points toward Jerusalem, while some identify the great city more broadly with the rebellious world. Cross-references: 11:8 → Genesis 19:24, Luke 13:33. Concordances: 11:8 → spiritually, bodies, street."
    ],
    [
      "Revelation", 11, "11:13–14",
      "A great earthquake will destroy a tenth of the city, kill seven thousand and cause survivors to fear and glorify God.",
      "Disputed",
      "Historical and future fulfillments proposed",
      "No single event is universally accepted as matching all details. Cross-references: 11:13 → Joshua 7:19, Acts 1:15; 11:14 → Revelation 8:13, Revelation 9:12. Concordances: 11:13 → affrighted, earthquake, tenth; 11:14 → quickly, past, woe."
    ],
    [
      "Revelation", 11, "11:15–18",
      "The seventh trumpet announces that the kingdoms of the world belong to Christ and that the time has come to judge the dead and reward God's servants.",
      "Future",
      "Kingdom inaugurated; complete fulfillment future",
      "Christ presently possesses authority, but universal visible rule, resurrection judgment and final reward remain future. Cross-references: 11:15 → Exodus 15:18, Luke 1:33; 11:16 → Revelation 4:4, Revelation 4:10; 11:17 → Psalms 102:13, Matthew 11:25; 11:18 → Psalms 2:1, Matthew 5:12. Concordances: 11:15 → voices, sounded, kingdoms; 11:16 → seats, faces, worshipped; 11:17 → almighty, thanks, reigned; 11:18 → angry, shouldest, judged."
    ],
    [
      "Revelation", 11, "11:19",
      "God's heavenly temple opens, revealing the covenant ark amid lightning, earthquake and hail.",
      "Future",
      "Final judgment and covenant-vindication symbolism",
      "The scene anticipates the later judgments and final manifestation of God's presence. Cross-references: 11:19 → Exodus 9:18, 2 Corinthians 3:14. Concordances: 11:19 → thunderings, testament, earthquake."
    ],
    [
      "Revelation", 12, "12:1–5",
      "A woman gives birth to a male child destined to rule all nations, while a dragon seeks to destroy him; the child is caught up to God and his throne.",
      "Partial / ongoing",
      "Christ's birth and ascension fulfilled; woman's identity disputed",
      "The male child is commonly identified as Christ through Psalm 2's rod-of-iron language. The woman is variously identified as Israel, Mary, the covenant people of God or a combined symbol. Cross-references: 12:1 → Isaiah 49:14, Matthew 12:38; 12:2 → Isaiah 53:11, John 16:21; 12:3 → Isaiah 9:15, Daniel 2:41–42; 12:4 → Daniel 8:9, Matthew 2:3; 12:5 → Psalms 2:9, Matthew 1:25. Concordances: 12:1 → wonder, stars, moon; 12:2 → travailing, pained, birth; 12:3 → crowns, wonder, dragon; 12:4 → tail, dragon, stars; 12:5 → caught, rule, rod."
    ],
    [
      "Revelation", 12, "12:6",
      "The woman will be preserved in a wilderness place for 1,260 days.",
      "Disputed",
      "Historical, symbolic and future fulfillment disputed",
      "Interpretations include protection of the early church, preservation of God's people throughout persecution or future protection of Israel. Cross-references: 12:6 → 1 Kings 17:3, Matthew 4:11. Concordances: 12:6 → feed, threescore, prepared."
    ],
    [
      "Revelation", 12, "12:7–12",
      "Michael and his angels defeat the dragon in heaven, casting Satan down; believers overcome him through the Lamb's blood and faithful testimony.",
      "Partial / ongoing",
      "Victory inaugurated through Christ; final expulsion timing disputed",
      "Christ's death and resurrection decisively defeated Satan's accusations. Some interpret the heavenly casting as connected with the cross, while others place it in a future tribulation. Cross-references: 12:7 → Isaiah 34:5, Matthew 13:41; 12:8 → Psalms 37:10, Matthew 16:18; 12:9 → 2 Chronicles 18:21, Matthew 13:39; 12:10 → Psalms 2:8, Matthew 26:64; 12:11 → John 16:33, Acts 20:24; 12:12 → Psalms 96:11, Luke 15:10. Concordances: 12:7 → michael, dragon, fought; 12:8 → prevailed, found, heaven; 12:9 → deceiveth, dragon, serpent; 12:10 → accuser, accused, loud; 12:11 → overcame, lives, testimony; 12:12 → inhabiters, short, devil."
    ],
    [
      "Revelation", 12, "12:13–16",
      "The persecuted woman will receive protection for a time, times and half a time from the serpent's attack.",
      "Disputed",
      "Fulfillment disputed",
      "The period is commonly equated with three and a half years. Historicists often treat it as a longer symbolic era; futurists usually place it in a final tribulation. Cross-references: 12:13 → Genesis 3:15, John 16:33; 12:14 → Daniel 7:25, Exodus 19:4; 12:15 → Isaiah 8:7, Psalms 18:4; 12:16 → Exodus 12:35, 1 Kings 17:6. Concordances: 12:13 → dragon, persecuted, child; 12:14 → nourished, fly, eagle; 12:15 → serpent, flood, carried; 12:16 → dragon, helped, swallowed."
    ],
    [
      "Revelation", 12, "12:17",
      "The dragon will wage war against the woman's remaining offspring who keep God's commandments and hold Jesus' testimony.",
      "Ongoing",
      "Fulfilled throughout Christian persecution; final conflict future",
      "Satanic opposition to faithful believers has continued throughout church history. Cross-references: 12:17 → Genesis 3:15, Matthew 28:20. Concordances: 12:17 → dragon, wroth, testimony."
    ],
    [
      "Revelation", 13, "13:1–4",
      "A beast with seven heads and ten horns will receive authority from the dragon, recover from an apparently fatal wound and attract worldwide allegiance.",
      "Disputed",
      "Roman, historicist, idealist and future-antichrist interpretations differ",
      "Interpretations include the Roman Empire, revived imperial power, a later religious-political system or a final Antichrist kingdom. Cross-references: 13:1 → Jeremiah 5:22, 2 Thessalonians 2:3; 13:2 → Isaiah 5:29, 1 Peter 5:8; 13:3 → Ezekiel 30:24, 2 Thessalonians 2:9; 13:4 → Deuteronomy 9:2, 2 Thessalonians 2:4. Concordances: 13:1 → crowns, blasphemy, sand; 13:2 → leopard, dragon, authority; 13:3 → deadly, wondered, wound; 13:4 → dragon, worshipped, able."
    ],
    [
      "Revelation", 13, "13:5–8",
      "The sea beast will speak blasphemies, exercise authority for forty-two months, persecute the saints and receive worship from the earth's unredeemed inhabitants.",
      "Disputed",
      "Historical patterns fulfilled; complete fulfillment disputed",
      "Roman emperors and later persecuting powers provide historical parallels. Futurists expect a concentrated final fulfillment under Antichrist. Cross-references: 13:5 → Ezekiel 35:13, 2 Thessalonians 2:4; 13:6 → Job 3:1, Hebrews 9:11; 13:7 → Exodus 9:16, Luke 4:6; 13:8 → Isaiah 4:3, Matthew 25:34. Concordances: 13:5 → blasphemies, continue, months; 13:6 → blaspheme, blasphemy, opened; 13:7 → kindreds, overcome, tongues; 13:8 → foundation, names, lamb."
    ],
    [
      "Revelation", 13, "13:9–10",
      "The persecution of the saints requires patient endurance and faith, while the persecutor remains subject to reciprocal judgment.",
      "Ongoing",
      "Fulfilled in repeated persecution; final recompense future",
      "Christians have endured captivity and death under hostile governments, trusting God for final justice. Cross-references: 13:9 → Revelation 2:7, Revelation 2:11; 13:10 → Isaiah 14:2, Luke 21:19. Concordances: 13:9 → ear, hear, any; 13:10 → leadeth, killeth, patience."
    ],
    [
      "Revelation", 13, "13:11–15",
      "A second beast or false prophet will perform deceptive signs, direct worship toward the first beast and animate or empower its image.",
      "Disputed",
      "Identity and fulfillment disputed",
      "Interpretations include Roman imperial priesthood, corrupt ecclesiastical power, propaganda systems or a future personal false prophet. Cross-references: 13:11 → Daniel 7:8, Matthew 7:15; 13:12 → 2 Thessalonians 2:4, Revelation 13:3; 13:13 → Exodus 8:7, Matthew 24:24; 13:14 → 2 Kings 22:20, 2 Thessalonians 2:4; 13:15 → Daniel 7:20, James 2:26. Concordances: 13:11 → dragon, beheld, horns; 13:12 → exerciseth, deadly, wound; 13:13 → wonders, doeth, maketh; 13:14 → deceiveth, wound, miracles; 13:15 → killed, image, worship."
    ],
    [
      "Revelation", 13, "13:16–18",
      "The beast's mark will control buying and selling and bear the number 666.",
      "Disputed",
      "Historical applications and future fulfillment disputed",
      "Nero Caesar is a prominent gematria proposal. Other interpretations identify Roman imperial allegiance, corrupt religious-political systems or a future economic mark. Scripture does not identify a modern technology by name. Cross-references: 13:16 → Ezekiel 9:4, Acts 26:22; 13:17 → Revelation 3:12, Revelation 13:16; 13:18 → Deuteronomy 3:11, Mark 13:14. Concordances: 13:16 → foreheads, bond, causeth; 13:17 → sell, mark, buy; 13:18 → count, threescore, here."
    ],
    [
      "Revelation", 14, "14:1–5",
      "The Lamb stands upon Mount Zion with 144,000 sealed and faithful people who sing a unique new song.",
      "Disputed",
      "Identity and timing disputed",
      "Interpretations include the same group as Revelation 7, Jewish end-time believers, martyrs or the symbolic fullness of the redeemed. Cross-references: 14:1 → Psalms 2:6, Luke 12:8; 14:2 → Isaiah 17:13, Ezekiel 43:2; 14:3 → Isaiah 42:10, Matthew 11:25; 14:4 → Amos 6:1, Matthew 25:1; 14:5 → Isaiah 53:9, Ephesians 5:27. Concordances: 14:1 → foreheads, sion, lamb; 14:2 → harping, harpers, thunder; 14:3 → sung, learn, song; 14:4 → virgins, whithersoever, firstfruits; 14:5 → guile, fault, throne."
    ],
    [
      "Revelation", 14, "14:6–7",
      "An angel proclaims the everlasting gospel to every nation and announces that God's judgment hour has come.",
      "Partial / ongoing",
      "Worldwide gospel proclamation underway; judgment hour future or disputed",
      "The gospel has reached nations worldwide. Some understand the angel symbolically as the church's mission, while futurists expect a specific future proclamation. Cross-references: 14:6 → 2 Samuel 23:5, Mark 16:15; 14:7 → Joshua 7:19, Matthew 25:13. Concordances: 14:6 → fly, kindred, preach; 14:7 → fountains, loud, hour."
    ],
    [
      "Revelation", 14, "14:8",
      "Babylon the great is announced as fallen because it corrupted the nations.",
      "Disputed",
      "Ancient patterns fulfilled; Revelation's Babylon identification disputed",
      "Interpretations include pagan Rome, apostate religious systems, an end-time commercial empire, literal Babylon or the recurring world-city opposed to God. Cross-references: 14:8 → Isaiah 21:9, Jeremiah 51:7. Concordances: 14:8 → fornication, fallen, followed."
    ],
    [
      "Revelation", 14, "14:9–12",
      "Those worshipping the beast and receiving its mark will experience God's unmixed wrath, while the saints must endure faithfully.",
      "Future",
      "Final judgment future; beast-setting disputed",
      "The warning's ultimate punishment remains future, regardless of how the beast and mark are identified. Cross-references: 14:9 → Jeremiah 44:4, Revelation 13:3; 14:10 → Genesis 19:24, Matthew 13:41; 14:11 → Genesis 19:28, Matthew 11:28; 14:12 → 2 Timothy 4:7, Revelation 3:8. Concordances: 14:9 → forehead, mark, loud; 14:10 → mixture, tormented, brimstone; 14:11 → ascendeth, torment, receiveth; 14:12 → patience, saints, here."
    ],
    [
      "Revelation", 14, "14:13",
      "Those who die in the Lord are blessed, rest from their labors and retain the fruit of their works.",
      "Ongoing",
      "Fulfilled for faithful believers who die; final reward future",
      "Believers who die belong to Christ and await resurrection, while their faithful works follow them toward final reward. Cross-references: 14:13 → Isaiah 35:10, Matthew 25:35. Concordances: 14:13 → labours, henceforth, write."
    ],
    [
      "Revelation", 14, "14:14–16",
      "One like the Son of man will reap the earth's ripe harvest.",
      "Future",
      "Final gathering or judgment future",
      "The harvest may represent gathering the righteous, judging the wicked or the first phase of a combined final harvest. Cross-references: 14:14 → Isaiah 19:1, Matthew 13:30; 14:15 → Isaiah 62:1, Matthew 13:30; 14:16 → Matthew 16:27, John 5:22. Concordances: 14:14 → sickle, sharp, golden; 14:15 → ripe, sickle, reap; 14:16 → reaped, sickle, thrust."
    ],
    [
      "Revelation", 14, "14:17–20",
      "The earth's grapes will be gathered and crushed in the winepress of God's wrath.",
      "Future",
      "Final judgment future",
      "The imagery is repeated in Revelation 19:15 and represents severe divine judgment upon rebellion. Cross-references: 14:17 → Revelation 14:14, Revelation 14:18; 14:18 → Joel 3:13, Revelation 6:9; 14:19 → Deuteronomy 32:32, Revelation 19:15; 14:20 → Isaiah 34:5, Hebrews 13:11. Concordances: 14:17 → sickle, sharp, temple; 14:18 → clusters, ripe, sickle; 14:19 → sickle, winepress, thrust; 14:20 → bridles, furlongs, winepress."
    ],
    [
      "Revelation", 15, "15:1",
      "Seven angels will bring the seven final plagues in which God's wrath is filled up.",
      "Future",
      "Future or symbolically recurring; precise fulfillment disputed",
      "Futurists expect a final sequence of judgments. Other systems associate the bowls with historical or recurring judgments that culminate at the end. Cross-references: 15:1 → Leviticus 26:21, Matthew 13:41. Concordances: 15:1 → marvellous, plagues, sign."
    ],
    [
      "Revelation", 15, "15:2–4",
      "Those victorious over the beast will stand before God, sing the songs of Moses and the Lamb and proclaim that all nations will worship God.",
      "Partial / ongoing",
      "Martyrs already victorious; universal worship future",
      "Faithful believers overcome through perseverance and death, while the complete worship of all nations remains future. Cross-references: 15:2 → Isaiah 4:4, Matthew 3:11; 15:3 → Psalms 118:22, John 1:17; 15:4 → Exodus 15:14, Romans 15:9. Concordances: 15:2 → glass, victory, harps; 15:3 → marvellous, song, almighty; 15:4 → glorify, manifest, worship."
    ],
    [
      "Revelation", 15, "15:5–8",
      "The heavenly temple will fill with God's glory and remain inaccessible until the seven plagues are completed.",
      "Future",
      "Future within the judgment vision",
      "The scene portrays the certainty and irrevocability of the final bowl judgments. Cross-references: 15:5 → Exodus 25:21, Matthew 27:51; 15:6 → Ezekiel 44:17, Luke 24:4; 15:7 → Psalms 75:8, 1 Thessalonians 1:9; 15:8 → Exodus 40:34, 2 Thessalonians 1:9. Concordances: 15:5 → testimony, opened, looked; 15:6 → girdles, plagues, breasts; 15:7 → vials, golden, liveth; 15:8 → plagues, smoke, fulfilled."
    ],
    [
      "Revelation", 16, "16:1–2",
      "The first bowl will produce a grievous sore upon those bearing the beast's mark and worshipping its image.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "Interpretations include literal future disease, historical plague or symbolic exposure of spiritual corruption. Cross-references: 16:1 → Ezekiel 9:5, Matthew 13:41; 16:2 → Exodus 9:8, Luke 16:20. Concordances: 16:1 → vials, pour, angels; 16:2 → noisome, vial, grievous."
    ],
    [
      "Revelation", 16, "16:3",
      "The second bowl will turn the sea like the blood of a dead man and kill every living creature in it.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "The scale exceeds any universally accepted historical event. Literal, symbolic and ecological interpretations differ. Cross-references: 16:3 → Exodus 7:17, Ezekiel 16:38. Concordances: 16:3 → vial, poured, became."
    ],
    [
      "Revelation", 16, "16:4–7",
      "The third bowl will turn rivers and fountains to blood as just repayment for shedding the saints' blood.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "The judgment echoes the Egyptian plagues and portrays measured recompense against persecutors. Cross-references: 16:4 → Exodus 7:17, Isaiah 50:2; 16:5 → Genesis 18:25, Romans 2:5; 16:6 → Deuteronomy 32:42, Matthew 21:35; 16:7 → Isaiah 6:6, Ezekiel 10:2. Concordances: 16:4 → vial, fountains, rivers; 16:5 → judged, angel, righteous; 16:6 → shed, worthy, saints; 16:7 → almighty, true, judgments."
    ],
    [
      "Revelation", 16, "16:8–9",
      "The fourth bowl will give the sun power to scorch people, yet they will blaspheme rather than repent.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "Interpretations range from literal solar heat to symbolic political or spiritual judgment. Cross-references: 16:8 → Isaiah 24:23, Luke 21:25; 16:9 → Joshua 7:19, Luke 13:3. Concordances: 16:8 → scorch, vial, fourth; 16:9 → scorched, blasphemed, plagues."
    ],
    [
      "Revelation", 16, "16:10–11",
      "The fifth bowl will plunge the beast's kingdom into darkness and pain without producing repentance.",
      "Disputed",
      "Specific fulfillment disputed or future",
      "The darkness may be literal, political, spiritual or a combination. Cross-references: 16:10 → Exodus 10:21, Matthew 8:12; 16:11 → Daniel 2:44, 2 Timothy 3:13. Concordances: 16:10 → gnawed, vial, pain; 16:11 → pains, sores, blasphemed."
    ],
    [
      "Revelation", 16, "16:12–14",
      "The sixth bowl will dry Euphrates, while demonic spirits gather earthly kings for the battle of God's great day.",
      "Future",
      "Final gathering future; details disputed",
      "Some expect a literal eastern military movement. Others understand Euphrates and the kings symbolically as removal of restraint and worldwide rebellion. Cross-references: 16:12 → Isaiah 8:7, Jeremiah 50:38; 16:13 → Exodus 8:2, 2 Thessalonians 2:9; 16:14 → 1 Kings 22:19, Matthew 24:24. Concordances: 16:12 → vial, euphrates, dried; 16:13 → frogs, dragon, spirits; 16:14 → working, miracles, spirits."
    ],
    [
      "Revelation", 16, "16:15",
      "Christ will come unexpectedly like a thief, blessing those who remain watchful and clothed.",
      "Future",
      "Future coming; watchfulness ongoing",
      "The exact time remains unknown, requiring continuing spiritual readiness. Cross-references: 16:15 → Isaiah 47:3, Matthew 24:42. Concordances: 16:15 → watcheth, thief, keepeth."
    ],
    [
      "Revelation", 16, "16:16",
      "The kings will be gathered to the place called Armageddon.",
      "Future",
      "Final conflict future; geographical meaning disputed",
      "Interpretations include a literal battle near Megiddo, a broader conflict centered upon Israel or a symbolic portrayal of the world's final resistance to God. Cross-references: 16:16 → Judges 4:7, John 5:2. Concordances: 16:16 → armageddon, hebrew, tongue."
    ],
    [
      "Revelation", 16, "16:17–21",
      "The seventh bowl will bring an unprecedented earthquake, divide the great city, judge Babylon, remove islands and mountains and produce enormous hail.",
      "Future",
      "Final fulfillment future; literal and symbolic details disputed",
      "No historical event is universally accepted as matching the complete worldwide description. Cross-references: 16:17 → Daniel 12:7, John 19:30; 16:18 → Daniel 12:1, Matthew 24:21; 16:19 → Isaiah 49:26, Jeremiah 25:15; 16:20 → Isaiah 2:14, Jeremiah 4:23; 16:21 → Exodus 9:23, Joshua 10:11. Concordances: 16:17 → vial, air, poured; 16:18 → thunders, earthquake, lightnings; 16:19 → fierceness, remembrance, cup; 16:20 → island, fled, mountains; 16:21 → talent, blasphemed, hail."
    ],
    [
      "Revelation", 17, "17:1–6",
      "The great whore called Babylon will corrupt kings and nations, become wealthy and become drunk with the blood of saints and martyrs.",
      "Disputed",
      "Identity and historical fulfillment disputed",
      "Interpretations include imperial Rome, apostate Jerusalem, a corrupt church-state system, an end-time city or the entire idolatrous world system. Cross-references: 17:1 → Isaiah 1:21, Luke 9:30; 17:2 → Jeremiah 51:7, Revelation 3:10; 17:3 → Ezekiel 11:24, 2 Thessalonians 2:4; 17:4 → Isaiah 66:3, 2 Thessalonians 2:3; 17:5 → Isaiah 3:9, 2 Thessalonians 2:7; 17:6 → Daniel 7:21, Acts 22:20. Concordances: 17:1 → vials, whore, sitteth; 17:2 → drunk, fornication, committed; 17:3 → coloured, blasphemy, scarlet; 17:4 → decked, pearls, arrayed; 17:5 → harlots, forehead, mystery; 17:6 → martyrs, admiration, wondered."
    ],
    [
      "Revelation", 17, "17:7–8",
      "The beast that was, is not and will ascend from the bottomless pit will astonish the earth before going into perdition.",
      "Disputed",
      "Identity and sequence disputed",
      "Interpretations include Nero or revived Nero imagery, Rome's recurring imperial power, a revived empire or a final Antichrist. Cross-references: 17:7 → Revelation 17:1, Revelation 17:8; 17:8 → Daniel 7:7, Matthew 25:34. Concordances: 17:7 → carrieth, marvel, mystery; 17:8 → bottomless, perdition, ascend."
    ],
    [
      "Revelation", 17, "17:9–11",
      "The beast's seven heads represent seven mountains and seven kings, including five fallen, one present and others still to come.",
      "Disputed",
      "Major chronological interpretations differ",
      "The seven mountains strongly suggest Rome to many readers. Attempts to count the kings vary according to different starting points and definitions. Cross-references: 17:9 → Daniel 12:4, Matthew 13:11; 17:10 → Isaiah 23:15, Revelation 13:3; 17:11 → Revelation 17:8, 2 Peter 3:7. Concordances: 17:9 → sitteth, mind, heads; 17:10 → short, space, continue; 17:11 → perdition, eighth, goeth."
    ],
    [
      "Revelation", 17, "17:12–14",
      "Ten kings will receive brief authority with the beast, unite against the Lamb and be defeated by him.",
      "Future",
      "Complete fulfillment future; identities disputed",
      "Historical confederations have been proposed, but no identification commands broad agreement. Futurists expect a final political alliance. Cross-references: 17:12 → Daniel 2:40–41, Zechariah 1:18; 17:13 → Isaiah 10:5, Acts 4:28; 17:14 → Psalms 2:8, Matthew 22:14. Concordances: 17:12 → sawest, horns, hour; 17:13 → mind, beast, strength; 17:14 → overcome, lords, faithful."
    ],
    [
      "Revelation", 17, "17:15",
      "The waters supporting the harlot represent peoples, multitudes, nations and tongues.",
      "Introductory",
      "Symbol explicitly interpreted",
      "The verse explains that the woman's influence extends across diverse populations. Cross-references: 17:15 → Isaiah 8:7, Jeremiah 51:13. Concordances: 17:15 → peoples, whore, sawest."
    ],
    [
      "Revelation", 17, "17:16–17",
      "The ten horns and beast will turn against the harlot, destroy her and unknowingly fulfill God's purpose.",
      "Disputed",
      "Historical and future applications disputed",
      "The prophecy portrays political power eventually destroying the corrupt system it supported. Proposed fulfillments vary across interpretive schools. Cross-references: 17:16 → Isaiah 13:17, Jeremiah 50:41; 17:17 → Isaiah 45:17, Luke 22:22. Concordances: 17:16 → whore, sawest, naked; 17:17 → agree, fulfil, fulfilled."
    ],
    [
      "Revelation", 17, "17:18",
      "The woman represents the great city reigning over the earth's kings.",
      "Disputed",
      "First-century Rome strongly indicated; broader application debated",
      "Rome exercised international rule when John wrote, but many interpreters see Rome as the pattern of a larger or final Babylonian world system. Cross-references: 17:18 → Daniel 2:40, Luke 2:1. Concordances: 17:18 → reigneth, sawest, kings."
    ],
    [
      "Revelation", 18, "18:1–3",
      "Babylon the great will fall and become desolate because it corrupted nations, rulers and merchants.",
      "Disputed",
      "Ancient and historical patterns fulfilled; final Babylon judgment disputed",
      "Ancient Babylon and imperial Rome fell, but Revelation's commercial and worldwide Babylon may symbolize a broader system whose final destruction remains future. Cross-references: 18:1 → Isaiah 60:1, Luke 17:24; 18:2 → Isaiah 13:19, Mark 5:3; 18:3 → Isaiah 47:15, 2 Peter 2:1. Concordances: 18:1 → lightened, having, angel; 18:2 → cage, hateful, foul; 18:3 → delicacies, merchants, drunk."
    ],
    [
      "Revelation", 18, "18:4–5",
      "God's people are commanded to leave Babylon so that they do not share its sins and plagues.",
      "Ongoing",
      "Ongoing call to spiritual separation",
      "Believers in every age must reject idolatrous, exploitative and persecuting world systems. A literal future departure is also expected by some. Cross-references: 18:4 → Isaiah 48:20, Matthew 23:30; 18:5 → Jeremiah 51:9, Genesis 18:20. Concordances: 18:4 → partakers, plagues, sins; 18:5 → reached, iniquities, remembered."
    ],
    [
      "Revelation", 18, "18:6–8",
      "Babylon will receive double repayment, and its plagues will arrive suddenly in one day.",
      "Future",
      "Final destruction future or disputed",
      "The language describes sudden, decisive judgment upon the corrupt city or system. Cross-references: 18:6 → Isaiah 40:2, 2 Timothy 4:14; 18:7 → Isaiah 22:12, 2 Thessalonians 2:4; 18:8 → Isaiah 27:1, 1 Corinthians 10:22. Concordances: 18:6 → rewarded, double, fill; 18:7 → deliciously, torment, herself; 18:8 → judgeth, plagues, mourning."
    ],
    [
      "Revelation", 18, "18:9–19",
      "Kings, merchants and shipmasters will mourn Babylon's sudden commercial destruction and lost luxury.",
      "Future",
      "Historical parallels exist; complete fulfillment disputed",
      "The falls of Babylon, Rome and other commercial powers provide patterns, but the scale and finality lead many to expect a future economic collapse. Cross-references: 18:9 → Genesis 19:28, Deuteronomy 29:23; 18:10 → Numbers 16:34, Isaiah 21:9; 18:11 → Isaiah 23:1, Matthew 22:5; 18:12 → 1 Kings 10:11, 2 Chronicles 2:8; 18:13 → Deuteronomy 28:68, 2 Peter 2:3; 18:14 → Numbers 11:34, 1 Corinthians 10:6; 18:15 → Ezekiel 27:31, Mark 11:17; 18:16 → Luke 16:19, Revelation 17:4; 18:17 → Isaiah 23:14, Jeremiah 51:8; 18:18 → Isaiah 23:8, Jeremiah 51:37; 18:19 → Ezekiel 27:30, Joshua 7:6. Concordances: 18:9 → deliciously, bewail, lament; 18:10 → torment, alas, afar; 18:11 → buyeth, merchandise, merchants; 18:12 → thyine, silk, marble; 18:13 → slaves, cinnamon, ointments; 18:14 → dainty, lusted, goodly; 18:15 → torment, wailing, merchants; 18:16 → decked, pearls, alas; 18:17 → sailors, shipmaster, trade; 18:18 → smoke, burning, cried; 18:19 → costliness, wailing, alas."
    ],
    [
      "Revelation", 18, "18:20",
      "Heaven, apostles and prophets will rejoice because God has avenged them upon Babylon.",
      "Future",
      "Final vindication future",
      "Persecuting powers have been judged in history, but the complete vindication of all saints remains future. Cross-references: 18:20 → Deuteronomy 32:42, Luke 11:49. Concordances: 18:20 → avenged, apostles, rejoice."
    ],
    [
      "Revelation", 18, "18:21–24",
      "Babylon will be thrown down like a millstone and permanently lose music, crafts, commerce, marriage celebrations and light.",
      "Future",
      "Final fulfillment disputed",
      "The prophecy depicts irreversible destruction. Its fulfillment depends upon the identification of Babylon. Cross-references: 18:21 → Jeremiah 51:63, Ezekiel 26:21; 18:22 → Isaiah 24:8, Jeremiah 7:34; 18:23 → Isaiah 23:8, Acts 8:11; 18:24 → Jeremiah 51:49, Matthew 23:35. Concordances: 18:21 → millstone, thrown, violence; 18:22 → musicians, pipers, harpers; 18:23 → sorceries, bride, candle; 18:24 → saints, slain, prophets."
    ],
    [
      "Revelation", 18, "18:24",
      "Babylon will be held accountable for the blood of prophets, saints and the earth's slain.",
      "Future",
      "Historical judgments occurred; complete accountability future",
      "The city symbolizes the persecuting world order responsible for violence against God's people. Cross-references: 18:24 → Jeremiah 51:49, Matthew 23:35. Concordances: 18:24 → saints, slain, prophets."
    ],
    [
      "Revelation", 19, "19:1–6",
      "Heaven will praise God for judging the great whore and establishing his omnipotent reign.",
      "Future",
      "Heavenly praise present; judgment setting future",
      "The song celebrates Babylon's completed destruction as certain, though the corresponding earthly fulfillment is disputed or future. Cross-references: 19:1 → 1 Chronicles 29:11, Matthew 6:13; 19:2 → Deuteronomy 32:35, 2 Kings 9:7; 19:3 → Genesis 19:28, Jude 1:7; 19:4 → 1 Chronicles 16:36, Matthew 28:20; 19:5 → Psalms 22:23, Revelation 7:15; 19:6 → Isaiah 52:7, Matthew 6:13. Concordances: 19:1 → alleluia, honour, salvation; 19:2 → whore, avenged, corrupt; 19:3 → alleluia, smoke, rose; 19:4 → alleluia, worshipped, amen; 19:5 → small, throne, praise; 19:6 → omnipotent, alleluia, thunderings."
    ],
    [
      "Revelation", 19, "19:7–9",
      "The marriage of the Lamb will come, his wife will be prepared and invited people will participate in the marriage supper.",
      "Future",
      "Betrothal and preparation present; wedding fulfillment future",
      "The church presently belongs to Christ and is being sanctified. The public wedding celebration awaits his return. Cross-references: 19:7 → Deuteronomy 32:43, Matthew 22:2; 19:8 → Isaiah 3:23, Matthew 22:12; 19:9 → Isaiah 8:1, Matthew 22:2. Concordances: 19:7 → marriage, herself, glad; 19:8 → arrayed, granted, white; 19:9 → supper, marriage, sayings."
    ],
    [
      "Revelation", 19, "19:11–16",
      "Christ will appear as the faithful rider upon a white horse, judge in righteousness and rule the nations with a rod of iron.",
      "Future",
      "Final public return future",
      "Christ already possesses royal authority, but the visible warrior-king appearing and universal judgment remain future. Cross-references: 19:11 → Psalms 50:6, Hebrews 7:1; 19:12 → Exodus 23:21, Matthew 21:5; 19:13 → Isaiah 9:5, John 1:1; 19:14 → Psalms 149:6, 2 Thessalonians 1:7; 19:15 → Psalms 2:9, 2 Thessalonians 2:8; 19:16 → Psalms 72:11, Philippians 2:9. Concordances: 19:11 → horse, white, true; 19:12 → crowns, flame, knew; 19:13 → vesture, dipped, clothed; 19:14 → armies, white, clothed; 19:15 → treadeth, fierceness, winepress; 19:16 → vesture, thigh, lords."
    ],
    [
      "Revelation", 19, "19:17–18",
      "Birds will be summoned to consume the bodies of kings, captains and warriors defeated by Christ.",
      "Future",
      "Future judgment imagery",
      "The prophecy echoes Ezekiel 39 and portrays the total humiliation of military opposition to God. Cross-references: 19:17 → Isaiah 29:2, Jeremiah 12:9; 19:18 → Deuteronomy 28:26, Matthew 24:28. Concordances: 19:17 → supper, fly, standing; 19:18 → bond, free, small."
    ],
    [
      "Revelation", 19, "19:19–21",
      "The beast and false prophet will be captured and cast alive into the lake of fire, while Christ destroys their armies.",
      "Future",
      "Final fulfillment future",
      "No historical judgment has exhausted the permanent and final language. Cross-references: 19:19 → Ezekiel 38:8, Daniel 7:21; 19:20 → Genesis 19:24, 2 Thessalonians 2:8; 19:21 → Revelation 1:16, Revelation 17:16. Concordances: 19:19 → horse, armies, army; 19:20 → lake, brimstone, miracles; 19:21 → proceeded, horse, fowls."
    ],
    [
      "Revelation", 20, "20:1–3",
      "Satan will be bound in the bottomless pit for one thousand years so that he cannot deceive the nations in the same way.",
      "Disputed",
      "Timing and nature of the millennium disputed",
      "Amillennialists commonly see Satan's binding as inaugurated through Christ's first coming. Premillennialists expect a future binding after Christ's return. Postmillennialists expect a future period of extensive gospel triumph. Cross-references: 20:1 → 2 Peter 2:4, Jude 1:6; 20:2 → Genesis 3:15, Matthew 19:29; 20:3 → Psalms 90:4, Matthew 24:24. Concordances: 20:1 → key, bottomless, chain; 20:2 → dragon, serpent, satan; 20:3 → bottomless, seal, deceive."
    ],
    [
      "Revelation", 20, "20:4–6",
      "The saints and martyrs will participate in the first resurrection and reign with Christ for one thousand years.",
      "Disputed",
      "Nature and timing disputed",
      "Premillennialists understand a future bodily resurrection before an earthly millennium. Amillennialists commonly interpret the first resurrection as spiritual regeneration or the saints' heavenly reign before the final bodily resurrection. Cross-references: 20:4 → Daniel 2:44, Matthew 17:10; 20:5 → Ezekiel 37:2, Romans 11:15; 20:6 → Isaiah 4:3, Luke 14:15. Concordances: 20:4 → beheaded, thrones, foreheads; 20:5 → resurrection, finished, lived; 20:6 → resurrection, reign, second."
    ],
    [
      "Revelation", 20, "20:6",
      "Those participating in the first resurrection will be protected from the second death and serve as priests of God and Christ.",
      "Future",
      "Spiritual participation present under some readings; final immunity certain",
      "All interpretive systems agree that Christ's redeemed people will not suffer the second death, though they differ about the first resurrection. Cross-references: 20:6 → Isaiah 4:3, Luke 14:15. Concordances: 20:6 → resurrection, reign, second."
    ],
    [
      "Revelation", 20, "20:7–9",
      "After the thousand years, Satan will be released, deceive Gog and Magog and gather the nations against God's people before heavenly fire destroys them.",
      "Future",
      "Final rebellion future; relationship to Ezekiel 38–39 disputed",
      "The prophecy has not been universally identified with any historical event. It may reuse Ezekiel's imagery rather than describe the identical event. Cross-references: 20:7 → Revelation 20:2, 1 John 5:19; 20:8 → 2 Chronicles 18:21, Hebrews 11:12; 20:9 → Genesis 19:24, Luke 17:29. Concordances: 20:7 → expired, loosed, satan; 20:8 → magog, quarters, gog; 20:9 → compassed, devoured, breadth."
    ],
    [
      "Revelation", 20, "20:10",
      "The devil will be cast into the lake of fire with the beast and false prophet and be tormented for ever.",
      "Future",
      "Final fulfillment future",
      "Satan's decisive defeat was secured through Christ, but his complete and permanent removal remains future. Cross-references: 20:10 → Matthew 25:41, Mark 9:44. Concordances: 20:10 → tormented, lake, brimstone."
    ],
    [
      "Revelation", 20, "20:11–13",
      "The dead, small and great, will stand before the great white throne, be raised from death and judged according to the books and their works.",
      "Future",
      "Final resurrection and judgment future",
      "The universal judgment described has not yet occurred. Cross-references: 20:11 → Genesis 18:25, Matthew 24:35; 20:12 → Ecclesiastes 12:14, Matthew 16:27; 20:13 → Isaiah 26:19, John 5:28. Concordances: 20:11 → white, fled, throne; 20:12 → books, judged, small; 20:13 → hell, judged, works."
    ],
    [
      "Revelation", 20, "20:14–15",
      "Death and hell will be cast into the lake of fire, and anyone absent from the book of life will experience the second death.",
      "Future",
      "Final fulfillment future",
      "Death still operates in the present world. Its complete destruction awaits the final judgment. Cross-references: 20:14 → Hosea 13:14, 1 Corinthians 15:26; 20:15 → Matthew 13:42, Mark 9:43–44. Concordances: 20:14 → lake, hell, second; 20:15 → lake, whosoever, book."
    ],
    [
      "Revelation", 21, "21:1",
      "The first heaven and earth will pass away, and God will create a new heaven and new earth with no more sea.",
      "Future",
      "Final renewed creation future",
      "The promise corresponds with Isaiah 65–66 and 2 Peter 3:13. Interpretations differ over whether the present creation is replaced or radically renewed. Cross-references: 21:1 → Isaiah 27:1, 2 Peter 3:10. Concordances: 21:1 → new, passed, sea."
    ],
    [
      "Revelation", 21, "21:2",
      "The holy city, New Jerusalem, will descend from God prepared as a bride for her husband.",
      "Future",
      "Final fulfillment future",
      "The city represents both the dwelling prepared by God and the glorified covenant people portrayed as Christ's bride. Cross-references: 21:2 → Isaiah 1:21, John 3:29. Concordances: 21:2 → adorned, bride, coming."
    ],
    [
      "Revelation", 21, "21:3–4",
      "God will dwell permanently with humanity, wipe away every tear and abolish death, sorrow, crying and pain.",
      "Future",
      "Final fulfillment future",
      "These conditions have not yet been universally realized. Cross-references: 21:3 → Genesis 17:7, 2 Corinthians 6:16; 21:4 → Isaiah 25:8, Matthew 24:35. Concordances: 21:3 → tabernacle, dwell, voice; 21:4 → wipe, pain, crying."
    ],
    [
      "Revelation", 21, "21:5–6",
      "God will make all things new and freely give the water of life to the thirsty.",
      "Partial / ongoing",
      "Spiritual life available now; complete renewal future",
      "Christ presently gives eternal life to believers. The renewal of all creation remains future. Cross-references: 21:5 → Isaiah 42:9, Luke 5:38; 21:6 → Isaiah 12:3, John 7:37. Concordances: 21:5 → true, faithful, write; 21:6 → alpha, omega, athirst."
    ],
    [
      "Revelation", 21, "21:7",
      "The overcomer will inherit all things and enjoy a permanent Father-child relationship with God.",
      "Future",
      "Covenant relationship present; complete inheritance future",
      "Believers are God's children now and await the full new-creation inheritance. Cross-references: 21:7 → Isaiah 65:9, Matthew 19:29. Concordances: 21:7 → overcometh, inherit, things."
    ],
    [
      "Revelation", 21, "21:8",
      "The unbelieving, persistently immoral, idolatrous and deceptive will experience the lake of fire, the second death.",
      "Future",
      "Final judgment future",
      "The warning concerns those characterized by unrepentant rejection of God rather than sinners cleansed and transformed by Christ. Cross-references: 21:8 → Isaiah 9:15, Matthew 25:25. Concordances: 21:8 → whoremongers, unbelieving, idolaters."
    ],
    [
      "Revelation", 21, "21:9–14",
      "The Lamb's bride will be revealed as the radiant New Jerusalem, associated with Israel's tribes and the apostles.",
      "Future",
      "Final manifestation future",
      "The names of the tribes and apostles portray the unity and continuity of God's redeemed covenant people. Cross-references: 21:9 → Revelation 15:1, Revelation 16:1; 21:10 → Ezekiel 11:1, Acts 8:39; 21:11 → Isaiah 4:5, Ezekiel 28:13; 21:12 → Isaiah 54:12, Luke 15:10; 21:13 → Ezekiel 48:31, Genesis 28:14; 21:14 → Isaiah 54:11, Matthew 16:18. Concordances: 21:9 → vials, bride, plagues; 21:10 → descending, mountain, shewed; 21:11 → crystal, jasper, clear; 21:12 → thereon, names, angels; 21:13 → west, north, south; 21:14 → foundations, apostles, names."
    ],
    [
      "Revelation", 21, "21:15–21",
      "The New Jerusalem will possess immense, perfect dimensions, jeweled foundations, pearl gates and streets of pure gold.",
      "Future",
      "Future reality described symbolically or literally",
      "The city's cube-like shape recalls the holy of holies. Interpreters differ over how literally the dimensions and materials should be understood. Cross-references: 21:15 → Ezekiel 41:1, Zechariah 2:1; 21:16 → Ezekiel 41:4, Ezekiel 48:8; 21:17 → Deuteronomy 3:11, Revelation 7:4; 21:18 → 1 Kings 6:30, 2 Chronicles 3:6; 21:19 → Isaiah 54:11, Exodus 28:17; 21:20 → Job 28:19, Revelation 4:3; 21:21 → Isaiah 60:17, Matthew 13:45. Concordances: 21:15 → reed, talked, golden; 21:16 → furlongs, foursquare, equal; 21:17 → measured, measure, cubits; 21:18 → jasper, glass, clear; 21:19 → chalcedony, garnished, emerald; 21:20 → sardonyx, chrysolyte, chrysoprasus; 21:21 → transparent, pearl, pearls."
    ],
    [
      "Revelation", 21, "21:22–23",
      "The city will need no temple, sun or moon because God and the Lamb are its temple and glory provides its light.",
      "Future",
      "Final fulfillment future",
      "God's immediate presence will replace mediated temple worship and ordinary sources of illumination. Cross-references: 21:22 → 1 Kings 8:27, John 2:19; 21:23 → Isaiah 2:10, Matthew 16:27. Concordances: 21:22 → almighty, lamb, temple; 21:23 → lighten, shine, need."
    ],
    [
      "Revelation", 21, "21:24–26",
      "The saved nations and earthly kings will walk in the city's light and bring their glory and honor into it.",
      "Future",
      "Final fulfillment future",
      "The prophecy portrays redeemed human cultures and rulers submitting their honor to God. Cross-references: 21:24 → Deuteronomy 32:43, Romans 15:10; 21:25 → Isaiah 60:11, Zechariah 14:7; 21:26 → Revelation 21:24, Isaiah 60:5. Concordances: 21:24 → saved, honour, walk; 21:25 → shut, gates, night; 21:26 → honour, nations, glory."
    ],
    [
      "Revelation", 21, "21:27",
      "Nothing defiling or false will enter the New Jerusalem; only those written in the Lamb's book of life will enter.",
      "Future",
      "Final purification future",
      "The absolute exclusion of sin and uncleanness belongs to the final state. Cross-references: 21:27 → Numbers 12:15, Matthew 13:41. Concordances: 21:27 → defileth, worketh, abomination."
    ],
    [
      "Revelation", 22, "22:1–2",
      "The river of life will flow from God's and the Lamb's throne, and the tree of life will provide fruit and healing for the nations.",
      "Future",
      "Final fulfillment future",
      "The imagery completes the restoration of Eden. Healing may signify permanent health, wholeness and the removal of every effect of the curse rather than continuing disease. Cross-references: 22:1 → Isaiah 41:18, John 7:38; 22:2 → Isaiah 6:10, Luke 4:18. Concordances: 22:1 → proceeding, crystal, clear; 22:2 → yielded, healing, leaves."
    ],
    [
      "Revelation", 22, "22:3–5",
      "The curse will be removed, God's servants will see his face, bear his name and reign for ever in unending light.",
      "Future",
      "Final fulfillment future",
      "Humanity does not yet universally experience direct sight of God, complete removal of the curse or everlasting reign. Cross-references: 22:3 → Deuteronomy 27:26, Matthew 25:21; 22:4 → Isaiah 33:17, Matthew 5:8; 22:5 → Isaiah 60:19, Matthew 25:34. Concordances: 22:3 → curse, lamb, throne; 22:4 → foreheads, face, see; 22:5 → candle, need, giveth."
    ],
    [
      "Revelation", 22, "22:6–7",
      "The prophetic sayings are faithful and true, the predicted events will occur and Christ declares that he comes quickly.",
      "Future",
      "Fulfillment underway; final coming future",
      "The certainty of fulfillment is affirmed. Interpretations of “quickly” include imminent possibility, rapid execution, covenantal nearness or the divine perspective upon time. Cross-references: 22:6 → Genesis 41:32, Matthew 13:41; 22:7 → Revelation 1:3, Revelation 3:11. Concordances: 22:6 → shortly, sayings, true; 22:7 → prophecy, sayings, quickly."
    ],
    [
      "Revelation", 22, "22:7",
      "Those who keep the sayings of Revelation's prophecy are blessed.",
      "Conditional",
      "Ongoing promise",
      "The blessing applies to believers who hear, obey and persevere in light of the book's testimony. Cross-references: 22:7 → Revelation 1:3, Revelation 3:11. Concordances: 22:7 → prophecy, sayings, quickly."
    ],
    [
      "Revelation", 22, "22:8–9",
      "Angelic worship is rejected because worship belongs to God alone.",
      "Ongoing",
      "Continuing theological principle",
      "The angel identifies himself as a fellow servant rather than a proper object of worship. Cross-references: 22:8 → Revelation 1:1, Revelation 19:19; 22:9 → Exodus 34:14, John 4:22. Concordances: 22:8 → worship, john, shewed; 22:9 → fellowservant, sayings, worship."
    ],
    [
      "Revelation", 22, "22:10–11",
      "The prophecy must remain unsealed because the time is at hand, while people's settled moral direction moves toward its final outcome.",
      "Disputed",
      "Eschatological nearness and fulfillment timing disputed",
      "Unlike Daniel's sealed prophecy, Revelation was meant for immediate hearing and obedience. Interpretive systems differ concerning how much was fulfilled near John's generation. Cross-references: 22:10 → Isaiah 8:16, Romans 13:12; 22:11 → Ezekiel 3:27, Matthew 5:6. Concordances: 22:10 → prophecy, seal, sayings; 22:11 → unjust, filthy, still."
    ],
    [
      "Revelation", 22, "22:12–13",
      "Christ will come quickly with reward to repay every person according to works.",
      "Future",
      "Final fulfillment future",
      "The universally public coming and final recompense have not yet occurred. Cross-references: 22:12 → Isaiah 3:10, Matthew 16:27; 22:13 → Isaiah 41:4, John 13:32. Concordances: 22:12 → quickly, reward, work; 22:13 → alpha, omega, last."
    ],
    [
      "Revelation", 22, "22:14",
      "Those who do Christ's commandments are blessed with access to the tree of life and entrance through the city's gates.",
      "Conditional",
      "Final inheritance future",
      "The KJV follows the Textus Receptus reading “do his commandments.” Several other manuscripts read “wash their robes.” In either reading, access depends upon belonging to Christ and being cleansed into faithful obedience. Cross-references: 22:14 → Isaiah 56:1, Matthew 7:21. Concordances: 22:14 → gates, enter, commandments."
    ],
    [
      "Revelation", 22, "22:15",
      "Those characterized by unrepentant impurity, violence, idolatry and falsehood will remain outside the holy city.",
      "Future",
      "Final exclusion future",
      "The verse describes the permanent separation between redeemed holiness and unrepentant rebellion. Cross-references: 22:15 → 1 Kings 22:21, Matthew 8:12. Concordances: 22:15 → whoremongers, idolaters, sorcerers."
    ],
    [
      "Revelation", 22, "22:16",
      "Jesus identifies himself as David's Root and Offspring and as the bright and morning star.",
      "Fulfilled",
      "Fulfilled in Christ's identity",
      "Jesus is both David's divine Lord and human descendant, fulfilling the Davidic Messianic promises. Cross-references: 22:16 → Numbers 24:17, Matthew 2:2. Concordances: 22:16 → offspring, star, bright."
    ],
    [
      "Revelation", 22, "22:17",
      "The Spirit and bride invite the thirsty to receive the water of life freely.",
      "Ongoing",
      "Fulfilled through the gospel invitation",
      "The church, empowered by the Spirit, continues inviting people to receive eternal life through Christ. Cross-references: 22:17 → Isaiah 2:3, John 7:37. Concordances: 22:17 → athirst, bride, freely."
    ],
    [
      "Revelation", 22, "22:18–19",
      "Those who add to Revelation's prophecy will receive its plagues, while those removing its words will lose participation in its promised blessings.",
      "Conditional",
      "Ongoing warning with final consequences",
      "The warning directly protects the integrity of Revelation's prophetic message and, by principle, condemns deliberate corruption of God's revelation. Cross-references: 22:18 → Leviticus 26:18, Matthew 15:13; 22:19 → Exodus 32:33, Luke 11:52. Concordances: 22:18 → prophecy, plagues, testify; 22:19 → prophecy, book, part."
    ],
    [
      "Revelation", 22, "22:20",
      "Jesus testifies, “Surely I come quickly,” and the church responds, “Even so, come, Lord Jesus.”",
      "Future",
      "Final coming future",
      "Christ's return is the final unfulfilled promise with which the KJV Bible closes. Cross-references: 22:20 → Isaiah 25:9, 2 Timothy 4:8. Concordances: 22:20 → testifieth, quickly, amen."
    ]
  ];
  /*
   * Add Revelation rows.
   */
  data.push(...pack11Rows.map(row => ({
    book: row[0],
    chapter: row[1],
    passage: row[2],
    prophecy: row[3],
    category: row[4],
    status: row[5],
    fulfillment: row[6]
  })));
  /*
   * Complete canonical order: all 66 KJV books.
   */
  const pack11BookOrder = [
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
    "Jude",
    "Revelation"
  ];
  const pack11ChapterCounts = {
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
    "Jude": 1,
    "Revelation": 22
  };
  /*
   * Add a fallback chapter row if any Revelation chapter lacks
   * a catalogued entry. All 22 chapters presently contain entries,
   * but this preserves the chapter-by-chapter behavior.
   */
  for (let chapter = 1; chapter <= 22; chapter++) {
    const chapterHasEntry = data.some(row =>
      row.book === "Revelation" &&
      Number(row.chapter) === chapter
    );
    if (!chapterHasEntry) {
      data.push({
        book: "Revelation",
        chapter,
        passage: "—",
        prophecy: "No separately catalogued prophetic unit.",
        category: "No explicit prophecy",
        status: "—",
        fulfillment:
          "Although Revelation as a whole is prophetic, no " +
          "separate unit has been catalogued for this chapter."
      });
    }
  }
  /*
   * Future badge styling.
   */
  if (!document.getElementById("pack11FutureStyle")) {
    const style = document.createElement("style");
    style.id = "pack11FutureStyle";
    style.textContent = `
      .badge.future {
        color: #7c2d12;
        background: #ffedd5;
      }
    `;
    document.head.appendChild(style);
  }
  /*
   * Complete status badge mapping.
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
  const pack11CategoryOrder = [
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
  pack11CategoryOrder.forEach(category => {
    if (data.some(row => row.category === category)) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    }
  });
  if (
    previouslySelectedCategory &&
    pack11CategoryOrder.includes(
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
    '<option value="">All 66 books</option>' +
    pack11BookOrder.map(book =>
      `<option value="${book}">${book}</option>`
    ).join("");
  previousBookFilter.parentNode.replaceChild(
    bookFilterElement,
    previousBookFilter
  );
  if (
    pack11BookOrder.includes(previouslySelectedBook)
  ) {
    bookFilterElement.value = previouslySelectedBook;
  }
  /*
   * Rebuild chapter filter according to the selected book.
   */
  function rebuildPack11ChapterFilter() {
    const selectedBook = bookFilterElement.value;
    const previousChapter = chapterFilter.value;
    const maximumChapter = selectedBook
      ? pack11ChapterCounts[selectedBook]
      : Math.max(...Object.values(pack11ChapterCounts));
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
  rebuildPack11ChapterFilter();
  /*
   * Canonical sorting through Revelation.
   */
  compareRows = function(a, b) {
    const bookA = pack11BookOrder.indexOf(a.book);
    const bookB = pack11BookOrder.indexOf(b.book);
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
   * Advanced filters: canon sections, prophetic themes, search scopes,
   * multi-category checkboxes, and quick option checkboxes.
   */
  const searchScopeFilter = document.getElementById("searchScopeFilter");
  const sectionFilter = document.getElementById("sectionFilter");
  const themeFilter = document.getElementById("themeFilter");
  const categoryCheckboxList = document.getElementById("categoryCheckboxList");
  const unfulfilledOnly = document.getElementById("unfulfilledOnly");
  const messianicOnly = document.getElementById("messianicOnly");
  const endTimesOnly = document.getElementById("endTimesOnly");
  const ntCrossRefOnly = document.getElementById("ntCrossRefOnly");
  const multiVerseOnly = document.getElementById("multiVerseOnly");
  const showTableXrefs = document.getElementById("showTableXrefs");
  const showTableConcs = document.getElementById("showTableConcs");
  const expandAllXrefsBox = document.getElementById("expandAllXrefs");
  const prophecyTableEl = document.getElementById("prophecyTable");

  const CANON_SECTIONS = {
    OT: pack11BookOrder.slice(0, 39),
    NT: pack11BookOrder.slice(39),
    Pentateuch: pack11BookOrder.slice(0, 5),
    Historical: pack11BookOrder.slice(5, 17),
    Wisdom: pack11BookOrder.slice(17, 22),
    MajorProphets: pack11BookOrder.slice(22, 27),
    MinorProphets: pack11BookOrder.slice(27, 39),
    GospelsActs: pack11BookOrder.slice(39, 44),
    Pauline: pack11BookOrder.slice(44, 57),
    GeneralEpistles: pack11BookOrder.slice(57, 65),
    Apocalypse: ["Revelation"]
  };

  const NT_BOOK_SET = new Set(CANON_SECTIONS.NT);
  const NT_REGEX = new RegExp(
    "\\b(" + CANON_SECTIONS.NT.map(b => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\s+\\d+:\\d+",
    "i"
  );

  const THEME_PATTERNS = {
    messianic: /\b(messiah|messianic|christ|jesus|son of david|son of man|son of god|virgin|bethlehem|crucif|resurrect|atonement|suffering servant|high priest|melchizedek|branch|shiloh|sceptre|anointed|emmanuel|immanuel|lamb|cornerstone|good shepherd)\b/i,
    endtimes: /\b(tribulation|antichrist|beast|false prophet|rapture|day of the lord|second coming|latter days|last days|final judgment|wrath|seven seals|seven trumpets|seven vials|bowl|armageddon|millennium|millennial|thousand years|great white throne|new heaven|new earth|new jerusalem|abomination of desolation|seventieth week|man of sin|olivet|clouds of heaven)\b/i,
    resurrection: /\b(resurrection|rise again|raised from the dead|eternal life|immortal|new creation|new heaven|new earth|new jerusalem|tree of life|water of life|lake of fire|second death|final judgment|book of life|death swallowed)\b/i,
    israel: /\b(israel|judah|jerusalem|zion|canaan|promised land|abraham|isaac|jacob|david|solomon|temple|sanctuary|exile|captivity|remnant|diaspora|restoration|twelve tribes|samaritan|galilee|mount of olives)\b/i,
    nations: /\b(egypt|assyria|babylon|persia|medo-persia|greece|rome|roman|edom|moab|ammon|tyre|sidon|philistia|philistines|nineveh|damascus|syria|ethiopia|cush|gog|magog|gentiles|heathen|nations)\b/i,
    covenant: /\b(covenant|oath|sworn|blessing|curse|conditional|if ye|obedience|repent|repentance|statute|everlasting possession|everlasting covenant|rainbow|circumcision|sabbath)\b/i,
    visions: /\b(dream|vision|angel|gabriel|michael|cherub|seraph|chariot|wheel|scroll|book|seal|trumpet|vial|lampstand|candlestick|beast|horn|image|statue|dry bones|measuring)\b/i
  };

  function rebuildBookDropdownForSection() {
    const sec = sectionFilter ? sectionFilter.value : "";
    const allowedBooks = sec && CANON_SECTIONS[sec]
      ? CANON_SECTIONS[sec]
      : pack11BookOrder;
    const prevBook = bookFilterElement.value;
    const label = sec
      ? `All books in section (${allowedBooks.length})`
      : "All 66 books";
    bookFilterElement.innerHTML =
      `<option value="">${label}</option>` +
      allowedBooks.map(book => `<option value="${book}">${book}</option>`).join("");
    if (allowedBooks.includes(prevBook)) {
      bookFilterElement.value = prevBook;
    } else {
      bookFilterElement.value = "";
    }
    rebuildPack11ChapterFilter();
  }

  // Build multi-select category checkboxes with live counts
  const activeCategories = new Set(pack11CategoryOrder);
  const categoryCountSpans = new Map();
  const categoryInputs = new Map();

  if (categoryCheckboxList) {
    categoryCheckboxList.innerHTML = "";
    for (const category of pack11CategoryOrder) {
      const totalForCat = data.filter(r => r.category === category).length;
      const label = document.createElement("label");
      label.className = "category-pill badge " + badgeClass(category);
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = true;
      input.value = category;
      const textSpan = document.createElement("span");
      textSpan.textContent = category;
      const countSpan = document.createElement("span");
      countSpan.className = "category-pill-count";
      countSpan.textContent = totalForCat.toLocaleString();
      label.appendChild(input);
      label.appendChild(textSpan);
      label.appendChild(countSpan);
      input.addEventListener("change", () => {
        if (input.checked) {
          activeCategories.add(category);
          label.classList.remove("unchecked");
        } else {
          activeCategories.delete(category);
          label.classList.add("unchecked");
        }
        if (activeCategories.size === 1) {
          categoryFilter.value = [...activeCategories][0];
        } else {
          categoryFilter.value = "";
        }
        if (prophecyOnly) {
          prophecyOnly.checked =
            !activeCategories.has("No explicit prophecy") &&
            activeCategories.size === pack11CategoryOrder.length - 1;
        }
        currentPage = 1;
        renderTable();
      });
      categoryCheckboxList.appendChild(label);
      categoryCountSpans.set(category, countSpan);
      categoryInputs.set(category, { input, label });
    }
  }

  function setCategoriesChecked(predicate) {
    activeCategories.clear();
    for (const [category, { input, label }] of categoryInputs.entries()) {
      const shouldCheck = Boolean(predicate(category));
      input.checked = shouldCheck;
      if (shouldCheck) {
        activeCategories.add(category);
        label.classList.remove("unchecked");
      } else {
        label.classList.add("unchecked");
      }
    }
    if (activeCategories.size === 1) {
      categoryFilter.value = [...activeCategories][0];
    } else {
      categoryFilter.value = "";
    }
  }

  document.querySelectorAll(".preset-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.preset;
      if (preset === "all") {
        if (prophecyOnly) prophecyOnly.checked = false;
        if (unfulfilledOnly) unfulfilledOnly.checked = false;
        setCategoriesChecked(() => true);
      } else if (preset === "prophecy") {
        if (prophecyOnly) prophecyOnly.checked = true;
        if (unfulfilledOnly) unfulfilledOnly.checked = false;
        setCategoriesChecked(cat => cat !== "No explicit prophecy");
      } else if (preset === "unfulfilled") {
        if (prophecyOnly) prophecyOnly.checked = false;
        if (unfulfilledOnly) unfulfilledOnly.checked = true;
        setCategoriesChecked(cat =>
          cat === "Future" || cat === "Partial / ongoing" || cat === "Ongoing"
        );
      } else if (preset === "fulfilled") {
        if (prophecyOnly) prophecyOnly.checked = false;
        if (unfulfilledOnly) unfulfilledOnly.checked = false;
        setCategoriesChecked(cat => cat === "Fulfilled");
      } else if (preset === "disputed") {
        if (prophecyOnly) prophecyOnly.checked = false;
        if (unfulfilledOnly) unfulfilledOnly.checked = false;
        setCategoriesChecked(cat =>
          cat === "Disputed" || cat === "Future" || cat === "Partial / ongoing"
        );
      }
      currentPage = 1;
      renderTable();
    });
  });

  categoryFilter.addEventListener("change", () => {
    const val = categoryFilter.value;
    if (!val) {
      setCategoriesChecked(cat =>
        !prophecyOnly.checked || cat !== "No explicit prophecy"
      );
    } else {
      setCategoriesChecked(cat => cat === val);
    }
    currentPage = 1;
    renderTable();
  });

  if (prophecyOnly) {
    prophecyOnly.addEventListener("change", () => {
      const entry = categoryInputs.get("No explicit prophecy");
      if (entry) {
        entry.input.checked = !prophecyOnly.checked;
        if (prophecyOnly.checked) {
          activeCategories.delete("No explicit prophecy");
          entry.label.classList.add("unchecked");
        } else {
          activeCategories.add("No explicit prophecy");
          entry.label.classList.remove("unchecked");
        }
      }
    });
  }

  function isMultiVersePassage(passage) {
    const cleaned = String(passage || "").replace(/\s+—\s+.*$/, "");
    if (!cleaned || cleaned === "—") return false;
    return /[–\-—,;&]|\band\b/.test(cleaned);
  }

  function rowMatchesTheme(row, themeKey) {
    const re = THEME_PATTERNS[themeKey];
    if (!re) return true;
    const text = [row.prophecy, row.status, row.fulfillment].join(" ");
    return re.test(text);
  }

  function rowHasNTCrossRef(row) {
    if (NT_BOOK_SET.has(row.book)) return true;
    return NT_REGEX.test([row.prophecy, row.status, row.fulfillment].join(" "));
  }

  /*
   * Filtering across the complete canon with all options & checkboxes.
   */
  getFilteredRows = function() {
    const query = searchInput.value.trim().toLowerCase();
    const scope = searchScopeFilter ? searchScopeFilter.value : "all";
    const selectedSection = sectionFilter ? sectionFilter.value : "";
    const sectionBooks = selectedSection && CANON_SECTIONS[selectedSection]
      ? new Set(CANON_SECTIONS[selectedSection])
      : null;
    const selectedBook = bookFilterElement.value;
    const selectedChapter = chapterFilter.value;
    const selectedCategory = categoryFilter.value;
    const selectedTheme = themeFilter ? themeFilter.value : "";

    return data
      .filter(row => {
        let searchableText;
        if (scope === "prophecy") {
          searchableText = String(row.prophecy || "").toLowerCase();
        } else if (scope === "fulfillment") {
          const text = String(row.fulfillment || "");
          const idx = text.indexOf(" Cross-references: ");
          searchableText = [
            row.status,
            idx === -1 ? text : text.slice(0, idx)
          ].join(" ").toLowerCase();
        } else if (scope === "xrefs") {
          const text = String(row.fulfillment || "");
          const idx = text.indexOf(" Cross-references: ");
          searchableText = (idx === -1 ? text : text.slice(idx + 19)).toLowerCase();
        } else if (scope === "passage") {
          searchableText = [row.book, row.chapter, row.passage, row.book + " " + row.passage].join(" ").toLowerCase();
        } else {
          searchableText = [
            row.book,
            row.chapter,
            row.passage,
            row.prophecy,
            row.category,
            row.status,
            row.fulfillment
          ].join(" ").toLowerCase();
        }
        const matchesSearch =
          query === "" || searchableText.includes(query);
        const matchesSection =
          !sectionBooks || sectionBooks.has(row.book);
        const matchesBook =
          selectedBook === "" || row.book === selectedBook;
        const matchesChapter =
          selectedChapter === "" ||
          Number(row.chapter) === Number(selectedChapter);
        const matchesCategory =
          (selectedCategory === "" || row.category === selectedCategory) &&
          (categoryInputs.size === 0 || activeCategories.has(row.category));
        const matchesProphecyOnly =
          !prophecyOnly.checked || row.category !== "No explicit prophecy";
        const matchesUnfulfilled =
          !unfulfilledOnly || !unfulfilledOnly.checked ||
          row.category === "Future" ||
          row.category === "Partial / ongoing" ||
          row.category === "Ongoing";
        const matchesMessianic =
          !messianicOnly || !messianicOnly.checked ||
          rowMatchesTheme(row, "messianic");
        const matchesEndTimes =
          !endTimesOnly || !endTimesOnly.checked ||
          rowMatchesTheme(row, "endtimes") ||
          row.category === "Future";
        const matchesNTCrossRef =
          !ntCrossRefOnly || !ntCrossRefOnly.checked ||
          rowHasNTCrossRef(row);
        const matchesMultiVerse =
          !multiVerseOnly || !multiVerseOnly.checked ||
          isMultiVersePassage(row.passage);
        const matchesTheme =
          !selectedTheme || rowMatchesTheme(row, selectedTheme);

        return (
          matchesSearch &&
          matchesSection &&
          matchesBook &&
          matchesChapter &&
          matchesCategory &&
          matchesProphecyOnly &&
          matchesUnfulfilled &&
          matchesMessianic &&
          matchesEndTimes &&
          matchesNTCrossRef &&
          matchesMultiVerse &&
          matchesTheme
        );
      })
      .sort(compareRows);
  };

  if (sectionFilter) {
    sectionFilter.addEventListener("change", () => {
      currentPage = 1;
      rebuildBookDropdownForSection();
      renderTable();
    });
  }

  [searchScopeFilter, themeFilter, unfulfilledOnly, messianicOnly, endTimesOnly, ntCrossRefOnly, multiVerseOnly]
    .filter(Boolean)
    .forEach(control => {
      control.addEventListener("change", () => {
        currentPage = 1;
        renderTable();
      });
    });

  if (showTableXrefs && prophecyTableEl) {
    showTableXrefs.addEventListener("change", () => {
      prophecyTableEl.classList.toggle("hide-table-xrefs", !showTableXrefs.checked);
    });
  }
  if (showTableConcs && prophecyTableEl) {
    showTableConcs.addEventListener("change", () => {
      prophecyTableEl.classList.toggle("hide-table-concs", !showTableConcs.checked);
    });
  }

  if (expandAllXrefsBox) {
    expandAllXrefsBox.addEventListener("change", () => {
      document.querySelectorAll(".row-xrefs-details, .row-concs-details").forEach(el => {
        el.open = expandAllXrefsBox.checked;
      });
    });
  }

  // Clickable summary cards to quick-filter
  document.querySelectorAll(".summary-card[data-quick-filter]").forEach(card => {
    card.addEventListener("click", () => {
      const qf = card.dataset.quickFilter;
      if (qf === "all") {
        if (prophecyOnly) prophecyOnly.checked = false;
        if (unfulfilledOnly) unfulfilledOnly.checked = false;
        if (ntCrossRefOnly) ntCrossRefOnly.checked = false;
        setCategoriesChecked(() => true);
      } else if (qf === "prophecy") {
        if (prophecyOnly) prophecyOnly.checked = !prophecyOnly.checked;
        setCategoriesChecked(cat => !prophecyOnly.checked || cat !== "No explicit prophecy");
      } else if (qf === "Partial") {
        setCategoriesChecked(cat => cat === "Ongoing" || cat === "Partial / ongoing");
      } else if (qf === "nt-xref") {
        if (ntCrossRefOnly) ntCrossRefOnly.checked = !ntCrossRefOnly.checked;
      } else {
        const onlyThis = activeCategories.size === 1 && activeCategories.has(qf);
        setCategoriesChecked(cat => onlyThis ? true : cat === qf);
      }
      currentPage = 1;
      renderTable();
    });
  });

  bookFilterElement.addEventListener(
    "change",
    () => {
      currentPage = 1;
      rebuildPack11ChapterFilter();
      renderTable();
    }
  );
  /*
   * Reset support.
   */
  resetButton.addEventListener("click", () => {
    if (searchScopeFilter) searchScopeFilter.value = "all";
    if (sectionFilter) sectionFilter.value = "";
    if (themeFilter) themeFilter.value = "";
    if (unfulfilledOnly) unfulfilledOnly.checked = false;
    if (messianicOnly) messianicOnly.checked = false;
    if (endTimesOnly) endTimesOnly.checked = false;
    if (ntCrossRefOnly) ntCrossRefOnly.checked = false;
    if (multiVerseOnly) multiVerseOnly.checked = false;
    if (showTableXrefs) {
      showTableXrefs.checked = true;
      if (prophecyTableEl) prophecyTableEl.classList.remove("hide-table-xrefs");
    }
    if (showTableConcs) {
      showTableConcs.checked = true;
      if (prophecyTableEl) prophecyTableEl.classList.remove("hide-table-concs");
    }
    if (expandAllXrefsBox) expandAllXrefsBox.checked = false;
    setCategoriesChecked(() => true);
    rebuildBookDropdownForSection();
    bookFilterElement.value = "";
    rebuildPack11ChapterFilter();
    renderTable();
  });
  /* -----------------------------------------------------------------
   * Active-filter chips + summary-card pressed states
   *
   * Every renderTable() in 01-tracker-core.js dispatches a
   * "tracker:rendered" CustomEvent on document; we listen here and
   * rebuild the chip row (what is currently narrowing the table, each
   * chip removable on its own) plus the aria-pressed/.active-card
   * state of the eight summary quick-filter cards.
   * ----------------------------------------------------------------- */
  const activeFiltersEl = document.getElementById("activeFilters");
  const searchBox = document.getElementById("searchInput");
  const prophecyOnlyBox = document.getElementById("prophecyOnly");

  function collectActiveFilters() {
    const chips = [];
    const add = (key, label, clear) => chips.push({ key, label, clear });
    if (searchBox && searchBox.value.trim()) {
      const q = searchBox.value.trim();
      add("search",
        `Search: ${q.length > 32 ? q.slice(0, 32) + "\u2026" : q}`,
        () => { searchBox.value = ""; });
    }
    if (searchScopeFilter && searchScopeFilter.value !== "all") {
      const opt = searchScopeFilter.options[searchScopeFilter.selectedIndex];
      add("scope", opt ? opt.text.replace(/^Search:\s*/, "") : "Search scope",
        () => { searchScopeFilter.value = "all"; });
    }
    if (sectionFilter && sectionFilter.value) {
      const opt = sectionFilter.options[sectionFilter.selectedIndex];
      add("section", opt ? opt.text : "Section",
        () => { sectionFilter.value = ""; rebuildBookDropdownForSection(); });
    }
    if (bookFilterElement && bookFilterElement.value) {
      add("book", `Book: ${bookFilterElement.value}`,
        () => { bookFilterElement.value = ""; rebuildPack11ChapterFilter(); });
    }
    if (chapterFilter && chapterFilter.value) {
      add("chapter", `Chapter ${chapterFilter.value}`,
        () => { chapterFilter.value = ""; });
    }
    if (categoryInputs.size > 0 && activeCategories.size < pack11CategoryOrder.length) {
      const n = activeCategories.size;
      add("category",
        n === 1 ? `Category: ${[...activeCategories][0]}` : `Categories: ${n} of ${pack11CategoryOrder.length}`,
        () => { setCategoriesChecked(() => true); });
    }
    if (themeFilter && themeFilter.value) {
      const opt = themeFilter.options[themeFilter.selectedIndex];
      add("theme", opt ? opt.text : "Theme",
        () => { themeFilter.value = ""; });
    }
    const toggleDefs = [
      [prophecyOnlyBox, "Prophecy only"],
      [unfulfilledOnly, "Unfulfilled focus"],
      [messianicOnly, "Messianic"],
      [endTimesOnly, "End-times"],
      [ntCrossRefOnly, "NT cross-refs"],
      [multiVerseOnly, "Multi-verse"]
    ];
    for (const [box, label] of toggleDefs) {
      if (box && box.checked) {
        add(box.id, label, () => { box.checked = false; });
      }
    }
    return chips;
  }

  function renderActiveFilterChips() {
    if (!activeFiltersEl) return;
    const chips = collectActiveFilters();
    activeFiltersEl.textContent = "";
    if (chips.length === 0) {
      activeFiltersEl.hidden = true;
      return;
    }
    activeFiltersEl.hidden = false;
    const head = document.createElement("span");
    head.className = "active-filters-label";
    head.textContent = "Active:";
    activeFiltersEl.appendChild(head);
    chips.forEach(chip => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.dataset.chipKey = chip.key;
      btn.setAttribute("aria-label", `Remove filter: ${chip.label}`);
      btn.innerHTML = `${escapeHTML(chip.label)} <span class="chip-x" aria-hidden="true">\u2715</span>`;
      activeFiltersEl.appendChild(btn);
    });
    const clearAll = document.createElement("button");
    clearAll.type = "button";
    clearAll.className = "filter-chip filter-chip-clear-all";
    clearAll.dataset.chipKey = "all";
    clearAll.textContent = "Clear all";
    activeFiltersEl.appendChild(clearAll);
    activeFiltersEl._chips = chips;
  }

  if (activeFiltersEl) {
    activeFiltersEl.addEventListener("click", event => {
      const btn = event.target.closest("[data-chip-key]");
      if (!btn) return;
      if (btn.dataset.chipKey === "all") {
        resetButton.click();
        return;
      }
      const chip = (activeFiltersEl._chips || []).find(c => c.key === btn.dataset.chipKey);
      if (chip) {
        chip.clear();
        currentPage = 1;
        renderTable();
      }
    });
  }

  function updateSummaryCardStates() {
    const total = pack11CategoryOrder.length;
    const cats = [...activeCategories];
    const exactly = (...names) =>
      cats.length === names.length && names.every(n => activeCategories.has(n));
    const states = {
      all: activeCategories.size === total &&
        !prophecyOnlyBox?.checked && !unfulfilledOnly?.checked && !ntCrossRefOnly?.checked,
      prophecy: !!prophecyOnlyBox?.checked,
      "nt-xref": !!ntCrossRefOnly?.checked,
      Fulfilled: exactly("Fulfilled"),
      Future: exactly("Future"),
      Partial: exactly("Ongoing", "Partial / ongoing"),
      Conditional: exactly("Conditional"),
      Disputed: exactly("Disputed")
    };
    document.querySelectorAll(".summary-card[data-quick-filter]").forEach(card => {
      const on = !!states[card.dataset.quickFilter];
      card.classList.toggle("active-card", on);
      card.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function onTrackerRendered() {
    renderActiveFilterChips();
    updateSummaryCardStates();
  }
  document.addEventListener("tracker:rendered", onTrackerRendered);
  onTrackerRendered();

  /*
   * Replace the previous CSV export button.
   */
  const currentExportButton =
    document.getElementById("exportButton");
  const replacementExportButton =
    currentExportButton.cloneNode(true);
  currentExportButton.parentNode.replaceChild(
    replacementExportButton,
    currentExportButton
  );
  function pack11CSVCell(value) {
    return '"' +
      String(value).replace(/"/g, '""') +
      '"';
  }
  function exportPack11CSV() {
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
          row.map(pack11CSVCell).join(",")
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
      "kjv-prophecies-genesis-through-revelation.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  replacementExportButton.addEventListener(
    "click",
    exportPack11CSV
  );
  /*
   * Update title and subtitle.
   */
  setPackMeta(
    "KJV Prophecy Tracker — Genesis through Revelation",
    "Complete 66-book KJV canon: Genesis through " +
      "Revelation — book-by-book and chapter-by-chapter"
  );
  /*
   * Add final Revelation interpretation note.
   */
  const notice = document.querySelector(".notice");
  if (
    notice &&
    !document.getElementById(
      "pack11InterpretationNote"
    )
  ) {
    const note = document.createElement("div");
    note.id = "pack11InterpretationNote";
    note.style.marginTop = "10px";
    note.innerHTML =
      "<strong>Revelation note:</strong> Revelation calls " +
      "itself prophecy, but preterist, historicist, futurist " +
      "and idealist interpretations often assign different " +
      "fulfillment dates and identities to the same visions. " +
      "Entries are marked <em>disputed</em> where no single " +
      "fulfillment is broadly accepted. Clear final-state " +
      "events—Christ's public return, resurrection, final " +
      "judgment, Satan's permanent defeat and the new creation—" +
      "are marked <em>future</em>.";
    notice.appendChild(note);
  }
  /*
   * Add completion notice.
   */
  if (
    notice &&
    !document.getElementById("canonCompletionNote")
  ) {
    const completion = document.createElement("div");
    completion.id = "canonCompletionNote";
    completion.style.marginTop = "10px";
    completion.style.padding = "10px";
    completion.style.background = "#dcfce7";
    completion.style.border = "1px solid #86efac";
    completion.style.borderRadius = "5px";
    completion.innerHTML =
      "<strong>Canon complete:</strong> The tracker now " +
      "contains all 66 KJV books and provides a row for every " +
      "chapter from Genesis 1 through Revelation 22.";
    notice.appendChild(completion);
  }

  /*
   * Full KJV Bible Mode (66 books, 1,189 chapters, 31,102 verses)
   * with inline prophecy highlights, commentary cards, cross-references,
   * and full-Bible search.
   */
  const workspaceGrid = document.getElementById("workspaceGrid");
  const viewModeBtns = document.querySelectorAll(".view-mode-btn[data-view-mode]");
  const bibleSectionSelect = document.getElementById("bibleSectionSelect");
  const bibleBookSelect = document.getElementById("bibleBookSelect");
  const bibleChapterSelect = document.getElementById("bibleChapterSelect");
  const biblePrevChapter = document.getElementById("biblePrevChapter");
  const bibleNextChapter = document.getElementById("bibleNextChapter");
  const bibleToggleGridBtn = document.getElementById("bibleToggleGridBtn");
  const bibleHistoryBack = document.getElementById("bibleHistoryBack");
  const bibleSearchInput = document.getElementById("bibleSearchInput");
  const bibleSearchScope = document.getElementById("bibleSearchScope");
  const bibleSearchPropheticOnly = document.getElementById("bibleSearchPropheticOnly");
  const bibleSearchClearBtn = document.getElementById("bibleSearchClearBtn");
  const bibleHighlightProphetic = document.getElementById("bibleHighlightProphetic");
  const bibleInlineCards = document.getElementById("bibleInlineCards");
  const bibleShowXrefs = document.getElementById("bibleShowXrefs");
  const bibleShowConcs = document.getElementById("bibleShowConcs");
  const bibleOnlyPropheticVerses = document.getElementById("bibleOnlyPropheticVerses");
  const bibleParagraphLayout = document.getElementById("bibleParagraphLayout");
  const bibleClickWordConcordance = document.getElementById("bibleClickWordConcordance");
  const bibleFontSmaller = document.getElementById("bibleFontSmaller");
  const bibleFontReset = document.getElementById("bibleFontReset");
  const bibleFontLarger = document.getElementById("bibleFontLarger");
  const bibleChapterGrid = document.getElementById("bibleChapterGrid");
  const bibleSearchResults = document.getElementById("bibleSearchResults");
  const bibleChapterBanner = document.getElementById("bibleChapterBanner");
  const bibleReaderBody = document.getElementById("bibleReaderBody");

  let currentViewMode = "tracker";
  let bibleBook = "Genesis";
  let bibleChapter = 1;
  let bibleFontSize = 16;
  let bibleHistory = [];

  // Build per-chapter and per-verse prophecy lookup maps across all 2,300 rows
  const chapterPropheciesMap = new Map(); // "book|ch" -> row[]
  const bookProphecyCountMap = new Map(); // book -> number
  const verseProphecyMap = new Map();     // "book|ch|v" -> { rows: row[], endingRows: row[] }

  for (const row of data) {
    if (row.category === "No explicit prophecy") continue;
    bookProphecyCountMap.set(row.book, (bookProphecyCountMap.get(row.book) || 0) + 1);
    const chKey = row.book + "|" + Number(row.chapter);
    if (!chapterPropheciesMap.has(chKey)) {
      chapterPropheciesMap.set(chKey, []);
    }
    chapterPropheciesMap.get(chKey).push(row);

    const spans = parsePassage(row.book, Number(row.chapter), row.passage);
    for (let sIdx = 0; sIdx < spans.length; sIdx++) {
      const span = spans[sIdx];
      const maxChV = 176;
      const toV = span.to === Infinity ? maxChV : span.to;
      for (let v = span.from; v <= toV; v++) {
        const vKey = span.book + "|" + span.chapter + "|" + v;
        let entry = verseProphecyMap.get(vKey);
        if (!entry) {
          entry = { rows: [], endingRows: [] };
          verseProphecyMap.set(vKey, entry);
        }
        if (!entry.rows.includes(row)) {
          entry.rows.push(row);
        }
      }
      if (sIdx === spans.length - 1 && span.to !== Infinity) {
        const endKey = span.book + "|" + span.chapter + "|" + span.to;
        const entry = verseProphecyMap.get(endKey);
        if (entry && !entry.endingRows.includes(row)) {
          entry.endingRows.push(row);
        }
      }
    }
  }

  function updateBibleHistoryBtn() {
    if (bibleHistoryBack) {
      bibleHistoryBack.hidden = bibleHistory.length === 0;
    }
  }

  function populateBibleBookSelect() {
    if (!bibleBookSelect) return;
    const sec = bibleSectionSelect ? bibleSectionSelect.value : "";
    const books = sec && CANON_SECTIONS[sec] ? CANON_SECTIONS[sec] : pack11BookOrder;
    if (!books.includes(bibleBook)) {
      bibleBook = books[0] || "Genesis";
      bibleChapter = 1;
    }
    bibleBookSelect.innerHTML = books
      .map(book => {
        const chCount = pack11ChapterCounts[book] || 1;
        const pCount = bookProphecyCountMap.get(book) || 0;
        return `<option value="${book}">${book} (${chCount} ch · ${pCount} prophecies)</option>`;
      })
      .join("");
    bibleBookSelect.value = bibleBook;
  }

  function populateBibleChapterSelectAndGrid() {
    const maxCh = pack11ChapterCounts[bibleBook] || 1;
    if (bibleChapter > maxCh) bibleChapter = maxCh;
    if (bibleChapter < 1) bibleChapter = 1;

    if (bibleChapterSelect) {
      const opts = [];
      for (let c = 1; c <= maxCh; c++) {
        const pRows = chapterPropheciesMap.get(bibleBook + "|" + c) || [];
        const suffix = pRows.length
          ? ` (${pRows.length} ${pRows.length === 1 ? "prophecy" : "prophecies"})`
          : "";
        opts.push(`<option value="${c}">Chapter ${c}${suffix}</option>`);
      }
      bibleChapterSelect.innerHTML = opts.join("");
      bibleChapterSelect.value = String(bibleChapter);
    }

    if (bibleChapterGrid) {
      bibleChapterGrid.innerHTML = "";
      for (let c = 1; c <= maxCh; c++) {
        const pRows = chapterPropheciesMap.get(bibleBook + "|" + c) || [];
        const hasFuture = pRows.some(r => r.category === "Future" || r.category === "Partial / ongoing");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bible-ch-pill" +
          (c === bibleChapter ? " active" : "") +
          (pRows.length ? " has-prophecy" : "") +
          (hasFuture ? " has-future" : "");
        btn.textContent = String(c);
        btn.title = pRows.length
          ? `${bibleBook} ${c} — ${pRows.length} tracked ${pRows.length === 1 ? "prophecy" : "prophecies"}`
          : `${bibleBook} ${c}`;
        btn.addEventListener("click", () => {
          navigateBibleTo(bibleBook, c, null, true);
        });
        bibleChapterGrid.appendChild(btn);
      }
    }
  }

  function renderBibleChapter(highlightVerseNum) {
    if (!bibleReaderBody) return;
    populateBibleChapterSelectAndGrid();

    const pRows = chapterPropheciesMap.get(bibleBook + "|" + bibleChapter) || [];
    if (bibleChapterBanner) {
      bibleChapterBanner.innerHTML = "";
      const left = document.createElement("div");
      const title = document.createElement("span");
      title.className = "bible-chapter-title";
      title.textContent = `${bibleBook} — Chapter ${bibleChapter}`;
      const sub = document.createElement("span");
      sub.className = "bible-chapter-sub";
      sub.textContent = pRows.length
        ? `${pRows.length} tracked ${pRows.length === 1 ? "prophecy" : "prophecies"} in this chapter`
        : "No explicit predictive prophecy catalogued in this chapter";
      left.appendChild(title);
      left.appendChild(sub);
      bibleChapterBanner.appendChild(left);

      if (pRows.length) {
        const pills = document.createElement("div");
        pills.className = "bible-prophecy-pills";
        for (const r of pRows) {
          const spans = parsePassage(r.book, bibleChapter, r.passage);
          const firstV = spans.length ? spans[0].from : 1;
          const pill = document.createElement("button");
          pill.type = "button";
          pill.className = "category-pill badge " + badgeClass(r.category);
          pill.textContent = `${r.passage} · ${r.category}`;
          pill.title = r.prophecy;
          pill.addEventListener("click", () => {
            scrollToBibleVerse(firstV);
          });
          pills.appendChild(pill);
        }
        bibleChapterBanner.appendChild(pills);
      }
    }

    bibleReaderBody.classList.toggle(
      "paragraph-mode",
      Boolean(bibleParagraphLayout && bibleParagraphLayout.checked)
    );
    if (typeof updateBibleMarkReadButton === "function") {
      updateBibleMarkReadButton();
    }
    if (typeof syncUrlHashState === "function") {
      syncUrlHashState();
    }
    if (audioReadingActive) stopBibleAudioReader();
    bibleReaderBody.textContent = "Loading chapter text…";

    loadVerseData()
      .then(() => {
        const verses = chapterVerses(bibleBook, bibleChapter);
        bibleReaderBody.textContent = "";
        if (!verses.length) {
          const empty = document.createElement("p");
          empty.className = "verse-note";
          empty.textContent = "No verses found for this chapter.";
          bibleReaderBody.appendChild(empty);
          return;
        }

        const chapterQuery =
          bibleSearchScope &&
          bibleSearchScope.value === "chapter" &&
          bibleSearchInput
            ? bibleSearchInput.value.trim().toLowerCase()
            : "";

        let shownCount = 0;
        for (const vObj of verses) {
          const vKey = bibleBook + "|" + bibleChapter + "|" + vObj.verse;
          const propInfo = verseProphecyMap.get(vKey);
          const isProphetic = Boolean(propInfo && propInfo.rows.length);

          if (bibleOnlyPropheticVerses && bibleOnlyPropheticVerses.checked && !isProphetic) {
            continue;
          }
          if (chapterQuery && !vObj.text.toLowerCase().includes(chapterQuery) && String(vObj.verse) !== chapterQuery) {
            continue;
          }
          shownCount++;

          const item = document.createElement("div");
          item.className = "bible-verse-item";
          item.id = `bible-v-${vObj.verse}`;
          item.dataset.verse = String(vObj.verse);

          if (isProphetic && (!bibleHighlightProphetic || bibleHighlightProphetic.checked)) {
            const primaryCat = propInfo.rows[0].category;
            item.classList.add("prophetic-verse");
            if (primaryCat === "Fulfilled") item.classList.add("prophetic-Fulfilled");
            else if (primaryCat === "Future") item.classList.add("prophetic-Future");
            else if (primaryCat === "Disputed") item.classList.add("prophetic-Disputed");
            else if (primaryCat === "Conditional") item.classList.add("prophetic-Conditional");
          }

          const numSpan = document.createElement("span");
          numSpan.className = "bible-verse-num";
          numSpan.textContent = `${bibleChapter}:${vObj.verse}`;
          item.appendChild(numSpan);

          const textSpan = document.createElement("span");
          if (!bibleClickWordConcordance || bibleClickWordConcordance.checked) {
            const tokens = vObj.text.split(/([A-Za-z']+)/);
            for (const tok of tokens) {
              if (/^[A-Za-z']+$/.test(tok)) {
                const wSpan = document.createElement("span");
                wSpan.className = "clickable-word";
                wSpan.textContent = tok;
                wSpan.title = `Open "${tok.toLowerCase()}" in KJV Concordance`;
                wSpan.addEventListener("click", ev => {
                  ev.stopPropagation();
                  openWordInConcordance(tok.toLowerCase().replace(/^'+|'+$/g, ""));
                });
                textSpan.appendChild(wSpan);
              } else {
                textSpan.appendChild(document.createTextNode(tok));
              }
            }
          } else {
            textSpan.textContent = vObj.text;
          }
          item.appendChild(textSpan);

          if (typeof createVerseUtilityButtons === "function") {
            item.appendChild(createVerseUtilityButtons(bibleBook, bibleChapter, vObj.verse, vObj.text));
          }

          if (isProphetic && (!bibleHighlightProphetic || bibleHighlightProphetic.checked)) {
            const badgesWrap = document.createElement("span");
            badgesWrap.className = "bible-verse-badges";
            for (const r of propInfo.rows) {
              const b = document.createElement("span");
              b.className = "badge " + badgeClass(r.category);
              b.style.fontSize = "10.5px";
              b.style.padding = "1px 6px";
              b.textContent = r.category;
              b.title = `${r.passage}: ${r.prophecy}`;
              badgesWrap.appendChild(b);
            }
            item.appendChild(badgesWrap);
          }

          if (!bibleShowXrefs || bibleShowXrefs.checked) {
            const vRefs = getVerseCrossReferences(bibleBook, bibleChapter, vObj.verse);
            if (vRefs.length) {
              const xrefsBar = document.createElement("div");
              xrefsBar.className = "verse-xrefs";
              const xrefsLabel = document.createElement("span");
              xrefsLabel.className = "verse-xrefs-label";
              xrefsLabel.textContent = `${bibleChapter}:${vObj.verse} →`;
              xrefsBar.appendChild(xrefsLabel);
              for (const ref of vRefs) {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "ref-chip verse-ref-chip";
                chip.textContent = ref.label;
                chip.addEventListener("click", () => {
                  navigateBibleTo(ref.book, ref.chapter, ref.from, true);
                });
                xrefsBar.appendChild(chip);
              }
              item.appendChild(xrefsBar);
            }
          }

          if (!bibleShowConcs || bibleShowConcs.checked) {
            const vConcs = getVerseConcordanceWords(bibleBook, bibleChapter, vObj.verse);
            if (vConcs.length) {
              const concBar = document.createElement("div");
              concBar.className = "verse-xrefs";
              const concLabel = document.createElement("span");
              concLabel.className = "verse-xrefs-label";
              concLabel.style.color = "#9a3412";
              concLabel.textContent = `📚 ${bibleChapter}:${vObj.verse} Concordance →`;
              concBar.appendChild(concLabel);
              for (const w of vConcs) {
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "conc-chip";
                chip.textContent = w;
                chip.title = `Open "${w}" in KJV Concordance`;
                chip.addEventListener("click", () => {
                  openWordInConcordance(w);
                });
                concBar.appendChild(chip);
              }
              item.appendChild(concBar);
            }
          }

          bibleReaderBody.appendChild(item);

          // Render inline prophecy & fulfillment card after the passage's ending verse
          if (
            propInfo &&
            propInfo.endingRows.length &&
            (!bibleInlineCards || bibleInlineCards.checked)
          ) {
            for (const r of propInfo.endingRows) {
              const card = document.createElement("div");
              card.className = "bible-inline-prophecy-card";
              const head = document.createElement("div");
              head.className = "bible-inline-prophecy-head";
              head.innerHTML =
                `<span>📜 ${escapeHTML(r.book)} ${escapeHTML(r.passage)}</span>` +
                `<span class="badge ${badgeClass(r.category)}">${escapeHTML(r.category)}</span>` +
                `<span style="color:var(--gray);font-weight:normal;">${escapeHTML(r.status)}</span>`;
              const propText = document.createElement("div");
              propText.innerHTML = `<strong>Prophecy / Promise:</strong> ${escapeHTML(r.prophecy)}`;
              const fullText = String(r.fulfillment || "");
              const idx = fullText.indexOf(" Cross-references: ");
              const proseOnly = idx === -1 ? fullText : fullText.slice(0, idx);
              const notesText = document.createElement("div");
              notesText.className = "bible-inline-prophecy-notes";
              notesText.innerHTML =
                `<strong>Fulfillment / Interpretation:</strong> ` +
                (typeof window.__linkifyReferencesHtml === "function"
                  ? window.__linkifyReferencesHtml(proseOnly)
                  : escapeHTML(proseOnly));
              card.appendChild(head);
              card.appendChild(propText);
              card.appendChild(notesText);
              bibleReaderBody.appendChild(card);
            }
          }
        }

        if (shownCount === 0) {
          const empty = document.createElement("p");
          empty.className = "verse-note";
          empty.textContent = "No verses in this chapter match the active Bible options.";
          bibleReaderBody.appendChild(empty);
        } else {
          const bottomNav = document.createElement("div");
          bottomNav.className = "bible-bottom-nav print-hidden";
          const bPrev = document.createElement("button");
          bPrev.type = "button";
          bPrev.textContent = "← Previous Chapter";
          bPrev.disabled = bibleBook === "Genesis" && bibleChapter === 1;
          bPrev.addEventListener("click", () => stepBibleChapter(-1));

          const bTop = document.createElement("button");
          bTop.type = "button";
          bTop.textContent = `↑ Top of ${bibleBook} ${bibleChapter}`;
          bTop.addEventListener("click", () => {
            bibleReaderBody.scrollTop = 0;
            if (bibleChapterBanner) {
              bibleChapterBanner.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          });

          const bNext = document.createElement("button");
          bNext.type = "button";
          bNext.textContent = "Next Chapter →";
          bNext.disabled = bibleBook === "Revelation" && bibleChapter === 22;
          bNext.addEventListener("click", () => stepBibleChapter(1));

          bottomNav.appendChild(bPrev);
          bottomNav.appendChild(bTop);
          bottomNav.appendChild(bNext);
          bibleReaderBody.appendChild(bottomNav);
        }

        if (highlightVerseNum) {
          scrollToBibleVerse(highlightVerseNum);
        } else {
          bibleReaderBody.scrollTop = 0;
        }
      })
      .catch(err => {
        bibleReaderBody.textContent = err.message;
      });
  }

  function scrollToBibleVerse(verseNum) {
    if (!bibleReaderBody || !verseNum) return;
    const target = bibleReaderBody.querySelector(`#bible-v-${verseNum}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add("target-flash");
      setTimeout(() => target.classList.remove("target-flash"), 2200);
    }
  }

  function navigateBibleTo(book, chapter, verseNum, pushHistory) {
    if (!pack11BookOrder.includes(book)) return;
    if (typeof stopBibleAudioReader === "function") {
      stopBibleAudioReader();
    }
    if (pushHistory && (book !== bibleBook || Number(chapter) !== bibleChapter)) {
      bibleHistory.push({ book: bibleBook, chapter: bibleChapter });
      updateBibleHistoryBtn();
    }
    bibleBook = book;
    bibleChapter = Number(chapter) || 1;
    saveJsonStorage("kjvLastPos", { book: bibleBook, chapter: bibleChapter });
    if (typeof updateResumeBtn === "function") updateResumeBtn();
    if (bibleSectionSelect && bibleSectionSelect.value) {
      const secBooks = CANON_SECTIONS[bibleSectionSelect.value] || [];
      if (!secBooks.includes(bibleBook)) {
        bibleSectionSelect.value = "";
      }
    }
    populateBibleBookSelect();
    renderBibleChapter(verseNum);
  }

  function stepBibleChapter(delta) {
    const maxCh = pack11ChapterCounts[bibleBook] || 1;
    let nextCh = bibleChapter + delta;
    let nextBook = bibleBook;
    if (nextCh < 1) {
      const bIdx = pack11BookOrder.indexOf(bibleBook);
      if (bIdx > 0) {
        nextBook = pack11BookOrder[bIdx - 1];
        nextCh = pack11ChapterCounts[nextBook] || 1;
      } else {
        return;
      }
    } else if (nextCh > maxCh) {
      const bIdx = pack11BookOrder.indexOf(bibleBook);
      if (bIdx < pack11BookOrder.length - 1) {
        nextBook = pack11BookOrder[bIdx + 1];
        nextCh = 1;
      } else {
        return;
      }
    }
    navigateBibleTo(nextBook, nextCh, null, true);
  }

  function setViewMode(mode) {
    if (typeof stopBibleAudioReader === "function" && mode !== "bible" && mode !== "split") {
      stopBibleAudioReader();
    }
    currentViewMode = mode;
    if (document.body && document.body.dataset) {
      document.body.dataset.activeMode = mode;
    }
    if (workspaceGrid) {
      workspaceGrid.classList.remove(
        "mode-tracker",
        "mode-bible",
        "mode-split",
        "mode-concordance",
        "mode-timeline",
        "mode-harmony",
        "mode-eschatology",
        "mode-studyhub"
      );
      workspaceGrid.classList.add("mode-" + mode);
    }
    viewModeBtns.forEach(btn => {
      const active = btn.dataset.viewMode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.tabIndex = active ? 0 : -1;
    });
    if (mode === "bible" || mode === "split") {
      populateBibleBookSelect();
      renderBibleChapter();
    } else if (mode === "concordance") {
      initConcordanceIfNeeded();
    } else if (mode === "timeline") {
      if (typeof renderTimelineMode === "function") renderTimelineMode();
    } else if (mode === "harmony") {
      if (typeof renderHarmonyMode === "function") renderHarmonyMode();
    } else if (mode === "eschatology") {
      if (typeof renderEschatologyMode === "function") renderEschatologyMode();
    } else if (mode === "studyhub") {
      if (typeof renderStudyHubMode === "function") renderStudyHubMode();
    }
    if (typeof syncUrlHashState === "function") syncUrlHashState();
  }

  /* Keep --viewbar-h in sync with the real sticky-bar height so the
     verse panel and split-Bible pane tuck below it instead of under it. */
  const viewModeBarEl = document.getElementById("viewModeBar");
  function syncViewBarHeight() {
    if (!viewModeBarEl) return;
    const h = Math.round(viewModeBarEl.getBoundingClientRect().height);
    if (h > 0) {
      document.documentElement.style.setProperty("--viewbar-h", h + "px");
    }
  }
  if (viewModeBarEl) {
    syncViewBarHeight();
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(syncViewBarHeight).observe(viewModeBarEl);
    }
    window.addEventListener("resize", syncViewBarHeight);
  }

  /* Switching views from deep inside the table would otherwise leave
     the new pane's top stranded off-screen; scroll back to just below
     the sticky bar, but only when the user is actually scrolled past
     that point (never on initial hash restore — callers guard this). */
  function revealViewModeBar() {
    const bar = document.getElementById("viewModeBar");
    const grid = document.getElementById("workspaceGrid");
    if (!bar || !grid) return;
    const gridTop = grid.getBoundingClientRect().top + window.scrollY;
    const barH = bar.getBoundingClientRect().height || 64;
    const target = Math.max(0, gridTop - barH - 16);
    if (window.scrollY > target + 40) {
      window.scrollTo(0, target);
    }
  }

  viewModeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      setViewMode(btn.dataset.viewMode);
      revealViewModeBar();
    });
  });

  /*
   * WAI-ARIA tabs keyboard support: Left/Right (and Home/End) move focus
   * between tabs and activate the focused tab, matching the ARIA APG.
   */
  const viewModeTablist = document.querySelector("#viewModeBar .view-mode-tabs");
  if (viewModeTablist) {
    viewModeTablist.addEventListener("keydown", event => {
      const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const count = viewModeBtns.length;
      const currentIndex = viewModeBtns.findIndex(btn => btn.classList.contains("active"));
      let nextIndex;
      if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = count - 1;
      else if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % count;
      else nextIndex = (currentIndex - 1 + count) % count;
      const nextBtn = viewModeBtns[nextIndex];
      if (nextBtn) {
        setViewMode(nextBtn.dataset.viewMode);
        revealViewModeBar();
        nextBtn.focus();
      }
    });
  }

  if (bibleReaderBody) {
    bibleReaderBody.addEventListener("click", ev => {
      const xrefLink = ev.target && ev.target.closest ? ev.target.closest(".table-xref-link") : null;
      if (xrefLink && xrefLink.dataset.refBook) {
        ev.stopPropagation();
        navigateBibleTo(
          xrefLink.dataset.refBook,
          Number(xrefLink.dataset.refChapter) || 1,
          Number(xrefLink.dataset.refFrom) || 1,
          true
        );
      }
    });
  }

  window.__openInBibleMode = function(book, chapter, verseNum, switchView) {
    const targetBook = book && pack11BookOrder.includes(book) ? book : "Genesis";
    const targetCh = Math.min(
      Math.max(1, Number(chapter) || 1),
      pack11ChapterCounts[targetBook] || 1
    );
    const targetV = Number(verseNum) || 1;
    if (switchView && currentViewMode !== "bible" && currentViewMode !== "split") {
      bibleBook = targetBook;
      bibleChapter = targetCh;
      setViewMode("bible");
    }
    navigateBibleTo(targetBook, targetCh, targetV, true);
  };

  window.__syncBibleSplitView = function(book, chapter, verseNum) {
    if (currentViewMode === "split") {
      navigateBibleTo(book || "Genesis", chapter || 1, verseNum || 1, true);
    }
  };

  if (bibleSectionSelect) {
    bibleSectionSelect.addEventListener("change", () => {
      populateBibleBookSelect();
      renderBibleChapter();
    });
  }
  if (bibleBookSelect) {
    bibleBookSelect.addEventListener("change", () => {
      navigateBibleTo(bibleBookSelect.value, 1, null, true);
    });
  }
  if (bibleChapterSelect) {
    bibleChapterSelect.addEventListener("change", () => {
      navigateBibleTo(bibleBook, Number(bibleChapterSelect.value), null, true);
    });
  }
  if (biblePrevChapter) {
    biblePrevChapter.addEventListener("click", () => stepBibleChapter(-1));
  }
  if (bibleNextChapter) {
    bibleNextChapter.addEventListener("click", () => stepBibleChapter(1));
  }
  if (bibleToggleGridBtn && bibleChapterGrid) {
    bibleToggleGridBtn.addEventListener("click", () => {
      bibleChapterGrid.hidden = !bibleChapterGrid.hidden;
    });
  }
  if (bibleHistoryBack) {
    bibleHistoryBack.addEventListener("click", () => {
      const prev = bibleHistory.pop();
      updateBibleHistoryBtn();
      if (prev) {
        navigateBibleTo(prev.book, prev.chapter, null, false);
      }
    });
  }

  [bibleHighlightProphetic, bibleInlineCards, bibleShowXrefs, bibleShowConcs, bibleOnlyPropheticVerses, bibleParagraphLayout, bibleClickWordConcordance]
    .filter(Boolean)
    .forEach(box => {
      box.addEventListener("change", () => renderBibleChapter());
    });

  function applyBibleFontSize() {
    if (bibleReaderBody) {
      bibleReaderBody.style.setProperty("--bible-font-size", bibleFontSize + "px");
    }
  }
  if (bibleFontSmaller) {
    bibleFontSmaller.addEventListener("click", () => {
      bibleFontSize = Math.max(13, bibleFontSize - 1);
      applyBibleFontSize();
    });
  }
  if (bibleFontReset) {
    bibleFontReset.addEventListener("click", () => {
      bibleFontSize = 16;
      applyBibleFontSize();
    });
  }
  if (bibleFontLarger) {
    bibleFontLarger.addEventListener("click", () => {
      bibleFontSize = Math.min(24, bibleFontSize + 1);
      applyBibleFontSize();
    });
  }

  function runBibleSearch() {
    if (!bibleSearchInput || !bibleSearchResults) return;
    const rawQuery = bibleSearchInput.value.trim();
    const scope = bibleSearchScope ? bibleSearchScope.value : "bible";

    if (!rawQuery) {
      bibleSearchResults.hidden = true;
      bibleSearchResults.innerHTML = "";
      if (scope === "chapter") renderBibleChapter();
      return;
    }

    // Check if the query is a direct scripture reference (e.g., "Isaiah 53:5" or "John 3:16")
    const directRefs = referencesIn(rawQuery, 1);
    if (directRefs.length) {
      const r = directRefs[0];
      navigateBibleTo(r.book, r.chapter, r.from, true);
    }

    if (scope === "chapter") {
      bibleSearchResults.hidden = true;
      renderBibleChapter();
      return;
    }

    loadVerseData().then(() => {
      const q = rawQuery.toLowerCase();
      const propheticOnly = Boolean(bibleSearchPropheticOnly && bibleSearchPropheticOnly.checked);
      const booksToScan = scope === "book" ? [bibleBook] : pack11BookOrder;
      const hits = [];
      let totalMatches = 0;

      for (const b of booksToScan) {
        const chMap = verseData?.[b];
        if (!chMap) continue;
        for (const [chStr, vList] of Object.entries(chMap)) {
          const chNum = Number(chStr);
          for (const pair of vList) {
            const vNum = pair[0];
            const vText = pair[1];
            const vKey = b + "|" + chNum + "|" + vNum;
            const pInfo = verseProphecyMap.get(vKey);
            if (propheticOnly && (!pInfo || !pInfo.rows.length)) continue;
            if (vText.toLowerCase().includes(q)) {
              totalMatches++;
              if (hits.length < 100) {
                hits.push({
                  book: b,
                  chapter: chNum,
                  verse: vNum,
                  text: vText,
                  prophecy: pInfo && pInfo.rows.length ? pInfo.rows[0] : null
                });
              }
            }
          }
        }
      }

      bibleSearchResults.hidden = false;
      bibleSearchResults.innerHTML = "";
      const summary = document.createElement("div");
      summary.style.fontWeight = "bold";
      summary.style.marginBottom = "8px";
      summary.textContent =
        `Found ${totalMatches.toLocaleString()} matching ${totalMatches === 1 ? "verse" : "verses"} ` +
        (scope === "book" ? `in ${bibleBook}` : "across the KJV Bible") +
        (totalMatches > 100 ? " (showing first 100 — click any verse to open chapter):" : ":");
      bibleSearchResults.appendChild(summary);

      for (const hit of hits) {
        const rowEl = document.createElement("div");
        rowEl.className = "bible-search-hit";
        const refEl = document.createElement("span");
        refEl.className = "bible-search-hit-ref";
        refEl.textContent = `${hit.book} ${hit.chapter}:${hit.verse}`;
        rowEl.appendChild(refEl);
        if (hit.prophecy) {
          const b = document.createElement("span");
          b.className = "badge " + badgeClass(hit.prophecy.category);
          b.style.fontSize = "10.5px";
          b.style.padding = "1px 6px";
          b.textContent = hit.prophecy.category;
          rowEl.appendChild(b);
        }
        const txtEl = document.createElement("span");
        txtEl.textContent = hit.text;
        rowEl.appendChild(txtEl);
        rowEl.addEventListener("click", () => {
          navigateBibleTo(hit.book, hit.chapter, hit.verse, true);
        });
        bibleSearchResults.appendChild(rowEl);
      }
    }).catch(err => {
      if (bibleSearchResults) bibleSearchResults.textContent = err.message;
    });
  }

  let bibleSearchTimer = null;
  if (bibleSearchInput) {
    bibleSearchInput.addEventListener("input", () => {
      clearTimeout(bibleSearchTimer);
      bibleSearchTimer = setTimeout(runBibleSearch, 180);
    });
  }
  if (bibleSearchScope) {
    bibleSearchScope.addEventListener("change", runBibleSearch);
  }
  if (bibleSearchPropheticOnly) {
    bibleSearchPropheticOnly.addEventListener("change", runBibleSearch);
  }
  if (bibleSearchClearBtn) {
    bibleSearchClearBtn.addEventListener("click", () => {
      if (bibleSearchInput) bibleSearchInput.value = "";
      if (bibleSearchResults) {
        bibleSearchResults.hidden = true;
        bibleSearchResults.innerHTML = "";
      }
      renderBibleChapter();
    });
  }

  populateBibleBookSelect();
  populateBibleChapterSelectAndGrid();

  /*
   * Exhaustive KJV Word Concordance & Prophetic/Strong's Key-Term Lexicon
   */
  const concWordInput = document.getElementById("concWordInput");
  const concSectionFilter = document.getElementById("concSectionFilter");
  const concBookFilter = document.getElementById("concBookFilter");
  const concSortSelect = document.getElementById("concSortSelect");
  const concResetBtn = document.getElementById("concResetBtn");
  const concPropheticOnly = document.getElementById("concPropheticOnly");
  const concExactWord = document.getElementById("concExactWord");
  const concExcludeStopwords = document.getElementById("concExcludeStopwords");
  const concShowXrefs = document.getElementById("concShowXrefs");
  const concAzBar = document.getElementById("concAzBar");
  const concLexiconGroupSelect = document.getElementById("concLexiconGroupSelect");
  const concLexiconGrid = document.getElementById("concLexiconGrid");
  const concSidebarHead = document.getElementById("concSidebarHead");
  const concWordList = document.getElementById("concWordList");
  const concWordBanner = document.getElementById("concWordBanner");
  const concResultsList = document.getElementById("concResultsList");

  const STOP_WORDS = new Set([
    "the", "and", "of", "to", "in", "unto", "for", "a", "an", "with", "by",
    "at", "on", "from", "as", "or", "nor", "but", "if", "that", "which",
    "it", "he", "him", "his", "they", "them", "their", "her", "we", "us",
    "ye", "you", "your", "thou", "thee", "thy", "thine", "my", "me", "mine",
    "be", "is", "are", "was", "were", "been", "am", "art", "wert", "wast",
    "so", "not", "no", "into", "up", "out", "upon"
  ]);

  const PROPHETIC_LEXICON = [
    // Messianic Titles & Offices
    { word: "messiah", forms: ["messiah", "messias", "anointed"], group: "messianic", title: "Messiah / Anointed", strongs: "H4899 מָשִׁיחַ / G5547 Χριστός", desc: "The Anointed King, Priest, and Prophet promised in Daniel 9:25–26, Psalm 2:2, and fulfilled in Jesus Christ (John 1:41, 4:25 'Messias')." },
    { word: "christ", forms: ["christ", "christs"], group: "messianic", title: "Christ", strongs: "G5547 Χριστός (Christos)", desc: "New Testament Greek equivalent of Hebrew Mashiach ('Anointed One'), the promised Redeemer and Davidic King." },
    { word: "branch", forms: ["branch", "branches"], group: "messianic", title: "The Branch", strongs: "H6780 צֶמַח (Tsemach) / H5342 נֵצֶר", desc: "Messianic title in Isaiah 4:2, 11:1, Jeremiah 23:5, 33:15, and Zechariah 3:8, 6:12 denoting the righteous sprout of David." },
    { word: "shiloh", forms: ["shiloh"], group: "messianic", title: "Shiloh", strongs: "H7886 שִׁילוֹ (Shiloh)", desc: "Genesis 49:10 Messianic title ('He to whom it belongs' / 'Peacemaker') to whom the sceptre of Judah and obedience of the nations belong." },
    { word: "virgin", forms: ["virgin", "virgins", "immanuel", "emmanuel"], group: "messianic", title: "Virgin Birth / Immanuel", strongs: "H5959 עַלְמָה / G3933 παρθένος", desc: "Prophecy of the miraculous conception of Immanuel in Isaiah 7:14, fulfilled in Matthew 1:22–23 and Luke 1:27–35." },
    { word: "bethlehem", forms: ["bethlehem", "ephratah", "ephrath"], group: "messianic", title: "Bethlehem Ephratah", strongs: "H1035 בֵּית לֶחֶם / G965 Βηθλεέμ", desc: "House of Bread; the City of David prophesied in Micah 5:2 as the birthplace of Israel's eternal Ruler." },
    { word: "lamb", forms: ["lamb", "lambs"], group: "messianic", title: "The Lamb", strongs: "H7716 שֶׂה / G721 ἀρνίον", desc: "Sacrificial Passover & Suffering Servant figure (Isaiah 53:7, John 1:29) and conquering Lamb of Revelation (Rev 5:6–12, 19:7–9)." },
    { word: "servant", forms: ["servant", "servants"], group: "messianic", title: "Servant of the LORD", strongs: "H5650 עֶבֶד ('Ebed) / G3816 παῖς", desc: "Title in Isaiah's Servant Songs (Isa 42, 49, 50, 52:13–53:12) describing the Messiah's atoning suffering and global justice." },
    { word: "melchizedek", forms: ["melchizedek", "melchisedec"], group: "messianic", title: "Order of Melchizedek", strongs: "H4442 מַלְכִּי־צֶדֶק / G3198 Μελχισεδέκ", desc: "King-Priest of Salem (Gen 14:18); Psalm 110:4 and Hebrews 5–7 ('Melchisedec') declare Christ an eternal priest after the order of Melchizedek." },
    { word: "sceptre", forms: ["sceptre", "sceptres"], group: "messianic", title: "Royal Sceptre", strongs: "H7626 שֵׁבֶט (Shebet)", desc: "Emblem of Messianic kingship in Genesis 49:10, Numbers 24:17 ('a Sceptre shall rise out of Israel'), and Psalm 45:6." },
    { word: "shepherd", forms: ["shepherd", "shepherds"], group: "messianic", title: "The Shepherd", strongs: "H7462 רָעָה / G4166 ποιμήν", desc: "The Davidic and Divine Shepherd promised in Ezekiel 34:23, Micah 5:4, and Zechariah 13:7 ('smite the shepherd')." },
    { word: "pierced", forms: ["pierced", "pierce"], group: "messianic", title: "Pierced", strongs: "H1856 דָּקַר / G1574 ἐκκεντέω", desc: "Prophecy of the crucifixion in Zechariah 12:10 ('they shall look upon me whom they have pierced') and Psalm 22:16, cited in John 19:37 and Rev 1:7." },

    // Rapture, Tribulation, Antichrist & Day of the LORD
    { word: "tribulation", forms: ["tribulation", "tribulations"], group: "endtimes", title: "Tribulation", strongs: "H6869 צָרָה / G2347 θλῖψις", desc: "Time of distress and testing, culminating in the Great Tribulation of Daniel 12:1, Matthew 24:21, and Revelation 7:14." },
    { word: "antichrist", forms: ["antichrist", "antichrists"], group: "endtimes", title: "Antichrist", strongs: "G500 ἀντίχριστος (Antichristos)", desc: "The end-time opponent of Christ (1 John 2:18, 22; 4:3; 2 John 7), corresponding to the Little Horn (Dan 7), Man of Sin (2 Thess 2), and Beast (Rev 13)." },
    { word: "beast", forms: ["beast", "beasts"], group: "endtimes", title: "The Beast", strongs: "H2423 חֵיוָא / G2342 θηρίον", desc: "Apocalyptic empire and final ruler in Daniel 7 and Revelation 13, 17, 19:19–20." },
    { word: "abomination", forms: ["abomination", "abominations"], group: "endtimes", title: "Abomination of Desolation", strongs: "H8251 שִׁקּוּץ / G946 βδέλυγμα", desc: "Sacrilegious desecration foretold in Daniel 9:27, 11:31, 12:11 and emphasized by Christ in Matthew 24:15 and Mark 13:14." },
    { word: "desolation", forms: ["desolation", "desolations", "desolate"], group: "endtimes", title: "Desolation", strongs: "H8074 שָׁמֵם / G2050 ἐρήμωσις", desc: "Devastation of sanctuary and land decreed in Daniel 9:26–27 and Luke 21:20." },
    { word: "horn", forms: ["horn", "horns"], group: "endtimes", title: "Horn / Little Horn", strongs: "H7161 קֶרֶן / G2768 κέρας", desc: "Biblical symbol of kingly power and dynasties in Daniel 7–8, Zechariah 1:18–21, and Revelation 13, 17." },
    { word: "trumpet", forms: ["trumpet", "trumpets", "trump"], group: "endtimes", title: "Trumpet / Shophar", strongs: "H7782 שׁוֹפָר / G4536 σάλπιγξ", desc: "Signals divine assembly, resurrection, rapture, and the Seven Trumpet judgments (Isa 27:13, Matt 24:31, 1 Cor 15:52, 1 Thess 4:16, Rev 8–11)." },
    { word: "seal", forms: ["seal", "seals", "sealed"], group: "endtimes", title: "Seal", strongs: "H2368 חוֹתָם / G4973 σφραγίς", desc: "Apocalyptic seals of Daniel 12:4, 9 and the Seven Seals & 144,000 sealed servants in Revelation 5–8." },
    { word: "vial", forms: ["vial", "vials"], group: "endtimes", title: "Vial / Bowl of Wrath", strongs: "G5357 φιάλη (Phiale)", desc: "Golden bowls/vials of the seven last plagues pouring out the wrath of God in Revelation 15–16." },
    { word: "wrath", forms: ["wrath", "fierce"], group: "endtimes", title: "Day of Wrath", strongs: "H2740 חָרוֹן / G3709 ὀργή", desc: "God's righteous eschatological judgment upon rebellion (Zeph 1:15, Rom 2:5, 1 Thess 1:10, 5:9, Rev 6:16–17, 19:15)." },
    { word: "caught", forms: ["caught"], group: "endtimes", title: "Caught Up (Rapture)", strongs: "G726 ἁρπάζω (Harpazo)", desc: "Sudden snatching away of believers to meet the Lord in the air (1 Thessalonians 4:17; compare 2 Cor 12:2–4, Rev 12:5)." },
    { word: "watch", forms: ["watch", "watchman", "watchmen"], group: "endtimes", title: "Watch / Vigilance", strongs: "H8245 שָׁקַד / G1127 γρηγορέω", desc: "Prophetic command to stay spiritually awake for the Lord's return (Matt 24:42, 25:13, Mark 13:37, Rev 3:2–3, 16:15)." },

    // Second Coming, Resurrection, Millennium & Eternity
    { word: "coming", forms: ["coming", "cometh"], group: "kingdom", title: "Coming (Parousia)", strongs: "H935 בּוֹא / G3952 παρουσία", desc: "The promised arrival and royal presence of the Messiah at His First and Second Advents (Dan 7:13, Matt 24:27–30, 1 Thess 4:15, Rev 1:7)." },
    { word: "clouds", forms: ["cloud", "clouds"], group: "kingdom", title: "Coming with Clouds", strongs: "H6051 עָנָן / G3507 νεφέλη", desc: "Theophanic glory accompanying the Son of Man's return (Daniel 7:13, Matthew 24:30, 26:64, Acts 1:9–11, 1 Thess 4:17, Revelation 1:7)." },
    { word: "resurrection", forms: ["resurrection"], group: "kingdom", title: "Resurrection", strongs: "G386 ἀνάστασις (Anastasis)", desc: "Bodily raising of the dead foretold in Job 19:25–27, Isaiah 26:19, Daniel 12:2, John 5:28–29, 1 Corinthians 15, and Revelation 20:4–6." },
    { word: "thousand", forms: ["thousand", "thousands"], group: "kingdom", title: "Thousand Years (Millennium)", strongs: "H505 אֶלֶף / G5507 χίλιοι", desc: "The thousand-year binding of Satan and reign of Christ with His saints in Revelation 20:1–7 (compare Psalm 90:4, 2 Peter 3:8)." },
    { word: "kingdom", forms: ["kingdom", "kingdoms"], group: "kingdom", title: "Kingdom of God / Heaven", strongs: "H4438 מַלְכוּת / G932 βασιλεία", desc: "The eternal, indestructible dominion promised in 2 Samuel 7:12–16, Daniel 2:44, 7:14, 27, and Revelation 11:15." },
    { word: "throne", forms: ["throne", "thrones"], group: "kingdom", title: "Throne of David & God", strongs: "H3678 כִּסֵּא / G2362 θρόνος", desc: "Seat of sovereign rule and final judgment (2 Sam 7:16, Isa 9:7, Luke 1:32, Rev 4:2, 20:11)." },
    { word: "judgment", forms: ["judgment", "judgments", "judge"], group: "kingdom", title: "Final Judgment", strongs: "H4941 מִשְׁפָּט / G2920 κρίσις", desc: "Divine assize over nations, angels, and the dead (Eccl 12:14, Dan 7:10, Matt 25:31–46, Acts 17:31, Rev 20:12)." },
    { word: "everlasting", forms: ["everlasting", "eternal"], group: "kingdom", title: "Everlasting / Eternal", strongs: "H5769 עוֹלָם ('Olam) / G166 αἰώνιος", desc: "Unending duration of God's covenant, kingdom, life, and judgment (Gen 17:7, Isa 9:6, Dan 7:14, 12:2)." },
    { word: "bride", forms: ["bride", "bridegroom"], group: "kingdom", title: "The Bride", strongs: "H3618 כַּלָּה / G3565 νύμφη", desc: "Eschatological wedding imagery of the redeemed and the New Jerusalem (Isa 61:10, 62:5, Rev 19:7, 21:2, 9, 22:17)." },
    { word: "paradise", forms: ["paradise"], group: "kingdom", title: "Paradise & Tree of Life", strongs: "H6508 פַּרְדֵּס / G3857 παράδεισος", desc: "Edenic restoration promised to the redeemed (Luke 23:43, 2 Cor 12:4, Revelation 2:7, 22:1–5)." },
    { word: "witness", forms: ["witness", "witnesses", "testimony"], group: "kingdom", title: "Two Witnesses & Testimony", strongs: "H5707 עֵד / G3144 μάρτυς", desc: "Prophetic witnesses and the testimony of Jesus, including the Two Witnesses of Revelation 11:3–12 (compare Zech 4:11–14, Rev 19:10)." },
    { word: "prophecy", forms: ["prophecy", "prophecies", "prophesy", "prophet", "prophets"], group: "kingdom", title: "Spirit of Prophecy", strongs: "H5016 נְבוּאָה / G4394 προφητεία", desc: "Divine revelation spoken through the prophets; 'the testimony of Jesus is the spirit of prophecy' (Revelation 19:10, 2 Peter 1:19–21)." },

    // Covenant, Israel, Jerusalem & Nations
    { word: "covenant", forms: ["covenant", "covenants"], group: "covenant", title: "Covenant", strongs: "H1285 בְּרִית (Berith) / G1242 διαθήκη", desc: "Sworn divine compact—Noahic, Abrahamic, Mosaic, Priestly, Davidic, and the New Covenant (Jer 31:31–34, Ezek 36:26, Heb 8:6–13)." },
    { word: "seed", forms: ["seed", "seeds"], group: "covenant", title: "Promised Seed", strongs: "H2233 זֶרַע (Zera') / G4690 σπέρμα", desc: "Lineage of promise from Genesis 3:15 ('seed of the woman'), Genesis 12:7, 22:18 (Abraham), and 2 Samuel 7:12 (David), culminating in Christ (Gal 3:16)." },
    { word: "remnant", forms: ["remnant"], group: "covenant", title: "The Remnant", strongs: "H7611 שְׁאֵרִית / G3005 λεῖμμα", desc: "Preserved faithful survivors of Israel through judgment into restoration (Isa 10:20–22, Jer 23:3, Mic 2:12, Zech 13:8–9, Rom 11:5)." },
    { word: "zion", forms: ["zion", "sion"], group: "covenant", title: "Zion / Sion", strongs: "H6726 צִיּוֹן / G4622 Σιών", desc: "Prophetic center of Messianic deliverance, law, and millennial/heavenly rule (Ps 2:6, Isa 2:2–4, 59:20, Zech 14:4, Heb 12:22, Rev 14:1 'Sion')." },
    { word: "jerusalem", forms: ["jerusalem"], group: "covenant", title: "Jerusalem & New Jerusalem", strongs: "H3389 יְרוּשָׁלַ͏ִם / G2419 Ἰερουσαλήμ", desc: "City of the Great King, focal point of exile, return, siege, Olivet return, and New Creation (Zech 12–14, Luke 21:24, Rev 21:2)." },
    { word: "temple", forms: ["temple", "sanctuary"], group: "covenant", title: "Temple / Sanctuary", strongs: "H1964 הֵיכָל / G3485 ναός", desc: "House of the LORD in Solomon's, Zerubbabel's, Herod's, Ezekiel's visionary (Ezek 40–48), and heavenly sanctuary prophecies." },
    { word: "captivity", forms: ["captivity", "captive", "captives"], group: "covenant", title: "Captivity & Return", strongs: "H7622 שְׁבוּת / G161 αἰχμαλωσία", desc: "Exile under Assyria, Babylon, and Rome, and promised regathering of Israel (Deut 30:3, Jer 29:14, Ezek 39:25)." },
    { word: "babylon", forms: ["babylon"], group: "covenant", title: "Babylon", strongs: "H894 בָּבֶל / G897 Βαβυλών", desc: "Mesopotamian empire of exile and apocalyptic symbol of world rebellion judged in Isaiah 13–14, Jeremiah 50–51, and Revelation 17–18." },
    { word: "gog", forms: ["gog", "magog"], group: "covenant", title: "Gog and Magog", strongs: "H1463 גּוֹג / G1136 Γώγ", desc: "Northern coalition invading restored Israel in Ezekiel 38–39 and final post-millennial rebellion in Revelation 20:8." },
    { word: "gentiles", forms: ["gentile", "gentiles", "heathen"], group: "covenant", title: "Gentiles / Nations", strongs: "H1471 גּוֹי (Goy) / G1484 ἔθνος", desc: "The nations promised blessing in Abraham's seed (Gen 22:18), light through the Messiah (Isa 42:6, 49:6), and judgment/healing in the Kingdom." },
    { word: "vision", forms: ["vision", "visions"], group: "covenant", title: "Prophetic Vision", strongs: "H2377 חָזוֹן (Chazon) / G3705 ὅραμα", desc: "Prophetic sight granted by God from Abraham (Gen 15:1) and Isaiah (Isa 1:1) through Daniel (Dan 7–10), Joel 2:28, and Revelation." },
    { word: "dream", forms: ["dream", "dreams", "dreamed"], group: "covenant", title: "Prophetic Dream", strongs: "H2472 חֲלוֹם (Chalom) / G3677 ὄναρ", desc: "Revelatory dreams given to Jacob (Gen 28), Joseph (Gen 37), Nebuchadnezzar (Dan 2, 4), Daniel (Dan 7), and promised in Joel 2:28 / Acts 2:17." }
  ];

  const LEXICON_MAP = new Map(PROPHETIC_LEXICON.map(item => [item.word, item]));

  let concBuilt = false;
  // word -> { total: number, ot: number, nt: number, prophetic: number, refs: Array<{book, ch, v, text, isProphetic, cat}> }
  const concIndex = new Map();
  let concActiveLetter = "C";
  let concActiveWord = "covenant";
  let concSelectedBookChip = "";

  function populateConcBooksDropdown() {
    if (!concBookFilter) return;
    const sec = concSectionFilter ? concSectionFilter.value : "";
    const allowed = sec && CANON_SECTIONS[sec] ? CANON_SECTIONS[sec] : pack11BookOrder;
    const prev = concBookFilter.value;
    concBookFilter.innerHTML =
      `<option value="">All Books (${allowed.length})</option>` +
      allowed.map(b => `<option value="${b}">${b}</option>`).join("");
    if (allowed.includes(prev)) {
      concBookFilter.value = prev;
    } else {
      concBookFilter.value = "";
    }
  }

  function buildConcordanceIndex() {
    if (concBuilt || !verseData) return;
    concBuilt = true;
    for (let bIdx = 0; bIdx < pack11BookOrder.length; bIdx++) {
      const book = pack11BookOrder[bIdx];
      const isOT = bIdx < 39;
      const chObj = verseData[book];
      if (!chObj) continue;
      for (const [chStr, vList] of Object.entries(chObj)) {
        const ch = Number(chStr);
        for (const pair of vList) {
          const v = pair[0];
          const text = pair[1];
          const vKey = book + "|" + ch + "|" + v;
          const pInfo = verseProphecyMap.get(vKey);
          const isProphetic = Boolean(pInfo && pInfo.rows.length);
          const cat = isProphetic ? pInfo.rows[0].category : null;
          const seenInVerse = new Set();
          const words = text.toLowerCase().match(/[a-z']+/g);
          if (!words) continue;
          for (const rawW of words) {
            const w = rawW.replace(/^'+|'+$/g, "");
            if (w.length < 2) continue;
            let entry = concIndex.get(w);
            if (!entry) {
              entry = { total: 0, ot: 0, nt: 0, prophetic: 0, refs: [] };
              concIndex.set(w, entry);
            }
            entry.total++;
            if (isOT) entry.ot++;
            else entry.nt++;
            if (isProphetic) entry.prophetic++;
            if (!seenInVerse.has(w)) {
              seenInVerse.add(w);
              entry.refs.push({ book, ch, v, text, isProphetic, cat });
            }
          }
        }
      }
    }
  }

  function renderConcAzBar() {
    if (!concAzBar) return;
    concAzBar.innerHTML = "";
    const title = document.createElement("span");
    title.className = "filter-group-title";
    title.textContent = "A–Z Index:";
    concAzBar.appendChild(title);

    const letters = ["ALL", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];
    for (const letter of letters) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "conc-az-btn" + (concActiveLetter === letter ? " active" : "");
      btn.textContent = letter === "ALL" ? "All" : letter;
      btn.addEventListener("click", () => {
        concActiveLetter = letter;
        if (concWordInput) concWordInput.value = "";
        renderConcAzBar();
        renderConcWordSidebar();
      });
      concAzBar.appendChild(btn);
    }
  }

  function renderConcLexiconBar() {
    if (!concLexiconGrid) return;
    const grp = concLexiconGroupSelect ? concLexiconGroupSelect.value : "all";
    concLexiconGrid.innerHTML = "";
    for (const item of PROPHETIC_LEXICON) {
      if (grp !== "all" && item.group !== grp) continue;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "conc-topic-chip" + (concActiveWord === item.word ? " active" : "");
      chip.innerHTML =
        `<span>${escapeHTML(item.title)}</span>` +
        `<span class="conc-topic-strongs">${escapeHTML(item.strongs.split(" ")[0])}</span>`;
      chip.title = `${item.title} (${item.strongs}): ${item.desc}`;
      chip.addEventListener("click", () => {
        selectConcordanceWord(item.word);
      });
      concLexiconGrid.appendChild(chip);
    }
  }

  function renderConcWordSidebar() {
    if (!concWordList) return;
    const q = concWordInput ? concWordInput.value.trim().toLowerCase() : "";
    const hideStop = Boolean(concExcludeStopwords && concExcludeStopwords.checked);
    const propOnly = Boolean(concPropheticOnly && concPropheticOnly.checked);
    const sortBy = concSortSelect ? concSortSelect.value : "freq";

    const matchingWords = [];
    for (const [word, stats] of concIndex.entries()) {
      if (hideStop && STOP_WORDS.has(word) && word !== q) continue;
      if (propOnly && stats.prophetic === 0) continue;
      if (q) {
        if (!word.includes(q)) continue;
      } else if (concActiveLetter !== "ALL") {
        if (!word.startsWith(concActiveLetter.toLowerCase())) continue;
      }
      matchingWords.push({ word, stats });
    }

    if (sortBy === "alpha") {
      matchingWords.sort((a, b) => a.word.localeCompare(b.word));
    } else if (sortBy === "prophetic") {
      matchingWords.sort((a, b) => b.stats.prophetic - a.stats.prophetic || b.stats.total - a.stats.total);
    } else {
      matchingWords.sort((a, b) => b.stats.total - a.stats.total || a.word.localeCompare(b.word));
    }

    if (concSidebarHead) {
      concSidebarHead.textContent =
        `KJV Words (${matchingWords.length.toLocaleString()} matching)`;
    }

    concWordList.innerHTML = "";
    const renderWordSlice = limit => {
      concWordList.innerHTML = "";
      const slice = limit ? matchingWords.slice(0, limit) : matchingWords;
      for (const { word, stats } of slice) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "conc-word-item" + (word === concActiveWord ? " active" : "");
        const left = document.createElement("span");
        left.textContent = word;
        const right = document.createElement("span");
        right.className = "conc-word-meta";
        right.textContent = `${stats.total.toLocaleString()} (${stats.prophetic} proph.)`;
        btn.appendChild(left);
        btn.appendChild(right);
        btn.addEventListener("click", () => {
          concSelectedBookChip = "";
          concActiveWord = word;
          renderConcLexiconBar();
          renderConcWordSidebar();
          renderConcordanceOccurrences();
        });
        concWordList.appendChild(btn);
      }
      if (limit && matchingWords.length > limit) {
        const moreBtn = document.createElement("button");
        moreBtn.type = "button";
        moreBtn.className = "preset-btn";
        moreBtn.style.width = "100%";
        moreBtn.style.marginTop = "6px";
        moreBtn.textContent = `Show All ${matchingWords.length.toLocaleString()} Words`;
        moreBtn.addEventListener("click", () => renderWordSlice(0));
        concWordList.appendChild(moreBtn);
      }
    };
    renderWordSlice(300);
  }

  function highlightConcordanceText(text, targetWords, exact) {
    const list = Array.isArray(targetWords) ? targetWords : [targetWords];
    const clean = list.filter(Boolean).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!clean.length) return escapeHTML(text);
    const pat = clean.join("|");
    const re = new RegExp(exact ? `\\b(${pat})\\b` : `(${pat})`, "gi");
    return escapeHTML(text).replace(re, "<mark>$1</mark>");
  }

  function renderConcordanceOccurrences(showAllResults) {
    if (!concWordBanner || !concResultsList) return;
    const rawInput = concWordInput ? concWordInput.value.trim().toLowerCase() : "";
    const target = (rawInput || concActiveWord || "covenant").toLowerCase();
    const exact = Boolean(!concExactWord || concExactWord.checked);
    const propOnly = Boolean(concPropheticOnly && concPropheticOnly.checked);
    const sec = concSectionFilter ? concSectionFilter.value : "";
    const secSet = sec && CANON_SECTIONS[sec] ? new Set(CANON_SECTIONS[sec]) : null;
    const dropdownBook = concBookFilter ? concBookFilter.value : "";
    const effectiveBook = dropdownBook || concSelectedBookChip;
    const lexEntry = LEXICON_MAP.get(target);
    const targetForms = lexEntry && Array.isArray(lexEntry.forms) && lexEntry.forms.length
      ? lexEntry.forms
      : [target];

    // Collect matching verses from single-word/variant index or phrase/substring scan
    let baseRefs = [];
    if (exact && !target.includes(" ")) {
      const seen = new Set();
      for (const form of targetForms) {
        const stats = concIndex.get(form);
        if (!stats) continue;
        for (const r of stats.refs) {
          const vKey = r.book + "|" + r.ch + "|" + r.v;
          if (!seen.has(vKey)) {
            seen.add(vKey);
            baseRefs.push(r);
          }
        }
      }
      baseRefs.sort((a, b) => {
        const bA = pack11BookOrder.indexOf(a.book);
        const bB = pack11BookOrder.indexOf(b.book);
        return bA - bB || a.ch - b.ch || a.v - b.v;
      });
    } else {
      // Substring or multi-word phrase scan across verseData
      const seen = new Set();
      for (const b of pack11BookOrder) {
        const chMap = verseData?.[b];
        if (!chMap) continue;
        for (const [chStr, vList] of Object.entries(chMap)) {
          const ch = Number(chStr);
          for (const pair of vList) {
            const v = pair[0];
            const text = pair[1];
            const lower = text.toLowerCase();
            if (targetForms.some(f => lower.includes(f))) {
              const vKey = b + "|" + ch + "|" + v;
              if (seen.has(vKey)) continue;
              seen.add(vKey);
              const pInfo = verseProphecyMap.get(vKey);
              const isProphetic = Boolean(pInfo && pInfo.rows.length);
              const cat = isProphetic ? pInfo.rows[0].category : null;
              baseRefs.push({ book: b, ch, v, text, isProphetic, cat });
            }
          }
        }
      }
    }

    // Compute book counts before applying effectiveBook chip filter
    const bookCounts = new Map();
    let totalVersesMatchingScope = 0;
    let otCount = 0;
    let ntCount = 0;
    let prophCount = 0;
    let firstRef = null;
    let lastRef = null;

    const filteredRefs = [];
    for (const ref of baseRefs) {
      if (propOnly && !ref.isProphetic) continue;
      if (secSet && !secSet.has(ref.book)) continue;

      totalVersesMatchingScope++;
      if (NT_BOOK_SET.has(ref.book)) ntCount++;
      else otCount++;
      if (ref.isProphetic) prophCount++;
      if (!firstRef) firstRef = ref;
      lastRef = ref;
      bookCounts.set(ref.book, (bookCounts.get(ref.book) || 0) + 1);

      if (effectiveBook && ref.book !== effectiveBook) continue;
      filteredRefs.push(ref);
    }

    concWordBanner.innerHTML = "";

    const titleEl = document.createElement("div");
    titleEl.className = "conc-banner-title";
    titleEl.innerHTML =
      `<span>📖 Concordance: “${escapeHTML(target.toUpperCase())}”</span>` +
      (lexEntry
        ? `<span class="badge ongoing" style="font-size:12px;">${escapeHTML(lexEntry.strongs)}</span>`
        : "");
    concWordBanner.appendChild(titleEl);

    if (lexEntry) {
      const lexCard = document.createElement("div");
      lexCard.className = "conc-lexicon-card";
      lexCard.innerHTML =
        `<strong>${escapeHTML(lexEntry.title)} (${escapeHTML(lexEntry.strongs)}):</strong> ` +
        (typeof window.__linkifyReferencesHtml === "function"
          ? window.__linkifyReferencesHtml(lexEntry.desc)
          : escapeHTML(lexEntry.desc));
      concWordBanner.appendChild(lexCard);
    }

    const statsRow = document.createElement("div");
    statsRow.className = "conc-stats-row";
    statsRow.innerHTML =
      `<span class="conc-stat-pill"><strong>Matching Verses:</strong> ${totalVersesMatchingScope.toLocaleString()}</span>` +
      `<span class="conc-stat-pill"><strong>Old Testament:</strong> ${otCount.toLocaleString()}</span>` +
      `<span class="conc-stat-pill"><strong>New Testament:</strong> ${ntCount.toLocaleString()}</span>` +
      `<span class="conc-stat-pill"><strong>In Prophetic Passages:</strong> ${prophCount.toLocaleString()}</span>` +
      `<span class="conc-stat-pill"><strong>Books:</strong> ${bookCounts.size}</span>`;
    if (firstRef) {
      const firstPill = document.createElement("button");
      firstPill.type = "button";
      firstPill.className = "conc-stat-pill";
      firstPill.style.cursor = "pointer";
      firstPill.style.color = "var(--blue)";
      firstPill.innerHTML = `<strong>First Mention:</strong> ${escapeHTML(firstRef.book)} ${firstRef.ch}:${firstRef.v}`;
      firstPill.addEventListener("click", () => {
        window.__openInBibleMode(firstRef.book, firstRef.ch, firstRef.v, true);
      });
      statsRow.appendChild(firstPill);
    }
    if (lastRef && lastRef !== firstRef) {
      const lastPill = document.createElement("button");
      lastPill.type = "button";
      lastPill.className = "conc-stat-pill";
      lastPill.style.cursor = "pointer";
      lastPill.style.color = "var(--blue)";
      lastPill.innerHTML = `<strong>Last Mention:</strong> ${escapeHTML(lastRef.book)} ${lastRef.ch}:${lastRef.v}`;
      lastPill.addEventListener("click", () => {
        window.__openInBibleMode(lastRef.book, lastRef.ch, lastRef.v, true);
      });
      statsRow.appendChild(lastPill);
    }
    concWordBanner.appendChild(statsRow);

    if (bookCounts.size > 0) {
      const distBar = document.createElement("div");
      distBar.className = "conc-book-dist";
      const allChip = document.createElement("button");
      allChip.type = "button";
      allChip.className = "conc-book-chip" + (!effectiveBook ? " active" : "");
      allChip.textContent = `All Books (${totalVersesMatchingScope.toLocaleString()})`;
      allChip.addEventListener("click", () => {
        concSelectedBookChip = "";
        if (concBookFilter) concBookFilter.value = "";
        renderConcordanceOccurrences();
      });
      distBar.appendChild(allChip);

      for (const [bName, cnt] of bookCounts.entries()) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "conc-book-chip" + (effectiveBook === bName ? " active" : "");
        chip.textContent = `${bName} (${cnt})`;
        chip.addEventListener("click", () => {
          concSelectedBookChip = concSelectedBookChip === bName ? "" : bName;
          if (concBookFilter) concBookFilter.value = concSelectedBookChip;
          renderConcordanceOccurrences();
        });
        distBar.appendChild(chip);
      }
      concWordBanner.appendChild(distBar);
    }

    concResultsList.innerHTML = "";
    if (!filteredRefs.length) {
      const empty = document.createElement("p");
      empty.className = "verse-note";
      empty.textContent = "No KJV verses match this concordance query and filter combination.";
      concResultsList.appendChild(empty);
      return;
    }

    const maxDisplay = showAllResults ? filteredRefs.length : 250;
    if (filteredRefs.length > maxDisplay) {
      const noticeEl = document.createElement("div");
      noticeEl.style.marginBottom = "10px";
      noticeEl.style.fontSize = "12.5px";
      noticeEl.style.color = "var(--gray)";
      noticeEl.style.display = "flex";
      noticeEl.style.alignItems = "center";
      noticeEl.style.gap = "10px";
      const txtSpan = document.createElement("span");
      txtSpan.textContent =
        `Showing first ${maxDisplay} of ${filteredRefs.length.toLocaleString()} verses — click a Book pill above to filter by book, or:`;
      const showAllBtn = document.createElement("button");
      showAllBtn.type = "button";
      showAllBtn.className = "preset-btn";
      showAllBtn.textContent = `Show All ${filteredRefs.length.toLocaleString()} Verses`;
      showAllBtn.addEventListener("click", () => renderConcordanceOccurrences(true));
      noticeEl.appendChild(txtSpan);
      noticeEl.appendChild(showAllBtn);
      concResultsList.appendChild(noticeEl);
    }

    const slice = filteredRefs.slice(0, maxDisplay);
    for (const ref of slice) {
      const card = document.createElement("div");
      card.className = "conc-verse-row" + (ref.isProphetic ? " is-prophetic" : "");

      const head = document.createElement("div");
      head.className = "conc-verse-head";

      const leftHead = document.createElement("div");
      leftHead.style.display = "flex";
      leftHead.style.alignItems = "center";
      leftHead.style.gap = "8px";

      const refLink = document.createElement("span");
      refLink.className = "conc-verse-ref";
      refLink.textContent = `${ref.book} ${ref.ch}:${ref.v}`;
      refLink.title = "Open this verse in KJV Bible Mode";
      refLink.addEventListener("click", () => {
        window.__openInBibleMode(ref.book, ref.ch, ref.v, true);
      });
      leftHead.appendChild(refLink);

      if (ref.isProphetic && ref.cat) {
        const badge = document.createElement("span");
        badge.className = "badge " + badgeClass(ref.cat);
        badge.style.fontSize = "11px";
        badge.textContent = ref.cat;
        leftHead.appendChild(badge);
      }

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "preset-btn";
      openBtn.textContent = "📖 Read Chapter";
      openBtn.addEventListener("click", () => {
        window.__openInBibleMode(ref.book, ref.ch, ref.v, true);
      });

      head.appendChild(leftHead);
      head.appendChild(openBtn);
      card.appendChild(head);

      const vText = document.createElement("div");
      vText.className = "conc-verse-text";
      vText.innerHTML = highlightConcordanceText(ref.text, targetForms, exact);
      card.appendChild(vText);

      if (!concShowXrefs || concShowXrefs.checked) {
        const xrefs = getVerseCrossReferences(ref.book, ref.ch, ref.v);
        if (xrefs.length) {
          const xBar = document.createElement("div");
          xBar.className = "verse-xrefs";
          const xLbl = document.createElement("span");
          xLbl.className = "verse-xrefs-label";
          xLbl.textContent = `${ref.ch}:${ref.v} →`;
          xBar.appendChild(xLbl);
          for (const xr of xrefs) {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "ref-chip verse-ref-chip";
            chip.textContent = xr.label;
            chip.addEventListener("click", () => {
              window.__openInBibleMode(xr.book, xr.chapter, xr.from, true);
            });
            xBar.appendChild(chip);
          }
          card.appendChild(xBar);
        }
      }

      concResultsList.appendChild(card);
    }
  }

  function selectConcordanceWord(word) {
    concActiveWord = word.toLowerCase();
    concActiveLetter = concActiveWord[0] ? concActiveWord[0].toUpperCase() : "ALL";
    concSelectedBookChip = "";
    if (concWordInput) concWordInput.value = concActiveWord;
    renderConcAzBar();
    renderConcLexiconBar();
    renderConcWordSidebar();
    renderConcordanceOccurrences();
    if (typeof window.innerWidth === "number" && window.innerWidth <= 900 && concWordBanner) {
      concWordBanner.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function openWordInConcordance(word) {
    if (!word) return;
    setViewMode("concordance");
    loadVerseData().then(() => {
      buildConcordanceIndex();
      selectConcordanceWord(word);
    }).catch(err => {
      if (concResultsList) concResultsList.textContent = err.message;
    });
  }
  window.__openWordInConcordance = openWordInConcordance;

  if (concWordBanner) {
    concWordBanner.addEventListener("click", ev => {
      const xrefLink = ev.target && ev.target.closest ? ev.target.closest(".table-xref-link") : null;
      if (xrefLink && xrefLink.dataset.refBook) {
        ev.stopPropagation();
        window.__openInBibleMode(
          xrefLink.dataset.refBook,
          Number(xrefLink.dataset.refChapter) || 1,
          Number(xrefLink.dataset.refFrom) || 1,
          true
        );
      }
    });
  }

  function initConcordanceIfNeeded() {
    populateConcBooksDropdown();
    renderConcAzBar();
    renderConcLexiconBar();
    if (concBuilt) {
      renderConcWordSidebar();
      renderConcordanceOccurrences();
      return;
    }
    if (concResultsList) {
      concResultsList.textContent = "Building exhaustive KJV concordance index across 31,102 verses…";
    }
    loadVerseData()
      .then(() => {
        buildConcordanceIndex();
        renderConcWordSidebar();
        renderConcordanceOccurrences();
      })
      .catch(err => {
        if (concResultsList) concResultsList.textContent = err.message;
      });
  }

  let concInputTimer = null;
  if (concWordInput) {
    concWordInput.addEventListener("input", () => {
      clearTimeout(concInputTimer);
      concInputTimer = setTimeout(() => {
        const val = concWordInput.value.trim().toLowerCase();
        if (val) {
          concActiveWord = val;
          concSelectedBookChip = "";
        }
        renderConcLexiconBar();
        renderConcWordSidebar();
        renderConcordanceOccurrences();
      }, 160);
    });
  }

  if (concSectionFilter) {
    concSectionFilter.addEventListener("change", () => {
      concSelectedBookChip = "";
      populateConcBooksDropdown();
      renderConcordanceOccurrences();
    });
  }
  if (concBookFilter) {
    concBookFilter.addEventListener("change", () => {
      concSelectedBookChip = concBookFilter.value;
      renderConcordanceOccurrences();
    });
  }
  if (concSortSelect) {
    concSortSelect.addEventListener("change", renderConcWordSidebar);
  }
  if (concLexiconGroupSelect) {
    concLexiconGroupSelect.addEventListener("change", renderConcLexiconBar);
  }
  [concPropheticOnly, concExactWord, concExcludeStopwords, concShowXrefs]
    .filter(Boolean)
    .forEach(box => {
      box.addEventListener("change", () => {
        renderConcWordSidebar();
        renderConcordanceOccurrences();
      });
    });

  if (concResetBtn) {
    concResetBtn.addEventListener("click", () => {
      if (concWordInput) concWordInput.value = "";
      if (concSectionFilter) concSectionFilter.value = "";
      populateConcBooksDropdown();
      if (concBookFilter) concBookFilter.value = "";
      if (concSortSelect) concSortSelect.value = "freq";
      if (concPropheticOnly) concPropheticOnly.checked = false;
      if (concExactWord) concExactWord.checked = true;
      if (concExcludeStopwords) concExcludeStopwords.checked = true;
      if (concShowXrefs) concShowXrefs.checked = true;
      concActiveLetter = "C";
      concActiveWord = "covenant";
      concSelectedBookChip = "";
      renderConcAzBar();
      renderConcLexiconBar();
      renderConcWordSidebar();
      renderConcordanceOccurrences();
    });
  }

  /*
   * Feature 1: Interactive Prophetic Timeline & Eschatology Map (12 Chronological Eras)
   */
  const PROPHETIC_TIMELINE_ERAS = [
    {
      id: "eden-patriarchs",
      num: 1,
      group: "ot-advent",
      title: "Eden & Patriarchal Covenants",
      anchors: "Gen 3:15 · Gen 9:11–16 · Gen 12:1–3 · Gen 22:18 · Gen 49:10",
      desc: "The Protoevangelium ('seed of the woman'), Noahic rainbow covenant, Abrahamic land & global blessing promises, and Judah's royal sceptre ('until Shiloh come').",
      match: r => r.book === "Genesis"
    },
    {
      id: "exodus-conquest",
      num: 2,
      group: "ot-advent",
      title: "Exodus, Sinai Law, Balaam's Star & Conquest",
      anchors: "Exod 12 · Lev 26 · Num 24:17 · Deut 18:15–19 · Deut 28–30",
      desc: "Passover redemption, Sinai national covenant blessings and exile/regathering warnings, Balaam's 'Star out of Jacob', and the Prophet like unto Moses.",
      match: r => ["Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth"].includes(r.book)
    },
    {
      id: "davidic-monarchy",
      num: 3,
      group: "ot-advent",
      title: "Davidic Throne, Temple & Messianic Psalms",
      anchors: "2 Sam 7:12–16 · 1 Chr 17 · Ps 2 · Ps 22 · Ps 110",
      desc: "God's sworn covenant with David for an everlasting throne and kingdom, Solomon's Temple prayers, and the royal/suffering Messianic Psalms.",
      match: r => ["1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Solomon"].includes(r.book)
    },
    {
      id: "exile-restoration",
      num: 4,
      group: "ot-advent",
      title: "Assyrian/Babylonian Exile & 70-Year Return",
      anchors: "Isa 13–14 · Isa 44:28–45:1 · Jer 25:11–12 · Jer 29:10 · Ezek 36–37",
      desc: "Prophecies of Israel and Judah's scattering, the 70-year Babylonian captivity, Cyrus named beforehand, dry bones revived, and the New Covenant promised.",
      match: r => ["Ezra", "Nehemiah", "Esther", "Lamentations", "Jeremiah", "Ezekiel", "Obadiah", "Nahum", "Habakkuk", "Zephaniah", "Haggai"].includes(r.book) && !/antichrist|millenni|gog|seventy weeks/i.test(r.prophecy + " " + r.fulfillment)
    },
    {
      id: "daniel-empires",
      num: 5,
      group: "ot-advent",
      title: "Four World Empires & Daniel's 70 Weeks",
      anchors: "Dan 2:31–45 · Dan 7:1–27 · Dan 8 · Dan 9:24–27 · Dan 11–12",
      desc: "Babylon, Medo-Persia, Greece, and Rome; the Son of Man receiving an everlasting dominion; and the 70 Weeks decreeing Messiah the Prince.",
      match: r => r.book === "Daniel"
    },
    {
      id: "first-advent",
      num: 6,
      group: "ot-advent",
      title: "First Advent: Messiah's Birth, Cross & Resurrection",
      anchors: "Isa 7:14 · Isa 53 · Mic 5:2 · Zech 9:9 · Zech 12:10 · Matt 1–28",
      desc: "Virgin birth in Bethlehem, Galilean ministry, triumphal entry, betrayal for 30 pieces of silver, pierced hands and feet, resurrection, and ascension.",
      match: r => r.category === "Fulfilled" && /messiah|christ|jesus|virgin|bethlehem|crucif|resurrect|cross|pierc|passion|pentecost|baptist|apostle/i.test(r.prophecy + " " + r.fulfillment)
    },
    {
      id: "church-age-apostasy",
      num: 7,
      group: "eschatology",
      title: "Church Age, 70 AD Temple Fall & Latter-Day Apostasy",
      anchors: "Matt 24:1–14 · Luke 21:20–24 · Acts 1:8 · 2 Thess 2:3 · 1 Tim 4:1 · Rev 2–3",
      desc: "Gospel witness to all nations, Jerusalem trodden down of the Gentiles, the Seven Churches of Asia, and the predicted falling away before the Day of the LORD.",
      match: r => ["Acts", "Romans", "1 Corinthians", "2 Corinthians", "Galatians", "Ephesians", "Philippians", "Colossians", "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James", "1 Peter", "2 Peter", "1 John", "2 John", "3 John", "Jude"].includes(r.book) || (r.book === "Revelation" && r.chapter <= 3)
    },
    {
      id: "rapture-seals",
      num: 8,
      group: "eschatology",
      title: "Rapture, Heavenly Throne & The Seven Seals",
      anchors: "John 14:2–3 · 1 Cor 15:51–52 · 1 Thess 4:16–17 · Rev 4–7",
      desc: "Believers caught up to meet the Lord in the air, the Lamb opening the Seven-Sealed Scroll, the Four Horsemen, martyred souls under the altar, and the 144,000 sealed.",
      match: r => r.book === "1 Thessalonians" || (r.book === "Revelation" && r.chapter >= 4 && r.chapter <= 7) || /caught up|rapture|144,000|four horsemen|seven seals|sixth seal/i.test(r.prophecy + " " + r.fulfillment)
    },
    {
      id: "trumpets-antichrist",
      num: 9,
      group: "eschatology",
      title: "Seven Trumpets, Two Witnesses, Antichrist & 666",
      anchors: "2 Thess 2:3–10 · Matt 24:15–22 · Rev 8–14",
      desc: "The Seven Trumpet judgments, the Two Witnesses in Jerusalem, Satan cast down, the Beast out of the sea, False Prophet, Mark of the Beast (666), and Abomination of Desolation.",
      match: r => r.book === "2 Thessalonians" || (r.book === "Revelation" && r.chapter >= 8 && r.chapter <= 14) || /antichrist|abomination of desolation|man of sin|two witnesses|666|mark of the beast|little horn/i.test(r.prophecy + " " + r.fulfillment)
    },
    {
      id: "vials-babylon",
      num: 10,
      group: "eschatology",
      title: "Seven Vials of Wrath & Fall of Mystery Babylon",
      anchors: "Isa 24 · Jer 50–51 · Rev 15–18",
      desc: "The Seven Golden Vials (Bowls) of the wrath of God, drying of the Euphrates for the kings of the east, and the sudden judgment of Mystery Babylon the Great.",
      match: r => (r.book === "Revelation" && r.chapter >= 15 && r.chapter <= 18) || /vial|vials|mystery babylon|harlot|seven last plagues/i.test(r.prophecy + " " + r.fulfillment)
    },
    {
      id: "second-coming-millennium",
      num: 11,
      group: "eschatology",
      title: "Second Coming, Armageddon & 1,000-Year Millennium",
      anchors: "Isa 2:2–4 · Isa 11 · Ezek 38–48 · Zech 14 · Matt 24:29–31 · Rev 19–20",
      desc: "Marriage Supper of the Lamb, Christ returning on a white horse to defeat the Beast at Armageddon, feet standing on the Mount of Olives, Satan bound 1,000 years, and the Millennial reign.",
      match: r => (r.book === "Revelation" && (r.chapter === 19 || r.chapter === 20)) || ["Zechariah", "Joel", "Zephaniah", "Hosea", "Amos", "Micah", "Malachi"].includes(r.book) || /armageddon|thousand years|millenni|mount of olives|second coming|gog/i.test(r.prophecy + " " + r.fulfillment)
    },
    {
      id: "eternal-state",
      num: 12,
      group: "eschatology",
      title: "Great White Throne, New Heaven, New Earth & New Jerusalem",
      anchors: "Isa 65:17 · Isa 66:22 · 2 Pet 3:10–13 · Rev 20:11–15 · Rev 21–22",
      desc: "Final judgment of the dead, death and hell cast into the lake of fire, New Heaven and New Earth, New Jerusalem descending, River & Tree of Life, and eternal reign.",
      match: r => (r.book === "Revelation" && r.chapter >= 21) || /new heaven|new earth|new jerusalem|tree of life|lake of fire|white throne/i.test(r.prophecy + " " + r.fulfillment)
    }
  ];

  let activeTimelineEraId = "rapture-seals";
  const timelineSearchInput = document.getElementById("timelineSearchInput");
  const timelineGroupSelect = document.getElementById("timelineGroupSelect");
  const timelineStatusSelect = document.getElementById("timelineStatusSelect");
  const timelineResetBtn = document.getElementById("timelineResetBtn");
  const timelineEraGrid = document.getElementById("timelineEraGrid");
  const timelineEraBanner = document.getElementById("timelineEraBanner");
  const timelineEventsBody = document.getElementById("timelineEventsBody");

  function getTimelineEraRows(era, query, statusFilter) {
    const q = (query || "").trim().toLowerCase();
    const results = [];
    for (const r of data) {
      if (r.category === "No explicit prophecy") continue;
      if (!era.match(r)) continue;
      if (statusFilter) {
        if (statusFilter === "Partial") {
          if (r.category !== "Ongoing" && r.category !== "Partial / ongoing") continue;
        } else if (r.category !== statusFilter) {
          continue;
        }
      }
      if (q) {
        const hay = `${r.book} ${r.chapter} ${r.passage} ${r.prophecy} ${r.category} ${r.status} ${r.fulfillment}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      results.push(r);
    }
    return results;
  }

  function renderTimelineMode(showAllInEra) {
    if (!timelineEraGrid || !timelineEventsBody) return;
    const groupFilter = (timelineGroupSelect && timelineGroupSelect.value) ? timelineGroupSelect.value : "all";
    const statusFilter = (timelineStatusSelect && timelineStatusSelect.value) ? timelineStatusSelect.value : "";
    const query = timelineSearchInput ? timelineSearchInput.value : "";

    const visibleEras = PROPHETIC_TIMELINE_ERAS.filter(
      e => groupFilter === "all" || e.group === groupFilter
    );
    if (!visibleEras.some(e => e.id === activeTimelineEraId) && visibleEras.length) {
      activeTimelineEraId = visibleEras[0].id;
    }

    timelineEraGrid.innerHTML = "";
    for (const era of visibleEras) {
      const rows = getTimelineEraRows(era, query, statusFilter);
      let fulfilled = 0, future = 0, ongoing = 0;
      for (const r of rows) {
        if (r.category === "Fulfilled") fulfilled++;
        else if (r.category === "Future") future++;
        else ongoing++;
      }
      const card = document.createElement("div");
      card.className =
        "timeline-era-card" +
        (era.group === "eschatology" ? " era-endtimes" : "") +
        (era.id === activeTimelineEraId ? " active" : "");
      card.innerHTML =
        `<div class="timeline-era-head">` +
          `<span>Era ${era.num}: ${escapeHTML(era.title)}</span>` +
          `<span class="badge ${era.group === "eschatology" ? "future" : "fulfilled"}">${rows.length}</span>` +
        `</div>` +
        `<div class="timeline-era-anchors">${escapeHTML(era.anchors)}</div>` +
        `<div class="timeline-era-desc">${escapeHTML(era.desc)}</div>` +
        `<div class="timeline-era-counts">` +
          `<span class="badge fulfilled">Fulfilled: ${fulfilled}</span>` +
          `<span class="badge future">Future: ${future}</span>` +
          `<span class="badge partial">Ongoing/Other: ${ongoing}</span>` +
        `</div>`;
      card.addEventListener("click", () => {
        activeTimelineEraId = era.id;
        renderTimelineMode(false);
      });
      timelineEraGrid.appendChild(card);
    }

    const activeEra = PROPHETIC_TIMELINE_ERAS.find(e => e.id === activeTimelineEraId) || visibleEras[0];
    if (!activeEra) return;
    const eraRows = getTimelineEraRows(activeEra, query, statusFilter);

    if (timelineEraBanner) {
      timelineEraBanner.innerHTML =
        `<div>` +
          `<span class="bible-chapter-title">🕰️ Era ${activeEra.num}: ${escapeHTML(activeEra.title)}</span>` +
          `<span class="bible-chapter-sub">${eraRows.length.toLocaleString()} Prophetic Passages · Key Anchors: ${escapeHTML(activeEra.anchors)}</span>` +
        `</div>`;
    }

    timelineEventsBody.innerHTML = "";
    if (!eraRows.length) {
      const empty = document.createElement("p");
      empty.className = "verse-note";
      empty.textContent = "No prophetic entries in this era match the current search/status filter.";
      timelineEventsBody.appendChild(empty);
      return;
    }

    const limit = showAllInEra ? eraRows.length : 120;
    if (eraRows.length > limit) {
      const bar = document.createElement("div");
      bar.style.marginBottom = "10px";
      bar.style.display = "flex";
      bar.style.alignItems = "center";
      bar.style.gap = "10px";
      bar.style.fontSize = "12.5px";
      bar.style.color = "var(--gray)";
      const lbl = document.createElement("span");
      lbl.textContent = `Showing first ${limit} of ${eraRows.length} prophecies in Era ${activeEra.num}:`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-btn";
      btn.textContent = `Show All ${eraRows.length} Prophecies`;
      btn.addEventListener("click", () => renderTimelineMode(true));
      bar.appendChild(lbl);
      bar.appendChild(btn);
      timelineEventsBody.appendChild(bar);
    }

    for (const r of eraRows.slice(0, limit)) {
      const item = document.createElement("div");
      item.className = "timeline-event-card";
      const spans = parsePassage(r.book, r.chapter, r.passage);
      const firstVerse = spans.length ? spans[0].from : 1;

      const head = document.createElement("div");
      head.className = "timeline-event-head";
      const leftHead = document.createElement("div");
      leftHead.style.display = "flex";
      leftHead.style.alignItems = "center";
      leftHead.style.gap = "8px";
      leftHead.style.flexWrap = "wrap";
      const refTitle = document.createElement("strong");
      refTitle.style.color = "var(--blue)";
      refTitle.style.fontSize = "14px";
      refTitle.style.cursor = "pointer";
      refTitle.style.textDecoration = "underline dotted";
      refTitle.title = `Open ${r.book} ${r.passage} in Bible Mode`;
      refTitle.textContent = `${r.book} ${r.passage} ↗`;
      refTitle.addEventListener("click", () => {
        window.__openInBibleMode(r.book, r.chapter, firstVerse, true);
      });
      leftHead.appendChild(refTitle);
      const catBadge = document.createElement("span");
      catBadge.className = "badge " + badgeClass(r.category);
      catBadge.textContent = r.category;
      leftHead.appendChild(catBadge);
      const statSpan = document.createElement("span");
      statSpan.style.fontSize = "12.5px";
      statSpan.style.color = "var(--gray)";
      statSpan.textContent = r.status;
      leftHead.appendChild(statSpan);
      head.appendChild(leftHead);

      const actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "6px";
      const readBibleBtn = document.createElement("button");
      readBibleBtn.type = "button";
      readBibleBtn.className = "preset-btn";
      readBibleBtn.textContent = "📖 Read in Bible Mode";
      readBibleBtn.addEventListener("click", () => {
        window.__openInBibleMode(r.book, r.chapter, firstVerse, true);
      });
      actions.appendChild(readBibleBtn);
      const findBtn = document.createElement("button");
      findBtn.type = "button";
      findBtn.className = "preset-btn";
      findBtn.textContent = "📋 Find in Tracker";
      findBtn.dataset.findInTracker = "1";
      findBtn.addEventListener("click", () => jumpToTrackerForRow(r));
      actions.appendChild(findBtn);
      head.appendChild(actions);
      item.appendChild(head);

      const propDiv = document.createElement("div");
      propDiv.style.marginBottom = "6px";
      propDiv.innerHTML = `<strong>Prophecy / Promise:</strong> ${escapeHTML(r.prophecy)}`;
      item.appendChild(propDiv);

      const fulDiv = document.createElement("div");
      fulDiv.style.fontSize = "13px";
      fulDiv.innerHTML = formatFulfillmentCell(r.fulfillment);
      item.appendChild(fulDiv);

      timelineEventsBody.appendChild(item);
    }
  }

  if (timelineSearchInput) {
    timelineSearchInput.addEventListener("input", () => renderTimelineMode(false));
  }
  if (timelineGroupSelect) {
    timelineGroupSelect.addEventListener("change", () => renderTimelineMode(false));
  }
  if (timelineStatusSelect) {
    timelineStatusSelect.addEventListener("change", () => renderTimelineMode(false));
  }
  if (timelineResetBtn) {
    timelineResetBtn.addEventListener("click", () => {
      if (timelineSearchInput) timelineSearchInput.value = "";
      if (timelineGroupSelect) timelineGroupSelect.value = "all";
      if (timelineStatusSelect) timelineStatusSelect.value = "";
      activeTimelineEraId = "rapture-seals";
      renderTimelineMode(false);
    });
  }
  if (timelineEventsBody) {
    timelineEventsBody.addEventListener("click", ev => {
      const concEl = ev.target && ev.target.closest ? ev.target.closest(".table-conc-word") : null;
      if (concEl && concEl.dataset.concWord) {
        ev.preventDefault();
        openWordInConcordance(concEl.dataset.concWord);
        return;
      }
      const refEl = ev.target && ev.target.closest
        ? ev.target.closest(".table-xref-link, a.ref-link")
        : null;
      if (refEl && refEl.dataset.refBook) {
        ev.preventDefault();
        window.__openInBibleMode(
          refEl.dataset.refBook,
          Number(refEl.dataset.refChapter) || 1,
          Number(refEl.dataset.refFrom) || 1,
          true
        );
      }
    });
  }

  /*
   * Feature 2: Side-by-Side OT Prediction <-> NT Fulfillment Harmony
   */
  const LANDMARK_HARMONIES = [
    { theme: "birth", title: "Seed of the Woman Crushes the Serpent", cat: "Partial / ongoing", ot: { book: "Genesis", ch: 3, from: 15, to: 15, label: "Genesis 3:15" }, nt: { book: "Galatians", ch: 4, from: 4, to: 5, label: "Galatians 4:4–5 (cf. Rev 12:9, Rom 16:20)" }, note: "The Protoevangelium promises that the woman's Seed will bruise the serpent's head while His heel is bruised—fulfilled at the Cross and consummated at Satan's final defeat." },
    { theme: "birth", title: "All Nations Blessed in Abraham's Seed", cat: "Fulfilled", ot: { book: "Genesis", ch: 22, from: 18, to: 18, label: "Genesis 22:18" }, nt: { book: "Galatians", ch: 3, from: 16, to: 16, label: "Galatians 3:16 (cf. Acts 3:25)" }, note: "Paul explicitly identifies the singular 'seed' promised to Abraham as Christ, through whom the gospel blessing reaches all nations." },
    { theme: "birth", title: "The Royal Sceptre of Judah & Shiloh", cat: "Fulfilled", ot: { book: "Genesis", ch: 49, from: 10, to: 10, label: "Genesis 49:10" }, nt: { book: "Revelation", ch: 5, from: 5, to: 5, label: "Revelation 5:5 (cf. Heb 7:14)" }, note: "The tribe of Judah holds the royal sceptre until Shiloh comes; Jesus is hailed as 'the Lion of the tribe of Juda, the Root of David'." },
    { theme: "birth", title: "A Prophet Like Unto Moses", cat: "Fulfilled", ot: { book: "Deuteronomy", ch: 18, from: 15, to: 18, label: "Deuteronomy 18:15, 18" }, nt: { book: "Acts", ch: 3, from: 22, to: 23, label: "Acts 3:22–23" }, note: "Peter cites Moses' promise in Solomon's porch as directly fulfilled in Jesus Christ." },
    { theme: "birth", title: "David's Eternal Throne & Son", cat: "Fulfilled", ot: { book: "2 Samuel", ch: 7, from: 12, to: 16, label: "2 Samuel 7:12–16" }, nt: { book: "Luke", ch: 1, from: 32, to: 33, label: "Luke 1:32–33" }, note: "Gabriel announces to Mary that the Lord God shall give unto Jesus 'the throne of his father David: And he shall reign over the house of Jacob for ever'." },
    { theme: "birth", title: "Virgin Conception of Immanuel", cat: "Fulfilled", ot: { book: "Isaiah", ch: 7, from: 14, to: 14, label: "Isaiah 7:14" }, nt: { book: "Matthew", ch: 1, from: 22, to: 23, label: "Matthew 1:22–23" }, note: "Matthew records the virgin conception of Jesus as the direct fulfillment of Isaiah's Immanuel sign ('God with us')." },
    { theme: "birth", title: "Child Born, Mighty God, Prince of Peace", cat: "Partial / ongoing", ot: { book: "Isaiah", ch: 9, from: 6, to: 7, label: "Isaiah 9:6–7" }, nt: { book: "Luke", ch: 2, from: 11, to: 14, label: "Luke 2:11–14" }, note: "The birth of the Messianic Child in the city of David inaugurates His reign of peace, which will increase without end upon David's throne." },
    { theme: "birth", title: "Great Light in Galilee of the Nations", cat: "Fulfilled", ot: { book: "Isaiah", ch: 9, from: 1, to: 2, label: "Isaiah 9:1–2" }, nt: { book: "Matthew", ch: 4, from: 14, to: 16, label: "Matthew 4:14–16" }, note: "Jesus' Galilean ministry in Capernaum by the sea fulfills Isaiah's oracle of light dawning upon Zebulun and Naphtali." },
    { theme: "birth", title: "Born in Bethlehem Ephratah", cat: "Fulfilled", ot: { book: "Micah", ch: 5, from: 2, to: 2, label: "Micah 5:2" }, nt: { book: "Matthew", ch: 2, from: 4, to: 6, label: "Matthew 2:4–6" }, note: "The chief priests and scribes cite Micah 5:2 to Herod as the predicted birthplace of the Ruler whose goings forth have been from everlasting." },
    { theme: "birth", title: "Voice Crying in the Wilderness", cat: "Fulfilled", ot: { book: "Isaiah", ch: 40, from: 3, to: 3, label: "Isaiah 40:3 (cf. Mal 3:1)" }, nt: { book: "Matthew", ch: 3, from: 1, to: 3, label: "Matthew 3:1–3" }, note: "John the Baptist prepares the way of the LORD in the wilderness of Judaea." },
    { theme: "birth", title: "Anointed to Preach Good Tidings", cat: "Fulfilled", ot: { book: "Isaiah", ch: 61, from: 1, to: 2, label: "Isaiah 61:1–2a" }, nt: { book: "Luke", ch: 4, from: 17, to: 21, label: "Luke 4:17–21" }, note: "In the synagogue at Nazareth, Jesus reads Isaiah 61:1–2a, stops before 'the day of vengeance', and declares: 'This day is this scripture fulfilled in your ears.'" },
    { theme: "birth", title: "Triumphal Entry on a Colt", cat: "Fulfilled", ot: { book: "Zechariah", ch: 9, from: 9, to: 9, label: "Zechariah 9:9" }, nt: { book: "Matthew", ch: 21, from: 4, to: 5, label: "Matthew 21:4–5 (cf. John 12:14–15)" }, note: "Zion's King comes lowly and riding upon an ass, and upon a colt the foal of an ass." },
    { theme: "passion", title: "Betrayed for Thirty Pieces of Silver", cat: "Fulfilled", ot: { book: "Zechariah", ch: 11, from: 12, to: 13, label: "Zechariah 11:12–13" }, nt: { book: "Matthew", ch: 27, from: 9, to: 10, label: "Matthew 27:9–10 (cf. Matt 26:15)" }, note: "Thirty pieces of silver weighed for the Shepherd's price and cast to the potter in the house of the LORD." },
    { theme: "passion", title: "Hands & Feet Pierced; Garments Parted by Lot", cat: "Fulfilled", ot: { book: "Psalms", ch: 22, from: 16, to: 18, label: "Psalms 22:16–18" }, nt: { book: "John", ch: 19, from: 23, to: 24, label: "John 19:23–24 (cf. Matt 27:35)" }, note: "Roman soldiers part Jesus' garments and cast lots for His seamless vesture at the crucifixion." },
    { theme: "passion", title: "Wounded for Our Transgressions (Suffering Servant)", cat: "Fulfilled", ot: { book: "Isaiah", ch: 53, from: 4, to: 7, label: "Isaiah 53:4–7" }, nt: { book: "1 Peter", ch: 2, from: 22, to: 25, label: "1 Peter 2:22–25 (cf. Acts 8:32–35)" }, note: "The Suffering Servant bears our griefs, is led as a lamb to the slaughter, and heals us by His stripes." },
    { theme: "passion", title: "Holy One Shall Not See Corruption (Resurrection)", cat: "Fulfilled", ot: { book: "Psalms", ch: 16, from: 10, to: 10, label: "Psalms 16:10" }, nt: { book: "Acts", ch: 2, from: 27, to: 32, label: "Acts 2:27–32 (cf. Acts 13:35–37)" }, note: "Peter and Paul demonstrate that David died and saw corruption, so Psalm 16:10 foresaw the bodily resurrection of the Christ." },
    { theme: "passion", title: "Seated at God's Right Hand & Priest After Melchizedek", cat: "Fulfilled", ot: { book: "Psalms", ch: 110, from: 1, to: 4, label: "Psalms 110:1, 4" }, nt: { book: "Hebrews", ch: 1, from: 13, to: 13, label: "Hebrews 1:13 (cf. Heb 5:6, 7:17)" }, note: "The most frequently cited OT chapter in the NT: Christ exalted to the Father's right hand as eternal King-Priest." },
    { theme: "covenant", title: "The New Covenant Written on the Heart", cat: "Partial / ongoing", ot: { book: "Jeremiah", ch: 31, from: 31, to: 34, label: "Jeremiah 31:31–34" }, nt: { book: "Hebrews", ch: 8, from: 8, to: 12, label: "Hebrews 8:8–12 (cf. Luke 22:20)" }, note: "Inaugurated in Christ's blood at the Last Supper and expounded in Hebrews 8 & 10; national consummation with Israel remains future (Rom 11:26–27)." },
    { theme: "covenant", title: "Outpouring of the Spirit Upon All Flesh", cat: "Partial / ongoing", ot: { book: "Joel", ch: 2, from: 28, to: 32, label: "Joel 2:28–32" }, nt: { book: "Acts", ch: 2, from: 16, to: 21, label: "Acts 2:16–21" }, note: "Peter identifies Pentecost as the outpouring foretold by Joel, while the cosmic sun/moon signs precede the great and notable Day of the Lord." },
    { theme: "eschatology", title: "Abomination of Desolation & Great Tribulation", cat: "Future", ot: { book: "Daniel", ch: 9, from: 27, to: 27, label: "Daniel 9:27 (cf. Dan 11:31, 12:11)" }, nt: { book: "Matthew", ch: 24, from: 15, to: 21, label: "Matthew 24:15, 21 (cf. 2 Thess 2:4)" }, note: "Jesus points readers directly to 'the abomination of desolation, spoken of by Daniel the prophet, stand in the holy place'." },
    { theme: "eschatology", title: "Son of Man Coming in the Clouds of Heaven", cat: "Future", ot: { book: "Daniel", ch: 7, from: 13, to: 14, label: "Daniel 7:13–14" }, nt: { book: "Matthew", ch: 24, from: 30, to: 30, label: "Matthew 24:30 (cf. Rev 1:7, 11:15)" }, note: "The Son of Man comes with the clouds of heaven in power and great glory to receive an everlasting dominion over all nations." },
    { theme: "eschatology", title: "They Shall Look Upon Me Whom They Have Pierced", cat: "Future", ot: { book: "Zechariah", ch: 12, from: 10, to: 10, label: "Zechariah 12:10" }, nt: { book: "Revelation", ch: 1, from: 7, to: 7, label: "Revelation 1:7 (cf. John 19:37)" }, note: "Pierced at Calvary (John 19:37) and beheld by every eye and all kindreds of the earth at His visible return (Rev 1:7)." },
    { theme: "eschatology", title: "Return to the Mount of Olives", cat: "Future", ot: { book: "Zechariah", ch: 14, from: 4, to: 4, label: "Zechariah 14:4" }, nt: { book: "Acts", ch: 1, from: 11, to: 12, label: "Acts 1:11–12" }, note: "Jesus ascends from the Mount of Olives and the angels promise He 'shall so come in like manner', where His feet shall stand in that day." },
    { theme: "eschatology", title: "Death Swallowed Up in Victory (Rapture & Resurrection)", cat: "Future", ot: { book: "Isaiah", ch: 25, from: 8, to: 8, label: "Isaiah 25:8 (cf. Hos 13:14)" }, nt: { book: "1 Corinthians", ch: 15, from: 51, to: 55, label: "1 Corinthians 15:51–55" }, note: "At the last trump, when this mortal puts on immortality, then shall be brought to pass the saying: 'Death is swallowed up in victory.'" },
    { theme: "eschatology", title: "New Heavens & New Earth", cat: "Future", ot: { book: "Isaiah", ch: 65, from: 17, to: 17, label: "Isaiah 65:17 (cf. Isa 66:22)" }, nt: { book: "Revelation", ch: 21, from: 1, to: 4, label: "Revelation 21:1–4 (cf. 2 Pet 3:13)" }, note: "God creates new heavens and a new earth where former troubles are forgotten and He wipes away all tears from their eyes." }
  ];

  const harmonySearchInput = document.getElementById("harmonySearchInput");
  const harmonyDatasetSelect = document.getElementById("harmonyDatasetSelect");
  const harmonyThemeSelect = document.getElementById("harmonyThemeSelect");
  const harmonyResetBtn = document.getElementById("harmonyResetBtn");
  const harmonyBanner = document.getElementById("harmonyBanner");
  const harmonyListBody = document.getElementById("harmonyListBody");

  function getPassageVerseTextString(book, ch, fromV, toV) {
    if (!verseData || !verseData[book] || !verseData[book][String(ch)]) {
      return "";
    }
    const list = verseData[book][String(ch)];
    const start = Number(fromV) || 1;
    const end = Math.min(Number(toV) || start, start + 5);
    const parts = [];
    for (const pair of list) {
      if (pair[0] >= start && pair[0] <= end) {
        parts.push(`[${ch}:${pair[0]}] ${pair[1]}`);
      }
    }
    return parts.join(" ");
  }

  function buildDynamicOtNtHarmonies() {
    const ntSet = new Set(CANON_SECTIONS.NT);
    const items = [];
    for (const r of data) {
      if (r.category === "No explicit prophecy" || ntSet.has(r.book)) continue;
      const refs = referencesIn(r.fulfillment, r.chapter).filter(ref => ntSet.has(ref.book));
      if (!refs.length) continue;
      const otSpans = parsePassage(r.book, r.chapter, r.passage);
      const otFirst = otSpans.length ? otSpans[0] : { chapter: r.chapter, from: 1, to: 1 };
      const ntRef = refs[0];
      const textLower = (r.prophecy + " " + r.fulfillment).toLowerCase();
      let theme = "covenant";
      if (/tribulation|antichrist|beast|second coming|clouds|millenni|new heaven|olives|day of the lord|wrath/i.test(textLower)) {
        theme = "eschatology";
      } else if (/crucif|pierc|cross|blood|slaughter|suffering|resurrect|grave|betray/i.test(textLower)) {
        theme = "passion";
      } else if (/virgin|bethlehem|galilee|born|branch|david|sceptre|king|anointed/i.test(textLower)) {
        theme = "birth";
      }
      const idx = r.fulfillment.indexOf(" Cross-references: ");
      const note = idx === -1 ? r.fulfillment : r.fulfillment.slice(0, idx);
      items.push({
        theme,
        title: r.prophecy,
        cat: r.category,
        ot: { book: r.book, ch: otFirst.chapter, from: otFirst.from, to: otFirst.to, label: `${r.book} ${r.passage}` },
        nt: {
          book: ntRef.book,
          ch: ntRef.chapter,
          from: ntRef.from,
          to: ntRef.to,
          label: refs.slice(0, 3).map(x => x.label).join(", ")
        },
        note
      });
    }
    return items;
  }

  function renderHarmonyMode(showAll) {
    if (!harmonyListBody) return;
    harmonyListBody.textContent = "Loading KJV Old & New Testament harmony texts…";
    loadVerseData()
      .then(() => {
        const datasetMode = (harmonyDatasetSelect && harmonyDatasetSelect.value) ? harmonyDatasetSelect.value : "landmarks";
        const themeFilter = (harmonyThemeSelect && harmonyThemeSelect.value) ? harmonyThemeSelect.value : "all";
        const q = harmonySearchInput ? harmonySearchInput.value.trim().toLowerCase() : "";

        const source = datasetMode === "all-ot-nt" ? buildDynamicOtNtHarmonies() : LANDMARK_HARMONIES;
        const filtered = source.filter(item => {
          if (themeFilter !== "all" && item.theme !== themeFilter) return false;
          if (q) {
            const hay = `${item.title} ${item.ot.label} ${item.nt.label} ${item.note} ${item.cat}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        if (harmonyBanner) {
          harmonyBanner.innerHTML =
            `<div>` +
              `<span class="bible-chapter-title">🔗 OT Prediction ↔ NT Fulfillment Harmony</span>` +
              `<span class="bible-chapter-sub">${filtered.length.toLocaleString()} Side-by-Side Prophetic Harmonies with Full KJV Verse Text</span>` +
            `</div>`;
        }

        harmonyListBody.innerHTML = "";
        if (!filtered.length) {
          const empty = document.createElement("p");
          empty.className = "verse-note";
          empty.textContent = "No OT↔NT harmonies match the current search and theme filter.";
          harmonyListBody.appendChild(empty);
          return;
        }

        const limit = showAll ? filtered.length : 80;
        if (filtered.length > limit) {
          const bar = document.createElement("div");
          bar.style.marginBottom = "10px";
          bar.style.display = "flex";
          bar.style.alignItems = "center";
          bar.style.gap = "10px";
          bar.style.fontSize = "12.5px";
          bar.style.color = "var(--gray)";
          const lbl = document.createElement("span");
          lbl.textContent = `Showing first ${limit} of ${filtered.length} OT↔NT harmonies:`;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "preset-btn";
          btn.textContent = `Show All ${filtered.length} Harmonies`;
          btn.addEventListener("click", () => renderHarmonyMode(true));
          bar.appendChild(lbl);
          bar.appendChild(btn);
          harmonyListBody.appendChild(bar);
        }

        for (const item of filtered.slice(0, limit)) {
          const card = document.createElement("div");
          card.className = "harmony-card";

          const head = document.createElement("div");
          head.className = "harmony-card-head";
          head.innerHTML =
            `<span>${escapeHTML(item.title)}</span>` +
            `<span class="badge ${badgeClass(item.cat)}">${escapeHTML(item.cat)}</span>`;
          card.appendChild(head);

          const cols = document.createElement("div");
          cols.className = "harmony-columns";

          // OT Pane
          const otPane = document.createElement("div");
          otPane.className = "harmony-pane harmony-pane-ot";
          const otLabel = document.createElement("div");
          otLabel.className = "harmony-pane-label";
          otLabel.innerHTML = `<span>📜 Old Testament Prediction</span>`;
          const otRef = document.createElement("span");
          otRef.className = "harmony-pane-ref";
          otRef.textContent = item.ot.label + " ↗";
          otRef.title = "Open OT passage in Bible Mode";
          otRef.addEventListener("click", () => {
            window.__openInBibleMode(item.ot.book, item.ot.ch, item.ot.from, true);
          });
          const otBox = document.createElement("div");
          otBox.className = "harmony-verse-box";
          otBox.textContent =
            getPassageVerseTextString(item.ot.book, item.ot.ch, item.ot.from, item.ot.to) ||
            `${item.ot.label}`;
          otPane.appendChild(otLabel);
          otPane.appendChild(otRef);
          otPane.appendChild(otBox);

          // NT Pane
          const ntPane = document.createElement("div");
          ntPane.className = "harmony-pane harmony-pane-nt";
          const ntLabel = document.createElement("div");
          ntLabel.className = "harmony-pane-label";
          ntLabel.innerHTML = `<span>✝️ New Testament Fulfillment / Parallel</span>`;
          const ntRef = document.createElement("span");
          ntRef.className = "harmony-pane-ref";
          ntRef.textContent = item.nt.label + " ↗";
          ntRef.title = "Open NT passage in Bible Mode";
          ntRef.addEventListener("click", () => {
            window.__openInBibleMode(item.nt.book, item.nt.ch, item.nt.from, true);
          });
          const ntBox = document.createElement("div");
          ntBox.className = "harmony-verse-box";
          ntBox.textContent =
            getPassageVerseTextString(item.nt.book, item.nt.ch, item.nt.from, item.nt.to) ||
            `${item.nt.label}`;
          ntPane.appendChild(ntLabel);
          ntPane.appendChild(ntRef);
          ntPane.appendChild(ntBox);

          cols.appendChild(otPane);
          cols.appendChild(ntPane);
          card.appendChild(cols);

          const foot = document.createElement("div");
          foot.className = "harmony-card-foot";
          foot.innerHTML =
            `<strong>Harmony Note:</strong> ` +
            (typeof window.__linkifyReferencesHtml === "function"
              ? window.__linkifyReferencesHtml(item.note)
              : escapeHTML(item.note));
          card.appendChild(foot);

          harmonyListBody.appendChild(card);
        }
      })
      .catch(err => {
        harmonyListBody.textContent = err.message;
      });
  }

  if (harmonyListBody) {
    harmonyListBody.addEventListener("click", ev => {
      const xrefLink = ev.target && ev.target.closest ? ev.target.closest(".table-xref-link") : null;
      if (xrefLink && xrefLink.dataset.refBook) {
        ev.stopPropagation();
        window.__openInBibleMode(
          xrefLink.dataset.refBook,
          Number(xrefLink.dataset.refChapter) || 1,
          Number(xrefLink.dataset.refFrom) || 1,
          true
        );
      }
    });
  }

  if (harmonySearchInput) {
    harmonySearchInput.addEventListener("input", () => renderHarmonyMode(false));
  }
  if (harmonyDatasetSelect) {
    harmonyDatasetSelect.addEventListener("change", () => renderHarmonyMode(false));
  }
  if (harmonyThemeSelect) {
    harmonyThemeSelect.addEventListener("change", () => renderHarmonyMode(false));
  }
  if (harmonyResetBtn) {
    harmonyResetBtn.addEventListener("click", () => {
      if (harmonySearchInput) harmonySearchInput.value = "";
      if (harmonyDatasetSelect) harmonyDatasetSelect.value = "landmarks";
      if (harmonyThemeSelect) harmonyThemeSelect.value = "all";
      renderHarmonyMode(false);
    });
  }

  /*
   * 4-View Eschatology & Apocalyptic Interpretive Comparison Guide
   * (Futurist · Preterist · Historicist · Idealist)
   */
  const ESCHATOLOGY_TRADITIONS = [
    {
      key: "futurist",
      badge: "🔮 Futurist",
      title: "Futurist View (Premillennial / End-Times)",
      summary: "Reads Daniel's 70th Week, the Great Tribulation, the personal Antichrist/Beast, Revelation 6–19, and the 1,000-Year Millennium (Rev 20) as literal end-time events preceding the Eternal State."
    },
    {
      key: "preterist",
      badge: "🏛️ Preterist",
      title: "Preterist View (Partial / 1st-Century AD 70 & Rome)",
      summary: "Sees Daniel, the Olivet Discourse (Matt 24), and much of Revelation 4–19 fulfilled in the AD 70 destruction of Jerusalem and the Roman Empire, while affirming Christ's future bodily return and final resurrection."
    },
    {
      key: "historicist",
      badge: "📜 Historicist",
      title: "Historicist View (Continuous Church-Age Panorama)",
      summary: "Views Daniel and Revelation as a chronological prophetic history unfolding across the entire Church Age—from pagan Rome through medieval Christendom, the Reformation, and culminating in the Second Advent."
    },
    {
      key: "idealist",
      badge: "🕊️ Idealist",
      title: "Idealist / Spiritual View (Timeless Cosmic Conflict)",
      summary: "Interprets apocalyptic visions as recurring theological patterns of the spiritual warfare between Christ's Church and Satanic world systems throughout the inter-advent age until Christ's final triumph."
    }
  ];

  const ESCHATOLOGY_COMPARISONS = [
    {
      topic: "daniel",
      title: "1. Nebuchadnezzar's Image & the Stone Cut Without Hands",
      ref: { book: "Daniel", ch: 2, from: 31, to: 45, label: "Daniel 2:31–45" },
      cat: "Partial / ongoing",
      futurist: "Gold = Babylon; Silver = Medo-Persia; Brass = Greece; Iron = Rome; Ten Toes of iron/clay = a future revived end-time ten-king coalition (cf. Rev 17:12) shattered instantaneously by Christ's visible Second Coming to establish His millennial kingdom (Dan 2:44).",
      preterist: "The four empires are Babylon, Medo-Persia, Greece, and 1st-century Imperial Rome. In the days of those Roman kings (Dan 2:44), Christ's First Advent, Cross, Resurrection, and Pentecost inaugurated the indestructible spiritual Kingdom of God that grows to fill the earth.",
      historicist: "Babylon, Medo-Persia, Greece, and Imperial Rome, followed by the divided kingdoms of post-Roman Europe (iron and clay mingled since the 5th century AD), which persist until Christ's final return smites human empires.",
      idealist: "The statue represents the succession and fragility of all idolatrous human empires across history, contrasted with the Stone—Christ's heavenly kingdom—which progressively overcomes every earthly dominion and consummates at the Last Day.",
      consensus: "All four views identify the first three empires as Babylon, Medo-Persia (Dan 8:20), and Greece (Dan 8:21), and affirm that the Stone cut without hands is the eternal, indestructible Kingdom of the Messiah."
    },
    {
      topic: "daniel",
      title: "2. Four Beasts from the Sea, the Little Horn & the Son of Man",
      ref: { book: "Daniel", ch: 7, from: 13, to: 27, label: "Daniel 7:13–27 (cf. Dan 7:1–12)" },
      cat: "Disputed",
      futurist: "The fourth beast is Rome and its end-time ten-king form; the Little Horn (Dan 7:8, 24–25) is the future personal Antichrist who persecutes the saints for 3½ literal years ('a time and times and the dividing of time') until judged at the Son of Man's Second Coming (Rev 13:5–7; 19:20).",
      preterist: "The fourth beast is 1st-century Rome (or Seleucid/Herodian-Roman power); the Son of Man's coming 'with the clouds of heaven' TO the Ancient of Days (Dan 7:13–14) depicts Christ's Ascension and enthronement (Acts 1:9; Matt 28:18), vindicated in the AD 70 judgment.",
      historicist: "The ten horns are the ten kingdoms arising from fallen Western Rome; the Little Horn represents the medieval papal-political system exercising authority for 1,260 prophetic years (year-day principle, Dan 7:25) until the final judgment.",
      idealist: "The four beasts depict the beastly, predatory character of godless world empires in every era; the Little Horn embodies recurring state-sponsored blasphemy and persecution against God's saints, answered by the enthroned Son of Man (Matt 26:64).",
      consensus: "Jesus explicitly identifies Himself as Daniel's 'Son of Man' (Matthew 24:30; 26:64; Revelation 1:7, 13) who receives everlasting dominion from the Father over all peoples, nations, and languages."
    },
    {
      topic: "daniel",
      title: "3. Daniel's Seventy Weeks, Messiah the Prince & the Desolator",
      ref: { book: "Daniel", ch: 9, from: 24, to: 27, label: "Daniel 9:24–27" },
      cat: "Disputed",
      futurist: "69 weeks (483 years) ran from Artaxerxes' decree to Messiah the Prince's presentation and crucifixion ('Messiah shall be cut off', Dan 9:26), followed by Jerusalem's AD 70 destruction. A prophetic gap separates the 69th and future 70th week—a final 7-year covenant made by the future Antichrist ('the prince that shall come', Dan 9:27) broken at the midpoint (3½ years).",
      preterist: "All 70 weeks (490 years) ran consecutively without a gap. Messiah the Prince Himself confirmed the covenant in the 70th week; His atoning death in the midst of the week ('cause the sacrifice and the oblation to cease', Heb 10:9–14) led to the AD 70 desolation of the Temple by Titus' Roman armies (Luke 21:20).",
      historicist: "490 literal years (utilizing the year-day principle from Ezra's 457 BC decree) ran continuously to Christ's baptism (AD 27), crucifixion in the midst of the 70th week (AD 31), and the gospel going to the Gentiles (AD 34), with Rome executing the subsequent desolation of Jerusalem.",
      idealist: "A theological sabbath-jubilee structure (70 × 7) proclaiming that in the fullness of time Messiah accomplishes six redemptive goals (Dan 9:24)—finishing transgression, making reconciliation for iniquity, and bringing in everlasting righteousness—while judgment falls on covenant-breakers.",
      consensus: "Christian interpreters across all traditions recognize Daniel 9:24–26 as the premier Old Testament time-prophecy pointing directly to the First Advent and atoning death of Jesus the Messiah."
    },
    {
      topic: "daniel",
      title: "4. Kings of the North & South, the Willful King & Michael Standing Up",
      ref: { book: "Daniel", ch: 11, from: 31, to: 45, label: "Daniel 11:31–45; 12:1–3" },
      cat: "Disputed",
      futurist: "Daniel 11:2–35 was fulfilled in Persian, Alexandrian, Ptolemaic, and Seleucid history up to Antiochus IV Epiphanes (a type of Antichrist), while Daniel 11:36–45 leaps forward to the end-time Willful King (Antichrist) and the Great Tribulation of Daniel 12:1.",
      preterist: "Fulfilled continuously from Persia and Greece through Antiochus IV, the Maccabees, and Herod the Great / 1st-century Roman rule in Judea, culminating in the unparalleled distress of the AD 66–70 Jewish War (Dan 12:1, 7; Matt 24:21).",
      historicist: "Traces the continuous geopolitical sequence from Persia, Greece, Ptolemies/Seleucids, Pagan Rome, Papal/Imperial power, and Ottoman/modern Middle Eastern conflicts leading up to the resurrection of the dead (Dan 12:2).",
      idealist: "Illustrates how arrogant rulers who exalt themselves above every god (Dan 11:36; cf. 2 Thess 2:4) inevitably come to their end with 'none to help him' (Dan 11:45), while those written in God's book shine as the stars forever (Dan 12:1–3).",
      consensus: "Daniel 12:2 ('many of them that sleep in the dust of the earth shall awake, some to everlasting life...') is a foundational Old Testament revelation of the bodily resurrection and final judgment (cf. John 5:28–29)."
    },
    {
      topic: "olivet-paul",
      title: "5. The Olivet Discourse: Abomination of Desolation & Coming of the Son of Man",
      ref: { book: "Matthew", ch: 24, from: 15, to: 31, label: "Matthew 24:15–31 (cf. Mark 13, Luke 21)" },
      cat: "Disputed",
      futurist: "Addresses the end-time Great Tribulation: a future rebuilt Jerusalem temple is desecrated by the Antichrist (Matt 24:15; 2 Thess 2:4), triggering 3½ years of unprecedented global distress terminated by the visible, bodily Second Coming of Christ and gathering of the elect (Matt 24:29–31).",
      preterist: "Answers the disciples' question regarding the Temple stones (Matt 24:1–3, 34 'this generation shall not pass'): fulfilled in the Roman siege and destruction of Jerusalem and the Temple in AD 70 (Luke 21:20), with cosmic language echoing Isaiah 13:10 / 19:1 for covenant judgment, while Matt 24:36ff transitions to the final Parousia.",
      historicist: "Sees dual or progressive fulfillment: initial fulfillment in the AD 70 Roman destruction of Jerusalem (Luke 21:20–24 'until the times of the Gentiles be fulfilled'), followed by the long tribulation of the Church Age and cosmic signs preceding Christ's return.",
      idealist: "Views the AD 70 fall of Jerusalem as a historical type and microcosm of the final judgment at the end of the world; Jesus' warnings against false Christs, lawlessness, and spiritual slumber apply to every generation awaiting His bodily return.",
      consensus: "All orthodox views affirm that Jesus' words verified His true prophetic office in the AD 70 fall of the Second Temple AND guarantee His personal, visible, bodily return at the end of the age (Acts 1:11)."
    },
    {
      topic: "olivet-paul",
      title: "6. The Rapture & Resurrection ('Caught Up Together in the Clouds')",
      ref: { book: "1 Thessalonians", ch: 4, from: 15, to: 18, label: "1 Thessalonians 4:15–18 (cf. 1 Cor 15:51–55)" },
      cat: "Future",
      futurist: "Describes the bodily translation ('caught up' / Greek harpazo / Latin rapturo) of living believers and resurrection of dead saints. Pre-Tribulationists place this before the 7-year Tribulation (1 Thess 1:10; 5:9; Rev 3:10); Mid-Trib/Pre-Wrath and Historic Post-Tribulation Premillennialists place it during or at the close of the Tribulation.",
      preterist: "Orthodox Partial Preterists affirm 1 Thessalonians 4:15–17 and 1 Corinthians 15:51–55 as the still-future bodily resurrection of the dead and transformation of living believers at Christ's final bodily Second Coming at the end of history.",
      historicist: "Takes place at the single, visible, glorious Second Advent of Christ at the climax of world history, when the dead in Christ rise first and living saints are caught up to escort the returning King (Matt 25:6).",
      idealist: "Theclimactic, literal, bodily resurrection and gathering of the universal Church to meet the descending Lord at the consummation of the age, forever uniting heaven and earth ('so shall we ever be with the Lord', 1 Thess 4:17).",
      consensus: "Across all four orthodox traditions, 1 Thessalonians 4:16–17 and 1 Corinthians 15:51–54 describe a future, literal, bodily resurrection and immortal transformation of believers at the Lord's return."
    },
    {
      topic: "olivet-paul",
      title: "7. The Falling Away & The Man of Sin (Son of Perdition)",
      ref: { book: "2 Thessalonians", ch: 2, from: 1, to: 10, label: "2 Thessalonians 2:1–10" },
      cat: "Disputed",
      futurist: "A future end-time apostasy ('falling away') and the unveiling of the personal final Antichrist ('man of sin'), who sits in a rebuilt temple claiming to be God after the Restrainer (the Holy Spirit/Church or civil order) is taken out of the way, and is destroyed by the brightness of Christ's coming (2 Thess 2:8).",
      preterist: "Identified with 1st-century Jewish rebellion/zealotry or a Roman emperor (such as Nero/Caligula) or corrupt high-priestly leadership in the Jerusalem Temple prior to AD 70, restrained temporarily by Roman law and judged in the fiery fall of Jerusalem.",
      historicist: "Classic Protestant Reformers (Luther, Calvin, Westminster Confession, Newton, Gill) identified the 'restrainer' as the Roman Emperorship and the 'man of sin' sitting in the temple of God (the professing Church) as the succession of the medieval papal dynasty, consumed by the preaching of the Word and Christ's final Parousia.",
      idealist: "Represents the recurring principle of lawlessness ('the mystery of iniquity doth already work', 2 Thess 2:7) and deceptive pseudo-religious tyranny that arises throughout history and culminates in a final outburst of rebellion just before Christ's return.",
      consensus: "All views agree that lawlessness was already at work in Paul's day (2 Thess 2:7; 1 John 2:18) and that Christ effortlessly vanquishes the Man of Sin 'with the spirit of his mouth, and shall destroy with the brightness of his coming' (2 Thess 2:8)."
    },
    {
      topic: "revelation",
      title: "8. The Seven Seals & Four Horsemen of the Apocalypse",
      ref: { book: "Revelation", ch: 6, from: 1, to: 17, label: "Revelation 6:1–17" },
      cat: "Disputed",
      futurist: "Opened by the Lamb at the beginning of the future 7-year Tribulation: White Horse = false peace/conquest of Antichrist; Red = war; Black = famine/inflation; Pale = death of a fourth of the earth; 5th Seal = Tribulation martyrs; 6th Seal = cosmic terror preceding the Day of the Lord's wrath.",
      preterist: "Depicts the events leading into the AD 66–70 Jewish-Roman War (paralleling Matthew 24:5–14): false messiahs, civil bloodshed in Judea, severe famine in besieged Jerusalem, pestilence, Neronian/Jewish martyrdoms of Christians, and the collapse of the Old Covenant world order.",
      historicist: "Chronicles the history of the Roman Empire from the 1st to 4th centuries AD: golden age of Antonine conquests (White), civil wars of the barracks emperors (Red), fiscal oppression/famine under Caracalla (Black), mortality under Decius/Gallienus (Pale), Diocletian martyrdoms (5th Seal), and Constantine's upheaval of paganism (6th Seal).",
      idealist: "A panoramic vision of the entire inter-advent Church Age: Christ's gospel going forth to conquer (or counterfeit ideological conquest) amidst the recurring judgments of war, economic scarcity, pestilence, and martyrdom until the final shaking of heaven and earth.",
      consensus: "Every seal is opened exclusively by the worthy Lamb who was slain (Revelation 5:5–9), proving that history's trials and judgments are never outside the sovereign hand of Jesus Christ."
    },
    {
      topic: "revelation",
      title: "9. The 144,000 Sealed of Israel & the Great Multitude",
      ref: { book: "Revelation", ch: 7, from: 1, to: 17, label: "Revelation 7:1–17 (cf. Rev 14:1–5)" },
      cat: "Disputed",
      futurist: "144,000 literal Jewish servants of God (12,000 from each of the 12 tribes listed in Rev 7:4–8) supernaturally sealed and protected during the Great Tribulation to evangelize the nations, resulting in the innumerable Gentile multitude saved out of the Great Tribulation (Rev 7:9–14).",
      preterist: "The faithful 1st-century Jewish-Christian remnant ('the Israel of God', Gal 6:16) sealed by God so they escaped the AD 70 destruction of Jerusalem (fleeing to Pella as Jesus commanded in Matt 24:16), paired with the global Church of all nations.",
      historicist: "Symbolic completeness (12 × 12 × 1,000) of God's elect faithful Church preserved through the dark ages of apostasy and persecution, contrasted with the universal multitude glorified in heaven.",
      idealist: "The same redeemed Church viewed from two angles: first as the militant Church on earth numbered like Israel's census army (7:1–8, spiritually complete and sealed by the Holy Spirit, Eph 1:13), and second as the triumphant, uncountable multi-ethnic Church in glory (7:9–17).",
      consensus: "All views celebrate Revelation 7:9–17: salvation belongs to our God and to the Lamb, who washes His people's robes white in His blood and wipes away all tears from their eyes."
    },
    {
      topic: "revelation",
      title: "10. The Seven Trumpets & Three Woes",
      ref: { book: "Revelation", ch: 8, from: 6, to: 13, label: "Revelation 8:6–9:21; 11:15–19" },
      cat: "Disputed",
      futurist: "Literal catastrophic judgments poured out during the middle/second half of the future Tribulation in answer to the prayers of the saints (Rev 8:3–5): ecological devastation of a third of trees/seas/waters/sun, demonic locusts from the bottomless pit (5th Trumpet), and a 200-million-strong army at the Euphrates (6th Trumpet), culminating in Christ's kingdom (7th Trumpet, 11:15).",
      preterist: "Covenant warning blasts (like Jericho's seven trumpets) heralding the progressive Roman devastation of Galilee, Perea, Idumea, and Judea (AD 67–70), the internal terror of the Zealot/Idumean factions ('locusts'), and the Roman legions from the Euphrates besieging Jerusalem.",
      historicist: "Waves of historical judgments that brought down the Western and Eastern Roman Empires: Gothic/Vandal/Hunnic invasions under Alaric, Genseric, Attila, and Odoacer (Trumpets 1–4), followed by the rise of the Saracen/Arabian conquests (5th Trumpet) and Ottoman Turkish expansion across the Euphrates (6th Trumpet).",
      idealist: "Patterned on the plagues of Egypt (hail, blood, darkness, locusts), the Trumpets are God's partial judgments ('a third part') warning the rebellious world throughout history that human civilization is fragile and summoning sinners to repent before the final 7th Trumpet (Rev 9:20–21; 11:15).",
      consensus: "At the sounding of the Seventh Trumpet (Revelation 11:15), all traditions unite in the declaration: 'The kingdoms of this world are become the kingdoms of our Lord, and of his Christ; and he shall reign for ever and ever.'"
    },
    {
      topic: "revelation",
      title: "11. The Measured Temple & the Two Witnesses",
      ref: { book: "Revelation", ch: 11, from: 1, to: 12, label: "Revelation 11:1–12" },
      cat: "Disputed",
      futurist: "A rebuilt Jerusalem temple during the Tribulation, and two literal end-time prophets (often identified with Moses and Elijah, or Enoch and Elijah, cf. Mal 4:5; Matt 17:11) who prophesy in sackcloth for 1,260 literal days, are slain by the Beast, and bodily resurrect and ascend after 3½ days in full view of the world.",
      preterist: "The Herodian Temple measured prior to its AD 70 fall, and prophetic/apostolic witness (such as Peter & Paul, or James & Ananus, or the Law & Prophets) testifying in 1st-century Jerusalem ('where also our Lord was crucified', Rev 11:8) before the city's judgment.",
      historicist: "The measuring of the true inner Church (the Reformation), and the Two Witnesses—the Old & New Testaments and the faithful line of gospel witnesses (such as the Waldenses and Reformers)—testifying in sackcloth during 1,260 years of papal dominance before their public revival.",
      idealist: "Drawn from Zechariah 4 (the two olive trees and two lampstands), the Two Witnesses symbolize the witnessing Church throughout the entire gospel age, empowered by the Spirit like Moses (turning water to blood) and Elijah (shutting heaven), indestructible until their testimony is finished.",
      consensus: "God's prophetic Word and witness cannot be permanently silenced: even when the world rejoices over its apparent defeat, God's breath of life raises His testimony in triumph (Rev 11:11)."
    },
    {
      topic: "revelation",
      title: "12. The Woman Clothed with the Sun, the Red Dragon & War in Heaven",
      ref: { book: "Revelation", ch: 12, from: 1, to: 17, label: "Revelation 12:1–17" },
      cat: "Partial / ongoing",
      futurist: "The Woman is covenant Israel (cf. Joseph's dream of sun, moon, and 12 stars in Gen 37:9) who gives birth to the Messiah (12:5); in the middle of the future Tribulation, Michael casts Satan down to earth (12:7–9), and God shelters the Jewish remnant in the wilderness for 1,260 literal days (3½ years, 12:6, 14).",
      preterist: "The faithful Messianic community brings forth Christ, who ascends to God's throne (12:5); Satan is cast down by Christ's cross/ascension (John 12:31; Luke 10:18) and instigates fierce 1st-century persecution, while Jewish believers flee Jerusalem into the wilderness for 3½ years during the AD 66–70 war.",
      historicist: "The true Church travailing under pagan Imperial Rome (the seven-headed dragon), sheltered in the spiritual wilderness during 1,260 prophetic years of medieval persecution while nourished by the Word of God.",
      idealist: "A sweeping cosmic theology of Genesis 3:15: the covenant people of God give birth to the Messiah; Satan, defeated at Calvary and the Ascension (12:5, 10–11), wages relentless war against the Church ('the remnant of her seed') throughout the entire gospel age while God spiritually nourishes His people.",
      consensus: "All four views agree that the Man Child caught up to God's throne is Jesus Christ (Rev 12:5), the Dragon is Satan ('that old serpent', Rev 12:9), and believers overcome him 'by the blood of the Lamb, and by the word of their testimony' (Rev 12:11)."
    },
    {
      topic: "revelation",
      title: "13. The Beast Out of the Sea, the False Prophet & 666",
      ref: { book: "Revelation", ch: 13, from: 1, to: 18, label: "Revelation 13:1–18" },
      cat: "Disputed",
      futurist: "The Sea Beast is the future end-time world dictator (Antichrist) and his revived empire exercising global authority for 42 literal months; the Earth Beast is the False Prophet (Rev 19:20) who performs counterfeit miracles and enforces worship and the literal economic Mark of the Beast (666).",
      preterist: "The Sea Beast is the 1st-century Roman Empire and specifically Nero Caesar (whose Hebrew transliteration Nrwn Qsr sums to 666 in gematria, and who persecuted Christians for 42 months AD 64–68), assisted by the Earth Beast (the imperial cult priesthood in Asia Minor or corrupt Judean authorities).",
      historicist: "The Sea Beast represents the political-religious dominion of the medieval Roman papacy reigning 42 prophetic months (1,260 years), with Latin/Greek titles such as Lateinos or Vicarius Filii Dei summing to 666, supported by the ecclesiastical hierarchy (the two-horned beast).",
      idealist: "The Sea Beast symbolizes anti-Christian state totalitarianism and deified political power in every century; the Earth Beast (False Prophet) symbolizes false religion/ideology that pressures believers to compromise (taking the 'mark' on hand/actions and forehead/mind, contrast Deut 6:8 and Rev 14:1); 666 is the triple repetition of human imperfection (6 falling short of divine 7).",
      consensus: "All views call believers to patient endurance and unyielding loyalty to Jesus Christ, refusing to give Caesar, the state, or any idolatrous system the worship that belongs to God alone (Rev 13:10; 14:12)."
    },
    {
      topic: "revelation",
      title: "14. The Seven Golden Vials (Bowls) of Wrath & Armageddon",
      ref: { book: "Revelation", ch: 16, from: 1, to: 21, label: "Revelation 16:1–21" },
      cat: "Disputed",
      futurist: "The final, rapid-fire literal plagues of God's wrath at the close of the Great Tribulation—painful sores, seas/rivers turned to blood, scorching sun, darkness on the Beast's seat, the drying of the Euphrates, and the gathering of world armies to the Valley of Megiddo (Armageddon, 16:16) for destruction at Christ's return (Rev 19:11–21).",
      preterist: "The final outpouring of covenant wrath upon apostate 1st-century Jerusalem and Judea in AD 70 (or upon persecuting Rome), with 'Armageddon' ('Mountain of Megiddo') evoking Old Testament battlefields of decisive judgment (Judges 5:19; 2 Kings 23:29; Zech 12:11).",
      historicist: "The judgments poured out upon European Christendom and the Ottoman Empire from the late 18th century onward (beginning with the French Revolution, secularization of papal states, and decline of the Ottoman 'Euphrates' power), preparing the world for the final conflict.",
      idealist: "Total, unmitigated final judgments (unlike the 1/3 Trumpets) modeling the plagues of Exodus and the fall of Babylon—showing how God brings every rebellious world system to final collapse at the Last Day ('It is done', Rev 16:17).",
      consensus: "In the midst of the 6th Vial, Christ speaks directly to every reader across all ages: 'Behold, I come as a thief. Blessed is he that watcheth, and keepeth his garments' (Revelation 16:15)."
    },
    {
      topic: "revelation",
      title: "15. Mystery Babylon the Great & the Woman on the Scarlet Beast",
      ref: { book: "Revelation", ch: 17, from: 1, to: 18, label: "Revelation 17:1–18; 18:1–24" },
      cat: "Disputed",
      futurist: "An end-time apostate world religious and commercial system—centered in a rebuilt Babylon, Rome ('seven mountains', 17:9), or global capital—that rides the Beast during the first half of the Tribulation before being destroyed by the ten kings and the Beast (17:16) and judged by God (ch. 18).",
      preterist: "Identified either as 1st-century Pagan Rome (the city on seven hills ruling over the kings of the earth, 17:9, 18) OR apostate 1st-century Jerusalem (called 'the great city' in Rev 11:8, guilty of the blood of prophets and saints, 17:6; 18:24; Matt 23:35–37), burned by Roman forces in AD 70.",
      historicist: "Identified by historic Protestant commentators as Papal Rome seated on the seven hills (17:9), clothed in purple and scarlet, and intoxicated with the blood of the martyrs of Jesus (17:6) across the medieval and Reformation eras.",
      idealist: "The seductiveness of the idolatrous world-city in every age—luxury, economic arrogance, moral compromise, and persecution of the saints—standing in direct antithesis to the pure Bride, the New Jerusalem (Rev 19:7–8; 21:2).",
      consensus: "God's command in Revelation 18:4 ('Come out of her, my people, that ye be not partakers of her sins') summons Christians in every generation to spiritual separation from worldly idolatry and corruption."
    },
    {
      topic: "millennium",
      title: "16. The 1,000-Year Millennium, Binding of Satan & New Jerusalem",
      ref: { book: "Revelation", ch: 20, from: 1, to: 15, label: "Revelation 20:1–15; 21:1–5" },
      cat: "Future",
      futurist: "Premillennialism: After Christ's bodily Second Coming (Rev 19:11–21), Satan is literally bound in the bottomless pit for a future 1,000-year earthly reign of Christ and His resurrected saints (Rev 20:1–6), fulfilling OT kingdom promises (Isa 2, 11, 65; Zech 14), followed by Gog/Magog's final defeat, the Great White Throne, and New Heaven & New Earth (Rev 21–22).",
      preterist: "Usually paired with Amillennialism or Postmillennialism: Satan was bound at Christ's First Advent/Cross so he could no longer deceive the Gentile nations from receiving the gospel (Matt 12:29; Luke 10:18; John 12:31–32); the 'thousand years' is the present Church Age reign of Christ (and departed saints in heaven), ending with Christ's future bodily return and the Great White Throne Judgment (Rev 20:11–15).",
      historicist: "Held by both Historic Premillennialists (expecting a future 1,000-year reign after the Second Advent) and Postmillennialists (expecting a golden age of global gospel triumph before Christ's return).",
      idealist: "Amillennialism: The 'thousand years' (10 × 10 × 10, symbolic completeness) spans the entire era between Christ's First and Second Comings, during which Satan's power to prevent global evangelism is restrained and martyred saints live and reign with Christ in heaven ('the first resurrection', 20:4–6) prior to the bodily resurrection and New Creation (Rev 21–22).",
      consensus: "All orthodox Christians (Premillennial, Amillennial, and Postmillennial) affirm the Nicene Creed and Revelation 19–22: Christ's personal, bodily, glorious return, the bodily resurrection of the dead, the final judgment of Satan and the wicked at the Great White Throne, and eternal life in the New Heaven and New Earth."
    }
  ];

  const eschatologySearchInput = document.getElementById("eschatologySearchInput");
  const eschatologyTopicSelect = document.getElementById("eschatologyTopicSelect");
  const eschatologyTraditionSelect = document.getElementById("eschatologyTraditionSelect");
  const eschatologyResetBtn = document.getElementById("eschatologyResetBtn");
  const eschatologyExportBtn = document.getElementById("eschatologyExportBtn");
  const eschatologyTraditionLegend = document.getElementById("eschatologyTraditionLegend");
  const eschatologyBanner = document.getElementById("eschatologyBanner");
  const eschatologyListBody = document.getElementById("eschatologyListBody");

  function renderEschatologyMode() {
    if (!eschatologyListBody) return;
    const topicVal = eschatologyTopicSelect && eschatologyTopicSelect.value ? eschatologyTopicSelect.value : "all";
    const tradVal = eschatologyTraditionSelect && eschatologyTraditionSelect.value ? eschatologyTraditionSelect.value : "all";
    const q = eschatologySearchInput ? eschatologySearchInput.value.trim().toLowerCase() : "";

    if (eschatologyTraditionLegend) {
      eschatologyTraditionLegend.innerHTML = "";
      for (const t of ESCHATOLOGY_TRADITIONS) {
        const card = document.createElement("div");
        card.className = `eschatology-legend-card trad-${t.key}` + (tradVal === t.key ? " active" : "");
        card.title = "Click to focus on this interpretive tradition (click again to show all 4 side by side)";
        card.innerHTML =
          `<div style="font-weight:bold;margin-bottom:4px;">${escapeHTML(t.title)}</div>` +
          `<div style="color:var(--gray);">${escapeHTML(t.summary)}</div>`;
        card.addEventListener("click", () => {
          if (eschatologyTraditionSelect) {
            eschatologyTraditionSelect.value = eschatologyTraditionSelect.value === t.key ? "all" : t.key;
            renderEschatologyMode();
          }
        });
        eschatologyTraditionLegend.appendChild(card);
      }
    }

    const filtered = ESCHATOLOGY_COMPARISONS.filter(item => {
      if (topicVal !== "all" && item.topic !== topicVal) return false;
      if (q) {
        const hay = `${item.title} ${item.ref.label} ${item.futurist} ${item.preterist} ${item.historicist} ${item.idealist} ${item.consensus}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (eschatologyBanner) {
      const tradLabel = tradVal === "all"
        ? "All 4 Historic Christian Interpretive Traditions Side-by-Side"
        : (ESCHATOLOGY_TRADITIONS.find(t => t.key === tradVal)?.title || "");
      eschatologyBanner.innerHTML =
        `<div>` +
          `<span class="bible-chapter-title">🏛️ 4-View Eschatology &amp; Apocalyptic Comparison (${filtered.length} Passages)</span>` +
          `<span class="bible-chapter-sub">${escapeHTML(tradLabel)} · Click any scripture reference to open in KJV Bible Mode</span>` +
        `</div>`;
    }

    eschatologyListBody.textContent = "Loading KJV apocalyptic passages…";
    loadVerseData()
      .then(() => {
        eschatologyListBody.innerHTML = "";
        if (!filtered.length) {
          const empty = document.createElement("p");
          empty.className = "verse-note";
          empty.textContent = "No eschatology comparison passages match the current search and filter.";
          eschatologyListBody.appendChild(empty);
          return;
        }

        const linkify = typeof window.__linkifyReferencesHtml === "function"
          ? window.__linkifyReferencesHtml
          : escapeHTML;

        for (const item of filtered) {
          const card = document.createElement("div");
          card.className = "harmony-card";

          const head = document.createElement("div");
          head.className = "harmony-card-head";
          const leftHead = document.createElement("div");
          leftHead.style.display = "flex";
          leftHead.style.alignItems = "center";
          leftHead.style.gap = "10px";
          leftHead.style.flexWrap = "wrap";
          const titleSpan = document.createElement("span");
          titleSpan.textContent = item.title;
          const refBtn = document.createElement("span");
          refBtn.className = "harmony-pane-ref";
          refBtn.textContent = `📖 ${item.ref.label} ↗`;
          refBtn.title = `Open ${item.ref.book} ${item.ref.ch}:${item.ref.from} in Bible Mode`;
          refBtn.addEventListener("click", () => {
            window.__openInBibleMode(item.ref.book, item.ref.ch, item.ref.from, true);
          });
          leftHead.appendChild(titleSpan);
          leftHead.appendChild(refBtn);

          const catBadge = document.createElement("span");
          catBadge.className = `badge ${badgeClass(item.cat)}`;
          catBadge.textContent = item.cat;

          head.appendChild(leftHead);
          head.appendChild(catBadge);
          card.appendChild(head);

          // KJV Anchor Verse Text Box
          const verseWrap = document.createElement("div");
          verseWrap.style.padding = "10px 14px";
          verseWrap.style.borderBottom = "1px solid var(--border)";
          const vBox = document.createElement("div");
          vBox.className = "harmony-verse-box";
          vBox.style.marginTop = "0";
          vBox.textContent =
            getPassageVerseTextString(item.ref.book, item.ref.ch, item.ref.from, item.ref.to) ||
            item.ref.label;
          verseWrap.appendChild(vBox);
          card.appendChild(verseWrap);

          // 4-Column (or focused 1-Column) Tradition Grid
          const activeTrads = tradVal === "all"
            ? ESCHATOLOGY_TRADITIONS
            : ESCHATOLOGY_TRADITIONS.filter(t => t.key === tradVal);
          const grid = document.createElement("div");
          grid.className = activeTrads.length === 1 ? "eschatology-grid-1" : "eschatology-grid-4";

          for (const t of activeTrads) {
            const col = document.createElement("div");
            col.className = `eschatology-view-col col-${t.key}`;
            const colHead = document.createElement("div");
            colHead.className = "eschatology-view-head";
            colHead.textContent = t.badge;
            const colBody = document.createElement("div");
            colBody.innerHTML = linkify(item[t.key]);
            col.appendChild(colHead);
            col.appendChild(colBody);
            grid.appendChild(col);
          }
          card.appendChild(grid);

          // Orthodox Consensus Box
          const consensus = document.createElement("div");
          consensus.className = "eschatology-consensus-box";
          consensus.innerHTML = `<strong>🤝 Historic Christian Consensus:</strong> ${linkify(item.consensus)}`;
          card.appendChild(consensus);

          eschatologyListBody.appendChild(card);
        }
      })
      .catch(err => {
        eschatologyListBody.textContent = err.message;
      });
  }

  if (eschatologyListBody) {
    eschatologyListBody.addEventListener("click", ev => {
      const xrefLink = ev.target && ev.target.closest ? ev.target.closest(".table-xref-link") : null;
      if (xrefLink && xrefLink.dataset.refBook) {
        ev.stopPropagation();
        window.__openInBibleMode(
          xrefLink.dataset.refBook,
          Number(xrefLink.dataset.refChapter) || 1,
          Number(xrefLink.dataset.refFrom) || 1,
          true
        );
      }
    });
  }
  if (eschatologySearchInput) {
    eschatologySearchInput.addEventListener("input", renderEschatologyMode);
  }
  if (eschatologyTopicSelect) {
    eschatologyTopicSelect.addEventListener("change", renderEschatologyMode);
  }
  if (eschatologyTraditionSelect) {
    eschatologyTraditionSelect.addEventListener("change", renderEschatologyMode);
  }
  if (eschatologyResetBtn) {
    eschatologyResetBtn.addEventListener("click", () => {
      if (eschatologySearchInput) eschatologySearchInput.value = "";
      if (eschatologyTopicSelect) eschatologyTopicSelect.value = "all";
      if (eschatologyTraditionSelect) eschatologyTraditionSelect.value = "all";
      renderEschatologyMode();
    });
  }
  if (eschatologyExportBtn) {
    eschatologyExportBtn.addEventListener("click", () => {
      loadVerseData().then(() => {
        const lines = [
          "# KJV 4-View Eschatology & Apocalyptic Comparison Guide",
          "Comparing Futurist, Preterist, Historicist, and Idealist interpretations across 16 major biblical passages.",
          ""
        ];
        for (const item of ESCHATOLOGY_COMPARISONS) {
          const vText = getPassageVerseTextString(item.ref.book, item.ref.ch, item.ref.from, item.ref.to);
          lines.push(`## ${item.title} (${item.ref.label}) [${item.cat}]`);
          if (vText) lines.push(`> ${vText} (KJV)`);
          lines.push("");
          lines.push(`- **🔮 Futurist View:** ${item.futurist}`);
          lines.push(`- **🏛️ Preterist View:** ${item.preterist}`);
          lines.push(`- **📜 Historicist View:** ${item.historicist}`);
          lines.push(`- **🕊️ Idealist View:** ${item.idealist}`);
          lines.push(`- **🤝 Historic Christian Consensus:** ${item.consensus}`);
          lines.push("");
        }
        triggerTextDownload(
          "kjv-4-view-eschatology-comparison.md",
          lines.join("\r\n"),
          "text/markdown;charset=utf-8;"
        );
        showToast("📄 Downloaded 4-View Eschatology Guide (.md)");
      });
    });
  }

  /*
   * Features 3, 4, 5 & 6:
   * - Step 3: Personal Study Workspace (Bookmarks, Notes & 1,189-Chapter Progress)
   * - Step 4: 66-Book Prophetic Heatmap & Top Chapters Leaderboard
   * - Step 5: 4 Guided Prophetic Study Plans & Random Prophecy Discovery
   * - Step 6: Shareable Deep-Link URL Hash State & 1-Click Citation Copy
   */
  const toastNotice = document.getElementById("toastNotice");
  let toastTimer = null;
  function showToast(msg, durationMs) {
    if (!toastNotice) return;
    toastNotice.textContent = msg;
    toastNotice.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotice.hidden = true;
    }, durationMs || 2400);
  }

  function loadJsonStorage(key, fallback) {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(key);
        if (raw) return JSON.parse(raw);
      }
    } catch (_) {}
    return fallback;
  }

  function saveJsonStorage(key, val) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(key, JSON.stringify(val));
      }
    } catch (_) {}
  }

  let savedBookmarks = loadJsonStorage("kjvProphecyBookmarks", [
    { ref: "Genesis 3:15", book: "Genesis", ch: 3, v: 15, text: "And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel." },
    { ref: "Isaiah 53:5", book: "Isaiah", ch: 53, v: 5, text: "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed." },
    { ref: "Daniel 9:27", book: "Daniel", ch: 9, v: 27, text: "And he shall confirm the covenant with many for one week: and in the midst of the week he shall cause the sacrifice and the oblation to cease..." },
    { ref: "1 Thessalonians 4:16", book: "1 Thessalonians", ch: 4, v: 16, text: "For the Lord himself shall descend from heaven with a shout, with the voice of the archangel, and with the trump of God: and the dead in Christ shall rise first:" },
    { ref: "Revelation 21:4", book: "Revelation", ch: 21, v: 4, text: "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away." }
  ]);
  let savedStudyNotes = loadJsonStorage("kjvProphecyNotes", [
    { ref: "Daniel 9:24–27", text: "Seventy Weeks prophecy: 69 weeks unto Messiah the Prince; 70th week covenant & mid-week abomination of desolation (compare Matthew 24:15, Revelation 13)." }
  ]);
  let readChaptersList = loadJsonStorage("kjvReadChapters", ["Genesis|1", "Genesis|2", "Genesis|3"]);
  let completedPlanSteps = loadJsonStorage("kjvStudyPlanSteps", {});
  /* Feature set: row-level bookmarks + notes, reading streak, resume. */
  let rowBookmarks = loadJsonStorage("kjvRowBookmarks", {});
  const rowMarkKey = (book, chapter, passage) => `${book}|${chapter}|${passage}`;
  let studyStreak = loadJsonStorage("kjvStudyStreak", { last: "", count: 0 });

  function touchStudyStreak() {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (studyStreak.last === today) {
      updateStreakBadge();
      return;
    }
    const y = new Date(Date.now() - 86400000);
    const yesterday = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
    studyStreak.count = studyStreak.last === yesterday ? studyStreak.count + 1 : 1;
    studyStreak.last = today;
    saveJsonStorage("kjvStudyStreak", studyStreak);
    updateStreakBadge();
    if (studyStreak.count > 1) {
      showToast(`🔥 ${studyStreak.count}-day study streak!`);
    }
  }

  function updateStreakBadge() {
    const el = document.getElementById("streakBadge");
    if (!el) return;
    if (studyStreak.count > 0) {
      el.hidden = false;
      el.textContent = `🔥 ${studyStreak.count}-day streak`;
    } else {
      el.hidden = true;
    }
  }

  function updateResumeBtn() {
    const btn = document.getElementById("bibleResumeBtn");
    if (!btn) return;
    const pos = loadJsonStorage("kjvLastPos", null);
    if (pos && pos.book) {
      btn.hidden = false;
      btn.textContent = `\u25b6 Resume ${pos.book} ${pos.chapter}`;
    } else {
      btn.hidden = true;
    }
  }

  function isVerseBookmarked(book, ch, v) {
    const ref = `${book} ${ch}:${v}`;
    return savedBookmarks.some(b => b.ref === ref);
  }

  function toggleVerseBookmark(book, ch, v, text) {
    const ref = `${book} ${ch}:${v}`;
    const idx = savedBookmarks.findIndex(b => b.ref === ref);
    if (idx !== -1) {
      savedBookmarks.splice(idx, 1);
      saveJsonStorage("kjvProphecyBookmarks", savedBookmarks);
      showToast(`Removed bookmark: ${ref}`);
      return false;
    }
    savedBookmarks.unshift({ ref, book, ch: Number(ch), v: Number(v), text: text || "" });
    saveJsonStorage("kjvProphecyBookmarks", savedBookmarks);
    showToast(`⭐ Bookmarked ${ref}`);
    return true;
  }

  function copyTextToClipboard(str, label) {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(str);
      }
    } catch (_) {}
    showToast(label || "📋 Copied to clipboard!");
  }

  function createVerseUtilityButtons(book, ch, v, text) {
    const wrap = document.createElement("span");
    wrap.className = "print-hidden";
    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = "preset-btn verse-mini-btn";
    const starred = isVerseBookmarked(book, ch, v);
    starBtn.textContent = starred ? "⭐" : "☆";
    starBtn.title = "Bookmark or unbookmark this verse";
    starBtn.addEventListener("click", ev => {
      ev.stopPropagation();
      const nowStarred = toggleVerseBookmark(book, ch, v, text);
      starBtn.textContent = nowStarred ? "⭐" : "☆";
    });

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "preset-btn verse-mini-btn";
    copyBtn.textContent = "📋";
    copyBtn.title = "Copy KJV verse citation & text";
    copyBtn.addEventListener("click", ev => {
      ev.stopPropagation();
      const refs = getVerseCrossReferences(book, ch, v).map(r => r.label).join(", ");
      const concs = getVerseConcordanceWords(book, ch, v).join(", ");
      const fullCitation =
        `${book} ${ch}:${v} (KJV) — "${text}"` +
        (refs ? `\nCross-references: ${refs}` : "") +
        (concs ? `\nConcordance: ${concs}` : "");
      copyTextToClipboard(fullCitation, `📋 Copied ${book} ${ch}:${v}`);
    });

    wrap.appendChild(starBtn);
    wrap.appendChild(copyBtn);
    return wrap;
  }

  const bibleMarkReadBtn = document.getElementById("bibleMarkReadBtn");
  function updateBibleMarkReadButton() {
    if (!bibleMarkReadBtn) return;
    const key = `${bibleBook}|${bibleChapter}`;
    const isRead = readChaptersList.includes(key);
    bibleMarkReadBtn.textContent = isRead ? "✅ Chapter Read" : "☑️ Mark Read";
    bibleMarkReadBtn.classList.toggle("primary-button", isRead);
  }

  if (bibleMarkReadBtn) {
    bibleMarkReadBtn.addEventListener("click", () => {
      const key = `${bibleBook}|${bibleChapter}`;
      const idx = readChaptersList.indexOf(key);
      if (idx !== -1) {
        readChaptersList.splice(idx, 1);
        showToast(`Unmarked ${bibleBook} ${bibleChapter} as read`);
      } else {
        readChaptersList.push(key);
        showToast(`✅ Marked ${bibleBook} ${bibleChapter} as read (${readChaptersList.length} / 1,189 chapters)`);
        touchStudyStreak();
      }
      saveJsonStorage("kjvReadChapters", readChaptersList);
      updateBibleMarkReadButton();
    });
  }

  const GUIDED_STUDY_PLANS = [
    {
      id: "plan-messianic",
      title: "Plan 1: Messiah's First Advent — 10 Landmark Fulfilled Prophecies",
      desc: "Trace the lineage, virgin conception, Bethlehem birthplace, Galilean ministry, triumphal entry, crucifixion, and resurrection of Christ.",
      steps: [
        { id: "m1", ref: "Genesis 3:15", book: "Genesis", ch: 3, v: 15, label: "Seed of the woman bruises the serpent's head" },
        { id: "m2", ref: "Genesis 49:10", book: "Genesis", ch: 49, v: 10, label: "The Sceptre of Judah & Shiloh" },
        { id: "m3", ref: "2 Samuel 7:12–16", book: "2 Samuel", ch: 7, v: 12, label: "David's eternal throne covenant" },
        { id: "m4", ref: "Isaiah 7:14", book: "Isaiah", ch: 7, v: 14, label: "Virgin birth of Immanuel (Matt 1:22–23)" },
        { id: "m5", ref: "Micah 5:2", book: "Micah", ch: 5, v: 2, label: "Born in Bethlehem Ephratah (Matt 2:4–6)" },
        { id: "m6", ref: "Isaiah 61:1–2", book: "Isaiah", ch: 61, v: 1, label: "Anointed to preach good tidings (Luke 4:17–21)" },
        { id: "m7", ref: "Zechariah 9:9", book: "Zechariah", ch: 9, v: 9, label: "King riding upon a colt (Matt 21:4–5)" },
        { id: "m8", ref: "Psalms 22:16–18", book: "Psalms", ch: 22, v: 16, label: "Hands & feet pierced; lots cast (John 19:23–24)" },
        { id: "m9", ref: "Isaiah 53:4–6", book: "Isaiah", ch: 53, v: 5, label: "Wounded for our transgressions (1 Pet 2:24)" },
        { id: "m10", ref: "Psalms 16:10", book: "Psalms", ch: 16, v: 10, label: "Holy One shall not see corruption (Acts 2:27–32)" }
      ]
    },
    {
      id: "plan-rapture-tribulation",
      title: "Plan 2: Rapture, Tribulation, Antichrist & Second Coming",
      desc: "Examine Daniel's 70th Week, the Olivet Discourse, the Rapture, the Man of Sin, and Revelation's Seals, Trumpets, Vials, and Return of Christ.",
      steps: [
        { id: "e1", ref: "Daniel 7:13–14", book: "Daniel", ch: 7, v: 13, label: "Son of Man coming with the clouds of heaven" },
        { id: "e2", ref: "Daniel 9:24–27", book: "Daniel", ch: 9, v: 24, label: "Seventy Weeks & Abomination of Desolation" },
        { id: "e3", ref: "Matthew 24:15–31", book: "Matthew", ch: 24, v: 15, label: "Olivet Discourse: Great Tribulation & Glorious Return" },
        { id: "e4", ref: "1 Corinthians 15:51–55", book: "1 Corinthians", ch: 15, v: 51, label: "Changed in a moment at the last trump" },
        { id: "e5", ref: "1 Thessalonians 4:16–17", book: "1 Thessalonians", ch: 4, v: 16, label: "Caught up together to meet the Lord in the air" },
        { id: "e6", ref: "2 Thessalonians 2:3–8", book: "2 Thessalonians", ch: 2, v: 3, label: "The Falling Away & Man of Sin revealed" },
        { id: "e7", ref: "Revelation 6:1–17", book: "Revelation", ch: 6, v: 1, label: "Opening of the Six Seals & Four Horsemen" },
        { id: "e8", ref: "Revelation 13:1–18", book: "Revelation", ch: 13, v: 1, label: "Beast out of the Sea, False Prophet & 666" },
        { id: "e9", ref: "Revelation 16:1–21", book: "Revelation", ch: 16, v: 1, label: "Seven Golden Vials of Wrath & Armageddon" },
        { id: "e10", ref: "Revelation 19:11–21", book: "Revelation", ch: 19, v: 11, label: "King of Kings & Lord of Lords returns" }
      ]
    },
    {
      id: "plan-covenants",
      title: "Plan 3: The 8 Biblical Covenants (Edenic to New Covenant)",
      desc: "Study the progressive unfolding of God's sworn covenants across Scripture.",
      steps: [
        { id: "c1", ref: "Genesis 2:16–17", book: "Genesis", ch: 2, v: 17, label: "Edenic Commission & Warning" },
        { id: "c2", ref: "Genesis 3:15", book: "Genesis", ch: 3, v: 15, label: "Adamic Redemptive Promise" },
        { id: "c3", ref: "Genesis 9:11–16", book: "Genesis", ch: 9, v: 11, label: "Noahic Everlasting Rainbow Covenant" },
        { id: "c4", ref: "Genesis 12:1–3", book: "Genesis", ch: 12, v: 1, label: "Abrahamic Land, Seed & Global Blessing" },
        { id: "c5", ref: "Exodus 19:5–6", book: "Exodus", ch: 19, v: 5, label: "Mosaic Covenant at Sinai" },
        { id: "c6", ref: "Deuteronomy 30:1–6", book: "Deuteronomy", ch: 30, v: 1, label: "Land Regathering & Circumcised Heart Promise" },
        { id: "c7", ref: "2 Samuel 7:12–16", book: "2 Samuel", ch: 7, v: 12, label: "Davidic Eternal Throne Covenant" },
        { id: "c8", ref: "Jeremiah 31:31–34", book: "Jeremiah", ch: 31, v: 31, label: "The New Covenant (Hebrews 8:8–12)" }
      ]
    },
    {
      id: "plan-kingdom",
      title: "Plan 4: Israel's Restoration, Millennium & New Jerusalem",
      desc: "Explore the regathering of Israel, the 1,000-year reign, and the New Heaven and New Earth.",
      steps: [
        { id: "k1", ref: "Isaiah 2:2–4", book: "Isaiah", ch: 2, v: 2, label: "Nations beat swords into plowshares" },
        { id: "k2", ref: "Isaiah 11:1–10", book: "Isaiah", ch: 11, v: 1, label: "The Branch of Jesse & Peaceable Kingdom" },
        { id: "k3", ref: "Ezekiel 37:1–14", book: "Ezekiel", ch: 37, v: 1, label: "Valley of Dry Bones & Israel restored" },
        { id: "k4", ref: "Ezekiel 38:1–23", book: "Ezekiel", ch: 38, v: 1, label: "Gog and Magog invasion & divine judgment" },
        { id: "k5", ref: "Zechariah 14:4–9", book: "Zechariah", ch: 14, v: 4, label: "The LORD King over all the earth" },
        { id: "k6", ref: "Romans 11:25–27", book: "Romans", ch: 11, v: 25, label: "Deliverer out of Sion & all Israel saved" },
        { id: "k7", ref: "Revelation 20:1–6", book: "Revelation", ch: 20, v: 1, label: "Satan bound & 1,000-Year Millennial Reign" },
        { id: "k8", ref: "Revelation 21:1–5", book: "Revelation", ch: 21, v: 1, label: "New Heaven, New Earth & New Jerusalem" },
        { id: "k9", ref: "Revelation 22:1–5", book: "Revelation", ch: 22, v: 1, label: "River of Water of Life & Tree of Life" }
      ]
    }
  ];

  let activeStudyHubTab = "heatmap";
  const hubTabBtns = document.querySelectorAll(".studyhub-subtab-btn");
  const hubHeatmapPane = document.getElementById("hubHeatmapPane");
  const hubPlansPane = document.getElementById("hubPlansPane");
  const hubWorkspacePane = document.getElementById("hubWorkspacePane");
  const hubQuizPane = document.getElementById("hubQuizPane");
  const hubStatsPane = document.getElementById("hubStatsPane");

  function renderStudyHubMode() {
    if (!hubHeatmapPane || !hubPlansPane || !hubWorkspacePane) return;
    hubTabBtns.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.hubTab === activeStudyHubTab);
    });
    hubHeatmapPane.hidden = activeStudyHubTab !== "heatmap";
    hubPlansPane.hidden = activeStudyHubTab !== "plans";
    hubWorkspacePane.hidden = activeStudyHubTab !== "workspace";
    if (hubQuizPane) hubQuizPane.hidden = activeStudyHubTab !== "quiz";
    if (hubStatsPane) hubStatsPane.hidden = activeStudyHubTab !== "stats";

    if (activeStudyHubTab === "heatmap") {
      renderHeatmapPane();
    } else if (activeStudyHubTab === "plans") {
      renderStudyPlansPane();
    } else if (activeStudyHubTab === "quiz") {
      if (typeof window.__renderQuizPane === "function") window.__renderQuizPane();
    } else if (activeStudyHubTab === "stats") {
      if (typeof window.__renderStatsPane === "function") window.__renderStatsPane();
    } else {
      renderWorkspacePane();
    }
  }

  hubTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeStudyHubTab = btn.dataset.hubTab || "heatmap";
      renderStudyHubMode();
    });
  });

  function renderHeatmapPane() {
    if (!hubHeatmapPane) return;
    hubHeatmapPane.innerHTML = "";

    const byBook = new Map();
    const byChapterCount = new Map();
    let maxBookTotal = 1;

    for (const b of pack11BookOrder) {
      byBook.set(b, { total: 0, Fulfilled: 0, Future: 0, Partial: 0, Conditional: 0, Disputed: 0 });
    }
    for (const r of data) {
      if (r.category === "No explicit prophecy") continue;
      const stats = byBook.get(r.book);
      if (stats) {
        stats.total++;
        if (r.category === "Fulfilled") stats.Fulfilled++;
        else if (r.category === "Future") stats.Future++;
        else if (r.category === "Conditional") stats.Conditional++;
        else if (r.category === "Disputed") stats.Disputed++;
        else stats.Partial++;
        if (stats.total > maxBookTotal) maxBookTotal = stats.total;
      }
      const chKey = `${r.book}|${r.chapter}`;
      byChapterCount.set(chKey, (byChapterCount.get(chKey) || 0) + 1);
    }

    // Top Chapters Leaderboard
    const topChapters = [...byChapterCount.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 18);

    const topHead = document.createElement("div");
    topHead.style.marginBottom = "14px";
    topHead.innerHTML =
      `<h3 style="margin:0 0 6px;">🔥 Top 18 Most Prophetic Chapters in the KJV Bible</h3>` +
      `<div style="font-size:12.5px;color:var(--gray);margin-bottom:8px;">Click any chapter pill to open it in KJV Bible Mode with inline prophetic notes:</div>`;
    const topPills = document.createElement("div");
    topPills.style.display = "flex";
    topPills.style.flexWrap = "wrap";
    topPills.style.gap = "6px";
    for (const [chKey, cnt] of topChapters) {
      const [bName, chStr] = chKey.split("|");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "conc-book-chip";
      btn.textContent = `${bName} ${chStr} (${cnt} prophecies)`;
      btn.addEventListener("click", () => {
        window.__openInBibleMode(bName, Number(chStr), 1, true);
      });
      topPills.appendChild(btn);
    }
    topHead.appendChild(topPills);
    hubHeatmapPane.appendChild(topHead);

    // Legend + 66-Book Stacked Bar Heatmap
    const chartHead = document.createElement("div");
    chartHead.style.marginBottom = "10px";
    chartHead.innerHTML =
      `<h3 style="margin:12px 0 6px;">📊 66-Book Prophetic Density &amp; Status Breakdown</h3>` +
      `<div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12px;margin-bottom:8px;">` +
        `<span class="badge fulfilled">■ Fulfilled</span>` +
        `<span class="badge future">■ Future</span>` +
        `<span class="badge partial">■ Ongoing / Partial / Restatement</span>` +
        `<span class="badge conditional">■ Conditional</span>` +
        `<span class="badge disputed">■ Disputed</span>` +
        `<span style="color:var(--gray);">Click any book row to filter the Prophecy Tracker to that book.</span>` +
      `</div>`;
    hubHeatmapPane.appendChild(chartHead);

    for (const bName of pack11BookOrder) {
      const st = byBook.get(bName);
      const row = document.createElement("div");
      row.className = "heatmap-row";
      row.title = `Click to filter Prophecy Tracker to ${bName} (${st.total} prophecies)`;

      const nameCol = document.createElement("strong");
      nameCol.textContent = bName;

      const track = document.createElement("div");
      track.className = "heatmap-bar-track";
      if (st.total > 0) {
        const scale = (st.total / maxBookTotal) * 100;
        const wrap = document.createElement("div");
        wrap.style.width = `${Math.max(4, scale)}%`;
        wrap.style.display = "flex";
        wrap.style.height = "100%";
        const segs = [
          ["fulfilled", st.Fulfilled],
          ["future", st.Future],
          ["partial", st.Partial],
          ["conditional", st.Conditional],
          ["disputed", st.Disputed]
        ];
        for (const [cls, count] of segs) {
          if (count > 0) {
            const s = document.createElement("div");
            s.className = `heatmap-seg-${cls}`;
            s.style.width = `${(count / st.total) * 100}%`;
            wrap.appendChild(s);
          }
        }
        track.appendChild(wrap);
      }

      const metaCol = document.createElement("span");
      metaCol.style.textAlign = "right";
      metaCol.style.color = "var(--gray)";
      metaCol.textContent = `${st.total} (${st.Fulfilled}✓ / ${st.Future}⏳)`;

      row.appendChild(nameCol);
      row.appendChild(track);
      row.appendChild(metaCol);
      row.addEventListener("click", () => {
        if (sectionFilter) {
          sectionFilter.value = "";
        }
        rebuildBookDropdownForSection();
        if (bookFilterElement) {
          bookFilterElement.value = bName;
        }
        currentPage = 1;
        rebuildPack11ChapterFilter();
        renderTable();
        setViewMode("tracker");
      });
      hubHeatmapPane.appendChild(row);
    }
  }

  function renderStudyPlansPane() {
    if (!hubPlansPane) return;
    hubPlansPane.innerHTML = "";

    const actionsBar = document.createElement("div");
    actionsBar.style.display = "flex";
    actionsBar.style.flexWrap = "wrap";
    actionsBar.style.alignItems = "center";
    actionsBar.style.justifyContent = "space-between";
    actionsBar.style.gap = "8px";
    actionsBar.style.marginBottom = "12px";
    const actionsInfo = document.createElement("span");
    actionsInfo.style.fontSize = "13px";
    actionsInfo.style.color = "var(--gray)";
    actionsInfo.textContent = "Check off steps as you complete each passage, or download a printable study handout:";
    const exportPlansBtn = document.createElement("button");
    exportPlansBtn.type = "button";
    exportPlansBtn.id = "plansExportGuideBtn";
    exportPlansBtn.className = "primary-button";
    exportPlansBtn.textContent = "📄 Download All 4 Study Plans (.md)";
    exportPlansBtn.addEventListener("click", () => {
      if (typeof downloadStudyPlansHandout === "function") {
        downloadStudyPlansHandout();
      }
    });
    actionsBar.appendChild(actionsInfo);
    actionsBar.appendChild(exportPlansBtn);
    hubPlansPane.appendChild(actionsBar);

    const grid = document.createElement("div");
    grid.className = "studyplan-grid";

    for (const plan of GUIDED_STUDY_PLANS) {
      const card = document.createElement("div");
      card.className = "studyplan-card";
      const doneCount = plan.steps.filter(s => completedPlanSteps[s.id]).length;
      const pct = Math.round((doneCount / plan.steps.length) * 100);

      const title = document.createElement("h3");
      title.style.margin = "0 0 4px";
      title.style.fontSize = "15px";
      title.textContent = plan.title;

      const desc = document.createElement("div");
      desc.style.fontSize = "12.5px";
      desc.style.color = "var(--gray)";
      desc.textContent = plan.desc;

      const progBar = document.createElement("div");
      progBar.className = "progress-track";
      progBar.innerHTML = `<div class="progress-fill" style="width:${pct}%"></div>`;

      const progMeta = document.createElement("div");
      progMeta.style.fontSize = "12px";
      progMeta.style.fontWeight = "bold";
      progMeta.style.marginBottom = "8px";
      progMeta.textContent = `${doneCount} / ${plan.steps.length} completed (${pct}%)`;

      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(progBar);
      card.appendChild(progMeta);

      for (const step of plan.steps) {
        const stepRow = document.createElement("div");
        stepRow.className = "studyplan-step";

        const left = document.createElement("label");
        left.style.display = "flex";
        left.style.alignItems = "flex-start";
        left.style.gap = "7px";
        left.style.cursor = "pointer";

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.style.minHeight = "auto";
        cb.style.marginTop = "3px";
        cb.checked = Boolean(completedPlanSteps[step.id]);
        cb.addEventListener("change", () => {
          completedPlanSteps[step.id] = cb.checked;
          saveJsonStorage("kjvStudyPlanSteps", completedPlanSteps);
          if (cb.checked) touchStudyStreak();
          renderStudyPlansPane();
        });

        const refLink = document.createElement("strong");
        refLink.style.color = "var(--blue)";
        refLink.style.cursor = "pointer";
        refLink.style.textDecoration = "underline dotted";
        refLink.title = `Open ${step.ref} in Bible Mode`;
        refLink.textContent = step.ref;
        refLink.addEventListener("click", () => {
          window.__openInBibleMode(step.book, step.ch, step.v, true);
        });

        const txt = document.createElement("span");
        txt.innerHTML =
          ` — ` +
          (typeof window.__linkifyReferencesHtml === "function"
            ? window.__linkifyReferencesHtml(step.label)
            : escapeHTML(step.label));
        left.appendChild(cb);
        left.appendChild(refLink);
        left.appendChild(txt);

        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = "preset-btn";
        openBtn.textContent = "📖 Read";
        openBtn.addEventListener("click", () => {
          window.__openInBibleMode(step.book, step.ch, step.v, true);
        });

        stepRow.appendChild(left);
        stepRow.appendChild(openBtn);
        card.appendChild(stepRow);
      }

      grid.appendChild(card);
    }
    hubPlansPane.appendChild(grid);
  }

  if (hubPlansPane) {
    hubPlansPane.addEventListener("click", ev => {
      const xrefLink = ev.target && ev.target.closest ? ev.target.closest(".table-xref-link") : null;
      if (xrefLink && xrefLink.dataset.refBook) {
        ev.stopPropagation();
        window.__openInBibleMode(
          xrefLink.dataset.refBook,
          Number(xrefLink.dataset.refChapter) || 1,
          Number(xrefLink.dataset.refFrom) || 1,
          true
        );
      }
    });
  }

  function renderWorkspacePane() {
    if (!hubWorkspacePane) return;
    hubWorkspacePane.innerHTML = "";

    // 1. 1,189-Chapter KJV Reading Progress
    const readCount = readChaptersList.length;
    const readPct = ((readCount / 1189) * 100).toFixed(1);
    const progBox = document.createElement("div");
    progBox.className = "studyplan-card";
    progBox.style.marginBottom = "16px";
    progBox.innerHTML =
      `<h3 style="margin:0 0 4px;">✅ KJV 1,189-Chapter Reading Progress</h3>` +
      `<div style="font-size:13px;color:var(--gray);">Use the <strong>☑️ Mark Read</strong> button in Bible Mode as you finish each chapter.</div>` +
      `<div class="progress-track"><div class="progress-fill" style="width:${readPct}%"></div></div>` +
      `<div style="font-size:13px;font-weight:bold;">${readCount.toLocaleString()} of 1,189 Chapters Read (${readPct}%)</div>`;
    hubWorkspacePane.appendChild(progBox);

    // 2. Bookmarked Verses & Passages
    const bmHead = document.createElement("h3");
    bmHead.style.margin = "14px 0 8px";
    bmHead.textContent = `⭐ Bookmarked Verses & Prophecies (${savedBookmarks.length})`;
    hubWorkspacePane.appendChild(bmHead);

    for (const bm of savedBookmarks) {
      const card = document.createElement("div");
      card.className = "timeline-event-card";
      const head = document.createElement("div");
      head.className = "timeline-event-head";
      const refSpan = document.createElement("strong");
      refSpan.style.color = "var(--blue)";
      refSpan.style.cursor = "pointer";
      refSpan.textContent = bm.ref + " ↗";
      refSpan.addEventListener("click", () => {
        window.__openInBibleMode(bm.book, bm.ch, bm.v, true);
      });
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "preset-btn";
      delBtn.textContent = "Remove";
      delBtn.addEventListener("click", () => {
        toggleVerseBookmark(bm.book, bm.ch, bm.v, bm.text);
        renderWorkspacePane();
      });
      head.appendChild(refSpan);
      head.appendChild(delBtn);
      card.appendChild(head);
      if (bm.text) {
        const body = document.createElement("div");
        body.style.fontFamily = "Georgia, serif";
        body.textContent = bm.text;
        card.appendChild(body);
      }
      hubWorkspacePane.appendChild(card);
    }

    // 3. Personal Study Notes
    const notesHead = document.createElement("h3");
    notesHead.style.margin = "18px 0 8px";
    notesHead.textContent = `📝 Personal Study Notes (${savedStudyNotes.length})`;
    hubWorkspacePane.appendChild(notesHead);

    const formRow = document.createElement("div");
    formRow.style.display = "flex";
    formRow.style.flexWrap = "wrap";
    formRow.style.gap = "8px";
    formRow.style.marginBottom = "12px";
    const refInput = document.createElement("input");
    refInput.type = "text";
    refInput.placeholder = "Passage / Reference (e.g., Revelation 13:18)";
    refInput.style.flex = "0 1 220px";
    const noteInput = document.createElement("input");
    noteInput.type = "text";
    noteInput.placeholder = "Write your personal study note...";
    noteInput.style.flex = "1 1 320px";
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "primary-button";
    addBtn.textContent = "+ Save Note";
    addBtn.addEventListener("click", () => {
      const rVal = refInput.value.trim() || `${bibleBook} ${bibleChapter}`;
      const nVal = noteInput.value.trim();
      if (!nVal) return;
      savedStudyNotes.unshift({ ref: rVal, text: nVal });
      saveJsonStorage("kjvProphecyNotes", savedStudyNotes);
      showToast(`📝 Saved study note for ${rVal}`);
      renderWorkspacePane();
    });
    formRow.appendChild(refInput);
    formRow.appendChild(noteInput);
    formRow.appendChild(addBtn);
    hubWorkspacePane.appendChild(formRow);

    for (let i = 0; i < savedStudyNotes.length; i++) {
      const note = savedStudyNotes[i];
      const card = document.createElement("div");
      card.className = "timeline-event-card";
      const head = document.createElement("div");
      head.className = "timeline-event-head";
      const refStrong = document.createElement("strong");
      refStrong.style.color = "var(--blue)";
      refStrong.style.cursor = "pointer";
      refStrong.style.textDecoration = "underline dotted";
      refStrong.title = `Open ${note.ref} in Bible Mode`;
      refStrong.textContent = `${note.ref} ↗`;
      refStrong.addEventListener("click", () => {
        const parsed = referencesIn(String(note.ref || ""), 1);
        if (parsed.length) {
          window.__openInBibleMode(parsed[0].book, parsed[0].chapter, parsed[0].from, true);
        } else {
          const m = String(note.ref || "").match(/^(.+?)\s+(\d+)/);
          if (m && pack11BookOrder.includes(m[1])) {
            window.__openInBibleMode(m[1], Number(m[2]) || 1, 1, true);
          } else {
            window.__openInBibleMode(bibleBook, bibleChapter, 1, true);
          }
        }
      });
      head.appendChild(refStrong);
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "preset-btn";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        savedStudyNotes.splice(i, 1);
        saveJsonStorage("kjvProphecyNotes", savedStudyNotes);
        renderWorkspacePane();
      });
      head.appendChild(delBtn);
      const body = document.createElement("div");
      body.textContent = note.text;
      card.appendChild(head);
      card.appendChild(body);
      hubWorkspacePane.appendChild(card);
    }

    // 4. Backup & Restore Study Data (JSON Export / Import)
    const backupCard = document.createElement("div");
    backupCard.className = "studyplan-card";
    backupCard.style.marginTop = "20px";
    backupCard.innerHTML =
      `<h3 style="margin:0 0 6px;">💾 Backup &amp; Restore Personal Study Data</h3>` +
      `<div style="font-size:13px;color:var(--gray);margin-bottom:10px;">` +
        `Export all your ⭐ Bookmarks, 📝 Personal Study Notes, 📅 Guided Study Plan steps, and ✅ 1,189-Chapter Reading Progress as a portable JSON file, or restore from a previous backup.` +
      `</div>`;
    const backupBtnRow = document.createElement("div");
    backupBtnRow.style.display = "flex";
    backupBtnRow.style.flexWrap = "wrap";
    backupBtnRow.style.gap = "8px";

    const exportJsonBtn = document.createElement("button");
    exportJsonBtn.type = "button";
    exportJsonBtn.id = "exportStudyBackupBtn";
    exportJsonBtn.className = "primary-button";
    exportJsonBtn.textContent = "📥 Export Study Backup (.json)";
    exportJsonBtn.addEventListener("click", () => {
      if (typeof exportStudyWorkspaceBackup === "function") {
        exportStudyWorkspaceBackup();
      }
    });

    const importFileInput = document.createElement("input");
    importFileInput.type = "file";
    importFileInput.accept = ".json,application/json";
    importFileInput.style.display = "none";

    const importJsonBtn = document.createElement("button");
    importJsonBtn.type = "button";
    importJsonBtn.id = "importStudyBackupBtn";
    importJsonBtn.className = "preset-btn";
    importJsonBtn.textContent = "📤 Import Study Backup (.json)";
    importJsonBtn.addEventListener("click", () => {
      importFileInput.click();
    });

    importFileInput.addEventListener("change", () => {
      const file = importFileInput.files && importFileInput.files[0];
      if (!file || typeof FileReader === "undefined") return;
      const reader = new FileReader();
      reader.onload = ev => {
        if (typeof importStudyWorkspaceBackupJson === "function") {
          importStudyWorkspaceBackupJson(String(ev.target && ev.target.result ? ev.target.result : ""));
        }
      };
      reader.readAsText(file);
    });

    backupBtnRow.appendChild(exportJsonBtn);
    backupBtnRow.appendChild(importJsonBtn);
    backupBtnRow.appendChild(importFileInput);
    backupCard.appendChild(backupBtnRow);
    appendRowBookmarksSection();
    hubWorkspacePane.appendChild(backupCard);
  }

  function triggerTextDownload(filename, content, mimeType) {
    try {
      const blob = new Blob([content], { type: mimeType || "text/plain;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      if (typeof a.remove === "function") a.remove();
      URL.revokeObjectURL(url);
    } catch (_) {}
  }

  function exportStudyWorkspaceBackup() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      bookmarks: savedBookmarks,
      notes: savedStudyNotes,
      studyPlanSteps: completedPlanSteps,
      readChapters: readChaptersList,
      rowBookmarks: { ...rowBookmarks }
    };
    triggerTextDownload(
      "kjv-prophecy-study-backup.json",
      JSON.stringify(payload, null, 2),
      "application/json;charset=utf-8;"
    );
    showToast("📥 Exported Personal Study Backup (.json)");
  }

  function importStudyWorkspaceBackupJson(rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== "object") {
        showToast("⚠️ Invalid backup JSON file");
        return false;
      }
      if (Array.isArray(parsed.bookmarks)) {
        savedBookmarks.length = 0;
        parsed.bookmarks.forEach(b => savedBookmarks.push(b));
        saveJsonStorage("kjvProphecyBookmarks", savedBookmarks);
      }
      if (Array.isArray(parsed.notes)) {
        savedStudyNotes.length = 0;
        parsed.notes.forEach(n => savedStudyNotes.push(n));
        saveJsonStorage("kjvProphecyNotes", savedStudyNotes);
      }
      if (parsed.studyPlanSteps && typeof parsed.studyPlanSteps === "object") {
        Object.assign(completedPlanSteps, parsed.studyPlanSteps);
        saveJsonStorage("kjvStudyPlanSteps", completedPlanSteps);
      }
      if (Array.isArray(parsed.readChapters)) {
        readChaptersList.length = 0;
        parsed.readChapters.forEach(c => {
          if (!readChaptersList.includes(c)) readChaptersList.push(c);
        });
        saveJsonStorage("kjvReadChapters", readChaptersList);
      }
      if (parsed.rowBookmarks && typeof parsed.rowBookmarks === "object") {
        rowBookmarks = { ...parsed.rowBookmarks };
        saveJsonStorage("kjvRowBookmarks", rowBookmarks);
        injectRowStars();
      }
      updateBibleMarkReadButton();
      renderWorkspacePane();
      showToast("✅ Restored Personal Study Backup!");
      return true;
    } catch (_) {
      showToast("⚠️ Could not parse backup JSON file");
      return false;
    }
  }

  function downloadStudyPlansHandout() {
    loadVerseData().then(() => {
      const lines = [
        "# KJV Biblical Prophecy — 4 Guided Study Plans",
        ""
      ];
      for (const plan of GUIDED_STUDY_PLANS) {
        lines.push(`## ${plan.title}`);
        lines.push(`${plan.desc}`);
        lines.push("");
        for (const step of plan.steps) {
          const check = completedPlanSteps[step.id] ? "[x]" : "[ ]";
          const vText = getPassageVerseTextString(step.book, step.ch, step.v, step.v);
          lines.push(`- ${check} **${step.ref}** — ${step.label}`);
          if (vText) {
            lines.push(`  > ${vText} (KJV)`);
          }
        }
        lines.push("");
      }
      triggerTextDownload(
        "kjv-prophecy-guided-study-plans.md",
        lines.join("\r\n"),
        "text/markdown;charset=utf-8;"
      );
      showToast("📄 Downloaded 4 Guided Study Plans (.md)");
    });
  }

  const harmonyExportGuideBtn = document.getElementById("harmonyExportGuideBtn");
  if (harmonyExportGuideBtn) {
    harmonyExportGuideBtn.addEventListener("click", () => {
      loadVerseData().then(() => {
        const datasetMode = (harmonyDatasetSelect && harmonyDatasetSelect.value) ? harmonyDatasetSelect.value : "landmarks";
        const themeVal = (harmonyThemeSelect && harmonyThemeSelect.value) ? harmonyThemeSelect.value : "all";
        const q = harmonySearchInput ? harmonySearchInput.value.trim().toLowerCase() : "";
        const source = datasetMode === "all-ot-nt" ? buildDynamicOtNtHarmonies() : LANDMARK_HARMONIES;
        const filtered = source.filter(item => {
          if (themeVal !== "all" && item.theme !== themeVal) return false;
          if (q) {
            const hay = `${item.title} ${item.ot.label} ${item.nt.label} ${item.note} ${item.cat}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        const lines = [
          "# KJV Old Testament Prediction ↔ New Testament Fulfillment Harmony",
          `Total Harmonies: ${filtered.length}`,
          ""
        ];
        for (const item of filtered) {
          const otText = getPassageVerseTextString(item.ot.book, item.ot.ch, item.ot.from, item.ot.to);
          const ntText = getPassageVerseTextString(item.nt.book, item.nt.ch, item.nt.from, item.nt.to);
          lines.push(`## ${item.title} [${item.cat}]`);
          lines.push(`- **OT Prediction (${item.ot.label}):** ${otText}`);
          lines.push(`- **NT Fulfillment / Parallel (${item.nt.label}):** ${ntText}`);
          lines.push(`- **Harmony Note:** ${item.note}`);
          lines.push("");
        }
        triggerTextDownload(
          "kjv-ot-nt-prophecy-harmony.md",
          lines.join("\r\n"),
          "text/markdown;charset=utf-8;"
        );
        showToast(`📄 Downloaded ${filtered.length} OT↔NT Harmonies (.md)`);
      });
    });
  }

  const controlsPrintBtn = document.getElementById("controlsPrintBtn");
  if (controlsPrintBtn) {
    controlsPrintBtn.addEventListener("click", () => window.print());
  }
  const printViewBtn = document.getElementById("printViewBtn");
  if (printViewBtn) {
    printViewBtn.addEventListener("click", () => {
      if (typeof window.print === "function") {
        window.print();
      }
    });
  }

  // Audio Bible Reader (Read Chapter Aloud via Web Speech API)
  const bibleAudioToggleBtn = document.getElementById("bibleAudioToggleBtn");
  const bibleAudioStopBtn = document.getElementById("bibleAudioStopBtn");
  const bibleAudioSpeedSelect = document.getElementById("bibleAudioSpeedSelect");
  const bibleAudioVoiceSelect = document.getElementById("bibleAudioVoiceSelect");
  let audioReadingActive = false;
  let audioPaused = false;
  let audioVerseQueue = [];
  let audioCurrentIndex = 0;
  // Incremented whenever a session starts/stops so utterance events from a
  // cancelled (stale) session can never kill the session that replaced it.
  let audioSessionId = 0;
  let audioKeepaliveTimer = null;
  let audioWatchdogTimer = null;

  function clearSpeakingHighlight() {
    if (!bibleReaderBody) return;
    bibleReaderBody.querySelectorAll(".speaking-verse").forEach(el => {
      el.classList.remove("speaking-verse");
    });
  }

  function stopBibleAudioReader() {
    audioReadingActive = false;
    audioPaused = false;
    audioVerseQueue = [];
    audioCurrentIndex = 0;
    audioSessionId++;
    if (audioKeepaliveTimer) {
      clearInterval(audioKeepaliveTimer);
      audioKeepaliveTimer = null;
    }
    clearAudioWatchdog();
    try {
      if (typeof window.speechSynthesis !== "undefined") {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
    clearSpeakingHighlight();
    if (bibleAudioToggleBtn) {
      bibleAudioToggleBtn.textContent = "🔊 Read Aloud";
      bibleAudioToggleBtn.classList.remove("primary-button");
    }
    if (bibleAudioStopBtn) {
      bibleAudioStopBtn.hidden = true;
    }
  }

  function speakNextBibleVerse() {
    if (!audioReadingActive) {
      stopBibleAudioReader();
      return;
    }
    if (audioCurrentIndex >= audioVerseQueue.length) {
      // Natural end of the chapter: clean up and confirm, so a silent stop
      // is never mistaken for TTS failing.
      const finishedRef = `${bibleBook} ${bibleChapter}`;
      const finishedCount = audioVerseQueue.length;
      stopBibleAudioReader();
      showToast(`✅ Finished reading ${finishedRef} (${finishedCount} verses)`);
      return;
    }
    const vEntry = audioVerseQueue[audioCurrentIndex];
    clearSpeakingHighlight();
    const domItem = document.getElementById(`bible-v-${vEntry.verse}`);
    if (domItem) {
      domItem.classList.add("speaking-verse");
      if (typeof domItem.scrollIntoView === "function") {
        domItem.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    if (typeof window.SpeechSynthesisUtterance === "undefined" || typeof window.speechSynthesis === "undefined") {
      stopBibleAudioReader();
      return;
    }
    const sid = audioSessionId;
    const utter = new window.SpeechSynthesisUtterance(
      `${ audioCurrentIndex === 0 ? `${bibleBook} chapter ${bibleChapter}. ` : "" }Verse ${vEntry.verse}. ${vEntry.text}`
    );
    const rate = bibleAudioSpeedSelect ? Number(bibleAudioSpeedSelect.value) || 1 : 1;
    utter.rate = rate;
    const chosenVoice = resolveAudioVoice();
    if (chosenVoice) {
      utter.voice = chosenVoice;
      if (chosenVoice.lang) utter.lang = chosenVoice.lang;
    }
    utter.onend = () => {
      if (!audioReadingActive || sid !== audioSessionId) return;
      audioCurrentIndex++;
      speakNextBibleVerse();
    };
    utter.onerror = ev => {
      // Events from a superseded session (our own cancel()/restart) must not
      // stop the current reading.
      if (sid !== audioSessionId) return;
      const err = ev && ev.error ? String(ev.error) : "";
      stopBibleAudioReader();
      if (err && err !== "interrupted" && err !== "canceled" && err !== "end-of-stream") {
        showToast(`🔇 Audio reading failed (${err})`);
      }
    };
    window.speechSynthesis.speak(utter);
    armBibleAudioWatchdog(sid, utter);
  }

  function clearAudioWatchdog() {
    if (audioWatchdogTimer) {
      clearTimeout(audioWatchdogTimer);
      audioWatchdogTimer = null;
    }
  }

  // speak() can be accepted and then produce nothing (stuck queue, missing
  // voices, blocked output) with no error event. Nudge a pending utterance
  // after 700ms. If speech still never starts AND there are no voices yet,
  // allow one extra window: the TTS service may be binding lazily (Android
  // starts it on first speak) or voices may load late (iOS) — re-trigger the
  // utterance once if it was dropped, then fail with actionable guidance.
  function armBibleAudioWatchdog(sid, utter) {
    clearAudioWatchdog();
    let extended = false;
    const bail = () => sid !== audioSessionId || !audioReadingActive || audioPaused;
    const synth = () => { try { return window.speechSynthesis; } catch (_) { return null; } };
    const voiceCount = () => {
      const ss = synth();
      try {
        return ss && typeof ss.getVoices === "function" ? ss.getVoices().length : -1;
      } catch (_) { return -1; }
    };
    const nudge = () => {
      const ss = synth();
      if (ss && !ss.speaking && ss.pending && typeof ss.resume === "function") {
        ss.resume(); // nudge a stuck queue (known Chrome quirk)
      }
    };
    const fail = () => {
      const voices = voiceCount();
      stopBibleAudioReader();
      showToast(voices === 0
        ? "🔇 No speech voices found — enable a text-to-speech voice on this device (Windows: Settings → Speech; macOS: Accessibility → Spoken Content; Android: TTS engine), then reload and try again."
        : "🔇 Browser accepted the read-aloud command but produced no sound. Check tab and system volume, then tap Read Aloud again.",
        voices === 0 ? 8000 : 6000);
    };
    const finalCheck = () => {
      audioWatchdogTimer = null;
      if (bail()) return;
      const ss = synth();
      if (ss && ss.speaking) return; // running fine
      if (!extended && voiceCount() === 0) {
        extended = true;
        if (ss && !ss.speaking && !ss.pending && utter && typeof ss.speak === "function") {
          try { ss.speak(utter); } catch (_) {}
        } else {
          nudge();
        }
        audioWatchdogTimer = setTimeout(finalCheck, 3000);
        return;
      }
      fail();
    };
    audioWatchdogTimer = setTimeout(() => {
      if (bail()) { audioWatchdogTimer = null; return; }
      nudge();
      audioWatchdogTimer = setTimeout(finalCheck, 1500);
    }, 700);
  }

  const AUDIO_VOICE_KEY = "kjvAudioVoiceURI";

  function storedAudioVoiceUri() {
    try {
      return (typeof localStorage !== "undefined" && localStorage.getItem(AUDIO_VOICE_KEY)) || "";
    } catch (_) { return ""; }
  }

  // Resolve the picked voice against the LIVE voice list at speak time — a
  // stored reference goes stale when OS voices are added/removed.
  function resolveAudioVoice() {
    try {
      const uri = storedAudioVoiceUri();
      if (!uri || typeof window.speechSynthesis === "undefined" ||
          typeof window.speechSynthesis.getVoices !== "function") return null;
      const voices = window.speechSynthesis.getVoices() || [];
      for (const v of voices) {
        if (v && v.voiceURI === uri) return v;
      }
    } catch (_) {}
    return null;
  }

  function populateBibleVoiceSelect() {
    if (!bibleAudioVoiceSelect) return;
    let voices = [];
    try {
      voices = (typeof window.speechSynthesis !== "undefined" &&
                typeof window.speechSynthesis.getVoices === "function")
        ? (window.speechSynthesis.getVoices() || []) : [];
    } catch (_) {}
    const keep = bibleAudioVoiceSelect.value || storedAudioVoiceUri();
    const seen = new Set();
    const items = [];
    for (const v of voices) {
      if (!v || !v.voiceURI || seen.has(v.voiceURI)) continue;
      seen.add(v.voiceURI);
      items.push(v);
    }
    // English voices first (KJV text), then by language and name.
    items.sort((a, b) => {
      const ae = String(a.lang || "").toLowerCase().startsWith("en") ? 0 : 1;
      const be = String(b.lang || "").toLowerCase().startsWith("en") ? 0 : 1;
      if (ae !== be) return ae - be;
      const al = String(a.lang || ""), bl = String(b.lang || "");
      if (al !== bl) return al < bl ? -1 : 1;
      return String(a.name || "").localeCompare(String(b.name || ""));
    });
    bibleAudioVoiceSelect.innerHTML = "";
    const def = document.createElement("option");
    def.value = "";
    def.textContent = "Default voice";
    bibleAudioVoiceSelect.appendChild(def);
    for (const v of items) {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = `${v.name || v.voiceURI} (${v.lang || "?"})`;
      bibleAudioVoiceSelect.appendChild(opt);
    }
    bibleAudioVoiceSelect.value = items.some(v => v.voiceURI === keep) ? keep : "";
  }

  function startAudioKeepalive() {
    if (audioKeepaliveTimer) return;
    // Chrome silently pauses speech synthesis after ~15s of continuous
    // output; nudge it back unless the user paused on purpose.
    audioKeepaliveTimer = setInterval(() => {
      if (!audioReadingActive || audioPaused) return;
      try {
        if (window.speechSynthesis.speaking && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch (_) {}
    }, 10000);
  }

  function beginBibleAudioReading(preVerses) {
    const verses = preVerses && preVerses.length
      ? preVerses
      : chapterVerses(bibleBook, bibleChapter);
    if (!verses.length) {
      showToast(`🔊 No verse text available for ${bibleBook} ${bibleChapter}`);
      return;
    }
    audioSessionId++;
    const mySid = audioSessionId;
    let speakAfterCancel = false;
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        // Leftover speech: cancel first, then start shortly after — some
        // browsers drop speak() calls made in the same tick as cancel().
        window.speechSynthesis.cancel();
        speakAfterCancel = true;
      }
    } catch (_) {}
    audioVerseQueue = verses;
    audioCurrentIndex = 0;
    audioReadingActive = true;
    audioPaused = false;
    bibleAudioToggleBtn.textContent = "⏸️ Pause Audio";
    bibleAudioToggleBtn.classList.add("primary-button");
    if (bibleAudioStopBtn) bibleAudioStopBtn.hidden = false;
    showToast(`🔊 Reading ${bibleBook} ${bibleChapter} aloud (${verses.length} verses)`);
    startAudioKeepalive();
    if (speakAfterCancel) {
      setTimeout(() => {
        // Session guard: if the user stopped/restarted within the window,
        // this stale timer must not speak into the new session.
        if (mySid === audioSessionId && audioReadingActive && !audioPaused) {
          speakNextBibleVerse();
        }
      }, 80);
    } else {
      speakNextBibleVerse();
    }
  }

  if (bibleAudioToggleBtn) {
    bibleAudioToggleBtn.addEventListener("click", () => {
      if (typeof window.speechSynthesis === "undefined" || typeof window.SpeechSynthesisUtterance === "undefined") {
        showToast("🔊 Browser Speech Synthesis is not available in this environment");
        return;
      }
      if (!audioReadingActive) {
        const ready = chapterVerses(bibleBook, bibleChapter);
        if (ready.length) {
          // Verse text already loaded — start inside this user gesture so
          // iOS/Safari (speak() must run during a gesture) works.
          beginBibleAudioReading(ready);
        } else {
          // iOS/Safari only allow speak() during a user gesture, and a promise
          // callback is no longer one — starting there fails SILENTLY. Load the
          // text instead and ask for a second tap (that tap carries the gesture).
          showToast("⏳ Loading verse text — tap Read Aloud again to start");
          loadVerseData().catch(err => {
            showToast(`🔊 Could not start reading: ${err && err.message ? err.message : err}`);
          });
        }
      } else if (!audioPaused) {
        audioPaused = true;
        window.speechSynthesis.pause();
        bibleAudioToggleBtn.textContent = "▶️ Resume Audio";
      } else {
        audioPaused = false;
        if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
          // Pause landed before the first verse started — start it now.
          speakNextBibleVerse();
        } else {
          window.speechSynthesis.resume();
        }
        bibleAudioToggleBtn.textContent = "⏸️ Pause Audio";
      }
    });
  }

  if (bibleAudioStopBtn) {
    bibleAudioStopBtn.addEventListener("click", () => {
      stopBibleAudioReader();
      showToast("⏹️ Stopped audio reading");
    });
  }

  if (bibleAudioVoiceSelect) {
    populateBibleVoiceSelect();
    try {
      if (typeof window.speechSynthesis !== "undefined" &&
          typeof window.speechSynthesis.addEventListener === "function") {
        // Voices often arrive after page load (Chrome) or once the TTS
        // service binds (Android) — rebuild the list when they do.
        window.speechSynthesis.addEventListener("voiceschanged", populateBibleVoiceSelect);
      }
    } catch (_) {}
    bibleAudioVoiceSelect.addEventListener("change", () => {
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(AUDIO_VOICE_KEY, bibleAudioVoiceSelect.value || "");
        }
      } catch (_) {}
      const sel = bibleAudioVoiceSelect.options[bibleAudioVoiceSelect.selectedIndex];
      showToast(`🗣️ Voice: ${sel ? sel.textContent : "Default voice"}`);
    });
  }

  // Feature 5: Random Prophecy Discovery Button
  const randomProphecyBtn = document.getElementById("randomProphecyBtn");
  if (randomProphecyBtn) {
    randomProphecyBtn.addEventListener("click", () => {
      const prophecyRows = data.filter(r => r.category !== "No explicit prophecy");
      if (!prophecyRows.length) return;
      const pick = prophecyRows[Math.floor(Math.random() * prophecyRows.length)];
      const spans = parsePassage(pick.book, pick.chapter, pick.passage);
      const firstV = spans.length ? spans[0].from : 1;
      window.__openInBibleMode(pick.book, pick.chapter, firstV, true);
      showToast(`🎲 Random Prophecy: ${pick.book} ${pick.passage} (${pick.category})`);
    });
  }

  // Feature 6: Shareable Deep-Link URL Hash State & Copy Share Link Button
  function syncUrlHashState() {
    try {
      if (typeof history !== "undefined" && typeof history.replaceState === "function") {
        let hash = `#mode=${encodeURIComponent(currentViewMode)}`;
        if (currentViewMode === "bible" || currentViewMode === "split") {
          hash += `&book=${encodeURIComponent(bibleBook)}&ch=${encodeURIComponent(bibleChapter)}`;
        } else if (currentViewMode === "concordance" && concActiveWord) {
          hash += `&word=${encodeURIComponent(concActiveWord)}`;
        }
        history.replaceState(null, "", hash);
      }
    } catch (_) {}
  }

  const copyShareLinkBtn = document.getElementById("copyShareLinkBtn");
  if (copyShareLinkBtn) {
    copyShareLinkBtn.addEventListener("click", () => {
      syncUrlHashState();
      const url = typeof location !== "undefined" && location.href ? location.href : "";
      if (typeof navigator !== "undefined" && navigator.share) {
        navigator.share({ title: document.title, text: "KJV Prophecy Tracker", url })
          .catch(() => copyTextToClipboard(url, "🔗 Shareable deep-link URL copied!"));
        return;
      }
      copyTextToClipboard(url, "🔗 Shareable deep-link URL copied!");
    });
  }

  const toggleFiltersBtn = document.getElementById("toggleFiltersBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const backToTopBtn = document.getElementById("backToTopBtn");

  if (toggleFiltersBtn) {
    toggleFiltersBtn.addEventListener("click", () => {
      const collapsed = document.body.classList.toggle("filters-collapsed");
      toggleFiltersBtn.classList.toggle("active", !collapsed);
      toggleFiltersBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
      toggleFiltersBtn.textContent = collapsed ? "⚙️ Show Filters ▸" : "⚙️ Filters ▾";
    });
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (document.documentElement) {
      if (isDark) document.documentElement.setAttribute("data-theme", "dark");
      else document.documentElement.removeAttribute("data-theme");
    }
    if (themeToggleBtn) {
      themeToggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
      themeToggleBtn.classList.toggle("active", isDark);
    }
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("kjvTrackerTheme", isDark ? "dark" : "light");
      }
    } catch (_) {}
  }

  try {
    let savedTheme = null;
    if (typeof localStorage !== "undefined") {
      savedTheme = localStorage.getItem("kjvTrackerTheme");
    }
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    } else if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      // No explicit choice yet: follow the operating system's setting
      // without persisting it, so a later OS change is still respected.
      applyTheme("dark");
      if (typeof localStorage !== "undefined") {
        localStorage.removeItem("kjvTrackerTheme");
      }
    }
  } catch (_) {}

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDark = document.documentElement && document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark");
    });
  }

  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      backToTopBtn.hidden = !(window.scrollY > 360);
    });
    backToTopBtn.addEventListener("click", () => {
      if (typeof window.scrollTo === "function") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }


  /* ============================================================
     Feature block: row stars + notes, timeline cross-links,
     thematic threads, parallel passages, quiz, statistics,
     preset capture/restore, and the window hooks 12-features.js
     needs. Lives just before the first renderTable() so the
     tracker:rendered listener is registered before first paint.
     ============================================================ */

  /* ---------- Row bookmark stars + note dialog ---------- */
  const rowNoteDialog = document.getElementById("rowNoteDialog");
  const rowNoteTitle = document.getElementById("rowNoteTitle");
  const rowNoteText = document.getElementById("rowNoteText");
  let noteDialogPos = null;

  function openRowNoteDialog(book, chapter, passage) {
    if (!rowNoteDialog) return;
    noteDialogPos = { book, chapter, passage };
    const key = rowMarkKey(book, chapter, passage);
    rowNoteTitle.textContent = `Note — ${book} ${passage}`;
    rowNoteText.value = rowBookmarks[key] || "";
    const removeBtn = document.getElementById("rowNoteRemoveBtn");
    if (removeBtn) removeBtn.hidden = !Object.prototype.hasOwnProperty.call(rowBookmarks, key);
    rowNoteDialog.hidden = false;
    rowNoteText.focus();
  }

  function closeRowNoteDialog() {
    if (rowNoteDialog) rowNoteDialog.hidden = true;
    noteDialogPos = null;
  }

  if (rowNoteDialog) {
    const saveBtn = document.getElementById("rowNoteSaveBtn");
    const removeBtn = document.getElementById("rowNoteRemoveBtn");
    const cancelBtn = document.getElementById("rowNoteCloseBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        if (!noteDialogPos) return closeRowNoteDialog();
        const key = rowMarkKey(noteDialogPos.book, noteDialogPos.chapter, noteDialogPos.passage);
        rowBookmarks[key] = rowNoteText.value;
        saveJsonStorage("kjvRowBookmarks", rowBookmarks);
        closeRowNoteDialog();
        injectRowStars();
        if (activeStudyHubTab === "workspace") renderWorkspacePane();
        showToast("📝 Note saved");
      });
    }
    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        if (!noteDialogPos) return closeRowNoteDialog();
        const key = rowMarkKey(noteDialogPos.book, noteDialogPos.chapter, noteDialogPos.passage);
        delete rowBookmarks[key];
        saveJsonStorage("kjvRowBookmarks", rowBookmarks);
        closeRowNoteDialog();
        injectRowStars();
        if (activeStudyHubTab === "workspace") renderWorkspacePane();
        showToast("Bookmark removed");
      });
    }
    if (cancelBtn) cancelBtn.addEventListener("click", closeRowNoteDialog);
    rowNoteDialog.addEventListener("keydown", ev => {
      if (ev.key === "Escape") {
        ev.stopPropagation();
        closeRowNoteDialog();
      }
    });
    rowNoteDialog.addEventListener("click", ev => {
      if (ev.target === rowNoteDialog) closeRowNoteDialog();
    });
  }

  function injectRowStars() {
    const table = document.getElementById("tableBody");
    if (!table) return;
    table.querySelectorAll(".row-star, .row-note-btn").forEach(el => el.remove());
    for (const tr of table.querySelectorAll("tr[data-passage]")) {
      const td = tr.querySelector("td.book");
      if (!td) continue;
      const book = tr.dataset.book;
      const chapter = tr.dataset.chapter;
      const passage = tr.dataset.passage;
      const key = rowMarkKey(book, chapter, passage);
      const starred = Object.prototype.hasOwnProperty.call(rowBookmarks, key);
      const star = document.createElement("button");
      star.type = "button";
      star.className = "row-star" + (starred ? " on" : "");
      star.textContent = starred ? "\u2b50" : "\u2606";
      star.title = "Bookmark or unbookmark this tracker row";
      star.setAttribute("aria-pressed", starred ? "true" : "false");
      star.addEventListener("click", ev => {
        ev.stopPropagation();
        if (Object.prototype.hasOwnProperty.call(rowBookmarks, key)) {
          delete rowBookmarks[key];
          showToast(`Removed bookmark: ${book} ${passage}`);
        } else {
          rowBookmarks[key] = "";
          showToast(`\u2b50 Bookmarked ${book} ${passage}`);
        }
        saveJsonStorage("kjvRowBookmarks", rowBookmarks);
        injectRowStars();
        if (activeStudyHubTab === "workspace") renderWorkspacePane();
      });
      star.addEventListener("keydown", ev => {
        if (ev.key === "Enter" || ev.key === " ") ev.stopPropagation();
      });
      td.insertBefore(star, td.firstChild);
      if (starred) {
        const noteBtn = document.createElement("button");
        noteBtn.type = "button";
        noteBtn.className = "row-note-btn";
        noteBtn.textContent = "\u270e";
        noteBtn.title = "Edit note for this row";
        noteBtn.setAttribute("aria-label", `Edit note for ${book} ${passage}`);
        noteBtn.addEventListener("click", ev => {
          ev.stopPropagation();
          openRowNoteDialog(book, chapter, passage);
        });
        noteBtn.addEventListener("keydown", ev => {
          if (ev.key === "Enter" || ev.key === " ") ev.stopPropagation();
        });
        td.insertBefore(noteBtn, star.nextSibling);
      }
    }
  }
  document.addEventListener("tracker:rendered", injectRowStars);

  function appendRowBookmarksSection() {
    if (!hubWorkspacePane) return;
    const keys = Object.keys(rowBookmarks);
    const head = document.createElement("h3");
    head.style.margin = "14px 0 8px";
    head.textContent = `\u2b50 Bookmarked Tracker Rows (${keys.length})`;
    hubWorkspacePane.appendChild(head);
    if (!keys.length) {
      const p = document.createElement("p");
      p.className = "verse-note";
      p.textContent = "Star any row in the Tracker table to bookmark it here with an optional note.";
      hubWorkspacePane.appendChild(p);
      return;
    }
    for (const key of keys) {
      const parts = key.split("|");
      const book = parts[0];
      const chapter = parts[1];
      const passage = parts.slice(2).join("|");
      const card = document.createElement("div");
      card.className = "studyplan-card";
      const strong = document.createElement("strong");
      strong.textContent = passage && passage !== "\u2014"
        ? `${book} ${passage}`
        : `${book} ${chapter}`;
      card.appendChild(strong);
      const note = document.createElement("p");
      note.textContent = rowBookmarks[key] || "No note yet.";
      card.appendChild(note);
      const btns = document.createElement("div");
      btns.style.display = "flex";
      btns.style.gap = "6px";
      btns.style.flexWrap = "wrap";
      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "preset-btn";
      openBtn.textContent = "📋 Show in Tracker";
      openBtn.addEventListener("click", () => {
        const row = data.find(r =>
          r.book === book && String(r.chapter) === chapter && r.passage === passage);
        if (row) jumpToTrackerForRow(row, false);
      });
      btns.appendChild(openBtn);
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "preset-btn";
      editBtn.textContent = "\u270e Edit note";
      editBtn.addEventListener("click", () => openRowNoteDialog(book, chapter, passage));
      btns.appendChild(editBtn);
      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "preset-btn";
      rmBtn.textContent = "\u2715 Remove";
      rmBtn.addEventListener("click", () => {
        delete rowBookmarks[key];
        saveJsonStorage("kjvRowBookmarks", rowBookmarks);
        injectRowStars();
        renderWorkspacePane();
        showToast("Bookmark removed");
      });
      btns.appendChild(rmBtn);
      card.appendChild(btns);
      hubWorkspacePane.appendChild(card);
    }
  }

  /* ---------- Timeline \u2194 Tracker cross-links ---------- */
  let lastTimelineEraId = null;
  const backToTimelineBtn = document.getElementById("backToTimelineBtn");

  function jumpToTrackerForRow(r, fromTimeline) {
    if (fromTimeline !== false) lastTimelineEraId = activeTimelineEraId;
    resetButton.click();
    if (searchScopeFilter) searchScopeFilter.value = "passage";
    if (searchBox) searchBox.value = `${r.book} ${r.passage}`;
    currentPage = 1;
    renderTable();
    setViewMode("tracker");
    const table = document.getElementById("tableBody");
    if (table) {
      for (const tr of table.querySelectorAll("tr[data-passage]")) {
        if (tr.dataset.book === r.book &&
            tr.dataset.chapter === String(r.chapter) &&
            tr.dataset.passage === r.passage) {
          tr.classList.add("row-flash");
          if (typeof tr.scrollIntoView === "function") {
            tr.scrollIntoView({ block: "center" });
          }
          setTimeout(() => tr.classList.remove("row-flash"), 2400);
        }
      }
    }
    if (fromTimeline !== false && backToTimelineBtn) backToTimelineBtn.hidden = false;
    showToast(`📋 Filtered tracker to ${r.book} ${r.passage}`);
  }

  if (backToTimelineBtn) {
    backToTimelineBtn.addEventListener("click", () => {
      if (lastTimelineEraId) activeTimelineEraId = lastTimelineEraId;
      setViewMode("timeline");
      renderTimelineMode(false);
      backToTimelineBtn.hidden = true;
    });
  }

  /* ---------- Thematic thread panel (concordance) ---------- */
  const concThreadBtn = document.getElementById("concThreadBtn");
  const threadPanel = document.getElementById("threadPanel");

  function renderThreadPanel() {
    if (!threadPanel) return;
    const entry = LEXICON_MAP.get(concActiveWord);
    threadPanel.innerHTML = "";
    if (!entry) {
      threadPanel.hidden = true;
      return;
    }
    const head = document.createElement("div");
    head.className = "thread-head";
    const title = document.createElement("strong");
    title.textContent = `🧵 Thematic Thread: ${entry.title}`;
    head.appendChild(title);
    const strongs = document.createElement("span");
    strongs.className = "thread-strongs";
    strongs.textContent = entry.strongs;
    head.appendChild(strongs);
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "verse-close";
    closeBtn.setAttribute("aria-label", "Close thematic thread");
    closeBtn.textContent = "\u00d7";
    closeBtn.addEventListener("click", () => { threadPanel.hidden = true; });
    head.appendChild(closeBtn);
    threadPanel.appendChild(head);
    const desc = document.createElement("p");
    desc.className = "thread-desc";
    desc.textContent = entry.desc;
    threadPanel.appendChild(desc);

    const forms = entry.forms.map(f => f.toLowerCase());

    const addSection = (heading, chips) => {
      const sec = document.createElement("div");
      sec.className = "thread-section";
      const h = document.createElement("h4");
      h.textContent = heading;
      sec.appendChild(h);
      if (!chips.length) {
        const empty = document.createElement("p");
        empty.className = "thread-empty";
        empty.textContent = "No matches in this dataset.";
        sec.appendChild(empty);
      } else {
        const wrap = document.createElement("div");
        wrap.className = "thread-chips";
        for (const c of chips) wrap.appendChild(c);
        sec.appendChild(wrap);
      }
      threadPanel.appendChild(sec);
    };

    const rowHits = data.filter(r =>
      r.category !== "No explicit prophecy" &&
      forms.some(f =>
        `${r.prophecy} ${r.fulfillment} ${r.passage}`.toLowerCase().includes(f)));
    const rowChips = rowHits.slice(0, 12).map(r => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "thread-chip";
      chip.textContent = `${r.book} ${r.passage}`;
      chip.title = r.prophecy;
      chip.addEventListener("click", () => jumpToTrackerForRow(r, false));
      return chip;
    });
    if (rowHits.length > 12) {
      const more = document.createElement("span");
      more.className = "thread-chip static";
      more.textContent = `+${rowHits.length - 12} more`;
      rowChips.push(more);
    }
    addSection(`📋 Tracker rows (${rowHits.length})`, rowChips);

    const eraHits = PROPHETIC_TIMELINE_ERAS.filter(e => rowHits.some(r => e.match(r)));
    const eraChips = eraHits.map(era => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "thread-chip";
      chip.textContent = era.title || era.id;
      chip.addEventListener("click", () => {
        activeTimelineEraId = era.id;
        setViewMode("timeline");
        renderTimelineMode(false);
      });
      return chip;
    });
    addSection(`🕰\ufe0f Timeline eras (${eraHits.length})`, eraChips);

    const harmHits = LANDMARK_HARMONIES.filter(h =>
      forms.some(f =>
        `${h.title} ${h.note} ${h.ot.label} ${h.nt.label}`.toLowerCase().includes(f)));
    const harmChips = harmHits.map(h => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "thread-chip";
      chip.textContent = h.title;
      chip.title = `${h.ot.label} \u2192 ${h.nt.label}`;
      chip.addEventListener("click", () => {
        if (harmonySearchInput) harmonySearchInput.value = h.title;
        setViewMode("harmony");
        renderHarmonyMode(false);
      });
      return chip;
    });
    addSection(`🔗 OT\u2194NT harmonies (${harmHits.length})`, harmChips);
  }

  if (concThreadBtn) {
    concThreadBtn.addEventListener("click", () => {
      renderThreadPanel();
      if (threadPanel) threadPanel.hidden = false;
    });
  }

  /* ---------- Parallel passages strip (verse panel) ---------- */
  function parallelRefOverlaps(d, side) {
    if (!side || side.book !== d.book) return false;
    const dStart = d.chapter;
    const dEnd = d.endChapter || d.chapter;
    if (side.ch < dStart || side.ch > dEnd) return false;
    if (side.ch === dStart && side.ch === dEnd && d.from != null && side.from != null) {
      const dTo = d.to != null ? d.to : d.from;
      const sTo = side.to != null ? side.to : side.from;
      return side.from <= dTo && sTo >= d.from;
    }
    return true;
  }

  document.addEventListener("verse-panel:opened", ev => {
    const box = document.getElementById("versePanelParallel");
    if (!box) return;
    const d = ev.detail || {};
    const hits = [];
    for (const h of LANDMARK_HARMONIES) {
      if (parallelRefOverlaps(d, h.ot)) {
        hits.push({ other: h.nt, title: h.title, kind: "fulfilled in" });
      } else if (parallelRefOverlaps(d, h.nt)) {
        hits.push({ other: h.ot, title: h.title, kind: "predicted in" });
      }
    }
    if (!hits.length) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    box.hidden = false;
    box.innerHTML = "";
    const label = document.createElement("span");
    label.className = "parallel-label";
    label.textContent = "📖 Parallel passages:";
    box.appendChild(label);
    for (const hit of hits.slice(0, 6)) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "parallel-chip";
      chip.textContent = `${hit.other.label} (${hit.kind})`;
      chip.title = hit.title;
      chip.addEventListener("click", () => {
        showReference({
          book: hit.other.book,
          chapter: hit.other.ch,
          from: hit.other.from,
          to: hit.other.to,
          label: hit.other.label
        });
      });
      box.appendChild(chip);
    }
  });

  /* ---------- Quiz & flashcards (Study Hub) ---------- */
  let quizMode = "book";
  let quizStats = loadJsonStorage("kjvQuizStats", { asked: 0, correct: 0 });
  let quizCurrent = null;

  function quizShuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function buildQuizQuestion() {
    if (quizMode === "cards") {
      if (!savedBookmarks.length) return null;
      const bm = savedBookmarks[Math.floor(Math.random() * savedBookmarks.length)];
      return {
        kind: "reveal",
        prompt: bm.ref,
        sub: "Flashcard \u2014 reveal the verse, then grade yourself.",
        answer: bm.text || "(no text stored for this bookmark)"
      };
    }
    if (quizMode === "otnt") {
      if (!LANDMARK_HARMONIES.length) return null;
      const h = LANDMARK_HARMONIES[Math.floor(Math.random() * LANDMARK_HARMONIES.length)];
      const others = LANDMARK_HARMONIES.filter(x => x !== h).map(x => x.nt.label);
      const opts = quizShuffle([h.nt.label].concat(quizShuffle(others).slice(0, 3)));
      return {
        kind: "choice",
        prompt: `OT prophecy: ${h.ot.label}`,
        sub: `${h.title} \u2014 where is it fulfilled in the New Testament?`,
        answer: h.nt.label,
        options: opts
      };
    }
    const pool = data.filter(r =>
      r.category !== "No explicit prophecy" && r.passage !== "\u2014");
    if (!pool.length) return null;
    const r = pool[Math.floor(Math.random() * pool.length)];
    if (quizMode === "status") {
      const cats = pack11CategoryOrder.filter(c =>
        c !== "No explicit prophecy" && c !== r.category && data.some(x => x.category === c));
      const opts = quizShuffle([r.category].concat(quizShuffle(cats).slice(0, 3)));
      return {
        kind: "choice",
        prompt: `${r.book} ${r.passage}`,
        sub: r.prophecy,
        answer: r.category,
        options: opts
      };
    }
    const books = [...new Set(data.map(x => x.book))].filter(b => b !== r.book);
    const opts = quizShuffle([r.book].concat(quizShuffle(books).slice(0, 3)));
    return {
      kind: "choice",
      prompt: `Which book? Chapter ${r.chapter}, passage ${r.passage}`,
      sub: r.prophecy,
      answer: r.book,
      options: opts
    };
  }

  function renderQuizPane() {
    const pane = document.getElementById("hubQuizPane");
    if (!pane) return;
    pane.innerHTML = "";

    const toolbar = document.createElement("div");
    toolbar.className = "quiz-toolbar";
    const modes = [
      ["book", "📖 Guess the Book"],
      ["status", "🎯 Guess the Status"],
      ["otnt", "🔁 OT \u2192 NT Prophecy"],
      ["cards", "🏉 Bookmark Flashcards"]
    ];
    for (const [id, label] of modes) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-mode-btn" + (quizMode === id ? " active" : "");
      b.textContent = label;
      b.addEventListener("click", () => {
        quizMode = id;
        quizCurrent = null;
        renderQuizPane();
      });
      toolbar.appendChild(b);
    }
    const score = document.createElement("span");
    score.className = "quiz-score";
    score.textContent = `Score: ${quizStats.correct}/${quizStats.asked}`;
    toolbar.appendChild(score);
    pane.appendChild(toolbar);

    if (!quizCurrent) quizCurrent = buildQuizQuestion();
    if (!quizCurrent) {
      const empty = document.createElement("p");
      empty.className = "verse-note";
      empty.textContent = quizMode === "cards"
        ? "No bookmarks yet \u2014 star a verse in the verse panel or a row in the Tracker, then come back."
        : "No quiz material available.";
      pane.appendChild(empty);
      return;
    }

    const card = document.createElement("div");
    card.className = "quiz-card";
    const q = document.createElement("div");
    q.className = "quiz-question";
    q.textContent = quizCurrent.prompt;
    card.appendChild(q);
    const sub = document.createElement("div");
    sub.className = "quiz-sub";
    sub.textContent = quizCurrent.sub;
    card.appendChild(sub);

    const finish = correct => {
      quizStats.asked += 1;
      if (correct) quizStats.correct += 1;
      saveJsonStorage("kjvQuizStats", quizStats);
      touchStudyStreak();
      quizCurrent = null;
      renderQuizPane();
    };

    if (quizCurrent.kind === "reveal") {
      const back = document.createElement("div");
      back.className = "flashcard-back";
      back.hidden = true;
      back.textContent = quizCurrent.answer;
      card.appendChild(back);
      const revealBtn = document.createElement("button");
      revealBtn.type = "button";
      revealBtn.className = "quiz-next";
      revealBtn.textContent = "Flip card \u2192 show verse";
      revealBtn.addEventListener("click", () => {
        back.hidden = false;
        revealBtn.hidden = true;
        got.hidden = false;
        missed.hidden = false;
      });
      card.appendChild(revealBtn);
      const got = document.createElement("button");
      got.type = "button";
      got.className = "quiz-next";
      got.textContent = "😊 Got it";
      got.hidden = true;
      got.addEventListener("click", () => finish(true));
      card.appendChild(got);
      const missed = document.createElement("button");
      missed.type = "button";
      missed.className = "quiz-next";
      missed.textContent = "😭 Missed it";
      missed.hidden = true;
      missed.addEventListener("click", () => finish(false));
      card.appendChild(missed);
    } else {
      const optsWrap = document.createElement("div");
      optsWrap.className = "quiz-options";
      let answered = false;
      for (const opt of quizCurrent.options) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "quiz-option";
        b.textContent = opt;
        b.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const correct = opt === quizCurrent.answer;
          for (const child of optsWrap.children) {
            child.disabled = true;
            if (child.textContent === quizCurrent.answer) child.classList.add("correct");
          }
          if (!correct) b.classList.add("wrong");
          const fb = document.createElement("div");
          fb.className = "quiz-feedback " + (correct ? "ok" : "no");
          fb.textContent = correct
            ? `\u2705 Correct! ${quizCurrent.answer}`
            : `\u274c The answer was: ${quizCurrent.answer}`;
          card.appendChild(fb);
          const next = document.createElement("button");
          next.type = "button";
          next.className = "quiz-next";
          next.textContent = "Next question \u2192";
          next.addEventListener("click", () => finish(correct));
          card.appendChild(next);
        });
        optsWrap.appendChild(b);
      }
      card.appendChild(optsWrap);
    }
    pane.appendChild(card);
  }
  window.__renderQuizPane = renderQuizPane;

  /* ---------- Fulfillment statistics dashboard ---------- */
  function renderStatsPane() {
    const pane = document.getElementById("hubStatsPane");
    if (!pane) return;
    pane.innerHTML = "";

    const counts = {};
    for (const r of data) counts[r.category] = (counts[r.category] || 0) + 1;
    const total = data.length || 1;
    const fulfilled = counts["Fulfilled"] || 0;
    const future = counts["Future"] || 0;
    const ongoing = (counts["Ongoing"] || 0) + (counts["Partial / ongoing"] || 0);
    const conditional = counts["Conditional"] || 0;
    const disputed = counts["Disputed"] || 0;
    const restatement = counts["Restatement"] || 0;
    const none = counts["No explicit prophecy"] || 0;

    const kpis = document.createElement("div");
    kpis.className = "stats-kpis";
    const kpi = (value, label) => {
      const box = document.createElement("div");
      box.className = "stats-kpi";
      const strong = document.createElement("strong");
      strong.textContent = String(value);
      const span = document.createElement("span");
      span.textContent = label;
      box.appendChild(strong);
      box.appendChild(span);
      return box;
    };
    kpis.appendChild(kpi(total.toLocaleString(), "Total rows"));
    kpis.appendChild(kpi(`${Math.round((fulfilled / total) * 100)}%`, "Fulfilled"));
    kpis.appendChild(kpi(future.toLocaleString(), "Future"));
    kpis.appendChild(kpi(new Set(data.map(r => r.book)).size, "Books covered"));
    pane.appendChild(kpis);

    const grid = document.createElement("div");
    grid.className = "stats-grid";

    // Overall donut
    const donutCard = document.createElement("div");
    donutCard.className = "stats-card";
    const donutTitle = document.createElement("h4");
    donutTitle.textContent = "Overall fulfillment mix";
    donutCard.appendChild(donutTitle);
    const donutWrap = document.createElement("div");
    donutWrap.className = "stats-donut-wrap";
    const donut = document.createElement("div");
    donut.className = "stats-donut";
    donut.dataset.total = total.toLocaleString();
    const segs = [
      ["Fulfilled", fulfilled, "#16a34a"],
      ["Future", future, "#dc2626"],
      ["Ongoing / Partial", ongoing, "#f59e0b"],
      ["Conditional", conditional, "#0ea5e9"],
      ["Disputed", disputed, "#a855f7"],
      ["Restatement", restatement, "#64748b"],
      ["No explicit prophecy", none, "#e2e8f0"]
    ];
    let acc = 0;
    const stops = [];
    for (const seg of segs) {
      const pct = (seg[1] / total) * 100;
      stops.push(`${seg[2]} ${acc}% ${acc + pct}%`);
      acc += pct;
    }
    donut.style.background = `conic-gradient(${stops.join(",")})`;
    donutWrap.appendChild(donut);
    const legend = document.createElement("ul");
    legend.className = "stats-legend";
    for (const seg of segs) {
      const li = document.createElement("li");
      const dot = document.createElement("span");
      dot.className = "dot";
      dot.style.background = seg[2];
      li.appendChild(dot);
      li.appendChild(document.createTextNode(`${seg[0]}: ${seg[1].toLocaleString()}`));
      legend.appendChild(li);
    }
    donutWrap.appendChild(legend);
    donutCard.appendChild(donutWrap);
    grid.appendChild(donutCard);

    // Per-era bars
    const eraCard = document.createElement("div");
    eraCard.className = "stats-card";
    const eraTitle = document.createElement("h4");
    eraTitle.textContent = "Fulfilled vs Future by prophetic era";
    eraCard.appendChild(eraTitle);
    for (const era of PROPHETIC_TIMELINE_ERAS) {
      const rows = data.filter(r =>
        r.category !== "No explicit prophecy" && era.match(r));
      if (!rows.length) continue;
      const f = rows.filter(r => r.category === "Fulfilled").length;
      const fu = rows.filter(r => r.category === "Future").length;
      const o = rows.length - f - fu;
      const rowEl = document.createElement("div");
      rowEl.className = "stats-era-row";
      const name = document.createElement("div");
      name.className = "stats-era-name";
      name.textContent = era.title || era.id;
      name.title = era.title || era.id;
      rowEl.appendChild(name);
      const track = document.createElement("div");
      track.className = "stats-bar-track";
      const mkFill = (n, color) => {
        const el = document.createElement("div");
        el.className = "stats-bar-fill";
        el.style.width = `${(n / rows.length) * 100}%`;
        el.style.background = color;
        return el;
      };
      track.appendChild(mkFill(f, "#16a34a"));
      track.appendChild(mkFill(fu, "#dc2626"));
      track.appendChild(mkFill(o, "#f59e0b"));
      rowEl.appendChild(track);
      const num = document.createElement("div");
      num.className = "stats-bar-num";
      num.textContent = `${f}F / ${fu}Fut`;
      rowEl.appendChild(num);
      eraCard.appendChild(rowEl);
    }
    grid.appendChild(eraCard);

    // Per-book bars
    const bookCard = document.createElement("div");
    bookCard.className = "stats-card";
    const bookTitle = document.createElement("h4");
    bookTitle.textContent = "Fulfilled vs Future by book";
    bookCard.appendChild(bookTitle);
    const scroll = document.createElement("div");
    scroll.className = "stats-scroll";
    for (const book of pack11BookOrder) {
      const rows = data.filter(r => r.book === book);
      if (!rows.length) continue;
      const f = rows.filter(r => r.category === "Fulfilled").length;
      const fu = rows.filter(r => r.category === "Future").length;
      const o = rows.length - f - fu;
      const rowEl = document.createElement("div");
      rowEl.className = "stats-bar-row";
      const label = document.createElement("span");
      label.className = "bar-label";
      label.textContent = book;
      label.title = book;
      rowEl.appendChild(label);
      const track = document.createElement("div");
      track.className = "stats-bar-track";
      const mkFill = (n, color) => {
        const el = document.createElement("div");
        el.className = "stats-bar-fill";
        el.style.width = `${(n / rows.length) * 100}%`;
        el.style.background = color;
        return el;
      };
      track.appendChild(mkFill(f, "#16a34a"));
      track.appendChild(mkFill(fu, "#dc2626"));
      track.appendChild(mkFill(o, "#f59e0b"));
      rowEl.appendChild(track);
      const num = document.createElement("span");
      num.className = "stats-bar-num";
      num.textContent = `${f}/${rows.length}`;
      rowEl.appendChild(num);
      scroll.appendChild(rowEl);
    }
    bookCard.appendChild(scroll);
    grid.appendChild(bookCard);

    pane.appendChild(grid);
  }
  window.__renderStatsPane = renderStatsPane;

  /* ---------- Filter preset capture / restore (used by 12) ---------- */
  function captureFilterState() {
    const cats = [];
    for (const entry of categoryInputs.entries()) {
      if (entry[1].input.checked) cats.push(entry[0]);
    }
    return {
      search: searchBox ? searchBox.value : "",
      scope: searchScopeFilter ? searchScopeFilter.value : "all",
      section: sectionFilter ? sectionFilter.value : "",
      book: bookFilterElement ? bookFilterElement.value : "",
      chapter: chapterFilter ? chapterFilter.value : "",
      theme: themeFilter ? themeFilter.value : "",
      cats: cats,
      opts: {
        prophecyOnly: prophecyOnly ? prophecyOnly.checked : false,
        unfulfilledOnly: unfulfilledOnly ? unfulfilledOnly.checked : false,
        messianicOnly: messianicOnly ? messianicOnly.checked : false,
        endTimesOnly: endTimesOnly ? endTimesOnly.checked : false,
        ntCrossRefOnly: ntCrossRefOnly ? ntCrossRefOnly.checked : false,
        multiVerseOnly: multiVerseOnly ? multiVerseOnly.checked : false,
        showTableXrefs: showTableXrefs ? showTableXrefs.checked : true,
        showTableConcs: showTableConcs ? showTableConcs.checked : true,
        expandAllXrefs: expandAllXrefsBox ? expandAllXrefsBox.checked : false
      }
    };
  }

  function restoreFilterState(st) {
    if (!st) return;
    if (searchBox) searchBox.value = st.search || "";
    if (searchScopeFilter) searchScopeFilter.value = st.scope || "all";
    if (sectionFilter) {
      sectionFilter.value = st.section || "";
      rebuildBookDropdownForSection();
    }
    if (bookFilterElement) {
      bookFilterElement.value = st.book || "";
      rebuildPack11ChapterFilter();
    }
    if (chapterFilter) chapterFilter.value = st.chapter || "";
    if (themeFilter) themeFilter.value = st.theme || "";
    const wanted = new Set(
      st.cats && st.cats.length ? st.cats : pack11CategoryOrder);
    setCategoriesChecked(cat => wanted.has(cat));
    const o = st.opts || {};
    if (prophecyOnly) prophecyOnly.checked = !!o.prophecyOnly;
    if (unfulfilledOnly) unfulfilledOnly.checked = !!o.unfulfilledOnly;
    if (messianicOnly) messianicOnly.checked = !!o.messianicOnly;
    if (endTimesOnly) endTimesOnly.checked = !!o.endTimesOnly;
    if (ntCrossRefOnly) ntCrossRefOnly.checked = !!o.ntCrossRefOnly;
    if (multiVerseOnly) multiVerseOnly.checked = !!o.multiVerseOnly;
    if (showTableXrefs) showTableXrefs.checked = o.showTableXrefs !== false;
    if (showTableConcs) showTableConcs.checked = o.showTableConcs !== false;
    if (expandAllXrefsBox) expandAllXrefsBox.checked = !!o.expandAllXrefs;
    if (prophecyTableEl) {
      prophecyTableEl.classList.toggle("hide-table-xrefs", o.showTableXrefs === false);
      prophecyTableEl.classList.toggle("hide-table-concs", o.showTableConcs === false);
    }
    document.querySelectorAll(".row-xrefs-details, .row-concs-details")
      .forEach(el => { el.open = !!o.expandAllXrefs; });
    currentPage = 1;
    renderTable();
  }

  /* ---------- Window hooks for 12-features.js ---------- */
  window.__collectActiveFilters = collectActiveFilters;
  window.__captureFilterState = captureFilterState;
  window.__restoreFilterState = restoreFilterState;
  window.__setViewMode = setViewMode;
  window.__showToast = showToast;
  window.__triggerTextDownload = triggerTextDownload;
  window.__jumpToTrackerForRow = jumpToTrackerForRow;
  window.__touchStudyStreak = touchStudyStreak;

  updateStreakBadge();
  updateResumeBtn();
  const bibleResumeBtn = document.getElementById("bibleResumeBtn");
  if (bibleResumeBtn) {
    bibleResumeBtn.addEventListener("click", () => {
      const pos = loadJsonStorage("kjvLastPos", null);
      if (pos && pos.book) {
        window.__openInBibleMode(pos.book, pos.chapter || 1, 1, true);
        touchStudyStreak();
      }
    });
  }

  renderTable();

  try {
    if (typeof location !== "undefined" && location.hash && location.hash.length > 1) {
      const params = new URLSearchParams(location.hash.slice(1));
      const m = params.get("mode");
      const b = params.get("book");
      const c = Number(params.get("ch")) || 1;
      const v = Number(params.get("v")) || 1;
      const w = params.get("word");
      if (m === "bible" || m === "split") {
        if (b && pack11BookOrder.includes(b)) {
          bibleBook = b;
          bibleChapter = c;
        }
        setViewMode(m);
        if (v > 1) {
          renderBibleChapter(v);
        }
      } else if (m === "concordance") {
        if (w) openWordInConcordance(w);
        else setViewMode("concordance");
      } else if (m === "timeline" || m === "harmony" || m === "eschatology" || m === "studyhub") {
        setViewMode(m);
      }
    }
  } catch (_) {}

  /*
   * Offline-First Installable Web App (PWA + Service Worker + CacheStorage)
   */
  const offlineStatusBtn = document.getElementById("offlineStatusBtn");
  let deferredInstallPrompt = null;
  let swOfflineCached = false;

  function updateOfflineButtonState() {
    if (!offlineStatusBtn) return;
    const isOffline = typeof navigator !== "undefined" && navigator.onLine === false;
    if (isOffline) {
      offlineStatusBtn.textContent = "📴 Offline Mode";
      offlineStatusBtn.classList.add("active");
      offlineStatusBtn.title = "Working offline from cached 66-book KJV Bible & Prophecy dataset";
    } else if (deferredInstallPrompt) {
      offlineStatusBtn.textContent = "📲 Install App";
      offlineStatusBtn.classList.add("active");
      offlineStatusBtn.title = "Install KJV Prophecy Tracker as a standalone offline app";
    } else if (swOfflineCached) {
      offlineStatusBtn.textContent = "📶 Offline Ready ✓";
      offlineStatusBtn.classList.add("active");
      offlineStatusBtn.title = "All 66 KJV books (31,102 verses) and 2,300 prophecy rows are cached for offline use";
    } else {
      offlineStatusBtn.textContent = "📲 Cache Offline";
      offlineStatusBtn.title = "Click to cache all 31,102 KJV verses for 100% offline study";
    }
  }

  window.addEventListener("beforeinstallprompt", ev => {
    ev.preventDefault();
    deferredInstallPrompt = ev;
    updateOfflineButtonState();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    swOfflineCached = true;
    updateOfflineButtonState();
    showToast("📲 KJV Prophecy Tracker installed for offline study!");
  });

  window.addEventListener("online", () => {
    updateOfflineButtonState();
    showToast("📶 Back online");
  });

  window.addEventListener("offline", () => {
    updateOfflineButtonState();
    showToast("📴 Offline mode active — using cached 31,102-verse KJV Bible");
  });

  if (typeof navigator !== "undefined" && navigator.serviceWorker) {
    /*
     * Service worker lifecycle:
     *  - register and reflect the real cache state in the Offline button
     *    (the KJV dataset is cached lazily now, not at install time);
     *  - when an updated worker reaches the `waiting` state, show a toast
     *    and let the reader choose when to swap versions (SKIP_WAITING);
     *  - reload once on controllerchange so the new shell takes over.
     */
    let refreshOnControllerChange = false;

    const showUpdateToast = waitingWorker => {
      showToast("🔄 New version available — click here to reload", 30000);
      const toast = document.getElementById("toastNotice");
      if (!toast) return;
      toast.style.cursor = "pointer";
      toast.title = "Click to reload and apply the update";
      const onClick = () => {
        toast.removeEventListener("click", onClick);
        toast.style.cursor = "";
        toast.title = "";
        refreshOnControllerChange = true;
        if (waitingWorker && typeof waitingWorker.postMessage === "function") {
          waitingWorker.postMessage({ type: "SKIP_WAITING" });
        }
      };
      toast.addEventListener("click", onClick);
    };

    navigator.serviceWorker
      .register("sw.js")
      .then(reg => {
        // Reflect whether the full KJV dataset is already in CacheStorage.
        if (typeof caches !== "undefined" && caches.match) {
          caches
            .match("kjv-verses.json?v=31102-conc")
            .then(found => {
              swOfflineCached = Boolean(found);
              updateOfflineButtonState();
            })
            .catch(() => {});
        }

        // A previous session may have left an updated worker waiting.
        if (reg.waiting && navigator.serviceWorker.controller) {
          showUpdateToast(reg.waiting);
        }

        reg.addEventListener("updatefound", () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            // "installed" with an existing controller means an update is
            // ready and waiting; without a controller it is the first install.
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              showUpdateToast(worker);
            }
          });
        });
      })
      .catch(() => {});

    if (typeof navigator.serviceWorker.addEventListener === "function") {
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (refreshOnControllerChange) {
          window.location.reload();
        }
      });

      navigator.serviceWorker.addEventListener("message", ev => {
        if (ev.data && ev.data.type === "OFFLINE_CACHE_READY") {
          swOfflineCached = true;
          updateOfflineButtonState();
        }
      });
    }
  }

  if (offlineStatusBtn) {
    offlineStatusBtn.addEventListener("click", () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.finally(() => {
          deferredInstallPrompt = null;
          updateOfflineButtonState();
        });
        return;
      }
      loadVerseData()
        .then(() => {
          swOfflineCached = true;
          if (
            typeof navigator !== "undefined" &&
            navigator.serviceWorker &&
            navigator.serviceWorker.controller
          ) {
            navigator.serviceWorker.controller.postMessage({ type: "CACHE_ALL_OFFLINE" });
          }
          updateOfflineButtonState();
          showToast(
            "✅ All 66 Books (31,102 KJV verses) cached for 100% offline use! Use your browser menu ('Install App' / 'Add to Home Screen') to install."
          );
        })
        .catch(() => {
          showToast("📴 Using cached offline dataset");
        });
    });
  }

  updateOfflineButtonState();
})();
