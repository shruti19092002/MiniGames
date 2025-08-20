"use client";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import Image from "next/image";

export default function Navbar() {
  const navData = [
    { title: "Mind Power", href: "/brainstrong-games" },
    { title: "Immersive World", href: "/adventure-games" },
    { title: "Online Play", href: "/multiplayer-games" },
    { title: "Top Picks", href: "/feature-games" },
    { title: "Tap Action", href: "/clicking-games" },
    { title: "Time Trials", href: "/racing-games" },
    { title: "Thrill Play", href: "/action-games" },
    { title: "Scary", href: "/horror-games" },
    { title: "Spectrum", href: "/color-games" },
  ];

  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [prevScrollY, setPrevScrollY] = useState(0);

  const hamburgerRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => setOpen(!open);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > prevScrollY && currentScrollY > 80) {
        setVisible(false); // Scrolling down, hide navbar
      } else {
        setVisible(true); // Scrolling up, show navbar
      }
      setPrevScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollY]);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav
      className={`rounded-xl z-[1000] flex flex-col w-full h-[80px] justify-center text-white transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
      style={{
        background:
          "linear-gradient(105.87deg, rgba(255, 255, 255, 0.15) 3.04%, rgba(255, 255, 255, 0) 96.05%)",
        boxShadow:
          "0px 18.26px 22.83px rgba(0, 0, 0, 0.15), 0px 0.76px 3.09px inset rgba(255, 255, 255, 0.35)",
        backdropFilter: "saturate(180%) blur(40px)",
      }}
    >
      <div className="flex w-full justify-between items-center px-5">
        <Link
          href="/"
          className="flex items-center gap-2 text-[20px] font-bold hover:scale-[1.1] transition-transform duration-200"
        >
          <Image
            className="rounded-full"
            src="/images/game-vortex-logo.png"
            width={80}
            height={80}
            alt="Logo"
          />
        </Link>

        <div className="flex items-center blog-list font-normal">
          {navData.map((tab, index) => (
            <Link
              key={`desktop-nav-${index}`}
              href={tab.href}
              target="_blank"
              className="hidden lg:flex p-3 px-2 xl:px-5 mx-1 text-xs text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
            >
              {tab.title}
            </Link>
          ))}
          <div
            className="lg:hidden ml-5 text-white cursor-pointer"
            onClick={handleOpen}
          >
            <RxHamburgerMenu size={24} />
          </div>
        </div>
      </div>

      {open && (
        <div
          ref={hamburgerRef}
          className="absolute top-[80px] left-0 w-full bg-[#222831] rounded-md shadow-lg z-[1000] py-5 transition-all duration-500 ease-in-out"
        >
          {navData.map((item, index) => (
            <Link
              key={`mobile-nav-${index}`}
              href={item.href}
              className="block text-center py-2 text-gray-200 hover:text-[#FFA500] hover:scale-[1.05] transition-transform duration-200"
              onClick={(e) => {
                e.preventDefault();
                location.href = item.href;
              }}
            >
              {item.title}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
