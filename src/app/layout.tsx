import cx from "classnames";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "./components/header/Header";
import "./globals.scss";

const INTER = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ishan Trivedi",
  description: "Ishan Trivedi's Portfolio Website",
  icons: "/logo.svg",
};

const RootLayout = ({
  children,
  intro,
  work,
  benefits,
  expertise,
  projects,
}: Readonly<{
  children: React.ReactNode;
  intro: React.ReactNode;
  work: React.ReactNode;
  benefits: React.ReactNode;
  expertise: React.ReactNode;
  projects: React.ReactNode;
}>) => {
  return (
    // Unless html sets its own overflow, browsers apply body's to the window instead,
    // and keyboard focus can then scroll the page sideways.
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <body
        className={cx(
          INTER.className,
          "flex flex-col items-center overflow-x-clip"
        )}
      >
        <div id="portfolio-content" className="contents">
          <Header />
          <div className="w-full lg4:max-w-[60%] lg2:max-w-[70%] sm:max-w-[64%] max-w-[82%] flex flex-col justify-center items-stretch">
            {intro}
            {work}
            {children}
          </div>
          <div className="w-full">
            {projects}
            {expertise}
            {benefits}
          </div>
        </div>
      </body>
    </html>
  );
};

export default RootLayout;
