import Link from 'next/link'
import styles from '../page.module.css'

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
