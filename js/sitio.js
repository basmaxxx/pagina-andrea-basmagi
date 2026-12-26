{
const C = CONTENIDO, $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const falta = t => C.borrador && t ? `<p class="falta">Falta: ${esc(t)}</p>` : '';
const params = new URLSearchParams(location.search);
const foto = (f, grande) => `img/obras/${f[0]}${grande ? '-g' : ''}.webp`;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pagina = document.body.dataset.pagina;

/* ---------- Muestra (portada y página propia) ---------- */
for (const el of $$('[data-muestra]')) {
  const v = C.muestra[el.dataset.muestra];
  if (v) el.textContent = v; else el.remove();
}
for (const el of $$('[data-falta-muestra]')) {
  const f = [['titulo', 'título de la muestra'], ['lugar', 'lugar'], ['texto', 'texto de presentación']].filter(([k]) => !C.muestra[k]).map(x => x[1]);
  el.innerHTML = falta(f.join(', '));
}

/* ---------- Portada ---------- */
if (pagina === 'inicio') {
  $('#series').innerHTML = Object.entries(C.series).filter(([k]) => k !== 'ot').map(([k, s]) => {
    const o = C.obras.find(o => o.ref === s.tapa), f = o.fotos[0];
    return `<a class="s-${k}" href="obras.html?serie=${k}" style="background:${s.fondo};color:${s.tinta}">
      <img src="${foto(f, true)}" width="${f[1]}" height="${f[2]}" alt="${esc(o.alt)}" loading="lazy"><span>${esc(s.nombre)}</span></a>`;
  }).join('');
  $('#tipos').innerHTML = [...new Set(C.trabajos.filter(t => C.borrador || !t.incompleto).map(t => t.tipo))]
    .map(t => `<li><a href="trabajos.html?tipo=${encodeURIComponent(t)}">${esc(t)}</a></li>`).join('');
  $('#total').textContent = C.obras.length;
}

/* ---------- Obras ---------- */
if (pagina === 'obras') {
  const grilla = $('#grilla'), filtros = $('#filtros'), ficha = $('#ficha');
  let serie = C.series[params.get('serie')] ? params.get('serie') : 'todas', lista = [], actual = 0, volver;

  // Mezcla que reparte las series parejo, para que no queden bloques de la misma obra.
  const mezclar = () => {
    const total = {}, i = {};
    for (const o of C.obras) total[o.serie] = (total[o.serie] || 0) + 1;
    const azar = Object.fromEntries(Object.keys(total).map(k => [k, Math.random()]));
    return [...C.obras].sort(() => Math.random() - .5)
      .map(o => [((i[o.serie] = (i[o.serie] ?? -1) + 1) + azar[o.serie]) / total[o.serie], o])
      .sort((a, b) => a[0] - b[0]).map(x => x[1]);
  };
  let mezcla = mezclar();

  filtros.innerHTML = `<button data-s="todas">Todas mezcladas</button>` +
    Object.entries(C.series).map(([k, s]) => `<button data-s="${k}">${esc(s.nombre)}</button>`).join('');

  const estado = o => o.estado === 'vendida' ? '<span class="punto"></span>Vendida' : o.estado === 'reservada' ? 'Reservada' : esc(o.precio || 'Consultar precio');

  const pintar = () => {
    lista = serie === 'todas' ? mezcla : C.obras.filter(o => o.serie === serie);
    const s = C.series[serie] || { fondo: '#ffffff', tinta: '#111111' };
    document.body.style.setProperty('--fondo', s.fondo);
    document.body.style.setProperty('--tinta', s.tinta);
    for (const b of $$('button', filtros)) b.setAttribute('aria-pressed', b.dataset.s === serie);
    $('#cuenta').textContent = `${lista.length} obras`;
    $('#remezclar').hidden = serie !== 'todas';
    grilla.innerHTML = lista.map((o, i) => {
      const f = o.fotos[0], [, w, h] = f, r = w / h, chica = Math.min(w, Math.round(Math.sqrt(420000 * r)));
      const forma = r > 2.6 ? 'panoramica' : r > 1.2 ? 'ancha' : '';
      const datos = [serie === 'todas' && C.series[o.serie].nombre, o.medidas].filter(Boolean).map(esc);
      if (o.precio || ['vendida', 'reservada'].includes(o.estado)) datos.push(estado(o));
      return `<a href="#${o.ref}" data-i="${i}" class="${forma}"><img src="${foto(f)}" srcset="${foto(f)} ${chica}w, ${foto(f, true)} ${w}w" sizes="${forma === 'panoramica' ? '94vw' : forma ? '(max-width: 760px) 92vw, 46vw' : '(max-width: 760px) 45vw, 23vw'}" width="${w}" height="${h}" alt="${esc(o.alt)}" loading="${i < 6 ? 'eager' : 'lazy'}">
        <span class="titulo">${esc(o.titulo)}</span><small>${[...datos, esc(o.ref.toUpperCase())].join('<br>')}</small></a>`;
    }).join('');
  };
  const cambiar = () => { pintar(); if (!quieto) grilla.animate([{ opacity: 0 }, { opacity: 1 }], 450); };

  filtros.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.dataset.s === serie) return;
    serie = b.dataset.s;
    history.replaceState(null, '', serie === 'todas' ? 'obras.html' : `?serie=${serie}`);
    cambiar();
    if (scrollY > $('#barra').offsetTop) scrollTo(0, $('#barra').offsetTop);
  };
  $('#remezclar').onclick = () => { mezcla = mezclar(); cambiar(); };

  const mostrar = i => {
    actual = (i + lista.length) % lista.length;
    const o = lista[actual], s = C.series[o.serie];
    ficha.style.background = s.fondo; ficha.style.color = s.tinta;
    const ver = f => { const m = $('#f-foto'); m.src = foto(f, true); m.width = f[1]; m.height = f[2]; m.alt = o.alt; };
    ver(o.fotos[0]);
    $('#f-titulo').textContent = o.titulo;
    $('#f-datos').innerHTML = [s.nombre, o.tecnica, o.medidas, o.anio].filter(Boolean).map(esc).join('<br>') + `<br>Ref. ${esc(o.ref.toUpperCase())}`;
    $('#f-precio').innerHTML = estado(o);
    $('#f-consultar').href = `contacto.html?obra=${o.ref}`;
    $('#f-consultar').textContent = o.estado === 'vendida' ? 'Consultar por obras similares' : 'Consultar por esta obra';
    $('#f-falta').innerHTML = falta([!o.tecnica && 'técnica', !o.medidas && 'medidas', !o.anio && 'año'].filter(Boolean).join(', '));
    const v = $('#f-vistas');
    v.innerHTML = o.fotos.length > 1 ? o.fotos.map((f, k) => `<button aria-label="Vista ${k + 1}"><img src="${foto(f)}" alt=""></button>`).join('') : '';
    $$('button', v).forEach((b, k) => b.onclick = () => ver(o.fotos[k]));
    history.replaceState(null, '', `${location.pathname}${location.search}#${o.ref}`);
  };
  grilla.onclick = e => {
    const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); volver = a; mostrar(+a.dataset.i); ficha.showModal();
  };
  $('#f-ant').onclick = () => mostrar(actual - 1);
  $('#f-sig').onclick = () => mostrar(actual + 1);
  $('#f-cerrar').onclick = () => ficha.close();
  ficha.onclose = () => { history.replaceState(null, '', location.pathname + location.search); volver?.focus(); };
  ficha.onkeydown = e => { if (e.key === 'ArrowLeft') mostrar(actual - 1); if (e.key === 'ArrowRight') mostrar(actual + 1); };

  pintar();
  const directo = lista.findIndex(o => o.ref === location.hash.slice(1));
  if (directo >= 0) { mostrar(directo); ficha.showModal(); }
}

