import type { Metadata } from 'next'
import { Instrument_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import './globals.css'

const instrumentSans = Instrument_Sans({ subsets: ["latin"] });
const tawkToPropertyId = process.env.NEXT_PUBLIC_TAWK_TO_PROPERTY_ID
const tawkToWidgetId = process.env.NEXT_PUBLIC_TAWK_TO_WIDGET_ID

export const metadata: Metadata = {
  title: 'Nictic | Sri Lanka Tours',
  description: 'Discover unforgettable travel experiences across Sri Lanka with Nictic Tours',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" style={{ fontFamily: instrumentSans.style.fontFamily }}>
      <body className="font-sans antialiased" style={{ fontFamily: instrumentSans.style.fontFamily }}>
        {children}
        <Analytics />
        {tawkToPropertyId && tawkToWidgetId ? (
          <Script id="tawk-to-widget" strategy="afterInteractive">
            {`
              var Tawk_API = Tawk_API || {};
              var Tawk_LoadStart = new Date();
              (function() {
                var s1 = document.createElement("script");
                var s0 = document.getElementsByTagName("script")[0];
                s1.async = true;
                s1.src = "https://embed.tawk.to/${tawkToPropertyId}/${tawkToWidgetId}";
                s1.charset = "UTF-8";
                s1.setAttribute("crossorigin", "*");
                s0.parentNode.insertBefore(s1, s0);
              })();
            `}
          </Script>
        ) : null}
      </body>
    </html>
  )
}
