/* ====== EDITA AQUÍ TUS TRABAJOS ====== */
// youtube: solo el ID (lo que va después de "v="). archivo: ruta a un .mp4
const CORTOS = [
    { titulo: 'Cortometraje de suspenso y terror psicológico inspirado en el relato clásico "El gato negro" de Edgar Allan Poe. Una exploración audiovisual sobre la culpa, la locura y las atmósferas sombrías.',  youtube: 'Hlws3NQnBsM', archivo: '' },
    { titulo: 'Cortometraje de un minuto realizado integralmente (cámara, dirección y montaje). Un ejercicio audiovisual rápido centrado en capturar la atmósfera y contar una historia concreta en tiempo récord.', youtube: '68-VurZuo4A', archivo: '' }
];
const RENDERS = [
    { titulo: 'Composición y montaje de escena en 3D (set dressing), enfocado en la distribución de elementos, narrativa ambiental e iluminación para construir un espacio coherente y atractivo.',   youtube: '', archivo: 'img/Render_MontajeEscena_Camila.png' },
    { titulo: 'Ejercicio de animación 3D basado en un diálogo de Gravity Falls, enfocado en la sincronización labial, expresiones faciales y lenguaje corporal para transmitir la intención del personaje.',                 youtube: 'O5J5mYncm0Q', archivo: '' },
    { titulo: 'Escena 3D realista inspirada en castillos japoneses, enfocada en explorar la narrativa visual y la atmósfera mediante la arquitectura, los detalles del entorno y la iluminación.', youtube: 'YP9YhrH3Eh4', archivo: '' }
];
const VJ = [ { titulo: 'Sesión VJ', youtube: 'BRkxIyLyCkQ', archivo: '' } ];
// imagen: captura del proyecto. enlace: dirección donde se puede ver o jugar
const PROYECTOS = [
    { titulo: 'Relatos Oscuros', texto: 'Juego de plataformas 2D donde usas la luz y luciérnagas guía para sobrevivir a combates tácticos, explorar mundos sombríos y recolectar 9 esferas inspiradas en el folclore colombiano.', imagen: 'img/Relatos_Oscuros.jpg', enlace: 'https://camiladg.itch.io/relatos-oscuros', boton: 'Jugar en itch.io' },
    { titulo: 'Este portafolio', texto: 'Diseño y desarrollo con HTML, CSS y JavaScript.', imagen: 'img/Portafolio.png', enlace: '#inicio', boton: 'Ver sitio' }
];
// Logos en img/clientes/
const CLIENTES = [
    { nombre: 'Cliente 1', logo: 'img/clientes/Logo_Harmony.jpg' },
    { nombre: 'Cliente 2', logo: 'img/clientes/Logo_Muska.png' },
    { nombre: 'Cliente 3', logo: 'img/clientes/Logo_Lonja.png' }
];
// enlace: pega el link completo de YouTube
const SONIDOS = [
    { titulo: 'Radionovela interactiva', texto: 'Una historia sonora en la que tú participas.', imagen: 'img/Radionovela.png', enlace: 'https://camiladg2.github.io/Radionovela/' },
    { titulo: 'Rediseño sonoro (doblaje)', texto: 'Voces y sonido creados de nuevo para una escena.', imagen: 'img/Rediseño.png', enlace: '',  archivo: 'videos/ProduccionSonora.mp4'  }
];
// Proyecto de grado: pega el enlace completo del video de YouTube
const GRADO = { video: 'r7qRW0SVZeE' };
/* ===================================== */

// Galería (car1.png a car26.png)
const galeria = document.getElementById('galeria');
const visor = document.getElementById('visor');
for (let i = 1; i <= 27; i++) {
    galeria.insertAdjacentHTML('beforeend',
        `<button type="button"><img src="img/car${i}.png" alt="Proyecto ${i}" loading="lazy"></button>`);
}
galeria.addEventListener('click', e => {
    const img = e.target.closest('button')?.querySelector('img');
    if (!img) return;
    visor.querySelector('img').src = img.src;
    visor.querySelector('img').alt = img.alt;
    visor.showModal();
});
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });

// Cortos
// Cortos
const pintar = (id, lista) => document.getElementById(id).innerHTML = lista.map(c => {
    const esImagen = c.archivo && /\.(png|jpe?g|webp|gif)$/i.test(c.archivo);
    const player = c.youtube
        ? `<iframe src="https://www.youtube.com/embed/${c.youtube}" title="${c.titulo}" allowfullscreen loading="lazy"></iframe>`
        : esImagen
        ? `<img src="${c.archivo}" alt="${c.titulo}" loading="lazy">`
        : c.archivo
        ? `<video src="${c.archivo}" controls preload="metadata"></video>`
        : `<div class="vacio">Muy pronto</div>`;
    return `<figure>${player}<figcaption>${c.titulo}</figcaption></figure>`;
}).join('');

