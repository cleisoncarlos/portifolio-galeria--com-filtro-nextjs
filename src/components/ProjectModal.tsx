import React from 'react';

// Necessário importar o CSS do Bootstrap no _app.js ou index.js
const ProjectModal = ({ project, show, onClose }) => {
  if (!project) return null;

  return (
    // Usa classes de modal do Bootstrap 5
    <div 
      className={`modal fade ${show ? 'show d-block' : ''}`} 
      tabIndex="-1" 
      style={{ backgroundColor: show ? 'rgba(0, 0, 0, 0.5)' : 'transparent' }}
      aria-modal="true" 
      role="dialog"
    >
      <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content">
          
          <div className="modal-header">
            <h5 className="modal-title">{project.titulo}</h5>
            <button 
              type="button" 
              className="btn-close" 
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>
          
          <div className="modal-body">
            <div className="row">
              {/* Imagem do Projeto */}
              <div className="col-md-6 mb-3 mb-md-0">
                {/* O Next.js Image Component é recomendado para otimização */}
                {/* Aqui usamos <img> simples para simplificar a estilização do Bootstrap */}
                <img 
                  src={project.imagem} 
                  alt={project.titulo} 
                  className="img-fluid rounded shadow-sm"
                />
              </div>
              
              {/* Detalhes do Projeto */}
              <div className="col-md-6">
                <p className="lead">{project.descricao}</p>
                <hr />
                <h6>Categoria:</h6>
                <p><span className="badge bg-primary">{project.categoria}</span></p>
                
                <h6>Tecnologias:</h6>
                <div>
                  {project.tecnologias.map((tech, index) => (
                    <span key={index} className="badge bg-secondary me-2 mb-1">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;