/**
 * Kedi kumları için "Cat Food" logosunun (cat-food.png) eşi:
 * aynı tırnaklı font (Cinzel) ve renkte "CAT LITTER / NATURAL BENTONITE".
 * `height`, cat-food.png'nin gösterildiği yükseklikle aynı verilir.
 */
export default function LitterBadge({ height }: { height: number }) {
  const unit = height / 90; // cat-food.png 288x90 oranına göre ölçek
  return (
    <span
      lang="en"
      role="img"
      aria-label="Cat Litter Natural Bentonite"
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: `${height}px`,
        fontFamily: 'var(--font-cinzel), "Times New Roman", serif',
        color: "#064597",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: `${66 * unit}px`, fontWeight: 600, letterSpacing: `${1 * unit}px` }}>
        Cat Litter
      </span>
      <span
        style={{
          fontSize: `${20 * unit}px`,
          fontWeight: 700,
          letterSpacing: `${2.2 * unit}px`,
          marginTop: `${6 * unit}px`,
          textTransform: "uppercase",
        }}
      >
        Natural Bentonite
      </span>
    </span>
  );
}
