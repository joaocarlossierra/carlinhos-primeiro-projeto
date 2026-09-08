import Link from 'next/link'
import styles from '../page.module.css'

export const metadata = {
  title: 'Carlos',
  description:
    'Página pessoal do João Carlos Sierra dentro do primeiro projeto dele em Next.js.',
  alternates: { canonical: '/carlos' },
  openGraph: {
    title: 'Carlos — página do Carlinhos',
    description:
      'Página pessoal do João Carlos Sierra dentro do primeiro projeto dele em Next.js.',
    url: '/carlos',
  },
}


export default function Home() {
  return (
    <main className={styles.main}>
      <Link href="/">Voltar</Link>
      <div>
        <p>
          Outra pagina:
        </p>
        Aqui e uma pagina que ta vazia kkk
      </div>
    </main>
  )
}
