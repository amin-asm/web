/* Reconoce a quien llega desde nuestro anuncio de ChatGPT y abre el WhatsApp con
   una frase que lo dice. No usa cookies, no guarda ni envía nada: solo lee el
   enlace con el que se ha entrado y lo conserva al pasar de una página a otra. */
(function(){
'use strict';
var q=new URLSearchParams(location.search);
if(q.get('utm_source')!=='chatgpt')return;
var FRASE='Vengo del anuncio de ChatGPT.';
/* En "document" y al final del clic: así también coge los enlaces que el chat y
   las calculadoras escriben en el último momento. */
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 var u;try{u=new URL(a.href)}catch(_){return}
 if(u.hostname==='wa.me'){
  var t=(u.searchParams.get('text')||'').trim();
  if(t.indexOf(FRASE)===0)return;
  a.href=u.origin+u.pathname+'?text='+encodeURIComponent(FRASE+(t?' '+t:' Hola, nos gustaría hablar de nuestro caso.'));
 }else if(u.origin===location.origin&&!u.searchParams.has('utm_source')&&!(u.pathname===location.pathname&&u.hash)){
  u.searchParams.set('utm_source','chatgpt');a.href=u.href;
 }
});
})();
