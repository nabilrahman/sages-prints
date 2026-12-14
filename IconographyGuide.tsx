import * as React from "react"
import { addPropertyControls } from "framer"

type Sym = { h: string; t: string; seen?: string }
type Work = { slug: string; title: string }
type Set = {
    id: string
    name: string
    native?: string
    nativeLang?: string
    nativeFont?: string
    rtl?: boolean
    path: string
    base: string
    accent: string
    intro: string
    works: Work[]
    symbols: Sym[]
    live: boolean
}

const GH = "https://raw.githubusercontent.com/nabilrahman/"
const SANS = "'Atkinson Hyperlegible', system-ui, sans-serif"
const SERIF = "'Cormorant Garamond', Georgia, serif"

const SETS: Set[] = [
    {
        id: "christ",
        name: "Christ",
        native: "ഈശോ · இயேசு",
        nativeLang: "ml",
        nativeFont: "'Noto Serif Malayalam', 'Noto Serif Tamil', serif",
        path: "/jesus",
        base: GH + "jesus-prints/main/",
        accent: "#9E2B21",
        intro: "Devotional images of Christ for South Asian homes, painted with a South Asian face.",
        works: [
            { slug: "sacred-heart", title: "The Sacred Heart" },
            { slug: "crucifixion", title: "The Crucifixion" },
            { slug: "robed-cross", title: "The Robed Christ" },
            { slug: "crucifixion-shroud", title: "The Crucifixion, with Shroud" },
        ],
        symbols: [
            { h: "The Sacred Heart", t: "A heart in flames, ringed with thorns and topped with a cross: love that burns and suffers. The devotion spread from the visions of Margaret Mary Alacoque in 17th-century France.", seen: "The Sacred Heart" },
            { h: "Cruciform halo", t: "A halo with a cross set inside it. In Christian art it is kept for Christ alone; saints get a plain ring of light.", seen: "The Sacred Heart" },
            { h: "Crown of thorns", t: "Plaited by the soldiers and pressed on his head in mockery of a king (Mark 15:17). Around the Sacred Heart it stands for suffering taken on willingly." },
            { h: "The wound in the side", t: "Made by a soldier’s spear after his death, from which blood and water flowed (John 19:34). Painters show it as a small gash below the ribs." },
            { h: "The cross", t: "The Roman instrument of execution, turned by Christians into the sign of sacrifice and of victory over death." },
            { h: "Darkened sky", t: "The Gospels say darkness covered the land from noon until three in the afternoon as he died (Mark 15:33). Painters break the clouds to let a little light through.", seen: "The Crucifixion" },
            { h: "The seamless robe", t: "His tunic was woven in one piece without a seam, so the soldiers cast lots for it rather than tear it (John 19:23–24).", seen: "The Robed Christ" },
            { h: "The shroud", t: "The clean linen cloth in which Joseph of Arimathea wrapped the body for burial (Mark 15:46).", seen: "The Crucifixion, with Shroud" },
            { h: "Brass lamps", t: "In Kerala the tall brass oil lamp, lit at dusk, stands before sacred images in Christian as well as Hindu homes.", seen: "The Sacred Heart" },
        ],
        live: true,
    },
    {
        id: "shiva",
        name: "Shiva",
        native: "शिव · சிவன்",
        nativeLang: "hi",
        nativeFont: "'Noto Serif Devanagari', 'Noto Serif Tamil', serif",
        path: "/shiva",
        base: GH + "shiva-prints/main/",
        accent: "#2F5C92",
        intro: "Devotional images of Shiva that keep every traditional sign: the moon, the river, the third eye, the blue throat.",
        works: [
            { slug: "shiva-mahayogi", title: "Mahayogi" },
            { slug: "shiva-nataraja", title: "Nataraja" },
            { slug: "shiva-ganga", title: "The Descent of the Ganga" },
            { slug: "shiva-portrait", title: "Shiva, Blessing" },
        ],
        symbols: [
            { h: "Crescent moon", t: "Worn in the hair as Chandrashekhara. It marks Shiva as master of time, the moon’s waxing and waning." },
            { h: "The Ganga in his hair", t: "When the heavenly river fell to earth, Shiva caught her in his matted locks to break her force (Gangadhara).", seen: "The Descent of the Ganga" },
            { h: "Third eye", t: "The eye of insight between the brows. Opened in anger, it burned Kama, the god of desire, to ash." },
            { h: "Blue throat", t: "Neelakantha: he drank the poison that rose from the churning of the ocean and held it in his throat to save the world." },
            { h: "Three lines of ash", t: "Tripundra, the vibhuti marks worn by devotees of Shiva, recalling the ash that everything returns to." },
            { h: "Cobra", t: "Coiled at his neck: fear and death worn as an ornament, mastered rather than avoided." },
            { h: "Trishula and damaru", t: "The trident of creation, preservation and dissolution, and the small drum whose beat is said to have given rise to sound and the Sanskrit letters." },
            { h: "Nandi", t: "The bull who carries Shiva and sits facing his shrine in every Shiva temple, the model of a devotee’s attention." },
            { h: "Tiger skin", t: "Worn or sat upon: the ascetic who has overcome the wild force of desire and pride.", seen: "Mahayogi" },
        ],
        live: true,
    },
    {
        id: "greek",
        name: "The Greek gods",
        native: "οἱ θεοὶ τοῦ Ὀλύμπου",
        nativeLang: "el",
        nativeFont: "'GFS Didot', 'Noto Serif', serif",
        path: "/greek",
        base: GH + "greek-prints/main/",
        accent: "#9E4027",
        intro: "The Olympians and a Titan, painted in the manner of the 19th-century academies.",
        works: [
            { slug: "greek-zeus", title: "Zeus on Olympus" },
            { slug: "greek-poseidon", title: "Poseidon" },
            { slug: "greek-dionysus", title: "Dionysus in the Vineyard" },
            { slug: "greek-prometheus", title: "Prometheus Bringing Fire" },
        ],
        symbols: [
            { h: "Thunderbolt", t: "Forged for Zeus by the Cyclopes. It marks him as master of the sky and the final judge among gods and people.", seen: "Zeus on Olympus" },
            { h: "Eagle", t: "The bird of Zeus, which flies highest and carries his will. Its place at his feet shows his rule over the sky.", seen: "Zeus on Olympus" },
            { h: "Oak wreath", t: "The oak was sacred to Zeus; at Dodona, his oldest oracle, priests read his answers in the rustling of its leaves.", seen: "Zeus on Olympus" },
            { h: "Trident", t: "The three-pronged spear of Poseidon. With it he stirs storms, calms the sea and splits rock to make springs.", seen: "Poseidon" },
            { h: "Grapes and ivy", t: "Dionysus gave wine to people. The ivy stays green all winter, and both stand for life that keeps returning.", seen: "Dionysus in the Vineyard" },
            { h: "Thyrsus", t: "A fennel staff topped with a pine cone and wound with ivy, carried by Dionysus and his followers in procession.", seen: "Dionysus in the Vineyard" },
            { h: "Panther", t: "The wild animal that walks tame beside Dionysus: the untamed made gentle, and the god’s journeys from the East.", seen: "Dionysus in the Vineyard" },
            { h: "Fennel stalk", t: "Prometheus hid fire inside a hollow stalk of giant fennel, where an ember can smoulder unseen, and carried it from the gods to us.", seen: "Prometheus Bringing Fire" },
            { h: "Himation", t: "The draped wool mantle of ancient Greece, worn over one shoulder or around the hips. Academic painters used it to clothe the gods." },
        ],
        live: true,
    },
    {
        id: "miniatures",
        name: "Persian & Mughal miniatures",
        native: "نگارگری",
        nativeLang: "fa",
        nativeFont: "'Vazirmatn', 'Noto Naskh Arabic', sans-serif",
        rtl: true,
        path: "/miniatures",
        base: GH + "miniature-prints/main/",
        accent: "#7A5A14",
        intro: "Heroes and lovers from Persian epic and poetry, and a portrait from the Mughal court.",
        works: [
            { slug: "miniature-rustam", title: "Rustam and Rakhsh" },
            { slug: "miniature-majnun", title: "Majnun in the Wilderness" },
            { slug: "miniature-poet", title: "The Poet in the Garden" },
            { slug: "miniature-falconer", title: "Nobleman with a Falcon" },
        ],
        symbols: [
            { h: "Tiger-skin coat", t: "Rustam’s babr-e bayan, a coat no weapon could pierce. In the miniatures it makes him recognisable at a glance.", seen: "Rustam and Rakhsh" },
            { h: "Ox-headed mace", t: "The gurz-e gavsar, a mace topped with a bull’s head. In the Shahnameh it was first forged for the hero-king Fereydun, and painters put it in Rustam’s hand.", seen: "Rustam and Rakhsh" },
            { h: "Rakhsh", t: "Rustam’s horse, the only one strong enough to carry him, who fought beside him and once saved him from a lion while he slept.", seen: "Rustam and Rakhsh" },
            { h: "Majnun’s animals", t: "In Nizami’s poem the wild creatures of the desert sense his gentleness and keep him company. Painters loved showing them at peace together.", seen: "Majnun in the Wilderness" },
            { h: "The letter", t: "Separated from Layla, Majnun lives on her words. A letter pressed to the chest is how painters show a love that survives distance.", seen: "Majnun in the Wilderness" },
            { h: "The walled garden", t: "The Persian pairidaeza, an enclosed garden, gave us the word paradise. Its water channels and trees are an image of the garden to come.", seen: "The Poet in the Garden" },
            { h: "Nightingale and rose", t: "The bulbul sings all night to the rose that ignores it: in Persian poetry, the lover and the beloved, or the soul and what it longs for.", seen: "The Poet in the Garden" },
            { h: "Falcon and rose", t: "Mughal portraits pair the hunting falcon, sign of rank and discipline, with a flower held lightly, sign of taste and refinement.", seen: "Nobleman with a Falcon" },
            { h: "The gilded margin", t: "Pages were mounted in wide decorated borders (hashiya) for royal albums, with gold plants and animals painted around the picture." },
        ],
        live: true,
    },
    {
        id: "norse",
        name: "The Norse gods",
        native: "Æsir",
        nativeLang: "non",
        path: "/norse",
        base: GH + "norse-prints/main/",
        accent: "#9A4522",
        intro: "The gods of the Eddas, painted in the manner of the 19th-century Scandinavian national-romantics.",
        works: [
            { slug: "norse-odin", title: "Odin the Wanderer" },
            { slug: "norse-thor", title: "Thor in the Storm" },
            { slug: "norse-heimdall", title: "Heimdall at Bifröst" },
            { slug: "norse-tyr", title: "Týr and Fenrir" },
        ],
        symbols: [
            { h: "Gungnir", t: "Odin’s spear, made by dwarves. It never misses its mark, and oaths were sworn on its point.", seen: "Odin the Wanderer" },
            { h: "Huginn and Muninn", t: "Thought and Memory: two ravens who fly over the world each day and return to tell Odin what they have seen.", seen: "Odin the Wanderer" },
            { h: "The lost eye", t: "Odin gave one eye to drink from Mímir’s well of wisdom. Painters show him one-eyed, often under a broad hat.", seen: "Odin the Wanderer" },
            { h: "Mjölnir", t: "Thor’s short-handled hammer, which returns to his hand after it is thrown. Its thunder protects gods and people from the giants.", seen: "Thor in the Storm" },
            { h: "Megingjörð", t: "The belt of strength that doubles Thor’s power; with his iron gloves it lets him wield the hammer.", seen: "Thor in the Storm" },
            { h: "Gjallarhorn", t: "Heimdall’s horn. Its blast, heard in every world, will announce Ragnarök, the last battle.", seen: "Heimdall at Bifröst" },
            { h: "Bifröst", t: "The burning rainbow bridge between the world of people and Asgard, which Heimdall guards day and night.", seen: "Heimdall at Bifröst" },
            { h: "Gleipnir", t: "The fetter that held Fenrir, made from six impossible things: a cat’s footfall, a woman’s beard, a mountain’s roots, a bear’s sinews, a fish’s breath and a bird’s spittle.", seen: "Týr and Fenrir" },
            { h: "No horned helmets", t: "Viking-age helmets had no horns. The horns came from 19th-century stage costume, above all Carl Emil Doepler’s designs for Wagner’s Ring in 1876." },
        ],
        live: true,
    },
    {
        id: "mesopotamia",
        name: "Mesopotamia",
        native: "māt birīt nārim",
        nativeLang: "akk",
        path: "/mesopotamia",
        base: GH + "mesopotamia-prints/main/",
        accent: "#1E4C95",
        intro: "Gilgamesh, Enki, Marduk and Enkidu, made as Assyrian and Babylonian reliefs.",
        works: [
            { slug: "meso-gilgamesh", title: "Gilgamesh with a Lion" },
            { slug: "meso-enki", title: "Enki Enthroned" },
            { slug: "meso-marduk", title: "Marduk and Tiamat" },
            { slug: "meso-enkidu", title: "Enkidu at the Watering Hole" },
        ],
        symbols: [
            { h: "Horned crown", t: "A cap ringed with pairs of horns marks a god. The more rows of horns, the higher the god’s rank." },
            { h: "Two streams with fish", t: "The Tigris and Euphrates flowing from Enki’s shoulders: he is lord of the abzu, the sweet water beneath the earth that feeds every river and spring." },
            { h: "Goat-fish", t: "Enki’s creature, half goat and half fish. Its image passed down through Babylonian astronomy to become Capricorn." },
            { h: "Hero holding a lion", t: "The colossal figures at Khorsabad clutching a lion cub are often called Gilgamesh, though the identification is not certain. They show strength that tames the wild." },
            { h: "Gazelles", t: "In the epic Enkidu grazed with the gazelles and drank at their watering place, until a hunter saw him and the city came to fetch him." },
            { h: "Tiamat", t: "The salt sea and mother of monsters in the Babylonian creation epic, Enūma Eliš. Marduk splits her body in two to make the sky and the earth." },
            { h: "Bow, net and four winds", t: "The weapons Marduk takes to face Tiamat in Enūma Eliš: he spreads the net, sends the winds into her mouth and shoots her with an arrow." },
            { h: "Mušḫuššu", t: "The snake-dragon of Marduk, with a scaly body, lion’s forelegs and eagle’s hind legs, glazed in yellow on the blue walls of the Ishtar Gate." },
            { h: "Curled beard", t: "Kings and gods are shown with long beards dressed in rows of tight curls, a sign of maturity, authority and divine favour." },
        ],
        live: false,
    },
    {
        id: "japan",
        name: "Japanese myths",
        native: "日本神話",
        nativeLang: "ja",
        nativeFont: "'Noto Serif JP', serif",
        path: "/japan",
        base: GH + "japan-prints/main/",
        accent: "#A8322A",
        intro: "Susanoo, Izanagi, Yamato Takeru and Raijin, in the manner of woodblock prints and gold screens.",
        works: [
            { slug: "japan-susanoo", title: "Susanoo and the Eight-Headed Serpent" },
            { slug: "japan-izanagi", title: "Izanagi on the Floating Bridge of Heaven" },
            { slug: "japan-yamato-takeru", title: "Yamato Takeru in the Burning Field" },
            { slug: "japan-raijin", title: "Raijin, God of Thunder" },
        ],
        symbols: [
            { h: "Yamata no Orochi", t: "The serpent with eight heads and eight tails, so long it stretched over eight valleys and eight hills, which demanded a daughter every year." },
            { h: "Eight vats of sake", t: "Susanoo set out eight vats of strong sake. Each head drank from one and fell asleep, and he cut the serpent to pieces." },
            { h: "Kusanagi", t: "The sword Susanoo found in the serpent’s tail, first called Ame-no-Murakumo, later carried by Yamato Takeru. It is one of the three Imperial Regalia of Japan." },
            { h: "Ame-no-Nuboko", t: "The jewelled spear of heaven. Brine dripping from its tip formed Onogoro, the first island, where Izanagi and Izanami came down to make the land." },
            { h: "Magatama", t: "Curved, comma-shaped jewels worn since ancient times. A string of them, the Yasakani no Magatama, is another of the Imperial Regalia." },
            { h: "Mizura", t: "Hair parted in the middle and looped at each ear: how ancient Japanese men wore it, and how painters show the gods and heroes of the Kojiki." },
            { h: "Ring of drums", t: "Raijin beats the taiko drums that ring him, and their sound is the thunder." },
            { h: "Tomoe", t: "The swirling comma design on the drums, linked with water and thunder, often painted on drums and roof tiles to guard against fire." },
            { h: "Gold-leaf ground", t: "Rinpa artists such as Sōtatsu painted on screens covered with gold leaf, which glowed in dim rooms and turned the sky itself into light." },
        ],
        live: false,
    },
    {
        id: "egypt",
        name: "The gods of Egypt",
        native: "nṯrw",
        nativeLang: "egy",
        nativeFont: "'Noto Serif', serif",
        path: "/egypt",
        base: GH + "egypt-prints/main/",
        accent: "#0F6A66",
        intro: "Osiris, Hapi, Ptah and Shu, made as tomb paintings, a temple relief and a papyrus.",
        works: [
            { slug: "egypt-osiris", title: "Osiris Enthroned" },
            { slug: "egypt-hapi", title: "Hapi Bringing the Flood" },
            { slug: "egypt-ptah", title: "Ptah in His Shrine" },
            { slug: "egypt-shu", title: "Shu Holding Up the Sky" },
        ],
        symbols: [
            { h: "Green skin", t: "Osiris is painted green or black: the colours of new plants and of the fertile Nile mud. He died and rose again, and makes the crops grow." },
            { h: "Atef crown", t: "The tall white crown flanked by two ostrich plumes, worn by Osiris as king of the dead." },
            { h: "Crook and flail", t: "The shepherd’s crook and the flail, held crossed on the chest by Osiris and by every pharaoh: the king as guide and provider of his people." },
            { h: "Four Sons of Horus", t: "The four guardians of the dead person’s organs, whose heads topped the canopic jars. In the judgement scene they stand on a lotus before Osiris." },
            { h: "Hapi’s heavy body", t: "Hapi is shown with a full belly and heavy chest, the plenty that the flood brought every summer to the fields of Egypt." },
            { h: "Papyrus crown", t: "A clump of papyrus on Hapi’s head: the plant of the Nile marshes of Lower Egypt. In the south he wears the lotus instead." },
            { h: "Was, ankh and djed", t: "Ptah’s staff joins three signs into one: the was-sceptre of power, the ankh of life and the djed pillar of stability." },
            { h: "Creation by word", t: "In the theology of Memphis, Ptah made the world by thinking it in his heart and speaking it with his tongue." },
            { h: "Nut, Shu and Geb", t: "Nut the sky arches over Geb the earth. Shu, the air, holds them apart so that there is room for life between them. His feather is the sign of his name." },
        ],
        live: false,
    },
    {
        id: "sages",
        name: "Sages and guardians",
        native: "Twelve virtues",
        nativeLang: "en",
        path: "/sages",
        base: GH + "sages-prints/main/",
        accent: "#33407A",
        intro: "Twelve allegorical figures, each standing for one virtue or element: light, justice, water, fire, hope and more.",
        works: [
            { slug: "sage-light", title: "Guardian of Light" },
            { slug: "sage-tree-of-life", title: "Sage of the Tree of Life" },
            { slug: "sage-justice", title: "Guardian of Harmony and Justice" },
            { slug: "sage-solar", title: "Celestial Solar Protector" },
            { slug: "sage-waters", title: "Guardian of the Sacred Waters" },
            { slug: "sage-astrolabe", title: "Sage of the Heavenly Spheres" },
            { slug: "sage-forest", title: "Protector of the Forest" },
            { slug: "sage-fire", title: "Guardian of the Sacred Fire" },
            { slug: "sage-meditation", title: "Sage of Meditation and Peace" },
            { slug: "sage-harvest", title: "Guardian of the Sacred Harvest" },
            { slug: "sage-scribe", title: "Scribe of the Book of Life" },
            { slug: "sage-dawn", title: "Watcher of the Dawn" },
        ],
        symbols: [
            { h: "Wings", t: "Given to messengers and guardians in many traditions: a figure that moves between heaven and earth." },
            { h: "Lantern", t: "A small light carried for others. The guardian of light holds it up rather than keeping it close." },
            { h: "Scales", t: "Justice weighs both sides before she decides. The scales have stood for fairness since ancient Egypt and Greece." },
            { h: "Olive branch", t: "Peace offered after a quarrel. Paired with the scales, it says justice should end in peace, not revenge." },
            { h: "Horn of plenty", t: "The cornucopia, a horn spilling fruit and grain, the Greek and Roman sign of a good harvest and enough for all." },
            { h: "Armillary sphere", t: "Rings that model the circles of the sky. Astronomers used it to teach how the stars and planets turn." },
            { h: "Hourglass", t: "Time running out grain by grain. Beside the book of life, it reminds the scribe that every life has a measure." },
            { h: "Singing bowl", t: "A metal bowl that rings when struck or circled, used to begin and end a sitting in meditation." },
            { h: "Torch", t: "Fire kept alive and carried. The watcher of the dawn holds it like a lighthouse for those still out at sea." },
        ],
        live: false,
    },
]

