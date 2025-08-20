import GameList from "@/components/Gamelist";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const keywordsArray = [
    "online games",
    "play games without downloading",
    "free online gaming",
    "browser games",
    "instant play games",
    "GameVortex",
    "web games",
    "no download games",
    "online arcade",
    "free to play games",
    "gaming website",
    "play games instantly",
    "games on web",
    "quick online gaming",
    "multiplayer browser games",
    "fun games to play online",
    "free browser games",
    "game instantly online",
    "online game hub",
    "best web browser games",
    "easy gaming without download",
  ];

  const title =
    "GameVortex | Dive into Instant Fun with No Downloads Required!";
  const description =
    "Explore GameVortex: your ultimate destination for fun, free online games. Enjoy a vast collection of exciting games anytime, anywhere—no downloads needed!";
  const keywords = keywordsArray.toString();
  return {
    title,
    description,
    keywords,
    openGraph: {
      url: process.env.NEXT_PUBLIC_SITE_URL,
      type: "website",
      title,
      description,
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SITE_URL}/images/logo.jpeg`,
        },
      ],
    },
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL}`,
    },
  };
}

export default async function Home() {
  return (
    <main className="flex w-full flex-col flex-wrap gap-24 my-10">
      <GameList />
    </main>
  );
}
