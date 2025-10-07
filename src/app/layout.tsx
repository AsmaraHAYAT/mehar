import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel Explorer",
  description: "Discover beautiful destinations around the world",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <nav className="flex justify-between items-center p-5 bg-blue-600 text-white shadow-md">
          <h1 className="text-2xl font-bold">Travel Explorer</h1>
          <div className="space-x-5">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/about" className="hover:underline">
              About
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </div>
        </nav>
        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}
