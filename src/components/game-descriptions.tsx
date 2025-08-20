"use client";
import { games } from "@/components/gameData";
import Image from "next/image";
import { Key, useEffect, useState } from "react";

export default function GamePage({ id }: { id: string }) {
  const [selectedGame, setSelectedGame] = useState<any | null>(null);
  const [isGameLoaded, setIsGameLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Function to handle game selection
  const handleGameSelection = (game: any) => {
    setSelectedGame(game); // Set the new selected game
    setIsGameLoaded(false); // Reset to show the Play Game button
    setIsLoading(false);
  };

  // Function to enable fullscreen for a specific container
  const handleFullscreen = () => {
    const container = document.getElementById("fullscreen-container");
    if (container?.requestFullscreen) {
      container.requestFullscreen();
    } else {
      console.warn("Fullscreen API is not supported or container not found");
    }
  };
  
  const handlePlayGame = () => {
    setIsLoading(true); // Show loader

    // Enter fullscreen mode immediately
    handleFullscreen();

    setTimeout(() => {
      setIsGameLoaded(true); // Show the iframe after a brief delay
      setIsLoading(false); // Hide loader
    }, 1000); // Simulate loading time
  };

  useEffect(() => {
    const game = games.find((game) => game.id.toString() === id);
    setSelectedGame(game || null);
  }, [id]);

  if (!selectedGame) {
    return <p>Game not found</p>;
  }

  return (
    <div className="flex flex-col items-center p-5 mt-5">
      {/* Fullscreen Container */}
      <div
        id="fullscreen-container"
        className={`fixed top-0 left-0 w-full h-full bg-black flex flex-col items-center justify-center ${
          isGameLoaded || isLoading ? "block" : "hidden"
        }`}
      >
        {isLoading ? (
          // Loader during game loading
          <div className="flex items-center justify-center">
            <Image
              src="/loader.gif"
              alt="Loading..."
              width={100}
              height={100}
              unoptimized
              className="rounded-md"
            />
          </div>
        ) : (
          // Display game iframe after loading
          <iframe
            id="game-iframe"
            src={`/${selectedGame.url.replace(/^\//, "")}`}
            width="100%"
            height="100%"
            title="Game Frame"
            className="w-full h-full border-none"
          />
        )}
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row justify-center items-center w-full">
        <div className="flex flex-col w-full justify-center items-center">
          <div className="iframe-container mx-5 relative">
            {/* Poster Image */}
            {!isGameLoaded && !isLoading && (
              <img
                src={selectedGame.poster}
                alt="Game Poster"
                className="max-w-[350px] max-h-[350px] sm:max-w-[650px] sm:max-h-[650px] md:max-w-[750px] md:max-h-[750px] lg:max-w-[850px] lg:max-h-[850px] rounded-md"
              />
            )}
          </div>

          {/* Play Game Button */}
          <button
            onClick={handlePlayGame}
            className="mt-5 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-[180px]"
          >
            Play Game
          </button>
        </div>
      </div>

      {/* All Games Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-6 gap-6 p-0 lg:p-24 mt-5">
        {games
          .filter((game) => game.id !== selectedGame.id)
          .map((game) => (
            <div
              key={game.id}
              className="flex flex-col w-auto items-center shadow-md rounded-md cursor-pointer text-center hover:scale-105 transition-all"
              onClick={() => handleGameSelection(game)}
            >
              <Image
                src={game.poster}
                alt={game.name}
                width={50}
                height={50}
                unoptimized
                className="h-[120px] md:h-[136px] w-[136px] rounded-2xl cursor-pointer"
              />
            </div>
          ))}
      </div>
    </div>
  );
}


