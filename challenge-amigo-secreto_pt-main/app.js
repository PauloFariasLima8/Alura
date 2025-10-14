//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// Array para armazenar os nomes dos amigos
let listaDeAmigos = [];
        
// Função para adicionar um amigo à lista
function adicionarAmigo() {
    const inputAmigo = document.getElementById('amigo');
    const nomeAmigo = inputAmigo.value.trim();
    
    // Verificar se o nome não está vazio
    if (nomeAmigo === '') {
        alert('Por favor, digite um nome válido.');
        return;
    }
    
    // Adicionar o nome ao array
    listaDeAmigos.push(nomeAmigo);
    
    // Atualizar a lista visual
    atualizarListaAmigos();
    
    // Limpar o campo de entrada
    inputAmigo.value = '';
    inputAmigo.focus();
}

// Função para atualizar a lista visual de amigos
function atualizarListaAmigos() {
    const listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = '';
    
    // Adicionar cada amigo à lista com um botão de remover
    listaDeAmigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        
        const span = document.createElement('span');
        span.textContent = amigo;
        
        const button = document.createElement('button');
        button.textContent = 'Remover';
        button.onclick = function() {
            removerAmigo(index);
        };
        
        li.appendChild(span);
        li.appendChild(button);
        listaAmigos.appendChild(li);
    });
}

// Função para remover um amigo da lista
function removerAmigo(index) {
    listaDeAmigos.splice(index, 1);
    atualizarListaAmigos();
}

// Função para sortear um amigo secreto
function sortearAmigo() {
    // Verificar se há amigos na lista
    if (listaDeAmigos.length === 0) {
        alert('Adicione pelo menos um amigo para sortear!');
        return;
    }
    
    // Limpar resultados anteriores
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    
    // Sortear um índice aleatório
    const indiceSorteado = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceSorteado];
    
    // Exibir o resultado
    const li = document.createElement('li');
    li.textContent = `Amigo secreto: ${amigoSorteado}`;
    resultado.appendChild(li);
}

// Permitir adicionar amigos pressionando Enter
document.getElementById('amigo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarAmigo();
    }
});