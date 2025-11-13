import  { useState, useMemo } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import projetosData from '../data/projetos.json'; // Importa o JSON
import ProjectModal from '../components/ProjectModal';

// Categorias únicas para os botões de filtro
const categorias = [
  'Todos', 
  'Web Development', 
  'Mobile Design', 
  'Branding & Design'
];

export default function Portfolio() {
  const [filtroAtivo, setFiltroAtivo] = useState('Todos');
  const [modalAberto, setModalAberto] = useState(false);
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);

  // 1. Lógica de Filtragem usando useMemo para performance
  const projetosFiltrados = useMemo(() => {
    if (filtroAtivo === 'Todos') {
      return projetosData;
    }
    return projetosData.filter(projeto => projeto.categoria === filtroAtivo);
  }, [filtroAtivo]); // Recalcula apenas quando o filtroAtivo muda

  // 2. Função para abrir o modal
  const handleOpenModal = (projeto) => {
    setProjetoSelecionado(projeto);
    setModalAberto(true);
  };

  // 3. Função para fechar o modal
  const handleCloseModal = () => {
    setModalAberto(false);
    // setProjetoSelecionado(null); // Opcional, para limpar o estado
  };

  return (
    <>
      <Head>
        <title>Portfólio com Next.js e Bootstrap</title>
      </Head>

      <div className="container my-5 bg-dark">
        <h1 className="text-center mb-4">Minha Galeria de Projetos</h1>
        
        {/* Botões de Filtro */}
        <div className="d-flex justify-content-center flex-wrap mb-5">
          {categorias.map(categoria => (
            <button
              key={categoria}
              className={`btn btn-sm rounded-pill mx-2 px-3 mb-2 ${filtroAtivo === categoria ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFiltroAtivo(categoria)}
            >
              {categoria}
            </button>
          ))}
        </div>

        {/* Galeria de Imagens */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {projetosFiltrados.map(projeto => (
            <div className="col" key={projeto.id}>
              <div 
                className="card h-100 shadow border-0" 
                style={{ cursor: 'pointer', overflow: 'hidden' }}
                onClick={() => handleOpenModal(projeto)} // Abre o modal ao clicar
              >
                {/* Usamos o componente Image do Next.js. 
                  NOTE: Para imagens externas ou otimizadas, defina width e height.
                  Para imagens estáticas na pasta public, o path é relativo.
                */}
                <Image 
                  src={projeto.imagem} 
                  alt={projeto.titulo} 
                  width={600} 
                  height={400} 
                  layout="responsive"
                  className="card-img-top"
                  style={{ objectFit: 'cover' }}
                />
                <div className="card-body">
                  <p className="card-title text-center">{projeto.titulo}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Feedback de Nenhuma Imagem Encontrada */}
        {projetosFiltrados.length === 0 && (
          <div className="alert alert-warning text-center mt-5" role="alert">
            Nenhum projeto encontrado na categoria "{filtroAtivo}".
          </div>
        )}
      </div>

      {/* Componente Modal */}
      <ProjectModal 
        project={projetoSelecionado} 
        show={modalAberto} 
        onClose={handleCloseModal} 
      />
    </>
  );
}