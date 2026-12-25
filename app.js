
function enc(){try{return JSON.parse(localStorage.onda_enc||'[]')}catch(e){return[]}}
function guardarEnc(a){localStorage.onda_enc=JSON.stringify(a);var n=a.reduce(function(s,i){return s+i.qty},0);var c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,cor){var a=enc();var k=id+'|'+(cor||'');var f=a.find(function(i){return i.key===k});if(f)f.qty++;else a.push({key:k,id:id,tam:cor||'',qty:1});guardarEnc(a);var m=document.getElementById('addMsg');if(m)m.textContent='Adicionado à encomenda.';}
function imgSrc(s){return (window.IMG&&window.IMG[String(s).replace('img/','')])||s}
function fmt(v){return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' MT'}
function card(p,i){return '<a class="card rv" style="transition-delay:'+(Math.min(i,5)*90)+'ms" href="produto.html?id='+p.id+'"><div class="ph"><img src="'+imgSrc(p.img)+'" alt="'+p.nome+'" loading="lazy"></div><h3>'+p.nome+'</h3><p class="tag">'+p.tag+'</p><div class="rowfoot"><span class="price">'+fmt(p.preco)+'</span><span class="more">Ver</span></div></a>'}
function desliza(id,dir){var r=document.getElementById(id);if(r)r.scrollBy({left:dir*r.clientWidth*.82,behavior:'smooth'})}
function observar(){var els=document.querySelectorAll('.rv:not(.in)');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06,rootMargin:'0px 60px -2% 60px'});els.forEach(function(e){io.observe(e)});}
document.addEventListener('DOMContentLoaded',function(){guardarEnc(enc());observar();var h=document.querySelector('header');addEventListener('scroll',function(){if(h)h.classList.toggle('scrolled',scrollY>8)},{passive:true});});
