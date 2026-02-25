import Image from "next/image";
import { gameInfo } from "../../lib/types.js";
import Link from "next/link";

type props = {
  gameInfo: gameInfo;
};

export default function GameCard({ gameInfo }: props) {
  return (
    <>
      <Link href={`/games/${gameInfo.slug}`}>
        <div className="flex flex-col pointer-cursor">
          <Image
            src={gameInfo.image.url}
            alt={gameInfo.title}
            width={gameInfo.image.width}
            height={gameInfo.image.height}
            className="w-100"
          ></Image>
          <h3 className="font-sans text-2xl font-bold mt-2">
            {gameInfo.title}
          </h3>
        </div>
      </Link>
    </>
  );
}
