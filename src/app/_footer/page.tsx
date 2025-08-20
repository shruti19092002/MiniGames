"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MdEmail } from "react-icons/md";
import { RiFacebookFill, RiLinkedinFill } from "react-icons/ri";
import { BsInstagram } from "react-icons/bs";
import { FaTwitter, FaYoutube, FaRegCopyright } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const navData = [
    { title: "Disclaimer", href: "/disclaimer" },
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms & Condition", href: "/terms-conditions" },
  ];
  const socialLink = [
    { socialIcon: <RiFacebookFill />, ariaLabel: "facebook" },
    { socialIcon: <BsInstagram />, ariaLabel: "instagram" },
    { socialIcon: <FaTwitter />, ariaLabel: "twitter" },
    { socialIcon: <FaYoutube />, ariaLabel: "youtube" },
    { socialIcon: <RiLinkedinFill />, ariaLabel: "linkedin" },
  ];

  return (
    <footer
      id="footer"
      className={`flex flex-col h-auto w-full my-4 rounded-md gap-6 text-white p-6`}
      style={{
        background:
          "linear-gradient(105deg, rgba(0, 102, 204, 0.9) 0%, rgba(255, 127, 80, 0.9) 100%)",
        boxShadow: "0px 5px 20px rgba(0, 0, 0, 0.3)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
      }}
    >
      <div className="flex flex-col w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-8">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 text-[20px] font-semibold"
          >
            <Image
              src="/images/game-vortex-logo.png"
              width={100}
              height={100}
              alt="Vortex Play"
              className="rounded-full"
            />
          </Link>
          {/* About Us */}
          <div className="flex flex-col gap-2 items-start">
            <h2 className="text-base font-semibold text-[#ffffff]">
              About Us – Game Vortex Play
            </h2>
            <p className="text-xs text-[#eeeeee]">
              Welcome to Game Vortex Play, your ultimate destination for the
              freshest and most exciting collection of free online games.
              Whether you're a casual gamer or a hardcore enthusiast, we’ve got
              something for everyone!
            </p>
            
          </div>
          {/* Quick Links */}
          <div className="flex flex-col gap-2 items-start">
            <h2 className="text-[20px] font-semibold text-[#ffffff]">
              Quick Links
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-1 gap-2">
              {navData.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="hover:text-blue-300 hover:underline transition-transform duration-300"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
          {/* Contact */}
          <div className="flex flex-col gap-2 items-start">
            <h2 className="text-[20px] font-semibold text-[#ffffff]">
              Contact
            </h2>
            <div className="flex items-center gap-3 text-[16px] text-[#eeeeee]">
              <MdEmail className="text-orange-400" />
              contact@gamevortex.com
            </div>

            <div className="flex gap-4">
              {socialLink.map((social, index) => (
                <Link
                  key={index}
                  href="#"
                  aria-label={social.ariaLabel}
                  className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#0d7ba3] to-[#ff4500] rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:shadow-xl"
                >
                  {social.socialIcon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 items-start mt-10">
          <div className="flex items-center gap-2 text-[14px] text-[#cccccc]">
            <FaRegCopyright /> {currentYear} by GameVortex. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
