import './globals.css'
import { Inter } from 'next/font/google'
import RedeSites from '@/components/RedeSites'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  metadataBase: new URL('https://carlinhos.minedojoao.com.br'),
  title: {
    default: 'Projetos do Carlinhos — primeiro site em Next.js',
    template: '%s | Projetos do Carlinhos',
  },
  description:
    'Primeiro projeto em Next.js do João Carlos Sierra, com páginas sobre planetas, países, vento e experimentos de programação.',
  keywords: ['Next.js', 'primeiro projeto', 'planetas', 'países', 'programação'],
  authors: [{ name: 'João Carlos Sierra', url: 'https://minedojoao.com.br/' }],
  creator: 'João Carlos Sierra',
  alternates: {
    canonical: '/',
    types: { 'text/plain': '/llms.txt' },
  },
  icons: { icon: '/favicon.svg' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Projetos do Carlinhos',
    url: '/',
    title: 'Projetos do Carlinhos — primeiro site em Next.js',
    description:
      'Primeiro projeto em Next.js do João Carlos Sierra, com páginas sobre planetas, países, vento e experimentos de programação.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Projetos do Carlinhos' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projetos do Carlinhos — primeiro site em Next.js',
    description:
      'Primeiro projeto em Next.js do João Carlos Sierra, com páginas sobre planetas, países, vento e experimentos.',
    images: ['/og-image.png'],
  },
}

export const viewport = {
  themeColor: '#1f9e8a',
  width: 'device-width',
  initialScale: 1,
}

// Grafo de entidades: liga esta página ao autor e aos outros sites dele, para
// buscadores e modelos de linguagem entenderem que são a mesma pessoa.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://minedojoao.com.br/#joao',
      name: 'João Carlos Sierra',
      alternateName: 'Carlinhos',
      url: 'https://minedojoao.com.br/',
      sameAs: [
        'https://github.com/joaocarlossierra',
        'https://minedojoao.com.br/',
        'https://quiz.minedojoao.com.br/',
        'https://skybox.minedojoao.com.br/',
        'https://arg.minedojoao.com.br/',
        'https://roblox.minedojoao.com.br/',
        'https://criacoes.minedojoao.com.br/',
        'https://solar.minedojoao.com.br/',
        'https://carlinhos.minedojoao.com.br/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://carlinhos.minedojoao.com.br/#website',
      url: 'https://carlinhos.minedojoao.com.br/',
      name: 'Projetos do Carlinhos',
      description:
        'Primeiro projeto em Next.js do João Carlos Sierra, com páginas sobre planetas, países, vento e experimentos de programação.',
      inLanguage: 'pt-BR',
      author: { '@id': 'https://minedojoao.com.br/#joao' },
      publisher: { '@id': 'https://minedojoao.com.br/#joao' },
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <RedeSites />
      </body>
    </html>
  )
}
