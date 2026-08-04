import type { Metadata } from "next";
import { CinematicHome } from "./components/CinematicHome";

export const metadata: Metadata = {
  title: { absolute: "Divine Bridal Co. | A Personal Bridal Experience in Richmond" },
  description:
    "Begin a personal bridal visit for wedding gowns, custom bridal, and thoughtful alterations at Divine Bridal Co. in Richmond, Virginia.",
};

export default function Home() {
  return <CinematicHome />;
}
