type EditorialImageProps = {
  priority?: boolean;
  position?: "left" | "center" | "right";
  className?: string;
  src?: string;
  alt?: string;
};

export function EditorialImage({
  priority = false,
  position = "center",
  className = "",
  src = "/images/atelier-hero.png",
  alt = "Ivory wedding gown being shaped by hand in a bridal atelier",
}: EditorialImageProps) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <div className={`editorial-image editorial-image-${position} ${className}`.trim()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${basePath}${src}`}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
      <span className="image-rule" aria-hidden="true" />
    </div>
  );
}
