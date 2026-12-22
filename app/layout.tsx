import type { ReactNode } from "react";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import ClientThemeHandler from "@/components/client-theme-handler"; // Nuevo componente cliente
import MotionProvider from "@/components/motion-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display" });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`dark ${inter.variable} ${syne.variable}`}>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <ClientThemeHandler />
          <MotionProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
