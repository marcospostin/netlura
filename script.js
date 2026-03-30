// Seleciona elementos
const button = document.getElementById('theme-toggle');
const root = document.documentElement;

// Pega tema salvo
const savedTheme = localStorage.getItem('theme');

// Detecta preferência do sistema
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

// Define tema inicial
if (savedTheme === 'light') {
    root.classList.add('light');
    button.textContent = '☀️';
} else if (savedTheme === 'dark') {
    root.classList.remove('light');
    button.textContent = '🌙';
} else {
    // Se nunca salvou, usa o sistema
    if (prefersLight) {
        root.classList.add('light');
        button.textContent = '☀️';
    } else {
        button.textContent = '🌙';
    }
}

// Evento de clique
button.addEventListener('click', () => {
    root.classList.toggle('light');

    const isLight = root.classList.contains('light');

    // Atualiza ícone
    button.textContent = isLight ? '☀️' : '🌙';

    // Salva preferência
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Seleciona todos os perfis clicáveis
const perfis = document.querySelectorAll('.perfil');

perfis.forEach(perfil => {
    perfil.addEventListener('click', () => {

        const nome = perfil.querySelector('figcaption').textContent;
        const imagem = perfil.querySelector('img').src;

        // ⚠️ IMPORTANTE: usar os mesmos nomes do catálogo
        localStorage.setItem('perfilAtivoNome', nome);
        localStorage.setItem('perfilAtivoImagem', imagem);
    });
});
