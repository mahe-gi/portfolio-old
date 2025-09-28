import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/ui/Header";
import Footer from "../components/ui/Footer";
import { ThemeProvider } from "../components/ui/ThemeProvider";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Tech with Mahe - Teaching millions how to code and helping businesses scale',
    template: '%s | Tech with Mahe'
  },
  description: 'Full Stack Developer & Educator helping developers upskill themselves. Learn modern web development through hands-on courses, real projects, and industry best practices.',
  keywords: 'full stack developer, web development, react, nextjs, javascript, typescript, node.js, teaching, coding bootcamp, tech education, programming mentor, techwithmahe, developer courses, web developer portfolio',
  authors: [{ name: 'Ch Mahesh', url: 'https://techwithmahe.com' }],
  creator: 'Ch Mahesh',
  publisher: 'Tech with Mahe',
  metadataBase: process.env.NODE_ENV === 'production' ? new URL('https://techwithmahe.com') : new URL('http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Tech with Mahe - Teaching millions how to code',
    description: 'Full Stack Developer & Educator helping developers upskill themselves through modern web development courses and hands-on projects.',
    url: 'https://techwithmahe.com',
    siteName: 'Tech with Mahe',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Tech with Mahe - Full Stack Developer & Educator',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tech with Mahe - Teaching millions how to code',
    description: 'Full Stack Developer & Educator helping developers upskill themselves through modern web development courses.',
    creator: '@techwithmahe',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#1e3a8a" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${inter.className} antialiased min-h-screen`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-20">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
