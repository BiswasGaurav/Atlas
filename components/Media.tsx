import Image from "next/image";

/** Image with a calm coloured fallback when no image is set yet. */
export default function Media({
  src,
  alt,
  tint,
  label,
  sizes = "100vw",
  priority = false,
  focus,
}: {
  src: string | null | undefined;
  alt: string;
  tint?: string;
  label?: string;
  sizes?: string;
  priority?: boolean;
  /** CSS object-position, e.g. "top" or "center 80%". */
  focus?: string;
}) {
  return (
    <div className="media" style={{ "--tint": tint } as React.CSSProperties}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={focus ? { objectPosition: focus } : undefined} />
      ) : (
        <span className="media-ph" aria-hidden="true">{label ?? alt}</span>
      )}
    </div>
  );
}
