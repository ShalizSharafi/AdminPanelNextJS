import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "HourGlass Admin Dashboard",
  description: "My personal dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <main className="w-full flex items-center justify-center p-5 min-h-screen lg:py-10 lg:px-0 bg-brandBlue">
          {children}
        </main>
        </body>
    </html>
  )
}
