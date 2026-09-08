import Link from 'next/link'
import styles from '../page.module.css'

export const metadata = {
  title: 'Vento',
  description:
    'Página de rascunho livre do João Carlos Sierra no primeiro projeto dele em Next.js.',
  alternates: { canonical: '/vento' },
  openGraph: {
    title: 'Vento — página livre',
    description:
      'Página de rascunho livre do João Carlos Sierra no primeiro projeto dele em Next.js.',
    url: '/vento',
  },
}


export default function Home() {
  return (
    <main className={styles.main}>
      <Link href="/">Voltar</Link>
      <div>
        \Escreva o que quiser joaooooo
      </div>
    </main>
  )
}
