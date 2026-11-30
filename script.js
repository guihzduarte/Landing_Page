const toggleButton = document.getElementById('dark-mode-toggle');
const body = document.body;

toggleButton.addEventListener('click', () => {

    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️ Modo Claro';
    } else {
        toggleButton.textContent = '🌙 Modo Escuro';
    }
});

function registrarInteresse(modeloCarro) {
    alert(`Interesse registrado para: ${modeloCarro}! Um consultor entrará em contato.`);
}
