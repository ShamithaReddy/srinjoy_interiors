// scripts/generate-media.mjs
// Generates ORIGINAL, atmospheric interior-scene SVGs for Srinjoy Interiors.
// First-party vector art (no third-party or photographic assets).
// Run: node scripts/generate-media.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "media");
mkdirSync(OUT, { recursive: true });

/* ----------------------------- palettes ----------------------------- */
const P = {
  ivory: {
    wallTop: "#F0E8DA", wallBot: "#E3D7C3", floorNear: "#C9B083", floorFar: "#A07C50",
    glow: "#FFF4DD", sky: "#DCE7EC", gold: "#C9A24B", goldS: "#A9853A",
    sofa: "#36465B", sofaDk: "#2A3749", pillow: "#C9A24B", pillow2: "#B98A5A",
    wood: "#6E4B2E", woodDk: "#523619", green: "#4E6B4F", greenDk: "#3A5139",
    art1: "#2A3749", art2: "#C9A24B", shadow: "#5A4A33",
  },
  noir: {
    wallTop: "#1B2C44", wallBot: "#12203A", floorNear: "#2C2014", floorFar: "#160F08",
    glow: "#E7C68C", sky: "#A9C0D2", gold: "#CBA453", goldS: "#A07F36",
    sofa: "#0E1A2B", sofaDk: "#0A1422", pillow: "#C9A24B", pillow2: "#3A536E",
    wood: "#3A2718", woodDk: "#241509", green: "#3E5A45", greenDk: "#2C4232",
    art1: "#C9A24B", art2: "#22456A", shadow: "#0A1422",
  },
  sage: {
    wallTop: "#E8EAE0", wallBot: "#D6DBCA", floorNear: "#BBA988", floorFar: "#94835F",
    glow: "#F4F0DD", sky: "#DDE7E2", gold: "#C9A24B", goldS: "#A9853A",
    sofa: "#5C6A4E", sofaDk: "#46503C", pillow: "#C9A24B", pillow2: "#9FAe8C",
    wood: "#7A5A38", woodDk: "#5A4026", green: "#5C7350", greenDk: "#445539",
    art1: "#46503C", art2: "#C9A24B", shadow: "#6E6B52",
  },
  terra: {
    wallTop: "#EFDFCD", wallBot: "#E4C9AE", floorNear: "#B98C63", floorFar: "#8E6443",
    glow: "#FBEAD2", sky: "#F0D9C4", gold: "#C9A24B", goldS: "#A9853A",
    sofa: "#8A5A3C", sofaDk: "#6A4026", pillow: "#C9A24B", pillow2: "#B5562F",
    wood: "#7A4E34", woodDk: "#5A3826", green: "#6E7C53", greenDk: "#525E3C",
    art1: "#5A3826", art2: "#B5562F", shadow: "#8A6B4A",
  },
  deco: {
    wallTop: "#173028", wallBot: "#0E2019", floorNear: "#211C18", floorFar: "#0E0C0A",
    glow: "#E8CF92", sky: "#2E4250", gold: "#D4AF5A", goldS: "#A9853A",
    sofa: "#123A38", sofaDk: "#0C2A29", pillow: "#D4AF5A", pillow2: "#1E5C5A",
    wood: "#3A2A1A", woodDk: "#22160C", green: "#1E5C5A", greenDk: "#15403E",
    art1: "#D4AF5A", art2: "#123A38", shadow: "#0C2A29",
  },
};

const r2 = (n) => Math.round(n * 100) / 100;

