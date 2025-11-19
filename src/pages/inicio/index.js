import Footer from "components/Rodape";
import Cabecalho from "../../components/Cabecalho";
import Banner from "components/Banner";
import Titulo from "components/Titulo";

function Inicio() {
    return (
        <>
            <Cabecalho/>
            <Banner imagem="home"/>
            <Titulo>
                <h1>Um lugar para salvar seus vídeos e filmes!</h1>
            </Titulo>
            <Footer/>
        </>
    )
}

export default Inicio;