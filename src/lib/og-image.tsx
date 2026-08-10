export const OG_SIZE = { width: 1200, height: 630 };

const DOTS = [
  { x: 0, y: 30 },
  { x: 40, y: 8 },
  { x: 80, y: 26 },
  { x: 120, y: 0 },
  { x: 160, y: 20 },
];

export function buildOgElement() {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0a0a0a",
        color: "#ededed",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 90,
          bottom: 90,
          width: 180,
          height: 60,
          display: "flex",
        }}
      >
        {DOTS.map((dot, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: dot.x,
              top: dot.y,
              width: 9,
              height: 9,
              borderRadius: "50%",
              backgroundColor: "#ededed",
              opacity: 0.35,
            }}
          />
        ))}
      </div>

      <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#a1a1aa" }}>
        Ashrith Palla
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontSize: 64,
          fontWeight: 700,
          marginTop: 24,
          textAlign: "center",
          lineHeight: 1.15,
        }}
      >
        <div>Builder. Researcher.</div>
        <div>Programmer.</div>
      </div>
      <div style={{ fontSize: 26, marginTop: 28, color: "#a1a1aa" }}>
        CS + Applied Math @ Brown University
      </div>
    </div>
  );
}
