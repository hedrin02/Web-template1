export function PixelArrow({
  className = "",
  direction = "right",
}: {
  className?: string;
  direction?: "right" | "down";
}) {
  return (
    <svg
      viewBox="0 0 11 7"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden
      className={`${direction === "down" ? "rotate-90" : ""} ${className}`}
    >
      {/* stem */}
      <rect x="0" y="3" width="7" height="1" />
      {/* head */}
      <rect x="7" y="2" width="1" height="3" />
      <rect x="8" y="1" width="1" height="5" />
      <rect x="9" y="2" width="1" height="3" />
      <rect x="10" y="3" width="1" height="1" />
    </svg>
  );
}
