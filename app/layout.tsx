import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuminisDigital — Turning Ideas Into Digital Success Stories",
  description: "We create connection that drives real world results. Turning bold ideas into interactive digital solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
