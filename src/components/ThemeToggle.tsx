import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="grid place-items-center w-11 h-11 md:-mr-3 rounded-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors duration-200"
    >
      <Sun className="w-4 h-4 hidden dark:block" />
      <Moon className="w-4 h-4 block dark:hidden" />
      {/* Chosen in CSS, because the built HTML doesn't know the visitor's theme. */}
      <span className="sr-only hidden dark:block">Switch to light theme</span>
      <span className="sr-only block dark:hidden">Switch to dark theme</span>
    </motion.button>
  );
};

export default ThemeToggle;
