(function(){
var NUM='244922156681';
var DEF='Olá! Conheci a Erotranças Brilhantes e Makeup através do vosso website. Gostaria de obter informações sobre os serviços e disponibilidade para uma marcação.';
function wa(m){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(m||DEF)}
document.querySelectorAll('.wal').forEach(function(a){a.href=wa()});
var services=[
 {n:'Tranças',d:'Estilos de tranças pensados para valorizar a tua personalidade, com cuidado em cada detalhe.',t:'Serviço confirmado',img:'servico-trancas.svg',m:'Olá! Gostaria de saber mais sobre o serviço de tranças.'},
 {n:'Maquilhagem',d:'Maquilhagem para realçar a tua beleza natural em ocasiões especiais.',t:'A confirmar com a equipa',img:'servico-makeup.svg',m:'Olá! Gostaria de saber se têm disponível o serviço de maquilhagem e como marcar.'},
 {n:'Atendimento ao domicílio',d:'Tranças feitas em tua casa, em Luanda, com conforto e privacidade.',t:'Tranças ao domicílio em Luanda',img:'servico-domicilio.svg',m:'Olá! Gostaria de saber como funciona o atendimento de tranças ao domicílio em Luanda.'}
];
document.getElementById('cards').innerHTML=services.map(function(s){
  return '<article class="card rv"><div class="im"><img loading="lazy" alt="Imagem ilustrativa do serviço '+s.n+'" src="assets/images/portfolio/'+s.img+'"></div><div class="bd"><span class="tag">'+s.t+'</span><h3>'+s.n+'</h3><p>'+s.d+'</p><a class="btn dark" target="_blank" rel="noopener noreferrer" href="'+wa(s.m)+'">Consultar serviço</a></div></article>';
}).join('');
var sz=[[800,1100],[1000,750],[800,1000],[800,1100],[1000,750],[800,1000],[800,1100],[1000,750]];
var cat=['Tranças','Maquilhagem','Tranças','Maquilhagem','Tranças','Tranças','Maquilhagem','Tranças'];
var G=sz.map(function(s,i){return{src:'assets/images/portfolio/trabalho-'+(i+1)+'.svg',cat:cat[i],alt:'Exemplo ilustrativo de '+(cat[i]==='Tranças'?'tranças':'maquilhagem')}});
var view=G,cur=0,mas=document.getElementById('mas');
function render(f){
  view=f==='Todos'?G:G.filter(function(g){return g.cat===f});
  mas.innerHTML=view.map(function(g,i){return '<button data-i="'+i+'" style="animation-delay:'+i*40+'ms" aria-label="Ampliar: '+g.alt+'"><img loading="lazy" src="'+g.src+'" alt="'+g.alt+'"><span>'+g.cat+'</span></button>'}).join('');
}
render('Todos');
document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});render(b.dataset.f)}});
var lb=document.getElementById('lb'),li=document.getElementById('li'),lt=document.getElementById('lt');
function show(i){cur=(i+view.length)%view.length;li.src=view[cur].src;li.alt=view[cur].alt;lt.textContent=view[cur].cat+' · imagem ilustrativa'}
mas.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;show(+b.dataset.i);lb.classList.add('open');document.body.style.overflow='hidden'});
function close(){lb.classList.remove('open');document.body.style.overflow=''}
document.getElementById('lc').onclick=close;
document.getElementById('lp').onclick=function(){show(cur-1)};
document.getElementById('ln').onclick=function(){show(cur+1)};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
/* header + menu */
var hd=document.getElementById('hd'),bg=document.getElementById('bg'),mm=document.getElementById('mm');
function sc(){hd.classList.toggle('solid',scrollY>40||mm.classList.contains('open'))}
addEventListener('scroll',sc,{passive:true});sc();
bg.onclick=function(){var o=mm.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');sc()};
mm.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mm.classList.remove('open');bg.setAttribute('aria-expanded','false');sc()})});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -60px 0px'});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(el.classList.contains('card')?(i%3)*90:0)+'ms';io.observe(el)});
/* parallax discreto */
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,hb=document.querySelector('#inicio .bg');
if(!reduce)addEventListener('scroll',function(){if(scrollY<innerHeight*1.2)hb.style.transform='translateY('+(scrollY*.18)+'px)'},{passive:true});
/* formulário */
var fm=document.getElementById('fm');
var dt=document.getElementById('dt');dt.min=new Date().toISOString().split('T')[0];
function v(id){return document.getElementById(id).value.trim()}
function er(id,m){document.getElementById('e-'+id).textContent=m||''}
fm.addEventListener('submit',function(e){
  e.preventDefault();var bad=false;
  er('nome',v('nome').length<2?(bad=true,'Indica o teu nome.'):'');
  er('tel',/^[+\d][\d\s-]{6,}$/.test(v('tel'))?'':(bad=true,'Indica um número de telefone válido.'));
  er('srv',v('srv')?'':(bad=true,'Escolhe o serviço pretendido.'));
  er('dt',v('dt')?'':(bad=true,'Indica a data pretendida.'));
  if(bad)return;
  var p=v('dt').split('-'),L=['Olá! Gostaria de pedir uma marcação através do website.','Nome: '+v('nome'),'Telefone: '+v('tel'),'Serviço: '+v('srv'),'Data pretendida: '+p[2]+'/'+p[1]+'/'+p[0]];
  if(v('msg'))L.push('Mensagem: '+v('msg'));
  window.open(wa(L.join('\n')),'_blank','noopener,noreferrer');
  document.getElementById('ok').textContent='Abrimos o WhatsApp com a tua mensagem. Envia-a para a equipa; a marcação só fica confirmada quando a equipa responder.';
});
})();
