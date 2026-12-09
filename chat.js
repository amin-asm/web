/* Chat del asistente — web nueva (nov 2026).
   Guion escrito a mano, sin servidor ni datos guardados: la conversación viaja
   dentro del enlace de WhatsApp. Voz plural y de empresa, sin sectores fijos. */
(function(){
'use strict';
var NUMERO='34632107669';
var GUION={
 inicio:{dice:['¡Hola! 👋 Somos InfinitumTech As.','¿Qué proceso os está quitando más tiempo?'],
  ops:['Atender WhatsApp y llamadas','Reservas y citas','Contactos que se pierden','Facturas y papeleo','Stock e inventario','Más ejemplos','Otro proceso']},
 'Más ejemplos':{dice:['Estos son otros procesos que podemos analizar. Elegid el que más se parezca a vuestro caso.'],ops:["Presupuestos pendientes","Comparar precios de proveedores","Margen por obra","Partes de trabajo","Capacidad del equipo","Agenda dental","Arranque de proyectos","Contratos y documentación"]},
 'Presupuestos pendientes':{dice:["Seguimiento de presupuestos enviados y aviso al equipo cuando toca retomarlos.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Comparar precios de proveedores':{dice:["Comparación de ofertas para la misma referencia antes de hacer un pedido.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Margen por obra':{dice:["Cruce de ingresos, materiales y horas para ver el margen de cada obra.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Partes de trabajo':{dice:["Registro de partes y horas para evitar trasladar los datos a mano.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Capacidad del equipo':{dice:["Visibilidad sobre la carga de trabajo y la capacidad disponible.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Agenda dental':{dice:["Consulta de huecos y gestión de citas según disponibilidad.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Arranque de proyectos':{dice:["Recogida de información y organización de tareas al iniciar un proyecto.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Contratos y documentación':{dice:["Organización de documentos y avisos para revisar los pasos pendientes.",'¿Qué parte de este proceso os gustaría mejorar? Podéis contárnoslo abajo.'],ops:['Quiero hablar con el equipo']},
 'Atender WhatsApp y llamadas':{dice:['Es de lo que más implantamos. Un asistente responde las consultas de siempre a cualquier hora y avisa al equipo solo cuando hace falta.','¿Cuántos mensajes o llamadas recibís a la semana, más o menos?'],
  ops:['Menos de 50','Entre 50 y 200','Más de 200','Aún no lo sabemos']},
 'Reservas y citas':{dice:['La agenda puede llenarse sola: la persona elige hueco, queda en el calendario y recibe el recordatorio el día antes. Si cancela, el hueco vuelve a quedar libre.','¿Cuántas citas o reservas gestionáis a la semana?'],
  ops:['Menos de 20','Entre 20 y 100','Más de 100','Aún no lo sabemos']},
 'Contactos que se pierden':{dice:['Escriban por donde escriban —web, redes, WhatsApp o una llamada perdida—, todo queda registrado y clasificado, y llega aviso al momento de los que interesan.','¿Por dónde os suelen escribir?'],
  ops:['Redes sociales','WhatsApp','La web','Por teléfono','Por varios sitios']},
 'Facturas y papeleo':{dice:['Las facturas llegan al correo y se procesan solas: se lee cada una, se extraen los datos y acaban en la hoja de cálculo y en su carpeta. Sin teclear nada.','¿Cuántas facturas o documentos manejáis al mes, más o menos?'],
  ops:['Menos de 50','Entre 50 y 200','Más de 200']},
 'Stock e inventario':{dice:['El stock se actualiza solo con cada venta o entrada, y llega un aviso antes de quedarse sin producto, no después.','¿Cuántos productos tenéis, más o menos?'],
  ops:['Menos de 100','Entre 100 y 1.000','Más de 1.000']},
 'Otro proceso':{dice:['Contadnos qué proceso es y os decimos con franqueza si se puede automatizar. Si no compensa, también os lo diremos.'],
  ops:['Escribirlo aquí','Quiero hablar con el equipo']},
 'Escribirlo aquí':{dice:['Adelante, os leemos. Escribidlo abajo con vuestras palabras.'],ops:[]},
 final:{dice:['¿Con qué nombre queréis firmar la consulta?','Podéis escribirlo aquí o continuar directamente. En WhatsApp podréis revisar y enviar el mensaje.'],ops:['Seguir en WhatsApp']}
};
var SALIDAS=['Seguir en WhatsApp','Quiero hablar con el equipo'];
var memoria=[],nombre='',pidiendoNombre=false,arrancado=false;

var lanz=document.createElement('button');
lanz.className='chat-lanz';lanz.type='button';lanz.setAttribute('aria-label','Hablar con el asistente');
lanz.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><circle cx="8.4" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="15.6" cy="12" r="1.2"/></svg>Hablar con el asistente';
var panel=document.createElement('div');
panel.className='chat-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Conversación con el asistente');
panel.innerHTML='<div class="chat-cab"><div class="chat-av">IT</div><div class="chat-quien"><b>InfinitumTech As</b><span><i></i>Respuesta inmediata · 24/7</span></div><button class="chat-x" type="button" aria-label="Cerrar la conversación">&times;</button></div><div class="chat-hilo" aria-live="polite"></div><div class="chat-ops"></div><form class="chat-form"><input type="text" placeholder="Escribid vuestro mensaje" aria-label="Mensaje" autocomplete="off"><button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form>';
document.body.appendChild(lanz);document.body.appendChild(panel);
var hilo=panel.querySelector('.chat-hilo'),ops=panel.querySelector('.chat-ops'),form=panel.querySelector('.chat-form'),campo=form.querySelector('input');

function hora(){return new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}
function burbuja(t,mio){var d=document.createElement('div');d.className='chat-msg '+(mio?'chat-yo':'chat-bot');d.textContent=t;d.title=hora();hilo.appendChild(d);hilo.scrollTop=hilo.scrollHeight}
function escribiendo(on){var e=hilo.querySelector('.chat-esc');if(on&&!e){e=document.createElement('div');e.className='chat-esc';e.innerHTML='<i></i><i></i><i></i>';hilo.appendChild(e);hilo.scrollTop=hilo.scrollHeight}else if(!on&&e)e.remove()}
function recordar(t){memoria.push(t)}
function enlaceWA(){
 var m='Buenas'+(nombre?', somos '+nombre:'')+'. Os escribimos desde la web de InfinitumTech As.';
 if(memoria.length)m+='\n\nResumen de lo consultado con el asistente:\n'+memoria.map(function(x,i){return (i+1)+'. '+x}).join('\n');
 m+='\n\n¿Podéis darnos más información, por favor?';
 if(m.length>900)m=m.slice(0,897)+'...';
 return 'https://wa.me/'+NUMERO+'?text='+encodeURIComponent(m);
}
function pintar(lista){
 ops.innerHTML='';
 lista.forEach(function(o){
  if(SALIDAS.indexOf(o)>-1){
   var a=document.createElement('a');a.className='chat-op chat-op-wa';a.href=enlaceWA();a.target='_blank';a.rel='noopener noreferrer';a.textContent=o;
   a.addEventListener('click',function(){a.href=enlaceWA()});
   ops.appendChild(a);return;
  }
  var b=document.createElement('button');b.className='chat-op';b.type='button';b.textContent=o;b.addEventListener('click',function(){elegir(o)});ops.appendChild(b);
 });
}
function responder(paso){
 var g=GUION[paso];if(!g)return;ops.innerHTML='';var i=0;
 (function sig(){
  if(i>=g.dice.length){
   if(paso==='final')pidiendoNombre=true;
   if(g.ops.length)pintar(g.ops);
   return;
  }
  escribiendo(true);var t=g.dice[i++];
  setTimeout(function(){escribiendo(false);burbuja(t,false);setTimeout(sig,320)},Math.min(1500,420+t.length*16));
 })();
}
function elegir(op){
 burbuja(op,true);recordar(op);ops.innerHTML='';
 if(pidiendoNombre){pidiendoNombre=false;pintar(['Seguir en WhatsApp']);return}
 setTimeout(function(){responder(GUION[op]?op:'final')},400);
}
function abrir(){panel.hidden=false;lanz.hidden=true;campo.focus();if(!arrancado){arrancado=true;responder('inicio')}}
function cerrar(){panel.hidden=true;lanz.hidden=false;lanz.focus()}
lanz.addEventListener('click',abrir);
panel.querySelector('.chat-x').addEventListener('click',cerrar);
addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)cerrar()});
form.addEventListener('submit',function(e){
 e.preventDefault();var t=campo.value.trim();if(!t)return;campo.value='';burbuja(t,true);
 if(pidiendoNombre){nombre=t;pidiendoNombre=false;burbuja('Gracias. Revisad y enviad vuestra consulta en WhatsApp.',false);pintar(['Seguir en WhatsApp']);return}
 recordar(t);setTimeout(function(){responder('final')},500);
});
panel.querySelector('.chat-quien span').textContent='Orientación guiada';
})();
