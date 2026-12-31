import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./navbar/footer";
import TopNavbar from "./navbar/topNavbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LinkVault",
  description: "A personal bookmark manager.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="w-full min-w-0 min-h-screen flex flex-col overflow-x-hidden">
        <TopNavbar />
        
          <main className="w-full min-w-0 flex-1 px-4 md:px-12">
            {children}
          </main>

        <Footer />
      </body>
    </html>
  );
}
