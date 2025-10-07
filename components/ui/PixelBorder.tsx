// PixelBorder.tsx
import React from "react";
import { G, Rect, Svg } from "react-native-svg";

type Props = {
  width?: number; // ширина рамки
  height?: number;
  px?: number; // размер «пикселя» (толщина)
  color?: string; // цвет бордера
  bg?: string; // цвет фона внутри (опционально)
  position?: "left" | "right"; // позиционирование
};

export default function PixelBorder({
  width = 320,
  height = 110,
  px = 4,
  color = "#000000",
  bg,
  position = "left",
}: Props) {
  const W = width;
  const H = height;
  const p = px;

  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>
      {bg && (
        <Rect
          x={p}
          y={p}
          width={W - p * 2}
          height={H - p * 2}
          fill={bg}
        />
      )}

      {position === "left" && (
        <G fill={color}>
          <Rect x={p} y={p} width={p} height={p} />
          <Rect x={W - p * 2} y={H - p * 2} width={p} height={p} />
          <Rect x={p * 2} y={0} width={W - p * 2} height={p} />
          <Rect x={W - p} y={p} width={p} height={H - p * 3} />
          <Rect x={0} y={p * 2} width={p} height={H - p * 2} />
          <Rect x={p} y={H - p} width={W - p * 3} height={p} />
        </G>
      )}

      {position === "right" && (
        <G fill={color}>
          <Rect x={W - p * 2} y={p} width={p} height={p} />
          <Rect x={p} y={H - p * 2} width={p} height={p} />
          <Rect x={p} y={0} width={W - p * 3} height={p} />
          <Rect x={0} y={0} width={p} height={H - p * 2} />
          <Rect x={W - p} y={p * 2} width={p} height={H - p * 2} />
          <Rect x={p * 2} y={H - p} width={W - p * 3} height={p} />
        </G>
      )}
    </Svg>
  );
}
