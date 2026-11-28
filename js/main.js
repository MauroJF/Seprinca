/* SEPRINCA C.A. — Interacciones del sitio (JavaScript sin dependencias propias; el envío usa EmailJS) */
(function () {
  'use strict';

  var WHATSAPP = '584242318767';
  var TIEMPO_MINIMO_MS = 3000; // Un envío en menos de 3 s se considera de un robot

  // EmailJS: copie estos tres valores desde su cuenta en emailjs.com
  var EMAILJS_PUBLIC_KEY = 'MhcmJeRbmfrTN-UPk';
  var EMAILJS_SERVICE_ID = 'service_frm8glo';
  var EMAILJS_TEMPLATE_ID = 'template_hxzme4m';

  /* ---------- Sectores (pestañas) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function activarTab(tab, enfocar) {
    tabs.forEach(function (t) {
      var activa = t === tab;
      t.setAttribute('aria-selected', activa ? 'true' : 'false');
      t.tabIndex = activa ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !activa;
    });
    if (enfocar) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { activarTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var siguiente = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') siguiente = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') siguiente = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') siguiente = tabs[0];
      if (e.key === 'End') siguiente = tabs[tabs.length - 1];
      if (siguiente) { e.preventDefault(); activarTab(siguiente, true); }
    });
  });

  /* "Cotizar para este sector": deja anotado el sector en el formulario si el campo está vacío */
  document.querySelectorAll('[data-sector]').forEach(function (enlace) {
    enlace.addEventListener('click', function () {
      var mensaje = document.getElementById('f-msg');
      if (mensaje && !mensaje.value.trim()) {
        mensaje.value = 'Sector: ' + enlace.getAttribute('data-sector') + '. ';
      }
    });
  });

  /* ---------- Botones que muestran/ocultan contenido ---------- */
  document.querySelectorAll('.toggle[aria-controls]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      var destino = document.getElementById(boton.getAttribute('aria-controls'));
      if (!destino) return;
      var abrir = destino.hidden;
      destino.hidden = !abrir;
      boton.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      boton.querySelector('.toggle__texto').textContent = boton.getAttribute(abrir ? 'data-cerrar' : 'data-abrir');
      boton.querySelector('.toggle__signo').textContent = abrir ? '−' : '+';
    });
  });

  /* ---------- Tarjetas de valores que se voltean ---------- */
  document.querySelectorAll('.flip').forEach(function (tarjeta) {
    tarjeta.addEventListener('click', function () {
      var volteada = tarjeta.getAttribute('aria-pressed') === 'true';
      tarjeta.setAttribute('aria-pressed', volteada ? 'false' : 'true');
    });
  });

  /* ---------- Formulario de cotización ---------- */
  var form = document.getElementById('form-cotizacion');
  var gracias = document.getElementById('gracias');
  if (!form || !gracias) return;

  var mostradoEn = Date.now();
  var error = form.querySelector('.formulario__error');
  var botonEnviar = form.querySelector('.btn--enviar');

  function mostrarGracias() {
    form.hidden = true;
    gracias.hidden = false;
    gracias.focus();
  }

  function mensajeWhatsApp(datos) {
    var lineas = [
      '¡Hola SEPRINCA! 👋 Vengo de su página web y me gustaría recibir una cotización de seguridad.',
      '',
      '• Nombre: ' + datos.nombre,
      '• Teléfono: ' + datos.telefono
    ];
    if (datos.ciudad) lineas.push('• Ciudad: ' + datos.ciudad);
    if (datos.correo) lineas.push('• Correo: ' + datos.correo);
    if (datos.empresa) lineas.push('• Empresa o condominio: ' + datos.empresa);
    if (datos.mensaje) lineas.push('• Detalle: ' + datos.mensaje);
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lineas.join('\n'));
  }

  // EmailJS está listo solo si cargó el SDK y se pusieron las tres claves reales
  function emailjsListo() {
    return typeof emailjs !== 'undefined' &&
      EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== 'TU_PUBLIC_KEY' &&
      EMAILJS_SERVICE_ID && EMAILJS_SERVICE_ID !== 'TU_SERVICE_ID' &&
      EMAILJS_TEMPLATE_ID && EMAILJS_TEMPLATE_ID !== 'TU_TEMPLATE_ID';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    error.hidden = true;

    // Antispam 1: el campo trampa debe estar vacío. Antispam 2: no se puede enviar en menos de 3 segundos.
    var trampa = form.elements.website ? form.elements.website.value : '';
    var muyRapido = Date.now() - mostradoEn < TIEMPO_MINIMO_MS;
    if (trampa || muyRapido) {
      mostrarGracias(); // El robot ve el mismo mensaje, pero no se envía nada.
      return;
    }

    var datos = {
      nombre: form.elements.nombre.value.trim(),
      telefono: form.elements.telefono.value.trim(),
      ciudad: form.elements.ciudad.value.trim(),
      correo: form.elements.correo.value.trim(),
      empresa: form.elements.empresa.value.trim(),
      mensaje: form.elements.mensaje.value.trim()
    };

    // Sin EmailJS configurado: se abre WhatsApp con la solicitud ya escrita.
    if (!emailjsListo()) {
      window.open(mensajeWhatsApp(datos), '_blank', 'noopener');
      mostrarGracias();
      return;
    }

    // Con EmailJS: los campos del formulario (nombre, telefono, ciudad, correo, empresa, mensaje)
    // llegan a la plantilla como {{nombre}}, {{telefono}}, etc.
    botonEnviar.disabled = true;
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
      .then(function () {
        mostrarGracias();
      })
      .catch(function (err) {
        console.error('Error EmailJS:', err);
        error.hidden = false;
      })
      .then(function () {
        botonEnviar.disabled = false;
      });
  });

  document.getElementById('otra-solicitud').addEventListener('click', function () {
    form.reset();
    mostradoEn = Date.now();
    gracias.hidden = true;
    form.hidden = false;
    form.elements.nombre.focus();
  });
})();