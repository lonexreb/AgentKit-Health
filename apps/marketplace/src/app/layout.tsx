import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AgentKit Health - AI Agent Marketplace",
  description:
    "Pre-built AI agent templates for health workflows. Deploy in minutes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary" />
                <span className="text-lg font-bold tracking-tight">
                  AgentKit Health
                </span>
              </Link>
              <nav className="flex items-center gap-6 text-sm">
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Home
                </Link>
                <Link
                  href="/agents"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Agents
                </Link>
                <Link
                  href="/dashboard"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Dashboard
                </Link>
              </nav>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t py-8">
            <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
              <p className="text-sm text-muted-foreground">
                AgentKit Health. Pre-built AI agents for health workflows.
              </p>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <Link href="/agents" className="hover:text-foreground">
                  Marketplace
                </Link>
                <a
                  href="https://github.com/agentkit"
                  className="hover:text-foreground"
                >
                  GitHub
                </a>
                <a href="#" className="hover:text-foreground">
                  Docs
                </a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
