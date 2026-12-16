import { supabase } from './supabaseClient.js';

const ficha_rascunho = 'rascunho';

// Pega os parâmetros da URL atual
const params = new URLSearchParams(window.location.search);
const idIndicadora = params.get('id');

const botao = document.getElementById('submitIndicacao');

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

    try {
        const parsed = JSON.parse(bruto);
        if (idIndicadora) {
            parsed.id = idIndicadora;
            sessionStorage.setItem(ficha_rascunho, JSON.stringify(parsed));
        }
        return { ...padrao, ...parsed };
    } catch (e) {
        console.error('Erro ao ler rascunho do sessionStorage:', e);
        return padrao;
    }

};

async function carregarDetalhes() {

    document.addEventListener('click', (event) => {
        const pagPergunta = event.target.closest('a.pergunta');
        if (!pagPergunta) return;

        event.preventDefault();

        const paragrafo = pagPergunta.querySelector('p');
        const idParagrafo = paragrafo ? paragrafo.id : '';

        window.location.href = "quiz.html?id=" + encodeURIComponent(idIndicadora ?? '') + "&pergunta=" + encodeURIComponent(idParagrafo ?? '');
    });

    const rasc = obterRasculho();
    const idsPerguntas = Array.from(document.querySelectorAll('.perguntas-box-misterio p[id]'));

    //Retorna array com id das perguntas
    const idPerguntaArray = idsPerguntas
        .map((p) => p.id.trim())
        .filter((val) => val !== null && val !== undefined && val !== '');


    const { data, error } = await supabase
        .from('respostas')
        .select('label_resp,id')
        .order('pergunta_rel', { ascending: true });

    if (error) {
        console.error('Erro ao buscar resposta:', error);
        return;
    }

    const mapaRespostas = new Map((data || []).map((item) => [String(item.id), item]));


    idPerguntaArray.forEach((p) => {
        const idPergunta = p;
        if (!idPergunta) return;        

        if (rasc[idPergunta]) {
            const jsonResp = mapaRespostas.get(String(rasc[idPergunta]));

            if (jsonResp) {
                setHtml(idPergunta, jsonResp.label_resp);
            }
        }
    })

    botao.addEventListener('click', () => {
        event.preventDefault();
        window.location.href = "filmes.html?id=" + encodeURIComponent(idIndicadora ?? '');
    });
};

document.addEventListener('DOMContentLoaded', () => {
    carregarDetalhes();
});

function setHtml(alvo, valor) {
    const el = typeof alvo === 'string' ? document.getElementById(alvo) : alvo;
    if (!el) {
        console.warn('Elemento não encontrado para innerHTML:', alvo);
        return false;
    }
    el.innerHTML = valor ?? '';
    return true;
}

