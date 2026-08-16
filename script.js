// transição da navbar de verde para transparente
window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            // Se o scroll passar de 50px de altura, adiciona a classe 'ativa', se não, remove
            if (window.scrollY > 200) {
                navbar.classList.add('active');
            } else {
                navbar.classList.remove('active');
            }
        });
        // section planos fade in
        document.addEventListener("DOMContentLoaded", () => {
    // Seleciona a sua seção de planos
    const secaoPlanos = document.querySelector('.planos');

    // Se a seção existir na página, ativa o observador
    if (secaoPlanos) {
        const observador = new IntersectionObserver((entradas, observador) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('active'); // Adiciona o .active no CSS
                    observador.unobserve(entrada.target);   // Roda a animação só uma vez
                }
            });
        }, {
            threshold: 0.15, // Dispara quando 15% da seção aparecer
            rootMargin: "0px 0px -50px 0px"
        });

        observador.observe(secaoPlanos);
    }
});

const botao = document.getElementById('btn-verificar');
const inputCep = document.getElementById('cep-input');
const divResultado = document.getElementById('resultado-cep');
const spanRua = document.getElementById('rua-usuario');

botao.addEventListener('click', () => {
    const cep = inputCep.value.replace(/\D/g, ''); // Remove traços se houver

    if (cep.length === 8) {
        // Busca na API pública de CEP
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    // 1. Coloca o nome da rua coletado da API dentro do texto
                    spanRua.innerText = `${data.logradouro}, ${data.bairro}`;
                    
                    // 2. Remove a classe que esconde, fazendo o bloco aparecer com o efeito do CSS!
                    divResultado.classList.remove('hidden');
                } else {
                    alert("CEP não encontrado!");
                    divResultado.classList.add('hidden'); // Garante que continua escondido
                }
            });
    } else {
        alert("Por favor, digite um CEP válido com 8 números.");
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const ul = navbar.querySelector('ul');
    const areaBtn = navbar.querySelector('.area');

    // 1. Cria o botão hambúrguer no seu padrão sem alterar o HTML original
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.setAttribute('aria-label', 'Abrir Menu');
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    navbar.appendChild(hamburger);

    // 2. Cria o container do menu mobile juntando sua <ul> e seu link .area
    const navMenu = document.createElement('div');
    navMenu.className = 'nav-menu';
    navMenu.appendChild(ul);
    if (areaBtn) navMenu.appendChild(areaBtn);
    navbar.appendChild(navMenu);

    // 3. Evento para abrir/fechar o menu ao clicar no hambúrguer
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    // 4. Fecha o menu ao clicar em qualquer item (Inicio, Planos, etc.)
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    // 5. Fecha se clicar fora da navbar
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target)) {
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
        }
    });
});
