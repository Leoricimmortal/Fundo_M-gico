// Elementos do DOM
const generateBtn = document.getElementById('generate-btn');
const description = document.getElementById('description');
const htmlCode = document.getElementById('html-code');
const cssCode = document.getElementById('css-code');
const codeOutput = document.getElementById('code-output');
const btnText = document.getElementById('btn-text');

// URL do webhook N8N
const WEBHOOK_URL = 'https://ricardotester.app.n8n.cloud/webhook/15acfdbb-b448-4767-a4d0-b95c3c5c2367';

// Função para gerar o background
async function gerarBackground(descricaoUsuario) {
    try {
        const resposta = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                description: descricaoUsuario
            })
        });

        if (!resposta.ok) {
            throw new Error('Erro na resposta do servidor');
        }

        const dados = await resposta.json();

        // Validação dos dados recebidos
        if (!dados.gradient || !dados.htmlCode || !dados.cssCode) {
            throw new Error('Resposta incompleta da API');
        }

        return dados;

    } catch (erro) {
        console.error('Erro:', erro);
        throw erro;
    }
}

// Evento de clique no botão
generateBtn.addEventListener('click', async function (e) {
    e.preventDefault();

    const textoUsuario = description.value.trim();

    if (textoUsuario === '') {
        alert('Por favor, descreva o background que você deseja!');
        return;
    }

    // Mostrar loading
    generateBtn.disabled = true;
    btnText.textContent = '⏳ Gerando magia...';

    try {
        // Chamar o webhook
        const resultado = await gerarBackground(textoUsuario);

        // 🎨 MUDA O FUNDO COM ANIMAÇÃO
        const gradient = resultado.gradient;

        // Aplica o gradiente
        document.body.style.background = gradient;

        // Adiciona animação se for gradiente
        if (gradient.includes('gradient')) {
            document.body.style.backgroundSize = '400% 400%';
            document.body.style.animation = 'gradient-wave 15s ease infinite';
        }

        // Mostrar os códigos
        htmlCode.textContent = resultado.htmlCode;
        cssCode.textContent = resultado.cssCode;

        // Mostrar seção de códigos com animação
        codeOutput.classList.add('show');

        // Scroll suave para os códigos
        setTimeout(() => {
            codeOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 300);

    } catch (erro) {
        alert('Erro ao gerar o background. Verifique sua conexão e tente novamente!');
        console.error(erro);
    } finally {
        // Restaurar botão
        generateBtn.disabled = false;
        btnText.textContent = '✨ Gerar Background Mágico';
    }
});

// Função para copiar código
function copiarCodigo(tipoCodigo) {
    let textoParaCopiar;

    if (tipoCodigo === 'html') {
        textoParaCopiar = htmlCode.textContent;
    } else if (tipoCodigo === 'css') {
        textoParaCopiar = cssCode.textContent;
    }

    navigator.clipboard.writeText(textoParaCopiar)
        .then(() => {
            console.log('Código copiado com sucesso!');
        })
        .catch(err => {
            console.error('Erro ao copiar:', err);
        });
}

// Botões de copiar
const botoesCopiar = document.querySelectorAll('.copy-btn');

botoesCopiar.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const tipo = botao.getAttribute('data-copy');
        copiarCodigo(tipo);

        // Feedback visual
        const textoOriginal = botao.textContent;
        botao.textContent = '✓ Copiado!';
        botao.classList.add('copied');

        setTimeout(function () {
            botao.textContent = textoOriginal;
            botao.classList.remove('copied');
        }, 2000);
    });
});

// Permitir enviar com Enter (Ctrl+Enter)
description.addEventListener('keydown', function (e) {
    if (e.ctrlKey && e.key === 'Enter') {
        generateBtn.click();
    }
});