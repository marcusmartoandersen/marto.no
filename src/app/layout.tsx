import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Marcus Marto Andersen — Web & Graphic Designer",
  description:
    "Portfolio of Marcus Marto Andersen, a web and graphic designer based in Norway specialising in branding, UI/UX, and editorial design.",
  openGraph: {
    title: "Marcus Marto Andersen — Web & Graphic Designer",
    description:
      "Portfolio of Marcus Marto Andersen, a web and graphic designer based in Norway.",
    url: "https://marto.no",
    siteName: "marto.no",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-[#fafafa] text-[#111111]">
        <Nav />
        <main className="flex-1 pt-14">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
