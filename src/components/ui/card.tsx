import { MotiView } from "moti";
import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  delay?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  animate = true,
  delay = 0,
}) => {
  return (
    <MotiView
      from={animate ? { opacity: 0, translateY: 10 } : {}}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: "timing", duration: 400, delay }}
      className={`bg-white dark:bg-zinc-900 rounded-2xl p-5 shadow-md shadow-zinc-200/50 dark:shadow-black/20 border border-zinc-100 dark:border-zinc-800 ${className}`}
    >
      {children}
    </MotiView>
  );
};
