import * as React from "react"
import { addPropertyControls } from "framer"

const BASE = "https://raw.githubusercontent.com/nabilrahman/sages-prints/main/"

type Size = { key: string; label: string; use: string; w: number; h: number; print: string }

const SIZES: Size[] = [
    { key: "phone", label: "Phone & web", use: "Wallpaper, social posts, slides", w: 1080, h: 1440, print: "Prints sharp up to 3.5 × 4.75 in" },
    { key: "small-print", label: "Photo print", use: "4 × 6, 5 × 7, cards and small prints", w: 1800, h: 2400, print: "Sharp up to 6 × 8 in" },
    { key: "a4-frame", label: "Framed print", use: "A4, Letter, 8 × 10, 9 × 12 frames", w: 2700, h: 3600, print: "Sharp up to 9 × 12 in" },
]

type Work = { slug: string; title: string; on: string; sub: string; note: string }

const WORKS: Work[] = [
    { slug: "sage-light", title: "Guardian of Light", on: "Light", sub: "Winged guardian · devotional painting", note: "A winged figure in white and gold on a mountain at sunrise, holding up a lantern for anyone still walking in the dark." },
    { slug: "sage-tree-of-life", title: "Sage of the Tree of Life", on: "Life", sub: "Seated sage · devotional painting", note: "A sage sitting cross-legged at the roots of an old tree, its branches hung with light and geometric figures, petals falling around him." },
    { slug: "sage-justice", title: "Guardian of Harmony and Justice", on: "Justice", sub: "Guardian · classical allegory", note: "A figure in a white tunic and red mantle holding the scales in one hand and an olive branch in the other, doves rising between the columns." },
    { slug: "sage-solar", title: "Celestial Solar Protector", on: "Sun", sub: "Guardian · celestial allegory", note: "A guardian in gold and blue standing in an open temple under the night sky, a sun-topped staff in his hand and the sun itself behind his head." },
    { slug: "sage-waters", title: "Guardian of the Sacred Waters", on: "Water", sub: "Guardian · devotional painting", note: "A guardian standing in a pool below a waterfall, pouring water from a brass jar back into the stream, lotus flowers at his feet." },
    { slug: "sage-astrolabe", title: "Sage of the Heavenly Spheres", on: "Heavens", sub: "Astronomer sage · night painting", note: "A sage on a moonlit terrace among globes, scrolls and books, holding up a glowing armillary sphere with the constellations traced around it." },
    { slug: "sage-forest", title: "Protector of the Forest", on: "Forest", sub: "Guardian · woodland painting", note: "A cloaked guardian walking a forest path with a living staff, a bird on his hand, a deer and two peacocks at his side." },
    { slug: "sage-fire", title: "Guardian of the Sacred Fire", on: "Fire", sub: "Guardian · temple painting", note: "A guardian in a red robe stitched with flames, standing at the hearth of a stone temple with a lit torch-staff, keeping the fire from going out." },
    { slug: "sage-meditation", title: "Sage of Meditation and Peace", on: "Stillness", sub: "Seated sage · mountain painting", note: "A sage sitting cross-legged on a stone terrace high in the mountains, a singing bowl in one hand, prayer flags strung above the clouds." },
    { slug: "sage-harvest", title: "Guardian of the Sacred Harvest", on: "Plenty", sub: "Guardian · harvest painting", note: "A guardian standing in ripe wheat at sunrise, a sheaf of grain in one arm and a horn of fruit in the other." },
    { slug: "sage-scribe", title: "Scribe of the Book of Life", on: "Memory", sub: "Winged scribe · night painting", note: "A winged scribe writing in a great book under the Milky Way, an hourglass and an armillary sphere on the table beside him." },
    { slug: "sage-dawn", title: "Watcher of the Dawn", on: "Hope", sub: "Guardian · seaside painting", note: "A guardian in purple robes on a sea wall at sunrise, holding a flaming staff like a lighthouse for ships still out at sea." },
]

const SANS = "'Atkinson Hyperlegible', system-ui, sans-serif"
const SERIF = "'Cormorant Garamond', Georgia, serif"
const SHARE_TEXT = "Twelve paintings of sages and guardians, free to download and print: https://nabilrahman.com/sages"

