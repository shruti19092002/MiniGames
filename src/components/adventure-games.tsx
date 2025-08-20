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

const AdventureGame: Game[] = [
  {
    id: 86,
    name: "Christmas Santa Run ",
    url: "/christmassantarun/index.html",
    poster: "/christmassantarun/poster.png",
    description:
      "In this captivating Christmas game, go out on an amazing holiday adventure. Join Santa Claus as he races over snowy vistas in his sleigh, gathering gifts and bringing cheer to all.",
  },
  {
    id: 87,
    name: "Zombie Attack ",
    url: "/zombieattack/index.html",
    poster: "/zombieattack/images/zumbi-attack.png",
    description:
      "Warrior Attack is an online game that is fun to play. Lets have a game and enjoy while defending warrior attack.",
  },
  {
    id: 88,
    name: "Alien on earth ",
    url: "/alienonearth/index.html",
    poster: "/alienonearth/poster.png",
    description:
      "ZenGgames provides alien games free for games who is interested to interact with cartoon alien. Alien isolation is very simple and interactive. Find the alan game is very easy and addictive.",
  },
  {
    id: 89,
    name: "Crossy road",
    url: "/crossyroad/index.html",
    poster: "/crossyroad/poster.png",
    description:
      "Crossy Road Racing is a fast-paced and addictive  that combines the classic gameplay of the hit game Crossy Road with the thrill of high-speed racing.",
  },
  {
    id: 90,
    name: "Diamond robber road",
    url: "/diamondrobber/index.html",
    poster: "/diamondrobber/poster.png",
    description:
      "Diamond Robber games, dash online game, samurai dash game, dash games, evade game, switch dash, knight games online, go up dash.",
  },
  {
    id: 91,
    name: "Drag on Fish",
    url: "/dragonfish/index.html",
    poster: "/dragonfish/poster.png",
    description:
      "Diamond Robber games, dash online game, samurai dash game, dash games, evade game, switch dash, knight games online, go up dash",
  },
  {
    id: 92,
    name: "Fish catcher",
    url: "/fishcatcher/index.html",
    poster: "/fishcatcher/poster.png",
    description:
      "Do Fishing and Catch the fish like shark and all. Play Fishing game Free online on ZenGgames.",
  },
  {
    id: 93,
    name: "Joy toy Train",
    url: "/joytoytrain/index.html",
    poster: "/joytoytrain/joytoy-train.png",
    description:
      "Fun-filled game simulating toy train adventures with exciting tracks! joy Toy Train game Free online on ZenGgames.",
  },
  {
    id: 94,
    name: " Pixel Ninza",
    url: "/pixelninza/index.html",
    poster: "/pixelninza/pixel-ninza.png",
    description:
      "With Pixel Ninza, the ultimate pixel ninja game that whisks you away to a world of stealth, action, and pixelated excitement",
  },
  {
    id: 95,
    name: "Running Ninja",
    url: "/runningninja/index.html",
    poster: "/runningninja/poster.png",
    description:
      "Running Ninja is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },


  {
    id: 96,
    name: "Dashing Donut",
    url: "/dashingdonut/index.html",
    poster: "/dashingdonut/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 97,
    name: "Diamond Robber",
    url: "/diamondrobber/index.html",
    poster: "/diamondrobber/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 98,
    name: "Dragon fish",
    url: "/dragonfish/index.html",
    poster: "/dragonfish/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 99,
    name: "Drop The Apple Intomouth",
    url: "/droptheappleintomouth/index.html",
    poster: "/droptheappleintomouth/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 100,
    name: "fish Catcher",
    url: "/fishcatcher/index.html",
    poster: "/fishcatcher/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 101,
    name: "Alieno Nearth",
    url: "/alienonearth/index.html",
    poster: "/alienonearth/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 102,
    name: "Ball Bouncerwall",
    url: "/ballbouncerwall/index.html",
    poster: "/ballbouncerwall/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 103,
    name: "Ballout",
    url: "/ballout/index.html",
    poster: "/ballout/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 104,
    name: "Burning Balls",
    url: "/burningballs/index.html",
    poster: "/burningballs/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 105,
    name: "Crossy Road",
    url: "/crossyroad/index.html",
    poster: "/crossyroad/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 106,
    name: "Pixelninza",
    url: "/pixelninza/index.html",
    poster: "/pixelninza/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 107,
    name: "Supercandy",
    url: "/supercandy/index.html",
    poster: "/supercandy/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 108,
    name: "Waroftank",
    url: "/waroftank/index.html",
    poster: "/waroftank/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 109,
    name: "Zombie Hunter",
    url: "/zombiehunter/index.html",
    poster: "/zombiehunter/poster.png",
    description:
      "Dashing Donut is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function AdventureGames() {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className={"flex flex-col w-full"}>
      {/* Adventure games */}
      <div className="flex flex-col w-full gap-7 mt-8">
        <h1 className="text-[24px] text-white sm:text-[28px] font-bold">
          Adventure Games
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {AdventureGame.map((game) => (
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
                  height={1000}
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
