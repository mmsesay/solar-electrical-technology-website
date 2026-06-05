import { ImageResponse } from "next/og";
import { company } from "@/lib/site-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://solarelectricaltech.com";

export const alt = company.name;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  const host =
    (() => {
      try {
        return new URL(siteUrl).hostname;
      } catch {
        return "solarelectricaltech.com";
      }
    })() || "solarelectricaltech.com";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #f6ca2e 0%, #ffffff 35%, #dcecff 60%, #dbf4de 100%)",
          padding: "60px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#1f4f97",
              letterSpacing: "0.04em",
              maxWidth: 760,
              lineHeight: 1.2,
            }}
          >
            {company.name}
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#0f172a",
              backgroundColor: "#ffffffcc",
              borderRadius: 9999,
              padding: "10px 20px",
            }}
          >
            Monrovia, Liberia
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, color: "#0f172a" }}>
            Clean, Reliable Solar Power
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, color: "#1f4f97" }}>
            For Homes, Businesses, and Institutions
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            fontSize: 24,
            color: "#334155",
          }}
        >
          <span>Design • Installation • Maintenance</span>
          <span>{host}</span>
        </div>
      </div>
    ),
    size,
  );
}
