const shell = document.querySelector('.shell');
const sidebar = document.getElementById('indice-manual');
const toggle = document.querySelector('.sidebar-toggle');
const label = toggle.querySelector('span');
const storageKey = 'manual-css-indice-oculto';

function mostrarIndice(visible) {
  sidebar.hidden = !visible;
  shell.classList.toggle('sidebar-oculta', !visible);
  toggle.setAttribute('aria-expanded', String(visible));
  label.textContent = visible ? 'Ocultar índice' : 'Mostrar índice';
}

let oculto = false;
try {
  oculto = sessionStorage.getItem(storageKey) === 'true';
} catch (error) {
  console.warn('No se pudo recuperar el estado del índice.', error);
}
mostrarIndice(!oculto);
toggle.hidden = false;

toggle.addEventListener('click', () => {
  const ocultar = !sidebar.hidden;
  mostrarIndice(!ocultar);
  try {
    sessionStorage.setItem(storageKey, String(ocultar));
  } catch (error) {
    console.warn('No se pudo guardar el estado del índice.', error);
  }
});
