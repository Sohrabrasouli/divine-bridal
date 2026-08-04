type EditorialImageProps = {
  priority?: boolean;
  position?: "left" | "center" | "right";
  className?: string;
};

export function EditorialImage({ priority = false, position = "center", className = "" }: EditorialImageProps) {
  return (
    <div className={`editorial-image editorial-image-${position} ${className}`.trim()}>
      {/* vinext's local image optimizer is not available in this private preview. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/atelier-hero.png"
        alt="Ivory gown being shaped by hand on a dress form in a bridal atelier"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
      <span className="image-rule" aria-hidden="true" />
    </div>
  );
}
