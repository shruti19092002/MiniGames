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

const MultiplayerGame: Game[] = [
  {
    id: 79,
    name: "Halloweenrun",
    url: "/halloweenrun/index.html",
    poster: "/halloweenrun/poster.png",
    description:
      "HalloweenRun is an exciting game where players run through spooky levels, avoiding Halloween obstacles.",
  },
  {
    id: 80,
    name: "Zombie Hunter",
    url: "/zombiehunter/index.html",
    poster: "/zombiehunter/zombie-hunter.png",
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
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function MultiplayerGames() {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className={"flex flex-col w-full"}>
      {/* Multiplayer games */}
      <div className="flex flex-col w-full gap-7 mt-8">
        <h1 className="text-[24px] text-white sm:text-[28px] font-bold ">
          Squad Showdown
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {MultiplayerGame.map((game) => (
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
