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

const FeaturedGames: Game[] = [
  {
    id: 30,
    name: "Bottle Jump",
    url: "/bottlejump/index.html",
    poster: "/bottlejump/bottalejump.png",
    description:
      "Bottle Jump is a thrilling game where players bounce a bottle past obstacles to score points.",
  },
  {
    id: 31,
    name: "Mann equinhead jump",
    url: "/mannequinheadjump/index.html",
    poster: "/mannequinheadjump/mannequinheadjump.png",
    description:
      "Bottle Jump is a thrilling game where players bounce a bottle past obstacles to score points.",
  },
  {
    id: 32,
    name: "Perfect Rotare",
    url: "/perfectrotare/index.html",
    poster: "/perfectrotare/perfect-roter.png",
    description:
      "With Perfect Rotare, the ultimate game of accuracy and talent that will put your ability to rotate items flawlessly to the test, get ready for a captivating challenge!",
  },
  {
    id: 33,
    name: "Pocket jump arcade",
    url: "/pocketjumparcade/index.html",
    poster: "/pocketjumparcade/pocket-jump-arcade.png",
    description:
      "The best pocket arArcade game that will keep you entertained and involved everywhere you go, you can plunge into a world of never-ending leaping pleasure! ",
  },
  {
    id: 34,
    name: "Pongs Dot",
    url: "/pongsdot/index.html",
    poster: "/pongsdot/pongsdot.png",
    description:
      "The ultimate dot challenge that blends accuracy, timing, and strategy to create a fun and addictive gaming experience. You must guide dots through a succession of sophisticated and difficult obstacles in this unusual game.",
  },
  {
    id: 35,
    name: "rocketpilot",
    url: "/rocketpilot/index.html",
    poster: "/rocketpilot/poster.png",
    description:
      "Prepare to rule the universe in this exhilarating pilot game where you control a potent rocket.",
  },
  {
    id: 36,
    name: "Saws Escape",
    url: "/sawsescapes/index.html",
    poster: "/sawsescapes/sawsescapes.webp",
    description:
      "Prepare for a heart-pounding escape game that will put your brains and reflexes to the test.You find yourself in the dangerous realm of Saws Escape, entangled in a maze of lethal saws.",
  },
  {
    id: 37,
    name: "Shoot Zombie",
    url: "/shootzombie/index.html",
    poster: "/shootzombie/shootzombie.png",
    description:
      "Discover the adrenaline-pumping action of Shoot Zombie, the ultimate shooting game that will put your bravery and accuracy to the test.",
  },

  //pending
  {
    id: 38,
    name: "Speed Square Runner",
    url: "/speedsquarerunner/index.html",
    poster: "/speedsquarerunner/speedsquarerunner.webp",
    description:
      "Prepare yourself for an exhilarating experience with Speed Square Runner.",
  },
  {
    id: 39,
    name: "Save Your Puppies",
    url: "/saveyourpuppies/index.html",
    poster: "/saveyourpuppies/poster.png",
    description:
      "Put on your heart-shaped goggles for a mission called Save the Puppies.The central objective of this beautiful story is saving cute little puppies that are hidden in various levels.",
  },
  {
    id: 40,
    name: "Tap Counter Challenge",
    url: "/tapcounterchallenge/index.html",
    poster: "/tapcounterchallenge/poster.png",
    description:
      "Engage yourself in the most thrilling environment of ultimate tap challenge that you will not consider quitting.",
  },
  {
    id: 41,
    name: "Egg Bucket Master ",
    url: "/eggbucketmaster/index.html",
    poster: "/eggbucketmaster/poster.png",
    description:
      " the egg-citing game of 2023 that will put your skill and precision to the test, enter the realm of delectable challenges. To demonstrate your proficiency of handling fragile cargo, you must catch falling eggs in a bucket in this engaging bucket game.",
  },
  {
    id: 42,
    name: "endlessninjarun",
    url: "/endlessninjarun/index.html",
    poster: "/endlessninjarun/poster.png",
    description: "Defend Earth from alien invasions in this exciting game.",
  },
  {
    id: 43,
    name: "Protect Indian Man ",
    url: "/protectredindianman/index.html",
    poster: "/protectredindianman/poster.png",
    description: "Protect indian man from that fire works. ",
  },
  {
    id: 44,
    name: "chickenshooter",
    url: "/chickenshooter/index.html",
    poster: "/chickenshooter/poster.png",
    description: "Defend Earth from alien invasions in this exciting game.",
  },
  {
    id: 45,
    name: "firealarmrequers",
    url: "/firealarmrequers/index.html",
    poster: "/firealarmrequers/poster.png",
    description: "Defend Earth from alien invasions in this exciting game.",
  },
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function FeatureGame() {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className={"flex flex-col w-full"}>
      {/* featured game */}
      <div className="flex flex-col w-full gap-7 mt-8">
        <h1 className="text-[24px] text-white sm:text-[28px]  font-bold ">
          Game Spotlights
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {FeaturedGames.map((game) => (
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
