function openTable(id, keepSearch) {
  if(!keepSearch)modalProductSearch='';
  let t=tables.find(x=>x.id===id);
  if(!t)return;
  if(role==='mozo'&&!t.occupied) {
    t.occupied=true;
    t.waiter=person();
    t.guests=2;

  }
  if(!t.occupied) {
    showModal('Mesa '+id, 'MESA DISPONIBLE', '<p class="waiter">Abrí la mesa cuando se sienten los clientes.</p><div class="modal-actions"><button class="btn primary" data-action="start-table" data-id="'+id+'">＋ Abrir mesa</button></div>');
    return;

  }
  let x=getCurrent(t), lines=x?x.lines:[], canEdit=role!=='cocina'&&(!x||x.state==='draft');
  let order=lines.map(l=>'<div class="order-item"><span>'+l.qty+' × '+esc(getProduct(l.product)?.name)+'</span><b>'+cash((getProduct(l.product)?.price||0)*l.qty)+'</b></div>').join('');
  let availableProducts=products.filter(p=>p.active&&p.stock>0);
  let productQuery=modalProductSearch.trim().toLocaleLowerCase('es-AR');
  let matchingProducts=productQuery?availableProducts.filter(p=>p.name.toLocaleLowerCase('es-AR').includes(productQuery)):[];
  let choices=canEdit?'<div class="modal-section"><h3>Agregar productos</h3><input class="input modal-search" id="productSearch" data-table="'+id+'" type="search" placeholder="Buscar producto por nombre" aria-label="Buscar producto por nombre" value="'+esc(modalProductSearch)+'"><div class="menu-list" id="productResults">'+matchingProducts.map(p=>productOptionMarkup(p,id)).join('')+'</div><div class="empty" id="noProductResults" '+(matchingProducts.length?'hidden':'')+'>'+(productQuery?'No encontramos productos con ese nombre.':'Escribí el nombre del producto para buscar.')+'</div></div>':'';
  let actions=canEdit?'<button class="btn primary" data-action="send" data-id="'+id+'" '+(lines.length?'':'disabled')+'>Enviar a cocina →</button>':'';
  if(x&&x.state==='ready'&&role==='mozo')actions+='<button class="btn green" data-action="delivered" data-id="'+x.id+'">✓ Marcar entregado</button>';
  if(role==='encargada')actions+='<button class="btn secondary" data-action="checkout" data-id="'+id+'">Cobrar mesa</button>';
  let guest=role==='cocina'?'':'<div class="modal-section"><h3>Comensales</h3><div class="guest-control"><button class="round" data-action="guests" data-id="'+id+'" data-n="-1">−</button><b>'+t.guests+'</b><button class="round" data-action="guests" data-id="'+id+'" data-n="1">+</button><small class="waiter">Atiende '+esc(t.waiter)+'</small></div></div>';
  let orderSection=lines.length?'<div class="modal-section"><h3>Pedido actual</h3><div class="order-list">'+order+'</div></div>':'';
  showModal('Mesa '+id, 'PEDIDO · '+tableLabel(t).toUpperCase(), guest+orderSection+choices+'<div class="modal-actions">'+actions+'</div>');

}
function ensureDraft(t) {
  let x=getCurrent(t);
  if(!x||x.state!=='draft') {
    x= {
      id:nextId++, table:t.id, waiter:t.waiter||person(), state:'draft', sentAt:Date.now(), lines:[]
    };
    t.tickets.push(x);

  }
  return x;

}
function addItem(tableId, productId, quantity) {
  let t=tables.find(x=>x.id===tableId), p=getProduct(productId);
  if(!t||!p||p.stock<1)return;
  let amount=Number(quantity);
  if(!Number.isInteger(amount)||amount<1) {
    notify('Ingresá una cantidad válida de platos.', true);
    return;
  }
  let current=getCurrent(t), currentLine=current&&current.state==='draft'?current.lines.find(q=>q.product===productId):null;
  let remaining=p.stock-(currentLine?.qty||0);
  if(amount>remaining) {
    notify('Solo quedan '+Math.max(remaining, 0)+' unidades de '+p.name+'.', true);
    return;
  }
  let x=ensureDraft(t), line=x.lines.find(q=>q.product===productId);
  if(line)line.qty+=amount;
  else x.lines.push({
    product:productId, qty:amount, note:''
  });
  render();
  openTable(tableId, true);

}
function sendToKitchen(id) {
  let t=tables.find(x=>x.id===id), x=t&&getCurrent(t);
  if(!x||!x.lines.length)return;
  let short=x.lines.find(l=>(getProduct(l.product)?.stock||0)<l.qty);
  if(short) {
    notify('No alcanza el stock de '+getProduct(short.product).name+'.', true);
    return;

  }
  x.lines.forEach(l=>getProduct(l.product).stock-=l.qty);
  x.state='sent';
  x.sentAt=Date.now();
  x.waiter=t.waiter||person();
  lastArrival=x.id;
  modal.close();
  render();
  notify('Comanda enviada a cocina.');

}
function updateTicket(id, state) {
  let x=tables.flatMap(t=>t.tickets).find(q=>q.id===id);
  if(!x)return;
  if(state==='delivered'&&role!=='mozo') {
    notify('Solo el mozo puede marcar el pedido como entregado desde la mesa.', true);
    return;
  }
  x.state=state;
  if(modal.open)modal.close();
  render();
  notify(state==='preparing'?'Mesa '+x.table+': pedido aceptado.':state==='ready'?'Mesa '+x.table+': ¡sale el pedido!':'Mesa '+x.table+': pedido entregado.', state==='ready');

}
function tableTotal(t) {
  return t.tickets.flatMap(x=>x.lines).reduce((a, l)=>a+(getProduct(l.product)?.price||0)*l.qty, 0);

}
function checkout(id) {
  let t=tables.find(x=>x.id===id);
  showModal('Cobrar mesa '+id, 'CIERRE DE MESA', '<p class="waiter">Elegí cómo pagaron.</p><div class="order-item"><b>Total de la mesa</b><b>'+cash(tableTotal(t))+'</b></div><div class="pay-options"><label><input name="pay" type="radio" value="Efectivo" checked> Efectivo</label><label><input name="pay" type="radio" value="Transferencia"> Transferencia</label><label><input name="pay" type="radio" value="Tarjeta"> Tarjeta</label></div><div class="modal-actions"><button class="btn secondary" data-action="close">Volver</button><button class="btn primary" data-action="pay" data-id="'+id+'">Confirmar cobro</button></div>');

}
function confirmPay(id) {
  let t=tables.find(x=>x.id===id), register=getActiveCashRegister();
  if(!t||!cashOpen||!register) {
    notify('Primero abrí el arqueo de caja.', true);
    modal.close();
    return;

  }
  let method=modalBody.querySelector('[name=pay]:checked')?.value||'Efectivo';
  register.sales.unshift({
    table:id, waiter:t.waiter, total:tableTotal(t), method:method, time:cashTimeLabel(new Date().toISOString()), detail:t.tickets.flatMap(x=>x.lines).map(l=>l.qty+' × '+getProduct(l.product)?.name).join(', ')||'Consumo del salón'
  });
  saveCashRegisters();
  t.occupied=false;
  t.guests=0;
  t.waiter='';
  t.tickets=[];
  modal.close();
  view='mesas';
  render();
  notify('Mesa '+id+' cobrada y liberada.');

}
function newProduct() {
  showModal('Nuevo producto', 'CARTA DEL LOCAL', '<form id="productForm"><div class="form-grid"><div class="field"><label>Nombre</label><input class="input" name="name" required></div><div class="field"><label>Categoría</label><select class="select" name="category"><option>Platos</option><option>Entradas</option><option>Bebidas</option><option>Vinos</option><option>Postres</option></select></div><div class="field"><label>Precio</label><input class="input" name="price" type="number" min="0" required></div><div class="field"><label>Stock</label><input class="input" name="stock" type="number" min="0" value="0"></div><div class="field"><label>Stock mínimo</label><input class="input" name="min" type="number" min="0" value="4"></div></div><div class="modal-actions"><button type="button" class="btn secondary" data-action="close">Cancelar</button><button class="btn primary">Crear producto</button></div></form>');

}
