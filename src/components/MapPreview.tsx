import React from "react";
import { View } from "react-native";
import Svg, { Rect, Path, Circle, Line } from "react-native-svg";

interface MapPreviewProps {
  height?: number;
  compact?: boolean;
}

export function MapPreview({ height = 140, compact = false }: MapPreviewProps) {
  return (
    <View
      className="w-full overflow-hidden rounded-2xl border border-[#E6ECE3] bg-[#F2F6EE]"
      style={{ height }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice">
        {/* Background parks */}
        <Rect x={0} y={0} width={320} height={140} fill="#F4F6F1" />
        <Path d="M18 10 L96 14 L84 68 L10 56 Z" fill="#DCF0D3" />
        <Path d="M210 18 L308 8 L294 84 L196 72 Z" fill="#D5ECCB" />
        <Path d="M108 92 L205 88 L215 138 L94 138 Z" fill="#E1F2DA" />

        {/* Roads */}
        <Line x1={0} y1={46} x2={320} y2={58} stroke="#FFFFFF" strokeWidth={10} />
        <Line x1={0} y1={98} x2={320} y2={84} stroke="#FFFFFF" strokeWidth={8} />
        <Line x1={115} y1={0} x2={98} y2={140} stroke="#FFFFFF" strokeWidth={10} />
        <Line x1={226} y1={0} x2={242} y2={140} stroke="#FFFFFF" strokeWidth={8} />
        <Line x1={40} y1={0} x2={160} y2={140} stroke="#FFFFFF" strokeWidth={5} />

        {/* Route line */}
        <Path
          d="M110 16 L104 56 L154 78 L96 112"
          stroke="#EF4444"
          strokeWidth={compact ? 3 : 3.5}
          strokeDasharray="6 4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Origin dot */}
        <Circle cx={110} cy={18} r={6} fill="#2E6319" stroke="#FFFFFF" strokeWidth={2.5} />

        {/* Destination pulsing pin */}
        <Circle cx={96} cy={112} r={18} fill="#EF4444" opacity={0.18} />
        <Circle cx={96} cy={112} r={10} fill="#EF4444" opacity={0.32} />
        <Circle cx={96} cy={112} r={6.5} fill="#EF4444" stroke="#FFFFFF" strokeWidth={2.5} />
      </Svg>
    </View>
  );
}
