import Link from "next/link";
import { EditorialImage } from "./EditorialImage";

type RouteHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  service?: "gown" | "custom" | "alterations";
  imagePosition?: "left" | "center" | "right";
  imageSrc?: string;
  imageAlt?: string;
};

export function RouteHero({
  eyebrow,
  title,
  copy,
  service,
  imagePosition = "center",
  imageSrc,
  imageAlt,
}: RouteHeroProps) {
  const href = service ? `/appointment/?service=${service}` : "/appointment/";
  return (
    <section className="route-hero page-shell">
      <div className="route-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{copy}</p>
        <Link className="button button-primary" href={href}>Plan my visit</Link>
      </div>
      <EditorialImage position={imagePosition} src={imageSrc} alt={imageAlt} />
    </section>
  );
}
