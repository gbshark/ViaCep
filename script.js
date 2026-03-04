const btnBuscar = document.getElementById('btnBuscar');
const btnLimpar = document.getElementById('btnLimpar');
const inputCep = document.getElementById('cepInput');
const resultadoDiv = document.getElementById('resultado');

btnBuscar.addEventListener('click', () => {
    const cep = inputCep.value.replace(/\D/g, ''); // Remove qualquer coisa que não seja número

    if (cep.length !== 8) {
        alert("Por favor, digite um CEP válido com 8 dígitos.");
        return;
    }

    // O FETCH: A mágica acontece aqui
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(dados => {
            if (dados.erro) {
                resultadoDiv.innerHTML = "<p style='color:red;'>CEP não encontrado!</p>";
            } else {
                // Montando o HTML para exibir na tela
                resultadoDiv.innerHTML = `
                    <p><strong>CEP:</strong> ${dados.cep}</p>
                    <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
                    <p><strong>Bairro:</strong> ${dados.bairro}</p>
                    <p><strong>Cidade:</strong> ${dados.localidade}</p>
                    <p><strong>Estado:</strong> ${dados.uf}</p>
                `;
            }
        })
        .catch(error => {
            console.error("Erro na requisição:", error);
            alert("Erro ao buscar o CEP. Tente novamente.");
        });
});

// Lógica para limpar tudo
btnLimpar.addEventListener('click', () => {
    inputCep.value = "";
    resultadoDiv.innerHTML = "";
});