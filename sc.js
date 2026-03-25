function toggleMenu() {
    var menu = document.querySelector('.menu');
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function conhecer() {
    alert("Você será redirecionado para conhecer a Contábil Norte!");
}

// Animação para os números crescerem
let anos = 0, clientes = 0, vidas = 0;
let maxAnos = 10, maxClientes = 500, maxVidas = 1000;

function animateNumbers() {
    let interval = setInterval(() => {
        if (anos < maxAnos) anos++;
        if (clientes < maxClientes) clientes += 10;
        if (vidas < maxVidas) vidas += 20;
        
        document.getElementById("anos").textContent = anos;
        document.getElementById("clientes").textContent = clientes;
        document.getElementById("vidas").textContent = vidas;
        
        if (anos >= maxAnos && clientes >= maxClientes && vidas >= maxVidas) {
            clearInterval(interval);
        }
    }, 50);
}

// Inicia a animação ao carregar a página

window.onload = animateNumbers;

document.querySelector('.more-news-btn').addEventListener('click', function() {
    alert("Carregando mais notícias...");
});
