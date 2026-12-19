import { supabase } from './supabaseClient.js';

const params = new URLSearchParams(window.location.search);
const idIndicadora = params.get('id');

const { data } = await supabase
    .from('indicadoras')
    .select('id,filme')
    .order('nome', { ascending: true });

    const url = "poster.html?id=" + encodeURIComponent(idIndicadora ?? '') + "&id_indicada=";


document.getElementById('filmes').innerHTML = `
            <a href="${url + encodeURIComponent(data[0].id)}" style="top: 15%; left: 10%;">${data[0].filme}</a>
            <a href="${url + encodeURIComponent(data[1].id)}" style="top: 34%; left: 18%;">${data[1].filme}</a>
            <a href="${url + encodeURIComponent(data[2].id)}" style="top: 46%; left: 4%;">${data[2].filme}</a>
            <a href="${url + encodeURIComponent(data[3].id)}" style="top: 58%; left: 17%;">${data[3].filme}</a>
            <a href="${url + encodeURIComponent(data[4].id)}" style="top: 77%; left: 48%;">${data[4].filme}</a>
            <a href="${url + encodeURIComponent(data[5].id)}" style="top: 25%; right: 16%;">${data[5].filme}</a>
            <a href="${url + encodeURIComponent(data[6].id)}" style="top: 38%; right: 4%;">${data[6].filme}</a>
            <a href="${url + encodeURIComponent(data[7].id)}" style="top: 54%; right: 17%;">${data[7].filme}</a>
            <a href="${url + encodeURIComponent(data[8].id)}" style="top: 67%; right: 9%;">${data[8].filme}</a>
`;