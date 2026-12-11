script.js

const avanca = document.querySelectorAll('.btn-proximo');

avanca.forEach(button => {
    button.addEventListener('click', function() {

        const atual = document.querySelector('.ativo');

        const proximoPasso = 'passo-' + this.getAttribute('data-proximo');

        atual.classList.remove('ativo');

        document.getElementById(proximoPasso).classList.add('ativo');

    });
});

const reiniciar = document.querySelectorAll('.btn-reiniciar');

reiniciar.forEach(button => {
    button.addEventListener('click', function() {

        const atual = document.querySelector('.ativo');

        atual.classList.remove('ativo');

        document.getElementById('passo-0').classList.add('ativo');

    });
});
