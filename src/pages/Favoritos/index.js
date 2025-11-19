import Cabecalho from 'components/Cabecalho';
import styles from './Favoritos.module.css';
import Rodape from 'components/Rodape';
import Card from 'components/Card';
import Banner from 'components/Banner';
import Titulo from 'components/Titulo';
import { useFavoritoContext } from 'components/Contextos/Favoritos';

function Favoritos() {
    const { favorito } = useFavoritoContext();
    return(
        <>
        <Banner imagem="favoritos"></Banner>
        <Titulo>
            <h1>Meus Favoritos</h1>
            </Titulo>
        <section className={styles.container}>
            {favorito.map((fav) => {
                return <Card {...fav} key={fav.id} />
            })}
        </section>
        </>
    )
}

export default Favoritos;