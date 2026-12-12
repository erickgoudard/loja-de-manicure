// Bloquear seleção de datas passadas (fuso horário local) e iniciar mostrando apenas "Unhas"
document.addEventListener('DOMContentLoaded', () => {
    const campoData = document.getElementById('data');
    if (campoData) {
        const agora = new Date();
        const hoje = new Date(agora.getTime() - agora.getTimezoneOffset() * 60000)
            .toISOString()
            .split('T')[0];
        campoData.setAttribute('min', hoje);
    }

    const botaoUnhas = document.querySelector('.filtro-btn');
    if (botaoUnhas) {
        filtrarCatalogo('unhas', botaoUnhas);
    }
});

// Filtro do Catálogo (Unhas, Cabelos e Pés)
function filtrarCatalogo(categoria, botaoClicado) {
    const cards = document.querySelectorAll('.servico-card');
    const botoes = document.querySelectorAll('.filtro-btn');

    botoes.forEach(btn => btn.classList.remove('ativo-custom'));
    if (botaoClicado) {
        botaoClicado.classList.add('ativo-custom');
    }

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
    if (select) {
        select.value = nomeServico;
    }
    const agendamento = document.getElementById('agendamento');
    if (agendamento) {
        agendamento.scrollIntoView({ behavior: 'smooth' });
    }
}

// Enviar agendamento formatado para o WhatsApp
function enviarWhatsApp(event) {
    event.preventDefault();

    // COLOQUE AQUI O NÚMERO DO SALÃO (apenas números, com DDI 55 e DDD)
    const numeroSalao = "5511999999999";

    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const servico = document.getElementById('servico').value;
    const dataRaw = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;

    // Formatar data para DD/MM/AAAA
    const dataFormatada = dataRaw.split('-').reverse().join('/');

    const mensagem = `Olá! Gostaria de agendar um horário na Andressa & Queens:\n\n` +
                     `*Nome:* ${nome}\n` +
                     `*Telefone:* ${telefone}\n` +
                     `*Serviço:* ${servico}\n` +
                     `*Data:* ${dataFormatada}\n` +
                     `*Horário:* ${horario}`;

    window.open(`https://wa.me/${numeroSalao}?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener,noreferrer');
}
