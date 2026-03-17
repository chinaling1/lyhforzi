import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/navigation/Navbar";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth/auth.config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "VirtuaIdol - 虚拟偶像世界",
  description: "与您喜爱的虚拟偶像互动，体验前所未有的数字娱乐",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);
  
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased`}
      >
        <Providers session={session}>
          <TooltipProvider>
            <Navbar />
            <main>{children}</main>
            <Toaster />
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  );
}