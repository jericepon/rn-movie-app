import type { NumberProp, PathProps } from "react-native-svg";

// Allows either a single path string or an array of path strings
export type IconPathData = string | readonly string[];

export interface IconItem {
  readonly name: string;
  readonly d: IconPathData;
  readonly stroke?: string;
  readonly fill?: string;
  readonly strokeWidth?: NumberProp;
  readonly strokeLinecap?: PathProps["strokeLinecap"];
  readonly strokeLinejoin?: PathProps["strokeLinejoin"];
  readonly viewBox?: string;
  readonly size?: number;
}

export const FALLBACK_ICON_NAME = "fallback" as const;

export const icons = [
  {
    name: "home",
    d: "M12 18v-3M10.07 2.82 3.14 8.37c-.78.62-1.28 1.93-1.11 2.91l1.33 7.96c.24 1.42 1.6 2.57 3.04 2.57h11.2c1.43 0 2.8-1.16 3.04-2.57l1.33-7.96c.16-.98-.34-2.29-1.11-2.91l-6.93-5.54c-1.07-.86-2.8-.86-3.86-.01",
    stroke: "white",
    fill: "none",
    strokeWidth: 2,
  },
  {
    name: "search",
    d: "M11.5 21a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19M22 22l-2-2",
    stroke: "white",
    fill: "none",
    strokeWidth: 2,
  },
  {
    name: "saved",
    d: [
      "M12.89 5.88H5.11A3.12 3.12 0 0 0 2 8.99v11.36c0 1.45 1.04 2.07 2.31 1.36l3.93-2.19c.42-.23 1.1-.23 1.51 0l3.93 2.19c1.27.71 2.31.09 2.31-1.36V8.99a3.105 3.105 0 0 0-3.1-3.11",
      "M16 8.99v11.36c0 1.45-1.04 2.06-2.31 1.36l-3.93-2.19c-.42-.23-1.1-.23-1.52 0l-3.93 2.19c-1.27.7-2.31.09-2.31-1.36V8.99c0-1.71 1.4-3.11 3.11-3.11h7.78c1.71 0 3.11 1.4 3.11 3.11",
      "M22 5.11v11.36c0 1.45-1.04 2.06-2.31 1.36L16 15.77V8.99c0-1.71-1.4-3.11-3.11-3.11H8v-.77C8 3.4 9.4 2 11.11 2h7.78C20.6 2 22 3.4 22 5.11"
    ],
    stroke: "white",
    fill: "none",
    strokeWidth: 2,
  },
  {
    name: "profile",
    d: "M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10M20.59 22c0-3.87-3.85-7-8.59-7s-8.59 3.13-8.59 7",
    stroke: "white",
    fill: "none",
    strokeWidth: 2,
  },
  // Dedicated fallback icon
  {
    name: FALLBACK_ICON_NAME,
    d: "M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    stroke: "white",
    fill: "none",
    strokeWidth: 2,
  },
] as const satisfies readonly IconItem[];

// Exported icon item type for consumers & component props
export type RegisteredIconItem = (typeof icons)[number];
export type IconName = RegisteredIconItem["name"];