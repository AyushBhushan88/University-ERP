import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

export const metadata: Metadata = {
  title: "University ERP",
  description: "Management System for Universities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="layout-wrapper">
          <Sidebar />
          <main className="content-area">
            <header className="topbar">
              <h1>University ERP</h1>
              <div className="user-profile">Admin</div>
            </header>
            <section className="page-content">
              {children}
            </section>
          </main>
        </div>
      </body>
    </html>
  );
}
