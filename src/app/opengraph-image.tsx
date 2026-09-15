import { ImageResponse } from "next/og";

export const alt = "LexAI Guide — Know Your Rights. Skip the Bill.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0f1923";
const PAPER = "#f8f6f1";
const SIGNAL = "#e8533a";
const AUTHORITY_SOFT = "#ebf0f7";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: INK,
        }}
      >
        <div style={{ display: "flex", width: "100%", height: 10, background: SIGNAL }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 96px",
          }}
        >
          <div
            style={{
              display: "flex",
              color: SIGNAL,
              fontSize: 26,
              letterSpacing: 6,
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: 28,
            }}
          >
            Know Your Rights. Skip the Bill.
          </div>
          <div style={{ display: "flex", color: PAPER, fontSize: 128, fontWeight: 700 }}>
            LexAI Guide
          </div>
          <div
            style={{
              display: "flex",
              color: AUTHORITY_SOFT,
              fontSize: 34,
              marginTop: 32,
              maxWidth: 880,
            }}
          >
            Plain-English legal guides, AI tool reviews, and free templates.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            padding: "0 96px 56px",
            color: PAPER,
            fontSize: 28,
            opacity: 0.7,
          }}
        >
          lexaiguide.com
        </div>
      </div>
    ),
    { ...size }
  );
}
