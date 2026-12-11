// Lives that can be drawn to scale because the text states how they connect.
// Every position is a sum of stated years: a step adds (or, with sign: -1,
// subtracts) the number in its quote, which must appear in the KJV verse and
// read as that number (check_data.js checks both). "from" starts a person's
// birth at another person's birth. A chain stops where the text gives no
// stated link, and the chain's note says why.
window.CHAINS = [
  { id: "adam-noah", books: ["genesis"], title: "From Adam to Noah",
    note: "Each birth is placed by the father's stated age when he begat the son, and each bar runs for the stated days of his life. Noah's sons are not placed here: Shem's birth is given as two years after the flood (11:10), and the text does not say whether that counts from the flood's beginning or its end.",
    people: [
      { id: "adam", name: "Adam", char: "adam", born: { steps: [] }, life: [{ n: 930, ref: "5:5", quote: "all the days that Adam lived were nine hundred and thirty years" }] },
      { id: "seth", name: "Seth", char: "seth", born: { from: "adam", steps: [{ n: 130, ref: "5:3", quote: "Adam lived an hundred and thirty years" }] }, life: [{ n: 912, ref: "5:8", quote: "all the days of Seth were nine hundred and twelve years" }] },
      { id: "enos", name: "Enos", born: { from: "seth", steps: [{ n: 105, ref: "5:6", quote: "Seth lived an hundred and five years" }] }, life: [{ n: 905, ref: "5:11", quote: "all the days of Enos were nine hundred and five years" }] },
      { id: "cainan", name: "Cainan", born: { from: "enos", steps: [{ n: 90, ref: "5:9", quote: "Enos lived ninety years" }] }, life: [{ n: 910, ref: "5:14", quote: "all the days of Cainan were nine hundred and ten years" }] },
      { id: "mahalaleel", name: "Mahalaleel", born: { from: "cainan", steps: [{ n: 70, ref: "5:12", quote: "Cainan lived seventy years" }] }, life: [{ n: 895, ref: "5:17", quote: "all the days of Mahalaleel were eight hundred ninety and five years" }] },
      { id: "jared", name: "Jared", born: { from: "mahalaleel", steps: [{ n: 65, ref: "5:15", quote: "Mahalaleel lived sixty and five years" }] }, life: [{ n: 962, ref: "5:20", quote: "all the days of Jared were nine hundred sixty and two years" }] },
      { id: "enoch", name: "Enoch", char: "enoch", born: { from: "jared", steps: [{ n: 162, ref: "5:18", quote: "Jared lived an hundred sixty and two years" }] }, life: [{ n: 365, ref: "5:23", quote: "all the days of Enoch were three hundred sixty and five years" }], end: "God took him (5:24)" },
      { id: "methuselah", name: "Methuselah", born: { from: "enoch", steps: [{ n: 65, ref: "5:21", quote: "Enoch lived sixty and five years" }] }, life: [{ n: 969, ref: "5:27", quote: "all the days of Methuselah were nine hundred sixty and nine years" }] },
      { id: "lamech", name: "Lamech", char: "lamech-noah", born: { from: "methuselah", steps: [{ n: 187, ref: "5:25", quote: "Methuselah lived an hundred eighty and seven years" }] }, life: [{ n: 777, ref: "5:31", quote: "all the days of Lamech were seven hundred seventy and seven years" }] },
      { id: "noah", name: "Noah", char: "noah", born: { from: "lamech", steps: [{ n: 182, ref: "5:28", quote: "Lamech lived an hundred eighty and two years" }] }, life: [{ n: 950, ref: "9:29", quote: "all the days of Noah were nine hundred and fifty years" }],
        marks: [
          { label: "Noah begat Shem, Ham, and Japheth", steps: [{ n: 500, ref: "5:32", quote: "Noah was five hundred years old" }] },
          { label: "The flood of waters upon the earth", steps: [{ n: 600, ref: "7:6", quote: "Noah was six hundred years old" }] }
        ] }
    ] },

  { id: "shem-terah", books: ["genesis"], title: "From Shem to Terah",
    note: "Measured from Shem's birth. Each son is placed by his father's stated age when he begat him, and each life by that age plus the years he lived after. Abram is not placed here: Terah lived seventy years and begat Abram, Nahor, and Haran (11:26), which names three sons and does not say which was born in that year.",
    people: [
      { id: "shem", name: "Shem", char: "shem", born: { steps: [] }, life: [{ n: 100, ref: "11:10", quote: "Shem was an hundred years old" }, { n: 500, ref: "11:11", quote: "Shem lived after he begat Arphaxad five hundred years" }],
        marks: [{ label: "Shem begat Arphaxad two years after the flood", steps: [{ n: 100, ref: "11:10", quote: "Shem was an hundred years old" }] }] },
      { id: "arphaxad", name: "Arphaxad", born: { from: "shem", steps: [{ n: 100, ref: "11:10", quote: "Shem was an hundred years old" }] }, life: [{ n: 35, ref: "11:12", quote: "Arphaxad lived five and thirty years" }, { n: 403, ref: "11:13", quote: "Arphaxad lived after he begat Salah four hundred and three years" }] },
      { id: "salah", name: "Salah", born: { from: "arphaxad", steps: [{ n: 35, ref: "11:12", quote: "Arphaxad lived five and thirty years" }] }, life: [{ n: 30, ref: "11:14", quote: "Salah lived thirty years" }, { n: 403, ref: "11:15", quote: "Salah lived after he begat Eber four hundred and three years" }] },
      { id: "eber", name: "Eber", born: { from: "salah", steps: [{ n: 30, ref: "11:14", quote: "Salah lived thirty years" }] }, life: [{ n: 34, ref: "11:16", quote: "Eber lived four and thirty years" }, { n: 430, ref: "11:17", quote: "Eber lived after he begat Peleg four hundred and thirty years" }] },
      { id: "peleg", name: "Peleg", born: { from: "eber", steps: [{ n: 34, ref: "11:16", quote: "Eber lived four and thirty years" }] }, life: [{ n: 30, ref: "11:18", quote: "Peleg lived thirty years" }, { n: 209, ref: "11:19", quote: "Peleg lived after he begat Reu two hundred and nine years" }] },
      { id: "reu", name: "Reu", born: { from: "peleg", steps: [{ n: 30, ref: "11:18", quote: "Peleg lived thirty years" }] }, life: [{ n: 32, ref: "11:20", quote: "Reu lived two and thirty years" }, { n: 207, ref: "11:21", quote: "Reu lived after he begat Serug two hundred and seven years" }] },
      { id: "serug", name: "Serug", born: { from: "reu", steps: [{ n: 32, ref: "11:20", quote: "Reu lived two and thirty years" }] }, life: [{ n: 30, ref: "11:22", quote: "Serug lived thirty years" }, { n: 200, ref: "11:23", quote: "Serug lived after he begat Nahor two hundred years" }] },
      { id: "nahor", name: "Nahor (son of Serug)", born: { from: "serug", steps: [{ n: 30, ref: "11:22", quote: "Serug lived thirty years" }] }, life: [{ n: 29, ref: "11:24", quote: "Nahor lived nine and twenty years" }, { n: 119, ref: "11:25", quote: "Nahor lived after he begat Terah an hundred and nineteen years" }] },
      { id: "terah", name: "Terah", char: "terah", born: { from: "nahor", steps: [{ n: 29, ref: "11:24", quote: "Nahor lived nine and twenty years" }] }, life: [{ n: 205, ref: "11:32", quote: "the days of Terah were two hundred and five years" }],
        marks: [{ label: "Terah begat Abram, Nahor, and Haran", steps: [{ n: 70, ref: "11:26", quote: "Terah lived seventy years" }] }] }
    ] },

  { id: "abraham-jacob", books: ["genesis"], title: "From Abraham to Jacob",
    note: "Measured from Abram's birth. Sarah is not placed: the text gives her age at death (23:1) but no stated age linking her birth to Abram's. Esau has no bar, because his age at death is not stated. Joseph is not placed: Jacob's age at Joseph's birth is not stated.",
    people: [
      { id: "abraham", name: "Abraham", char: "abraham", born: { steps: [] }, life: [{ n: 175, ref: "25:7", quote: "an hundred threescore and fifteen years" }],
        marks: [
          { label: "Abram departs out of Haran", steps: [{ n: 75, ref: "12:4", quote: "seventy and five years old" }] },
          { label: "Abraham is circumcised", steps: [{ n: 99, ref: "17:24", quote: "ninety years old and nine" }] }
        ] },
      { id: "ishmael", name: "Ishmael", char: "ishmael", born: { from: "abraham", steps: [{ n: 86, ref: "16:16", quote: "fourscore and six years old" }] }, life: [{ n: 137, ref: "25:17", quote: "an hundred and thirty and seven years" }],
        marks: [{ label: "Ishmael is circumcised", steps: [{ n: 13, ref: "17:25", quote: "thirteen years old" }] }] },
      { id: "isaac", name: "Isaac", char: "isaac", born: { from: "abraham", steps: [{ n: 100, ref: "21:5", quote: "an hundred years old" }] }, life: [{ n: 180, ref: "35:28", quote: "an hundred and fourscore years" }],
        marks: [{ label: "Isaac takes Rebekah to wife", steps: [{ n: 40, ref: "25:20", quote: "Isaac was forty years old" }] }] },
      { id: "esau", name: "Esau", char: "esau", born: { from: "isaac", steps: [{ n: 60, ref: "25:26", quote: "Isaac was threescore years old when she bare them" }] },
        marks: [{ label: "Esau takes Judith and Bashemath", steps: [{ n: 40, ref: "26:34", quote: "Esau was forty years old" }] }] },
      { id: "jacob", name: "Jacob", char: "jacob", born: { from: "isaac", steps: [{ n: 60, ref: "25:26", quote: "Isaac was threescore years old when she bare them" }] }, life: [{ n: 147, ref: "47:28", quote: "an hundred forty and seven years" }],
        marks: [
          { label: "Jacob before Pharaoh: the days of the years of my pilgrimage", steps: [{ n: 130, ref: "47:9", quote: "an hundred and thirty years" }] },
          { label: "Jacob begins his seventeen years in the land of Egypt", steps: [{ n: 147, ref: "47:28", quote: "an hundred forty and seven years" }, { n: 17, sign: -1, ref: "47:28", quote: "in the land of Egypt seventeen years" }] }
        ] }
    ] },

  { id: "joseph", books: ["genesis"], title: "Joseph",
    note: "Measured from Joseph's birth. His life is not joined to Jacob's, because Jacob's age at Joseph's birth is not stated.",
    people: [
      { id: "joseph", name: "Joseph", char: "joseph", born: { steps: [] }, life: [{ n: 110, ref: "50:26", quote: "an hundred and ten years old" }],
        marks: [
          { label: "Joseph feeding the flock with his brethren", steps: [{ n: 17, ref: "37:2", quote: "seventeen years old" }] },
          { label: "Joseph stands before Pharaoh", steps: [{ n: 30, ref: "41:46", quote: "thirty years old" }] }
        ] }
    ] },

  { id: "aaron-moses", books: ["exodus", "numbers", "deuteronomy"], title: "Aaron and Moses",
    note: "Measured from Aaron's birth. Moses is placed by their two stated ages at the same moment, when they spake unto Pharaoh (Exodus 7:7).",
    people: [
      { id: "aaron", name: "Aaron", char: "aaron", born: { steps: [] }, life: [{ n: 123, book: "numbers", ref: "33:39", quote: "an hundred and twenty and three years old" }],
        marks: [{ label: "Aaron and Moses speak unto Pharaoh", steps: [{ n: 83, book: "exodus", ref: "7:7", quote: "fourscore and three years old" }] }] },
      { id: "moses", name: "Moses", char: "moses", born: { from: "aaron", steps: [{ n: 83, book: "exodus", ref: "7:7", quote: "fourscore and three years old" }, { n: 80, sign: -1, book: "exodus", ref: "7:7", quote: "Moses was fourscore years old" }] }, life: [{ n: 120, book: "deuteronomy", ref: "34:7", quote: "an hundred and twenty years old when he died" }],
        marks: [{ label: "Moses tells Israel he shall not go over Jordan", steps: [{ n: 120, book: "deuteronomy", ref: "31:2", quote: "an hundred and twenty years old this day" }] }] }
    ] },

  { id: "caleb", books: ["joshua"], title: "Caleb",
    note: "Measured from Caleb's birth, from his own words to Joshua.",
    people: [
      { id: "caleb", name: "Caleb", char: "caleb", born: { steps: [] },
        marks: [
          { label: "Moses sends Caleb from Kadeshbarnea to espy out the land", steps: [{ n: 40, ref: "14:7", quote: "Forty years old was I" }] },
          { label: "Caleb asks Joshua for the mountain of the Anakims", steps: [{ n: 85, ref: "14:10", quote: "fourscore and five years old" }] }
        ] }
    ] },
  { id: "moses-acts", books: ["acts"], title: "Moses (in Stephen's words)",
    note: "Measured from Moses' birth, from Stephen's speech. Acts does not state Moses' age at death, so there is no bar for his life; the forty years in the wilderness (7:36) are not placed, because the speech does not say when they began.",
    people: [
      { id: "moses", name: "Moses", char: "moses", born: { steps: [] },
        marks: [
          { label: "It came into his heart to visit his brethren", steps: [{ n: 40, ref: "7:23", quote: "full forty years old" }] },
          { label: "An angel of the Lord appears to him in the wilderness of mount Sina", steps: [{ n: 40, ref: "7:23", quote: "full forty years old" }, { n: 40, ref: "7:30", quote: "when forty years were expired" }] }
        ] }
    ] }
];
