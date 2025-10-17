document.addEventListener("DOMContentLoaded", function () {
    const menuResp = document.getElementById("menu_resp");
    const menu = document.querySelector(".main-menu"); 
    const menuItems = document.querySelectorAll(".menu-list a"); 
    const overlay = document.querySelector(".overlay"); 
    const contentContainer = document.querySelector(".content-container"); // Seletor do Main

    function toggleMenu(forceClose = false) {
        const isMenuOpen = menu.classList.contains("show-menu");
        
        if (isMenuOpen || forceClose) {
            // Fechar Menu
            menu.classList.remove("show-menu");
            overlay.classList.remove("show");
            menuResp.innerHTML = '&#9776;'; // Hambúrguer
            menuResp.setAttribute('aria-expanded', 'false');
        } else {
            // Abrir Menu
            menu.classList.add("show-menu");
            overlay.classList.add("show");
            menuResp.innerHTML = '&#215;'; // X
            menuResp.setAttribute('aria-expanded', 'true');
        }
    }

    function changeSection(sectionId) {
        // 1. Esconde todas as seções (telas)
        const allScreens = contentContainer.querySelectorAll('.app-screen');
        allScreens.forEach(screen => {
            screen.classList.remove('active');
            screen.classList.add('hidden');
        });

        // 2. Mostra a seção desejada
        const targetScreen = document.getElementById(sectionId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            targetScreen.classList.remove('hidden');
            
            // 3. Garante que o conteúdo role para o topo ao trocar de tela
            targetScreen.scrollTop = 0;
        }
    }

    // Ação principal: abrir/fechar pelo ícone (Hambúrguer/X)
    menuResp.addEventListener("click", () => toggleMenu());

    // Fechar o menu e o overlay ao clicar no overlay (clique fora)
    overlay.addEventListener("click", () => toggleMenu());

    // Lida com o clique nos links do menu para trocar o conteúdo
    menuItems.forEach(function (link) {
        link.addEventListener("click", function (evt) {
            evt.preventDefault(); 

            const targetSection = link.getAttribute('data-section');
            if (targetSection) {
                changeSection(targetSection);
            }
            
            // Fecha o menu após a navegação
            toggleMenu(true); 
        });
    });

    // Inicialização: Garante que a seção "inicio" esteja visível ao carregar
    // CRUCIAL: Chama a função para garantir que o layout inicial esteja correto
    changeSection('inicio');
});