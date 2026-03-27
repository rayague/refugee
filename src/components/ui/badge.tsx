import React from "react";
import { Text, View } from "react-native";

interface BadgeProps {
  label: string;
  variant?: "success" | "warning" | "error" | "info" | "neutral";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "neutral",
  className = "",
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600";
      case "warning":
        return "bg-amber-50 dark:bg-amber-950/30 text-amber-600";
      case "error":
        return "bg-rose-50 dark:bg-rose-950/30 text-rose-600";
      case "info":
        return "bg-blue-50 dark:bg-blue-950/30 text-blue-600";
      default:
        return "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400";
    }
  };

  return (
    <View
      className={`px-2.5 py-0.5 rounded-full ${getVariantStyles().split(" ")[0]} ${className}`}
    >
      <Text
        className={`text-[12px] font-semibold ${getVariantStyles().split(" ").slice(1).join(" ")}`}
      >
        {label}
      </Text>
    </View>
  );
};
