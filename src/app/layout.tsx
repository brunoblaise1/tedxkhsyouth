import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "TEDxKHS Youth",
  description:
    "TEDx Kigali High School Youth is a local gathering where live TED-like talks and performances are shared with the community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="Tedx icon" href="/images/tedxicon.png" type="image/x-icon" />
        <link href="https://fonts.cdnfonts.com/css/neue-haas-grotesk-display-pro" rel="stylesheet"/>
                
      </head>
      <body
        className={`bg-[url(/images/hero.jpg)]   antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
