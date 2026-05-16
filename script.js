// ========================================
/* JAVASCRIPT INTEGRADO - FUNCIÓN ABRIR/CERRAR RUTINA */
// ========================================

// Elementos DOM
const tarjetasRutina = document.querySelectorAll('.tarjeta-rutina');
const vistaDetalle = document.getElementById('vista-detalle');
const contenidoRutina = document.getElementById('contenido-rutina');
const rutinasLista = document.getElementById('rutinas-lista');
const botonVolver = document.getElementById('botonVolver');
// Elementos Modal
const modalEjercicio = document.getElementById('modalEjercicio');
const cerrarEjercicioModal = document.getElementById('cerrarEjercicioModal');
const tituloEjercicio = document.getElementById('tituloEjercicio');
const contenidoEjercicioModal = document.getElementById('contenidoEjercicioModal');
// Event listeners
tarjetasRutina.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        const idRutina = tarjeta.dataset.rutina;
        abrirRutina(idRutina);
    });
});

botonVolver.addEventListener('click', cerrarRutina);


// ===========================================
// FUNCIÓN PARA ABRIR RUTINA (INTEGRADA)
// ===========================================
function abrirRutina(idRutina) {
    // CARGAR CONTENIDO SEGÚN LA RUTINA
    let contenidoRutinaHtml = '';
    
    // ===========================================
    // RUTINA MES 1 - MODIFICAR AQUÍ
    // ===========================================
    if (idRutina === 'mes1') { //AGREGAR BOTONES PARA VENTANA MODAL
        contenidoRutinaHtml = `
            <h2 class="nombre-rutina">Rutina Mes 1 - Fuerza Base</h2>
            <div class="dia-entrenamiento">
                <h3 class="titulo-dia">📅 Día 1 - Pecho y Tríceps</h3>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Press Banca</div>
                    <div class="serie-rep">4x8-10</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Press Inclinado Mancuernas</div>
                    <div class="serie-rep">3x10-12</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Aperturas</div>
                    <div class="serie-rep">3x12-15</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Fondos en Paralelas</div>
                    <div class="serie-rep">3x10</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Extensiones Tríceps</div>
                    <div class="serie-rep">3x12</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
            </div>
            <div class="dia-entrenamiento">
                <h3 class="titulo-dia">📅 Día 2 - Espalda y Bíceps</h3>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Dominadas Asistidas</div>
                    <div class="serie-rep">4x8-10</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Remo con Barra</div>
                    <div class="serie-rep">4x8-10</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Jalón Polea</div>
                    <div class="serie-rep">3x10-12</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Curl Bíceps</div>
                    <div class="serie-rep">3x10-12</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
            </div>
            <div class="dia-entrenamiento">
                <h3 class="titulo-dia">📅 Día 3 - Piernas</h3>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Sentadilla</div>
                    <div class="serie-rep">4x8-10</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Prensa</div>
                    <div class="serie-rep">4x10-12</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
            </div>
            <div class="dia-entrenamiento">
                <h3 class="titulo-dia">📅 Día 4 - Hombros y Core</h3>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Press Militar</div>
                    <div class="serie-rep">4x8-10</div>
                    <button class="boton-detalles" data-ejercicio="press-banca">Detalles</button>
                </div>
            </div>
        `;
    }
    
    // ===========================================
    // RUTINA MES 2 - MODIFICAR AQUÍ
    // ===========================================
    if (idRutina === 'mes2') {
        contenidoRutinaHtml = `
            <h2 class="nombre-rutina">Rutina Mes 2 - Hipertrofia</h2>
            <div class="dia-entrenamiento">
                <h3 class="titulo-dia">📅 Día 1 - Pecho y Hombros</h3>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Press Banca Inclinado</div>
                    <div class="serie-rep">4x10</div>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Press Militar Mancuernas</div>
                    <div class="serie-rep">3x12</div>
                </div>
            </div>
            <div class="dia-entrenamiento">
                <h3 class="titulo-dia">📅 Día 2 - Espalda</h3>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Peso Muerto</div>
                    <div class="serie-rep">4x8</div>
                </div>
            </div>
        `;
    }
    
    // ===========================================
    // RUTINA MES 3 - MODIFICAR AQUÍ
    // ===========================================
    if (idRutina === 'mes3') {
        contenidoRutinaHtml = `
            <h2 class="nombre-rutina">Rutina Mes 3 - Fuerza + Volumen</h2>
            <div class="dia-entrenamiento">
                <h3 class="titulo-dia">📅 Día 1 - Piernas Pesadas</h3>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Sentadilla Libre</div>
                    <div class="serie-rep">5x6-8</div>
                </div>
                <div class="ejercicio">
                    <div class="nombre-ejercicio">Peso Muerto Rumano</div>
                    <div class="serie-rep">4x8</div>
                </div>
            </div>
        `;
    }
    
    // AGREGAR MÁS RUTINAS (mes4, mes5... hasta mes12) siguiendo el mismo patrón
    
    // MOSTRAR CONTENIDO CON ANIMACIÓN
    contenidoRutina.innerHTML = contenidoRutinaHtml;
    rutinasLista.style.display = 'none';
    vistaDetalle.classList.remove('oculto');
    vistaDetalle.classList.add('mostrar');
    
    // SCROLL SUAVE AL INICIO
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function modal(){
    //modal
}

// ===========================================
// FUNCIÓN PARA CERRAR RUTINA
// ===========================================
function cerrarRutina() {
    vistaDetalle.classList.remove('mostrar');
    rutinasLista.style.display = 'block';
    
    // Pequeña demora para animación suave
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

// ===========================================
// EFECTO SMOOTH SCROLL (OPCIONAL)
// ===========================================
document.querySelectorAll('a[href^="#"]').forEach(ancla => {
    ancla.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    
    // Ripple effect en botones
    document.querySelectorAll('.boton-ver-rutina, .boton-volver').forEach(btn => {
        btn.classList.add('ripple');
        
        btn.addEventListener('click', function(e) {
            // Ripple position
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
            `;
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Pulsado visual en tarjetas
    document.querySelectorAll('.tarjeta-rutina').forEach(tarjeta => {
        tarjeta.addEventListener('touchstart', function() {
            this.classList.add('pulsado');
        });
        
        tarjeta.addEventListener('touchend', function() {
            setTimeout(() => this.classList.remove('pulsado'), 500);
        });
    });
    

});

//MODAL
const datosEjercicios = {

    // agregar ejercicoos, descripciones, consejos, etc
    'press-banca': {
        titulo: 'ejercicio',
        imagen: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
        seriesReps: 'series y repeticiones',
        descripcion: 'descripcion',
        consejos: [
            'consejos',
            'consejos',
            'consejos'
        ]
    },
    'dominadas': {
        titulo: 'Dominadas Supinadas',
        imagen: 'https://images.unsplash.com/photo-1599058916485-666b4c785f59?w=400&h=250&fit=crop',
        seriesReps: 'series y repeticiones',
        descripcion: 'descripcion',
        consejos: [
            'consejos'
        ]
    }
    // AGREGAR MÁS EJERCICIOS 'id-ejercicio': { datos }
};



// ========================================
// FUNCIÓN ABRIR MODAL EJERCICIO
// ========================================
function abrirModalEjercicio(idEjercicio) {
    const ejercicio = datosEjercicios[idEjercicio];
    if (!ejercicio) return;
    
    // Cargar contenido
    tituloEjercicio.textContent = ejercicio.titulo;
    contenidoEjercicioModal.innerHTML = `
        <img src="${ejercicio.imagen}" alt="${ejercicio.titulo}" class="imagen-ejercicio">
        <div class="detalles-ejercicio">
            <div class="serie-rep-modal">${ejercicio.seriesReps}</div>
            <div class="descripcion-ejercicio">${ejercicio.descripcion}</div>
            
            <div class="consejos-lista">
                <h4 class="titulo-seccion">💡 Consejos clave:</h4>
                ${ejercicio.consejos.map(consejo => 
                    `<div class="consejo-item">${consejo}</div>`
                ).join('')}
            </div>
        </div>
    `;
    
    // Mostrar modal
    
    modalEjercicio.classList.add('mostrar');
    document.body.style.overflow = 'hidden';
}



// ========================================
// FUNCIÓN CERRAR MODAL
// ========================================
function cerrarModalEjercicio() {
    modalEjercicio.classList.remove('mostrar');
    
    document.body.style.overflow = '';
}

// Event Listeners
cerrarEjercicioModal.addEventListener('click', cerrarModalEjercicio);

modalEjercicio.addEventListener('click', function(e) {
    if (e.target === modalEjercicio || e.target.classList.contains('overlay-modal')) {
        cerrarModalEjercicio();
    }
});
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('boton-detalles')) {
        const idEjercicio = e.target.dataset.ejercicio;
        abrirModalEjercicio(idEjercicio);
    }
});
