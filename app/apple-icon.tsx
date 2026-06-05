import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  const logoPath = path.join(process.cwd(), "public", "logo.JPG");
  const logoBytes = readFileSync(logoPath);
  const logoSrc = `data:image/jpeg;base64,${logoBytes.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
        }}
      >
        <img
          src={logoSrc}
          width={180}
          height={180}
          alt=""
          style={{ borderRadius: 36 }}
        />
      </div>
    ),
    size,
  );
}
