import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

const logoDataUri = `data:image/png;base64,${readFileSync(
  path.join(process.cwd(), "public/insidecode_logo-light.png"),
).toString("base64")}`;

export const alt =
  "Inside Code — Digital Technology Studio dari Semarang";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0F14",
          color: "#FFFFFF",
          padding: "64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-160px",
            top: "-220px",
            width: "700px",
            height: "700px",
            background: "#0B1A5C",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "-300px",
            bottom: "-420px",
            width: "800px",
            height: "800px",
            border: "1px solid rgba(212,245,60,0.35)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(255,255,255,0.18)",
            paddingBottom: "20px",
            fontSize: "20px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
            zIndex: 1,
          }}
        >
          <span>Digital Technology Studio — Semarang</span>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                background: "#D4F53C",
                display: "flex",
              }}
            />
            <span style={{ color: "#D4F53C" }}>Open for projects</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            zIndex: 1,
            marginTop: "20px",
          }}
        >
          <img
            src={logoDataUri}
            alt="Inside Code"
            width={110}
            height={103}
            style={{ marginBottom: "32px", display: "flex" }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "98px",
              lineHeight: 0.92,
              letterSpacing: "-5px",
              fontWeight: 700,
              maxWidth: "1000px",
            }}
          >
            <span>Di Balik Setiap</span>
            <span>
              Baris Kode, Ada{" "}
              <span style={{ color: "#2F5BFF", fontStyle: "italic" }}>
                Cerita.
              </span>
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "22px",
            fontSize: "20px",
            color: "rgba(255,255,255,0.45)",
            zIndex: 1,
          }}
        >
          <span>Web UMKM / Custom System / IoT Dashboard</span>
          <span>{SITE.domain}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
