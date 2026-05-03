import AboutIcon from "@/components/icons/navigation/about-icon";
import ArticleIcon from "@/components/icons/navigation/article-icon";
import CarTagIcon from "@/components/icons/navigation/car-tag-icon";
import ForumIcon from "@/components/icons/navigation/forum-icon";
import { ComponentType } from "react";

export const SITE_NAME = "Tachyon Motors";
export const SITE_DESCRIPTION = "Expert Motorcycle Consulting in Performance, Reliability, and Design";
export const SITE_URL = "https://www.tachyonmotors.com";
export const SITE_AUTHOR = "Tachyon Motors";
export const SITE_KEYWORDS = ["Motorcycle Consulting", "Performance", "Reliability", "Design", "Tachyon Motors"];
export const CONTACT_EMAIL = "info@tachyonmotors.com";
export const NAVIGATION_LINKS: { name: string; href: string }[] = [
  { name: "Forum", href: "/forum" },
  { name: "Cars & Motorcycles", href: "/products/vehicles" },
  { name: "Articles", href: "/articles" },
  { name: "About", href: "/about" },
];

export const ADMIN_NAVIGATION_LINKS: Record<string, { name: string; href: string, icon: ComponentType<any>; }[]> = {
  admin: [
    { name: "Forum", href: "forum", icon: ForumIcon },
    { name: "Products", href: "products", icon: CarTagIcon },
    { name: "Articles", href: "articles", icon: ArticleIcon },
    { name: "About", href: "about", icon: AboutIcon },
  ],
  something: [
      { name: "Forum", href: "forum", icon: ForumIcon },
      { name: "Products", href: "products", icon: CarTagIcon },
      { name: "Articles", href: "articles", icon: ArticleIcon },
      { name: "About", href: "about", icon: AboutIcon },
  ]
};
export const VIDEO_SRCS = [
  '/assets/videos/toyota.mp4',
  '/assets/videos/hyundai.mp4',
  '/assets/videos/honda.mp4',
  '/assets/videos/volkswagen.mp4',
  '/assets/videos/commute.mp4',
  '/assets/videos/yamaha.mp4',
  '/assets/videos/honda-motorcycle.mp4',
  '/assets/videos/motorcycle-wheel.mp4',
  '/assets/videos/suzuki.mp4',
]