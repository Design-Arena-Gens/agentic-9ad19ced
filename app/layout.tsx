import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hello There",
  description: "A friendly greeting experience"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
