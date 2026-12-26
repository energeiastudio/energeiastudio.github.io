/* Energeia · venda internacional do livro do bebê
   Cole em LINKS o link de pagamento de cada idioma (Hotmart ou Stripe).
   Na plataforma, configure a página de obrigado (redirecionamento depois do pagamento) para:
     en    → https://energeiastudio.github.io/digital/thanks.html
     es    → https://energeiastudio.github.io/digital/gracias.html
     pt-PT → https://energeiastudio.github.io/digital/obrigado-pt.html
   Enquanto o link estiver vazio, o botão abre o Direct do Instagram. */
(function(){
const LINKS={
 'en':'',
 'es':'',
 'pt-PT':''
};
const IG='https://ig.me/m/energeiastudio';
const me=document.currentScript,L=(me&&me.dataset.lang)||'en';
document.querySelectorAll('[data-buy]').forEach(a=>{a.href='#comprar';a.addEventListener('click',e=>{e.preventDefault();
 const u=LINKS[L];if(u){location.href=u}else{window.open(IG,'_blank','noopener')}})});
})();
