import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/motion/motion-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kynova Pay — Beyond Payments. Powering Possibilities.",
    template: "%s | Kynova Pay",
  },
  description:
    "A unified Nigerian financial and digital services ecosystem by Kynova Technologies Enterprise. Wallet, Payments, Campus, Services, Business, and Intelligence.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Kynova Pay — Beyond Payments. Powering Possibilities.",
    description:
      "A unified Nigerian financial and digital services ecosystem by Kynova Technologies Enterprise.",
    images: [
      {
        url: "/brand/kynova-logo-banner.png",
        width: 1920,
        height: 1080,
        alt: "Kynova Pay — Beyond Payments. Powering Possibilities.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kynova Pay — Beyond Payments. Powering Possibilities.",
    images: ["/brand/kynova-logo-banner.png"],
  },
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('kynova-theme');
    var sys = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var resolved = (t === 'light' || t === 'dark') ? t : sys;
    if (resolved === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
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
      className={`${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <MotionProvider>
            <QueryProvider>{children}</QueryProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
