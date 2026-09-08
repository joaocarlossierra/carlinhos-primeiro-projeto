import Link from 'next/link'
import styles from '../page.module.css'
import Image from 'next/image';

export const metadata = {
  title: 'Idade de todo mundo',
  description:
    'Página de experimento do João Carlos Sierra usando dados públicos de países.',
  alternates: { canonical: '/idade-de-todo-mundo' },
  openGraph: {
    title: 'Idade de todo mundo — experimento com dados',
    description:
      'Página de experimento do João Carlos Sierra usando dados públicos de países.',
    url: '/idade-de-todo-mundo',
  },
}


// export async function getStaticProps() {
//   const response = await fetch('https://github.com/Lazzaro83/Solar-System/blob/master/planets.json')
//   const paises = await response.json();

//   console.log(paises);

//   return {
//     props: {paises },
//   }
// }

export default async function Home() {
  const response = await fetch('https://gist.githubusercontent.com/jonasruth/61bde1fcf0893bd35eea/raw/10ce80ddeec6b893b514c3537985072bbe9bb265/paises-gentilicos-google-maps.json')
  const paises = await response.json();
  return (
    <main className={styles.main}>
      <h1>paises</h1>
      <Link href="/">Voltar</Link>
      <div className="tabela-scroll"><table border="1">
        <tr>
          <td width="172">Sigla do pais</td>
          <td>Nome do Pais</td>
          <td>Nome ingles</td>
          <td>Nacionalidade</td>
        </tr>
        {paises.map(pais => (
          <tr>
            <td>{pais.sigla}</td>
            <td>{pais.nome_pais}</td>
            <td>{pais.nome_pais_int}</td>
            <td>{pais.gentilico}</td>
          </tr>
        ))}
      </table></div>
    </main>
  )
}
