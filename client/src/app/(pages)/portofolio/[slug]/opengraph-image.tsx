import { ImageResponse } from "next/og";
import { getProjects } from "@/lib/api";
import { SITE } from "@/lib/site";
import { PROJECT_CATEGORY_LABELS } from "@/lib/types";

export const alt = "Studi kasus proyek Inside Code";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const dynamic = "force-dynamic";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((item) => item.slug === slug);

  const title = project?.title ?? "Inside Code — Studi Kasus";
  const client = project?.clientType ?? "Semarang, Indonesia";
  const category = project
    ? PROJECT_CATEGORY_LABELS[project.category]
    : "Portofolio";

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
            right: "-180px",
            top: "-240px",
            width: "760px",
            height: "760px",
            background: "#0B1A5C",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "80px",
            bottom: "-200px",
            width: "420px",
            height: "420px",
            borderRadius: "9999px",
            border: "1px solid rgba(212,245,60,0.35)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            borderBottom: "1px solid rgba(255,255,255,0.2)",
            padding: "14px 0",
            fontSize: "18px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          <span>Inside Code / Portofolio</span>
          <span style={{ color: "#D4F53C" }}>{category}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "26px",
            maxWidth: "1000px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#D4F53C",
            }}
          >
            {client}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.045em",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "22px",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <span>{SITE.domain}</span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              color: "#FFFFFF",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                background: "#D4F53C",
                display: "flex",
              }}
            />
            Studi kasus
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
