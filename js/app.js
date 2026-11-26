/* ==========================================================================
   app.js - Comportamiento del proyecto "Librería Kursaal"
   Tema 3: CSS / Bootstrap 5.3. Código comentado para la rúbrica.
   ========================================================================== */

// Esperamos a que el DOM esté listo antes de buscar elementos.
document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------------------------------------
  // 1) Año actual en el pie de página (evita dejar el año fijo)
  // ------------------------------------------------------------------------
  const anio = document.getElementById('anioActual');
  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  // ------------------------------------------------------------------------
  // 2) Contador del carrito: lee los artículos guardados en localStorage.
  //    Si no hay nada, muestra 0.
  // ------------------------------------------------------------------------
  const articulos = JSON.parse(localStorage.getItem('carrito') || '[]');
  const contador = document.getElementById('contadorCarrito');
  if (contador) {
    contador.textContent = articulos.length;
  }

  // ------------------------------------------------------------------------
  // 3) Botones "Añadir al carrito": guardan el libro y abren un modal de
  //    confirmación (componente Modal de Bootstrap).
  // ------------------------------------------------------------------------
  const botonesAnadir = document.querySelectorAll('.btn-anadir');
  botonesAnadir.forEach((boton) => {
    boton.addEventListener('click', () => {
      const id = boton.dataset.id;
      const titulo = boton.dataset.titulo;
      const precio = Number(boton.dataset.precio);

      const lista = JSON.parse(localStorage.getItem('carrito') || '[]');
      const existe = lista.find((libro) => libro.id === id);
      if (!existe) {
        lista.push({ id: id, titulo: titulo, precio: precio, cantidad: 1 });
      } else {
        existe.cantidad += 1;
      }
      localStorage.setItem('carrito', JSON.stringify(lista));

      const modalEl = document.getElementById('modalConfirmacion');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        const texto = document.getElementById('textoConfirmacion');
        if (texto) texto.textContent = 'Añadido: ' + titulo;
        modal.show();
      }
      if (contador) contador.textContent = lista.length;
    });
  });

  // ------------------------------------------------------------------------
  // 4) Tabla del carrito: recalcula la fila de total cuando cambia una
  //    cantidad (propiedades de tablas trabajadas en CSS).
  // ------------------------------------------------------------------------
  const tablaCarrito = document.getElementById('tablaCarrito');
  if (tablaCarrito) {
    const cantidades = tablaCarrito.querySelectorAll('.cantidad');
    const totalEl = document.getElementById('totalCarrito');

    const recalcular = () => {
      let total = 0;
      tablaCarrito.querySelectorAll('tbody tr').forEach((fila) => {
        const precio = Number(fila.dataset.precio || 0);
        const cantidad = Number(fila.querySelector('.cantidad')?.value || 1);
        const subtotal = fila.querySelector('.subtotal');
        if (subtotal) subtotal.textContent = (precio * cantidad).toFixed(2) + ' €';
        total += precio * cantidad;
      });
      if (totalEl) totalEl.textContent = total.toFixed(2) + ' €';
    };

    cantidades.forEach((input) => input.addEventListener('change', recalcular));
    recalcular();
  }

  // ------------------------------------------------------------------------
  // 5) Formulario de envío: muestra u oculta la dirección del locker según
  //    la opción elegida (radio) y calcula el coste de envío.
  // ------------------------------------------------------------------------
  const formularioEnvio = document.getElementById('formularioEnvio');
  if (formularioEnvio) {
    const opciones = formularioEnvio.querySelectorAll('input[name="entrega"]');
    const bloqueDomicilio = document.getElementById('bloqueDomicilio');
    const bloqueLocker = document.getElementById('bloqueLocker');
    const coste = document.getElementById('costeEnvio');

    const actualizarEntrega = () => {
      const seleccion = formularioEnvio.querySelector('input[name="entrega"]:checked');
      const valor = seleccion ? seleccion.value : 'domicilio';
      if (bloqueDomicilio) bloqueDomicilio.hidden = valor !== 'domicilio';
      if (bloqueLocker) bloqueLocker.hidden = valor !== 'locker';
      if (coste) coste.textContent = valor === 'locker' ? '2,95 €' : '4,95 €';
    };

    opciones.forEach((opcion) => opcion.addEventListener('change', actualizarEntrega));
    actualizarEntrega();

    // Validación visual de Bootstrap (clases is-valid / is-invalid)
    formularioEnvio.addEventListener('submit', (evento) => {
      if (!formularioEnvio.checkValidity()) {
        evento.preventDefault();
        evento.stopPropagation();
      }
      formularioEnvio.classList.add('was-validated');
    });
  }

  // ------------------------------------------------------------------------
  // 6) Botón de imprimir la factura (usa los estilos @media print del CSS)
  // ------------------------------------------------------------------------
  const botonImprimir = document.getElementById('botonImprimir');
  if (botonImprimir) {
    botonImprimir.addEventListener('click', () => window.print());
  }

  // ------------------------------------------------------------------------
  // 7) Tooltips de Bootstrap en los botones con data-bs-toggle="tooltip"
  // ------------------------------------------------------------------------
  if (window.bootstrap && bootstrap.Tooltip) {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((elemento) => {
      new bootstrap.Tooltip(elemento);
    });
  }
});
