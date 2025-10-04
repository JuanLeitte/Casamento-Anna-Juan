document.addEventListener('DOMContentLoaded', () => {
    const envelopeContainer = document.getElementById('envelope-container');
    const openButton = document.getElementById('open-button');
    const conviteAbertoContainer = document.getElementById('convite-aberto-container');

    openButton.addEventListener('click', () => {
        // 1. Esconde o envelope com uma animação
        envelopeContainer.classList.add('fade-out');

        // Adiciona um pequeno atraso para a animação do fade-out ocorrer
        setTimeout(() => {
            envelopeContainer.classList.add('hidden'); // Oculta completamente após a animação
            
            // 2. Remove a classe hidden do convite aberto
            conviteAbertoContainer.classList.remove('hidden');
            
            // Força um reflow para garantir que a transição de opacidade funcione
            // Adiciona a classe 'visible' um pouco depois para que a transição seja aplicada
            setTimeout(() => {
                conviteAbertoContainer.classList.add('visible');
                // Opcional: Rolar para o topo do convite aberto se ele for muito longo
                conviteAbertoContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 50); // Pequeno atraso para o CSS aplicar as propriedades iniciais antes da transição
            
        }, 800); // Tempo correspondente à duração da transição do fade-out (0.5s + um extra)
    });
});