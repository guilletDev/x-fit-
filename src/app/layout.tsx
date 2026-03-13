import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "X-Fit | Entrená más fuerte",
  description:
    "Gimnasio de musculación con equipamiento profesional y un ambiente pensado para entrenar al máximo nivel de exigencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} antialiased bg-brand-black text-white font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
