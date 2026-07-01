import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { AuthProvider } from "@/features/auth";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: process.env.NEXT_PUBLIC_APP_NAME || "MessBuddy",
    template: `%s | ${process.env.NEXT_PUBLIC_APP_NAME || "MessBuddy"}`,
  },
  description:
    "Simple and easy mess management. Track meals, members, and billing — all from your phone.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: process.env.NEXT_PUBLIC_APP_NAME || "MessBuddy",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#f97316",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <AuthProvider>
          <main className="flex-1 flex flex-col w-full max-w-lg mx-auto">
            {children}
          </main>

          <Toaster
            position="top-center"
            theme="system"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: "0.75rem",
                fontSize: "0.9375rem",
                fontWeight: 500,
                padding: "0.875rem 1rem",
              },
            }}
            richColors
            closeButton
          />
        </AuthProvider>
      </body>
    </html>
  );
}
