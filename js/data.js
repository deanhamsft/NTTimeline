/* Gospel Timeline — Matthew, Mark, Luke, John, and Acts.
   Add a scene by copying an object. Keep the array in story order and keep
   `year` strictly increasing. There is no year 0: AD 1 is 1, and 1 BC is 0,
   so 2 BC is -1. The fraction is the part of that year after January 1.
   The birth is fixed at August 27, 2 BC. The crucifixion stays in AD 30.
   tier 0  landmark, always on the path once you are past the atlas view
   tier 1  scene, appears on the first zoom
   tier 2  detail, appears when you zoom further
   Summaries are a reading guide in original wording. Do not paste NKJV text.
   Each passage links to that reference in the NKJV on Blue Letter Bible.
   An NKJV footnote that names another verse is the optional third argument
   of p(), for example p("matthew", "Matthew 1:18–25", ["Isaiah 7:14"]).
   It is shown under that passage. Textual notes are not included.
   An outside link in a summary or note is written [words](https://example.com).
   A find may set `figure` to a picture of that find. The picture replaces the
   manuscript band on the card and in the summary.
   Acts years follow a common chronology that keeps the crucifixion in AD 30. */
var GOSPEL_TIMELINE = (function () {
  function p(gospel, ref, cross) {
    var item = { gospel: gospel, ref: ref };
    if (typeof cross === "string" && cross.trim()) item.cross = [cross.trim()];
    else if (cross && cross.length) {
      item.cross = cross.filter(function (cite) {
        return String(cite).trim();
      }).map(function (cite) {
        return String(cite).trim();
      });
    }
    return item;
  }

  var eras = [
    {
      id: "opening",
      title: "Before the days",
      years: "John 1",
      start: -3.5,
      end: -2.75,
      color: "#d4b483",
      whisper: ""
    },
    {
      id: "infancy",
      title: "Infancy",
      years: "4–1 BC",
      start: -2.75,
      end: 0.55,
      color: "#c4898a",
      whisper: ""
    },
    {
      id: "nazareth",
      title: "Nazareth",
      years: "c. 1 BC – AD 26",
      start: 0.55,
      end: 26.2,
      color: "#8d7355",
      whisper: "The gospels are quiet here."
    },
    {
      id: "jordan",
      title: "The Jordan",
      years: "c. AD 26–27",
      start: 26.2,
      end: 27.12,
      color: "#b1975a",
      whisper: ""
    },
    {
      id: "early",
      title: "First signs",
      years: "c. AD 27",
      start: 27.12,
      end: 27.9,
      color: "#4e8f86",
      whisper: ""
    },
    {
      id: "galilee",
      title: "Galilee",
      years: "c. AD 27–29",
      start: 27.9,
      end: 29.8,
      color: "#4d6f9e",
      whisper: ""
    },
    {
      id: "road",
      title: "Toward Jerusalem",
      years: "c. AD 29–30",
      start: 29.8,
      end: 30.25,
      color: "#c08a45",
      whisper: ""
    },
    {
      id: "passion",
      title: "Passion week",
      years: "Nisan, c. AD 30",
      start: 30.25,
      end: 30.329,
      color: "#9a3f4d",
      whisper: "One week."
    },
    {
      id: "risen",
      title: "Risen",
      years: "c. AD 30",
      start: 30.329,
      end: 30.915,
      color: "#e0c27a",
      whisper: "The third morning."
    },
    {
      id: "spirit",
      title: "Pentecost",
      years: "c. AD 30",
      start: 30.915,
      end: 31.35,
      color: "#6aafc4",
      whisper: ""
    },
    {
      id: "jerusalem-church",
      title: "Jerusalem",
      years: "c. AD 31–34",
      start: 31.35,
      end: 34.15,
      color: "#9a6d96",
      whisper: ""
    },
    {
      id: "scatter",
      title: "Scattered",
      years: "c. AD 34–45",
      start: 34.15,
      end: 46.2,
      color: "#7d8f52",
      whisper: ""
    },
    {
      id: "nations",
      title: "To the nations",
      years: "c. AD 46–57",
      start: 46.2,
      end: 57.05,
      color: "#2f6f8a",
      whisper: ""
    },
    {
      id: "rome",
      title: "Toward Rome",
      years: "c. AD 57–62",
      start: 57.05,
      end: 63,
      color: "#a85a4a",
      whisper: ""
    }
  ];

  var events = [
    {
      id: "prologue",
      title: "The Word became flesh",
      tier: 0,
      era: "opening",
      year: -3.1,
      when: "Before Bethlehem",
      summary: "Johns beginning is unique in that he begins the story at the very beginning. \"In the beginning was the Word (logos) and the Word was with God and the Word was God.\" A special and singular relationship throughout all creation.",
      passages: [p("john", "John 1:1–18")]
    },
    {
      id: "zechariah",
      title: "Gabriel appears to Zechariah",
      tier: 1,
      era: "infancy",
      year: -2.5589,
      when: "June, 4 BC",
      summary: "Luke begins the chronology of Christ by narating the events surrounding the birth of John the Baptist to Zechariah and Elizabeth. Zechariah is visited by the angel Gabriel while performing his temple duties.",
      passages: [p("luke", "Luke 1:5–25", ["Malachi 4:5–6"])]
    },
    {
      id: "annunciation",
      title: "Gabriel comes to Mary",
      tier: 0,
      era: "infancy",
      year: -2.1014,
      when: "November, 4 BC",
      summary: "In Nazareth, Gabriel tells Mary she will conceive a son by the Holy Spirit and name him Jesus. He will reign on David's throne. Mary receives the promise with joy.",
      passages: [p("luke", "Luke 1:26–38")]
    },
    {
      id: "joseph",
      title: "Joseph takes Mary as his wife",
      tier: 2,
      era: "infancy",
      year: -2.0658,
      when: "December, 4 BC",
      summary: "Joseph, learning that Mary is with child, plans to end the betrothal quietly. An angel tells him in a dream that the child is of the Holy Spirit, and Joseph takes Mary as his wife.",
      passages: [p("matthew", "Matthew 1:18–25", ["Isaiah 7:14"])]
    },
    {
      id: "visitation",
      title: "Mary visits Elizabeth",
      tier: 1,
      era: "infancy",
      year: -2.0466,
      when: "December, 4 BC",
      summary: "Mary goes to Elizabeth in the hill country of Judah. The child in Elizabeth leaps, Elizabeth blesses Mary, and Mary praises God. She stays about three months and returns home.",
      passages: [p("luke", "Luke 1:39–56")]
    },
    {
      id: "john-born",
      title: "John is born",
      tier: 1,
      era: "infancy",
      year: -1.8521,
      when: "February, 2 BC",
      summary: "Elizabeth bears a son. When the child is named John, Zechariah can speak again, and he blesses the Lord and speaks of the child's work.",
      passages: [p("luke", "Luke 1:57–80")]
    },
    {
      id: "quirinius",
      title: "Quirinius orders a census",
      tier: 2,
      era: "infancy",
      year: -1.4,
      when: "Beirut, early first century",
      figure: {
        src: "img/finds/quirinius-stone.jpg",
        alt: "Lower part of a Latin tombstone from Beirut, on display in Venice",
        credit: "Photograph by Jona Lendering of the lower part of the stone, in the Venice National Archaeological Museum. Dedicated to the public domain. Cropped for this page.",
        href: "https://web.archive.org/web/20190827114052/https://www.livius.org/pictures/lebanon/beirut-berytus/beirut-tombstone-of-q-aemilius-secundus/"
      },
      summary: "The tombstone of Quintus Aemilius Secundus, a Roman officer, says that he served the deified Augustus under Publius Sulpicius Quirinius, legate of Caesar in Syria. By Quirinius's order he took a census of the city of Apamea: 117,000 citizens. Sent by Quirinius, he also took an Ituraean fort on Mount Lebanon. The stone is associated with Beirut and is kept in Venice.",
      note: "The photograph is the lower part of the stone, found in Venice in 1880 and used for a time as a window sill. The lines that name Quirinius, and his order for the census, stand above what survives here. They are known from a copy made in 1674, and the lower part confirmed that copy. The census on the stone is of Apamea in Syria, not of Judea, and the stone does not date it. It shows that Quirinius, as legate of Syria, ordered a census of a Syrian city. It does not show that Luke's enrollment fell in 2 BC, or while Herod was alive. Josephus describes a census of Judea when Archelaus was removed, usually placed in AD 6, and Acts 5:37 shows that Luke also knows a later census. This card stands beside the birth. The year on the path is not the date of the stone.",
      passages: [p("luke", "Luke 2:1–2")]
    },
    {
      id: "nativity",
      title: "Jesus is born in Bethlehem",
      tier: 0,
      era: "infancy",
      year: -1.3479,
      when: "August 27, 2 BC",
      summary: "A census under Caesar Augustus causes Joseph and Mary to travel from Nazareth to Bethlehem. There Mary gives birth to her firstborn son and lays him in a manger, because there is no room for them in the inn. We chose 27 Aug 2 BC as the date of this event based upon the work of The Ethical Skeptic, documented [here](https://theethicalskeptic.com/2022/02/24/a-curious-ancient-astrological-confluence/)",
      passages: [p("luke", "Luke 2:1–7")]
    },
    {
      id: "shepherds",
      title: "Shepherds hear the angels",
      tier: 1,
      era: "infancy",
      year: -1.3474,
      when: "The night of the birth",
      summary: "Angels announce the birth to shepherds in the fields nearby. The shepherds find the child in the manger and tell others what they have heard.",
      passages: [p("luke", "Luke 2:8–20")]
    },
    {
      id: "named",
      title: "Named on the eighth day",
      tier: 2,
      era: "infancy",
      year: -1.326,
      when: "Eight days later",
      summary: "The child is circumcised and given the name Jesus, the name the angel had spoken before he was conceived.",
      passages: [p("luke", "Luke 2:21")]
    },
    {
      id: "simeon",
      title: "Simeon and Anna",
      tier: 1,
      era: "infancy",
      year: -1.2384,
      when: "About forty days later",
      summary: "At the temple, Simeon takes the child in his arms and blesses God. He tells Mary that a sword will pierce her own soul. The prophet Anna speaks of the child to those waiting for Jerusalem's redemption.",
      passages: [p("luke", "Luke 2:22–38", ["Exodus 13:2","Exodus 13:12","Exodus 13:15","Leviticus 12:8"])]
    },
    {
      id: "herod-coin",
      title: "A coin of King Herod",
      tier: 2,
      era: "infancy",
      year: -0.56,
      when: "Early in Herod's reign",
      figure: {
        src: "img/finds/herod-coin.jpg",
        alt: "Bronze coin with a helmet between palm branches, and a tripod with a Greek legend",
        credit: "Photograph by Reinhard Saczewski for the Münzkabinett, Staatliche Museen zu Berlin. Marked public domain by the museum. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Iudaea-_Herodes_-_M%C3%BCnzkabinett,_Berlin_-_5514268.jpg"
      },
      summary: "Bronze coins from the start of Herod's reign are inscribed in Greek, \"of King Herod.\" This one has a helmet between two palm branches, and a tripod on the other side. It is marked year 3. There is no portrait.",
      note: "The Berlin cabinet dates this piece about 40–37 BC and places the mint at Samaria, before Herod held Jerusalem. The year numeral has been read as his third year as king, and also as his third year as tetrarch. The legend names him king. It does not date his death. This page follows the view that he died in 1 BC. At Herodium, the place Josephus gives as his burial, a mausoleum found in 2007 has no inscription naming Herod, so the bones are not identified as his. The verses below name Herod king of Judea. This card stands beside the magi.",
      passages: [
        p("matthew", "Matthew 2:1"),
        p("luke", "Luke 1:5")
      ]
    },
    {
      id: "magi",
      title: "The magi worship the child",
      tier: 0,
      era: "infancy",
      year: -0.5479,
      when: "2 BC",
      summary: "Magi from the east follow a star to Jerusalem and question Herod about the newborn king, they then travel to Bethlehem, and offer gold, frankincense, and myrrh. Warned in a dream, they leave without returning to Herod.",
      note: "Matthew does not date the visit. Herod's later order against boys two years old and under follows what he learned from the magi, so some time may have passed since the birth. A birth in 2 BC is after the usual date for Herod's death. This page follows the view that he died in 1 BC.",
      passages: [p("matthew", "Matthew 2:1–12", ["Micah 5:2"])]
    },
    {
      id: "egypt",
      title: "Flight into Egypt",
      tier: 1,
      era: "infancy",
      year: -0.5342,
      when: "2 BC",
      summary: "An angel warns Joseph to take the child and his mother to Egypt. They stay until Herod dies.",
      passages: [p("matthew", "Matthew 2:13–15", ["Hosea 11:1"])]
    },
    {
      id: "innocents",
      title: "The children of Bethlehem",
      tier: 2,
      era: "infancy",
      year: -0.5205,
      when: "2 BC",
      summary: "Herod orders the killing of the boys in Bethlehem and the region around it, two years old and under, according to the time he had learned from the magi.",
      passages: [p("matthew", "Matthew 2:16–18", ["Jeremiah 31:15"])]
    },
    {
      id: "archelaus-coin",
      title: "A coin of Herod Archelaus",
      tier: 2,
      era: "infancy",
      year: 0.2,
      when: "Judea, after Herod",
      figure: {
        src: "img/finds/archelaus-coin.jpg",
        alt: "Bronze coin with a double cornucopia and a galley",
        credit: "Photograph by Classical Numismatic Group. Licensed CC BY-SA 2.5. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Herod_Archelaus.jpg",
        license: "CC BY-SA 2.5",
        licenseHref: "https://creativecommons.org/licenses/by-sa/2.5/deed.en"
      },
      summary: "Bronze coins of Herod's son Archelaus are inscribed \"of Herod the ethnarch.\" One side has a double cornucopia. The other has a galley, with the title beneath it. Augustus made Archelaus ethnarch of Judea, not king.",
      note: "The title matches the rank Josephus records. Matthew says Joseph, coming back from Egypt, was afraid to settle in Judea because Archelaus was reigning in place of his father. The letters on this specimen are worn. The coins do not date Herod's death. This card stands beside the family's return.",
      passages: [p("matthew", "Matthew 2:22")]
    },
    {
      id: "return",
      title: "The family returns to Nazareth",
      tier: 1,
      era: "infancy",
      year: 0.2732,
      when: "1 BC, after Herod's death",
      summary: "After Herod's death an angel sends Joseph back. Warned about Archelaus, he settles in Nazareth of Galilee, and the child grows.",
      passages: [p("matthew", "Matthew 2:19–23"), p("luke", "Luke 2:39–40")]
    },
    {
      id: "boy-temple",
      title: "The boy Jesus in the temple",
      tier: 0,
      era: "nazareth",
      year: 11.2658,
      when: "Age twelve · Passover, AD 11",
      summary: "At twelve, Jesus stays behind in Jerusalem after Passover. On the third day his parents find him among the teachers, listening and asking questions. He goes home with them to Nazareth.",
      passages: [p("luke", "Luke 2:41–52")]
    },
    {
      id: "philip-coin",
      title: "A coin of Philip the tetrarch",
      tier: 2,
      era: "jordan",
      year: 26.46,
      when: "Caesarea Philippi, year 34",
      figure: {
        src: "img/finds/philip-coin.jpg",
        alt: "Bronze coin with the head of Tiberius and a temple dated year 34",
        credit: "Photograph by Classical Numismatic Group. Licensed CC BY-SA 2.5. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Tiberius_of_a_coin_by_Herod_Philip.jpg",
        license: "CC BY-SA 2.5",
        licenseHref: "https://creativecommons.org/licenses/by-sa/2.5/deed.en"
      },
      summary: "Philip, tetrarch of Iturea and Trachonitis, minted at Caesarea Philippi, the city he founded. This coin shows the bare head of Tiberius and a temple of four columns. The date in the temple is year 34. The reverse legend is read as \"in the time of Philip, tetrarch and founder.\"",
      note: "On this specimen the letters around the temple are worn. The reading is that of the type, Roman Provincial Coinage I 4948. Counted from the usual date of Herod's death, year 34 falls about AD 30. This page dates that death later, and the coin is not used here to settle the year. Luke names Philip when John begins to preach. Philip ruled until about AD 34. This card stands there.",
      passages: [p("luke", "Luke 3:1")]
    },
    {
      id: "lysanias",
      title: "An inscription of Lysanias",
      tier: 2,
      era: "jordan",
      year: 26.48,
      when: "Abila, reign of Tiberius",
      figure: {
        src: "img/finds/lysanias-inscription.jpg",
        alt: "Published copy of a Greek inscription naming Lysanias the tetrarch",
        credit: "Published copy of the inscription, from R. Savignac, Revue Biblique 9 (1912). Public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Lysanias_Inscripton.png"
      },
      summary: "A Greek dedication at Abila, in Abilene northwest of Damascus, names Lysanias the tetrarch. His freedman Nymphaeus records that he built a road and a temple and planted orchards, for the salvation of the lords Augusti.",
      note: "The band is a copy published by R. Savignac in 1912, not a photograph of the rock. An earlier copy, made in the eighteenth century, preserves less of the text. The plural Augusti is usually read as Tiberius and Livia, which would place the inscription between AD 14 and Livia's death in AD 29. Other imperial pairs have been proposed, so the date is not certain. Either reading names a tetrarch Lysanias at Abila after the Lysanias killed in 36 BC. Luke names Lysanias tetrarch of Abilene when John begins to preach. This card stands there.",
      passages: [p("luke", "Luke 3:1")]
    },
    {
      id: "john-preaches",
      title: "John preaches at the Jordan",
      tier: 0,
      era: "jordan",
      year: 26.5,
      when: "c. AD 26",
      summary: "John the Baptist calls people to repentance and baptizes in the Jordan. He tells the crowds that someone stronger than he is coming after him.",
      passages: [
        p("matthew", "Matthew 3:1–12", ["Isaiah 40:3"]),
        p("mark", "Mark 1:1–8", ["Malachi 3:1","Isaiah 40:3"]),
        p("luke", "Luke 3:1–18", ["Isaiah 40:3–5"]),
        p("john", "John 1:19–28", ["Isaiah 40:3"])
      ]
    },
    {
      id: "baptism",
      title: "Jesus is baptized",
      tier: 0,
      era: "jordan",
      year: 27,
      when: "c. AD 27",
      summary: "Jesus comes from Galilee and is baptized by John in the Jordan. The Spirit descends like a dove, and a voice from heaven declares Him the beloved Son.",
      passages: [
        p("matthew", "Matthew 3:13–17"),
        p("mark", "Mark 1:9–11"),
        p("luke", "Luke 3:21–22")
      ]
    },
    {
      id: "lamb",
      title: "John calls him the Lamb of God",
      tier: 2,
      era: "jordan",
      year: 27.04,
      when: "c. AD 27",
      summary: "Seeing Jesus, John names him the Lamb of God who takes away the sin of the world, and says that he saw the Spirit remain on him.",
      passages: [p("john", "John 1:29–34")]
    },
    {
      id: "temptation",
      title: "Tempted in the wilderness",
      tier: 0,
      era: "jordan",
      year: 27.08,
      when: "Forty days",
      summary: "The Spirit leads Jesus into the wilderness. He refuses the tempters suggestion of turning stones into bread, to leap from the temple, or to take the kingdoms on the tempter's terms.",
      passages: [
        p("matthew", "Matthew 4:1–11", ["Deuteronomy 8:3","Psalm 91:11–12","Deuteronomy 6:16","Deuteronomy 6:13"]),
        p("mark", "Mark 1:12–13"),
        p("luke", "Luke 4:1–13", ["Deuteronomy 8:3","Deuteronomy 6:13","Psalm 91:11–12","Deuteronomy 6:16"])
      ]
    },
    {
      id: "first-disciples",
      title: "The first disciples",
      tier: 1,
      era: "early",
      year: 27.18,
      when: "c. AD 27",
      summary: "Andrew, another disciple, Simon Peter, Philip, and Nathanael come to Jesus. Nathanael is told he will see greater things.",
      passages: [p("john", "John 1:35–51")]
    },
    {
      id: "stone-jars",
      title: "Stone jars for washing",
      tier: 2,
      era: "early",
      year: 27.24,
      when: "Judea, first century",
      figure: {
        src: "img/finds/stone-jars.jpg",
        alt: "Chalkstone cups and a divided stone basin in a museum case",
        credit: "Photograph by Bukvoed of stone vessels in the Herodian Quarter Museum, Jerusalem. Licensed CC BY 4.0. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Jerusalem-Herodian-Quarter-634.jpg",
        license: "CC BY 4.0",
        licenseHref: "https://creativecommons.org/licenses/by/4.0/deed.en"
      },
      summary: "Jewish houses of the early first century kept vessels cut from soft limestone, from small cups to large jars. Stone was used for washing because, unlike pottery, it was not treated as able to take on ritual impurity.",
      note: "These pieces are on display in the Herodian Quarter, the Wohl museum, in Jerusalem's Jewish Quarter. They are the kind of vessel John describes at Cana, not the six jars from that wedding. Large jars of the same chalk are known from the same period. The vessels begin early in the first century BC. In Judea they continue until the Bar Kokhba revolt, and in Galilee later still. This card stands beside the wedding at Cana. The year on the path is that wedding.",
      passages: [p("john", "John 2:6")]
    },
    {
      id: "cana",
      title: "Water becomes wine at Cana",
      tier: 0,
      era: "early",
      year: 27.28,
      when: "c. AD 27",
      summary: "At a wedding in Cana the wine runs out. Jesus turns the water in six ceremonial stone jars into wine. John calls it the first of his signs, and his disciples believe.",
      passages: [p("john", "John 2:1–12")]
    },
    {
      id: "temple-first",
      title: "The temple courts cleared",
      tier: 1,
      era: "early",
      year: 27.4,
      when: "Passover, c. AD 27",
      summary: "At Passover in Jerusalem, Jesus drives out the sellers and the money changers. Asked for a sign, he speaks of raising the temple of his body.",
      note: "John tells of a temple clearing at this first Passover. Matthew, Mark, and Luke tell of one during passion week. Whether these are two events or one is disputed. Both are shown.",
      passages: [p("john", "John 2:13–25", ["Psalm 69:9"])]
    },
    {
      id: "nicodemus",
      title: "Nicodemus comes by night",
      tier: 1,
      era: "early",
      year: 27.5,
      when: "c. AD 27",
      summary: "Nicodemus, a Pharisee and a ruler, visits Jesus at night. Jesus tells him that no one sees the kingdom of God without being born again, and speaks of the Son given so that those who believe may have eternal life.",
      passages: [p("john", "John 3:1–21")]
    },
    {
      id: "bridegroom",
      title: "John, the friend of the bridegroom",
      tier: 2,
      era: "early",
      year: 27.58,
      when: "c. AD 27",
      summary: "Jesus' disciples baptize in the Judean countryside. John's followers grow uneasy, and John answers that he must decrease and Jesus must increase.",
      passages: [p("john", "John 3:22–36")]
    },
    {
      id: "samaria",
      title: "The woman at the well",
      tier: 0,
      era: "early",
      year: 27.68,
      when: "c. AD 27",
      summary: "At Sychar, Jesus asks a Samaritan woman for a drink and speaks of living water. She tells the town, and many Samaritans believe.",
      passages: [p("john", "John 4:1–42")]
    },
    {
      id: "official",
      title: "An official's son is healed",
      tier: 1,
      era: "early",
      year: 27.76,
      when: "c. AD 27",
      summary: "In Cana, a royal official from Capernaum begs Jesus to heal his dying son. Jesus sends him home. The boy recovers at the hour Jesus spoke.",
      passages: [p("john", "John 4:46–54")]
    },
    {
      id: "bethesda-pools",
      title: "The pools by the Sheep Gate",
      tier: 2,
      era: "early",
      year: 27.8,
      when: "Jerusalem, before AD 70",
      figure: {
        src: "img/finds/bethesda-pools.jpg",
        alt: "Excavated stone pools and later arches beside St Anne's Church in Jerusalem",
        credit: "Photograph by Berthold Werner of the pools beside St Anne's Church. Released to the public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Jerusalem_Bethesda_BW_1.JPG"
      },
      summary: "Beside the Church of St Anne, near the Lion Gate, excavators found two large pools divided by a dam, with colonnades and smaller baths. A church was built over them in the Byzantine period.",
      note: "John describes a pool near the Sheep Gate with five porticoes. The two basins, with walks around them and one across the dam, are the usual way of counting those five. No inscription on the site names it Bethesda. The arches in the photograph belong to the later church, not to the pools of John's day. Some scholars still ask whether the basins were ritual baths. This card stands beside the healing John tells there. The year on the path is that scene.",
      passages: [p("john", "John 5:2")]
    },
    {
      id: "bethesda",
      title: "The man at the pool of Bethesda",
      tier: 1,
      era: "early",
      year: 27.84,
      when: "A feast in Jerusalem",
      summary: "At a feast in Jerusalem, Jesus heals a man who has been ill for thirty-eight years and tells him to take up his mat. It is the Sabbath, and opposition begins. The chapter goes on with Jesus' testimony about the Father.",
      note: "John calls it a feast and does not name it. The NKJV calls the pool Bethesda and includes the stirring of the water; footnotes record other manuscript readings.",
      passages: [p("john", "John 5:1–47")]
    },
    {
      id: "imprisoned",
      title: "John is put in prison",
      tier: 2,
      era: "galilee",
      year: 27.96,
      when: "c. AD 27",
      summary: "Herod imprisons John after John rebukes him over Herodias. Hearing of it, Jesus withdraws into Galilee.",
      passages: [
        p("matthew", "Matthew 4:12"),
        p("mark", "Mark 1:14"),
        p("luke", "Luke 3:19–20")
      ]
    },
    {
      id: "theodotus",
      title: "Theodotus builds a synagogue",
      tier: 2,
      era: "galilee",
      year: 27.976,
      when: "Jerusalem, before AD 70",
      figure: {
        src: "img/finds/theodotus.jpg",
        alt: "Limestone block with a Greek inscription naming Theodotus, head of a synagogue",
        credit: "Photograph by Andrey Zeigarnik of the stone on display in Jerusalem. Licensed CC BY-SA 2.0. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:8V2A3067_(47715698331).jpg",
        license: "CC BY-SA 2.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/2.0/deed.en"
      },
      summary: "In December 1913 Raymond Weill found a limestone block in a cistern on the Ophel, south of the Temple Mount. The Greek says that Theodotus, son of Vettenos, a priest and ruler of the synagogue, built the synagogue for reading the Law and teaching the commandments, with rooms and water for visitors from abroad.",
      note: "The stone is held in Jerusalem. Most scholars date it before the temple fell in AD 70. A minority has argued for the second or third century. It is a synagogue in Jerusalem, not the building at Nazareth. It shows the synagogue as a place where the Law was read and taught, which is the setting of Luke 4. Acts 6:9 and Acts 15:21 speak of synagogues in the same way. The stone does not name either of those. This card stands beside the reading at Nazareth. The year on the path is that scene.",
      passages: [p("luke", "Luke 4:16")]
    },
    {
      id: "nazareth",
      title: "Rejected in the Nazareth synagogue",
      tier: 1,
      era: "galilee",
      year: 27.992,
      when: "c. AD 27",
      summary: "In Nazareth's synagogue Jesus reads from Isaiah and says the scripture is fulfilled in their hearing. The town turns against him. He passes through the crowd and goes on his way.",
      note: "Luke tells this rejection at the start of the Galilean ministry. Matthew and Mark tell of a rejection at Nazareth later. It is shown once, here.",
      passages: [
        p("luke", "Luke 4:14–30", ["Isaiah 61:1–2"]),
        p("matthew", "Matthew 13:53–58"),
        p("mark", "Mark 6:1–6")
      ]
    },
    {
      id: "capernaum",
      title: "Capernaum becomes home",
      tier: 2,
      era: "galilee",
      year: 28.024,
      when: "c. AD 27",
      summary: "Jesus leaves Nazareth and lives in Capernaum by the sea, and he begins to announce that the kingdom of heaven is at hand.",
      passages: [p("matthew", "Matthew 4:13–17", ["Isaiah 9:1–2"])]
    },
    {
      id: "galilee-boat",
      title: "A boat from the Sea of Galilee",
      tier: 2,
      era: "galilee",
      year: 28.04,
      when: "The lake, about 50 BC–AD 50",
      figure: {
        src: "img/finds/galilee-boat.jpg",
        alt: "The preserved wooden hull of a Galilean fishing boat, held in a metal frame",
        credit: "Photograph by Travellers & Tinkers of the hull at the Yigal Allon Museum, Ginosar. Licensed CC BY-SA 4.0. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:JesusBoat.jpg",
        license: "CC BY-SA 4.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/deed.en"
      },
      summary: "In 1986, when the lake was low, Moshe and Yuval Lufan found the timbers of a fishing boat on the northwest shore near Ginosar. It is about eight meters long, built mostly of cedar, with a place for a mast and for oars.",
      note: "Radiocarbon dating gives a range centered near 40 BC, and the pottery and the way it was built point to about 50 BC–AD 50. It is the kind of boat Galilean fishermen used in the gospel period. Nothing ties this hull to Jesus or to the Twelve. Jesus Boat is a nickname. The metal cradle in the photograph is the museum's support, not part of the boat. This card stands beside the call of the fishermen. The year on the path is that call.",
      passages: [
        p("matthew", "Matthew 4:21"),
        p("mark", "Mark 1:19"),
        p("luke", "Luke 5:2")
      ]
    },
    {
      id: "fishermen",
      title: "Fishermen are called",
      tier: 1,
      era: "galilee",
      year: 28.056,
      when: "c. AD 28",
      summary: "Along the Sea of Galilee, Jesus calls Simon, Andrew, James, and John to follow him. Luke tells of a catch so large the nets begin to tear, after which Peter falls at Jesus' knees.",
      passages: [
        p("matthew", "Matthew 4:18–22"),
        p("mark", "Mark 1:16–20"),
        p("luke", "Luke 5:1–11")
      ]
    },
    {
      id: "synagogue-demon",
      title: "An unclean spirit in the synagogue",
      tier: 2,
      era: "galilee",
      year: 28.088,
      when: "A Sabbath in Capernaum",
      summary: "In the Capernaum synagogue a man with an unclean spirit cries out. Jesus rebukes the spirit, and the report spreads through Galilee.",
      passages: [p("mark", "Mark 1:21–28"), p("luke", "Luke 4:31–37")]
    },
    {
      id: "peters-mother",
      title: "Peter's mother-in-law, and the evening crowds",
      tier: 2,
      era: "galilee",
      year: 28.12,
      when: "The same day",
      summary: "Jesus heals Simon's mother-in-law of a fever. At sunset the town brings the sick to the door, and he heals them.",
      passages: [
        p("matthew", "Matthew 8:14–17", ["Isaiah 53:4"]),
        p("mark", "Mark 1:29–34"),
        p("luke", "Luke 4:38–41")
      ]
    },
    {
      id: "galilee-tour",
      title: "A circuit through Galilee",
      tier: 2,
      era: "galilee",
      year: 28.152,
      when: "c. AD 28",
      summary: "After prayer in a lonely place, Jesus moves on to preach in the synagogues of Galilee. People come from Syria, the Decapolis, Jerusalem, and beyond the Jordan.",
      passages: [
        p("matthew", "Matthew 4:23–25"),
        p("mark", "Mark 1:35–39"),
        p("luke", "Luke 4:42–44")
      ]
    },
    {
      id: "leper",
      title: "A man with leprosy",
      tier: 1,
      era: "galilee",
      year: 28.184,
      when: "c. AD 28",
      summary: "A man with leprosy kneels and says that if Jesus is willing, he can make him clean. Jesus touches him, and he is clean. Jesus sends him to the priest.",
      passages: [
        p("matthew", "Matthew 8:1–4"),
        p("mark", "Mark 1:40–45"),
        p("luke", "Luke 5:12–16")
      ]
    },
    {
      id: "paralytic",
      title: "A paralytic lowered through the roof",
      tier: 1,
      era: "galilee",
      year: 28.216,
      when: "c. AD 28",
      summary: "Friends lower a paralyzed man through a roof in a crowded house. Jesus forgives his sins. When the scribes object, he tells the man to rise, take up his bed, and walk.",
      passages: [
        p("matthew", "Matthew 9:1–8"),
        p("mark", "Mark 2:1–12"),
        p("luke", "Luke 5:17–26")
      ]
    },
    {
      id: "levi",
      title: "Levi is called",
      tier: 1,
      era: "galilee",
      year: 28.248,
      when: "c. AD 28",
      summary: "Jesus calls a tax collector, Levi, also called Matthew, from the tax booth. At the meal that follows, Jesus says he has not come to call the righteous, but sinners.",
      passages: [
        p("matthew", "Matthew 9:9–13", ["Hosea 6:6"]),
        p("mark", "Mark 2:13–17"),
        p("luke", "Luke 5:27–32")
      ]
    },
    {
      id: "fasting",
      title: "New wine, new wineskins",
      tier: 2,
      era: "galilee",
      year: 28.28,
      when: "c. AD 28",
      summary: "Asked why his disciples do not fast, Jesus speaks of wedding guests, of an unshrunk patch on an old garment, and of new wine that needs fresh wineskins.",
      passages: [
        p("matthew", "Matthew 9:14–17"),
        p("mark", "Mark 2:18–22"),
        p("luke", "Luke 5:33–39")
      ]
    },
    {
      id: "grainfields",
      title: "Grain on the Sabbath",
      tier: 2,
      era: "galilee",
      year: 28.312,
      when: "A Sabbath",
      summary: "The disciples pluck heads of grain on the Sabbath. Jesus speaks of David and the priests, and says the Son of Man is lord of the Sabbath.",
      passages: [
        p("matthew", "Matthew 12:1–8", ["Hosea 6:6"]),
        p("mark", "Mark 2:23–28"),
        p("luke", "Luke 6:1–5")
      ]
    },
    {
      id: "withered-hand",
      title: "A withered hand restored",
      tier: 1,
      era: "galilee",
      year: 28.344,
      when: "A Sabbath",
      summary: "In a synagogue Jesus heals a man's withered hand on the Sabbath. The Pharisees go out and begin to plot against him.",
      passages: [
        p("matthew", "Matthew 12:9–14"),
        p("mark", "Mark 3:1–6"),
        p("luke", "Luke 6:6–11")
      ]
    },
    {
      id: "beelzebul",
      title: "A house divided",
      tier: 1,
      era: "galilee",
      year: 28.376,
      when: "c. AD 28",
      summary: "Accused of casting out demons by Beelzebul, Jesus says a kingdom divided against itself cannot stand, and warns about blasphemy against the Holy Spirit.",
      note: "Luke tells a similar dispute later in the journey. It is shown once, with Mark and Matthew.",
      passages: [p("matthew", "Matthew 12:22–32"), p("mark", "Mark 3:20–30")]
    },
    {
      id: "the-twelve",
      title: "The Twelve are chosen",
      tier: 1,
      era: "galilee",
      year: 28.408,
      when: "c. AD 28",
      summary: "After a night of prayer on a mountain, Jesus names twelve apostles to be with him and to be sent out to preach.",
      passages: [
        p("mark", "Mark 3:13–19"),
        p("luke", "Luke 6:12–16"),
        p("matthew", "Matthew 10:2–4")
      ]
    },
    {
      id: "true-family",
      title: "His mother and brothers come",
      tier: 2,
      era: "galilee",
      year: 28.44,
      when: "c. AD 28",
      summary: "His mother and brothers arrive and ask for him. Jesus says that whoever does the will of God is his brother and sister and mother.",
      passages: [
        p("matthew", "Matthew 12:46–50"),
        p("mark", "Mark 3:31–35"),
        p("luke", "Luke 8:19–21")
      ]
    },
    {
      id: "sermon",
      title: "The Sermon on the Mount",
      tier: 0,
      era: "galilee",
      year: 28.472,
      when: "c. AD 28",
      summary: "On a mountain, Jesus teaches the crowds: blessings and woes, anger, love of enemies, prayer, treasure, anxiety, judging, and the two houses, one on rock and one on sand.",
      note: "Matthew's Sermon on the Mount and Luke's Sermon on the Plain are shown as one landmark. They may be one occasion or two with shared teaching.",
      passages: [p("matthew", "Matthew 5:1–7:29", ["Exodus 20:13","Deuteronomy 5:17","Exodus 20:14","Deuteronomy 5:18","Exodus 21:24","Leviticus 24:20","Deuteronomy 19:21","Leviticus 19:18"]), p("luke", "Luke 6:17–49")]
    },
    {
      id: "beatitudes",
      title: "The beatitudes",
      tier: 1,
      era: "galilee",
      year: 28.504,
      when: "In the sermon",
      summary: "Jesus calls blessed the poor in spirit, those who mourn, the meek, those who hunger and thirst for righteousness, the merciful, the pure in heart, the peacemakers, and those persecuted for righteousness.",
      passages: [p("matthew", "Matthew 5:3–12"), p("luke", "Luke 6:20–23")]
    },
    {
      id: "lords-prayer",
      title: "The Lord's Prayer",
      tier: 1,
      era: "galilee",
      year: 28.536,
      when: "In the sermon",
      summary: "Jesus teaches his disciples to pray to the Father, for the kingdom, for daily bread, for forgiveness, and for deliverance from evil.",
      note: "Matthew sets this prayer inside the Sermon on the Mount. Luke sets it later, when a disciple asks to be taught to pray. It is shown once, with the sermon.",
      passages: [p("matthew", "Matthew 6:5–15"), p("luke", "Luke 11:1–4")]
    },
    {
      id: "do-not-worry",
      title: "Do not be anxious",
      tier: 2,
      era: "galilee",
      year: 28.568,
      when: "In the sermon",
      summary: "Jesus points to the birds and the lilies. He tells his hearers to seek the kingdom first, rather than worry about food and clothing.",
      passages: [p("matthew", "Matthew 6:25–34")]
    },
    {
      id: "house-on-rock",
      title: "The house on the rock",
      tier: 2,
      era: "galilee",
      year: 28.6,
      when: "In the sermon",
      summary: "Whoever hears these words and does them is like a wise builder on rock. Whoever hears and does not do them is like a builder on sand. The rains come to both houses.",
      passages: [p("matthew", "Matthew 7:24–27"), p("luke", "Luke 6:46–49")]
    },
    {
      id: "centurion",
      title: "A centurion's servant",
      tier: 1,
      era: "galilee",
      year: 28.632,
      when: "Capernaum",
      summary: "A centurion asks Jesus to heal his servant, and says Jesus need only speak the word. Jesus marvels at his faith. The servant is healed.",
      passages: [p("matthew", "Matthew 8:5–13"), p("luke", "Luke 7:1–10")]
    },
    {
      id: "nain",
      title: "The widow's son at Nain",
      tier: 1,
      era: "galilee",
      year: 28.664,
      when: "c. AD 28",
      summary: "At the gate of Nain, Jesus meets the funeral of a widow's only son. He tells the young man to rise, and gives him back to his mother.",
      passages: [p("luke", "Luke 7:11–17")]
    },
    {
      id: "john-messengers",
      title: "John sends messengers from prison",
      tier: 1,
      era: "galilee",
      year: 28.696,
      when: "c. AD 28",
      summary: "John, in prison, sends disciples to ask whether Jesus is the one who is coming. Jesus points to what they see and hear, then speaks to the crowds about John.",
      passages: [p("matthew", "Matthew 11:2–19", ["Malachi 3:1"]), p("luke", "Luke 7:18–35", ["Malachi 3:1"])]
    },
    {
      id: "sinful-woman",
      title: "A woman anoints Jesus' feet",
      tier: 1,
      era: "galilee",
      year: 28.728,
      when: "c. AD 28",
      summary: "At a Pharisee's table, a woman weeps on Jesus' feet, wipes them with her hair, and anoints them. Jesus says her sins are forgiven.",
      note: "This is not the anointing at Bethany near the passion. That scene is told by Matthew, Mark, and John.",
      passages: [p("luke", "Luke 7:36–50")]
    },
    {
      id: "supporting-women",
      title: "Women who provided for the company",
      tier: 2,
      era: "galilee",
      year: 28.76,
      when: "c. AD 28–29",
      summary: "Mary Magdalene, Joanna, Susanna, and many other women travel with Jesus and the Twelve and support the company out of their own means.",
      passages: [p("luke", "Luke 8:1–3")]
    },
    {
      id: "sower",
      title: "The parable of the sower",
      tier: 1,
      era: "galilee",
      year: 28.792,
      when: "By the sea",
      summary: "From a boat, Jesus tells of a sower whose seed falls on the path, the rock, the thorns, and good soil. He explains it to the disciples as a picture of hearing the word.",
      passages: [
        p("matthew", "Matthew 13:1–23", ["Isaiah 6:9–10"]),
        p("mark", "Mark 4:1–20", ["Isaiah 6:9–10"]),
        p("luke", "Luke 8:4–15", ["Isaiah 6:9"])
      ]
    },
    {
      id: "wheat-weeds",
      title: "Wheat and weeds",
      tier: 2,
      era: "galilee",
      year: 28.824,
      when: "By the sea",
      summary: "A man sows good seed, and an enemy sows weeds among it. Both grow until the harvest, when the weeds are burned and the wheat is gathered.",
      passages: [p("matthew", "Matthew 13:24–30"), p("matthew", "Matthew 13:36–43")]
    },
    {
      id: "mustard-leaven",
      title: "Mustard seed and leaven",
      tier: 2,
      era: "galilee",
      year: 28.856,
      when: "By the sea",
      summary: "Jesus says the kingdom is like a mustard seed that grows into a tree, and like leaven worked through three measures of flour.",
      passages: [p("matthew", "Matthew 13:31–33"), p("mark", "Mark 4:30–32")]
    },
    {
      id: "treasure-pearl",
      title: "Treasure, pearl, and net",
      tier: 2,
      era: "galilee",
      year: 28.888,
      when: "By the sea",
      summary: "Jesus likens the kingdom to treasure hidden in a field, a pearl of great price, and a net that gathers fish of every kind.",
      passages: [p("matthew", "Matthew 13:44–52")]
    },
    {
      id: "storm",
      title: "The storm is stilled",
      tier: 1,
      era: "galilee",
      year: 28.92,
      when: "On the sea",
      summary: "A windstorm swamps the boat while Jesus sleeps. He rebukes the wind and the sea, and there is a calm. The disciples ask what sort of man this is.",
      passages: [
        p("matthew", "Matthew 8:23–27"),
        p("mark", "Mark 4:35–41"),
        p("luke", "Luke 8:22–25")
      ]
    },
    {
      id: "gerasene",
      title: "The man among the tombs",
      tier: 1,
      era: "galilee",
      year: 28.952,
      when: "The country of the Gerasenes",
      summary: "Jesus frees a man tormented by a legion of demons among the tombs. The herd of pigs rushes into the sea. The man is sent home to tell what God has done for him.",
      note: "Matthew speaks of two men. Mark and Luke tell of one, called Legion.",
      passages: [
        p("matthew", "Matthew 8:28–34"),
        p("mark", "Mark 5:1–20"),
        p("luke", "Luke 8:26–39")
      ]
    },
    {
      id: "jairus",
      title: "Jairus's daughter and a woman's faith",
      tier: 1,
      era: "galilee",
      year: 28.984,
      when: "By the sea",
      summary: "Jairus begs Jesus to come to his dying daughter. On the way, a woman who has bled for twelve years touches his garment and is healed. Jesus then raises the girl.",
      passages: [
        p("matthew", "Matthew 9:18–26"),
        p("mark", "Mark 5:21–43"),
        p("luke", "Luke 8:40–56")
      ]
    },
    {
      id: "two-blind",
      title: "Two blind men and a mute man",
      tier: 2,
      era: "galilee",
      year: 29.016,
      when: "c. AD 29",
      summary: "Two blind men follow Jesus and receive their sight. A mute man who is demon-possessed is also healed, and the crowds marvel.",
      passages: [p("matthew", "Matthew 9:27–34")]
    },
    {
      id: "twelve-sent",
      title: "The Twelve are sent out",
      tier: 1,
      era: "galilee",
      year: 29.048,
      when: "c. AD 29",
      summary: "Jesus sends the Twelve with authority over unclean spirits, to heal, and to announce the kingdom. They go out and call people to repentance.",
      passages: [
        p("matthew", "Matthew 10:1–11:1", ["Micah 7:6"]),
        p("mark", "Mark 6:7–13"),
        p("luke", "Luke 9:1–6")
      ]
    },
    {
      id: "antipas-coin",
      title: "A coin of Herod Antipas",
      tier: 2,
      era: "galilee",
      year: 29.064,
      when: "Tiberias, late in his reign",
      figure: {
        src: "img/finds/antipas-coin.jpg",
        alt: "Bronze coin of Herod Antipas with a palm branch and a worn Greek legend",
        credit: "Photograph by the American Numismatic Society, accession 1944.100.62830. Marked public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Bronze_Coin_of_Herod_Antipas,_Tiberias,_4_BCE%E2%80%9339._1944.100.62830_(Obverse).jpg"
      },
      summary: "Herod Antipas, tetrarch of Galilee, minted bronze coins at Tiberias, the city he founded. This one has a palm branch. The society's record reads the legend as Herod the tetrarch, year 43. The other side names Gaius Caesar.",
      note: "The letters on this side are corroded. The reading is the museum record of this coin, not a guess from the photograph. Year 43 and the name of Gaius place the piece at the end of his reign, after John was killed. It still names the tetrarch who had John beheaded. It does not show that this coin was in his palace, and it does not fix the year Herod the Great died. This card stands beside John's death.",
      passages: [
        p("matthew", "Matthew 14:1"),
        p("mark", "Mark 6:14"),
        p("luke", "Luke 9:7")
      ]
    },
    {
      id: "john-death",
      title: "John the Baptist is killed",
      tier: 0,
      era: "galilee",
      year: 29.08,
      when: "c. AD 29",
      summary: "Herod, who had imprisoned John over Herodias, has John beheaded after an oath at a banquet. John's disciples bury the body and tell Jesus. Herod, hearing of Jesus, is perplexed.",
      passages: [
        p("matthew", "Matthew 14:1–12"),
        p("mark", "Mark 6:14–29"),
        p("luke", "Luke 9:7–9")
      ]
    },
    {
      id: "feeding-5000",
      title: "Five thousand are fed",
      tier: 0,
      era: "galilee",
      year: 29.112,
      when: "Spring, near Passover · c. AD 29",
      summary: "A great crowd follows Jesus to a deserted place. He feeds them from five loaves and two fish, and twelve baskets are left. John says the Passover was near, and that the people try to make him king by force. It is the only sign told by all four evangelists.",
      passages: [
        p("matthew", "Matthew 14:13–21"),
        p("mark", "Mark 6:30–44"),
        p("luke", "Luke 9:10–17"),
        p("john", "John 6:1–15")
      ]
    },
    {
      id: "walking-water",
      title: "Walking on the sea",
      tier: 1,
      era: "galilee",
      year: 29.144,
      when: "That night",
      summary: "The disciples strain at the oars in the dark. Jesus comes to them on the water. Matthew tells of Peter stepping out of the boat, and of the wind dropping when Jesus is received.",
      passages: [
        p("matthew", "Matthew 14:22–33"),
        p("mark", "Mark 6:45–52"),
        p("john", "John 6:16–21")
      ]
    },
    {
      id: "bread-of-life",
      title: "The bread of life",
      tier: 1,
      era: "galilee",
      year: 29.176,
      when: "Capernaum synagogue",
      summary: "In the synagogue at Capernaum, Jesus tells the crowd not to labor only for food that perishes. He says he is the bread of life that comes down from heaven.",
      passages: [p("john", "John 6:22–59", ["Exodus 16:4","Nehemiah 9:15","Psalm 78:24","Isaiah 54:13"])]
    },
    {
      id: "many-leave",
      title: "Many disciples turn back",
      tier: 2,
      era: "galilee",
      year: 29.208,
      when: "Capernaum",
      summary: "Many disciples find the teaching hard and leave. Peter says there is no one else to go to, because Jesus has the words of eternal life. Jesus says one of the Twelve is a devil.",
      passages: [p("john", "John 6:60–71")]
    },
    {
      id: "gennesaret",
      title: "Healings at Gennesaret",
      tier: 2,
      era: "galilee",
      year: 29.24,
      when: "c. AD 29",
      summary: "When they land at Gennesaret, people bring the sick on mats. As many as touch the fringe of his garment are made well.",
      passages: [p("matthew", "Matthew 14:34–36"), p("mark", "Mark 6:53–56")]
    },
    {
      id: "what-defiles",
      title: "What defiles a person",
      tier: 1,
      era: "galilee",
      year: 29.272,
      when: "c. AD 29",
      summary: "Pharisees and scribes object that the disciples eat with unwashed hands. Jesus says that what comes out of the heart is what defiles a person, not food going in.",
      passages: [p("matthew", "Matthew 15:1–20", ["Exodus 20:12","Deuteronomy 5:16","Exodus 21:17","Isaiah 29:13"]), p("mark", "Mark 7:1–23", ["Isaiah 29:13","Exodus 20:12","Deuteronomy 5:16","Exodus 21:17"])]
    },
    {
      id: "canaanite",
      title: "A Canaanite mother's faith",
      tier: 1,
      era: "galilee",
      year: 29.304,
      when: "The region of Tyre",
      summary: "A Gentile mother begs Jesus to free her daughter from a demon. After a sharp exchange she will not leave, and her daughter is healed.",
      passages: [p("matthew", "Matthew 15:21–28"), p("mark", "Mark 7:24–30")]
    },
    {
      id: "deaf-man",
      title: "A deaf man in the Decapolis",
      tier: 2,
      era: "galilee",
      year: 29.336,
      when: "The Decapolis",
      summary: "Friends bring a deaf man who can hardly speak. Jesus takes him aside, touches his ears and tongue, and the man hears and speaks plainly.",
      passages: [p("mark", "Mark 7:31–37")]
    },
    {
      id: "feeding-4000",
      title: "Four thousand are fed",
      tier: 1,
      era: "galilee",
      year: 29.368,
      when: "c. AD 29",
      summary: "A crowd has stayed with Jesus three days with nothing to eat. He feeds four thousand from seven loaves and a few small fish, and seven baskets are left.",
      passages: [p("matthew", "Matthew 15:32–39"), p("mark", "Mark 8:1–10")]
    },
    {
      id: "magdala",
      title: "The synagogue at Magdala",
      tier: 2,
      era: "galilee",
      year: 29.384,
      when: "Magdala, about 50 BC–AD 100",
      figure: {
        src: "img/finds/magdala-stone.jpg",
        alt: "Carved limestone block with a seven-branched menorah between columns",
        credit: "Photograph by Hanay of the Magdala stone. Licensed CC BY-SA 3.0. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Magdala_Stone_(4).jpg",
        license: "CC BY-SA 3.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/deed.en"
      },
      summary: "In 2009, work at Magdala on the western shore of the Sea of Galilee uncovered a synagogue of about 50 BC to AD 100, with painted walls. At its center was a carved limestone block with a seven-branched menorah, columns, and rosettes.",
      note: "The building and its date are secure. Readers differ on what the carvings mean, and on whether a synagogue was treated as sacred space while the temple still stood. The original stone was later removed for safekeeping, and a replica stands in the synagogue. This photograph shows the carved stone at Magdala in 2012. Matthew 15:39 sends the crowd away to the region of Magadan, often identified with Magdala. Mark 8:10 names Dalmanutha for that departure. Luke 8:2 names Mary Magdalene among the women who traveled with Jesus. A second first-century synagogue was found at the site in 2021. This card stands beside the departure to Magadan.",
      passages: [
        p("matthew", "Matthew 15:39"),
        p("luke", "Luke 8:2")
      ]
    },
    {
      id: "sign-demanded",
      title: "A sign is demanded",
      tier: 2,
      era: "galilee",
      year: 29.4,
      when: "c. AD 29",
      summary: "Pharisees ask for a sign from heaven. Jesus refuses, and warns the disciples about the leaven of the Pharisees and of Herod.",
      passages: [p("matthew", "Matthew 16:1–12"), p("mark", "Mark 8:11–21")]
    },
    {
      id: "bethsaida-blind",
      title: "A blind man at Bethsaida",
      tier: 2,
      era: "galilee",
      year: 29.432,
      when: "Bethsaida",
      summary: "At Bethsaida, Jesus leads a blind man out of the village. Sight returns in stages, until the man sees everything clearly. Jesus sends him home.",
      passages: [p("mark", "Mark 8:22–26")]
    },
    {
      id: "confession",
      title: "Peter's confession",
      tier: 0,
      era: "galilee",
      year: 29.464,
      when: "Caesarea Philippi",
      summary: "Near Caesarea Philippi, Jesus asks who people say he is, and then who the disciples say he is. Peter answers that he is the Christ, the Son of the living God. In Matthew, Jesus speaks of building his church and of the keys of the kingdom.",
      passages: [
        p("matthew", "Matthew 16:13–20"),
        p("mark", "Mark 8:27–30"),
        p("luke", "Luke 9:18–20")
      ]
    },
    {
      id: "passion-1",
      title: "He begins to speak of the cross",
      tier: 1,
      era: "galilee",
      year: 29.496,
      when: "After Caesarea Philippi",
      summary: "Jesus tells the disciples he must suffer, be killed, and rise. Peter rebukes him, and Jesus rebukes Peter. He calls the crowd to deny themselves and follow.",
      passages: [
        p("matthew", "Matthew 16:21–28"),
        p("mark", "Mark 8:31–9:1"),
        p("luke", "Luke 9:21–27")
      ]
    },
    {
      id: "transfiguration",
      title: "The transfiguration",
      tier: 0,
      era: "galilee",
      year: 29.528,
      when: "A high mountain",
      summary: "Jesus takes Peter, James, and John up a mountain. His face shines, Moses and Elijah talk with him, and a voice from the cloud says to listen to him. On the way down he tells them to keep it quiet until the Son of Man has risen.",
      passages: [
        p("matthew", "Matthew 17:1–13"),
        p("mark", "Mark 9:2–13"),
        p("luke", "Luke 9:28–36")
      ]
    },
    {
      id: "demon-boy",
      title: "A boy set free at the mountain's foot",
      tier: 1,
      era: "galilee",
      year: 29.56,
      when: "The next day",
      summary: "A father brings a boy the disciples could not free. Jesus rebukes the unclean spirit, and the boy is healed. He tells the disciples this kind comes out by prayer.",
      passages: [
        p("matthew", "Matthew 17:14–21"),
        p("mark", "Mark 9:14–29"),
        p("luke", "Luke 9:37–43")
      ]
    },
    {
      id: "passion-2",
      title: "A second word about his death",
      tier: 2,
      era: "galilee",
      year: 29.592,
      when: "Passing through Galilee",
      summary: "As they travel quietly through Galilee, Jesus again says the Son of Man will be delivered into human hands, killed, and raised. The disciples do not understand, and they are afraid to ask.",
      passages: [
        p("matthew", "Matthew 17:22–23"),
        p("mark", "Mark 9:30–32"),
        p("luke", "Luke 9:43–45")
      ]
    },
    {
      id: "temple-tax",
      title: "The temple tax in a fish's mouth",
      tier: 2,
      era: "galilee",
      year: 29.624,
      when: "Capernaum",
      summary: "Collectors of the temple tax ask Peter whether his teacher pays. Jesus sends him to catch a fish, and in its mouth is a coin for both of them.",
      passages: [p("matthew", "Matthew 17:24–27")]
    },
    {
      id: "who-is-greatest",
      title: "Who is the greatest?",
      tier: 2,
      era: "galilee",
      year: 29.656,
      when: "Capernaum",
      summary: "The disciples have been arguing about greatness. Jesus sets a child among them and says that to be first is to be last and servant of all.",
      passages: [
        p("matthew", "Matthew 18:1–5"),
        p("mark", "Mark 9:33–37"),
        p("luke", "Luke 9:46–48")
      ]
    },
    {
      id: "unforgiving",
      title: "Seventy times seven",
      tier: 2,
      era: "galilee",
      year: 29.688,
      when: "c. AD 29",
      summary: "Peter asks how often to forgive. Jesus answers with seventy times seven, and tells of a servant forgiven a vast debt who then refuses to forgive a small one.",
      passages: [p("matthew", "Matthew 18:21–35")]
    },
    {
      id: "sets-face",
      title: "He sets his face toward Jerusalem",
      tier: 1,
      era: "galilee",
      year: 29.72,
      when: "Leaving Galilee",
      summary: "As the days draw near for him to be taken up, Jesus sets his face to go to Jerusalem. A Samaritan village will not receive him. James and John want to call down fire, and he rebukes them.",
      passages: [p("luke", "Luke 9:51–56")]
    },
    {
      id: "would-be",
      title: "Three would-be followers",
      tier: 2,
      era: "road",
      year: 29.83,
      when: "On the way",
      summary: "One man offers to follow anywhere. Another asks to bury his father first, and another to say farewell at home. Jesus answers that the kingdom does not wait.",
      passages: [p("luke", "Luke 9:57–62"), p("matthew", "Matthew 8:19–22")]
    },
    {
      id: "seventy",
      title: "Seventy are sent ahead",
      tier: 1,
      era: "road",
      year: 29.845,
      when: "On the way",
      summary: "Jesus sends seventy others ahead of him, two by two, into the towns he is about to visit. They return with joy, and he tells them to rejoice that their names are written in heaven.",
      note: "The NKJV reads seventy. A footnote records that some manuscripts say seventy-two.",
      passages: [p("luke", "Luke 10:1–24")]
    },
    {
      id: "good-samaritan",
      title: "The good Samaritan",
      tier: 0,
      era: "road",
      year: 29.86,
      when: "On the way",
      summary: "A lawyer asks who his neighbor is. Jesus tells of a man left half dead on the road to Jericho. A priest and a Levite pass by. A Samaritan binds his wounds and pays for his care.",
      passages: [p("luke", "Luke 10:25–37", ["Deuteronomy 6:5","Leviticus 19:18"])]
    },
    {
      id: "martha-mary",
      title: "Martha and Mary",
      tier: 1,
      era: "road",
      year: 29.875,
      when: "A village on the way",
      summary: "Martha welcomes Jesus and is pulled about by much serving. Mary sits at his feet and listens. Jesus says Mary has chosen the good portion.",
      passages: [p("luke", "Luke 10:38–42")]
    },
    {
      id: "tabernacles",
      title: "The Feast of Tabernacles",
      tier: 1,
      era: "road",
      year: 29.89,
      when: "Tabernacles, c. AD 29",
      summary: "Jesus goes up to the feast in private, teaches in the temple, and divides the crowd. On the last day he cries out that anyone who thirsts should come to him and drink, and John says he meant the Spirit.",
      passages: [p("john", "John 7:1–52")]
    },
    {
      id: "accused",
      title: "A woman accused of adultery",
      tier: 1,
      era: "road",
      year: 29.905,
      when: "The temple",
      summary: "Scribes and Pharisees bring a woman caught in adultery and ask Jesus to judge her. He tells the one without sin to cast the first stone. They leave, and he tells her to sin no more.",
      note: "The NKJV prints this account. A footnote records that the earliest manuscripts, and many later ones, do not contain John 7:53–8:11.",
      passages: [p("john", "John 7:53–8:11")]
    },
    {
      id: "before-abraham",
      title: "Before Abraham was, I AM",
      tier: 1,
      era: "road",
      year: 29.92,
      when: "The temple",
      summary: "Jesus says he is the light of the world. The argument with the Pharisees ends with him taking the divine name to himself. They pick up stones.",
      passages: [p("john", "John 8:12–59")]
    },
    {
      id: "siloam",
      title: "The pool of Siloam",
      tier: 2,
      era: "road",
      year: 29.928,
      when: "Jerusalem, before AD 70",
      figure: {
        src: "img/finds/siloam-pool.jpg",
        alt: "Broad stone steps of the Second Temple pool of Siloam in the City of David",
        credit: "Photograph by Mark Barnes of the pool in the City of David. Licensed CC BY-SA 4.0. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:The_Second_Temple_Pool_of_Siloam.jpg",
        license: "CC BY-SA 4.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/deed.en"
      },
      summary: "In the autumn of 2004, sewer work in the City of David opened a large stone pool with steps on at least three sides. Ronny Reich and Eli Shukron excavated it. Coins of Alexander Jannaeus in the plaster date the pool no earlier than his reign, and coins of AD 69 mark when it went out of use.",
      note: "This is the pool of the late Second Temple period, southeast of the Old City. A smaller Byzantine pool nearby had been taken for the pool of John 9. The walk and the signs in the photograph are modern. The steps are the ancient pool. This card stands beside the man born blind, whom Jesus sent to wash there. The year on the path is that scene.",
      passages: [p("john", "John 9:7")]
    },
    {
      id: "born-blind",
      title: "A man born blind",
      tier: 1,
      era: "road",
      year: 29.935,
      when: "Jerusalem",
      summary: "Jesus anoints a blind man's eyes and sends him to wash in the pool of Siloam. The man comes back seeing. The Pharisees investigate, and Jesus finds the man again.",
      passages: [p("john", "John 9:1–41")]
    },
    {
      id: "shepherd",
      title: "The good shepherd",
      tier: 1,
      era: "road",
      year: 29.95,
      when: "Jerusalem",
      summary: "Jesus says he is the door of the sheep and the good shepherd, who lays down his life for the sheep and takes it up again. The crowd divides over him.",
      passages: [p("john", "John 10:1–21")]
    },
    {
      id: "dedication",
      title: "I and the Father are one",
      tier: 1,
      era: "road",
      year: 29.965,
      when: "The Feast of Dedication",
      summary: "At the Feast of Dedication, in winter, Jesus walks in Solomon's porch. He says that he and the Father are one. They try to seize him, and he withdraws beyond the Jordan, where many believe.",
      passages: [p("john", "John 10:22–42", ["Psalm 82:6"])]
    },
    {
      id: "bent-woman",
      title: "A bent woman healed on the Sabbath",
      tier: 2,
      era: "road",
      year: 29.98,
      when: "A synagogue on the way",
      summary: "Jesus lays hands on a woman who has been bent over for eighteen years. She stands up straight. The synagogue ruler objects because it is the Sabbath.",
      passages: [p("luke", "Luke 13:10–17")]
    },
    {
      id: "great-banquet",
      title: "A Sabbath meal and a great banquet",
      tier: 2,
      era: "road",
      year: 29.995,
      when: "On the way",
      summary: "At a Sabbath meal Jesus heals a man with dropsy and talks about taking the low seat. He tells of a great banquet whose invited guests refuse to come, so the poor and the disabled are brought in.",
      passages: [p("luke", "Luke 14:1–24")]
    },
    {
      id: "lost-son",
      title: "The lost son",
      tier: 0,
      era: "road",
      year: 30.01,
      when: "On the way",
      summary: "To Pharisees and scribes who grumble that he eats with sinners, Jesus tells of a lost sheep, a lost coin, and a lost son. The younger son wastes his inheritance, comes home, and the father runs to meet him. The older son stays outside, angry.",
      note: "Matthew tells a shorter parable of a lost sheep in Matthew 18:12–14.",
      passages: [p("luke", "Luke 15:1–32")]
    },
    {
      id: "rich-man-lazarus",
      title: "The rich man and Lazarus",
      tier: 1,
      era: "road",
      year: 30.025,
      when: "On the way",
      summary: "Jesus tells of a rich man who feasted every day and a poor man named Lazarus at his gate. After death, Lazarus is comforted and the rich man is in torment, and a great gulf is fixed between them.",
      passages: [p("luke", "Luke 16:19–31")]
    },
    {
      id: "ten-lepers",
      title: "Ten lepers, one turns back",
      tier: 2,
      era: "road",
      year: 30.04,
      when: "Between Samaria and Galilee",
      summary: "Ten men with leprosy cry out for mercy. Jesus sends them to the priests, and they are cleansed as they go. One, a Samaritan, turns back to give thanks.",
      passages: [p("luke", "Luke 17:11–19")]
    },
    {
      id: "persistent-widow",
      title: "The persistent widow",
      tier: 2,
      era: "road",
      year: 30.055,
      when: "On the way",
      summary: "Jesus tells of a widow who keeps coming to an unjust judge until he gives her justice. He tells the disciples to pray and not lose heart.",
      passages: [p("luke", "Luke 18:1–8")]
    },
    {
      id: "pharisee-tax-collector",
      title: "The Pharisee and the tax collector",
      tier: 1,
      era: "road",
      year: 30.07,
      when: "On the way",
      summary: "Two men go up to the temple to pray. The Pharisee thanks God that he is not like other people. The tax collector asks God to be merciful to him. Jesus says that man goes home justified.",
      passages: [p("luke", "Luke 18:9–14")]
    },
    {
      id: "lazarus",
      title: "Lazarus is raised",
      tier: 0,
      era: "road",
      year: 30.085,
      when: "Bethany, before the last Passover",
      summary: "Lazarus of Bethany, the brother of Mary and Martha, dies. Jesus arrives four days later, weeps, and calls Lazarus out of the tomb. Many believe. Some go and tell the Pharisees.",
      passages: [p("john", "John 11:1–44")]
    },
    {
      id: "council-plot",
      title: "The council decides he should die",
      tier: 1,
      era: "road",
      year: 30.1,
      when: "Jerusalem",
      summary: "The council fears that if Jesus continues, the Romans will take away their place and nation. Caiaphas says it is better that one man die for the people. From that day they plan to put him to death.",
      passages: [p("john", "John 11:45–53")]
    },
    {
      id: "ephraim",
      title: "Withdrawal to Ephraim",
      tier: 2,
      era: "road",
      year: 30.115,
      when: "Before Passover",
      summary: "Jesus no longer walks openly among the people. He goes to a town called Ephraim, near the wilderness, and stays there with the disciples. In Jerusalem, people look for him as Passover draws near.",
      passages: [p("john", "John 11:54–57")]
    },
    {
      id: "divorce",
      title: "A question about divorce",
      tier: 2,
      era: "road",
      year: 30.13,
      when: "Judea beyond the Jordan",
      summary: "Pharisees ask whether it is lawful to divorce for any cause. Jesus speaks of marriage from the beginning of creation, and of what God has joined together.",
      passages: [
        p("matthew", "Matthew 19:1–12", ["Genesis 1:27","Genesis 5:2","Genesis 2:24"]),
        p("mark", "Mark 10:1–12", ["Genesis 1:27","Genesis 5:2","Genesis 2:24"])
      ]
    },
    {
      id: "children",
      title: "He blesses the children",
      tier: 1,
      era: "road",
      year: 30.145,
      when: "On the way to Jerusalem",
      summary: "People bring children for Jesus to touch. The disciples rebuke them. Jesus is indignant, takes the children in his arms, and blesses them.",
      passages: [
        p("matthew", "Matthew 19:13–15"),
        p("mark", "Mark 10:13–16"),
        p("luke", "Luke 18:15–17")
      ]
    },
    {
      id: "rich-ruler",
      title: "The rich young ruler",
      tier: 1,
      era: "road",
      year: 30.16,
      when: "On the way to Jerusalem",
      summary: "A man asks what he must do to inherit eternal life. Jesus tells him to sell what he has, give to the poor, and follow. He goes away sad. Jesus speaks of a camel and the eye of a needle.",
      passages: [
        p("matthew", "Matthew 19:16–30", ["Exodus 20:12–16","Deuteronomy 5:16–20","Leviticus 19:18"]),
        p("mark", "Mark 10:17–31", ["Exodus 20:12–16","Deuteronomy 5:16–20"]),
        p("luke", "Luke 18:18–30", ["Exodus 20:12–16","Deuteronomy 5:16–20"])
      ]
    },
    {
      id: "passion-3",
      title: "Going up to Jerusalem",
      tier: 1,
      era: "road",
      year: 30.175,
      when: "On the road",
      summary: "On the way up to Jerusalem, Jesus takes the Twelve aside and tells them in detail what will happen: condemnation, handing over to the Gentiles, death, and rising on the third day.",
      passages: [
        p("matthew", "Matthew 20:17–19"),
        p("mark", "Mark 10:32–34"),
        p("luke", "Luke 18:31–34")
      ]
    },
    {
      id: "bartimaeus",
      title: "Blind Bartimaeus",
      tier: 1,
      era: "road",
      year: 30.19,
      when: "Jericho",
      summary: "A blind man begging outside Jericho cries out to the Son of David. Jesus asks what he wants, and the man asks for his sight. He receives it and follows.",
      note: "Mark names him Bartimaeus. Matthew speaks of two blind men.",
      passages: [
        p("matthew", "Matthew 20:29–34"),
        p("mark", "Mark 10:46–52"),
        p("luke", "Luke 18:35–43")
      ]
    },
    {
      id: "zacchaeus",
      title: "Zacchaeus",
      tier: 1,
      era: "road",
      year: 30.205,
      when: "Jericho",
      summary: "Zacchaeus, a chief tax collector, climbs a sycamore to see Jesus. Jesus stays at his house. Zacchaeus gives half his goods to the poor and promises to repay fourfold anyone he has cheated.",
      passages: [p("luke", "Luke 19:1–10")]
    },
    {
      id: "minas",
      title: "The parable of the minas",
      tier: 2,
      era: "road",
      year: 30.22,
      when: "Near Jerusalem",
      summary: "Because they suppose the kingdom will appear at once, Jesus tells of a nobleman who entrusts money to his servants and then returns to settle accounts.",
      passages: [p("luke", "Luke 19:11–27")]
    },
    {
      id: "anointing-bethany",
      title: "Mary anoints Jesus at Bethany",
      tier: 1,
      era: "road",
      year: 30.235,
      when: "Six days before Passover",
      summary: "At a dinner in Bethany, Mary anoints Jesus' feet with costly ointment and wipes them with her hair. Judas objects at the waste. Jesus says she has kept it for the day of his burial.",
      note: "John dates this dinner six days before Passover. Matthew and Mark tell it in the course of passion week. It is shown once, before the entry. The woman in Luke 7 is a different scene.",
      passages: [
        p("john", "John 12:1–8"),
        p("matthew", "Matthew 26:6–13"),
        p("mark", "Mark 14:3–9")
      ]
    },
    {
      id: "entry",
      title: "The triumphal entry",
      tier: 0,
      era: "passion",
      year: 30.252,
      when: "Sunday",
      summary: "Jesus rides a young donkey into Jerusalem. Crowds spread cloaks and branches and bless the coming king. When Pharisees tell him to rebuke them, he refuses.",
      passages: [
        p("matthew", "Matthew 21:1–11", ["Zechariah 9:9","Psalm 118:26"]),
        p("mark", "Mark 11:1–10", ["Psalm 118:26"]),
        p("luke", "Luke 19:28–40", ["Psalm 118:26"]),
        p("john", "John 12:12–19", ["Psalm 118:26","Zechariah 9:9"])
      ]
    },
    {
      id: "weeps",
      title: "Jesus weeps over the city",
      tier: 2,
      era: "passion",
      year: 30.2532,
      when: "Sunday",
      summary: "As he draws near and sees the city, Jesus weeps over Jerusalem. He says the things that make for peace are hidden from their eyes.",
      passages: [p("luke", "Luke 19:41–44")]
    },
    {
      id: "greeks",
      title: "Some Greeks ask to see Jesus",
      tier: 2,
      era: "passion",
      year: 30.2544,
      when: "The feast",
      summary: "Greeks who have come to worship ask Philip if they may see Jesus. He speaks of a grain of wheat falling into the ground, and a voice sounds from heaven.",
      passages: [p("john", "John 12:20–36")]
    },
    {
      id: "temple-look",
      title: "He looks around the temple",
      tier: 2,
      era: "passion",
      year: 30.2556,
      when: "Sunday evening",
      summary: "Jesus enters Jerusalem and the temple, looks around at everything, and, because it is late, goes out to Bethany with the Twelve.",
      passages: [p("mark", "Mark 11:11")]
    },
    {
      id: "fig-cursed",
      title: "A fig tree is cursed",
      tier: 1,
      era: "passion",
      year: 30.2568,
      when: "Monday",
      summary: "On the way in from Bethany, Jesus sees a fig tree in leaf but finds no fruit. He says that no one will eat fruit from it again.",
      passages: [p("matthew", "Matthew 21:18–19"), p("mark", "Mark 11:12–14")]
    },
    {
      id: "temple-clear",
      title: "The temple cleared again",
      tier: 1,
      era: "passion",
      year: 30.258,
      when: "Monday",
      summary: "Jesus drives out those buying and selling in the temple and overturns the tables of the money changers. He says the house is to be called a house of prayer. The chief priests look for a way to destroy him.",
      note: "See also the clearing John places at the first Passover. Readers differ on whether John and the Synoptics record one event or two.",
      passages: [
        p("matthew", "Matthew 21:12–17", ["Isaiah 56:7","Jeremiah 7:11","Psalm 8:2"]),
        p("mark", "Mark 11:15–19", ["Isaiah 56:7","Jeremiah 7:11"]),
        p("luke", "Luke 19:45–48", ["Isaiah 56:7","Jeremiah 7:11"])
      ]
    },
    {
      id: "fig-withered",
      title: "The fig tree has withered",
      tier: 2,
      era: "passion",
      year: 30.2592,
      when: "Tuesday morning",
      summary: "Passing the fig tree the next morning, the disciples see it withered from the roots. Jesus talks to them about faith and prayer.",
      passages: [p("matthew", "Matthew 21:20–22"), p("mark", "Mark 11:20–25")]
    },
    {
      id: "authority",
      title: "By what authority?",
      tier: 1,
      era: "passion",
      year: 30.2604,
      when: "Tuesday",
      summary: "In the temple the chief priests and elders ask who gave Jesus authority. He answers with a question about John's baptism, which they will not answer.",
      passages: [
        p("matthew", "Matthew 21:23–27"),
        p("mark", "Mark 11:27–33"),
        p("luke", "Luke 20:1–8")
      ]
    },
    {
      id: "two-sons",
      title: "The parable of two sons",
      tier: 2,
      era: "passion",
      year: 30.2616,
      when: "Tuesday",
      summary: "A father asks two sons to work in the vineyard. One refuses and then goes. The other agrees and does not go. Jesus applies it to tax collectors and to the chief priests.",
      passages: [p("matthew", "Matthew 21:28–32")]
    },
    {
      id: "tenants",
      title: "The wicked tenants",
      tier: 1,
      era: "passion",
      year: 30.2628,
      when: "Tuesday",
      summary: "A landowner's tenants beat his servants and kill his son to seize the inheritance. Jesus asks what the owner will do, and he speaks of the stone the builders rejected.",
      passages: [
        p("matthew", "Matthew 21:33–46", ["Psalm 118:22–23"]),
        p("mark", "Mark 12:1–12", ["Psalm 118:22–23"]),
        p("luke", "Luke 20:9–19", ["Psalm 118:22"])
      ]
    },
    {
      id: "wedding-feast",
      title: "The wedding feast",
      tier: 2,
      era: "passion",
      year: 30.264,
      when: "Tuesday",
      summary: "A king prepares a wedding for his son. The invited guests refuse and abuse the messengers. Others are brought in from the roads, and one man is found without a wedding garment.",
      passages: [p("matthew", "Matthew 22:1–14")]
    },
    {
      id: "tiberius-denarius",
      title: "A denarius of Tiberius",
      tier: 2,
      era: "passion",
      year: 30.2646,
      when: "Lugdunum, reign of Tiberius",
      figure: {
        src: "img/finds/tiberius-denarius.jpg",
        alt: "Silver denarius of Tiberius, with his laureate head and a seated figure",
        credit: "Photograph by Classical Numismatic Group. Licensed CC BY-SA 2.5. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Tiberius,_Denar,_Lyon,_CNG.jpg",
        license: "CC BY-SA 2.5",
        licenseHref: "https://creativecommons.org/licenses/by-sa/2.5/deed.en"
      },
      summary: "The ordinary silver denarius of Tiberius shows his laureate head and names him Tiberius Caesar, son of the deified Augustus. The other side names him pontifex maximus and shows a seated figure holding a branch. Coins of this type were minted at Lugdunum through his reign.",
      note: "Mark and Luke call the coin a denarius. Matthew calls it the tribute coin. This was the silver piece of the reigning Caesar. The gospels do not name Tiberius in this scene, and the photograph is not the coin Jesus was shown. This card stands beside that question.",
      passages: [
        p("matthew", "Matthew 22:19–21"),
        p("mark", "Mark 12:15–17"),
        p("luke", "Luke 20:24–25")
      ]
    },
    {
      id: "caesar",
      title: "Taxes to Caesar",
      tier: 1,
      era: "passion",
      year: 30.2652,
      when: "Tuesday",
      summary: "Pharisees and Herodians ask whether it is lawful to pay taxes to Caesar. Jesus asks whose image is on the coin, and says to render to Caesar what is Caesar's and to God what is God's.",
      passages: [
        p("matthew", "Matthew 22:15–22"),
        p("mark", "Mark 12:13–17"),
        p("luke", "Luke 20:20–26")
      ]
    },
    {
      id: "sadducees",
      title: "A question about the resurrection",
      tier: 2,
      era: "passion",
      year: 30.2664,
      when: "Tuesday",
      summary: "Sadducees pose a riddle about seven brothers and one wife. Jesus says they know neither the Scriptures nor the power of God, and that God is the God of the living.",
      passages: [
        p("matthew", "Matthew 22:23–33", ["Exodus 3:6","Exodus 3:15"]),
        p("mark", "Mark 12:18–27", ["Exodus 3:6","Exodus 3:15"]),
        p("luke", "Luke 20:27–40", ["Exodus 3:6","Exodus 3:15"])
      ]
    },
    {
      id: "great-commandment",
      title: "The great commandment",
      tier: 1,
      era: "passion",
      year: 30.2676,
      when: "Tuesday",
      summary: "Asked which commandment is the greatest, Jesus names love of God with the whole heart, and love of neighbor as oneself. A scribe agrees, and Jesus says he is not far from the kingdom.",
      passages: [p("matthew", "Matthew 22:34–40", ["Deuteronomy 6:5","Leviticus 19:18"]), p("mark", "Mark 12:28–34", ["Deuteronomy 6:4–5","Leviticus 19:18"])]
    },
    {
      id: "davids-son",
      title: "David's son, David's lord",
      tier: 2,
      era: "passion",
      year: 30.2688,
      when: "Tuesday",
      summary: "Jesus asks how the Christ can be merely David's son if David, in the Spirit, calls him lord. No one can answer, and the questions stop.",
      passages: [
        p("matthew", "Matthew 22:41–46", ["Psalm 110:1"]),
        p("mark", "Mark 12:35–37", ["Psalm 110:1"]),
        p("luke", "Luke 20:41–44", ["Psalm 110:1"])
      ]
    },
    {
      id: "woes",
      title: "Woes on the scribes and Pharisees",
      tier: 1,
      era: "passion",
      year: 30.27,
      when: "Tuesday",
      summary: "Jesus warns the crowds about the scribes and pronounces a series of woes on religious leaders who shut the kingdom, strain out a gnat, and neglect justice and mercy. He laments over Jerusalem.",
      passages: [
        p("matthew", "Matthew 23:1–39", ["Psalm 118:26"]),
        p("mark", "Mark 12:38–40"),
        p("luke", "Luke 20:45–47")
      ]
    },
    {
      id: "widows-mite",
      title: "The widow's two coins",
      tier: 2,
      era: "passion",
      year: 30.2712,
      when: "Tuesday",
      summary: "Watching the treasury, Jesus sees many rich people give large sums and a poor widow give two small coins. He says she has put in more than all of them.",
      passages: [p("mark", "Mark 12:41–44"), p("luke", "Luke 21:1–4")]
    },
    {
      id: "olivet",
      title: "The Olivet discourse",
      tier: 0,
      era: "passion",
      year: 30.2724,
      when: "Tuesday, on the Mount of Olives",
      summary: "Sitting on the Mount of Olives, Jesus answers questions about the temple's fall and the end of the age. He speaks of wars, persecution, a desolating sacrilege, the coming of the Son of Man, and the need to watch.",
      passages: [
        p("matthew", "Matthew 24:1–25:46", ["Daniel 11:31","Daniel 12:11"]),
        p("mark", "Mark 13:1–37", ["Daniel 11:31","Daniel 12:11"]),
        p("luke", "Luke 21:5–36")
      ]
    },
    {
      id: "trumpeting-place",
      title: "A stone from the temple",
      tier: 2,
      era: "passion",
      year: 30.273,
      when: "Jerusalem, before AD 70",
      figure: {
        src: "img/finds/trumpeting-place.jpg",
        alt: "Fallen parapet stone inscribed in Hebrew, to the place of trumpeting",
        credit: "Photograph by Andrey Zeigarnik of the Israel Museum display. Licensed CC BY-SA 2.0. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Trumpeting_place_Zeigarnik.jpg",
        license: "CC BY-SA 2.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/2.0/deed.en"
      },
      summary: "In 1968 Benjamin Mazar found a stone that had fallen onto the street below the southwest corner of the Temple Mount. The Hebrew that survives reads, to the place of trumpeting. The rest of the line is broken off.",
      note: "The stone is in the Israel Museum. The missing words are restored either as a call to declare the Sabbath, or as a call to distinguish the sacred from the ordinary. Josephus says a priest sounded a trumpet from the temple to mark the Sabbath. The disciples, leaving the temple, speak of its stones. This is one of those stones. It does not date the fall of the temple. This card stands beside that remark. The year on the path is that day.",
      passages: [
        p("matthew", "Matthew 24:1"),
        p("mark", "Mark 13:1"),
        p("luke", "Luke 21:5")
      ]
    },
    {
      id: "temple-stones",
      title: "Not one stone on another",
      tier: 2,
      era: "passion",
      year: 30.2736,
      when: "Tuesday",
      summary: "As they leave the temple, the disciples remark on the buildings. Jesus says not one stone will be left on another.",
      passages: [
        p("matthew", "Matthew 24:1–2"),
        p("mark", "Mark 13:1–2"),
        p("luke", "Luke 21:5–6")
      ]
    },
    {
      id: "days-of-distress",
      title: "Days of distress",
      tier: 2,
      era: "passion",
      year: 30.2748,
      when: "Tuesday",
      summary: "Jesus warns of false messiahs, wars, earthquakes, and persecution, and of a desolating sacrilege. He tells those in Judea to flee, and says the gospel will be proclaimed to all nations.",
      passages: [p("matthew", "Matthew 24:3–28", ["Daniel 11:31","Daniel 12:11"]), p("mark", "Mark 13:3–23", ["Daniel 11:31","Daniel 12:11"])]
    },
    {
      id: "son-of-man-comes",
      title: "The Son of Man comes",
      tier: 2,
      era: "passion",
      year: 30.276,
      when: "Tuesday",
      summary: "After the distress, the sun is darkened and the sign of the Son of Man appears. He sends his angels to gather the elect, and he tells his hearers to stay awake, for they do not know the day.",
      passages: [p("matthew", "Matthew 24:29–51"), p("mark", "Mark 13:24–37")]
    },
    {
      id: "ten-virgins",
      title: "Ten virgins",
      tier: 2,
      era: "passion",
      year: 30.2772,
      when: "Tuesday",
      summary: "Ten young women wait for the bridegroom. Five bring extra oil. The bridegroom delays, and the unprepared are shut out. Jesus says to watch.",
      passages: [p("matthew", "Matthew 25:1–13")]
    },
    {
      id: "talents",
      title: "The talents",
      tier: 2,
      era: "passion",
      year: 30.2784,
      when: "Tuesday",
      summary: "A man going on a journey entrusts talents to his servants. Two trade and double the money. One buries his talent and is condemned for it.",
      passages: [p("matthew", "Matthew 25:14–30")]
    },
    {
      id: "sheep-goats",
      title: "The sheep and the goats",
      tier: 2,
      era: "passion",
      year: 30.2796,
      when: "Tuesday",
      summary: "The Son of Man sits on his throne and separates the nations as a shepherd separates sheep from goats. He identifies himself with the hungry, the stranger, the sick, and the prisoner.",
      passages: [p("matthew", "Matthew 25:31–46")]
    },
    {
      id: "judas-bargain",
      title: "Judas agrees to betray him",
      tier: 1,
      era: "passion",
      year: 30.2808,
      when: "Wednesday",
      summary: "The chief priests look for a quiet way to arrest Jesus. Judas goes to them and agrees to hand him over for money, then watches for an opportunity.",
      passages: [
        p("matthew", "Matthew 26:1–5"),
        p("matthew", "Matthew 26:14–16"),
        p("mark", "Mark 14:1–2"),
        p("mark", "Mark 14:10–11"),
        p("luke", "Luke 22:1–6")
      ]
    },
    {
      id: "prepare-passover",
      title: "Preparing the Passover",
      tier: 2,
      era: "passion",
      year: 30.282,
      when: "Thursday",
      summary: "Jesus sends Peter and John into the city. A man carrying a jar of water leads them to a furnished upper room, and they prepare the Passover.",
      passages: [
        p("matthew", "Matthew 26:17–19"),
        p("mark", "Mark 14:12–16"),
        p("luke", "Luke 22:7–13")
      ]
    },
    {
      id: "last-supper",
      title: "The Last Supper",
      tier: 0,
      era: "passion",
      year: 30.2832,
      when: "Thursday evening",
      summary: "Jesus reclines with the Twelve for a last meal. He speaks of the betrayer, gives them bread and a cup, and tells them the kingdom is near even as this night begins his suffering.",
      note: "Matthew, Mark, and Luke present the supper as a Passover meal. John describes the death as happening on the Preparation of the Passover. This timeline follows the usual harmony: supper on Thursday evening, the cross on Friday.",
      passages: [
        p("matthew", "Matthew 26:20–29"),
        p("mark", "Mark 14:17–25"),
        p("luke", "Luke 22:14–23"),
        p("john", "John 13:1–30", ["Psalm 41:9"])
      ]
    },
    {
      id: "foot-washing",
      title: "Washing the disciples' feet",
      tier: 1,
      era: "passion",
      year: 30.2844,
      when: "Thursday evening",
      summary: "During supper Jesus rises, lays aside his outer garments, and washes the disciples' feet, including Peter's. He tells them to wash one another's feet.",
      passages: [p("john", "John 13:1–17")]
    },
    {
      id: "bread-and-cup",
      title: "Bread and cup",
      tier: 1,
      era: "passion",
      year: 30.2856,
      when: "Thursday evening",
      summary: "Jesus takes bread, gives thanks, breaks it, and gives it to them. He takes a cup as well and tells them to drink it. He says he will not drink of the fruit of the vine again until the kingdom.",
      passages: [
        p("matthew", "Matthew 26:26–29"),
        p("mark", "Mark 14:22–25"),
        p("luke", "Luke 22:15–20")
      ]
    },
    {
      id: "betrayal-foretold",
      title: "The betrayer is named",
      tier: 2,
      era: "passion",
      year: 30.2868,
      when: "Thursday evening",
      summary: "Jesus says one of the Twelve will betray him. John, at Peter's prompting, asks who it is. Jesus gives the morsel to Judas, and Judas goes out. It is night.",
      passages: [
        p("matthew", "Matthew 26:20–25"),
        p("mark", "Mark 14:17–21"),
        p("luke", "Luke 22:21–23"),
        p("john", "John 13:21–30")
      ]
    },
    {
      id: "greatness-at-table",
      title: "A dispute about greatness",
      tier: 2,
      era: "passion",
      year: 30.288,
      when: "Thursday evening",
      summary: "A dispute rises among them about which of them is the greatest. Jesus says the greatest must become like the youngest, and the leader like one who serves.",
      passages: [p("luke", "Luke 22:24–30")]
    },
    {
      id: "denial-foretold",
      title: "Peter's denial is foretold",
      tier: 1,
      era: "passion",
      year: 30.2892,
      when: "Thursday night",
      summary: "Jesus tells the disciples they will all fall away, and tells Peter that before the rooster crows he will deny him three times. Peter insists he will not.",
      passages: [
        p("matthew", "Matthew 26:30–35", ["Zechariah 13:7"]),
        p("mark", "Mark 14:26–31", ["Zechariah 13:7"]),
        p("luke", "Luke 22:31–34"),
        p("john", "John 13:36–38")
      ]
    },
    {
      id: "the-way",
      title: "The way, the truth, and the life",
      tier: 1,
      era: "passion",
      year: 30.2904,
      when: "Thursday night",
      summary: "In the farewell conversation Jesus tells the disciples not to let their hearts be troubled. He says he is the way, the truth, and the life, and he promises another Helper.",
      passages: [p("john", "John 14:1–31")]
    },
    {
      id: "the-vine",
      title: "The true vine",
      tier: 1,
      era: "passion",
      year: 30.2916,
      when: "Thursday night",
      summary: "Jesus says he is the true vine and his disciples are the branches. He commands them to abide in his love and to love one another as he has loved them.",
      passages: [p("john", "John 15:1–17")]
    },
    {
      id: "the-helper",
      title: "The Helper and the sorrow that turns",
      tier: 2,
      era: "passion",
      year: 30.2928,
      when: "Thursday night",
      summary: "Jesus warns the disciples they will be put out of the synagogues, and says it is better for them that he goes away, because the Helper will come. Their sorrow, he says, will turn to joy.",
      passages: [p("john", "John 15:18–16:33", ["Psalm 69:4"])]
    },
    {
      id: "high-priestly-prayer",
      title: "The prayer of the great high priest",
      tier: 1,
      era: "passion",
      year: 30.294,
      when: "Thursday night",
      summary: "Jesus lifts his eyes and prays. He asks the Father to glorify the Son, to keep the disciples, to sanctify them in the truth, and to make those who believe through them one.",
      passages: [p("john", "John 17:1–26")]
    },
    {
      id: "gethsemane",
      title: "Gethsemane",
      tier: 0,
      era: "passion",
      year: 30.2952,
      when: "Thursday night",
      summary: "Jesus goes with the disciples to a garden across the Kidron. He asks Peter, James, and John to watch, and he prays in agony that the cup might pass, and that the Father's will be done. He finds them sleeping.",
      passages: [
        p("matthew", "Matthew 26:36–46"),
        p("mark", "Mark 14:32–42"),
        p("luke", "Luke 22:39–46")
      ]
    },
    {
      id: "agony",
      title: "The sweat like drops of blood",
      tier: 1,
      era: "passion",
      year: 30.2964,
      when: "Thursday night",
      summary: "In the garden Jesus kneels and prays more earnestly. Luke says his sweat becomes like great drops of blood, and an angel strengthens him. He rises and finds the disciples sleeping for sorrow.",
      passages: [p("luke", "Luke 22:39–46"), p("matthew", "Matthew 26:36–46")]
    },
    {
      id: "arrest",
      title: "The arrest",
      tier: 1,
      era: "passion",
      year: 30.2976,
      when: "Thursday night",
      summary: "Judas arrives with a crowd carrying swords and clubs. Jesus steps forward and identifies himself, and the soldiers draw back and fall. He is bound and led away. He tells the disciples to let this happen.",
      passages: [
        p("matthew", "Matthew 26:47–56"),
        p("mark", "Mark 14:43–50"),
        p("luke", "Luke 22:47–53"),
        p("john", "John 18:2–12")
      ]
    },
    {
      id: "kiss",
      title: "The kiss",
      tier: 2,
      era: "passion",
      year: 30.2988,
      when: "Thursday night",
      summary: "Judas has given a sign: the one he kisses is the man. He comes up to Jesus and kisses him. Jesus asks if he is betraying the Son of Man with a kiss.",
      passages: [
        p("matthew", "Matthew 26:48–50"),
        p("mark", "Mark 14:44–46"),
        p("luke", "Luke 22:47–48")
      ]
    },
    {
      id: "servants-ear",
      title: "The servant's ear",
      tier: 2,
      era: "passion",
      year: 30.3,
      when: "Thursday night",
      summary: "One of the disciples strikes the high priest's servant and cuts off his right ear. John names the servant Malchus and the disciple Peter. Jesus touches the ear and heals him.",
      passages: [
        p("luke", "Luke 22:49–51"),
        p("john", "John 18:10–11"),
        p("matthew", "Matthew 26:51–54")
      ]
    },
    {
      id: "young-man",
      title: "A young man runs away",
      tier: 2,
      era: "passion",
      year: 30.3012,
      when: "Thursday night",
      summary: "A young man following Jesus, with only a linen cloth about him, is seized. He leaves the cloth and runs away naked. Mark alone tells this.",
      passages: [p("mark", "Mark 14:51–52")]
    },
    {
      id: "caiaphas-ossuary",
      title: "The ossuary of Joseph Caiaphas",
      tier: 2,
      era: "passion",
      year: 30.3018,
      when: "Jerusalem, first century",
      figure: {
        src: "img/finds/caiaphas-ossuary.jpg",
        alt: "Ornate limestone ossuary with a Hebrew inscription on one end, on display at the Israel Museum",
        credit: "Photograph by BRBurton of the Israel Museum display. Dedicated to the public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Kayafa%27s_Ossuary_2.JPG"
      },
      summary: "In November 1990, work on a park road in the Peace Forest at North Talpiot, Jerusalem, opened a burial cave. Zvi Greenhut of the Israel Antiquities Authority recorded twelve ossuaries. One ornate box is inscribed Joseph son of Caiaphas, in two spellings. It held the bones of several people, including a man of about sixty.",
      note: "Josephus names the high priest of these years Joseph Caiaphas. The name on the box matches. The cave held more than one person, and the inscriptions do not say which of them was the high priest. The photograph is the box on display. Matthew and John name Caiaphas at the night trial. Mark calls him only the high priest, so this card steps aside when only Mark is showing. The year on the path is that trial.",
      passages: [
        p("matthew", "Matthew 26:57"),
        p("luke", "Luke 3:2"),
        p("john", "John 18:13–14")
      ]
    },
    {
      id: "night-trial",
      title: "The night trial",
      tier: 1,
      era: "passion",
      year: 30.3024,
      when: "Thursday night",
      summary: "Jesus is taken first to Annas, then to Caiaphas and the council. Witnesses disagree. Asked if he is the Christ, the Son of God, he answers, and the high priest tears his robes. They condemn him and strike him.",
      passages: [
        p("matthew", "Matthew 26:57–68"),
        p("mark", "Mark 14:53–65"),
        p("luke", "Luke 22:63–71"),
        p("john", "John 18:12–24")
      ]
    },
    {
      id: "peter-denies",
      title: "Peter denies him",
      tier: 1,
      era: "passion",
      year: 30.3036,
      when: "Thursday night",
      summary: "In the courtyard, Peter is recognized three times. He denies knowing Jesus, and the rooster crows. The Lord turns and looks at Peter. Peter goes out and weeps.",
      passages: [
        p("matthew", "Matthew 26:69–75"),
        p("mark", "Mark 14:66–72"),
        p("luke", "Luke 22:54–62"),
        p("john", "John 18:15–18"),
        p("john", "John 18:25–27")
      ]
    },
    {
      id: "judas-remorse",
      title: "Judas returns the silver",
      tier: 2,
      era: "passion",
      year: 30.3048,
      when: "Friday morning",
      summary: "Seeing that Jesus is condemned, Judas regrets what he has done, returns the thirty pieces of silver, and hangs himself. The priests buy a potter's field with the money.",
      passages: [p("matthew", "Matthew 27:3–10", ["Jeremiah 32:6–9"])]
    },
    {
      id: "pilate-stone",
      title: "The Pilate stone",
      tier: 2,
      era: "passion",
      year: 30.3054,
      when: "Caesarea, AD 26–36",
      figure: {
        src: "img/finds/pilate-stone.jpg",
        alt: "Limestone block inscribed in Latin with the name Pontius Pilate, on display at the Israel Museum",
        credit: "Photograph by BRBurton of the Israel Museum display. Dedicated to the public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Pontius_Pilate_Inscription.JPG"
      },
      summary: "In June 1961 an Italian expedition under Antonio Frova found a limestone block reused as a step in the theater at Caesarea. The Latin names Pontius Pilate. The word Tiberieum is on the stone. The usual restoration says that he, prefect of Judea, dedicated that building.",
      note: "The edges are broken. Pontius Pilate and Tiberieum can be read. Prefect of Judea, and the statement that he dedicated the building, are restored from the letters that remain. The stone is now in the Israel Museum. It is the one inscription of his name that is generally accepted. It does not describe the trial. His bronze coins name Tiberius, not Pilate, so this card uses the stone. The verses below are the places the gospels name him. The year on the path is the trial, not the year the stone was cut.",
      passages: [
        p("matthew", "Matthew 27:2"),
        p("mark", "Mark 15:1"),
        p("luke", "Luke 23:1"),
        p("luke", "Luke 3:1"),
        p("john", "John 18:29")
      ]
    },
    {
      id: "pilate",
      title: "Before Pilate",
      tier: 1,
      era: "passion",
      year: 30.306,
      when: "Friday morning",
      summary: "The council hands Jesus over to Pilate. Pilate questions him, finds no crime, and offers the crowd a choice between Jesus and Barabbas. The crowd asks for Barabbas. Pilate washes his hands and delivers Jesus to be crucified.",
      passages: [
        p("matthew", "Matthew 27:1–2"),
        p("matthew", "Matthew 27:11–26"),
        p("mark", "Mark 15:1–15"),
        p("luke", "Luke 23:1–5"),
        p("luke", "Luke 23:13–25"),
        p("john", "John 18:28–19:16")
      ]
    },
    {
      id: "herod",
      title: "Before Herod",
      tier: 2,
      era: "passion",
      year: 30.3072,
      when: "Friday morning",
      summary: "Learning that Jesus is a Galilean, Pilate sends him to Herod, who is in Jerusalem. Herod questions him at length, gets no answer, mocks him, and sends him back.",
      passages: [p("luke", "Luke 23:6–12")]
    },
    {
      id: "mocked",
      title: "Scourged and mocked",
      tier: 2,
      era: "passion",
      year: 30.3084,
      when: "Friday",
      summary: "Jesus is scourged. Soldiers twist a crown of thorns, put a purple robe on him, and strike him. Pilate brings him out and says he finds no fault in him. The crowd calls for crucifixion.",
      passages: [
        p("matthew", "Matthew 27:26–31"),
        p("mark", "Mark 15:16–20"),
        p("john", "John 19:1–16")
      ]
    },
    /* Yehohanan's nail and the Alexamenos graffito sit on either side of
       the crucifixion. `year` is that place in the story. The object's own
       date is in `when` and in the note. */
    {
      id: "yehohanan-nail",
      title: "Yehohanan's crucifixion nail",
      tier: 2,
      era: "passion",
      year: 30.309,
      when: "Jerusalem, before AD 70",
      figure: {
        src: "img/finds/yehohanan-nail.jpg",
        alt: "Iron nail through a heel bone, on display at the Israel Museum",
        credit: "Photograph by Gary Lee Todd of the Israel Museum display. Released to the public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Nail_%26_Heel_Bone_Only_Known_Evidence_of_Crucifixion,_Jerusalem,_1st_C._AD_(29347803498).jpg"
      },
      summary: "In June 1968 Vassilios Tzaferis opened a Jewish tomb at Giv'at ha-Mivtar, northeast of the Old City of Jerusalem. One ossuary bears the name Yehohanan. The right heel bone is pierced by an iron nail about 11.5 cm long. The nail is bent, with traces of wood still on it, so it stayed in the bone when the body was taken down for burial.",
      note: "Tzaferis published the tombs in 1970 and dates the man after the turn of the era and before AD 70. Joseph Zias and Eliezer Sekeles set aside the first reconstruction in 1985: only the right heel is secure, and the nail is too short for both feet. Claims of a wooden plaque, broken legs, and nails in the arms do not hold. The ossuary shows Roman crucifixion followed by Jewish burial in Jerusalem in the gospel period. It does not name Jesus. The verses below are the crucifixion this card stands beside.",
      passages: [
        p("matthew", "Matthew 27:35"),
        p("mark", "Mark 15:24"),
        p("luke", "Luke 23:33"),
        p("john", "John 19:18")
      ]
    },
    {
      id: "crucifixion",
      title: "The crucifixion",
      tier: 0,
      era: "passion",
      year: 30.3096,
      when: "Friday",
      summary: "Jesus is crucified at Golgotha between two criminals. A charge is fixed over him. Soldiers divide his clothes. Darkness comes over the land. Women who followed him from Galilee look on from a distance.",
      note: "Mark says Jesus is crucified at the third hour. John places Pilate's judgment about the sixth hour. The hours may be counted differently. This timeline follows the shared sequence of the day rather than settling the clock.",
      passages: [
        p("matthew", "Matthew 27:32–56", ["Psalm 22:18","Psalm 22:1"]),
        p("mark", "Mark 15:21–41", ["Isaiah 53:12","Psalm 22:1"]),
        p("luke", "Luke 23:26–49", ["Hosea 10:8","Psalm 31:5"]),
        p("john", "John 19:16–37", ["Psalm 22:18","Exodus 12:46","Numbers 9:12","Psalm 34:20","Zechariah 12:10"])
      ]
    },
    {
      id: "alexamenos",
      title: "The Alexamenos graffito",
      tier: 2,
      era: "passion",
      year: 30.3102,
      when: "Rome, c. AD 200",
      figure: {
        src: "img/finds/alexamenos.jpg",
        alt: "Drawing of the Alexamenos graffito: a donkey-headed figure on a cross, and a smaller figure with a hand raised",
        credit: "Drawing of the graffito published in 1904, now in the public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Graffito_d%27Alexamenos.jpg"
      },
      summary: "Plaster from a room of the Paedagogium, a building on the Palatine Hill in Rome, shows a donkey-headed figure fixed to a cross, seen from behind, and a smaller figure with one hand raised. The Greek says that Alexamenos worships his god. The scratch was found in 1857 and is kept in the Palatine Museum. It is usually placed around AD 200.",
      note: "The drawing is mockery, often called the earliest surviving picture of a crucified figure treated as an object of worship. It is not a witness to the day of the crucifixion. Dates proposed for it run from the late first century to the late third. This card stands beside the crucifixion because that is the scene the drawing answers. The year on the path is not the date of the plaster. The verses below are that scene.",
      passages: [
        p("matthew", "Matthew 27:35"),
        p("mark", "Mark 15:24"),
        p("luke", "Luke 23:33"),
        p("john", "John 19:18")
      ]
    },
    {
      id: "simon-cyrene",
      title: "Simon carries the cross",
      tier: 2,
      era: "passion",
      year: 30.3108,
      when: "Friday",
      summary: "As they lead Jesus out, they seize Simon of Cyrene, coming in from the country, and lay the cross on him. Mark names Simon's sons, Alexander and Rufus.",
      passages: [
        p("matthew", "Matthew 27:32"),
        p("mark", "Mark 15:21"),
        p("luke", "Luke 23:26")
      ]
    },
    {
      id: "forgive-them",
      title: "Father, forgive them",
      tier: 2,
      era: "passion",
      year: 30.312,
      when: "Friday, from the cross",
      summary: "As he is crucified, Jesus asks the Father to forgive those who are doing this, because they do not know what they are doing. The soldiers cast lots for his clothes.",
      note: "The NKJV includes this saying. A footnote records that some manuscripts mark the first sentence of Luke 23:34 as a later addition. The seven words from the cross are woven from all four gospels. No single gospel lists them all.",
      passages: [p("luke", "Luke 23:33–34")]
    },
    {
      id: "paradise",
      title: "Today, in paradise",
      tier: 2,
      era: "passion",
      year: 30.3132,
      when: "Friday, from the cross",
      summary: "One of the criminals mocks Jesus. The other rebukes him and asks to be remembered. Jesus tells that man he will be with him that day in paradise.",
      passages: [p("luke", "Luke 23:39–43")]
    },
    {
      id: "behold-son",
      title: "Woman, behold your son",
      tier: 2,
      era: "passion",
      year: 30.3144,
      when: "Friday, from the cross",
      summary: "Jesus sees his mother and the disciple he loves standing nearby. He entrusts them to each other, and from that hour the disciple takes her to his own home.",
      passages: [p("john", "John 19:25–27")]
    },
    {
      id: "darkness",
      title: "Darkness over the land",
      tier: 2,
      era: "passion",
      year: 30.3156,
      when: "Friday, sixth to ninth hour",
      summary: "From the sixth hour until the ninth, darkness covers the land. The sun's light fails.",
      passages: [
        p("matthew", "Matthew 27:45"),
        p("mark", "Mark 15:33"),
        p("luke", "Luke 23:44–45")
      ]
    },
    {
      id: "forsaken",
      title: "Why have you forsaken me?",
      tier: 2,
      era: "passion",
      year: 30.3168,
      when: "Friday, the ninth hour",
      summary: "At the ninth hour Jesus cries out in Aramaic the opening of Psalm 22. Some standing there think he is calling Elijah and offer him sour wine.",
      passages: [p("matthew", "Matthew 27:46–49", ["Psalm 22:1"]), p("mark", "Mark 15:34–36", ["Psalm 22:1"])]
    },
    {
      id: "i-thirst",
      title: "I thirst",
      tier: 2,
      era: "passion",
      year: 30.318,
      when: "Friday, from the cross",
      summary: "Knowing that all is now finished, Jesus says he is thirsty. They put a sponge of sour wine on a hyssop branch and hold it to his mouth.",
      passages: [p("john", "John 19:28–29")]
    },
    {
      id: "it-is-finished",
      title: "It is finished",
      tier: 2,
      era: "passion",
      year: 30.3192,
      when: "Friday, from the cross",
      summary: "When he has received the sour wine, Jesus says that it is finished, bows his head, and gives up his spirit.",
      passages: [p("john", "John 19:30")]
    },
    {
      id: "into-your-hands",
      title: "Into your hands",
      tier: 2,
      era: "passion",
      year: 30.3204,
      when: "Friday, from the cross",
      summary: "Jesus cries out with a loud voice and commits his spirit into the Father's hands. Having said this, he breathes his last.",
      passages: [p("luke", "Luke 23:46", ["Psalm 31:5"])]
    },
    {
      id: "veil",
      title: "The veil and the centurion",
      tier: 1,
      era: "passion",
      year: 30.3216,
      when: "Friday, the ninth hour",
      summary: "The temple veil tears from top to bottom. The earth shakes. A centurion, seeing how Jesus dies, says this man was the Son of God. Matthew also tells of tombs opened.",
      passages: [
        p("matthew", "Matthew 27:51–54"),
        p("mark", "Mark 15:38–39"),
        p("luke", "Luke 23:45–47", ["Psalm 31:5"])
      ]
    },
    {
      id: "burial",
      title: "Buried in a new tomb",
      tier: 1,
      era: "passion",
      year: 30.3228,
      when: "Friday evening",
      summary: "Joseph of Arimathea asks Pilate for the body. He wraps it in linen and lays it in his own new tomb. Nicodemus brings myrrh and aloes. The women see where he is laid, and the Sabbath begins.",
      passages: [
        p("matthew", "Matthew 27:57–61"),
        p("mark", "Mark 15:42–47"),
        p("luke", "Luke 23:50–56"),
        p("john", "John 19:38–42")
      ]
    },
    {
      id: "guard",
      title: "The tomb is sealed and guarded",
      tier: 2,
      era: "passion",
      year: 30.324,
      when: "Saturday",
      summary: "The chief priests and Pharisees ask Pilate for a guard, remembering that Jesus spoke of rising after three days. They seal the stone and set the guard.",
      passages: [p("matthew", "Matthew 27:62–66")]
    },
    {
      id: "resurrection",
      title: "The resurrection",
      tier: 0,
      era: "risen",
      year: 30.34,
      when: "Sunday at dawn",
      summary: "At dawn on the first day of the week, women find the stone rolled away and the body gone. Angels tell them he is risen. Peter and John run to the tomb and find the linen cloths.",
      passages: [
        p("matthew", "Matthew 28:1–8"),
        p("mark", "Mark 16:1–8"),
        p("luke", "Luke 24:1–12"),
        p("john", "John 20:1–10")
      ]
    },
    {
      id: "mary-magdalene",
      title: "Mary Magdalene in the garden",
      tier: 1,
      era: "risen",
      year: 30.37,
      when: "Sunday morning",
      summary: "Mary stays at the tomb weeping. She supposes the man who speaks to her is the gardener, until he says her name. She goes and tells the disciples she has seen the Lord.",
      note: "Mark 16:9–11 also tells of this appearance. The NKJV prints Mark 16:9–20. Some early manuscripts end Mark at 16:8.",
      passages: [p("john", "John 20:11–18"), p("mark", "Mark 16:9–11")]
    },
    {
      id: "emmaus",
      title: "The road to Emmaus",
      tier: 1,
      era: "risen",
      year: 30.4,
      when: "Sunday",
      summary: "Two disciples walk to Emmaus, talking about what has happened. Jesus joins them, unrecognized, and explains the Scriptures. They know him when he breaks the bread, and he vanishes. They return to Jerusalem that hour.",
      passages: [p("luke", "Luke 24:13–35")]
    },
    {
      id: "upper-room",
      title: "Behind locked doors",
      tier: 1,
      era: "risen",
      year: 30.43,
      when: "Sunday evening",
      summary: "That evening Jesus stands among the disciples, shows them his hands and side, and breathes on them. Thomas is not with them.",
      passages: [p("luke", "Luke 24:36–43"), p("john", "John 20:19–23")]
    },
    {
      id: "thomas",
      title: "Thomas sees and believes",
      tier: 1,
      era: "risen",
      year: 30.52,
      when: "Eight days later",
      summary: "Thomas has said he will not believe unless he sees the wounds. Eight days later Jesus comes again, invites Thomas to touch him, and Thomas answers. Jesus blesses those who have not seen and yet believe.",
      passages: [p("john", "John 20:24–29")]
    },
    {
      id: "breakfast",
      title: "Breakfast by the sea",
      tier: 1,
      era: "risen",
      year: 30.6,
      when: "Galilee, afterward",
      summary: "Seven disciples fish all night on the Sea of Tiberias and catch nothing. At dawn Jesus stands on the shore, tells them to cast on the right side, and they cannot haul the net. He has a fire of coals, fish, and bread.",
      passages: [p("john", "John 21:1–14")]
    },
    {
      id: "peter-restored",
      title: "Peter is restored",
      tier: 1,
      era: "risen",
      year: 30.65,
      when: "By the sea",
      summary: "After breakfast Jesus asks Peter three times whether he loves him, and three times tells him to feed his sheep. He speaks of the death by which Peter will glorify God, and says, follow me.",
      passages: [p("john", "John 21:15–23")]
    },
    {
      id: "commission",
      title: "The great commission",
      tier: 0,
      era: "risen",
      year: 30.76,
      when: "A mountain in Galilee",
      summary: "The eleven go to the mountain in Galilee where Jesus has directed them. He says all authority is given to him, and he sends them to make disciples of all nations, baptizing and teaching, and he promises to be with them to the end of the age.",
      note: "Mark 16:15–18 is part of the longer ending. The NKJV prints Mark 16:9–20. Some early manuscripts end Mark at 16:8.",
      passages: [
        p("matthew", "Matthew 28:16–20"),
        p("mark", "Mark 16:15–18"),
        p("luke", "Luke 24:44–49")
      ]
    },
    {
      id: "ascension",
      title: "The ascension",
      tier: 0,
      era: "risen",
      year: 30.9,
      when: "Near Bethany",
      summary: "Jesus leads the disciples out as far as Bethany, lifts his hands, and blesses them. While he blesses them he parts from them and is carried up into heaven. They return to Jerusalem with great joy.",
      note: "Luke's gospel closes with the ascension. Acts tells of forty days of appearances and then the same departure. Mark 16:19 belongs to the longer ending of Mark.",
      passages: [p("luke", "Luke 24:50–53"), p("mark", "Mark 16:19–20"), p("acts", "Acts 1:1–11")]
    },
    {
      id: "waiting-jerusalem",
      title: "They wait in Jerusalem",
      tier: 1,
      era: "spirit",
      year: 30.93,
      when: "After the ascension",
      summary: "The apostles return to the city and go to the upper room. With the women, Mary the mother of Jesus, and his brothers, they continue together in prayer. About a hundred and twenty are gathered.",
      passages: [p("acts", "Acts 1:12–14")]
    },
    {
      id: "matthias",
      title: "Matthias joins the eleven",
      tier: 2,
      era: "spirit",
      year: 30.95,
      when: "Jerusalem",
      summary: "Peter says the place Judas left must be filled by someone who was with them from the baptism of John until the ascension. The company proposes Joseph called Barsabas, and Matthias. They pray, cast lots, and Matthias is numbered with the eleven.",
      note: "The lot is the last choice of this kind in Acts. The story then turns to the Spirit.",
      passages: [p("acts", "Acts 1:15–26", ["Psalm 69:25","Psalm 109:8"])]
    },
    {
      id: "pentecost",
      title: "The Spirit at Pentecost",
      tier: 0,
      era: "spirit",
      year: 31.05,
      when: "Pentecost, c. AD 30",
      summary: "On the day of Pentecost a sound like a violent wind fills the house, and what looks like fire rests on each of them. They speak in other languages, and visitors from many nations hear the great things of God in their own tongues. Peter says that Jesus, whom they crucified, God has made both Lord and Christ. About three thousand people are baptized.",
      passages: [p("acts", "Acts 2:1–41", ["Joel 2:28–32","Psalm 16:8–11","Psalm 110:1"])]
    },
    {
      id: "common-life",
      title: "The common life",
      tier: 1,
      era: "spirit",
      year: 31.12,
      when: "Jerusalem",
      summary: "They give themselves to the apostles' teaching, to fellowship, to the breaking of bread, and to prayers. Wonders are done. They share what they have so that no one is in need, and the Lord adds to their number daily.",
      passages: [p("acts", "Acts 2:42–47")]
    },
    {
      id: "beautiful-gate",
      title: "The gate called Beautiful",
      tier: 1,
      era: "spirit",
      year: 31.2,
      when: "The temple",
      summary: "Peter and John meet a man lame from birth at the temple gate called Beautiful. Peter says he has no silver or gold, and in the name of Jesus tells him to walk. The man goes into the temple walking and praising God. Peter tells the crowd to repent and turn.",
      passages: [p("acts", "Acts 3:1–26", ["Deuteronomy 18:15","Deuteronomy 18:18–19","Genesis 22:18","Genesis 26:4","Genesis 28:14"])]
    },
    {
      id: "first-council",
      title: "Peter and John before the council",
      tier: 1,
      era: "spirit",
      year: 31.28,
      when: "Jerusalem",
      summary: "The priests and the Sadducees arrest them for announcing the resurrection in Jesus. The council orders them not to speak in that name. They answer that the council must judge whether they should listen to men rather than to God, and they go back to their friends. The company prays for boldness, and the place is shaken.",
      passages: [p("acts", "Acts 4:1–31", ["Psalm 118:22","Psalm 2:1–2"])]
    },
    {
      id: "barnabas-field",
      title: "Barnabas sells a field",
      tier: 2,
      era: "jerusalem-church",
      year: 31.45,
      when: "Jerusalem",
      summary: "The company is of one heart. Those who own land or houses sell them and lay the money at the apostles' feet. Joseph, a Levite from Cyprus whom the apostles call Barnabas, sells a field and brings the money.",
      passages: [p("acts", "Acts 4:32–37")]
    },
    {
      id: "ananias",
      title: "Ananias and Sapphira",
      tier: 1,
      era: "jerusalem-church",
      year: 31.55,
      when: "Jerusalem",
      summary: "Ananias sells a possession, keeps back part of the price, and lays the rest at the apostles' feet as if it were the whole. Peter says he has lied to the Holy Spirit, and Ananias falls dead. Hours later Sapphira repeats the lie and dies also. Great fear comes on the church.",
      passages: [p("acts", "Acts 5:1–11")]
    },
    {
      id: "solomons-porch",
      title: "Signs in Solomon's porch",
      tier: 2,
      era: "jerusalem-church",
      year: 31.7,
      when: "The temple",
      summary: "The apostles do many signs among the people. Crowds carry the sick into the streets so that Peter's shadow might fall on them. People gather from the towns around Jerusalem, and they are healed.",
      passages: [p("acts", "Acts 5:12–16")]
    },
    {
      id: "night-angel",
      title: "An angel opens the prison",
      tier: 1,
      era: "jerusalem-church",
      year: 31.85,
      when: "Jerusalem",
      summary: "The high priest jails the apostles. During the night an angel opens the doors and tells them to speak in the temple. Brought before the council again, Peter says they will listen to God rather than to the council. Gamaliel advises the council to leave them alone. They are beaten and ordered not to speak. They leave glad that they were allowed to suffer for Jesus' name.",
      passages: [p("acts", "Acts 5:17–42")]
    },
    {
      id: "seven-chosen",
      title: "Seven are chosen",
      tier: 1,
      era: "jerusalem-church",
      year: 32.2,
      when: "c. AD 32",
      summary: "As the number of disciples grows, the Greek-speaking believers complain that their widows are overlooked in the daily distribution. The twelve ask the congregation to choose seven men to oversee that work. They choose Stephen, Philip, and five others. The apostles pray and lay hands on them.",
      note: "Later tradition calls these seven deacons. Acts does not use that title for them.",
      passages: [p("acts", "Acts 6:1–7")]
    },
    {
      id: "stephen",
      title: "Stephen is stoned",
      tier: 0,
      era: "jerusalem-church",
      year: 33.2,
      when: "c. AD 33",
      summary: "Stephen does great wonders, and men from the synagogue of the Freedmen stir up the people against him. Before the council he retells the story of Israel and says they have always resisted the Holy Spirit. They rush him out of the city and stone him. He asks the Lord Jesus to receive his spirit and not to hold this sin against them. The witnesses lay their clothes at the feet of a young man named Saul.",
      note: "Acts does not date Stephen's death. It is set here a few years after Pentecost, before Saul leaves for Damascus.",
      passages: [p("acts", "Acts 6:8–7:60", ["Genesis 12:1","Genesis 15:14","Exodus 3:12","Exodus 1:5","Exodus 2:14","Exodus 3:6","Exodus 3:15","Exodus 3:5","Exodus 3:7–8","Exodus 3:10","Deuteronomy 18:15","Exodus 32:1","Exodus 32:23","Amos 5:25–27","Isaiah 66:1–2"])]
    },
    {
      id: "saul-ravages",
      title: "Saul ravages the church",
      tier: 1,
      era: "jerusalem-church",
      year: 33.6,
      when: "Jerusalem and Judea",
      summary: "A great persecution begins that day. Devout men bury Stephen. Saul goes from house to house and drags men and women to prison. Those who are scattered travel through Judea and Samaria, telling the word. The apostles stay in Jerusalem.",
      passages: [p("acts", "Acts 8:1–4")]
    },
    {
      id: "philip-samaria",
      title: "Philip in Samaria",
      tier: 1,
      era: "scatter",
      year: 34.4,
      when: "A city of Samaria",
      summary: "Philip proclaims Christ in a city of Samaria, and many believe and are baptized. Simon, who had amazed the city with magic, believes too. Peter and John come down, pray, and the people receive the Holy Spirit. Simon offers money for the power to give the Spirit. Peter refuses him.",
      passages: [p("acts", "Acts 8:5–25")]
    },
    {
      id: "ethiopian",
      title: "Philip and the Ethiopian",
      tier: 1,
      era: "scatter",
      year: 34.7,
      when: "The road to Gaza",
      summary: "An angel sends Philip to the desert road. He meets an Ethiopian official of the queen, riding home and reading Isaiah. Philip begins from that passage and tells him the good news of Jesus. The man asks to be baptized, and Philip baptizes him.",
      note: "The NKJV includes the official's confession in Acts 8:37. A footnote records that the earliest manuscripts, and many later ones, omit that verse.",
      passages: [p("acts", "Acts 8:26–40", ["Isaiah 53:7–8"])]
    },
    {
      id: "damascus",
      title: "Light on the Damascus road",
      tier: 0,
      era: "scatter",
      year: 35.1,
      when: "Near Damascus, c. AD 35",
      summary: "Saul, still breathing threats, asks for letters so he can arrest disciples in Damascus. A light from heaven flashes around him, and a voice asks why he is persecuting the Lord. He is led blind into the city. Ananias, sent by the Lord, lays hands on him. Saul can see again, is baptized, and begins to proclaim that Jesus is the Son of God.",
      note: "Acts calls him Saul until the first journey, and then Paul. The years he later counts in his letters are not on this page.",
      passages: [p("acts", "Acts 9:1–19")]
    },
    {
      id: "damascus-basket",
      title: "Let down in a basket",
      tier: 2,
      era: "scatter",
      year: 35.4,
      when: "Damascus",
      summary: "Saul grows more capable, and the Jews in Damascus plot to kill him. They watch the gates day and night. The disciples take him by night and let him down through an opening in the wall in a basket.",
      passages: [p("acts", "Acts 9:20–25")]
    },
    {
      id: "saul-and-barnabas",
      title: "Barnabas stands with Saul",
      tier: 1,
      era: "scatter",
      year: 35.8,
      when: "Jerusalem",
      summary: "In Jerusalem the disciples are afraid of Saul and do not believe he is one of them. Barnabas brings him to the apostles and tells how he saw the Lord on the road and preached in Damascus. Saul speaks boldly. When the Greek-speaking Jews try to kill him, the brothers send him away to Tarsus.",
      passages: [p("acts", "Acts 9:26–30")]
    },
    {
      id: "church-peace",
      title: "The churches have peace",
      tier: 2,
      era: "scatter",
      year: 36.3,
      when: "Judea, Galilee, and Samaria",
      summary: "The church throughout Judea, Galilee, and Samaria has peace and is built up. It walks in the fear of the Lord and in the comfort of the Holy Spirit, and it multiplies.",
      passages: [p("acts", "Acts 9:31")]
    },
    {
      id: "aeneas-dorcas",
      title: "Aeneas and Dorcas",
      tier: 1,
      era: "scatter",
      year: 40.2,
      when: "Lydda and Joppa, c. AD 40",
      summary: "Peter comes to Lydda and tells Aeneas, who has been paralyzed for eight years, that Jesus Christ heals him. In Joppa, Tabitha, also called Dorcas, dies. She was full of good works. Peter prays, and she sits up. He stays many days in Joppa with Simon, a tanner.",
      passages: [p("acts", "Acts 9:32–43")]
    },
    {
      id: "cornelius",
      title: "The household of Cornelius",
      tier: 0,
      era: "scatter",
      year: 41,
      when: "Caesarea, c. AD 40",
      summary: "Cornelius, a centurion, is told in a vision to send for Peter. On a rooftop in Joppa, Peter sees a great sheet of animals and hears a voice say that he must not call unclean what God has made clean. He goes to Caesarea and preaches. The Holy Spirit falls on the Gentiles who hear, and Peter orders them to be baptized. Back in Jerusalem he tells what happened, and the circumcised believers glorify God.",
      note: "This is the first Gentile household in Acts. The question it opens is taken up again at the Jerusalem council.",
      passages: [p("acts", "Acts 10:1–11:18")]
    },
    {
      id: "antioch-church",
      title: "Christians at Antioch",
      tier: 1,
      era: "scatter",
      year: 42.2,
      when: "Antioch",
      summary: "People scattered by the persecution reach Antioch and speak about the Lord Jesus to the Greeks as well as to the Jews. A great number believes. The church in Jerusalem sends Barnabas. He sees the grace of God, fetches Saul from Tarsus, and for a whole year they teach a large company. The disciples are first called Christians in Antioch.",
      passages: [p("acts", "Acts 11:19–26")]
    },
    {
      id: "famine-gift",
      title: "Relief for Judea",
      tier: 2,
      era: "scatter",
      year: 43.4,
      when: "In the days of Claudius",
      summary: "Prophets come from Jerusalem to Antioch. One of them, Agabus, predicts a severe famine over all the world. The disciples decide to send relief to the believers in Judea, and they send it by Barnabas and Saul.",
      note: "Acts places the famine in the reign of Claudius. The year on this path is approximate.",
      passages: [p("acts", "Acts 11:27–30")]
    },
    {
      id: "james-and-peter",
      title: "James killed, Peter freed",
      tier: 1,
      era: "scatter",
      year: 44,
      when: "c. AD 44",
      summary: "Herod the king lays violent hands on some of the church. He kills James the brother of John with the sword, and when he sees that this pleases the people he imprisons Peter. The church prays earnestly. An angel wakes Peter, the chains fall off, and the iron gate opens by itself. Peter goes to the house of Mary, the mother of John Mark, where many are gathered in prayer.",
      note: "This Herod is Agrippa I, who died in AD 44. The James who is killed is the son of Zebedee, not James the Lord's brother.",
      passages: [p("acts", "Acts 12:1–19")]
    },
    {
      id: "herod-dies",
      title: "Herod is struck",
      tier: 2,
      era: "scatter",
      year: 44.3,
      when: "Caesarea",
      summary: "Herod, angry with Tyre and Sidon, receives their envoys. Dressed in royal robes he addresses them, and they shout that his is the voice of a god. He does not give the glory to God. An angel strikes him, and he dies. The word of God continues to grow.",
      passages: [p("acts", "Acts 12:20–24")]
    },
    {
      id: "return-with-mark",
      title: "They return with Mark",
      tier: 2,
      era: "scatter",
      year: 44.6,
      when: "From Jerusalem to Antioch",
      summary: "Barnabas and Saul finish their relief mission and return from Jerusalem. They bring John Mark with them.",
      passages: [p("acts", "Acts 12:25")]
    },
    {
      id: "sent-out",
      title: "Set apart in Antioch",
      tier: 0,
      era: "nations",
      year: 46.8,
      when: "c. AD 47",
      summary: "Prophets and teachers are gathered at Antioch. While they worship and fast, the Spirit says to set Barnabas and Saul apart for the work to which he has called them. They sail to Cyprus. At Paphos a magician named Elymas opposes them. Saul, also called Paul, tells him he will be blind for a time. The proconsul Sergius Paulus believes.",
      note: "From this scene on, Acts calls him Paul.",
      passages: [p("acts", "Acts 13:1–12")]
    },
    {
      id: "pisidian",
      title: "A sermon at Pisidian Antioch",
      tier: 1,
      era: "nations",
      year: 47.3,
      when: "Pisidian Antioch",
      summary: "John Mark leaves them at Perga and returns to Jerusalem. In the synagogue at Pisidian Antioch, Paul tells how God brought Israel a Savior in Jesus, raised him, and offers forgiveness through him. Many Gentiles believe. Jewish leaders incite the city, and Paul and Barnabas shake the dust from their feet and go on.",
      passages: [p("acts", "Acts 13:13–52", ["Psalm 89:20","1 Samuel 13:14","Psalm 2:7","Isaiah 55:3","Psalm 16:10","Habakkuk 1:5","Isaiah 49:6"])]
    },
    {
      id: "lystra",
      title: "Called gods at Lystra",
      tier: 1,
      era: "nations",
      year: 47.8,
      when: "Iconium and Lystra",
      summary: "In Iconium they speak boldly, and then flee a plot to stone them. In Lystra Paul heals a man lame from birth. The crowds call Barnabas Zeus and Paul Hermes and want to sacrifice. Paul and Barnabas tear their clothes and stop them. Jews from Antioch and Iconium win the crowds over, and they stone Paul and drag him out of the city. He gets up and goes on.",
      passages: [p("acts", "Acts 14:1–20")]
    },
    {
      id: "elders",
      title: "Elders in every church",
      tier: 2,
      era: "nations",
      year: 48.2,
      when: "The return to Antioch",
      summary: "They return through Lystra, Iconium, and Antioch, strengthening the disciples and saying that people enter the kingdom of God through many hardships. They appoint elders in every church, pray and fast, and commend them to the Lord. Back in Antioch they report that God has opened a door of faith to the Gentiles.",
      passages: [p("acts", "Acts 14:21–28")]
    },
    {
      id: "jerusalem-council",
      title: "The council at Jerusalem",
      tier: 0,
      era: "nations",
      year: 49.2,
      when: "c. AD 49",
      summary: "Some men come from Judea teaching that Gentile believers must be circumcised. Paul and Barnabas dispute with them and go up to Jerusalem. Peter says God gave the Holy Spirit to the Gentiles and made no distinction. James proposes a letter asking them to keep away from idolatry, from sexual immorality, and from meat that still has the blood. The church sends Judas and Silas to Antioch with the letter, and the people rejoice.",
      note: "Paul's letter to the Galatians also tells of a meeting in Jerusalem. Whether it is this council or an earlier visit is disputed. That letter is not on this page.",
      passages: [p("acts", "Acts 15:1–35", ["Amos 9:11–12"])]
    },
    {
      id: "sharp-parting",
      title: "Paul and Barnabas part",
      tier: 1,
      era: "nations",
      year: 49.5,
      when: "Antioch",
      summary: "Paul wants to visit the churches again. Barnabas wants to take John Mark, and Paul does not, because Mark had left them in Pamphylia. The disagreement is sharp. Barnabas takes Mark and sails to Cyprus. Paul chooses Silas and goes through Syria and Cilicia.",
      passages: [p("acts", "Acts 15:36–41")]
    },
    {
      id: "macedonia",
      title: "A call into Macedonia",
      tier: 1,
      era: "nations",
      year: 49.9,
      when: "Lystra to Troas",
      summary: "At Lystra, Paul takes Timothy, whose mother is a Jewish believer and whose father is Greek, and circumcises him because of the Jews in those places. The Spirit keeps the company from speaking in Asia and from entering Bithynia. At Troas Paul sees a Macedonian man asking for help. They conclude that God has called them to preach there, and they sail.",
      note: "Luke's account begins to say \"we\" at Troas. The narrator travels with Paul from here, and again on the later voyage to Rome.",
      passages: [p("acts", "Acts 16:1–12")]
    },
    {
      id: "philippi",
      title: "The jailer at Philippi",
      tier: 0,
      era: "nations",
      year: 50.3,
      when: "Philippi, c. AD 50",
      summary: "On the Sabbath they speak with women by the river. Lydia, a dealer in purple cloth, believes and is baptized, and she urges them to stay in her house. Paul orders a spirit of fortune-telling out of a slave girl. Her owners drag Paul and Silas before the magistrates. They are beaten and locked in the inner prison. At midnight they pray and sing, an earthquake opens the doors, and the jailer asks what he must do to be saved. He and his household believe. In the morning Paul says they have beaten Roman citizens in public, and the magistrates ask them to leave.",
      passages: [p("acts", "Acts 16:13–40")]
    },
    {
      id: "politarchs",
      title: "The politarchs of Thessalonica",
      tier: 2,
      era: "nations",
      year: 50.55,
      when: "Thessalonica, Roman period",
      figure: {
        src: "img/finds/politarchs.jpg",
        alt: "Greek inscription from the Vardar Gate naming the politarchs",
        credit: "Photograph by Richard Wilkison, published by Ernest DeWitt Burton, The American Journal of Theology 2 (1898). Public domain. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Politarch_inscription,_Golden_Gate_Thessaloniki,_before_1874.png"
      },
      summary: "A marble block from the Vardar Gate at Thessalonica is inscribed in Greek, in the time of the politarchs, and lists the city's politarchs with its treasurer and gymnasiarch. The gate was taken down in the 1870s, and the block was saved. It is now in the British Museum.",
      note: "The photograph was published in 1898. It is a record of the stone, not a picture of the museum gallery. The British Museum dates this block to the second century, later than Paul's visit. Other politarch inscriptions go back to the Hellenistic period, and some from Thessalonica belong to the reign of Augustus. Acts uses the title politarchs, in the plural, for the city officials who received the charge against Paul. That was the ordinary title for magistrates in Macedonian cities. This card stands beside that scene. The year on the path is Paul's visit, not the date of this block.",
      passages: [p("acts", "Acts 17:6")]
    },
    {
      id: "thessalonica",
      title: "Thessalonica and Berea",
      tier: 1,
      era: "nations",
      year: 50.7,
      when: "Macedonia",
      summary: "In the synagogue at Thessalonica, Paul explains that the Christ had to suffer and rise, and that this Jesus is the Christ. A mob accuses the believers of upsetting the whole world and of proclaiming a rival king. The brothers send Paul and Silas to Berea by night. The people there study the Scriptures every day. When opponents arrive from Thessalonica, the brothers send Paul on toward the sea.",
      passages: [p("acts", "Acts 17:1–15")]
    },
    {
      id: "areopagus",
      title: "Paul at the Areopagus",
      tier: 1,
      era: "nations",
      year: 50.95,
      when: "Athens",
      summary: "Athens is full of idols, and Paul's spirit is provoked. He reasons in the synagogue and in the marketplace. Philosophers take him to the Areopagus. He speaks of the God who made the world, and of a man whom God has raised from the dead. Some mock. Dionysius and a woman named Damaris believe, and others with them.",
      passages: [p("acts", "Acts 17:16–34")]
    },
    {
      id: "gallio",
      title: "Gallio, proconsul of Achaia",
      tier: 2,
      era: "nations",
      year: 51.2,
      when: "Delphi, about AD 52",
      figure: {
        src: "img/finds/gallio.jpg",
        alt: "Stone fragment from Delphi with the Greek name Gallio",
        credit: "Photograph by Gérard of a fragment in the Delphi Archaeological Museum. Licensed CC BY-SA 4.0. Cropped for this page. A blue line around the name was drawn on this photograph. It is not cut in the stone.",
        href: "https://commons.wikimedia.org/wiki/File:Delphes_Gallion.jpg",
        license: "CC BY-SA 4.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/deed.en"
      },
      summary: "Nine fragments of a Greek copy of a letter from the emperor Claudius were found at Delphi and joined between 1905 and 1910. The letter names Gallio, the emperor's friend and proconsul. Claudius's twenty-sixth acclamation as imperator dates the letter to about AD 52.",
      note: "This photograph is one fragment. The name Gallio can be read on it. Junius, friend, and proconsul are restored from the letters that remain on the set, and those restorations are generally accepted. The letter does not mention Paul, and it does not fix the first or last day of Gallio's year in office. His term is placed about AD 51/52, or possibly 52/53. That is the firmest date in the chronology of Acts. This card stands beside the hearing at Corinth. The year on the path is that stay.",
      passages: [p("acts", "Acts 18:12")]
    },
    {
      id: "corinth",
      title: "A year and a half in Corinth",
      tier: 0,
      era: "nations",
      year: 51.4,
      when: "Corinth, c. AD 51",
      summary: "Paul stays with Aquila and Priscilla, tentmakers who have lately come from Italy because Claudius had ordered the Jews to leave Rome. He works at the trade with them. Silas and Timothy arrive from Macedonia. Crispus, the ruler of the synagogue, believes. In a vision the Lord tells Paul to keep speaking, because he has many people in the city. The Jews bring Paul before Gallio, the proconsul, who refuses to judge a question about words and names.",
      note: "The Gallio inscription, on the card beside this scene, places his term in Achaia around AD 51. That is one of the firmer dates in Acts.",
      passages: [p("acts", "Acts 18:1–17")]
    },
    {
      id: "apollos",
      title: "Priscilla, Aquila, and Apollos",
      tier: 1,
      era: "nations",
      year: 52.3,
      when: "Cenchrea and Ephesus",
      summary: "Paul sails for Syria. At Cenchrea he has his hair cut because of a vow. He leaves Priscilla and Aquila in Ephesus and goes on. Apollos, an eloquent man who knows only the baptism of John, arrives and speaks boldly. Priscilla and Aquila take him aside and explain the way of God more accurately. He then crosses to Achaia and is a great help to the believers.",
      passages: [p("acts", "Acts 18:18–28")]
    },
    {
      id: "ephesus",
      title: "Two years in Ephesus",
      tier: 0,
      era: "nations",
      year: 53.5,
      when: "Ephesus, c. AD 53–55",
      summary: "Paul finds disciples who have not heard that there is a Holy Spirit. They are baptized in the name of the Lord Jesus, and the Spirit comes on them. He speaks in the synagogue, then every day in the lecture hall of Tyrannus, for two years, until everyone in the province of Asia has heard the word. Unusual miracles are done. The seven sons of Sceva try to use the name of Jesus, and the man with the evil spirit overpowers them. Many who practiced magic bring their books and burn them.",
      passages: [p("acts", "Acts 19:1–20")]
    },
    {
      id: "artemis",
      title: "A riot for Artemis",
      tier: 1,
      era: "nations",
      year: 55.6,
      when: "Ephesus",
      summary: "Paul purposes to pass through Macedonia and Achaia, and then to go to Jerusalem, saying that after that he must also see Rome. Demetrius, a silversmith who makes shrines of Artemis, gathers the craftsmen and says Paul has turned many people away. The city fills with confusion. For about two hours they shout that Artemis of the Ephesians is great. The city clerk quiets them and dismisses the assembly.",
      passages: [p("acts", "Acts 19:21–41")]
    },
    {
      id: "eutychus",
      title: "Eutychus at Troas",
      tier: 2,
      era: "nations",
      year: 56.4,
      when: "Troas, c. AD 56",
      summary: "Paul travels through Macedonia and spends three months in Greece, then sails from Philippi after the days of Unleavened Bread. At Troas, on the first day of the week, he speaks until midnight. A young man named Eutychus sinks into sleep and falls from the third story. They take him up dead. Paul embraces him, and they bring the boy in alive.",
      passages: [p("acts", "Acts 20:1–12")]
    },
    {
      id: "miletus",
      title: "Farewell at Miletus",
      tier: 1,
      era: "nations",
      year: 56.7,
      when: "Miletus",
      summary: "Paul sails past Ephesus. He is hurrying to be in Jerusalem, if possible, on the day of Pentecost. From Miletus he calls for the elders of the Ephesian church. He tells them that the Spirit keeps warning him, in city after city, that prison is waiting, and that he held nothing back of what God had given him to say. They kneel and pray on the beach, grieving most because he has said they will not see his face again.",
      passages: [p("acts", "Acts 20:13–38")]
    },
    {
      id: "agabus-belt",
      title: "Agabus binds his own hands",
      tier: 1,
      era: "rome",
      year: 57.3,
      when: "Tyre and Caesarea",
      summary: "Disciples at Tyre tell Paul, through the Spirit, not to go up to Jerusalem. He goes on. At Caesarea the prophet Agabus takes Paul's belt, binds his own hands and feet, and says the Jews in Jerusalem will bind the man who owns it. Paul answers that he is willing to be arrested, and even to die, for the sake of the Lord Jesus.",
      note: "Earlier the Spirit told Paul that chains were waiting. Here friends urge him not to go. He goes on.",
      passages: [p("acts", "Acts 21:1–14")]
    },
    {
      id: "temple-warning",
      title: "The temple warning",
      tier: 2,
      era: "rome",
      year: 57.42,
      when: "Jerusalem, before AD 70",
      figure: {
        src: "img/finds/temple-warning.jpg",
        alt: "Greek limestone tablet forbidding foreigners to enter the inner temple courts",
        credit: "Photograph by Onceinawhile of the stone in the Istanbul Archaeology Museums. Licensed CC BY-SA 3.0. Cropped for this page.",
        href: "https://commons.wikimedia.org/wiki/File:Jerusalem_Temple_Warning_Inscription.jpg",
        license: "CC BY-SA 3.0",
        licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/deed.en"
      },
      summary: "In 1871 Charles Clermont-Ganneau found a Greek limestone tablet reused in a building near the Temple Mount. It warns that no foreigner may pass the barrier around the temple, and that anyone caught is answerable for his own death. A second, broken copy was found in 1936 near the Lion Gate.",
      note: "The complete tablet is in Istanbul. The 1936 fragment is in the Israel Museum. The two excavated copies are accepted as genuine. Copies made for sale appeared soon after the 1871 find and are not. Scholars differ on whether foreigner meant every Gentile or only those who had not converted. The barrier is the setting of the charge in Acts 21 that Paul had brought Greeks into the temple. The stone does not name Paul. This card stands beside that arrest. The year on the path is that day.",
      passages: [p("acts", "Acts 21:28")]
    },
    {
      id: "temple-seized",
      title: "Seized in the temple",
      tier: 0,
      era: "rome",
      year: 57.55,
      when: "Jerusalem, c. AD 57",
      summary: "James and the elders receive Paul gladly and ask him to join four men under a vow, so that everyone will know he himself keeps the law. Jews from Asia see him in the temple and stir the crowd, claiming he has brought Greeks inside. They drag him out. The commander arrests him. Paul speaks to the people in Hebrew and tells of the light on the road and of a commission to the Gentiles. The crowd shouts for his death. As they stretch him out to be flogged, he says he is a Roman citizen, and the soldiers withdraw.",
      passages: [p("acts", "Acts 21:15–22:29")]
    },
    {
      id: "night-ride",
      title: "A plot, and a night ride",
      tier: 1,
      era: "rome",
      year: 57.7,
      when: "Jerusalem to Caesarea",
      summary: "Before the council Paul says he is on trial for the hope of the resurrection of the dead. Pharisees and Sadducees fall into a dispute. That night the Lord stands by him and says he must bear witness in Rome also. More than forty men vow not to eat until they have killed him. His nephew warns the commander, and soldiers take Paul by night to the governor Felix in Caesarea.",
      passages: [p("acts", "Acts 22:30–23:35", ["Exodus 22:28"])]
    },
    {
      id: "before-felix",
      title: "Two years before Felix",
      tier: 1,
      era: "rome",
      year: 58.2,
      when: "Caesarea, c. AD 57–59",
      summary: "The high priest Ananias and a lawyer named Tertullus accuse Paul of stirring revolt and trying to profane the temple. Paul says he was found purified in the temple, not with a mob. Felix adjourns the case. He sends for Paul often and talks with him. After two years Porcius Festus succeeds Felix. Wanting to grant the Jews a favor, Felix leaves Paul in prison.",
      passages: [p("acts", "Acts 24:1–27")]
    },
    {
      id: "appeal",
      title: "Paul appeals to Caesar",
      tier: 0,
      era: "rome",
      year: 59.7,
      when: "Caesarea, c. AD 59",
      summary: "Festus, wanting to do the Jews a favor, asks whether Paul will go up to Jerusalem to be judged. Paul says he stands at Caesar's tribunal, and he appeals to Caesar. King Agrippa and Bernice arrive and hear him. Paul tells again of the light on the road and of a mission to Jews and Gentiles. Agrippa, Festus, and Bernice agree that Paul has done nothing deserving death or chains, and that he might have been set free if he had not appealed to Caesar.",
      note: "Agrippa's short reply can be read as nearly being persuaded, or as brushing aside the idea that a little more talk would make him a Christian. Acts does not say which he meant.",
      passages: [p("acts", "Acts 25:1–26:32")]
    },
    {
      id: "fair-havens",
      title: "Advice at Fair Havens",
      tier: 1,
      era: "rome",
      year: 59.95,
      when: "The voyage begins",
      summary: "Paul is handed to a centurion named Julius, of the Augustan cohort. Aristarchus is with them, and the account again says \"we.\" At Myra they board a ship of Alexandria. The wind is against them. Passing Crete, they reach Fair Havens. Paul warns that the voyage will end in damage, but the harbor is poor for winter, and the majority decides to try for Phoenix.",
      passages: [p("acts", "Acts 27:1–12")]
    },
    {
      id: "malta",
      title: "Shipwreck on Malta",
      tier: 0,
      era: "rome",
      year: 60.05,
      when: "c. AD 60",
      summary: "A violent wind drives the ship. They undergird the hull and throw the cargo overboard. Paul tells them that an angel of the God he serves has promised he will stand before Caesar, and that everyone sailing with him will be saved, though the ship will be lost. On the fourteenth night they sense land. The soldiers plan to kill the prisoners. The centurion stops them, wanting to save Paul. All two hundred and seventy-six reach the shore. The island is Malta. A viper fastens on Paul's hand and he is unharmed. The father of Publius, the leading man of the island, is healed, and the rest of the sick come.",
      passages: [p("acts", "Acts 27:13–28:10")]
    },
    {
      id: "rome-house",
      title: "Two years in Rome",
      tier: 0,
      era: "rome",
      year: 60.6,
      when: "Rome, c. AD 60–62",
      summary: "After three months they sail on another Alexandrian ship. Believers from Rome meet them at the Forum of Appius and at Three Inns, and Paul thanks God and takes courage. He is allowed to live by himself with the soldier who guards him. He calls the Jewish leaders and explains the kingdom of God and Jesus from the Law and the Prophets. Some are persuaded and some are not. For two whole years he stays in his own rented house, welcoming all who come, preaching the kingdom of God and teaching about the Lord Jesus Christ with all boldness, and no one stops him.",
      note: "Acts ends here. It does not tell of Paul's death. Letters are often placed in these two years. They are not on this page yet.",
      passages: [p("acts", "Acts 28:11–31", ["Isaiah 6:9–10"])]
    }
  ];

  return {
    title: "The Gospel Timeline",
    translation: "NKJV",
    scope: "Matthew, Mark, Luke, John, and Acts",
    eras: eras,
    events: events
  };
})();
