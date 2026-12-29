import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ai.adityadange135.workers.dev"
  ),
  title: "Aditya Shankar Dange — Applied AI & Full-Stack Engineer",
  description:
    "Applied AI and Full-Stack Engineer building grounded document-intelligence platforms, hybrid RAG systems, and multi-agent architectures across UN IFAD and product teams.",
  keywords: [
    "Aditya Dange",
    "Applied AI Engineer",
    "Full-Stack AI Engineer",
    "Agentic Systems",
    "RAG",
    "LangGraph",
    "MCP",
    "A2A",
    "Next.js",
    "FastAPI",
  ],
  authors: [{ name: "Aditya Shankar Dange" }],
  openGraph: {
    title: "Aditya Shankar Dange — Applied AI & Full-Stack Engineer",
    description:
      "Grounded document-intelligence platforms, hybrid retrieval, and multi-agent orchestration.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0d10" },
  ],
};

/**
 * Runs before hydration so the saved theme applies without a flash of wrong color.
 */
const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('ad-portfolio-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="paper-grain min-h-screen bg-bg text-ink antialiased">
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
