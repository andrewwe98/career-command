import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Career Command | Intentional job search",
  description: "A job-search operating system for thoughtful candidates.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
