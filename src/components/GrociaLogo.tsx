import React from "react";
import { View, Text } from "react-native";
import Svg, { Path, Circle, Ellipse, G, Rect } from "react-native-svg";

interface GrociaLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export function GrociaLogo({ size = 150, showWordmark = true }: GrociaLogoProps) {
  return (
    <View className="items-center justify-center">
      <Svg width={size} height={size * 0.78} viewBox="0 0 200 156" fill="none">
        {/* Basket handle */}
        <Path
          d="M46 82 C46 18, 154 18, 154 82"
          stroke="#1E3F14"
          strokeWidth={11}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M46 82 C46 22, 154 22, 154 82"
          stroke="#C5B07A"
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
        />

        {/* Leafy greens background */}
        <G>
          <Ellipse cx={64} cy={70} rx={22} ry={12} rotation={-28} origin="64, 70" fill="#2D6A23" />
          <Ellipse cx={136} cy={70} rx={22} ry={12} rotation={28} origin="136, 70" fill="#2D6A23" />
          <Ellipse cx={98} cy={58} rx={18} ry={13} fill="#3F8A2F" />
          <Ellipse cx={80} cy={64} rx={15} ry={10} rotation={-18} origin="80, 64" fill="#52A33B" />
          <Ellipse cx={120} cy={64} rx={15} ry={10} rotation={18} origin="120, 64" fill="#469633" />
          {/* Cucumber / zucchini sticking left */}
          <Ellipse
            cx={48}
            cy={79}
            rx={22}
            ry={7.5}
            rotation={14}
            origin="48, 79"
            fill="#1E5C1B"
            stroke="#132F0E"
            strokeWidth={2}
          />
          <Ellipse
            cx={48}
            cy={77.5}
            rx={17}
            ry={3}
            rotation={14}
            origin="48, 77.5"
            fill="#4F9E3A"
          />
          {/* Leaf sticking right */}
          <Ellipse
            cx={152}
            cy={77}
            rx={20}
            ry={7}
            rotation={-15}
            origin="152, 77"
            fill="#2E7524"
            stroke="#132F0E"
            strokeWidth={2}
          />
        </G>

        {/* Vegetables inside basket */}
        <G>
          {/* Garlic / onion */}
          <Circle cx={74} cy={76} r={10.5} fill="#F2EFE6" stroke="#1E3F14" strokeWidth={2.5} />
          <Path d="M74 66 C71 71, 71 81, 74 86" stroke="#CFCAB8" strokeWidth={1.5} />
          {/* Tomato left */}
          <Circle cx={94} cy={78} r={12.5} fill="#D93829" stroke="#1E3F14" strokeWidth={2.5} />
          <Circle cx={90} cy={73} r={3} fill="#F78E82" opacity={0.85} />
          {/* Tomato center-right */}
          <Circle cx={112} cy={77} r={11.5} fill="#B8241C" stroke="#1E3F14" strokeWidth={2.5} />
          {/* Carrots / bell pepper */}
          <Path
            d="M116 86 C116 68, 134 65, 138 77 C140 84, 134 89, 124 89 Z"
            fill="#F47C20"
            stroke="#1E3F14"
            strokeWidth={2.5}
          />
          <Path
            d="M126 70 C128 75, 128 83, 126 88"
            stroke="#D65A10"
            strokeWidth={2}
          />
          <Circle cx={104} cy={66} r={6} fill="#F6A22E" stroke="#1E3F14" strokeWidth={2} />
        </G>

        {/* Basket rim */}
        <Rect
          x={38}
          y={82}
          width={124}
          height={12}
          rx={6}
          fill="#D7C389"
          stroke="#1E3F14"
          strokeWidth={3}
        />

        {/* Basket body */}
        <Path
          d="M44 94 L156 94 L145 140 C144 144, 140 147, 135 147 L65 147 C60 147, 56 144, 55 140 Z"
          fill="#DFCA91"
          stroke="#1E3F14"
          strokeWidth={3.5}
        />
        {/* Left half dark shaded woven side matching reference */}
        <Path
          d="M44 94 L100 94 L100 147 L65 147 C60 147, 56 144, 55 140 Z"
          fill="#26541D"
        />

        {/* Weave horizontal lines */}
        <Path d="M47 107 L153 107" stroke="#1E3F14" strokeWidth={2.6} />
        <Path d="M50 120 L150 120" stroke="#1E3F14" strokeWidth={2.6} />
        <Path d="M53 133 L147 133" stroke="#1E3F14" strokeWidth={2.6} />

        {/* Weave vertical dashes */}
        <Path
          d="M66 94 L66 107 M86 94 L86 107 M114 94 L114 107 M134 94 L134 107"
          stroke="#1E3F14"
          strokeWidth={2.4}
        />
        <Path
          d="M58 107 L58 120 M76 107 L76 120 M96 107 L96 120 M106 107 L106 120 M124 107 L124 120 M142 107 L142 120"
          stroke="#1E3F14"
          strokeWidth={2.4}
        />
        <Path
          d="M68 120 L68 133 M86 120 L86 133 M114 120 L114 133 M132 120 L132 133"
          stroke="#1E3F14"
          strokeWidth={2.4}
        />
        <Path
          d="M78 133 L78 147 M98 133 L98 147 M122 133 L122 147"
          stroke="#1E3F14"
          strokeWidth={2.4}
        />
        {/* Re-stroke outer rim */}
        <Path
          d="M44 94 L156 94 L145 140 C144 144, 140 147, 135 147 L65 147 C60 147, 56 144, 55 140 Z"
          stroke="#1E3F14"
          strokeWidth={3.5}
          fill="none"
        />
      </Svg>
      {showWordmark && (
        <Text
          className="mt-2 font-extrabold tracking-[5px] text-[#224B12]"
          style={{ fontSize: size * 0.2 }}
        >
          GROCIA
        </Text>
      )}
    </View>
  );
}
