"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting until mounted on the client
  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <Button
      variant="outline"
      size="icon-sm"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {!mounted ? (
        <span className="size-3.5" />
      ) : resolvedTheme === "dark" ? (
        <Sun className="size-3.5 text-amber-500 transition-all duration-300 hover:rotate-45" />
      ) : (
        <Moon className="size-3.5 text-indigo-600 dark:text-indigo-400 transition-all duration-300 hover:-rotate-12" />
      )}
    </Button>
  );
}

export default ThemeToggle;
