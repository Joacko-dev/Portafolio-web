let idiomaActual = 'es';

const traducciones = {
  es: {
    // --- Página principal ---
    btnIdioma: 'ES',
    titulo: '¡Hola! Soy Joaquin Fernandez <br> técnico en programación',
    bienvenida: 'Bienvenido a mi portafolio personal desarrollado con Python y Flask.<br>Me gusta crear soluciones simples a problemas complejos <br>y trabajar en proyectos que impacten de forma positiva.',
    linkSobreMi: 'Sobre mí',
    btnProyectos: 'Ver proyectos',
    btnContacto: 'Contacto',
    modalSobreMiLabel: 'Sobre mí',
    modalDesc: 'Soy un desarrollador apasionado por la tecnología, especializado en Python y desarrollo web con Flask.',
    habilidadesTitulo: 'Habilidades',

    // --- Página de contacto ---
    tituloHeader: 'Contacto',
    btnInicio: 'Inicio',
    tituloNombre: 'Joaquín A. Fernández',
    tituloProfesion: '💻 Técnico en Programación',
    ejemplosTitulo: '🧠 Ejemplos de trabajos',
    trabajo1: '🌐 Diseño y desarrollo web responsive',
    trabajo2: '🎁 Tarjetas web para eventos',
    trabajo3: '🗃️ Sistemas de stock',
    trabajo4: '💲 Sistemas de venta',
    trabajo5: '🏫 Aplicaciones de escritorio o web',
    trabajo6: '📊 Paneles de administración con estadísticas',
    trabajo7: '⚙️ Automatización de tareas en Python'
  },

  en: {
    // --- Página principal ---
    btnIdioma: 'EN',
    titulo: 'Hi! I\'m Joaquin Fernandez <br> Programming Technician',
    bienvenida: 'Welcome to my personal portfolio developed with Python and Flask.<br>I enjoy creating simple solutions to complex problems <br>and working on projects that make a positive impact.',
    linkSobreMi: 'About Me',
    btnProyectos: 'View Projects',
    btnContacto: 'Contact',
    modalSobreMiLabel: 'About Me',
    modalDesc: 'I am a developer passionate about technology, specialized in Python and web development with Flask.',
    habilidadesTitulo: 'Skills',

    // --- Página de contacto ---
    tituloHeader: 'Contact',
    btnInicio: 'Home',
    tituloNombre: 'Joaquin A. Fernandez',
    tituloProfesion: '💻 Programming Technician',
    ejemplosTitulo: '🧠 Sample Works',
    trabajo1: '🌐 Responsive web design and development',
    trabajo2: '🎁 Event web cards',
    trabajo3: '🗃️ Inventory systems',
    trabajo4: '💲 Sales systems',
    trabajo5: '🏫 Desktop or web applications',
    trabajo6: '📊 Admin dashboards with statistics',
    trabajo7: '⚙️ Task automation with Python'
  }
};

function actualizarIdioma() {
  const textos = traducciones[idiomaActual];

  for (const id in textos) {
    const elemento = document.getElementById(id);
    if (elemento) {
      elemento.innerHTML = textos[id];
    }
  }

  // Actualiza el botón de idioma
  const btn = document.getElementById('btnIdioma');
  if (btn) {
    const bandera = idiomaActual === 'es' ? 'bandera-ar.png' : 'bandera-uk.png';
    const inicial = idiomaActual === 'es' ? 'ES' : 'EN';

    // Estilo visual limpio y alineado
    btn.innerHTML = `
      <span style="
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
      ">
        <img src="/static/img/${bandera}" 
             alt="${inicial}" 
             width="28" 
             height="18" 
             style="object-fit: cover; border-radius: 2px;">
        <span style="font-weight: 600;">${inicial}</span>
      </span>
    `;
  }
}

function toggleIdioma() {
  idiomaActual = idiomaActual === 'es' ? 'en' : 'es';
  actualizarIdioma();
}

// Ejecutar al cargar la página
window.onload = actualizarIdioma;
