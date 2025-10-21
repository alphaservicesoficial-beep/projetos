document.addEventListener('DOMContentLoaded', function () {
            const hamburger = document.querySelector('.hamburger');
            const menuMobile = document.querySelector('.menu-mobile');
            const iconMenuMobile = document.querySelector('.icon-menu-mobile'); // Referência ao <i>

            if (hamburger && menuMobile && iconMenuMobile) {
                hamburger.addEventListener('click', function () {
                    hamburger.classList.toggle('active');
                    menuMobile.classList.toggle('active');
                    document.body.classList.toggle('no-scroll');

                    // Troca a classe do ícone para o 'X' ou volta para o globo
                    if (hamburger.classList.contains('active')) {
                        iconMenuMobile.classList.remove('fa-globe'); // Remove o ícone de globo
                        iconMenuMobile.classList.add('fa-times');   // Adiciona o ícone de 'X'
                    } else {
                        iconMenuMobile.classList.remove('fa-times');
                        iconMenuMobile.classList.add('fa-globe');
                    }
                });

                // Fecha o menu quando um link é clicado
                menuMobile.querySelectorAll('a').forEach(link => {
                    link.addEventListener('click', () => {
                        hamburger.classList.remove('active');
                        menuMobile.classList.remove('active');
                        document.body.classList.remove('no-scroll');
                        // Garante que o ícone volte ao estado de abrir
                        iconMenuMobile.classList.remove('fa-times');
                        iconMenuMobile.classList.add('fa-globe');
                    });
                });
            }
        });