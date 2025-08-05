const input = document.getElementById('busqueda');
const articulos = document.querySelectorAll('.articulo');

// Convertir los textos de los artículos en sugerencias
const sugerencias = Array.from(articulos).map(articulo => articulo.textContent.trim());
let indice = 0;

// Cambiar el placeholder cada 3 segundos
setInterval(() => {
  input.placeholder = sugerencias[indice];
  indice = (indice + 1) % sugerencias.length;
}, 3000);

// Filtro de productos en tiempo real
input.addEventListener('input', () => {
  const valor = input.value.toLowerCase();
  articulos.forEach((articulo) => {
    const titulo = articulo.textContent.toLowerCase();
    articulo.style.display = titulo.includes(valor) ? 'block' : 'none';
  });
});
