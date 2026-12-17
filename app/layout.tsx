import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/providers/Providers";
import { displayFont, uiFont } from "@/fonts";
import Navbar from "@/components/layout/Navbar";


export const metadata: Metadata = {
  title: "Parlo — Real-time Chat",
  description: "Fast, thoughtful real-time conversations powered by Supabase.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${uiFont.variable} h-full antialiased`}
      suppressHydrationWarning
    >

      <body className="min-h-full flex flex-col">
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
