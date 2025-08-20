"use client"
import React, { useEffect, useState } from "react";
import ColorGames from "@/components/color-game";

const BrainStrongGamesLayout = () => {
  const [id, setId] = useState<string | null>(null);
  
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const gameIdFromUrl = queryParams.get("id");
    console.log("GameID :: ", gameIdFromUrl);
    if (gameIdFromUrl) {
        setId(gameIdFromUrl);
      }
    }, []);
  return (
    <>
      <div className="flex w-full my-14">
        <ColorGames id={id}/>
      </div>
    </>
  );
};
export default BrainStrongGamesLayout;
