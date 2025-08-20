"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { MdClose } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import Image from "next/image";

export default function Sidebar({isOpen, toggleSidebar}: {isOpen: boolean; toggleSidebar: () => void}) {
  const navData = [
    { title: "Mind Masters", href: "/brainstrong-games" },
    { title: "Squad Showdown", href: "/multiplayer-games" },
    { title: "Game Spotlights", href: "/feature-games" },
    { title: "Tap Titans", href: "/clicking-games" },
    { title: "Adrenaline Racers", href: "/racing-games" },
    { title: "Energy Burst", href: "/action-games" },
    { title: "Nightmares", href: "/horror-games" },
    { title: "Chromatic Adventures", href: "/color-games" },
  ];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"; // Prevent scrolling when sidebar is open
    } else {
      document.body.style.overflow = "auto"; // Re-enable scrolling
    }
  }, [isOpen]);

  return (
    <div className="relative z-[1000]">
      {/* Hamburger Button */}
      <div
        className="absolute top-2 left-14 lg:hidden z-50 cursor-pointer text-white"
        onClick={toggleSidebar}
      >
        {isOpen ? "" : <RxHamburgerMenu size={28} />}
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 w-[250px] h-full bg-transparent text-white transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } z-[1000] lg:translate-x-0`}
      >
        {/* Close Button (visible on tablet/mobile screens) */}
        <div className="lg:hidden flex justify-start p-3">
          <MdClose
            size={28}
            className="cursor-pointer text-white"
            onClick={toggleSidebar}
          />
        </div>

        {/* Static Section */}
        <div className="flex flex-col items-center py-5">
          <Link href="/" className="flex items-center gap-3">
            <Image
              className="rounded-full"
              src="/images/game-vortex-logo.png"
              width={150}
              height={150}
              alt="Logo"
            />
          </Link>
        </div>

        {/* Scrollable Section */}
        <div className="mt-5 overflow-y-auto h-[calc(100vh-80px)]">
          <nav className="flex flex-col space-y-3">
            {navData.map((tab, index) => (
              <Link
                key={`sidebar-nav-${index}`}
                href={tab.href}
                className="px-5 py-3 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-[#FFA500] transition-colors duration-200"
                onClick={toggleSidebar} // Close sidebar on link click
              >
                {tab.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Overlay for mobile view */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[900] lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
}
