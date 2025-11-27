import HomeBanner from "~/components/HomeBanner";
import type { Route } from "./+types/home";
import Container from "~/components/Container";
import Anoouncement from "~/components/Anouncement";
import Packages from "~/components/Packages";
import Destinations from "~/components/Destinations";
import Goals from "~/components/Goals";
import Explore from "~/components/Explore";
import Collection from "~/components/Collection";
import Offers from "~/components/Offers";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <HomeBanner />
      <Anoouncement />
      <Packages />
      <Destinations />
      <Goals />
      <Explore />
      <Collection />
      <Offers />
    </>
  );
}
