"use client";

import { QRCodeSVG } from "qrcode.react";
import QRCode from "qrcode";
import { useState } from "react";
import { EVENT } from "@/utils/event";
import { KIND_LABEL, STALL_OWNER, childrenLabel, displayTitle, formatPhone, type Entry } from "@/utils/entry";

type PassEntry = Pick<
  Entry,
  "id" | "kind" | "name" | "number" | "stall_name" | "category" | "child_name" | "child_age" | "child2_name" | "child2_age"
> &
  Partial<Pick<Entry, "persons">>;

// Mirrors the .kfest tokens in globals.css — canvas can't read CSS variables from classes.
const C = {
  ink: "#21154F",
  cream: "#FBF5FA",
  red: "#C4246F",
  yellow: "#FFCF9E",
  muted: "#645B86",
  line: "#E6DCF0",
  mist: "#CFC5EE",
};

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) out = out.slice(0, -1);
  return `${out.trimEnd()}…`;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = src;
  // A missing logo shouldn't cost the guest their pass.
  return new Promise((resolve) => {
    img.onload = () => resolve(img);
    img.onerror = () => resolve(img);
  });
}

// Draws the pass as a 1080×1560 PNG in the event's style, so it can
// be kept in a camera roll or printed.
async function renderPass(entry: PassEntry): Promise<HTMLCanvasElement> {
  const css = getComputedStyle(document.documentElement);
  const head = css.getPropertyValue("--font-playfair").trim() || "Georgia, serif";
  const body = css.getPropertyValue("--font-dm-sans").trim() || "system-ui, sans-serif";
  const mono = css.getPropertyValue("--font-space-grotesk").trim() || "ui-monospace, monospace";
  await Promise.all([
    document.fonts.load(`600 40px ${head}`),
    document.fonts.load(`400 30px ${body}`),
    document.fonts.load(`500 24px ${mono}`),
  ]).catch(() => undefined);

  const W = 1080;
  const H = 1560;
  const PAD = 90;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const track = (px: number) => {
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${px}px`;
  };

  ctx.fillStyle = C.cream;
  ctx.fillRect(0, 0, W, H);

  // Logo on the dark band (the lettering is drawn for a night background)
  ctx.fillStyle = C.ink;
  ctx.fillRect(0, 0, W, 222);
  const logo = await loadImage(EVENT.logo.src);
  const lh = 182;
  const lw = (lh * EVENT.logo.width) / EVENT.logo.height;
  if (logo.complete && logo.naturalWidth) ctx.drawImage(logo, PAD - 6, 22, lw, lh);

  // Type pill, top right
  const label = KIND_LABEL[entry.kind].toUpperCase();
  ctx.font = `500 26px ${mono}`;
  track(5);
  const pw = ctx.measureText(label).width + 64;
  const px = W - PAD - pw;
  ctx.fillStyle = C.yellow;
  ctx.beginPath();
  ctx.roundRect(px, 82, pw, 58, 29);
  ctx.fill();
  ctx.fillStyle = C.ink;
  ctx.textBaseline = "middle";
  ctx.fillText(label, px + 32, 112);
  track(0);
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = C.muted;
  ctx.font = `400 30px ${body}`;
  ctx.fillText(EVENT.edition, PAD, 284);

  // QR on a white panel
  const panelY = 320;
  const panelH = 640;
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.roundRect(PAD, panelY, W - PAD * 2, panelH, 36);
  ctx.fill();
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.stroke();
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, entry.id, {
    width: 520,
    margin: 0,
    errorCorrectionLevel: "H",
    color: { dark: C.ink, light: "#ffffff" },
  });
  ctx.drawImage(qr, (W - 520) / 2, panelY + (panelH - 520) / 2, 520, 520);

  // Headline: stall/brand name for stalls, person's name for visitors
  const maxW = W - PAD * 2;
  const title = displayTitle(entry);
  ctx.fillStyle = C.ink;
  let size = 76;
  ctx.font = `600 ${size}px ${head}`;
  while (size > 46 && ctx.measureText(title).width > maxW) {
    size -= 4;
    ctx.font = `600 ${size}px ${head}`;
  }
  let y = panelY + panelH + 110;
  ctx.fillText(fitText(ctx, title, maxW), PAD, y);

  ctx.fillStyle = C.muted;
  ctx.font = `400 34px ${body}`;
  if (entry.kind === "stall") {
    if (entry.child_name) {
      y += 56;
      ctx.fillText(fitText(ctx, childrenLabel(entry), maxW), PAD, y);
    }
    if (entry.category) {
      y += 50;
      ctx.fillText(fitText(ctx, entry.category, maxW), PAD, y);
    }
    y += 50;
    ctx.fillText(fitText(ctx, `${STALL_OWNER}: ${entry.name}`, maxW), PAD, y);
  } else {
    y += 52;
    ctx.fillStyle = C.red;
    ctx.font = `500 26px ${mono}`;
    track(4);
    ctx.fillText(formatPhone(entry.number), PAD, y);
    track(0);
    if (entry.persons && entry.persons > 0) {
      y += 50;
      ctx.fillStyle = C.muted;
      ctx.font = `400 34px ${body}`;
      ctx.fillText(`Admits ${entry.persons} ${entry.persons === 1 ? "person" : "persons"}`, PAD, y);
    }
  }

  // Footer band
  const bandH = 210;
  ctx.fillStyle = C.ink;
  ctx.fillRect(0, H - bandH, W, bandH);
  ctx.fillStyle = "#fff";
  ctx.font = `600 50px ${head}`;
  ctx.fillText(`${EVENT.dateShort} · ${EVENT.hours}`, PAD, H - bandH + 88);
  ctx.fillStyle = C.mist;
  ctx.font = `400 32px ${body}`;
  ctx.fillText(`${EVENT.venue}, ${EVENT.city}`, PAD, H - bandH + 142);
  ctx.fillStyle = C.yellow;
  ctx.font = `400 30px ${body}`;
  const hand = EVENT.instagram;
  ctx.fillText(hand, W - PAD - ctx.measureText(hand).width, H - bandH + 142);

  return canvas;
}

export default function EventPass({ entry }: { entry: PassEntry }) {
  const [busy, setBusy] = useState<"save" | "print" | null>(null);
  const title = displayTitle(entry);
  const fileName = `${EVENT.name.replace(/\s+/g, "-")}-pass-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;

  const handleSave = async () => {
    setBusy("save");
    try {
      const canvas = await renderPass(entry);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) return;

      // On phones, the share sheet is the way to "Save to Photos".
      const file = new File([blob], fileName, { type: "image/png" });
      if (window.matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: `${EVENT.name} pass` });
          return;
        } catch (err) {
          if (err instanceof Error && err.name === "AbortError") return;
          // Share not allowed here — fall through to a plain download.
        }
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } finally {
      setBusy(null);
    }
  };

  const handlePrint = async () => {
    // Open synchronously so popup blockers see the click.
    const win = window.open("", "_blank");
    if (!win) return;
    setBusy("print");
    try {
      const canvas = await renderPass(entry);
      win.document.write(
        `<html><head><title>${EVENT.name} pass</title><style>@page{margin:12mm}body{margin:0;text-align:center}img{max-width:100%;max-height:96vh}</style></head>` +
          `<body><img src="${canvas.toDataURL("image/png")}" onload="window.focus();window.print()" /></body></html>`
      );
      win.document.close();
    } finally {
      setBusy(null);
    }
  };

  const kids = childrenLabel(entry);

  return (
    <div className="stack-sm">
      <div className="pass">
        <div className="pass__top">
          <img src={EVENT.logo.src} alt={EVENT.name} width={111} height={62} />
          <span className={`badge ${entry.kind === "stall" ? "badge--stall" : ""}`}>{KIND_LABEL[entry.kind]}</span>
        </div>
        <p className="pass__edition">{EVENT.edition}</p>

        <div className="pass__qr">
          <QRCodeSVG value={entry.id} size={200} level="H" bgColor="#ffffff" fgColor={C.ink} title={`Entry QR code for ${title}`} />
        </div>

        <div className="pass__body">
          <p className="pass__title">{title}</p>
          {entry.kind === "stall" ? (
            <>
              {kids && <p className="pass__sub">{kids}</p>}
              {entry.category && <p className="pass__sub">{entry.category}</p>}
              <p className="pass__sub">{STALL_OWNER}: {entry.name}</p>
            </>
          ) : (
            <>
              <p className="pass__phone">{formatPhone(entry.number)}</p>
              {entry.persons ? (
                <p className="pass__sub">Admits {entry.persons} {entry.persons === 1 ? "person" : "persons"}</p>
              ) : null}
            </>
          )}
        </div>

        <div className="pass__foot">
          <strong>
            {EVENT.dateShort} · {EVENT.hours}
          </strong>
          <span>
            {EVENT.venue}, {EVENT.city}
          </span>
        </div>
      </div>

      <div className="btns2">
        <button type="button" onClick={handleSave} disabled={busy !== null} className="btn">
          {busy === "save" ? "Preparing…" : "Save pass"}
        </button>
        <button type="button" onClick={handlePrint} disabled={busy !== null} className="btn btn--ghost">
          {busy === "print" ? "Preparing…" : "Print"}
        </button>
      </div>
    </div>
  );
}
