// The DokkhoNagorik "Stitched D": a D whose bowl is three running stitches.
// Master artwork and the full kit live in brand/logo/final. Use this inline version in the UI.
// With `animated`, the stem lands and the three stitches sew round the bowl (globals.css, .logo-anim);
// put `logo-hover` on a parent to replay it on hover.

const STEM = "M40 40H128V76H76V180H128V216H40Z";
const STITCHES = [
  "M128 40A88 88 0 0 1 199.89 77.25L168.5 95.38A52 52 0 0 0 128 76Z",
  "M209.63 90.11A90 90 0 0 1 209.63 165.89L176.5 146.76A52 52 0 0 0 176.5 109.24Z",
  "M199.89 178.75A88 88 0 0 1 128 216L128 180A52 52 0 0 0 168.5 160.62Z",
];

export function LogoMark({
  className = "h-6 w-6",
  title,
  animated = false,
}: {
  className?: string;
  title?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={`${className} ${animated ? "logo-anim" : ""}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <g transform="translate(4 0)" fill="currentColor">
        <path className="logo-stem" d={STEM} />
        {STITCHES.map((d) => (
          <path key={d} className="logo-stitch" d={d} />
        ))}
      </g>
    </svg>
  );
}
