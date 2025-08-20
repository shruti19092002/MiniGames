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

const ColorGame: Game[] = [
  {
    id: 80,
    name: "Zombie Hunter",
    url: "/zombiehunter/index.html",
    poster: "/zombiehunter/poster.png",
    description:
      "Zombie Hunter is entertainment to gamers as players become a hunter and take down hordes of undead zombies. The game also has intense gameplay, difficult levels.",
  },
  {
    id: 81,
    name: "Make Bridge and Get Diamond",
    url: "/makeabridgeandgogetdiamond/index.html",
    poster: "/makeabridgeandgogetdiamond/poster.png",
    description:
      "Make bridge and get unlimited joy of game. Play online free bridge game on ZenGgames.",
  },

  
  {
    id: 82,
    name: "Dashcolor switch",
    url: "/dashcolorswitch/index.html",
    poster: "/dashcolorswitch/poster.png",
    description:
      "DashColor Switch is a fast-paced game where players match colors to navigate through obstacles.",
  },
  {
    id: 83,
    name: "Choose true colors",
    url: "/choosetruecolors/index.html",
    poster: "/choosetruecolors/poster.png",
    description:
      "ChooseTrueColors is a puzzle game where players select the correct colors to solve challenges.",
  },
  {
    id: 84,
    name: "Color jump",
    url: "/colorjumpgame/index.html",
    poster: "/colorjumpgame/poster.png",
    description:
      "Get ready for a colorful and exciting jump challenge that will have you jumping for joy. As you maneuver a dynamic ball through a sequence of platforms in the game Color Jump, your timing and reflexes will be put to the test.",
  },
  {
    id: 85,
    name: "Color match",
    url: "/colormatch/index.html",
    poster: "/colormatch/poster.png",
    description:
      "Color Match is a fun and addictive mobile game that challenges players to match colors and shapes.",
  },
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function ColorGames({id}:any) {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className={"flex flex-col w-full"}>
      {/* Color games */}
      <div className="flex flex-col w-full gap-7 mt-8">
        <h1 className="text-[24px] text-white sm:text-[28px] font-bold ">
          Chromatic Adventures
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {ColorGame.map((game) => (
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
