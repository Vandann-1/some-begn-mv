import type { Metadata } from "next";
import "./globals.css";
import { ExperienceProvider } from "@/context/ExperienceContext";
import { BookNavigation } from "@/components/navigation/BookNavigation";
import { FloatingPetals } from "@/components/animations/FloatingPetals";
import { EnchantedBackdrop } from "@/components/animations/EnchantedBackdrop";

export const metadata: Metadata = {
  title: "Muskaan, 2 Years, 1000 Feelings, One Story | By Vandan",
  description:
    "An interactive digital love universe, keepsake letters, memories, and 1001 reasons dedicated to Muskaan on December 18, 2026, created by Vandan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen text-[#4B1424] antialiased selection:bg-[#E79AAE]/40 selection:text-[#4B1424]">
        <ExperienceProvider>
          <EnchantedBackdrop />
          <FloatingPetals intensity="subtle" />
          <BookNavigation />
          <div className="relative z-20">{children}</div>
        </ExperienceProvider>
      </body>
    </html>
  );
}
