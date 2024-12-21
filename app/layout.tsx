import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/header";
import { ubuntu } from "./constant";
import Footer from "./components/footer";

export const metadata: Metadata = {
  title: "Glamsfyt International",
  description: "Glamsfyt International",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="p-0 m-0" lang="en">
      <body className={`antialiased p-0 m-0 ${ubuntu.className}`}>
        <div className="absolute inset-0 -z-10 bg-[image:radial-gradient(80%_50%_at_50%_-20%,hsl(141,65%,60%,0.5),rgba(255,255,255,0))]"></div>
        <div className="pt-2 md:pt-8">
          <Header />
          <main className="container mx-auto pt-12">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
