// ====================================================================
// BLOCO 1: CARROSSEL (Unificado: Botões, Dots e Auto-Play)
// ====================================================================
document.addEventListener("DOMContentLoaded", () => {

    // --- 1. Seletores ---
    const carouselSlides = document.querySelector('.carrosel-slides');
    const slides = document.querySelectorAll('.carrosel-slides img');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.carousel-dots');
    const carouselWrapper = document.querySelector('.carrosel-wrapper'); // Para o auto-play

    if (!carouselSlides || slides.length === 0 || !prevBtn || !nextBtn || !dotsContainer || !carouselWrapper) {
        console.error("Erro: Não foi possível encontrar os elementos do carrossel.");
        return;
    }

    // --- 2. Estado ---
    let currentSlideIndex = 0;
    const totalSlides = slides.length;
    let slideWidth = slides[0].clientWidth;

    // --- 3. Dots ---
    function createDots() {
        dotsContainer.innerHTML = '';
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            dot.setAttribute('data-index', index);
            dotsContainer.appendChild(dot);
        });

        dotsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('dot')) {
                const index = parseInt(e.target.dataset.index, 10);
                // PAUSA o auto-play ao clicar manualmente
                stopAutoPlay(); 
                goToSlide(index);
                // Opcional: Reinicia o auto-play após um pequeno delay
                setTimeout(startAutoPlay, 5000); 
            }
        });
    }

    function updateDots(index) {
        const dots = document.querySelectorAll('.dot');
        dots.forEach(dot => {
            dot.classList.remove('active');
            if (parseInt(dot.dataset.index, 10) === index) {
                dot.classList.add('active');
            }
        });
    }

    // --- 4. Função Principal de Navegação ---
    function goToSlide(index) {
        slideWidth = slides[0].clientWidth;
        
        const offset = -index * slideWidth;
        carouselSlides.style.transform = `translateX(${offset}px)`;
        
        currentSlideIndex = index;
        
        updateDots(index);
    }

    // --- 5. Funções dos Botões ---
    function nextSlide() {
        const newIndex = (currentSlideIndex + 1) % totalSlides;
        goToSlide(newIndex);
    }

    function prevSlide() {
        const newIndex = (currentSlideIndex - 1 + totalSlides) % totalSlides;
        goToSlide(newIndex);
    }

    // --- 6. Auto-Play Logic ---
    const tempoDeTroca = 3000; // 3 segundos
    let slideInterval;

    function startAutoPlay() {
        stopAutoPlay();
        slideInterval = setInterval(nextSlide, tempoDeTroca);
    }

    function stopAutoPlay() {
        clearInterval(slideInterval);
    }

    // --- 7. Event Listeners ---
    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        nextSlide();
        setTimeout(startAutoPlay, 3000); 
    });

    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        prevSlide();
        setTimeout(startAutoPlay, 3000);
    });
    
    // Pausa e Continua no hover
    carouselWrapper.addEventListener('mouseenter', stopAutoPlay);
    carouselWrapper.addEventListener('mouseleave', startAutoPlay);

    // Reajusta o slide se a janela mudar
    window.addEventListener('resize', () => {
        createDots(); 
        goToSlide(currentSlideIndex);
    });

    // --- 8. INICIALIZAÇÃO ---
    createDots(); 
    goToSlide(0); 
    startAutoPlay(); // Inicia o carrossel automático
});


// ====================================================================
// BLOCO 2: CURIOSIDADES (Código para o botão de curiosidades)
// ====================================================================
document.addEventListener('DOMContentLoaded', (event) => {

    // 1. Encontrar os elementos no HTML
    const botao = document.getElementById('btn-curiosidade');
    const container = document.getElementById('container-curiosidade');
    const texto = document.getElementById('texto-curiosidade');

    // Se o botão não existir nesta página, pare o script
    if (!botao) return; 

    // 2. Lista de curiosidades
    const curiosidades = [
        "A cidade de Roma tem sua própria fonte de água potável gratuita, os 'nasoni' (narigões), pequenas fontes espalhadas pela cidade.",
        "Existe um país inteiro dentro de Roma: a Cidade do Vaticano, o menor país do mundo.",
        "O Coliseu já foi usado como um castelo e até mesmo como um cemitério na Idade Média.",
        "A lenda diz que Roma foi fundada pelos gêmeos Rômulo e Remo, que foram amamentados por uma loba.",
        "O primeiro 'shopping center' do mundo foi o Mercado de Trajano, construído em Roma por volta de 110 d.C.",
        "Roma tem uma lei que permite que gatos vivam sem perturbações no local onde nasceram. Você verá muitos nas ruínas!",
        "A tradição de jogar uma moeda na Fontana di Trevi arrecada cerca de 3.000 euros por dia, que são doados para caridade."
    ];

    // Esta variável vai guardar qual foi a última curiosidade mostrada
    let ultimoIndice = -1;

    // 3. O que fazer quando o botão for clicado
    botao.addEventListener('click', (e) => {
        e.preventDefault(); 

        // 4. Sortear uma curiosidade GARANTINDO que seja diferente da última
        let indiceSorteado;

        do {
            indiceSorteado = Math.floor(Math.random() * curiosidades.length);
        } while (indiceSorteado === ultimoIndice);

        // 5. Agora temos um índice novo. Guardamos ele e mostramos a curiosidade
        ultimoIndice = indiceSorteado;
        const curiosidadeSorteada = curiosidades[indiceSorteado];

        // 6. Mostrar a curiosidade no card
        texto.textContent = curiosidadeSorteada;
        container.style.display = 'block';

        // 7. Rolar a tela suavemente até o card que acabou de aparecer
        container.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });

});

