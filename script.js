// ===================================
// ARRAY DE PROJETOS
// ===================================

const projetos = [
    {
        titulo: "Sistema de Gestão de Comércio Varejista",
        descricao: "Plataforma completa para gerenciamento de lojas com funcionalidades de cadastro de produtos, controle de entrada e saída de estoque, e relatórios de movimentação.",
        status: "Concluído",
        tecnologias: ["React", "Node.js", "PostgreSQL"],
        link: "#"
    },
    {
        titulo: "SaaS de Correção Automática de Atividades",
        descricao: "Solução inovadora que utiliza Inteligência Artificial para corrigir automaticamente atividades educacionais, fornecendo feedback instantâneo aos usuários.",
        status: "Em Produção",
        tecnologias: ["React", "Python", "Machine Learning"],
        link: "#"
    }
];

// ===================================
// FUNÇÃO PARA RENDERIZAR PROJETOS
// ===================================

function renderizarProjetos() {
    const grid = document.getElementById('projects-grid');
    
    // Limpar o grid antes de renderizar
    grid.innerHTML = '';
    
    // Iterar sobre cada projeto e criar um card
    projetos.forEach((projeto, index) => {
        // Criar elemento do card
        const card = document.createElement('div');
        card.className = 'project-card';
        
        // Criar as tags de tecnologia
        const techTagsHTML = projeto.tecnologias
            .map(tech => `<span class="tech-tag">${tech}</span>`)
            .join('');
        
        // Preencher o card com HTML
        card.innerHTML = `
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <span class="project-status">${projeto.status}</span>
            <div class="project-technologies">
                <p>Tecnologias:</p>
                <div class="tech-tags">
                    ${techTagsHTML}
                </div>
            </div>
            <button class="btn btn-projeto" onclick="acessarProjeto('${projeto.status}')">
                Acessar Projeto
            </button>
        `;
        
        // Adicionar o card ao grid
        grid.appendChild(card);
    });
}

// ===================================
// FUNÇÃO PARA ACESSAR PROJETO
// ===================================

function acessarProjeto(status) {
    alert(`Status do Projeto: ${status}`);
}

// ===================================
// FUNÇÃO PARA SUAVIZAR SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// EXECUTAR QUANDO O DOM ESTIVER CARREGADO
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    renderizarProjetos();
    console.log('Portfólio carregado com sucesso!');
});

// ===================================
// ADICIONAR EFEITO DE SCROLL
// ===================================

window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});