// Ivory reference-page ground; each tradition keeps its own accent from its page
const C = {
    bg: "#F6F2EA",
    surface: "#EEE8DC",
    line: "rgba(29,27,24,0.13)",
    text: "#1D1B18",
    muted: "#5E5950",
}

function useWidth() {
    const ref = React.useRef<HTMLDivElement>(null)
    const [w, setW] = React.useState(1200)
    React.useLayoutEffect(() => {
        if (!ref.current) return
        const ro = new ResizeObserver((e) => setW(e[0].contentRect.width))
        ro.observe(ref.current)
        return () => ro.disconnect()
    }, [])
    return [ref, w] as const
}

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
const KW: Record<string, string> = {
    "Wings": "angel feathers flying bird", "Lantern": "lamp light fire glow", "Scales": "balance justice weigh fair law", "Olive branch": "peace tree leaves plant", "Horn of plenty": "cornucopia fruit harvest food abundance", "Armillary sphere": "astronomy stars planets globe sky", "Hourglass": "time sand death", "Singing bowl": "meditation sound bell music", "Torch": "fire flame light lighthouse",
    "The Sacred Heart": "fire flame burning love heart", "Cruciform halo": "light glow halo circle gold", "Crown of thorns": "thorns pain suffering king",
    "The wound in the side": "spear blood wound", "The cross": "cross death sacrifice", "Darkened sky": "sky clouds dark storm light",
    "The seamless robe": "clothes cloth robe garment", "The shroud": "cloth linen burial death", "Brass lamps": "lamp fire flame light oil",
    "Crescent moon": "moon night time", "The Ganga in his hair": "river water hair", "Third eye": "eye fire anger insight",
    "Blue throat": "poison blue neck", "Three lines of ash": "ash marks forehead stripes", "Cobra": "snake serpent neck",
    "Trishula and damaru": "trident drum weapon sound music", "Nandi": "bull cow animal", "Tiger skin": "tiger animal skin",
    "Thunderbolt": "lightning storm sky weapon", "Eagle": "bird animal sky", "Oak wreath": "tree leaves crown wreath",
    "Trident": "sea water weapon spear", "Grapes and ivy": "wine vine plant leaves", "Thyrsus": "staff stick pine cone",
    "Panther": "cat animal leopard", "Fennel stalk": "fire flame torch plant", "Himation": "clothes cloth robe cloak",
    "Tiger-skin coat": "tiger animal armour clothes", "Ox-headed mace": "weapon bull club", "Rakhsh": "horse animal",
    "Majnun’s animals": "animals deer lion gazelle love", "The letter": "love letter paper", "The walled garden": "garden paradise water trees",
    "Nightingale and rose": "bird flower love", "Falcon and rose": "bird flower hunting", "The gilded margin": "gold border frame",
    "Gungnir": "spear weapon staff", "Huginn and Muninn": "raven bird crow thought memory", "The lost eye": "eye wisdom",
    "Mjölnir": "hammer lightning storm weapon", "Megingjörð": "belt strength", "Gjallarhorn": "horn sound music end of the world",
    "Bifröst": "rainbow bridge", "Gleipnir": "chain rope wolf", "No horned helmets": "helmet horns viking",
}
const hay = (x: Sym, setName: string) => norm(`${x.h} ${x.t} ${x.seen || ""} ${setName} ${KW[x.h] || ""}`)

