// Bloquear seleção de datas passadas e iniciar mostrando apenas "Unhas"
document.addEventListener('DOMContentLoaded', () => {
    const campoData = document.getElementById('data');
    if (campoData) {
        const hoje = new Date().toISOString().split('T')[0];
        campoData.setAttribute('min', hoje);
    }

    const botaoUnhas = document.querySelector('.filtro-btn');
    if (botaoUnhas) {
        filtrarCatalogo('unhas', botaoUnhas);
    }
});

// Filtro do Catálogo (apenas Unhas e Cabelos)
function filtrarCatalogo(categoria, botaoClicado) {
    const cards = document.querySelectorAll('.servico-card');
    const botoes = document.querySelectorAll('.filtro-btn');

    botoes.forEach(btn => btn.classList.remove('ativo-custom'));
    botaoClicado.classList.add('ativo-custom');

    cards.forEach(card => {
        if (card.dataset.categoria === categoria) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// Selecionar serviço direto do card e rolar até o formulário
function selecionarServico(nomeServico) {
    const select = document.getElementById('servico');
    select.value = nomeServico;
    document.getElementById('agendamento').scrollIntoView({ behavior: 'smooth' });
}

// Enviar agendamento formatado para o WhatsApp
function enviarWhatsApp(event) {
    event.preventDefault();

    // COLOQUE AQUI O NÚMERO DO SALÃO (apenas números, com DDI 55 e DDD)
    const numeroSalao = "5511999999999";

    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const servico = document.getElementById('servico').value;
    const dataRaw = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;

    // Formatar data para DD/MM/AAAA
    const dataFormatada = dataRaw.split('-').reverse().join('/');

    const mensagem = `Olá! Gostaria de agendar um horário na Andressa & Queens:%0A%0A` +
                     `*Nome:* ${nome}%0A` +
                     `*Telefone:* ${telefone}%0A` +
                     `*Serviço:* ${servico}%0A` +
                     `*Data:* ${dataFormatada}%0A` +
                     `*Horário:* ${horario}`;

    window.open(`https://wa.me/${numeroSalao}?text=${mensagem}`, '_blank');
}