"use client";
import GamePage from "@/components/game-descriptions";
import { useEffect, useState } from "react";

const Page = () => {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const gameIdFromUrl = queryParams.get("id");
    console.log("GameID :: ", gameIdFromUrl);
    if (gameIdFromUrl) {
        setId(gameIdFromUrl);
      }
    }, []);

  return <div>{id ? <GamePage id={id} /> : <p>Loading...</p>}</div>;
};

export default Page;
