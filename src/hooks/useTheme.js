import { useTheme as useThemeContext } from "@/components/ui/ThemeProvider";

export function useTheme() {
  return useThemeContext();
}
