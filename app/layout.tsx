import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { ThemeWatcher } from "@/components/ThemeToggle";
import { themeInitScript } from "@/lib/theme-script";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: {
    default: "Амьсгал — йог, бясалгал",
    template: "%s | Амьсгал",
  },
  description:
    "Йог, бясалгал, эрүүл мэнд. Тогтмол дасгалаар тайван, тэнцвэртэй амьдрал.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${montserrat.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-page text-ink antialiased">
        <ThemeWatcher />
        {children}
      </body>
    </html>
  );
}
