import { supabase } from './supabaseClient.js';

// Pega os parâmetros da URL atual
const params = new URLSearchParams(window.location.search);
const idIndicadora = params.get('id');
const pergunta = params.get('pergunta');

const ficha_rascunho = 'rascunho';

const resposta = document.getElementById('resposta');

const botao = document.getElementById('submitResp');

// Carregar perguntas
async function carregarDetalhes() {
    if (!idIndicadora) {
        console.error('Nenhum ID informado na URL.');
        return;
    }

    // Busca apenas a pessoa com esse ID no Supabase
    const { data: indicadora, error: errorIndicadora } = await supabase
        .from('indicadoras')
        .select('*')
        .eq('id', idIndicadora)
        .maybeSingle();

    if (errorIndicadora) {
        console.error('Erro ao buscar detalhes:', error);
        return;
    }

    if (!indicadora) {
        console.log('Indicadora não encontrada.');
        return;
    }

    document.getElementById('indicadora').innerHTML = indicadora.nome;

    // Busca a pergunta
    // apresentaria_filme
    if (pergunta === "apresentaria_filme") {
        document.getElementById('pergunta').innerHTML = "Qual famoso apresentaria o filme dela no Oscar?";
    }
    // aviso
    if (pergunta === "aviso") {
        document.getElementById('pergunta').innerHTML = "Qual aviso seria exibido antes do filme dela começar?";
    }
    //bordao
    if (pergunta === "bordao") {
        document.getElementById('pergunta').innerHTML = "Qual seria o bordão dela?";
    }
    //categoria_ganharia
    if (pergunta === "categoria_ganharia") {
        document.getElementById('pergunta').innerHTML = "Qual outra categoria do Oscar seu filme certamente ganharia?";
    }
    //classificacao_indicativa
    if (pergunta === "classificacao_indicativa") {
        document.getElementById('pergunta').innerHTML = "Qual seria a classificação indicativa do filme dela?";
    }
    //entrevistada
    if (pergunta === "entrevistada") {
        document.getElementById('pergunta').innerHTML = "Por quem ela seria entrevistada no tapete vermelho?";
    }
    //filme_preferido
    if (pergunta === "filme_preferido") {
        document.getElementById('pergunta').innerHTML = "Qual o filme preferido dela?";
    }
    //genero_filme
    if (pergunta === "genero_filme") {
        document.getElementById('pergunta').innerHTML = "Qual o gênero do filme dela?";
    }
    //musica_carro
    if (pergunta === "musica_carro") {
        document.getElementById('pergunta').innerHTML = "Qual musica ela escutaria no carro indo pro Oscar?";
    }
    //papel_amizade
    if (pergunta === "papel_amizade") {
        document.getElementById('pergunta').innerHTML = "Se a nossa amizade fosse um filme, qual seria o papel de elenco dela?";
    }
    //protagonista
    if (pergunta === "protagonista") {
        document.getElementById('pergunta').innerHTML = "Qual tipo de protagonista ela seria?";
    }
    //reacao_ganhar
    if (pergunta === "reacao_ganhar") {
        document.getElementById('pergunta').innerHTML = "Qual figurinha definiria a reação dela ao ganhar o Oscar?";
    }
    //reacao_perder
    if (pergunta === "reacao_perder") {
        document.getElementById('pergunta').innerHTML = "Se ela perdesse o Oscar de forma inesperada, qual figurinha definiria a reação dela?";
    }
    //sentaria_premiacao
    if (pergunta === "sentaria_premiacao") {
        document.getElementById('pergunta').innerHTML = "Onde ela sentaria durante a premiação?";
    }
    //teria_affair
    if (pergunta === "teria_affair") {
        document.getElementById('pergunta').innerHTML = "Qual ator/atriz ela estaria tendo um affair?";
    }
    //trilha_sonora
    if (pergunta === "trilha_sonora") {
        document.getElementById('pergunta').innerHTML = "Qual seria a principal o tipo de trilha sonora do filme dela?";
    }
    //vestido_usaria
    if (pergunta === "vestido_usaria") {
        document.getElementById('pergunta').innerHTML = "Qual vestido ela usaria?";
    }

    const { data: respostaData, error: errorResposta } = await supabase
        .from('respostas')
        .select('*')
        .eq('pergunta_rel', pergunta)

    if (errorResposta) {
        console.error('Erro ao buscar pergunta:', errorResposta);
        return;
    }

    respostaData.forEach((resp) => {

        let img = resp.img;
        let label = resp.label_resp;
        let id = resp.id;
        let respostaHtml;

        if (resp.img) {
            respostaHtml = `
            <div class="resposta">
                <img src="${img}" alt="Foto resposta">
                <p id="${id}">${label}</p>
            </div> `;
        } else {
            respostaHtml = `
                <div class="resposta" >
                    <p id="${id}">${label}</p>
                </div> `;
        }

        resposta.insertAdjacentHTML('beforeend', respostaHtml);
    });

    const opcoes = document.querySelectorAll('.resposta');

    opcoes.forEach((opcao) => {
        opcao.addEventListener('click', () => {
            const valorJaSelecionado = opcao.classList.contains('selecionada');

            //Desmarcar
            opcoes.forEach((item) => {
                item.classList.remove('selecionada');
                const idResp =  null;

                salvarRascunho(pergunta, idResp);
            });


            if (!valorJaSelecionado) {
                opcao.classList.add('selecionada');

                const divResp = event.target.closest('div.resposta');
                if (!divResp) return;
                const labelResp = divResp.querySelector('p');
                const idResp = labelResp ? labelResp.id : '';

                salvarRascunho(pergunta, idResp);

            };
        });
    });

    botao.addEventListener('click', () => {
        event.preventDefault();
        window.location.href = "indicada_misterio.html?id=" + encodeURIComponent(idIndicadora ?? '');
    });
}

carregarDetalhes();

// Carrega rascunho ou cria um novo se não existir
function obterRasculho() {
    const bruto = sessionStorage.getItem(ficha_rascunho);
    const padrao = {
        id: idIndicadora || null,
        indicou: null,
        vestido_usaria: null,
        genero_filme: null,
        filme_preferido: null,
        teria_affair: null,
        sentaria_premiacao: null,
        musica_carro: null,
        trilha_sonora: null,
        classificacao_indicativa: null,
        categoria_ganharia: null,
        reacao_ganhar: null,
        bordao: null,
        apresentaria_filme: null,
        aviso: null,
        papel_amizade: null,
        reacao_perder: null,
        protagonista: null,
        entrevistada: null
    };

    if (!bruto) {
        sessionStorage.setItem(ficha_rascunho, JSON.stringify(padrao));
        return padrao;
    }

    const parsed = JSON.parse(bruto);
    if (idIndicadora) {
        parsed.id = idIndicadora;
        sessionStorage.setItem(ficha_rascunho, JSON.stringify(parsed));
    }
    return parsed;
}

// Salva resposta no rascunho
function salvarRascunho(pergunta, valor) {
    const rascunho = obterRasculho();
    rascunho[pergunta] = valor;
    sessionStorage.setItem(ficha_rascunho, JSON.stringify(rascunho));
    console.log('Rascunho salvo:', rascunho);
}
