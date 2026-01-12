import { Lexend_Deca } from "next/font/google";

import './globals.css';

const Lexend = Lexend_Deca({
  variable: "--font-lexend",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${Lexend.className}  antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