// Gilded-parchment ground, ink text, lapis-indigo accent drawn from the robes and night skies in the paintings
const C = {
    bg: "#F3EDE1",
    surface: "#E9E0CF",
    line: "rgba(30,28,40,0.14)",
    text: "#1E1C28",
    muted: "#575263",
    accent: "#33407A"
}

const ICONOGRAPHY: { h: string; t: string }[] = [
    { h: "Wings", t: "Given to messengers and guardians in many traditions: a figure that moves between heaven and earth." },
    { h: "Lantern", t: "A small light carried for others. The guardian of light holds it up rather than keeping it close." },
    { h: "Scales", t: "Justice weighs both sides before she decides. The scales have stood for fairness since ancient Egypt and Greece." },
    { h: "Olive branch", t: "Peace offered after a quarrel. Paired with the scales, it says justice should end in peace, not revenge." },
    { h: "Horn of plenty", t: "The cornucopia, a horn spilling fruit and grain, the Greek and Roman sign of a good harvest and enough for all." },
    { h: "Armillary sphere", t: "Rings that model the circles of the sky. Astronomers used it to teach how the stars and planets turn." },
    { h: "Hourglass", t: "Time running out grain by grain. Beside the book of life, it reminds the scribe that every life has a measure." },
    { h: "Singing bowl", t: "A metal bowl that rings when struck or circled, used to begin and end a sitting in meditation." },
    { h: "Torch", t: "Fire kept alive and carried. The watcher of the dawn holds it like a lighthouse for those still out at sea." },
]

function fileName(slug: string, s: Size) {
    return `${slug}-${s.key}-${s.w}x${s.h}.jpg`
}
function mb(b?: number) {
    if (!b) return ""
    return b < 1e6 ? `${Math.round(b / 1e3)} KB` : `${(b / 1e6).toFixed(1)} MB`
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

function DownloadButton({ slug, size }: { slug: string; size: Size }) {
    const [state, setState] = React.useState<"idle" | "busy" | "done">("idle")
    const name = fileName(slug, size)
    const url = BASE + name
    const onClick = async (e: React.MouseEvent) => {
        e.preventDefault()
        if (state === "busy") return
        setState("busy")
        try {
            const r = await fetch(url)
            if (!r.ok) throw new Error(String(r.status))
            const blob = await r.blob()
            const a = document.createElement("a")
            a.href = URL.createObjectURL(blob)
            a.download = name
            document.body.appendChild(a)
            a.click()
            a.remove()
            setTimeout(() => URL.revokeObjectURL(a.href), 4000)
            setState("done")
            setTimeout(() => setState("idle"), 2500)
        } catch {
            window.open(url, "_blank", "noopener")
            setState("idle")
        }
    }
    return (
        <a
            href={url}
            onClick={onClick}
            aria-label={`Download ${size.label}, ${size.w} by ${size.h} pixels`}
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                minWidth: 124,
                minHeight: 44,
                padding: "0 16px",
                borderRadius: 999,
                border: `1px solid ${state === "done" ? C.accent : "rgba(30,27,24,0.38)"}`,
                background: state === "done" ? C.accent : "transparent",
                color: state === "done" ? "#fff" : C.text,
                font: `600 14px/1 ${SANS}`,
                textDecoration: "none",
                cursor: state === "busy" ? "progress" : "pointer",
                whiteSpace: "nowrap",
                transition: "background .2s, border-color .2s",
            }}
        >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
            {state === "busy" ? "Preparing…" : state === "done" ? "Saved" : "Download"}
        </a>
    )
}

function useBytes(slug: string) {
    const [bytes, setBytes] = React.useState<number[]>([])
    React.useEffect(() => {
        let live = true
        Promise.all(
            SIZES.map((s) =>
                fetch(BASE + fileName(slug, s), { method: "HEAD" })
                    .then((r) => (r.ok ? Number(r.headers.get("content-length")) || 0 : 0))
                    .catch(() => 0)
            )
        ).then((b) => live && setBytes(b))
        return () => {
            live = false
        }
    }, [slug])
    return bytes
}

