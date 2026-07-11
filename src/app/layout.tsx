import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import { BottomNavigation } from "@/components/shared/BottomNavigation";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "MeetNow — Descubrí actividades, conocé tu comunidad",
  description:
    "MeetNow ayuda a las personas a encontrar experiencias reales con gente cerca tuyo a través de actividades compartidas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} min-h-screen antialiased`}>
        <Providers>
          <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col pb-28">
            <main className="flex-1">{children}</main>
          </div>
          <BottomNavigation />
        </Providers>
      </body>
    </html>
  );
}
