import React from "react";
import { Text, TextInput, TextInputProps, useColorScheme, View } from "react-native";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = "",
  ...props
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <View className={`mb-4 w-full ${className}`}>
      {label && (
        <Text className="text-sm text-zinc-600 dark:text-zinc-400 mb-2 font-semibold">
          {label}
        </Text>
      )}
      <TextInput
        {...props}
        placeholderTextColor={isDark ? "#71717a" : "#a1a1aa"}
        className={`h-14 px-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border-2 ${
          error ? "border-red-500" : "border-zinc-200 dark:border-zinc-700 focus:border-primary"
        } text-zinc-900 dark:text-zinc-100 font-medium text-base`}
        style={{
          outline: "none",
        }}
      />
      {error && (
        <Text className="text-red-500 text-xs mt-1.5 font-medium">
          {error}
        </Text>
      )}
    </View>
  );
};
