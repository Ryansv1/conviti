import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredokaRegular = Fredoka({
  variable: "--regular",
  weight: "400",
});

const fredokaMedium = Fredoka({
  variable: "--medium",
  weight: "600",
});

const fredokaBold = Fredoka({
  variable: "--bold",
  weight: "700",
});

export const metadata: Metadata = {
  title: "conviti",
  description: "seus convites, sua história",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fredokaMedium.variable} ${fredokaRegular.variable} ${fredokaBold.variable} font-fredoka-regular antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
