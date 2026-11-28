import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Aurevian — AI & Software Development Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 80% 10%, rgba(143,180,255,0.28), transparent 45%), radial-gradient(circle at 10% 90%, rgba(108,150,255,0.18), transparent 40%), #050816",
          color: "#f4f8ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={96} height={96} style={{ borderRadius: 48 }} alt="" />
          <div style={{ fontSize: 52, fontWeight: 600, letterSpacing: -2 }}>Aurevian</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -3 }}>
            AI & Software
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: -3,
              color: "#8fb4ff",
            }}
          >
            Development Agency
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#9fb0d1", maxWidth: 900 }}>
            SaaS platforms · AI products · Web development · UI/UX · Brand identity
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#8ea4c9",
          }}
        >
          <div>aurevian.agency</div>
          <div>Bangladesh · Worldwide Remote</div>
        </div>
      </div>
    ),
    size
  );
}
