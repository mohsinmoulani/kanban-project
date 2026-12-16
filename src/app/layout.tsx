import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maintance Status | Automation Project Board",
  description: "Streamlined Kanban project management workspace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0B0F19] dark:text-slate-50">
        {children}
      </body>
    </html>
  );
}
