// ==================================================
// SCRIPT PARA PORTADA: MARQUESINA DINÁMICA + FECHA
// ==================================================

// Función para mostrar fecha actual formateada (día, mes, año)
function actualizarFecha() {
    const fechaElemento = document.getElementById('fechaDinamica');
    if (fechaElemento) {
        const hoy = new Date();
        const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
        const fechaFormateada = hoy.toLocaleDateString('es-MX', opciones);
        // Formato más amigable: 15 de abril de 2026
        fechaElemento.textContent = `📅 ${fechaFormateada}`;
    }
}

// Función para mejorar la marquesina: Aseguramos que el efecto de scroll infinito
// sea fluido y se duplique el contenido si es necesario (por si el ancho no alcanza)
function ajustarMarquesinaInfinito() {
    const marquesina = document.getElementById('marquesinaTexto');
    if (!marquesina) return;

    // Obtener el ancho del contenedor padre y del contenido
    const wrapper = marquesina.parentElement;
    if (!wrapper) return;

    // Limpiar posibles duplicados manuales previos (para evitar duplicación excesiva)
    // Pero nuestro CSS ya usa ::after para crear el efecto continuo,
    // no obstante si el texto original es muy corto en pantallas grandes puede haber un salto.
    // Hacemos una verificación robusta: si el contenido original (sin pseudoclase) 
    // es menor al ancho del wrapper, duplicamos mediante JS para garantizar efecto fluido.
    
    // Obtenemos el estilo actual, mejor usar getComputedStyle pero para no interferir
    // con el ::after que ya existe, solo reforzamos si el ancho es crítico.
    // Para una marquesina perfecta, clonamos el contenido si el ancho lo requiere.
    // Sin embargo, con el método ::after + translateX(-50%) normalmente basta,
    // pero en resoluciones muy grandes podría notarse un "corte". Añadimos un clon real por JS.
    
    // Primero, verificar si ya existe un clon para evitar duplicar varias veces
    if (marquesina.getAttribute('data-clonado') === 'true') return;
    
    // Medimos el ancho del texto original (sin contar el after)
    const anchoTexto = marquesina.scrollWidth;
    const anchoWrapper = wrapper.clientWidth;
    
    // Si el texto original es menor al ancho del wrapper, necesitamos duplicar contenido real
    if (anchoTexto < anchoWrapper * 1.2) {
        // Creamos un clon del contenido para que sea continuo
        const textoOriginal = marquesina.innerText;
        // Duplicamos el texto dos veces para un loop perfecto
        marquesina.innerText = textoOriginal + '   ✨   ' + textoOriginal;
        // Ajustamos nuevamente si aún es corto (safety)
        if (marquesina.scrollWidth < anchoWrapper * 1.5) {
            marquesina.innerText = marquesina.innerText + '   |   ' + textoOriginal;
        }
        marquesina.setAttribute('data-clonado', 'true');
    } else {
        marquesina.setAttribute('data-clonado', 'true');
    }
    
    // Asegurar que la animación se reinicie suavemente (sin pausas)
    // Forzar reflow no es necesario pero garantiza.
    marquesina.style.animation = 'none';
    marquesina.offsetHeight; // reflow
    marquesina.style.animation = '';
}

// También podemos controlar la marquesina con pausa al pasar el mouse (mejor UX)
function agregarPausaMarquesina() {
    const marquesinaWrapper = document.querySelector('.marquesina-wrapper');
    const marquesinaElem = document.getElementById('marquesinaTexto');
    if (!marquesinaWrapper || !marquesinaElem) return;
    
    marquesinaWrapper.addEventListener('mouseenter', () => {
        marquesinaElem.style.animationPlayState = 'paused';
    });
    
    marquesinaWrapper.addEventListener('mouseleave', () => {
        marquesinaElem.style.animationPlayState = 'running';
    });
}

// Función adicional para mostrar mensaje de bienvenida en consola (detalle opcional)
function mostrarMensajeConsola() {
    console.log('%c📚 PORTADA TECNOLOGÍA DE LA INFORMACIÓN II 📚', 'color: #4f46e5; font-size: 16px; font-weight: bold;');
    console.log('Campus: Texcoco | Alumna: Suri Lilian Rivera Vazquez');
}

// Inicializar todo cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
    actualizarFecha();               // Muestra la fecha actual
    ajustarMarquesinaInfinito();    // Ajusta la marquesina para que sea infinita suave
    agregarPausaMarquesina();       // Pausa al pasar el mouse
    mostrarMensajeConsola();        // Solo para detalle profesional
    
    // Opcional: reajustar marquesina si hay cambio de orientación o redimensionamiento
    let tiempoReajuste;
    window.addEventListener('resize', () => {
        clearTimeout(tiempoReajuste);
        tiempoReajuste = setTimeout(() => {
            // Reseteamos atributo clonado para recalcular si es necesario
            const marq = document.getElementById('marquesinaTexto');
            if (marq) {
                // Guardar el texto original limpio (sin duplicados)
                const textoBase = "🎓 Bienvenida alumna SURI LILIAN RIVERA VAZQUEZ | TECNOLOGÍA DE LA INFORMACIÓN II | CAMPUS TEXCOCO | Prof. FELIX JONATHAN GASPARIANO REYES ✨";
                marq.innerText = textoBase;
                marq.removeAttribute('data-clonado');
                ajustarMarquesinaInfinito();
            }
        }, 200);
    });
});