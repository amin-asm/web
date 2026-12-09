
// Cada grupo conserva sus tarjetas y se convierte en carrusel a tamaño móvil.
const serviciosMovil = matchMedia('(max-width:760px)');
const serviciosReducido = matchMedia('(prefers-reduced-motion: reduce)');
function iniciarCarrusel(pista, controles) {
  const tarjetas = [...pista.children];
  const [anterior, pausa, siguiente] = controles.children;
  let visible = false;
  let pausado = false;
  let ultimaInteraccion = 0;
  controles.hidden = false;
  function mover(sentido, animar = true) {
    const actual = tarjetas.reduce((mejor, tarjeta, i) =>
      Math.abs(tarjeta.offsetLeft-pista.scrollLeft) <
      Math.abs(tarjetas[mejor].offsetLeft-pista.scrollLeft) ? i : mejor, 0);
    const destino = (actual+sentido+tarjetas.length)%tarjetas.length;
    const salto = Math.abs(destino-actual)>1;
    pista.scrollTo({left:tarjetas[destino].offsetLeft,behavior:!animar||salto||serviciosReducido.matches?'instant':'smooth'});
  }
  new IntersectionObserver(([entrada]) => {visible = entrada.isIntersecting;},{threshold:.6}).observe(pista);
  pista.addEventListener('pointerdown', () => {ultimaInteraccion = Date.now();});
  pausa.addEventListener('click', () => {
    pausado = !pausado;
    pausa.textContent = pausado ? 'Reanudar' : 'Pausar';
  });
  const actualizarPausa = () => {pausa.hidden = serviciosReducido.matches;};
  actualizarPausa();
  serviciosReducido.addEventListener('change', actualizarPausa);
  anterior.addEventListener('click', () => mover(-1, false));
  siguiente.addEventListener('click', () => mover(1, false));
  setInterval(() => {
    if (serviciosMovil.matches && visible && !pausado && !serviciosReducido.matches &&
        !document.hidden && document.activeElement !== pista && !controles.contains(document.activeElement) &&
        !pista.contains(document.activeElement) && Date.now()-ultimaInteraccion>7000) mover(1);
  }, 5200);
}
iniciarCarrusel(document.getElementById('servicios-pista'), document.querySelector('#servicios .servicios-controles'));
document.querySelectorAll('[data-carrusel-movil]').forEach(pista => {
  const controles = document.createElement('div');
  controles.className = 'servicios-controles';
  controles.setAttribute('role','group');
  controles.setAttribute('aria-label',pista.getAttribute('aria-label'));
  for (const [texto,nombre] of [['‹','Anterior'],['Pausar',null],['›','Siguiente']]) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = texto;
    if (nombre) boton.setAttribute('aria-label',nombre);
    controles.append(boton);
  }
  pista.after(controles);
  iniciarCarrusel(pista, controles);
});

// cabecera fija al hacer scroll + barra móvil
const cab=document.getElementById('cabecera'),barra=document.getElementById('barra');
const alScroll=()=>{const y=scrollY;cab.classList.toggle('fija',y>20);barra.classList.toggle('ver',y>window.innerHeight*.6)};
addEventListener('scroll',alScroll,{passive:true});alScroll();
// menú móvil
const menu=document.getElementById('menu');
document.getElementById('hamb').onclick=()=>menu.classList.toggle('abierto');
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('abierto')));
// aparecer al hacer scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.aparece').forEach((el,i)=>{el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});

