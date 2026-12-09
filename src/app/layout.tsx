import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoreChat } from "@/components/store-chat";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "EV Motors — Your next move, made electric", template: "%s — EV Motors" },
  description: "A more considered way to go electric. Discover beautifully chosen electric cars, honest advice and a better buying experience at EV Motors.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div className="announcement"><span className="announcement-dot" /> A little more freedom in every mile. <a href="/offers">Explore our welcome offers <span aria-hidden="true">→</span></a></div><SiteHeader /><main>{children}</main><SiteFooter /><StoreChat /></body></html>;
}
