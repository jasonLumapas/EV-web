import type { SVGProps } from "react";

type IconName = "arrow" | "arrowUpRight" | "bolt" | "check" | "chevron" | "heart" | "menu" | "pin" | "plug" | "search" | "spark" | "steering" | "x";

const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M4.5 12h15m-6-6 6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M7 7h10v10" />,
  bolt: <path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  plug: <><path d="m9 12 1.5-1.5M14 7V3M8 7V3M7 7h8v3a4 4 0 0 1-8 0V7Zm4 7v7" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
  steering: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.3" /><path d="m3.6 9.5 6.5 2.1m10.3-2.1-6.5 2.1M12 14.3v6.5" /></>,
  x: <path d="m18 6-12 12M6 6l12 12" />,
};

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>;
}