/* ---------- Trabajos ---------- */
if (pagina === 'trabajos') {
  const visibles = C.trabajos.filter(t => C.borrador || !t.incompleto);
  const tipos = [...new Set(visibles.map(t => t.tipo))], filtros = $('#filtros');
  let tipo = tipos.includes(params.get('tipo')) ? params.get('tipo') : '';
  filtros.innerHTML = ['', ...tipos].map(t => `<button data-t="${esc(t)}">${esc(t || 'Todos')}</button>`).join('');
  const pintar = () => {
    for (const b of $$('button', filtros)) b.setAttribute('aria-pressed', b.dataset.t === tipo);
    $('#lista').innerHTML = visibles.filter(t => !tipo || t.tipo === tipo).map(t => `<article class="${t.foto ? t.foto[2] > t.foto[1] ? 'alta' : '' : 'sola'}">
      ${t.foto ? `<img src="${esc(t.foto[0])}" width="${t.foto[1]}" height="${t.foto[2]}" alt="${esc(t.alt)}" loading="lazy">` : ''}
      <div><h2>${esc(t.titulo)}</h2><p class="dato">${[t.tipo !== t.titulo && t.tipo, t.lugar, t.anio].filter(Boolean).map(esc).join(', ')}</p>
      ${t.texto ? `<p>${esc(t.texto)}</p>` : ''}${t.enlace ? `<p><a href="${esc(t.enlace[1])}">${esc(t.enlace[0])}</a></p>` : ''}${falta(t.falta)}</div></article>`).join('');
  };
  filtros.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    tipo = b.dataset.t; history.replaceState(null, '', tipo ? `?tipo=${encodeURIComponent(tipo)}` : 'trabajos.html'); pintar();
  };
  pintar();
}

