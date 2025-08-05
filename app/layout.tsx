import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'WordsPartner - Professional Translation Services | Global Language Solutions',
  description: 'Professional translation services for businesses worldwide. Expert translators providing accurate document translation, website localization, and multilingual content solutions. Fast, reliable, and affordable translation services.',
  keywords: ['translation services', 'professional translator', 'document translation', 'website localization', 'multilingual content', 'language services', 'business translation', 'certified translation', 'global translation', 'translation company'],
  authors: [{ name: 'WordsPartner' }],
  creator: 'WordsPartner',
  publisher: 'WordsPartner',
  generator: 'WordsPartner',
  applicationName: 'WordsPartner Translation Services',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://wordspartner.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'id-ID': '/id-ID',
    },
  },
  openGraph: {
    title: 'WordsPartner - Professional Translation Services',
    description: 'Professional translation services for businesses worldwide. Expert translators providing accurate document translation and multilingual solutions.',
    url: 'https://wordspartner.com',
    siteName: 'WordsPartner',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'WordsPartner - Professional Translation Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WordsPartner - Professional Translation Services',
    description: 'Professional translation services for businesses worldwide. Expert translators providing accurate document translation and multilingual solutions.',
    images: ['/logo.png'],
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
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
    yahoo: 'yahoo-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "WordsPartner",
              "description": "Professional translation services for businesses worldwide",
              "url": "https://wordspartner.com",
              "logo": "https://wordspartner.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+62-812-3456-7890",
                "contactType": "customer service",
                "availableLanguage": ["English", "Indonesian", "Mandarin", "Japanese", "Korean"]
              },
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "ID",
                "addressRegion": "Jakarta"
              },
              "sameAs": [
                "https://www.linkedin.com/company/wordspartner",
                "https://twitter.com/wordspartner",
                "https://www.facebook.com/wordspartner"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Translation Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Document Translation",
                      "description": "Professional document translation services for legal, medical, technical, and business documents"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Website Localization",
                      "description": "Complete website localization services for global market expansion"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Certified Translation",
                      "description": "Certified translation services for official documents and legal purposes"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
