import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "todo-app",
  description: "Handle your tasks easily."
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-dvh min-w-full flex flex-row bg-[#121314]!">
        {children}
      </body>
    </html>
  );
}
