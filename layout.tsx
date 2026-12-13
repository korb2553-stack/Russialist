import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "RUSSIA LIST", description: "The people behind RUSSIA" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="th"><body>{children}</body></html>; }
