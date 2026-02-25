import { notFound } from "next/navigation";
import { gameCardData } from "../../../lib/data";
import { gameInfo } from "../../../lib/types";

type gamesData = {
  gameCardData: gameInfo;
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const foundGameData = gameCardData.find((game) => game.slug === slug);
  console.log(foundGameData);

  if (!foundGameData) {
    notFound();
  }

  return <p>Yep</p>;
}
