"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

interface Game {
  id: number | string;
  name: string;
  url: string;
  poster: string;
  description: string;
}
const AllGame: Game[] = [
  {
    id: 1,
    name: "2048-Master",
    url: "2048-master/index.html",
    poster: "/2048-master/meta/01.png",
    description: "Join the numbers and get to the 2048 tile!",
  },
  {
    id: 2,
    name: "Adventurous Boy Run",
    url: "Adventurous-Boy-Run/index.html",
    poster: "/Adventurous-Boy-Run/images/cowyruun.webp",
    description:
      "An action-packed endless runner game where players take on the role of a daring young adventurer exploring.",
  },
  {
    id: 3,
    name: "Bottle Climbing",
    url: "bottleclimbing/index.html",
    poster: "/bottleclimbing/bottle-climbing.webp",
    description:
      "Bottle Climbing is an exciting vertical adventure game where players navigate a bottle up challenging obstacles. Bottle Garbage is an engaging, eco-conscious game designed to teach players about proper waste disposal and recycling. In the game, players encounter different types of waste, including bottles, paper, plastic, and organic trash. The objective is to sort these items into the correct bins before time runs out.",
  },
  {
    id: 4,
    name: "Bottle Garbage",
    url: "bottlegarbage/index.html",
    poster: "/bottlegarbage/bottel-garbage.webp",
    description:
      "Bottle Garbage is a fun, eco-themed game where players sort and dispose of waste into correct bins.",
  },
  {
    id: 5,
    name: "Car Breaker",
    url: "carbreaker/index.html",
    poster: "/carbreaker/images/car-breacker.png",
    description:
      "Car Breaker is an action-packed game where players destroy cars to earn points and upgrades.",
  },
  {
    id: 6,
    name: "Fill the dot",
    url: "fillthedot/index.html",
    poster: "/fillthedot/fill-the-dot...png",
    description:
      "Play Fill the Dot, a compelling dot challenge game, to exercise your brain and reflexes while putting your timing to test",
  },
  {
    id: 7,
    name: "Happy Mood",
    url: "happymood/index.html",
    poster: "/happymood/happy-mood.png",
    description:
      "With this captivating smiley game, immerse yourself in a world of happiness and positivity. Your key to creating the ideal mood-making experience is Happy Mood.",
  },
  {
    id: 8,
    name: "Flying Triangle",
    url: "flyingtriangle/index.html",
    poster: "/flyingtriangle/flying-triangle.png",
    description:
      "FlyingTriangle is a fast-paced game where players navigate a triangle through challenging obstacles.",
  },



  {
    id: 9,
    name: "Ice Match",
    url: "icymatch/index.html",
    poster: "/icymatch/ice-match.png",
    description:
      "Slide and match ice gems in a fun puzzle game with frosty twists!",
  },
  {
    id: 10,
    name: "lemon juicer",
    url: "lemonjuicer/index.html",
    poster: "/lemonjuicer/lemonjuicer.png",
    description:
      "it's greatest juice game that will quench your desire for challenge, go on a cool trip! You assume the role of a competent lemon juicer in this intriguing game.",
  },
  {
    id: 11,
    name: "Stress Releasing Dots",
    url: "stressreleasingdots/index.html",
    poster: "/stressreleasingdots/stressreleasingdots....png",
    description:
      "Play the ultimate 2023 dot game tension Releasing Dots to relax and unwind while melting away your tension. Enter the realm of dots gaming, where calm meets simplicity. ",
  },
  {
    id: 12,
    name: "Mr Ping Jumping joy",
    url: "mrpingjumpingjoy/index.html",
    poster: "/mrpingjumpingjoy/ping-jumping.png",
    description:
      "With Mr. Ping Jumping Joy, the ultimate jump game that will make your gaming experience full of enjoyment and excitement",
  },

  {
    id: 13,
    name: "Noob vs Pro",
    url: "noobvspro/index.html",
    poster: "/noobvspro/noob-pro.webp",
    description:
      "Play our Noob vs. Pro battle to take on the ultimate gaming challenge!",
  },
  {
    id: 14,
    name: "Rolling Cube Adventures",
    url: "rollingcubeadvantures/index.html",
    poster: "/rollingcubeadvantures/roling-cube-adventures.png",
    description:
      "Embark on an exhilarating journey with the Rolling Cube Adventure game!",
  },

  {
    id: 15,
    name: "Running Ninja",
    url: "runningninja/index.html",
    poster: "/runningninja/running-ninja.webp",
    description:
      "Running Ninja is an exciting and fast-paced mobile game that puts players in control of a ninja, challenging them to run and jump through a variety of levels and obstacles.",
  },
  {
    id: 16,
    name: "Square Escape",
    url: "squareescape/index.html",
    poster: "/squareescape/squareescape.png",
    description:
      "The ultimate escape challenge game that will capture your attention and put your problem-solving abilities to the test, set out on a fascinating adventure!",
  },
  {
    id: 17,
    name: "star Falles Escape",
    url: "starfallescape/index.html",
    poster: "/starfallescape/starfallescape.png",
    description:
      "The top website for star-falling games, invites you to set out on a cosmic voyage. Get lost in a fascinating realm where stars fall in a breathtaking show.",
  },
  {
    id: 18,
    name: "Tennis Ball Arcade",
    url: "/tennisballarcade/index.html",
    poster: "/tennisballarcade/tennis-ball-arcade.png",
    description:
      "The ultimate tennis arcade game that promises tons of action game play hours, is sure to bring you the fast-paced world of excitement. ",
  },
  {
    id: 19,
    name: "Tower Balancer",
    url: "/towerbalancer/index.html",
    poster: "/towerbalancer/tower-balancer.png",
    description:
      "Brace yourself for the most anticipated tower-building game of the year, Tower Balancer, and go on an amazing quest filled with fun and suspense of shooting and constructing.",
  },
  //missing coin poster
  {
    id: 20,
    name: "Coin snake",
    url: "/coinsnake/index.html",
    poster: "/coinsnake/poster.png",
    description:
      " Snake collects coin from place and get lengthy. It is quite different than google snake game. It is similar to Nokia snake game. but difference is that here is only colored snake game. ",
  },
  {
    id: 21,
    name: "Angry Bubble",
    url: "/angrybubble/index.html",
    poster: "/angrybubble/angry-bubble.png",
    description:
      "Angry Bubble game on ZenGgames is very popular and trending game of the year. play balloon shoot game online and get leader place in leader board ON balloon shoot game.",
  },
  {
    id: 22,
    name: "Animal and Star",
    url: "/animalandstar/index.html",
    poster: "/animalandstar/animals-star.png",
    description:
      "Animal and star kid's game. play online game on ZenGgames free.",
  },
    //missing Collect poster
  {
    id: 23,
    name: "Collect the same Balls",
    url: "/collectthesameballs/index.html",
    poster: "/collectthesameballs/poster.png",
    description:
      " Free ball game to play on online platform is very exciting to gain joy. It is ranked game in popularity.  This game has no download option. ",
  },
  {
    id: 24,
    name: "Golf Post",
    url: "/golfpost/index.html",
    poster: "/golfpost/golf-post.png",
    description:
      "Play Golf Strokes game on ZenGgames and Just set ball on right direction to send it in golf post. Play Golf on ZenGgames online.",
  },
  {
    id: 25,
    name: "Perfect pool shot",
    url: "/perfectpoolshot/index.html",
    poster: "/perfectpoolshot/poster.png",
    description:
      "Perfect Pool Shot is entertaining game for all user who gets bored. Spend your leisure time in play rolling ball game on ZenGgames online. ",
  },
  {
    id: 26,
    name: "Pot filler",
    url: "/potfiller/index.html",
    poster: "/potfiller/poster.png",
    description:
      "Introducing the ultimate convenience in culinary innovation - the Pot Filler. Elevate your cooking experience with this elegant and practical addition to your kitchen.",
  },
  {
    id: 27,
    name: "Balloonpop",
    url: "/balloonpop/index.html",
    poster: "/balloonpop/balloon-pop.png",
    description:
      "In this game, you have a limited number of moves to pop every balloon by creating a domino effect.",
  },
  {
    id: 28,
    name: "Arrow Patching",
    url: "/arrowpatching/index.html",
    poster: "/arrowpatching/Arrowpatching.png",
    description:
      "Arrow Patching is a puzzle game where players connect arrows to complete challenging patterns.",
  },
  {
    id: 29,
    name: "Herobox jumping",
    url: "/heroboxjumping/index.html",
    poster: "/heroboxjumping/heroboxjumping.png",
    description:
      "HeroBoxJumping is an exciting game where players control a hero jumping through challenging obstacles.",
  },
];

const gradients = [
  "from-red-500 to-pink-500", // Gradient for Game 1
  "from-blue-500 to-green-500", // Gradient for Game 2
  "from-purple-500 to-indigo-500", // Gradient for Game 3
  "from-yellow-500 to-orange-500", // Gradient for Game 4
];

export default function AllGames() {
  const handleClick = (game: Game) => {
    window.location.href = `/games?id=${game.id}`;
  };
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-col w-full gap-7">
        <h1 className="text-[24px] sm:text-[28px] font-bold text-white">
          Games
        </h1>
        <div className="game-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8 gap-6">
          {AllGame.map((game) => (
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