/* ----------------------------- shared bits ----------------------------- */
function defs(id, p) {
  return `<defs>
    <linearGradient id="${id}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.wallTop}"/><stop offset="1" stop-color="${p.wallBot}"/>
    </linearGradient>
    <linearGradient id="${id}-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.floorNear}"/><stop offset="1" stop-color="${p.floorFar}"/>
    </linearGradient>
    <radialGradient id="${id}-glow" cx="50%" cy="35%" r="60%">
      <stop offset="0" stop-color="${p.glow}" stop-opacity="0.9"/>
      <stop offset="55%" stop-color="${p.glow}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${p.glow}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.sky}"/><stop offset="1" stop-color="${p.glow}"/>
    </linearGradient>
    <linearGradient id="${id}-sheer" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.12"/>
    </linearGradient>
    <radialGradient id="${id}-lamp" cx="50%" cy="40%" r="60%">
      <stop offset="0" stop-color="${p.glow}" stop-opacity="0.95"/><stop offset="100%" stop-color="${p.glow}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function shell(W, H, id, p, horizon) {
  return `
  <rect width="${W}" height="${H}" fill="url(#${id}-wall)"/>
  <rect y="${horizon}" width="${W}" height="${H - horizon}" fill="url(#${id}-floor)"/>
  <!-- floor sheen -->
  <ellipse cx="${W * 0.5}" cy="${horizon + (H - horizon) * 0.55}" rx="${W * 0.62}" ry="${(H - horizon) * 0.5}" fill="${p.glow}" opacity="0.06"/>
  <rect y="${horizon - 4}" width="${W}" height="4" fill="${p.woodDk}" opacity="0.25"/>
  <!-- ambient light pool -->
  <rect width="${W}" height="${H}" fill="url(#${id}-glow)"/>`;
}

function windowView(x, y, w, h, id, p) {
  const mull = `${p.wallBot}`;
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#${id}-sky)"/>
  <!-- distant trees / skyline hint -->
  <ellipse cx="${x + w * 0.3}" cy="${y + h * 0.8}" rx="${w * 0.22}" ry="${h * 0.18}" fill="${p.green}" opacity="0.4"/>
  <ellipse cx="${x + w * 0.66}" cy="${y + h * 0.85}" rx="${w * 0.26}" ry="${h * 0.2}" fill="${p.greenDk}" opacity="0.35"/>
  <!-- mullions -->
  <line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${mull}" stroke-width="6"/>
  <line x1="${x}" y1="${y + h / 2}" x2="${x + w}" y2="${y + h / 2}" stroke="${mull}" stroke-width="6"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="${mull}" stroke-width="10"/>
  <!-- sheer curtains -->
  <rect x="${x - 14}" y="${y - 6}" width="${w * 0.16}" height="${h + 18}" fill="url(#${id}-sheer)"/>
  <rect x="${x + w - w * 0.16 + 14}" y="${y - 6}" width="${w * 0.16}" height="${h + 18}" fill="url(#${id}-sheer)"/>`;
}

function pendant(cx, topY, dropY, id, p, big = false) {
  const r = big ? 26 : 16;
  return `
  <line x1="${cx}" y1="${topY}" x2="${cx}" y2="${dropY}" stroke="${p.goldS}" stroke-width="3"/>
  <ellipse cx="${cx}" cy="${dropY + r}" rx="${r}" ry="${r * 0.8}" fill="${p.gold}"/>
  <ellipse cx="${cx}" cy="${dropY + r}" rx="${r * 1.9}" ry="${r * 1.6}" fill="url(#${id}-lamp)"/>`;
}

function plant(baseX, baseY, id, p, scale = 1) {
  const s = scale;
  const leaf = (rot) => `<path d="M${baseX} ${baseY - 60 * s} q ${40 * s} ${-30 * s} ${20 * s} ${-90 * s} q ${-30 * s} ${40 * s} ${-20 * s} ${90 * s} Z" fill="${p.green}" transform="rotate(${rot} ${baseX} ${baseY - 60 * s})"/>`;
  return `
  <ellipse cx="${baseX}" cy="${baseY + 6 * s}" rx="${42 * s}" ry="${12 * s}" fill="${p.shadow}" opacity="0.25"/>
  <path d="M${baseX - 26 * s} ${baseY} h ${52 * s} l ${-7 * s} ${40 * s} h ${-38 * s} Z" fill="${p.wood}"/>
  ${leaf(-35)}${leaf(-12)}${leaf(12)}${leaf(35)}
  <path d="M${baseX} ${baseY - 60 * s} q ${10 * s} ${-50 * s} ${0} ${-120 * s} q ${-10 * s} ${70 * s} 0 ${120 * s}" fill="${p.greenDk}"/>`;
}

