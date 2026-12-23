/* Paintings behind the timeline. Each one is anchored to a scene.
   The page keeps the picture while that part of the story is in the
   center, then eases into the next picture as the next anchor approaches.
   Files are local so the page works from file://.
   Earliest years: Italian duecento and Ethiopian painting.
   Middle years: Giotto, Scrovegni Chapel.
   Later years: High Renaissance and Baroque.
   Sources are public domain or CC0. */
var TIMELINE_BACKGROUNDS = [
  {
    event: "prologue",
    src: "img/bg/berlinghiero.jpg",
    credit: "Berlinghiero, Madonna and Child, 1230s · public domain, The Met",
    href: "https://commons.wikimedia.org/wiki/File:Madonna_and_Child_MET_DT5279.jpg"
  },
  {
    event: "zechariah",
    src: "img/bg/zechariah.jpg",
    credit: "Ethiopian painter, Gabriel and Zechariah, about 1700 · public domain, British Library",
    href: "https://commons.wikimedia.org/wiki/File:Annunciation_to_Zechariah_British_Library_Add._MS_59874_Ethiopian_Bible.jpg"
  },
  {
    event: "annunciation",
    src: "img/bg/fre-seyon.jpg",
    credit: "Follower of Fre Seyon, Mary and her Son, late 1400s · public domain, Walters Art Museum",
    href: "https://commons.wikimedia.org/wiki/File:Fre_Seyon_-_Diptych_with_Mary_and_Her_Son_Flanked_by_Archangels,_Apostles_and_a_Saint_-_Walters_3612_-_Open.jpg"
  },
  {
    event: "nativity",
    src: "img/bg/ethiopian-mary.jpg",
    credit: "Ethiopian painter, Mary nursing the child, 1400s · public domain, Smithsonian",
    href: "https://commons.wikimedia.org/wiki/File:Virgin_Mary_nursing_the_infant_Christ.jpg"
  },
  {
    event: "boy-temple",
    src: "img/bg/ethiopian-mary.jpg",
    credit: "Ethiopian painter, Mary nursing the child, 1400s · public domain, Smithsonian",
    href: "https://commons.wikimedia.org/wiki/File:Virgin_Mary_nursing_the_infant_Christ.jpg"
  },
  {
    event: "baptism",
    src: "img/bg/giotto-baptism.jpg",
    credit: "Giotto, The Baptism of Christ, 1304–1306 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:Giotto_di_Bondone_-_No._23_Scenes_from_the_Life_of_Christ_-_7._Baptism_of_Christ_-_WGA09201.jpg"
  },
  {
    event: "cana",
    src: "img/bg/giotto-cana.jpg",
    credit: "Giotto, The Marriage at Cana, 1304–1306 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:Giotto_di_Bondone_-_No._24_Scenes_from_the_Life_of_Christ_-_8._Marriage_at_Cana_-_WGA09202.jpg"
  },
  {
    event: "lazarus",
    src: "img/bg/giotto-lazarus.jpg",
    credit: "Giotto, The Raising of Lazarus, 1304–1306 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:Giotto_di_Bondone_-_No._25_Scenes_from_the_Life_of_Christ_-_9._Raising_of_Lazarus_-_WGA09204.jpg"
  },
  {
    event: "entry",
    src: "img/bg/giotto-entry.jpg",
    credit: "Giotto, Entry into Jerusalem, 1304–1306 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:Giotto_di_Bondone_-_No._26_Scenes_from_the_Life_of_Christ_-_10._Entry_into_Jerusalem_-_WGA09206.jpg"
  },
  {
    event: "last-supper",
    src: "img/bg/last-supper.jpg",
    credit: "Leonardo da Vinci, The Last Supper, 1495–1498 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_(1452-1519)_-_The_Last_Supper_(1495-1498).jpg"
  },
  {
    event: "crucifixion",
    src: "img/bg/crucifixion.jpg",
    credit: "Diego Velázquez, Christ crucified, 1632 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:Cristo_crucificado.jpg"
  },
  {
    event: "pentecost",
    src: "img/bg/pentecost.jpg",
    credit: "El Greco, Pentecost, about 1600 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:El_Greco_-_The_Pentecost_-_WGA10533.jpg"
  },
  {
    event: "damascus",
    src: "img/bg/damascus.jpg",
    credit: "Caravaggio, The Conversion of Saint Paul, about 1600 · public domain",
    href: "https://commons.wikimedia.org/wiki/File:The_Conversion_of_Saint_Paul-Caravaggio_(c._1600-1).jpg"
  }
];
