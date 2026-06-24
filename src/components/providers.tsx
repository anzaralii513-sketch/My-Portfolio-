"use client";

import { ThemeProvider } from "next-themes";
import { Toaster }       from "@/components/ui/sonner";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorGlow }    from "@/components/ui/CursorGlow";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <LoadingScreen />
      <ScrollProgress />
      <CursorGlow />
      {children}
      <Toaster richColors position="bottom-right" />
    </ThemeProvider>
  );
}
