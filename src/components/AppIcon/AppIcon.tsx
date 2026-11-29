import React, { useMemo } from "react";
import { ColorValue } from "react-native";
import Svg, { Path, type NumberProp, type PathProps } from "react-native-svg";
import {
  FALLBACK_ICON_NAME,
  icons,
  type IconItem,
  type IconName,
} from "./icons";

export interface AppIconProps {
  /** Icon identifier from the `icons` registry (falls back if not found). */
  name: IconName | (string & {});
  /** Overrides width and height unless `width` or `height` is explicitly set. */
  size?: number;
  width?: number;
  height?: number;
  viewBox?: string;
  color?: ColorValue;
  stroke?: string;
  fill?: string;
  strokeWidth?: NumberProp;
  strokeLinecap?: PathProps["strokeLinecap"];
  strokeLinejoin?: PathProps["strokeLinejoin"];
  testID?: string;
}

const DEFAULT_VIEWBOX = "0 0 24 24";
const DEFAULT_SIZE = 24;

function resolveIcon(name: string): IconItem {
  const matched = icons.find((item) => item.name === name);
  if (matched)
  {
    return matched;
  }

  const fallback = icons.find((item) => item.name === FALLBACK_ICON_NAME);
  if (fallback)
  {
    return fallback;
  }

  // Ultimate safety net if `FALLBACK_ICON_NAME` was removed from `icons`
  return {
    name: "emergency-fallback",
    d: "M12 8v4m0 4h.01",
    stroke: "currentColor",
    fill: "none",
    strokeWidth: 2,
  };
}

function normalizePaths(d: IconItem["d"]): readonly string[] {
  return Array.isArray(d) ? d : [d as string];
}

export const AppIcon: React.FC<AppIconProps> = ({
  name,
  size,
  width,
  height,
  viewBox,
  color,
  stroke,
  fill,
  strokeWidth,
  strokeLinecap,
  strokeLinejoin,
  testID,
}) => {
  const iconConfig = useMemo(() => resolveIcon(name), [name]);
  const paths = useMemo(() => normalizePaths(iconConfig.d), [iconConfig.d]);

  const resolvedSize = size ?? iconConfig.size ?? DEFAULT_SIZE;
  const resolvedWidth = width ?? resolvedSize;
  const resolvedHeight = height ?? resolvedSize;
  const resolvedViewBox = viewBox ?? iconConfig.viewBox ?? DEFAULT_VIEWBOX;

  const resolvedStroke = stroke ?? color ?? iconConfig.stroke;
  const resolvedFill = fill ?? iconConfig.fill ?? "none";
  const resolvedStrokeWidth = strokeWidth ?? iconConfig.strokeWidth ?? 2;
  const resolvedStrokeLinecap =
    strokeLinecap ?? iconConfig.strokeLinecap ?? "round";
  const resolvedStrokeLinejoin =
    strokeLinejoin ?? iconConfig.strokeLinejoin ?? "round";

  return (
    <Svg
      width={resolvedWidth}
      height={resolvedHeight}
      viewBox={resolvedViewBox}
      testID={testID ?? `icon-${iconConfig.name}`}
    >
      {paths.map((pathData, index) => (
        <Path
          key={`${iconConfig.name}-path-${index}`}
          d={pathData}
          stroke={resolvedStroke}
          fill={resolvedFill}
          strokeWidth={resolvedStrokeWidth}
          strokeLinecap={resolvedStrokeLinecap}
          strokeLinejoin={resolvedStrokeLinejoin}
        />
      ))}
    </Svg>
  );
};