function WorkBlock({ work, index, narrow }: { work: Work; index: number; narrow: boolean }) {
    const preview = BASE + fileName(work.slug, SIZES[0])
    const bytes = useBytes(work.slug)
    return (
        <section
            aria-labelledby={`w-${work.slug}`}
            style={{
                display: "grid",
                gridTemplateColumns: narrow ? "1fr" : "minmax(0, 5fr) minmax(0, 6fr)",
                gap: narrow ? 24 : 56,
                alignItems: "start",
                padding: narrow ? "40px 0" : "72px 0",
                borderTop: `1px solid ${C.line}`,
            }}
        >
            <figure style={{ margin: 0, position: narrow ? "static" : "sticky", top: 32 }}>
                <img
                    src={preview}
                    alt={`${work.title} (${work.on}): free painting of a sage or guardian to download and print`}
                    loading={index === 0 ? "eager" : "lazy"}
                    width={1080}
                    height={1440}
                    style={{ display: "block", width: "100%", height: "auto", aspectRatio: "3 / 4", objectFit: "cover", borderRadius: 2, background: C.surface, boxShadow: "0 1px 2px rgba(40,30,20,.18), 0 14px 40px rgba(40,30,20,.18)" }}
                />
            </figure>
            <div>
                <div style={{ font: `500 13px/1 ${SANS}`, letterSpacing: "0.12em", textTransform: "uppercase", color: C.muted }}>
                    {String(index + 1).padStart(2, "0")} / {String(WORKS.length).padStart(2, "0")}
                </div>
                <h2 id={`w-${work.slug}`} style={{ margin: "14px 0 8px", font: `500 ${narrow ? 34 : 44}px/1.05 ${SERIF}`, color: C.text }}>
                    {work.title}
                </h2>
                <div style={{ margin: "0 0 14px", display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "4px 14px" }}>
                    <span lang="en" style={{ font: `italic 500 ${narrow ? 22 : 24}px/1.4 ${SERIF}`, color: C.accent }}>{work.on}</span>
                    <span style={{ font: `400 15px/1.3 ${SANS}`, color: C.muted }}>{work.sub}</span>
                </div>
                <p style={{ margin: "0 0 28px", maxWidth: 520, font: `400 17px/1.55 ${SANS}`, color: C.muted }}>
                    {work.note}
                </p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {SIZES.map((s, i) => (
                        <li
                            key={s.key}
                            style={{
                                display: "flex",
                                flexWrap: narrow ? "wrap" : "nowrap",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 16,
                                padding: "18px 0",
                                borderTop: `1px solid ${C.line}`,
                                borderBottom: i === SIZES.length - 1 ? `1px solid ${C.line}` : undefined,
                            }}
                        >
                            <div style={{ minWidth: 0, flex: "1 1 220px" }}>
                                <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
                                    <span style={{ font: `700 16px/1.3 ${SANS}`, color: C.text }}>{s.label}</span>
                                    <span style={{ font: `400 14px/1.3 ${SANS}`, color: C.muted, fontVariantNumeric: "tabular-nums" }}>
                                        {s.w.toLocaleString()} × {s.h.toLocaleString()} px{bytes[i] ? ` · ${mb(bytes[i])}` : ""}
                                    </span>
                                </div>
                                <div style={{ marginTop: 4, font: `400 14px/1.45 ${SANS}`, color: C.muted }}>
                                    {s.use}. {s.print}.
                                </div>
                            </div>
                            <DownloadButton slug={work.slug} size={s} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

function ArtistNote({ narrow }: { narrow: boolean }) {
    return (
        <aside aria-labelledby="artist-note" style={{ margin: narrow ? "36px 0 0" : "48px 0 0", maxWidth: 720 }}>
            <div id="artist-note" style={{ font: `500 13px/1 ${SANS}`, letterSpacing: "0.12em", textTransform: "uppercase", color: C.muted, marginBottom: 14 }}>
                A note from the artist
            </div>
            <p style={{ margin: "0 0 14px", font: `italic 500 ${narrow ? 22 : 26}px/1.35 ${SERIF}`, color: C.text }}>
                I’m an artist, and these images are my work. Painters have always lent a face to ideas: Justice, Hope, Wisdom. Here each virtue borrows mine.
            </p>
            <p style={{ margin: "0 0 16px", font: `400 16px/1.6 ${SANS}`, color: C.muted }}>
                They were painted small, so they come in three sizes, up to a framed A4 or 9 × 12 in print. The images are free for anyone to use.
            </p>
            <div style={{ font: `500 15px/1.4 ${SANS}`, color: C.text }}>— Nabil Rahman</div>
        </aside>
    )
}

function IconographySection({ narrow }: { narrow: boolean }) {
    return (
        <section id="reading" aria-labelledby="reading-h" style={{ borderTop: `1px solid ${C.line}`, padding: narrow ? "40px 0 48px" : "72px 0 80px" }}>
            <h2 id="reading-h" style={{ margin: "0 0 6px", font: `500 ${narrow ? 34 : 44}px/1.05 ${SERIF}` }}>
                Reading the paintings
            </h2>
            <div style={{ margin: "0 0 28px", font: `italic 500 ${narrow ? 18 : 20}px/1.5 ${SERIF}`, color: C.accent }}>
                What the figures carry
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: narrow ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: narrow ? 0 : "0 40px", maxWidth: 1080 }}>
                {ICONOGRAPHY.map((p, i) => (
                    <li key={p.h} style={{ display: "grid", gridTemplateColumns: "32px minmax(0, 1fr)", gap: 10, padding: "20px 0", borderTop: `1px solid ${C.line}` }}>
                        <span aria-hidden style={{ font: `500 13px/1.9 ${SANS}`, color: C.muted, fontVariantNumeric: "tabular-nums" }}>{String(i + 1).padStart(2, "0")}</span>
                        <div>
                            <h3 style={{ margin: "0 0 6px", font: `700 17px/1.35 ${SANS}`, color: C.text }}>{p.h}</h3>
                            <p style={{ margin: 0, font: `400 15px/1.6 ${SANS}`, color: C.muted }}>{p.t}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function SagesPrints() {
    const [ref, width] = useWidth()
    const narrow = width < 760
    const pad = narrow ? 20 : 48
    React.useEffect(() => {
        const id = "sg-fonts"
        if (document.getElementById(id)) return
        const l = document.createElement("link")
        l.id = id
        l.rel = "stylesheet"
        l.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap"
        document.head.appendChild(l)
    }, [])
    return (
        <div ref={ref} style={{ width: "100%", background: C.bg, color: C.text, overflowX: "clip" }}>
            <main style={{ maxWidth: 1180, margin: "0 auto", padding: `0 ${pad}px` }}>
                <header style={{ padding: narrow ? "28px 0 40px" : "40px 0 72px" }}>
                    <a href="/" style={{ font: `500 14px/1 ${SANS}`, color: C.muted, textDecoration: "none", letterSpacing: "0.04em" }}>
                        Nabil Rahman
                    </a>
                    <h1 style={{ margin: narrow ? "48px 0 12px" : "88px 0 16px", maxWidth: 1040, font: `500 ${narrow ? 46 : 76}px/0.98 ${SERIF}`, letterSpacing: "-0.01em" }}>
                        Sages and guardians, <em style={{ fontStyle: "italic" }}>free to print</em>
                    </h1>
                    <div lang="en" style={{ margin: "0 0 20px", font: `italic 500 ${narrow ? 24 : 28}px/1.4 ${SERIF}`, color: C.accent }}>
                        Twelve figures, twelve virtues
                    </div>
                    <p style={{ margin: 0, maxWidth: 560, font: `400 ${narrow ? 17 : 19}px/1.55 ${SANS}`, color: C.muted }}>
                        Twelve allegorical paintings of sages and guardians, each standing for one virtue or element, each in three sizes, from a phone screen to a framed print. Pick the size closest to how big you’ll print it.
                    </p>
                    <div style={{ margin: narrow ? "28px 0 0" : "36px 0 0", maxWidth: 720, padding: narrow ? "18px 18px" : "22px 26px", background: C.surface, border: `1px solid ${C.line}`, borderLeft: `3px solid ${C.accent}`, borderRadius: 4 }}>
                        <p style={{ margin: "0 0 10px", font: `400 16px/1.6 ${SANS}`, color: C.text }}>
                            <strong style={{ fontWeight: 700 }}>Free for everyone.</strong> Download, print, frame, sell or share. No permission or credit needed. Public domain (<a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license" style={{ color: C.text }}>CC0</a>).
                        </p>
                        <p lang="en" style={{ margin: 0, font: `400 15px/1.7 ${SANS}`, color: C.muted }}>
                            These belong to no single faith or myth. Each figure is an allegory, a person standing in for an idea, the way painters have long shown Justice with her scales or Plenty with her horn of fruit.
                        </p>
                    </div>
                    <a
                        href={`https://wa.me/?text=${encodeURIComponent(SHARE_TEXT)}`}
                        target="_blank"
                        rel="noopener"
                        style={{ display: "inline-flex", alignItems: "center", gap: 10, marginTop: 20, minHeight: 48, padding: "0 22px", borderRadius: 999, background: C.accent, color: "#fff", textDecoration: "none", font: `600 16px/1 ${SANS}` }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" />
                        </svg>
                        Share on WhatsApp
                    </a>
                    <ArtistNote narrow={narrow} />
                </header>
                {WORKS.map((w, i) => (
                    <WorkBlock key={w.slug} work={w} index={i} narrow={narrow} />
                ))}
                <IconographySection narrow={narrow} />
                <section aria-labelledby="guide" style={{ borderTop: `1px solid ${C.line}`, padding: narrow ? "40px 0 56px" : "72px 0 96px" }}>
                    <h2 id="guide" style={{ margin: "0 0 20px", font: `500 ${narrow ? 30 : 36}px/1.1 ${SERIF}` }}>
                        Choosing a size
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: narrow ? "1fr" : "repeat(3, minmax(0, 1fr))", gap: narrow ? 20 : 40, maxWidth: 1000 }}>
                        {[
                            ["Held in the hand", "Cards, photos and frames are seen from arm’s length, so they need about 300 pixels per inch. Use Photo print or Framed print."],
                            ["On a wall", "Framed prints are looked at from a few feet away. Use Framed print for anything up to 9 × 12 in or A4."],
                            ["Bigger than 9 × 12 in", "These were painted small, so the largest file is right for framing up to 9 × 12 in or A4. Printed larger, they will start to look soft."],
                        ].map(([h, t]) => (
                            <div key={h}>
                                <div style={{ font: `700 16px/1.3 ${SANS}`, marginBottom: 6 }}>{h}</div>
                                <p style={{ margin: 0, font: `400 15px/1.55 ${SANS}`, color: C.muted }}>{t}</p>
                            </div>
                        ))}
                    </div>
                    <p style={{ margin: narrow ? "32px 0 0" : "48px 0 0", maxWidth: 640, font: `400 15px/1.55 ${SANS}`, color: C.muted }}>
                        All files are 3:4 portrait JPEGs. For a different shape, such as 4 × 6 or A-sizes, ask the printer to fit the image with a narrow border rather than crop it, so nothing at the edges gets cut off.
                    </p>
                    <p id="disclaimer" style={{ margin: narrow ? "28px 0 0" : "36px 0 0", maxWidth: 720, padding: narrow ? "16px 18px" : "18px 22px", border: `1px solid ${C.line}`, borderRadius: 4, font: `400 14px/1.6 ${SANS}`, color: C.muted }}>
                        <strong style={{ fontWeight: 700, color: C.text }}>Disclaimer.</strong> These paintings of sages and guardians are given away free for anyone to use. Nabil Rahman, as the artist and as the person whose likeness appears in them, is not responsible for how anyone uses, alters, prints, sells or shares them. No use of these images implies his endorsement of, or connection with, any person, product, organisation, cause or message. The CC0 dedication covers copyright only; it does not give anyone the right to use his name or likeness to suggest that he endorses or is involved with anything.
                    </p>
                </section>
            </main>
        </div>
    )
}

addPropertyControls(SagesPrints, {})
