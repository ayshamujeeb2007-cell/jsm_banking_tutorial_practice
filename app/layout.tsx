import type { Metadata } from "next";
import {Inter, IBM_Plex_Serif} from "next/font/google"; //add new fonts taken from google fonts
import "./globals.css";

const inter = Inter({subsets:["latin"], variable: '--font-inter'}); // 
const ibmPlexSerif = IBM_Plex_Serif({
  subsets:['latin'],
  weight: ['400', '700'],
  variable: '--font-ibm-plex-serif'
})

export const metadata: Metadata = {
  title: "Horizon",
  description: "Horizon is a modern banking platform for everyone.",
  icons: {
    icon: '/icons/logo.svg'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${ibmPlexSerif.variable} antialiased`} //allows the use of these fonts across the entire application
      >
        {children}
      </body>
    </html>
  );
}
