import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar"; // ✅ Safe import

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "My Movies App",
  description: "Movie search app using OMDb API",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-jetbrains-mono)" }}
      >
        <NavBar />
        {children}
      </body>
    </html>
  );
}

