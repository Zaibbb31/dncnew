import type { Metadata } from "next";
import { Caveat, Inter } from "next/font/google";
import "./globals.css";
import PageLoader from "./components/PageLoader";
import { AuthProvider } from "./components/AuthProvider";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-inter",
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "DesignnCode Studio — Where Brands Come Alive",
  description:
    "We craft unforgettable digital experiences, motion-first websites, and bold brand identities that make people feel something—and act on it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.className} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans"
      >
        <AuthProvider>
          <PageLoader />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
