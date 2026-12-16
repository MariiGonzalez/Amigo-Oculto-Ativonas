import { supabase } from './supabaseClient.js';

const { data } = await supabase
    .from('indicadoras')
    .select('*')
    .order('nome', { ascending: true });


const faixafilme = document.getElementById('faixaFilme');

data.forEach((indicadora) => {

    let nome = indicadora.nome;
    let filme = indicadora.filme;
    let foto_filme = indicadora.foto_filme;

    const faixaFilmeHtml = `
    <div class="faixa">
        <div class="imagem-wrapper">
            <a href="indicada.html?id=${encodeURIComponent(indicadora.id ?? '')}"><img src="${foto_filme}" alt="Foto do Filme"></a>
        </div>
        <div class="faixa-texto">
            <div class="nome-atriz">${nome}</div>
            <div class="filme">${filme}</div>
        </div>
    </div>
    `;

    faixafilme.insertAdjacentHTML('beforeend', faixaFilmeHtml);
});