/* ---------- Contacto ---------- */
if (pagina === 'contacto') {
  $('#bio').innerHTML = C.bio.map(p => `<p>${esc(p)}</p>`).join('') || falta('biografía de Andrea');
  $('#sobre').hidden = !$('#bio').innerHTML;
  const o = C.obras.find(o => o.ref === params.get('obra')), msj = $('#mensaje'), nombre = $('#nombre');
  if (o) {
    const s = C.series[o.serie].nombre, t = o.titulo === 'Sin título' ? 'una obra sin título' : `la obra “${o.titulo}”`;
    $('#elegida').innerHTML = `<img src="${foto(o.fotos[0])}" alt="${esc(o.alt)}"><p><span class="titulo">${esc(o.titulo)}</span><br>${esc(s)}<br>Ref. ${o.ref.toUpperCase()}</p>`;
    msj.value = `Hola Andrea, me interesa ${t} (${s}, ref. ${o.ref.toUpperCase()}). ¿Me contás precio y disponibilidad?`;
  } else if (params.has('muestra')) msj.value = 'Hola Andrea, quiero que me avises cuando abra la muestra de febrero.';
  else if (params.has('taller')) msj.value = 'Hola Andrea, quiero saber más sobre tus talleres.';
  const texto = () => msj.value.trim() + (nombre.value.trim() ? `\n\n${nombre.value.trim()}` : '');
  const { whatsapp, email, instagram } = C.contacto, wa = whatsapp.replace(/\D/g, ''), aviso = $('#aviso');
  $('#por-wa').hidden = !wa; $('#por-mail').hidden = !email;
  const listo = () => { if (msj.value.trim()) return true; aviso.textContent = 'Escribí un mensaje antes de enviarlo.'; msj.focus(); return false; };
  $('#por-wa').onclick = () => { if (listo()) open(`https://wa.me/${wa}?text=${encodeURIComponent(texto())}`, '_blank', 'noopener'); };
  $('#por-mail').onclick = () => { if (listo()) location.href = `mailto:${email}?subject=${encodeURIComponent(o ? `Consulta por obra ${o.ref.toUpperCase()}` : 'Consulta desde la web')}&body=${encodeURIComponent(texto())}`; };
  $('#copiar').onclick = async () => {
    if (!listo()) return;
    try { await navigator.clipboard.writeText(texto()); aviso.textContent = 'Mensaje copiado.'; }
    catch { msj.select(); aviso.textContent = 'No se pudo copiar solo. El mensaje quedó seleccionado para copiarlo a mano.'; }
  };
  $('#falta-contacto').innerHTML = falta([!wa && 'WhatsApp', !email && 'email', !instagram && 'Instagram'].filter(Boolean).join(', '));
}

/* ---------- Pie ---------- */
{
  const { whatsapp, email, instagram } = C.contacto;
  $('#redes').innerHTML = [whatsapp && ['WhatsApp', `https://wa.me/${whatsapp.replace(/\D/g, '')}`], email && [email, `mailto:${email}`], instagram && ['Instagram', `https://instagram.com/${instagram}`]]
    .filter(Boolean).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('') || '<a href="contacto.html">Escribirle a Andrea</a>';
}
}
