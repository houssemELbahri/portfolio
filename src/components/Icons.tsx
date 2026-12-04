import {
  SiAndroidstudio,
  SiExpo,
  SiFirebase,
  SiJavascript,
  SiMobx,
  SiReact,
  SiRedux,
  SiSqlite,
  SiTypescript,
  SiXcode,
  SiGit,
} from "react-icons/si";
import { FaGithub, FaLinkedinIn, FaXTwitter, FaPersonSwimming, FaNpm, FaApple, FaGooglePlay } from "react-icons/fa6";
import { IoFootballOutline, IoGameControllerOutline } from "react-icons/io5";
import { LuCode } from "react-icons/lu";
import type { IconType } from "react-icons";

import type { TechIcon } from "@/data/tech";
import type { SocialIcon } from "@/data/site";

export const TECH_ICONS: Record<TechIcon, IconType> = {
  react: SiReact,
  javascript: SiJavascript,
  typescript: SiTypescript,
  redux: SiRedux,
  mobx: SiMobx,
  git: SiGit,
  androidstudio: SiAndroidstudio,
  xcode: SiXcode,
  firebase: SiFirebase,
  sqlite: SiSqlite,
  expo: SiExpo,
};

export const SOCIAL_ICONS: Record<SocialIcon, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
};

export const ACTIVITY_ICONS: Record<string, IconType> = {
  football: IoFootballOutline,
  games: IoGameControllerOutline,
  swimming: FaPersonSwimming,
  code: LuCode,
};

export const LINK_ICONS = {
  appStore: { icon: FaApple, label: "App Store" },
  googlePlay: { icon: FaGooglePlay, label: "Google Play" },
  npm: { icon: FaNpm, label: "npm" },
  github: { icon: FaGithub, label: "GitHub" },
} as const;
