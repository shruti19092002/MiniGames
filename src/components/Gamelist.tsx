"use client";
import React from "react";
import AllGames from "./all-game";
import FeatureGame from "./feature-game";
import ClickingGames from "./clicking-games";
import ActionGames from "./action-games";
import RacingGames from "./racing-games";
import MultiplayerGames from "./multiplayer-games";
import ColorGames from "./color-game";
import HorrorGames from "./horror-game";
import BrainStrongGames from "./brainstrong-games";
import AdventureGames from "./adventure-games";
import DressUpGames from "./dressup-games";
import MusicalGames from "./musical-games";
import Image from "next/image";

export default function Sidebar() {
  return (
    <div>
      <div
        className="w-full shadow-2xl shadow-gray-800 ring-1 ring-gray-300 rounded-xl"
        style={{
          background:
            "linear-gradient(105.87deg, rgba(207, 20, 20, 0.15) 3.04%, rgba(237, 233, 233, 0.96) 96.05%)",
          boxShadow:
            "0px 18.26px 22.83px rgba(148, 48, 48, 0.77), 0px 0.76px 3.09px inset rgba(65, 13, 13, 0.8)",
          backdropFilter: "saturate(180%) blur(40px)",
        }}
      >
        <Image
          src="/images/main-poster.webp"
          alt="main-poster"
          width={1000}
          height={1000}
          unoptimized
          className="rounded-xl w-full h-[580px]"
        />
      </div>

      <div className="flex w-full gap-5">
        <div className={"flex flex-col w-full mt-5"}>
          <AllGames />
          <AdventureGames />
          <FeatureGame />
          <ClickingGames />
          <ActionGames />
          <BrainStrongGames />
          <RacingGames />
          <DressUpGames />
          <MultiplayerGames />
          <MusicalGames />
          <HorrorGames />
          <ColorGames />
        </div>
      </div>
    </div>
  );
}