// ====================================================================
// BLOCO 3: LIGHTBOX DA GALERIA (Modal para ver imagens grandes)
// ====================================================================
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Encontrar os elementos no HTML
    const modal = document.getElementById("lightbox-modal");
    const modalImg = document.getElementById("lightbox-image");
    const closeBtn = document.querySelector(".lightbox-close");
    const galleryImages = document.querySelectorAll(".gallery-item img");

    // Se não houver imagens de galeria, pare o script
    if (galleryImages.length === 0) return; 

    // 2. Adicionar um "ouvinte de clique" para CADA imagem da galeria
    galleryImages.forEach(img => {
        img.addEventListener("click", () => {
            modal.style.display = "block"; 
            modalImg.src = img.src; 
        });
    });

    // 3. Função para fechar o modal
    function closeModal() {
        modal.style.display = "none";
    }

    // 4. Adicionar evento de clique no botão de fechar (o "X")
    if (closeBtn) {
        closeBtn.addEventListener("click", closeModal);
    }

    // 5. Fechar o modal se o usuário clicar no fundo preto
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
});


// ====================================================================
// BLOCO 4: LOADER DE CARREGAMENTO (Esconde o loader após 7 segundos/load)
// ====================================================================
const loaderContainer = document.getElementById('loader-container');
// Tempo Mínimo (800ms)
const TEMPO_MINIMO_LOADER = 800; 

// 1. Espera o carregamento TOTAL da página (incluindo imagens)
const carregamentoCompleto = new Promise(resolve => {
    window.addEventListener('load', resolve);
});

// 2. Espera o tempo mínimo
const tempoMinimoAtingido = new Promise(resolve => {
    setTimeout(resolve, TEMPO_MINIMO_LOADER);
});

// 3. O loader some SOMENTE quando as duas condições acima forem satisfeitas.
if (loaderContainer) { // Verifica se o loader existe na página
    Promise.all([carregamentoCompleto, tempoMinimoAtingido])
        .then(() => {
            // Inicia a transição de desaparecimento (opacidade)
            loaderContainer.classList.add('hidden');

            // Remove o elemento após o tempo da transição (0.5s)
            setTimeout(() => {
                loaderContainer.style.display = 'none';
            }, 500); 
        })
        .catch(error => {
            console.error("Erro ao finalizar o carregamento:", error);
            loaderContainer.style.display = 'none';
        });
}


// ====================================================================
// BLOCO 5: MODO DE PREPARO DE RECEITAS (Página de comidas)
// ====================================================================

document.addEventListener("DOMContentLoaded", () => {
    // Localiza todos os botões de receita pela classe 'btn-receita'
    const botoesReceita = document.querySelectorAll('.btn-receita');

    // Itera sobre cada botão encontrado
    botoesReceita.forEach(botao => {
        // Adiciona um evento de clique a cada botão
        botao.addEventListener('click', () => {
            
            // O conteúdo da receita é o elemento logo após o botão
            const content = botao.nextElementSibling;

            // Alterna a classe 'active' no conteúdo, fazendo-o aparecer ou sumir (definido no CSS)
            content.classList.toggle('active');

            // Atualiza o texto do botão
            if (content.classList.contains('active')) {
                botao.textContent = 'Ocultar Modo de Preparo';
            } else {
                botao.textContent = 'Ver Modo de Preparo';
            }
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    // Seleciona todos os botões que têm a classe 'btn-toggle-curiosidade'
    const toggleButtons = document.querySelectorAll('.btn-toggle-curiosidade');

    // Itera sobre cada botão encontrado
    toggleButtons.forEach(button => {
        
        // Salva o texto original do botão (ex: "CURIOSIDADE DO COLISEU")
        const originalText = button.querySelector('span').textContent;

        button.addEventListener('click', () => {
            
            // O conteúdo da curiosidade é o elemento que segue o botão (irmão próximo)
            const content = button.nextElementSibling;

            // Se o conteúdo da curiosidade for encontrado:
            if (content && content.classList.contains('curiosidade-content')) {
                
                // 1. Alterna a visibilidade (exibe ou esconde)
                if (content.style.display === 'none' || content.style.display === '') {
                    // MOSTRAR
                    content.style.display = 'block';
                    button.querySelector('span').textContent = 'ESCONDER CURIOSIDADE'; // Atualiza o texto do botão
                    
                    // 2. Rola a tela suavemente para o card que acabou de se expandir
                    content.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center' // 'center' é melhor para que o card fique no meio da tela
                    });
                } else {
                    // ESCONDER
                    content.style.display = 'none';
                    // Restaura o texto original salvo
                    button.querySelector('span').textContent = originalText;
                }
            }
        });
    });
});