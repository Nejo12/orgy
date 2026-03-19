import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        background:
          "radial-gradient(circle at top left, rgba(227,30,36,0.95), transparent 38%), radial-gradient(circle at bottom right, rgba(255,198,0,0.55), transparent 42%), linear-gradient(180deg, #161616 0%, #050505 100%)",
        color: "white",
        fontSize: 18,
        fontWeight: 800,
        letterSpacing: "-0.06em",
        fontFamily: "Arial Black, Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 2,
          border: "1px solid rgba(255,255,255,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 6,
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          transform: "translateY(1px)",
        }}
      >
        <span>KO</span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
