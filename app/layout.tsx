import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Navbar from "@/components/Organisms/Navbar/Navbar";
import ScrollToTop from "@/components/Atoms/ScrollToTop";
import ChatWidget from "@/components/Atoms/ChatWidget";
import ContextProvider from "@/providers/ContextProvider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sparsh IT | Engineering What's Next",
  description:
    "UI/UX design, app development, website development and AI & intelligence, from one focused digital product studio.",
  icons: {
    icon: "/sparshlogo_short.svg",
    shortcut: "/sparshlogo_short.svg",
    apple: "/sparshlogo_short.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} antialiased`}
    >
      <body suppressHydrationWarning className="">
        <ScrollToTop />
        <ContextProvider>
          <Navbar />
          <main>
            {children}
          </main>
        </ContextProvider>
        {/* Myntics chat widget — every page except the design page. */}
        <ChatWidget />
      </body>
    </html>
  );
}
