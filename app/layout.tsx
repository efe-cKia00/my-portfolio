import type { Metadata } from "next";
import LocalFont from 'next/font/local';
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";
import { Navbar } from "./components/navbar";

export const merriweather = LocalFont({
  src: [
    {
      path: '../public/fonts/MerriweatherSans-Light.ttf'
    },
    {
      path: '../public/fonts/MerriweatherSans-Bold.ttf'
    },
  ],
  variable: '--font-merriweather',
});

export const metadata: Metadata = {
  title: "Efe - Portfolio",
  description: "Research. Design. Improve.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`${merriweather.variable} ${merriweather.variable} antialiased`}>
        <Navbar />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
