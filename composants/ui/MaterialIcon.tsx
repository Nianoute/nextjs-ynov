type MaterialIconProps = {
  name: string;
  filled?: boolean;
  label?: string;
};

export default function MaterialIcon({
  name,
  filled = false,
  label,
}: MaterialIconProps) {
  return (
    <span
      style={{
        fontFamily: '"Material Symbols Outlined"',
        fontFeatureSettings: '"liga"',
        fontVariationSettings: `FILL ${filled ? 1 : 0}, "wght" 400, "GRAD" 0, "opsz" 24`,
      }}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    >
      {name}
    </span>
  );
}