// escena 3D: se inclina siguiendo el ratón
const esc=document.getElementById('escenario'),zona=document.getElementById('escena');
const fino=matchMedia('(pointer:fine)').matches;
const cuboPulso = zona.querySelector('.cubo3d');
const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
let pulsoActivo;
function lanzarPulso(tarjeta) {
  if (zona.dataset.acabado !== 'combinado' || movimientoReducido.matches) return;
  pulsoActivo?.remove();
  const escena = zona.getBoundingClientRect();
  const origen = tarjeta.getBoundingClientRect();
  const cubo = cuboPulso.getBoundingClientRect();
  const tarjetaX = origen.left + origen.width / 2;
  const tarjetaY = origen.top + origen.height / 2;
  const cuboX = Math.max(cubo.left, Math.min(tarjetaX, cubo.right));
  const cuboY = Math.max(cubo.top, Math.min(tarjetaY, cubo.bottom));
  const entrada = tarjeta.matches('.c1,.c2');
  const punto = document.createElement('span');
  punto.className = 'cubo-pulso-viajero';
  zona.append(punto);
  pulsoActivo = punto;
  const posicion = (x, y) => 'translate(' + (x-escena.left) + 'px,' + (y-escena.top) + 'px)';
  const inicio = posicion(entrada ? tarjetaX : cuboX, entrada ? tarjetaY : cuboY);
  const fin = posicion(entrada ? cuboX : tarjetaX, entrada ? cuboY : tarjetaY);
  const animacion = punto.animate([
    {transform:inicio,opacity:1},
    {transform:fin,opacity:0}
  ],{duration:570,easing:'ease-in-out'});
  animacion.onfinish = () => punto.remove();
}
zona.querySelectorAll('.chip').forEach(tarjeta => {
  tarjeta.addEventListener('pointerenter', evento => {
    if (evento.pointerType === 'mouse') lanzarPulso(tarjeta);
  });
  tarjeta.addEventListener('pointerdown', evento => {
    if (evento.pointerType !== 'mouse') lanzarPulso(tarjeta);
  });
});
zona.addEventListener('pointermove', evento => {
  if (zona.dataset.acabado !== 'luz') return;
  const rect = zona.getBoundingClientRect();
  zona.style.setProperty('--luz-x', ((evento.clientX-rect.left)/rect.width*100)+'%');
  zona.style.setProperty('--luz-y', ((evento.clientY-rect.top)/rect.height*100)+'%');
});
if(esc&&fino){addEventListener('mousemove',e=>{const r=zona.getBoundingClientRect();const x=(e.clientX-(r.left+r.width/2))/r.width,y=(e.clientY-(r.top+r.height/2))/r.height;esc.style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*10)+'deg)'},{passive:true})}
// tarjetas que se inclinan en 3D al pasar el ratón
if(fino){document.querySelectorAll('.tarjeta,.caja,.herr a').forEach(t=>{t.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(800px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateY(-4px)'});t.addEventListener('mouseleave',()=>{t.style.transform=''})})}

// modo claro / oscuro (se recuerda en este navegador)
const raiz=document.documentElement;
try{const t=localStorage.getItem('tema');if(t)raiz.dataset.tema=t}catch(e){}
document.getElementById('tema').onclick=()=>{const n=raiz.dataset.tema==='claro'?'oscuro':'claro';raiz.dataset.tema=n;try{localStorage.setItem('tema',n)}catch(e){}};
// Las horas son propuestas según el horario comercial, sujetas a confirmación.
const agendaVista = document.getElementById('agenda3d');
const agendaDias = agendaVista.querySelector('.ag-dias');
const agendaHoras = agendaVista.querySelector('.ag-horas');
const agendaEstado = document.getElementById('agenda-estado');
const agendaSolicitar = document.getElementById('agenda-solicitar');
const [anioAgenda, mesAgenda, hoyAgenda] = new Intl.DateTimeFormat('sv-SE', {
  timeZone:'Europe/Madrid', year:'numeric', month:'2-digit', day:'2-digit'
}).format(new Date()).split('-').map(Number);
const fechaAgenda = dia => new Date(Date.UTC(anioAgenda, mesAgenda-1, dia, 12));
const formatoAgenda = opciones => new Intl.DateTimeFormat('es-ES', {timeZone:'Europe/Madrid', ...opciones});
document.getElementById('agenda-mes').textContent = formatoAgenda({month:'long',year:'numeric'}).format(fechaAgenda(1));
let diaElegido;
function marcarAgenda(grupo, elegido) {
  grupo.querySelectorAll('button').forEach(boton => boton.setAttribute('aria-pressed',String(boton === elegido)));
}
function crearOpcionAgenda(texto, accion) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.textContent = texto;
  boton.setAttribute('aria-pressed','false');
  boton.addEventListener('click', () => accion(boton));
  return boton;
}
function elegirDiaAgenda(dia, boton) {
  diaElegido = dia;
  marcarAgenda(agendaDias, boton);
  agendaSolicitar.hidden = true;
  agendaSolicitar.removeAttribute('href');
  agendaHoras.replaceChildren();
  agendaEstado.textContent = 'Día ' + dia + ' seleccionado. Elegid una hora.';
  const franjas = fechaAgenda(dia).getUTCDay() === 6 ? [[9,14]] : [[9,14],[16,20]];
  for (const [abre,cierra] of franjas) {
    for (let minutos = abre*60; minutos < cierra*60; minutos += 30) {
      const hora = String(Math.floor(minutos/60)).padStart(2,'0') + ':' + String(minutos%60).padStart(2,'0');
      agendaHoras.append(crearOpcionAgenda(hora, opcion => {
        marcarAgenda(agendaHoras, opcion);
        const fecha = formatoAgenda({day:'numeric',month:'long',year:'numeric'}).format(fechaAgenda(diaElegido));
        agendaEstado.textContent = fecha + ' · ' + hora + ' · pendiente de confirmación.';
        agendaSolicitar.href = 'https://wa.me/34632107669?text=' + encodeURIComponent('Hola, nos gustaría solicitar una llamada el '+fecha+' a las '+hora+' (hora de Madrid). ¿Está disponible?');
        agendaSolicitar.hidden = false;
      }));
    }
  }
}
const primerDiaAgenda = (fechaAgenda(1).getUTCDay()+6)%7;
for (let i=0;i<primerDiaAgenda;i++) agendaDias.append(document.createElement('span'));
const ultimoDiaAgenda = new Date(Date.UTC(anioAgenda,mesAgenda,0)).getUTCDate();
for (let dia=1;dia<=ultimoDiaAgenda;dia++) {
  const opcion = crearOpcionAgenda(String(dia), boton => elegirDiaAgenda(dia, boton));
  opcion.disabled = dia <= hoyAgenda || fechaAgenda(dia).getUTCDay() === 0;
  agendaDias.append(opcion);
}

// la pantalla de la demo se orienta hacia el ratón
const pant=document.getElementById('pantalla'),pantEsc=document.getElementById('pantallaEscena');
if(pant&&fino){pantEsc.addEventListener('mousemove',e=>{const r=pantEsc.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pant.style.transform='rotateY('+(16-x*26)+'deg) rotateX('+(5+y*14)+'deg)'});pantEsc.addEventListener('mouseleave',()=>{pant.style.transform=''})}
// proceso en vivo: los pasos se encienden en cadena y vuelven a empezar
const pasos=[...document.querySelectorAll('[data-paso]')];let n=0;
const ciclo=()=>{if(n<pasos.length){pasos[n].classList.add('on');n++;setTimeout(ciclo,900)}else{setTimeout(()=>{pasos.forEach(p=>p.classList.remove('on'));n=0;setTimeout(ciclo,700)},2600)}};
setTimeout(ciclo,600);
// demos: cambiar el vídeo al elegir una pieza
(function(){var v=document.querySelector('#pantalla video'),pie=document.getElementById('pie-demo'),tit=document.querySelector('.pantalla-barra span');
var D={agentes:['demo · un agente por área','Maqueta de ejemplo · datos ficticios'],facturas:['demo · control de facturas','Maqueta de ejemplo · datos ficticios'],stock:['demo · control de stock','Maqueta de ejemplo · datos ficticios']};
document.querySelectorAll('.pieza[data-v]').forEach(function(p){p.style.cursor='pointer';p.addEventListener('click',function(){var k=p.dataset.v;
document.querySelectorAll('.pieza').forEach(function(x){
  x.classList.toggle('activa',x===p);
  x.setAttribute('aria-pressed',String(x===p));
});
v.src='media/demo-'+k+'.mp4';v.poster='media/demo-'+k+'.jpg';v.play().catch(function(){});tit.textContent=D[k][0];pie.textContent=D[k][1];})})})();
