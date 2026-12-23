/* Energeia · compra pela InfinitePay (Checkout Integrado)
   IP_HANDLE: a InfiniteTag da conta que recebe, sem o $.
   Para mudar um preço, troque o valor em centavos (2990 = R$ 29,90). */
(function(){
const IP_HANDLE='ora-coworking';
const PRODUTOS={
 livro:{price:2990,description:'Livro do bebê digital'},
 planner:{price:2990,description:'Planner 2027 digital'},
 agenda:{price:8990,description:'Agenda personalizada 2027 (impressa)'}
};
/* Links fixos criados no app (Vendas → Checkout). Se existir, o botão vai direto para ele. */
const LINKS={
 livro:'https://checkout.infinitepay.io/ora-coworking/kDEw1KbDUI',
 planner:'https://checkout.infinitepay.io/ora-coworking/YSZfBxqvhT',
 agenda:'https://checkout.infinitepay.io/ora-coworking/X9nlUchQN6'
};
const IG='https://ig.me/m/energeiastudio';
function aviso(a,detalhe){
 let box=a.parentNode.querySelector('.pay-erro');
 if(!box){box=document.createElement('p');box.className='pay-erro';box.style.cssText='flex-basis:100%;margin-top:12px;padding:12px 14px;border-radius:14px;background:#fff3f3;color:#8a3b3b;font-size:.9rem;line-height:1.45;text-align:left';a.insertAdjacentElement('afterend',box)}
 box.innerHTML='Não consegui abrir a página de pagamento agora. Tente de novo em instantes ou <a href="'+IG+'" target="_blank" rel="noopener" style="text-decoration:underline;color:inherit">fale com a gente no Direct</a>.<br><small style="opacity:.7">detalhe: '+String(detalhe).replace(/[<>&]/g,'')+'</small>';
}
async function comprar(a){
 const id=a.dataset.buy,p=PRODUTOS[id];if(!p){aviso(a,'produto '+id);return}
 if(LINKS[id]){location.href=LINKS[id];return}
 const t=a.innerHTML;a.innerHTML='Abrindo o pagamento…';a.style.pointerEvents='none';
 try{
  const r=await fetch('https://api.checkout.infinitepay.io/links',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({handle:IP_HANDLE,order_nsu:id+'-'+Date.now().toString(36),redirect_url:new URL('/digital/obrigado.html?p='+id,location.href).href,itens:[{quantity:1,price:p.price,description:p.description}]})});
  let j=null;try{j=await r.json()}catch(_){}
  if(j&&j.url){location.href=j.url;return}
  throw new Error('HTTP '+r.status+(j?' '+JSON.stringify(j).slice(0,160):''));
 }catch(e){a.innerHTML=t;a.style.pointerEvents='';aviso(a,e&&e.message||e)}
}
document.querySelectorAll('[data-buy]').forEach(a=>{a.href='#comprar';a.addEventListener('click',e=>{e.preventDefault();comprar(a)})});
window.EnergeiaCheckout={handle:IP_HANDLE};
})();