pintar('videos', CORTOS);
pintar('renders', RENDERS);
pintar('vjs', VJ);

document.getElementById('proyectos').innerHTML = PROYECTOS.map(p =>
    `<figure><img class="captura" src="${p.imagen}" alt="${p.titulo}">
     <figcaption><h3>${p.titulo}</h3><p>${p.texto}</p>
     ${p.enlace ? `<a class="boton" href="${p.enlace}"${p.enlace.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}>${p.boton}</a>` : '<em>Enlace muy pronto</em>'}
     </figcaption></figure>`).join('');

// Si falta el logo, se muestra el nombre
document.getElementById('logos').innerHTML = CLIENTES.map(c =>
    `<li><img src="${c.logo}" alt="${c.nombre}" onerror="this.replaceWith(this.alt)"></li>`).join('');

// Sonido: miniaturas que abren YouTube o reproducen archivo local
const pistas = document.getElementById('pistas');
pistas.className = 'videos';
pistas.innerHTML = SONIDOS.map(s => {
    const id = s.enlace.match(/(?:v=|youtu\.be\/|shorts\/|live\/)([\w-]{11})/)?.[1];
    const src = id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : s.imagen;
    const foto = `<img class="captura" src="${src}" alt="${s.titulo}">`;

    let portada;
    if (s.archivo) {
        // Si tiene archivo MP4, crea un reproductor de video con la imagen de portada
        portada = `<div class="portada"><video class="captura" src="${s.archivo}" poster="${s.imagen}" controls preload="metadata"></video></div>`;
    } else if (s.enlace) {
        // Si tiene enlace (YouTube o web externa), crea el enlace con play
        portada = `<a class="portada" href="${s.enlace}" target="_blank" rel="noopener">${foto}<span>▶</span></a>`;
    } else {
        // Si no tiene ni enlace ni archivo, muestra solo la imagen
        portada = `<div class="portada">${foto}</div>`;
    }

    // Solo muestra "Enlace muy pronto" si NO hay enlace NI archivo
    const aviso = (s.enlace || s.archivo) ? '' : '<em>Enlace muy pronto</em>';

    return `<figure>${portada}<figcaption><h3>${s.titulo}</h3><p>${s.texto}</p>${aviso}</figcaption></figure>`;
}).join('');


// Aparición escalonada
const observador = new IntersectionObserver(entradas => {
    entradas.filter(e => e.isIntersecting).forEach((e, i) => {
        setTimeout(() => e.target.classList.add('visible'), i * 90);
        observador.unobserve(e.target);
    });
});
document.querySelectorAll('.galeria button, .img-opacidad, .videos figure, .logos li').forEach(el => {
    el.classList.add('aparece');
    observador.observe(el);
});

// Título que cambia
const rotador = document.getElementById('rotador');
const roles = ['Ingeniera Multimedia', 'Diseñadora visual', 'Modeladora 3D', 'Creadora sonora', 'Desarrolladora'];
let actual = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
        rotador.classList.add('sale');
        setTimeout(() => {
            rotador.textContent = roles[actual = (actual + 1) % roles.length];
            rotador.classList.remove('sale');
        }, 350);
    }, 2800);
}

// Cerrar menú en celular
document.querySelectorAll('.menu a').forEach(a =>
    a.addEventListener('click', () => document.getElementById('menu-hamburguesa').checked = false));

// Proyecto de grado: video y cifras animadas
const idGrado = GRADO.video.match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/)?.[1] || (/^[\w-]{11}$/.test(GRADO.video) ? GRADO.video : '');
document.getElementById('videoGrado').innerHTML = idGrado
    ? `<iframe src="https://www.youtube.com/embed/${idGrado}" title="Demo de MenúAR" allowfullscreen loading="lazy"></iframe>`
    : '<div class="vacio">Video muy pronto</div>';
const contador = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    contador.unobserve(e.target);
    const el = e.target, fin = +el.dataset.valor, dec = +el.dataset.dec, t0 = performance.now();
    const paso = t => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = (fin * (1 - Math.pow(1 - p, 3))).toFixed(dec);
        if (p < 1) requestAnimationFrame(paso);
    };
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(paso);
}));
document.querySelectorAll('.cifra').forEach(el => contador.observe(el));