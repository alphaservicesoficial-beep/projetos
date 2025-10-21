document.addEventListener('DOMContentLoaded', () => {
    const carouselTrack = document.querySelector('.carousel-track');
    const carouselItems = Array.from(document.querySelectorAll('.carousel-item'));
    const prevButton = document.querySelector('.carousel-button.prev');
    const nextButton = document.querySelector('.carousel-button.next');

    // Elementos do Modal de Projeto (iframe)
    const projectModal = document.getElementById('projectModal');
    const closeButtonProject = document.querySelector('#projectModal .close-button');
    const projectIframe = document.getElementById('projectIframe');

    // Elementos do NOVO Modal de Descrição
    const descriptionModal = document.getElementById('descriptionModal');
    const closeButtonDescription = document.querySelector('#descriptionModal .close-button');
    const descriptionModalTitle = document.getElementById('descriptionModalTitle');
    const descriptionModalText = document.getElementById('descriptionModalText');
    const descriptionModalLink = document.getElementById('descriptionModalLink');

    let currentIndex = 0; // Índice do item atualmente ativo

    // Função para atualizar a posição e transformação dos itens do carrossel
    function updateCarousel() {
        // Obter a largura atual do contêiner do carrossel
        const carouselContainerWidth = carouselTrack.offsetWidth;
        const itemWidth = carouselItems[0].offsetWidth; // Pega a largura do primeiro item para estimar

        carouselItems.forEach((item, index) => {
            let offset = index - currentIndex;

            // Lógica para loop infinito do carrossel:
            // Ajusta o offset para que os itens do outro lado do carrossel
            // sejam tratados como "próximos" ou "anteriores" visíveis.
            if (offset > carouselItems.length / 2) {
                offset -= carouselItems.length;
            } else if (offset < -carouselItems.length / 2) {
                offset += carouselItems.length;
            }

            let transformValue = '';
            let opacityValue = 0; // Padrão para itens não visíveis
            let zIndexValue = 1;  // Padrão de z-index baixo

            // Remove a classe 'active' de todos os itens antes de re-aplicar
            item.classList.remove('active');

            if (offset === 0) { // Item ativo (central)
                transformValue = 'translateX(-50%) scale(1)'; // Centralizado, escala normal
                opacityValue = 1; // Totalmente visível
                zIndexValue = 5; // Maior z-index para o item ativo
                item.classList.add('active'); // Adiciona a classe active CSS
            } else if (offset === 1) { // Próximo à direita
                // Calcula a distância baseada na largura do contêiner para ser responsivo
                // Ajuste o multiplicador (e.g., 0.6 ou 0.7) para controlar a distância visível
                const distance = carouselContainerWidth * 0.55; // Ajuste este valor
                transformValue = `translateX(calc(-50% + ${distance}px)) scale(0.85)`;
                opacityValue = 0.4;
                zIndexValue = 4;
            } else if (offset === -1) { // Próximo à esquerda
                const distance = carouselContainerWidth * 0.55; // Ajuste este valor
                transformValue = `translateX(calc(-50% - ${distance}px)) scale(0.85)`;
                opacityValue = 0.4;
                zIndexValue = 4;
            } else if (offset === 2) { // Segundo à direita
                const distance = carouselContainerWidth * 0.9; // Ajuste este valor
                transformValue = `translateX(calc(-50% + ${distance}px)) scale(0.6)`;
                opacityValue = 0.2;
                zIndexValue = 3;
            } else if (offset === -2) { // Segundo à esquerda
                const distance = carouselContainerWidth * 0.9; // Ajuste este valor
                transformValue = `translateX(calc(-50% - ${distance}px)) scale(0.6)`;
                opacityValue = 0.2;
                zIndexValue = 3;
            } else { // Itens mais distantes (totalmente invisíveis)
                // Move para muito longe da tela ou apenas esconde no centro
                // Usa um valor percentual da largura do item para afastar, garantindo que saia da tela
                transformValue = `translateX(calc(-50% + ${offset * itemWidth * 2}px)) scale(0.3)`;
                opacityValue = 0; // Torna invisível
                zIndexValue = 1;
            }

            // Aplica os estilos computados diretamente ao elemento
            item.style.transform = transformValue;
            item.style.opacity = opacityValue;
            item.style.zIndex = zIndexValue;
        });
    }

    // Navegação para o próximo item
    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1 + carouselItems.length) % carouselItems.length;
        updateCarousel();
    });

    // Navegação para o item anterior
    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
        updateCarousel();
    });

    // Event listeners para cada item do carrossel
    carouselItems.forEach(item => {
        // Lógica de clique no link do título do projeto para abrir o modal de descrição
        const projectTitleLink = item.querySelector('.project-title-link');
        if (projectTitleLink) {
            projectTitleLink.addEventListener('click', (event) => {
                event.preventDefault(); // Impede a navegação padrão do link

                const projectTitle = projectTitleLink.textContent;
                const projectDescription = item.dataset.projectDescription;
                const projectUrlForLink = item.dataset.projectUrl; // Pega a URL do projeto também para o botão

                descriptionModalTitle.textContent = projectTitle;
                descriptionModalText.textContent = projectDescription;
                descriptionModalLink.href = projectUrlForLink; // Define o href do link do modal

                // Exibe o botão "Ver Projeto Completo" apenas se houver uma URL
                if (projectUrlForLink) {
                    descriptionModalLink.style.display = 'inline-block';
                } else {
                    descriptionModalLink.style.display = 'none';
                }

                descriptionModal.classList.add('is-active');
                document.body.style.overflow = 'hidden'; // Evita rolagem do body
            });
        }

        // Lógica de clique no próprio item do carrossel (fora do link do título)
        item.addEventListener('click', (event) => {
            // Verifica se o clique NÃO foi no link do título
            if (!event.target.closest('.project-title-link')) {
                if (!item.classList.contains('active')) {
                    // Se o item clicado NÃO é o ativo, ele se torna o ativo
                    const clickedIndex = carouselItems.indexOf(item);
                    currentIndex = clickedIndex;
                    updateCarousel();
                } else {
                    // Se o item clicado JÁ É o ativo (central), ABRE O MODAL DO PROJETO (IFRAME COMPLETO)
                    const projectUrl = item.dataset.projectUrl;

                    if (projectUrl) {
                        projectModal.classList.add('is-active');
                        document.body.style.overflow = 'hidden';
                        // Pequeno delay para a transição do modal antes de carregar o iframe
                        setTimeout(() => {
                            projectIframe.src = projectUrl;
                        }, 300);
                    } else {
                        console.warn("Nenhuma URL de projeto encontrada para este item.", item);
                    }
                }
            }
        });
    });

    // Funções para fechar os modais
    function closeProjectModal() {
        projectModal.classList.remove('is-active');
        setTimeout(() => {
            projectIframe.src = ''; // Limpa o src do iframe para parar o carregamento
            // Restaura o scroll, permitindo apenas o vertical e ESCONDENDO O HORIZONTAL
            document.body.style.overflowY = 'auto';
            document.body.style.overflowX = 'hidden';
        }, 300); // Espera a transição do modal fechar
    }

    function closeDescriptionModal() {
        descriptionModal.classList.remove('is-active');
        setTimeout(() => {
            // Restaura o scroll, permitindo apenas o vertical e ESCONDENDO O HORIZONTAL
            document.body.style.overflowY = 'auto';
            document.body.style.overflowX = 'hidden';
        }, 300); // Espera a transição do modal fechar
    }

    // Eventos para fechar os modais ao clicar no botão 'x'
    closeButtonProject.addEventListener('click', closeProjectModal);
    closeButtonDescription.addEventListener('click', closeDescriptionModal);

    // Eventos para fechar os modais ao clicar fora deles
    window.addEventListener('click', (event) => {
        if (event.target === projectModal) {
            closeProjectModal();
        }
        if (event.target === descriptionModal) {
            closeDescriptionModal();
        }
    });

    // Adiciona um listener para redimensionamento da janela para recalcular posições
    window.addEventListener('resize', updateCarousel);

    // Inicializa o carrossel na primeira carga da página
    updateCarousel();
});