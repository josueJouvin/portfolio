import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://josuejouvin.vercel.app"),
  title: {
    default: "Josue Garces | Full Stack Developer",
    template: "%s | Josue Garces",
  },
  description:
    "Desarrollador Full Stack con enfoque en frontend. Construyo aplicaciones web en producción con Next.js, NestJS y TypeScript. Abierto a ofertas y trabajos freelance.",
  keywords: [
    "Full Stack Developer",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "NestJS",
    "Ecuador",
    "Guayaquil",
    "Freelance",
  ],
  authors: [{ name: "Josue Garces" }],
  creator: "Josue Garces",
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "https://josuejouvin.vercel.app",
    title: "Josue Garces | Full Stack Developer",
    description:
      "Desarrollador Full Stack con enfoque en frontend. Next.js, NestJS, TypeScript. Abierto a ofertas y freelance.",
    siteName: "Josue Garces",
  },
  twitter: {
    card: "summary_large_image",
    title: "Josue Garces | Full Stack Developer",
    description:
      "Desarrollador Full Stack con enfoque en frontend. Next.js, NestJS, TypeScript.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full bg-background text-foreground"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
