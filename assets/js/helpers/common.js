const $=s=>document.querySelector(s), content=$('#content'), modal=$('#modal'), modalBody=$('#modalBody');
function esc(v) {
  return String(v==null?'':v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", "&#39;");

}
function cash(n) {
  return new Intl.NumberFormat('es-AR', {
    style:'currency', currency:'ARS', maximumFractionDigits:0
  }).format(n);

}
function getProduct(id) {
  return products.find(p=>p.id===id);

}
function lineName(line) {
  return line.name||getProduct(line.product)?.name||'Producto';

}
function linePrice(line) {
  return Number.isFinite(line.price)?line.price:(getProduct(line.product)?.price||0);

}
function getCurrent(t) {
  return t.tickets.filter(x=>x.state!=='delivered').at(-1);

}
function person() {
  return role==='mozo'?'Mateo':role==='cocina'?'Cocina':'Sofía';

}
function tableState(t) {
  if(!t.occupied)return'free';
  let x=getCurrent(t);
  return x&&x.state==='ready'?'ready':'occupied';

}
function tableLabel(t) {
  let s=tableState(t), x=getCurrent(t);
  return s==='occupied'&&x&&(x.state==='sent'||x.state==='preparing')?'En cocina':stateLabel(s);

}
function stateLabel(s) {
  return({
    free:'Libre', occupied:'Ocupada', kitchen:'En cocina', ready:'Lista para llevar'
  })[s];

}
function header(kicker, title, desc, actions) {
  return '<div class="page-head"><div><small class="eyebrow">'+kicker+'</small><h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+(actions?'<div class="actions">'+actions+'</div>':'')+'</div>';

}
