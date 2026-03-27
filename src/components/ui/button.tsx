import { MotiView } from "moti";
import React from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  fullWidth = false,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-primary";
      case "secondary":
        return "bg-background-element-light dark:bg-background-element-dark";
      case "outline":
        return "border border-primary bg-transparent";
      case "ghost":
        return "bg-transparent";
      default:
        return "bg-primary";
    }
  };

  const getTextColor = () => {
    if (variant === "primary") return "text-white";
    if (variant === "outline") return "text-primary";
    return "text-black dark:text-white";
  };

  return (
    <MotiView
      from={{ scale: 1 }}
      animate={{ scale: disabled ? 1 : 1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", damping: 15, stiffness: 300 }}
      className={`${fullWidth ? "w-full" : ""}`}
    >
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        className={`h-14 flex-row items-center justify-center rounded-xl px-6 ${getVariantStyles()} ${className} ${disabled ? "opacity-50" : ""} shadow-sm`}
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator
            color={variant === "primary" ? "white" : "#3b82f6"}
          />
        ) : (
          <Text className={`font-semibold text-base ${getTextColor()}`}>
            {title}
          </Text>
        )}
      </TouchableOpacity>
    </MotiView>
  );
};
