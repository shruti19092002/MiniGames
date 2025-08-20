"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

interface Game {
  id: number;
  name: string;
  url: string;
  poster: string;
  description: string;
}

const BrainStrong: Game[] = [
 
  {
    id: 66,
    name: "Jelly Belly Jam",
    url: "/jellybellyjam/index.html",
    poster: "/jellybellyjam/poster.png",
    description:
      "jelly Belly Jam game is same as candy crush match 3 games. Unblock levels and try to clear all levels in Sweet Mania.",
  },
  {
    id: 67,
    name: "Jelly World",
    url: "/jellyworld/index.html",
    poster: "/jellyworld/poster.png",
    description:
      "Jelly World is a players navigate through a world made entirely out of colorful and wobbly jelly. With its bright and colorful graphics, fun characters.",
  },
  {
    id: 68,
    name: "Road Race 2d",
    url: "/roadrace2d/index.html",
    poster: "/roadrace2d/poster.png",
    description:
      "Road Race 2D online play on ZenGgames. craziest racing ever have you played now available to play online. just play and enjoy.",
  },
  {
    id: 69,
    name: "Nano Race Escape ",
    url: "/nanoraceescape/index.html",
    poster: "/nanoraceescape/poster.png",
    description:
      "The ultimate nano racing game, will reduce you to a minuscule size so you can experience high-speed action like never before. Get ready for a microscopic racing adventure!",
  },
  {
    id: 70,
    name: " Romeo Swift Race",
    url: "/romeoswiftracer/index.html",
    poster: "/romeoswiftracer/poster.png",
    description:
      "The ultimate racing game that will put your talents to the test on the virtual courses, get ready for high-speed excitement! You'll assume the role of Romeo Swift in this gripping challenge.",
  },
  {
    id: 71,
    name: "Drive Safe",
    url: "/drivesafe/index.html",
    poster: "/drivesafe/poster.png",
    description:
      "Drive car and reach at destination with safe driving. Car need to reach at destination with safe car. Real driving experience with drive. Unblock drive game levels one by one.",
  },
  {
    id: 72,
    name: "highwayhero",
    url: "/highwayhero/index.html",
    poster: "/highwayhero/poster.png",
    description:
      "Highway Hero game 3d online play on ZenGgames. craziest racing ever have you played now available to play online. just play and enjoy.",
  },
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function BrainStrongGames() {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className={"flex flex-col w-full"}>
      {/* BrainStrong games */}
      <div className="flex flex-col w-full gap-7 mt-8">
        <h1 className="text-[24px] text-white sm:text-[28px]  font-bold ">
          Mind Masters
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {BrainStrong.map((game) => (
            <Link
              href={`/games?id=${game.id}`}
              key={game.id}
              title="Play Game"
              className="flex flex-col items-center gap-3 cursor-pointer transform transition-all hover:scale-105"
              onClick={() => handleClick(game)}
            >
              <div
                style={{
                  background:
                    "linear-gradient(105.87deg, rgba(249, 76, 76, 0.47) 3.04%, rgba(84, 130, 238, 0.3) 96.05%)",
                  backdropFilter: "saturate(180%) blur(40px)",
                  boxShadow:
                    "0px 18.26px 22.83px 0px #0000000D, -0.76px 0.76px 0.76px -1.52px #FFFFFF59 inset, 0px 0.76px 3.09px 0px #FFFFFF59 inset",
                }}
                className="relative rounded-2xl"
              >
                <Image
                  src={game.poster}
                  alt={game.name}
                  width={1000}
                  height={120}
                  unoptimized
                  className="h-[220px] w-[150px] md:h-[220px] md:w-[150px] rounded-2xl"
                />
                <p
                  className={`w-full text-center capitalize absolute bottom-1 left-1/2 transform -translate-x-1/2 text-white text-xs md:text-xs font-medium bg-gradient-to-r ${
                    gradients[Number(game.id) % gradients.length]
                  } py-3 px-2 rounded-full`}
                >
                  {game.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
