import { ImageResponse } from "next/og";

export const alt = "Abuzar Khan, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const rings = [1500, 1240, 990, 750, 530, 330, 160];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "#10201f",
          color: "#e6eee9",
          position: "relative",
        }}
      >
        {rings.map((d, i) => (
          <div
            key={d}
            style={{
              position: "absolute",
              left: 910 - d / 2,
              top: 200 - d * 0.36,
              width: d,
              height: d * 0.72,
              borderRadius: "50%",
              border: `3px solid ${i > 3 ? "#ff7d4d" : "#2f4f49"}`,
            }}
          />
        ))}
        <div style={{ fontSize: 132, letterSpacing: -5, lineHeight: 1 }}>Abuzar Khan</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#a3b8b1" }}>Software Engineer</div>
      </div>
    ),
    size,
  );
}