function artSet(x, y, w, h, p, kind = "tri") {
  if (kind === "tri") {
    const cw = w / 3 - 8;
    return [0, 1, 2].map((i) =>
      `<rect x="${x + i * (cw + 12)}" y="${y}" width="${cw}" height="${h}" fill="${i === 1 ? p.art2 : p.art1}" opacity="0.9"/>
       <rect x="${x + i * (cw + 12)}" y="${y}" width="${cw}" height="${h}" fill="none" stroke="${p.gold}" stroke-width="3"/>`
    ).join("");
  }
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${p.art1}"/>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${p.gold}" stroke-width="4"/>`;
}

function sofa(cx, baseY, w, p) {
  const h = w * 0.34;
  const x = cx - w / 2;
  return `
  <ellipse cx="${cx}" cy="${baseY + 14}" rx="${w * 0.6}" ry="22" fill="${p.shadow}" opacity="0.22"/>
  <rect x="${x}" y="${baseY - h}" width="${w}" height="${h}" rx="22" fill="${p.sofaDk}"/>
  <rect x="${x + 10}" y="${baseY - h - 26}" width="${w - 20}" height="${h * 0.6}" rx="20" fill="${p.sofa}"/>
  <rect x="${x + 18}" y="${baseY - h + 6}" width="${(w - 60) / 2}" height="${h * 0.5}" rx="14" fill="${p.sofa}"/>
  <rect x="${cx + 6}" y="${baseY - h + 6}" width="${(w - 60) / 2}" height="${h * 0.5}" rx="14" fill="${p.sofa}"/>
  <rect x="${x - 6}" y="${baseY - h - 6}" width="34" height="${h + 6}" rx="16" fill="${p.sofaDk}"/>
  <rect x="${x + w - 28}" y="${baseY - h - 6}" width="34" height="${h + 6}" rx="16" fill="${p.sofaDk}"/>
  <rect x="${x + 40}" y="${baseY - h - 18}" width="64" height="56" rx="12" fill="${p.pillow}" transform="rotate(-8 ${x + 72} ${baseY - h + 10})"/>
  <rect x="${x + w - 104}" y="${baseY - h - 18}" width="64" height="56" rx="12" fill="${p.pillow2}" transform="rotate(8 ${x + w - 72} ${baseY - h + 10})"/>
  <rect x="${x + 22}" y="${baseY}" width="12" height="20" fill="${p.woodDk}"/>
  <rect x="${x + w - 34}" y="${baseY}" width="12" height="20" fill="${p.woodDk}"/>`;
}

function coffeeTable(cx, y, p) {
  return `
  <ellipse cx="${cx}" cy="${y + 10}" rx="120" ry="20" fill="${p.shadow}" opacity="0.2"/>
  <rect x="${cx - 110}" y="${y - 8}" width="220" height="16" rx="6" fill="${p.wood}"/>
  <rect x="${cx - 100}" y="${y + 8}" width="10" height="34" fill="${p.woodDk}"/>
  <rect x="${cx + 90}" y="${y + 8}" width="10" height="34" fill="${p.woodDk}"/>
  <rect x="${cx - 70}" y="${y - 26}" width="40" height="18" fill="${p.gold}" opacity="0.85"/>
  <path d="M${cx + 40} ${y - 8} q 10 -34 26 0 Z" fill="${p.green}"/>`;
}

function rug(cx, y, rx, p) {
  return `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${rx * 0.26}" fill="${p.gold}" opacity="0.10"/>
          <ellipse cx="${cx}" cy="${y}" rx="${rx * 0.8}" ry="${rx * 0.2}" fill="none" stroke="${p.gold}" stroke-width="2" opacity="0.25"/>`;
}

function floorLamp(x, baseY, id, p) {
  return `
  <rect x="${x - 3}" y="${baseY - 230}" width="6" height="230" fill="${p.goldS}"/>
  <path d="M${x - 34} ${baseY - 230} h 68 l -14 46 h -40 Z" fill="${p.gold}"/>
  <ellipse cx="${x}" cy="${baseY - 200}" rx="90" ry="90" fill="url(#${id}-lamp)"/>
  <ellipse cx="${x}" cy="${baseY}" rx="20" ry="6" fill="${p.shadow}" opacity="0.3"/>`;
}

/* ----------------------------- scenes ----------------------------- */
function scene({ W = 1200, H = 900, p, motif = "living", id = "x" }) {
  const horizon = r2(H * 0.66);
  const cx = W / 2;
  let s = "";

  // common backdrop accents
  const wins = windowView(W * 0.06, H * 0.16, W * 0.3, H * 0.36, id, p);
  const wins2 = windowView(W * 0.66, H * 0.14, W * 0.28, H * 0.4, id, p);

  if (motif === "living" || motif === "living2") {
    s = `${wins}
      ${artSet(W * 0.6, H * 0.2, W * 0.26, H * 0.22, p, "tri")}
      ${pendant(cx + W * 0.2, 0, H * 0.18, id, p)}
      ${plant(W * 0.9, horizon + 30, id, p, 1.05)}
      ${floorLamp(W * 0.12, horizon + 30, id, p)}
      ${rug(cx, horizon + (H - horizon) * 0.45, W * 0.4, p)}
      ${sofa(cx, horizon + (H - horizon) * 0.22, W * 0.5, p)}
      ${coffeeTable(cx, horizon + (H - horizon) * 0.5, p)}`;
  } else if (motif === "kitchen") {
    const islandY = horizon + (H - horizon) * 0.3;
    s = `${wins2}
      ${pendant(cx - 90, 0, H * 0.22, id, p)} ${pendant(cx + 90, 0, H * 0.22, id, p)}
      <!-- tall cabinetry -->
      <rect x="${W * 0.06}" y="${horizon - H * 0.32}" width="${W * 0.30}" height="${H * 0.32}" fill="${p.sofa}"/>
      <rect x="${W * 0.06}" y="${horizon - H * 0.32}" width="${W * 0.30}" height="${H * 0.32}" fill="none" stroke="${p.woodDk}" stroke-width="2"/>
      <line x1="${W * 0.21}" y1="${horizon - H * 0.32}" x2="${W * 0.21}" y2="${horizon}" stroke="${p.woodDk}" stroke-width="2"/>
      <rect x="${W*0.185}" y="${horizon - H*0.22}" width="8" height="40" fill="${p.gold}"/>
      <rect x="${W*0.225}" y="${horizon - H*0.22}" width="8" height="40" fill="${p.gold}"/>
      <!-- island -->
      <ellipse cx="${cx}" cy="${islandY + H*0.12 + 14}" rx="${W*0.28}" ry="20" fill="${p.shadow}" opacity="0.18"/>
      <rect x="${cx - W*0.26}" y="${islandY}" width="${W*0.52}" height="${H*0.12}" rx="6" fill="${p.wood}"/>
      <rect x="${cx - W*0.26}" y="${islandY - 14}" width="${W*0.52}" height="16" rx="4" fill="${p.glow}" opacity="0.85"/>
      <path d="M${cx + W*0.16} ${islandY} q 12 -40 28 0 Z" fill="${p.green}"/>
      ${plant(W*0.9, horizon + 30, id, p, 0.8)}`;
  } else if (motif === "bedroom" || motif === "bedroom2") {
    const bedY = horizon + (H - horizon) * 0.34;
    s = `${wins}
      ${artSet(cx + W*0.06, H*0.18, W*0.2, H*0.2, p, "single")}
      ${pendant(W*0.18, 0, H*0.2, id, p)} ${pendant(W*0.86, 0, H*0.2, id, p)}
      ${rug(cx + W*0.05, horizon + (H-horizon)*0.55, W*0.34, p)}
      <ellipse cx="${cx}" cy="${bedY + H*0.16 + 12}" rx="${W*0.34}" ry="22" fill="${p.shadow}" opacity="0.2"/>
      <!-- headboard -->
      <rect x="${cx - W*0.26}" y="${bedY - H*0.2}" width="${W*0.52}" height="${H*0.2}" rx="14" fill="${p.sofaDk}"/>
      <!-- mattress + duvet -->
      <rect x="${cx - W*0.3}" y="${bedY}" width="${W*0.6}" height="${H*0.16}" rx="14" fill="${p.sofa}"/>
      <rect x="${cx - W*0.3}" y="${bedY}" width="${W*0.6}" height="${H*0.05}" rx="12" fill="${p.glow}" opacity="0.7"/>
      <!-- pillows -->
      <rect x="${cx - W*0.24}" y="${bedY - H*0.06}" width="${W*0.2}" height="${H*0.08}" rx="14" fill="${p.pillow}"/>
      <rect x="${cx + W*0.04}" y="${bedY - H*0.06}" width="${W*0.2}" height="${H*0.08}" rx="14" fill="${p.pillow2}"/>
      ${plant(W*0.92, horizon + 30, id, p, 0.9)}`;
  } else if (motif === "dining") {
    const tY = horizon + (H - horizon) * 0.18;
    const chairs = [-0.18, -0.06, 0.06, 0.18].map((dx) =>
      `<rect x="${cx + W*dx - 26}" y="${tY - H*0.14}" width="52" height="${H*0.14}" rx="10" fill="${p.sofa}"/>
       <rect x="${cx + W*dx - 26}" y="${tY - H*0.2}" width="52" height="${H*0.08}" rx="10" fill="${p.sofaDk}"/>`).join("");
    s = `${wins2}
      ${pendant(cx, 0, H*0.16, id, p, true)}
      ${artSet(W*0.08, H*0.2, W*0.18, H*0.22, p, "tri")}
      ${rug(cx, tY + H*0.14, W*0.4, p)}
      ${chairs}
      <ellipse cx="${cx}" cy="${tY + 18}" rx="${W*0.3}" ry="22" fill="${p.shadow}" opacity="0.2"/>
      <rect x="${cx - W*0.27}" y="${tY - 12}" width="${W*0.54}" height="22" rx="6" fill="${p.wood}"/>
      <rect x="${cx - W*0.22}" y="${tY + 10}" width="14" height="${H*0.14}" fill="${p.woodDk}"/>
      <rect x="${cx + W*0.22 - 14}" y="${tY + 10}" width="14" height="${H*0.14}" fill="${p.woodDk}"/>
      <path d="M${cx - 16} ${tY - 12} q 16 -46 32 0 Z" fill="${p.green}"/>
      <rect x="${cx + 50}" y="${tY - 30}" width="40" height="18" fill="${p.gold}" opacity="0.85"/>`;
  } else {
    // foyer / study
    s = `${wins2}
      ${pendant(cx - W*0.1, 0, H*0.22, id, p)}
      ${artSet(cx - W*0.06, H*0.16, W*0.26, H*0.24, p, "tri")}
      <!-- console / shelving -->
      <rect x="${W*0.08}" y="${horizon - H*0.34}" width="${W*0.16}" height="${H*0.34}" fill="${p.sofaDk}"/>
      <line x1="${W*0.08}" y1="${horizon - H*0.22}" x2="${W*0.24}" y2="${horizon - H*0.22}" stroke="${p.gold}" stroke-width="2" opacity="0.6"/>
      <line x1="${W*0.08}" y1="${horizon - H*0.1}" x2="${W*0.24}" y2="${horizon - H*0.1}" stroke="${p.gold}" stroke-width="2" opacity="0.6"/>
      <ellipse cx="${cx + W*0.14}" cy="${horizon + 6}" rx="120" ry="16" fill="${p.shadow}" opacity="0.18"/>
      <rect x="${cx + W*0.02}" y="${horizon - 44}" width="${W*0.24}" height="44" rx="6" fill="${p.wood}"/>
      ${plant(W*0.92, horizon + 30, id, p, 1.0)}
      ${floorLamp(cx - W*0.02, horizon + 30, id, p)}
      ${rug(cx + W*0.05, horizon + (H-horizon)*0.5, W*0.3, p)}`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img">
  ${defs(id, p)}
  ${shell(W, H, id, p, horizon)}
  ${s}
  <!-- soft corner vignette -->
  <rect width="${W}" height="${H}" fill="#000" opacity="0.05"/>
</svg>`;
}

