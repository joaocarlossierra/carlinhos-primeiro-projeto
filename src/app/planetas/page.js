import Link from 'next/link'
import styles from '../page.module.css'
import Image from 'next/image';

export const metadata = {
  title: 'Planetas',
  description:
    'Tabela com os planetas do Sistema Solar e seus dados: tamanho, distância do Sol, número de luas e outras informações.',
  alternates: { canonical: '/planetas' },
  openGraph: {
    title: 'Planetas — tabela com dados do Sistema Solar',
    description:
      'Tabela com os planetas do Sistema Solar e seus dados: tamanho, distância do Sol, número de luas e outras informações.',
    url: '/planetas',
  },
}


// export async function getStaticProps() {
//   const response = await fetch('https://github.com/Lazzaro83/Solar-System/blob/master/planets.json')
//   const planetas = await response.json();

//   console.log(planetas);

//   return {
//     props: {planetas },
//   }
// }

export default async function Home() {
  const response = await fetch('https://raw.githubusercontent.com/Lazzaro83/Solar-System/master/planets.json')
  const planetas = await response.json();
  return (
    <main className={styles.main}>
      <h1>Planetas</h1>
      <Link href="/">Voltar</Link>
      <div className="tabela-scroll"><table border="1">
        <tr>
          {/* <td>Imagem</td> */}
          <td>PLaneta</td>
          <td>Descrição</td>
          <td>Velocidade</td>
          <td>Distancia</td>
        </tr>
        {planetas.map(planeta => (
          <tr>
            {/* <td>
              <Image
                src={planeta.image}
                alt={planeta.name}
                width={120}
                height={155}
              />
            </td> */}
            <td>{planeta.name}</td>
            <td>{planeta.description}</td>
            <td>{planeta.velocity}</td>
            <td>{planeta.distance}</td>
          </tr>
        ))}
      </table></div>
    </main>
  )
}
