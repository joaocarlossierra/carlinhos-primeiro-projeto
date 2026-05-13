import Link from 'next/link'
import styles from '../page.module.css'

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
