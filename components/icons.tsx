import Link from "next/link";
const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  diagonal: "M5 19 19 5M5 5h14v14",
  down: "M12 3v18m-7-7 7 7 7-7",
  chevron: "m5 9 7 7 7-7",
  close: "M5 5l14 14M19 5 5 19",
  menu: "M2 8h20M2 16h20",
  play: "M8 5.5v13l11-6.5z",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  check: "m4 12 5 5L20 6",
  expand: "M3 9V3h6m6 0h6v6m0 6v6h-6M3 15v6h6",
  reset: "M3 11a9 9 0 1 1 1.5 6M3 5v6h6",
  plant: "M2 21V4h4l1 10 7-5v5l8-5v12ZM6 17h1m5 0h1m5 0h1",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  alert: "M12 3 2 21h20ZM12 10v4m0 3v.2",
  focus: "M3 9V3h6m6 0h6v6m0 6v6h-6M3 15v6h6M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  shield: "M12 2 4 5v6c0 5 4 9.5 8 11 4-1.5 8-6 8-11V5Zm-3.5 9.5 2.5 2.5 4.5-5",
  tools: "M3 3l4 1 10 10 1.5-.5 3 3-4.5 4.5-3-3 .5-1.5L4 6ZM14 7l4-4 3 3-4 4M8 14l-5 5 2 2 5-5",
  book: "M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14",
  camera: "M3 6h4l2-3h6l2 3h4v14H3ZM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  report: "M5 3h14v18H5zM9 7h6M9 11h6m-6 4h3",
};

export function Icon({ name, size = 20, className }: { name: keyof typeof paths; size?: number; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" width={size} height={size} fill={name === "play" ? "currentColor" : "none"} aria-hidden="true">
    <path d={paths[name]} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

export function Brand() {
  return <Link className="brand" href="/" aria-label="EDITH home">
    <svg width="35" height="34" viewBox="0 0 33 32" fill="currentColor" aria-hidden="true">
      <path d="M0 0h33l-4 7H7v18h26l-4 7H0Z" /><path d="M13 12.5h20l-4 7H13Z" />
    </svg>
    EDITH
  </Link>;
}
