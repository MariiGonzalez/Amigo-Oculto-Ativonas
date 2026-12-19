import { supabase } from './supabaseClient.js';

const params = new URLSearchParams(window.location.search);
const idIndicadora = params.get('id');
const idIndicada = params.get('id_indicada');

const ficha_rascunho = 'rascunho';
const botao = document.getElementById('inicio');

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

// Info Indicadora
const attIndicadora = {
    indicou: idIndicada
}

// Info Indicada
const rasc = obterRasculho();

const attIndicada = {
    vestido_usaria: rasc.vestido_usaria || null,
    genero_filme: rasc.genero_filme || null,
    filme_preferido: rasc.filme_preferido || null,
    teria_affair: rasc.teria_affair || null,
    sentaria_premiacao: rasc.sentaria_premiacao || null,
    musica_carro: rasc.musica_carro || null,
    trilha_sonora: rasc.trilha_sonora || null,
    classificacao_indicativa: rasc.classificacao_indicativa || null,
    categoria_ganharia: rasc.categoria_ganharia || null,
    reacao_ganhar: rasc.reacao_ganhar || null,
    bordao: rasc.bordao || null,
    apresentaria_filme: rasc.apresentaria_filme || null,
    aviso: rasc.aviso || null,
    papel_amizade: rasc.papel_amizade || null,
    reacao_perder: rasc.reacao_perder || null,
    protagonista: rasc.protagonista || null,
    entrevistada: rasc.entrevistada || null
}

const { data: indicadora } = await supabase
    .from('indicadoras')
    .update(attIndicadora)
    .eq('id', idIndicadora)
    .select();


const { data: indicada } = await supabase
    .from('indicadoras')
    .update(attIndicada)
    .eq('id', idIndicada)
    .select('*')
    .maybeSingle();

document.getElementById('filmeAtriz').innerHTML = indicada.filme;
document.getElementById('nomeAtriz').innerHTML = indicada.nome;
document.getElementById('imagemGala').innerHTML = `<img src="${indicada.foto_gala}" alt="Foto Gala">`;
document.getElementById('imagemPoster').innerHTML = `<img src="${indicada.foto_poster}" alt="Foto Poster" id="fotoPoster">`;

const musicaCarro = indicada.musica_carro;

const { data: respMusica } = await supabase
    .from('respostas')
    .select('*')
    .eq('id', musicaCarro)
    .maybeSingle();

if (musicaCarro) {
    const nomeMusica = respMusica.label_resp + ".mp3";
    const musica = new Audio(nomeMusica);
    musica.play();
}

botao.addEventListener('click', () => {
    event.preventDefault();
    sessionStorage.removeItem(ficha_rascunho);
    window.location.href = "index.html";
});

if (idIndicada == "36f04acb-0071-422d-a980-da622c33aad5") {
    const poster = document.getElementById('fotoPoster');

    poster.addEventListener('click', () => {
        document.getElementById("fotoPoster").src = "Poster_Rafa_2.svg";
    });
}









//const url = "poster.html?id=" + encodeURIComponent(idIndicadora ?? '') + "&id_indicada=";