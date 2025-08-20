"use client";
import { Montserrat } from "next/font/google";
import "@/styles/globals.css";
import Footer from "./_footer/page";
import Sidebar from "./_header/Sidebar";
import { useState } from "react";
import Header from "./_header/page";
import Script from 'next/script';


const inter = Montserrat({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [open, setOpen] = useState(false);
  const toggleSidebar = () => {
    setOpen((prev) => !prev);
  };
  return (
    // <html lang="en" suppressHydrationWarning>
    //   <head></head>
    //   <body
    //     className={`${inter.className} flex w-full mx-auto min-h-dvh relative overflow-hidden`}
    //     suppressHydrationWarning={true}
    //   >
    //     <Header/>
    //     {/* Sidebar */}
    //     {/* <Sidebar isOpen={open} toggleSidebar={toggleSidebar} /> */}
    //     {/* Main Content */}
    //     <div className={`flex flex-col flex-1 ${open ? "pl-[250px]" : "pl-0 "} lg:pl-[250px] overflow-y-auto transition-all duration-300`}>
    //       <div className="flex flex-col w-full flex-1">{children}</div>
    //       <Footer />
    //     </div>
    //   </body>
    // </html>

    <html lang={"en"} suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7596595002659527"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${inter.className} flex w-full max-w-[1540px] mx-auto min-h-dvh overflow-auto px-0 sm:px-28`}
        suppressHydrationWarning={true}
      >
        <div className="flex flex-col w-full px-3 sm:px-5">
          <Header />
          <div className="flex flex-col w-full flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
