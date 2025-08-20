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

const Clicking: Game[] = [
  {
    id: 46,
    name: "gopanda",
    url: "/gopanda/index.html",
    poster: "/gopanda/poster.png",
    description: "Defend Earth from alien invasions in this exciting game.",
  },
  {
    id: 47,
    name: "Air Battle Mission",
    url: "/Air-Battle-Mission/index.html",
    poster: "/Air-Battle-Mission/icon-256.png",
    description:
      "Air Battle Mission is an action-packed game where players engage in thrilling aerial combat missions.",
  },

  {
    id: 48,
    name: "Jewelinthrow challenge",
    url: "/jewelinthrowchallenge/index.html",
    poster: "/jewelinthrowchallenge/poster.png",
    description:
      "Jewelinthrow Challenge: Aim Get lost in the exciting and brilliant world of diamonds.",
  },
  {
    id: 49,
    name: "Space Battle ",
    url: "/spacebattle/index.html",
    poster: "/spacebattle/poster.png",
    description:
      "Space Battle is an epic game of intergalactic warfare where players command their own starships and battle for control of the galaxy. ",
  },
  {
    id: 50,
    name: "Stick Man ",
    url: "/stickman/index.html",
    poster: "/stickman/stick-man.....png",
    description:
      "Stick Man is a fun and addictive mobile game that puts players in control of a stick figure character, challenging them to navigate through a variety of levels and obstacles",
  },
  {
    id: 51,
    name: "Shoot Giant Bats",
    url: "/shoottogiantbats/index.html",
    poster: "/shoottogiantbats/poster.png",
    description:
      "A thrilling game of Shooting Flyting Giant Bats. It is a shooting skill game. Enjoy free and online games on ZenGgames.",
  },
  {
    id: 52,
    name: "Fighter Jet",
    url: "/fighterjet/index.html",
    poster: "/fighterjet/poster.png",
    description:
      "Play and Save your Fighter Jet. Fighter Jet game play Online. Free games only on ZenGgames.",
  },
  {
    id: 53,
    name: "flowershooter",
    url: "/flowershooter/index.html",
    poster: "/flowershooter/poster.png",
    description: "Defend Earth from alien invasions in this exciting game.",
  },
  {
    id: 54,
    name: "BeMillionaire",
    url: "/bemillionaire/index.html",
    poster: "/bemillionaire/poster.png",
    description:
      "BeMillionaire is a trivia game where players answer questions to win virtual millions.",
  },
  {
    id: 55,
    name: "Brain Exercise game",
    url: "/brainexcercisegame/index.html",
    poster: "/brainexcercisegame/brain-excercise-game.png",
    description:
      "BrainExerciseGame is a fun and challenging game designed to improve memory and cognitive skills.",
  },
  {
    id: 56,
    name: "Goal post challenge",
    url: "/goalpostchallenge/index.html",
    poster: "/goalpostchallenge/poster.png",
    description:
      "GoalPostChallenge is a sports game where players aim to score by hitting the goalposts accurately.",
  },
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function ClickingGames() {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className={"flex flex-col w-full"}>
      {/* clicking games */}
      <div className="flex flex-col w-full gap-7 mt-8">
        <h1 className="text-[24px] text-white sm:text-[28px]  font-bold ">
          Tap Titans
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {Clicking.map((game) => (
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
