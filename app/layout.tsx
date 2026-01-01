import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MantineProvider } from "@mantine/core";
import { theme } from "./styles";
import { Provider } from "@/components/ui/provider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GreenCircle",
  description: "Karbon Ayak İzi Platformu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en" suppressHydrationWarning>
        <body suppressHydrationWarning
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        > <Provider>
           <MantineProvider theme={theme}>
          {children}
              </MantineProvider>
            </Provider>
        </body>
      </html>
  );
}
