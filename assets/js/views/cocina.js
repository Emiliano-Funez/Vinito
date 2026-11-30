function elapsed(time) {
  let m=Math.max(0, Math.floor((Date.now()-time)/60000));
  return m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2, '0')+' min':m+' min';

}
function kitchenCard(x) {
  let lines=x.lines.map(l=>'<li><span class="qty">'+l.qty+'×</span><span>'+esc(getProduct(l.product)?.name||'Producto')+(l.note?'<small class="note">'+esc(l.note)+'</small>':'')+'</span></li>').join('');
  let action=x.state==='sent'?'<button class="btn primary small" data-action="accept" data-id="'+x.id+'">Aceptar pedido</button>':x.state==='preparing'?'<button class="btn amber small" data-action="sale" data-id="'+x.id+'">Sale · listo</button>':'<button class="btn secondary small" data-action="delivered" data-id="'+x.id+'">Entregado</button>';
  return '<article class="ticket '+(x.id===lastArrival?'new':'')+'"><div class="ticket-head"><div><div class="ticket-table">Mesa '+x.table+'</div><div class="ticket-time">Comanda #'+x.id+'</div></div><div class="ticket-time">Espera<div class="timer" data-time="'+x.sentAt+'">'+elapsed(x.sentAt)+'</div></div></div><ul class="ticket-lines">'+lines+'</ul><div class="ticket-foot"><span class="waiter">Mozo: '+esc(x.waiter)+'</span>'+action+'</div></article>';

}
function renderKitchen() {
  let list=tables.flatMap(t=>t.tickets).filter(x=>x.state!=='delivered').sort((a, b)=>a.sentAt-b.sentAt);
  let cols=[['sent', 'Nuevos pedidos'], ['preparing', 'En preparación'], ['ready', 'Sale · listo']];
  content.innerHTML=header('PANTALLA DE PRODUCCIÓN', 'Cocina', 'Las comandas llegan por orden de entrada. El cronómetro ayuda a ver cuál espera más.')+'<div class="columns">'+cols.map(pair=> {
    let items=list.filter(x=>x.state===pair[0]);
    return'<section class="column"><div class="column-head"><h2>'+pair[1]+'</h2><span class="count">'+items.length+'</span></div><div class="ticket-list">'+(items.length?items.map(kitchenCard).join(''):'<div class="empty">No hay comandas en esta etapa.</div>')+'</div></section>';

  }).join('')+'</div><div class="callout"><b>Aceptar pedido</b> lo pasa a preparación. <b>Sale · listo</b> avisa al mozo y marca la mesa en ámbar.</div>';

}
