import { supabase } from './supabaseClient.js';

// Pega os parâmetros da URL atual
const params = new URLSearchParams(window.location.search);
const idIndicadora = params.get('id');

const botao = document.getElementById('misterioClick');

botao.addEventListener('click', () => {
    event.preventDefault();
    window.location.href = "indicada_misterio.html?id=" + encodeURIComponent(idIndicadora ?? '');
});

async function carregarDetalhes() {
    if (!idIndicadora) {
        console.error('Nenhum ID informado na URL.');
        return;
    }

    // Busca apenas a pessoa com esse ID no Supabase
    const { data, error } = await supabase
        .from('indicadoras')
        .select('*')
        .eq('id', idIndicadora)
        .maybeSingle();

    if (error) {
        console.error('Erro ao buscar detalhes:', error);
        return;
    }

    if (!data) {
        console.log('Indicadora não encontrada.');
        return;
    }

    document.getElementById('nomeAtriz').innerHTML = data.nome;
    document.getElementById('imagemGala').innerHTML = `<img src="${data.foto_gala}" alt="Foto Gala">`;

    // Botão de poster
    const linhaPoster = document.getElementById('titulos');
    if (data.musica_carro) {
        const posterHtml = `<h3 id="cartaz">Cartaz</h3>`;
        linhaPoster.insertAdjacentHTML('beforeend', posterHtml);

        document.getElementById('imagemPoster').innerHTML = `<img src="${data.foto_poster}" alt="Foto Poster">`;

        const dialog = document.getElementById("popUp");
        const abrir = document.getElementById("cartaz");
        const fechar = document.getElementById("fechar");

        abrir.addEventListener("click", () => dialog.showModal());
        fechar.addEventListener("click", () => dialog.close());

        dialog.addEventListener("click", (e) => {
            if (e.target === dialog) dialog.close();
        })
    }



    // Busca a pessoa indicada, se houver
    if (data.indicou) {
        const { data: dataIndicada, error: errorIndicada } = await supabase
            .from('indicadoras')
            .select('*')
            .eq('id', data.indicou)
            .maybeSingle();

        if (errorIndicada) {
            console.error('Erro ao buscar pessoa indicada:', errorIndicada);
        }

        // Repare também no nome da coluna: nas outras partes você usou `data.nome` (e não `.name`)
        document.getElementById('indicou').innerHTML = `Indicou: ${dataIndicada ? dataIndicada.nome : '???'}`;
    } else {
        document.getElementById('indicou').innerHTML = 'Indicou: ???';
    }

    // Busca as perguntas e respostas da pessoa indicada
    //vestido_usaria
    if (data.vestido_usaria) {
        const { data: dataVestidoUsaria, error: errorVestidoUsaria } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.vestido_usaria)
            .maybeSingle();

        if (errorVestidoUsaria) {
            console.error('Erro ao buscar respostas:', errorVestidoUsaria);
            return;
        }
        document.getElementById('vestido_usaria').innerHTML = dataVestidoUsaria ? dataVestidoUsaria.label_resp : '???';
    } else {
        document.getElementById('vestido_usaria').innerHTML = '???';
    }

    //genero_filme
    if (data.genero_filme) {
        const { data: dataGeneroFilme, error: errorGeneroFilme } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.genero_filme)
            .maybeSingle();

        if (errorGeneroFilme) {
            console.error('Erro ao buscar respostas:', errorGeneroFilme);
            return;
        }
        document.getElementById('genero_filme').innerHTML = dataGeneroFilme ? dataGeneroFilme.label_resp : '???';
    } else {
        document.getElementById('genero_filme').innerHTML = '???';
    }

    //filme_preferido
    if (data.filme_preferido) {
        const { data: dataFilmePreferido, error: errorFilmePreferido } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.filme_preferido)
            .maybeSingle();

        if (errorFilmePreferido) {
            console.error('Erro ao buscar respostas:', errorFilmePreferido);
            return;
        }
        document.getElementById('filme_preferido').innerHTML = dataFilmePreferido ? dataFilmePreferido.label_resp : '???';
    } else {
        document.getElementById('filme_preferido').innerHTML = '???';
    }

    //teria_affair
    if (data.teria_affair) {
        const { data: dataTeriaAffair, error: errorTeriaAffair } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.teria_affair)
            .maybeSingle();

        if (errorTeriaAffair) {
            console.error('Erro ao buscar respostas:', errorTeriaAffair);
            return;
        }
        document.getElementById('teria_affair').innerHTML = dataTeriaAffair ? dataTeriaAffair.label_resp : '???';
    } else {
        document.getElementById('teria_affair').innerHTML = '???';
    }

    //sentaria_premiacao
    if (data.sentaria_premiacao) {
        const { data: dataSentariaPremiacao, error: errorSentariaPremiacao } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.sentaria_premiacao)
            .maybeSingle();

        if (errorSentariaPremiacao) {
            console.error('Erro ao buscar respostas:', errorSentariaPremiacao);
            return;
        }
        document.getElementById('sentaria_premiacao').innerHTML = dataSentariaPremiacao ? dataSentariaPremiacao.label_resp : '???';
    } else {
        document.getElementById('sentaria_premiacao').innerHTML = '???';
    }

    //musica_carro
    if (data.musica_carro) {
        const { data: dataMusicaCarro, error: errorMusicaCarro } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.musica_carro)
            .maybeSingle();

        if (errorMusicaCarro) {
            console.error('Erro ao buscar respostas:', errorMusicaCarro);
            return;
        }
        document.getElementById('musica_carro').innerHTML = dataMusicaCarro ? dataMusicaCarro.label_resp : '???';
    } else {
        document.getElementById('musica_carro').innerHTML = '???';
    }

    //trilha_sonora
    if (data.trilha_sonora) {
        const { data: dataTrilhaSonora, error: errorTrilhaSonora } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.trilha_sonora)
            .maybeSingle();

        if (errorTrilhaSonora) {
            console.error('Erro ao buscar respostas:', errorTrilhaSonora);
            return;
        }
        document.getElementById('trilha_sonora').innerHTML = dataTrilhaSonora ? dataTrilhaSonora.label_resp : '???';
    } else {
        document.getElementById('trilha_sonora').innerHTML = '???';
    }

    //classificacao_indicativa
    if (data.classificacao_indicativa) {
        const { data: dataClassificacaoIndicativa, error: errorClassificacaoIndicativa } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.classificacao_indicativa)
            .maybeSingle();

        if (errorClassificacaoIndicativa) {
            console.error('Erro ao buscar respostas:', errorClassificacaoIndicativa);
            return;
        }
        document.getElementById('classificacao_indicativa').innerHTML = dataClassificacaoIndicativa ? dataClassificacaoIndicativa.label_resp : '???';
    } else {
        document.getElementById('classificacao_indicativa').innerHTML = '???';
    }

    //categoria_ganharia
    if (data.categoria_ganharia) {
        const { data: dataCategoriaGanharia, error: errorCategoriaGanharia } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.categoria_ganharia)
            .maybeSingle();

        if (errorCategoriaGanharia) {
            console.error('Erro ao buscar respostas:', errorCategoriaGanharia);
            return;
        }
        document.getElementById('categoria_ganharia').innerHTML = dataCategoriaGanharia ? dataCategoriaGanharia.label_resp : '???';
    } else {
        document.getElementById('categoria_ganharia').innerHTML = '???';
    }

    //reacao_ganhar
    if (data.reacao_ganhar) {
        const { data: dataReacaoGanhar, error: errorReacaoGanhar } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.reacao_ganhar)
            .maybeSingle();

        if (errorReacaoGanhar) {
            console.error('Erro ao buscar respostas:', errorReacaoGanhar);
            return;
        }
        document.getElementById('reacao_ganhar').innerHTML = dataReacaoGanhar ? dataReacaoGanhar.label_resp : '???';
    } else {
        document.getElementById('reacao_ganhar').innerHTML = '???';
    }

    //bordao
    if (data.bordao) {
        const { data: dataBordao, error: errorBordao } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.bordao)
            .maybeSingle();

        if (errorBordao) {
            console.error('Erro ao buscar respostas:', errorBordao);
            return;
        }
        document.getElementById('bordao').innerHTML = dataBordao ? dataBordao.label_resp : '???';
    } else {
        document.getElementById('bordao').innerHTML = '???';
    }

    //apresentaria_filme
    if (data.apresentaria_filme) {
        const { data: dataApresentariaFilme, error: errorApresentariaFilme } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.apresentaria_filme)
            .maybeSingle();

        if (errorApresentariaFilme) {
            console.error('Erro ao buscar respostas:', errorApresentariaFilme);
            return;
        }
        document.getElementById('apresentaria_filme').innerHTML = dataApresentariaFilme ? dataApresentariaFilme.label_resp : '???';
    } else {
        document.getElementById('apresentaria_filme').innerHTML = '???';
    }

    //aviso
    if (data.aviso) {
        const { data: dataAviso, error: errorAviso } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.aviso)
            .maybeSingle();

        if (errorAviso) {
            console.error('Erro ao buscar respostas:', errorAviso);
            return;
        }
        document.getElementById('aviso').innerHTML = dataAviso ? dataAviso.label_resp : '???';
    } else {
        document.getElementById('aviso').innerHTML = '???';
    }

    //papel_amizade
    if (data.papel_amizade) {
        const { data: dataPapelAmizade, error: errorPapelAmizade } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.papel_amizade)
            .maybeSingle();

        if (errorPapelAmizade) {
            console.error('Erro ao buscar respostas:', errorPapelAmizade);
            return;
        }
        document.getElementById('papel_amizade').innerHTML = dataPapelAmizade ? dataPapelAmizade.label_resp : '???';
    } else {
        document.getElementById('papel_amizade').innerHTML = '???';
    }

    //reacao_perder
    if (data.reacao_perder) {
        const { data: dataReacaoPerder, error: errorReacaoPerder } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.reacao_perder)
            .maybeSingle();

        if (errorReacaoPerder) {
            console.error('Erro ao buscar respostas:', errorReacaoPerder);
            return;
        }
        document.getElementById('reacao_perder').innerHTML = dataReacaoPerder ? dataReacaoPerder.label_resp : '???';
    } else {
        document.getElementById('reacao_perder').innerHTML = '???';
    }

    //protagonista
    if (data.protagonista) {
        const { data: dataProtagonista, error: errorProtagonista } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.protagonista)
            .maybeSingle();

        if (errorProtagonista) {
            console.error('Erro ao buscar respostas:', errorProtagonista);
            return;
        }
        document.getElementById('protagonista').innerHTML = dataProtagonista ? dataProtagonista.label_resp : '???';
    } else {
        document.getElementById('protagonista').innerHTML = '???';
    }

    //entrevistada
    if (data.entrevistada) {
        const { data: dataEntrevistada, error: errorEntrevistada } = await supabase
            .from('respostas')
            .select('*')
            .eq('id', data.entrevistada)
            .maybeSingle();

        if (errorEntrevistada) {
            console.error('Erro ao buscar respostas:', errorEntrevistada);
            return;
        }
        document.getElementById('entrevistada').innerHTML = dataEntrevistada ? dataEntrevistada.label_resp : '???';
    } else {
        document.getElementById('entrevistada').innerHTML = '???';
    }



}

carregarDetalhes();