import { Bebas_Neue } from "next/font/google";
import GameCard from "./components/GameCard";
import { gameCardData } from "../lib/data";

const headingFont = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function Page() {
  return (
    <>
      <div className="w-full flex justify-center content-center py-12 bg-lime-50C">
        <h1
          className={`${headingFont.className} text-center font-bold text-6xl`}
        >
          Best AAA Games of All Time
        </h1>
      </div>
      <section className="grid grid-cols-3 grid-row-3 gap-6 px-8">
        {gameCardData.map((card) => (
          <GameCard key={card.title} gameInfo={card} />
        ))}
      </section>
    </>
  );
}
