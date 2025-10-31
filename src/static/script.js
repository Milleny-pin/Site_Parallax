// =======================================================
// 1. Script do Efeito Parallax (Seção #parallax-hero)
// =======================================================

// Seleção dos elementos
const bg = document.getElementById("bg");
const moon = document.getElementById("moon");
const mountain = document.getElementById("mountain");
const road = document.getElementById("road");
const text = document.getElementById("text");

window.addEventListener('scroll', function() {
    // Obtém a posição atual da rolagem vertical
    let value = window.scrollY;

    // Aplica o efeito Parallax movendo os elementos em diferentes velocidades
    bg.style.top = value * 0.5 + 'px';
    moon.style.left = -value * 0.15 + 'px';
    mountain.style.top = -value * 0.15 + 'px';
    road.style.top = value * 0.5 + 'px';
    text.style.top = value * 0.5 + 'px';
});


// =======================================================
// 2. Script do Carrossel de Imagens (Seção #ex1)
// =======================================================

// Seleção dos elementos
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const box = document.querySelector('.box');

if (box && prev && next) {
    next.addEventListener('click', function() {
        let items = document.querySelectorAll('.item');
        // Move o primeiro item para o final (cria o efeito de próximo)
        box.appendChild(items[0]); 
    });

    prev.addEventListener('click', function() {
        let items = document.querySelectorAll('.item');
        // Move o último item para o início (cria o efeito de anterior)
        box.prepend(items[items.length - 1]);
    });
}


// =======================================================
// 3. Script de Rolagem Suave (Scroll Smooth)
//    Nota: Este código espera que exista um elemento <header> e <nav class="menu">
// =======================================================

document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os links dentro do menu de navegação
    const navLinks = document.querySelectorAll('.menu a');
    
    // Tenta obter a altura do cabeçalho fixo (se existir)
    const headerElement = document.querySelector('header');
    const headerHeight = headerElement ? headerElement.offsetHeight : 0;

    // Itera sobre cada link para adicionar o listener de clique
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Calcula a posição vertical com o offset do cabeçalho
                const offsetPosition = targetElement.offsetTop - headerHeight;

                // Realiza a rolagem suave
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});


// =======================================================
// 4. Script do Dashboard Missão/Visão/Valores (Seção #ex3)
// =======================================================

// Conteúdo mapeado
const contentMap = {
    mission: `
// MISSAO
// Objetivo central da nossa existencia.
// ------------------------------------
Nossa missão é acelerar a transição para um futuro automotivo
sustentável e emocionante, fundindo design de ponta com performance
e inteligência artificial inigualáveis. Construir veículos que não
apenas transportam, mas redefinem a experiência de dirigir.
    `,
    vision: `
// VISAO
// Onde queremos estar em 10 anos.
// ------------------------------
Ser reconhecida globalmente como a líder em veículos autônomos
de luxo e alto desempenho. Estabelecer o padrão de excelência
em engenharia e experiência digital no setor automotivo,
promovendo uma comunidade de inovadores e entusiastas.
    `,
    value1: `
// VALOR: INOVACAO (03)
// Implementacao de novas tecnologias.
// ----------------------------------
Busca incessante por novas fronteiras em motorização, materiais
e software. A inovação é o combustível que nos move, garantindo
que cada produto seja o estado da arte e à frente do tempo.
    `,
    value2: `
// VALOR: EXCELENCIA (04)
// Qualidade em todos os detalhes.
// -------------------------------
Comprometimento com a maestria na engenharia e no acabamento.
Cada componente, do chip ao chassi, deve refletir o mais alto
padrão de qualidade e durabilidade, superando as expectativas.
    `,
    value3: `
// VALOR: PAIXAO (05)
// O motor da nossa cultura.
// -------------------------
Acreditamos que a paixão por carros e tecnologia é o que nos
diferencia. Cultivamos um ambiente onde a dedicação e o entusiasmo
levam à criação de experiências lendárias para nossos clientes.
    `
};

document.addEventListener('DOMContentLoaded', () => {
    const controlsContainer = document.getElementById('mv-controls');
    const displayText = document.getElementById('display-text');

    if (!controlsContainer || !displayText) return; // Sai se os elementos não existirem

    // Função para atualizar a tela de exibição
    function updateDisplay(key) {
        // Remove a classe de animação para resetar
        // Esta parte do código depende do seu CSS de animação para funcionar corretamente.
        displayText.style.animation = 'none';
        displayText.offsetHeight; // Força o reflow para reiniciar a animação
        displayText.style.animation = null;
        
        // Define o novo texto
        displayText.textContent = contentMap[key];
    }
    
    // Inicializa com a Missão
    updateDisplay('mission');

    // Listener para os botões de controle
    controlsContainer.addEventListener('click', (e) => {
        const button = e.target.closest('.control-btn');
        if (!button) return;

        // Remove 'active' de todos os botões
        document.querySelectorAll('.control-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Adiciona 'active' ao botão clicado
        button.classList.add('active');

        // Exibe o conteúdo correspondente
        const contentKey = button.getAttribute('data-content');
        updateDisplay(contentKey);
    });
});