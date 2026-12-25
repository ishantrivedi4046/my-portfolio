import type { ImageProps } from "next/image";
import { ReactNode } from "react";

export interface DetailsComponentConfig {
  videoUrl?: string;
  banner?: ImageProps["src"];
  title: string;
  desc: string;
  features: Array<string>;
  tech: Array<string>;
  confidential: boolean;
  githubLink?: string;
  liveUrl?: string;
  playStoreLink?: string;
  appStoreLink?: string;
}

export type CoverFlowSlideType = {
  backgroundGradiant: string;
  imageContainerClassNames?: string;
  zoomIconTheme?: "light" | "dark";
  summary: ReactNode;
  details: DetailsComponentConfig;
};

export type CardsSlideType = {
  backgroundGradiant: string;
  summary: ReactNode;
  details: DetailsComponentConfig;
};
