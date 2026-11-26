const apartados = document.querySelectorAll('.apartado-desplegable');

for (const apartado of apartados) {
  apartado.open = false;
}

if (window.matchMedia('(max-width: 720px)').matches) {
  for (const bloque of document.querySelectorAll('.nav-block')) {
    bloque.open = Boolean(bloque.querySelector('[aria-current="page"]'));
  }
}

function abrirDestino(hash) {
  if (!hash || hash === '#') return null;

  let id;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch (error) {
    console.error('No se puede interpretar el enlace al apartado:', hash, error);
    return null;
  }

  const destino = document.getElementById(id);
  if (!destino) return null;

  const apartado = destino.querySelector(':scope > .apartado-desplegable');
  if (apartado) apartado.open = true;

  for (let contenedor = destino.closest('details'); contenedor; contenedor = contenedor.parentElement?.closest('details')) {
    contenedor.open = true;
  }

  return destino;
}

document.addEventListener('click', (event) => {
  const enlace = event.target.closest('a[href]');
  if (!enlace) return;

  const url = new URL(enlace.href, window.location.href);
  if (url.origin === window.location.origin &&
      url.pathname === window.location.pathname &&
      url.search === window.location.search) {
    abrirDestino(url.hash);
  }
});

window.addEventListener('hashchange', () => {
  abrirDestino(window.location.hash);
});

const destinoInicial = abrirDestino(window.location.hash);
if (destinoInicial) {
  requestAnimationFrame(() => destinoInicial.scrollIntoView());
}

let estadoAntesDeImprimir = [];
window.addEventListener('beforeprint', () => {
  estadoAntesDeImprimir = Array.from(document.querySelectorAll('details'), (elemento) => ({
    elemento,
    abierto: elemento.open
  }));
  for (const { elemento } of estadoAntesDeImprimir) {
    elemento.open = true;
  }
});

window.addEventListener('afterprint', () => {
  for (const { elemento, abierto } of estadoAntesDeImprimir) {
    elemento.open = abierto;
  }
  estadoAntesDeImprimir = [];
});
