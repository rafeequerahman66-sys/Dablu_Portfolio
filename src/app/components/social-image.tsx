import { ImageResponse } from "next/og";

export const socialImageSize = {
  width: 1200,
  height: 630,
};

export function createSocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          overflow: "hidden",
          backgroundColor: "#090909",
          color: "#f2f0eb",
          fontFamily: "Arial",
          padding: "64px 78px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 18,
            right: -70,
            display: "flex",
            width: 660,
            height: 660,
            border: "1px solid rgba(242,240,235,.12)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 92,
            right: 4,
            display: "flex",
            width: 510,
            height: 510,
            border: "1px solid rgba(199,161,125,.44)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: "#c7a17d",
              fontSize: 19,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                display: "flex",
                width: 34,
                height: 1,
                backgroundColor: "#c7a17d",
              }}
            />
            Dablu
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 92,
              fontWeight: 500,
              letterSpacing: -7,
              lineHeight: 0.92,
            }}
          >
            <span>Priyabrata</span>
            <span>Sahu.</span>
          </div>
          <div
            style={{
              display: "flex",
              color: "#aaa7a0",
              fontSize: 17,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Cinematographer · Visual storyteller
          </div>
        </div>
      </div>
    ),
    socialImageSize,
  );
}