/* ----------------------------- avatars ----------------------------- */
function avatar({ bg, ring, id }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img">
  <defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${ring}"/></linearGradient>
    <radialGradient id="${id}-g" cx="50%" cy="38%" r="60%"><stop offset="0" stop-color="#FFF4DD" stop-opacity="0.5"/><stop offset="100%" stop-color="#FFF4DD" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="400" height="400" fill="url(#${id})"/>
  <rect width="400" height="400" fill="url(#${id}-g)"/>
  <circle cx="200" cy="160" r="66" fill="#F6F1E7" opacity="0.94"/>
  <path d="M96 400 C96 290 304 290 304 400 Z" fill="#F6F1E7" opacity="0.94"/>
  <circle cx="200" cy="160" r="66" fill="none" stroke="#C9A24B" stroke-width="5" opacity="0.75"/>
</svg>`;
}

/* ----------------------------- write files ----------------------------- */
const tiles = [
  ["room-living", "living", "ivory"],
  ["room-kitchen", "kitchen", "sage"],
  ["room-bedroom", "bedroom", "terra"],
  ["room-dining", "dining", "noir"],
  ["room-foyer", "foyer", "ivory"],
  ["room-study", "study", "sage"],
  ["room-living-2", "living2", "terra"],
  ["room-bedroom-2", "bedroom2", "noir"],
];
for (const [name, motif, pal] of tiles) writeFileSync(join(OUT, `${name}.svg`), scene({ p: P[pal], motif, id: name }));

const collections = [
  ["collection-modern-zen", "living", "sage"],
  ["collection-warm-minimal", "bedroom", "ivory"],
  ["collection-art-deco", "dining", "deco"],
  ["collection-industrial-calm", "study", "noir"],
  ["collection-earthen", "living2", "terra"],
];
for (const [name, motif, pal] of collections) writeFileSync(join(OUT, `${name}.svg`), scene({ W: 1100, H: 1320, p: P[pal], motif, id: name }));

writeFileSync(join(OUT, "hero-living.svg"), scene({ W: 1680, H: 1024, p: P.ivory, motif: "living", id: "hero" }));
writeFileSync(join(OUT, "hero-poster.svg"), scene({ W: 1680, H: 945, p: P.noir, motif: "living", id: "poster" }));

writeFileSync(join(OUT, "after.svg"), scene({ W: 1000, H: 760, p: P.ivory, motif: "living", id: "after" }));
writeFileSync(
  join(OUT, "before.svg"),
  scene({ W: 1000, H: 760, id: "before", motif: "foyer",
    p: { ...P.ivory, sofa: "#CFC4B0", sofaDk: "#C2B6A1", pillow: "#BDB29C", pillow2: "#CFC4B0", green: "#BBB39B", greenDk: "#ABA288", glow: "#EDE7DB", gold: "#C7BBA3", wood: "#C2B6A1", woodDk: "#B3A88F" } })
);

const avatars = [["team-anika", "#1E3251", "#2A4571"], ["team-rohan", "#5A3826", "#7A4E34"], ["team-meera", "#46503C", "#5C6A4E"], ["team-dev", "#14233A", "#1E5C5A"]];
for (const [name, bg, ring] of avatars) writeFileSync(join(OUT, `${name}.svg`), avatar({ bg, ring, id: name }));

const journal = [["journal-light", "living", "ivory"], ["journal-color", "bedroom", "terra"], ["journal-small-space", "study", "sage"]];
for (const [name, motif, pal] of journal) writeFileSync(join(OUT, `${name}.svg`), scene({ W: 1000, H: 700, p: P[pal], motif, id: name }));

console.log("Generated luxury interior media into public/media");