function SetSection({ set, narrow, query }: { set: Set; narrow: boolean; query: string }) {
    const q = norm(query.trim())
    const syms = q ? set.symbols.filter((s) => hay(s, set.name).includes(q)) : set.symbols
    if (q && syms.length === 0) return null
    return (
        <section id={set.id} aria-labelledby={`${set.id}-h`} style={{ borderTop: `1px solid ${C.line}`, padding: narrow ? "40px 0 44px" : "64px 0 72px", scrollMarginTop: narrow ? 72 : 80 }}>
            <div style={{ display: "grid", gridTemplateColumns: narrow ? "1fr" : "minmax(0, 4fr) minmax(0, 7fr)", gap: narrow ? 20 : 48, alignItems: "start" }}>
                <div style={{ position: narrow ? "static" : "sticky", top: 96 }}>
                    <div style={{ width: 28, height: 3, background: set.accent, marginBottom: 16 }} />
                    <h2 id={`${set.id}-h`} style={{ margin: 0, font: `500 ${narrow ? 32 : 40}px/1.05 ${SERIF}`, color: C.text }}>
                        {set.name}
                    </h2>
                    {set.native && (
                        <div lang={set.nativeLang} dir={set.rtl ? "rtl" : undefined} style={{ marginTop: 6, font: `500 ${narrow ? 18 : 20}px/1.5 ${set.nativeFont || SERIF}`, color: set.accent, textAlign: "left", fontStyle: set.nativeFont ? "normal" : "italic" }}>
                            {set.native}
                        </div>
                    )}
                    <p style={{ margin: "10px 0 18px", font: `400 15px/1.55 ${SANS}`, color: C.muted, maxWidth: 380 }}>{set.intro}</p>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8, maxWidth: narrow ? 360 : 380 }}>
                        {set.works.map((w) => (
                            <li key={w.slug}>
                                <a href={`${set.path}#w-${w.slug}`} title={w.title} style={{ display: "block", borderRadius: 2, overflow: "hidden", background: C.surface, aspectRatio: "3 / 4", outlineOffset: 2 }}>
                                    {set.live ? (
                                        <img src={`${set.base}${w.slug}-phone-1080x1440.jpg`} alt={w.title} loading="lazy" decoding="async" width={270} height={360} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
                                    ) : null}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <a href={set.path} style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 16, minHeight: 44, font: `700 15px/1 ${SANS}`, color: set.accent, textDecoration: "none" }}>
                        See the paintings and download
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </a>
                </div>
                <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: narrow ? "1fr" : "repeat(2, minmax(0, 1fr))", gap: narrow ? 0 : "0 36px" }}>
                    {syms.map((s) => (
                        <li key={s.h} style={{ padding: "18px 0", borderTop: `1px solid ${C.line}` }}>
                            <h3 style={{ margin: "0 0 6px", font: `700 17px/1.35 ${SANS}`, color: C.text }}>{s.h}</h3>
                            <p style={{ margin: 0, font: `400 15px/1.6 ${SANS}`, color: C.muted }}>{s.t}</p>
                            {s.seen && (
                                <div style={{ marginTop: 8, font: `500 13px/1.3 ${SANS}`, color: set.accent }}>
                                    Seen in: {s.seen}
                                </div>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function IconographyGuide() {
    const [ref, width] = useWidth()
    const narrow = width < 760
    const pad = narrow ? 20 : 48
    const [query, setQuery] = React.useState("")
    const sets = SETS.filter((s) => s.live)
    const total = sets.reduce((n, s) => n + s.symbols.length, 0)
    const q = norm(query.trim())
    const matches = q ? sets.reduce((n, s) => n + s.symbols.filter((x) => hay(x, s.name).includes(q)).length, 0) : total
    React.useEffect(() => {
        const id = "ig-fonts"
        if (document.getElementById(id)) return
        const l = document.createElement("link")
        l.id = id
        l.rel = "stylesheet"
        l.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;1,500&family=GFS+Didot&family=Noto+Serif+Devanagari:wght@500&family=Noto+Serif+Tamil:wght@500&family=Noto+Serif+Malayalam:wght@500&family=Vazirmatn:wght@500&family=Noto+Serif+JP:wght@500&family=Noto+Serif:wght@500&display=swap"
        document.head.appendChild(l)
    }, [])
    return (
        <div ref={ref} style={{ width: "100%", background: C.bg, color: C.text, overflowX: "clip" }}>
            <main style={{ maxWidth: 1180, margin: "0 auto", padding: `0 ${pad}px` }}>
                <header style={{ padding: narrow ? "28px 0 32px" : "40px 0 48px" }}>
                    <a href="/" style={{ font: `500 14px/1 ${SANS}`, color: C.muted, textDecoration: "none", letterSpacing: "0.04em" }}>
                        Nabil Rahman
                    </a>
                    <h1 style={{ margin: narrow ? "48px 0 16px" : "88px 0 20px", maxWidth: 980, font: `500 ${narrow ? 44 : 72}px/0.98 ${SERIF}`, letterSpacing: "-0.01em" }}>
                        Reading the images: <em style={{ fontStyle: "italic" }}>every symbol in one place</em>
                    </h1>
                    <p style={{ margin: 0, maxWidth: 600, font: `400 ${narrow ? 17 : 19}px/1.55 ${SANS}`, color: C.muted }}>
                        A guide to the signs in my free paintings, from the Sacred Heart to Odin’s ravens: what each object, animal and colour means, and which painting it appears in. {total} symbols across {sets.length} traditions.
                    </p>
                </header>
                <div style={{ position: "sticky", top: 0, zIndex: 5, background: C.bg, padding: narrow ? "10px 0 12px" : "14px 0 16px", borderBottom: `1px solid ${C.line}`, display: "flex", flexDirection: narrow ? "column" : "row", gap: narrow ? 10 : 20, alignItems: narrow ? "stretch" : "center" }}>
                    <label style={{ position: "relative", flex: narrow ? "none" : "0 0 300px" }}>
                        <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Search the symbols</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round" aria-hidden style={{ position: "absolute", left: 14, top: 13 }}>
                            <circle cx="11" cy="11" r="7" />
                            <path d="M20 20l-3.5-3.5" />
                        </svg>
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search: snake, fire, moon…"
                            style={{ width: "100%", boxSizing: "border-box", height: 44, padding: "0 14px 0 42px", borderRadius: 999, border: `1px solid rgba(29,27,24,0.28)`, background: "#FBF9F4", color: C.text, font: `400 16px/1 ${SANS}`, outlineOffset: 2 }}
                        />
                    </label>
                    <nav aria-label="Traditions" style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}>
                        {sets.map((s) => (
                            <a key={s.id} href={`#${s.id}`} style={{ flex: "0 0 auto", display: "inline-flex", alignItems: "center", gap: 8, minHeight: 40, padding: "0 14px", borderRadius: 999, border: `1px solid ${C.line}`, background: "#FBF9F4", color: C.text, textDecoration: "none", font: `500 14px/1 ${SANS}`, whiteSpace: "nowrap" }}>
                                <span aria-hidden style={{ width: 8, height: 8, borderRadius: 999, background: s.accent }} />
                                {s.name}
                            </a>
                        ))}
                    </nav>
                </div>
                {q && (
                    <p role="status" style={{ margin: "20px 0 0", font: `400 15px/1.5 ${SANS}`, color: C.muted }}>
                        {matches === 0 ? `No symbols match “${query}”.` : `${matches} symbol${matches === 1 ? "" : "s"} match “${query}”.`}
                    </p>
                )}
                {sets.map((s) => (
                    <SetSection key={s.id} set={s} narrow={narrow} query={query} />
                ))}
                <footer style={{ borderTop: `1px solid ${C.line}`, padding: narrow ? "32px 0 56px" : "48px 0 88px" }}>
                    <p style={{ margin: 0, maxWidth: 680, font: `400 15px/1.6 ${SANS}`, color: C.muted }}>
                        All the paintings are free to download, print, frame, sell or share, in five sizes from a phone screen to a billboard. They are public domain (<a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license" style={{ color: C.text }}>CC0</a>). Nabil Rahman, as the artist and as the person whose likeness appears in them, is not responsible for how anyone uses them, and no use implies his endorsement.
                    </p>
                </footer>
            </main>
        </div>
    )
}

addPropertyControls(IconographyGuide, {})
