"use client";

import type { ComponentProps } from "react";
import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

type ToasterProps = ComponentProps<typeof Sonner>;

function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast:
            "rounded-[16px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] shadow-lg",
          description: "text-[var(--secondary-text)]",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };