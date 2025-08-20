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

const ActionGame: Game[] = [
  {
    id: 57,
    name: "Icecandy",
    url: "/icecandy/index.html",
    poster: "/icecandy/poster.png",
    description:
      "IceCandy is a fun match-3 game where players swap ice candies to create combos and score.",
  },
  {
    id: 58,
    name: "Christmas Gift",
    url: "/christmasgift/index.html",
    poster: "/christmasgift/poster.png",
    description:
      "Christmas Gift is a festive game where players collect gift matched.",
  },
  {
    id: 59,
    name: "Dark Forest",
    url: "/darkforest/index.html",
    poster: "/darkforest/poster.png",
    description:
      "Dark Forest is an adventure game where players collect fruits, birds and flower matched.",
  },
  {
    id: 60,
    name: "Learn Alphabet ",
    url: "/touchthealphabetintheorder/index.html",
    poster: "/touchthealphabetintheorder/poster.png",
    description:
      "Dark Forest is an adventure game where players collect fruits, birds and flower matched.",
  },
  {
    id: 61,
    name: "Universal Adventure",
    url: "/universaladvanture/index.html",
    poster: "/universaladvanture/universal-advanture.png",
    description:
      "Titan space adventure is online game to play with with Joy . where players collect Diamond , stone matched.",
  },
  {
    id: 62,
    name: "Yummy Candies",
    url: "/yummycandies/index.html",
    poster: "/yummycandies/yummy-candies.png",
    description:
      "Yummy Candies is players progress through the levels by match colored candies and get high scores. its good and colorful graphics and simple to understand.",
  },
  {
    id: 63,
    name: "Christmas Holiday",
    url: "/christmasholiday/index.html",
    poster: "/christmasholiday/poster.png",
    description:
      "Christmas Holiday is a festive mobile game that captures the spirit of the holiday season with its cheerful graphics, joyful music, and fun gameplay.",
  },
  {
    id: 64,
    name: "Cookies Bookies",
    url: "/coockiesboockies/index.html",
    poster: "/coockiesboockies/poster.png",
    description:
      "Yummi Cookies is match 3 cookie game to play online. Play on ZenGgames.",
  },
  {
    id: 65,
    name: "Harvest Veggie",
    url: "/harvestveggie/index.html",
    poster: "/harvestveggie/poster.png",
    description: "Play farm game with unlimited fun. Let's do farming.",
  },
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function ActionGames() {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className={"flex flex-col w-full"}>
      {/* Action games */}
      <div className="flex flex-col w-full gap-7 mt-8">
        <h1 className="text-[24px] text-white sm:text-[28px]  font-bold ">
          Energy Burst
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {ActionGame.map((game) => (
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
