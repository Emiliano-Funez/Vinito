function renderNav() {
  let items=navItems.filter(x=>x.roles.includes(role));
  if(!items.some(x=>x.id===view))view=items[0].id;
  $('#nav').innerHTML=items.map(x=>'<button class="nav-link '+(view===x.id?'active':'')+'" data-action="nav" data-view="'+x.id+'"><span class="nav-icon">'+x.icon+'</span>'+x.name+'</button>').join('');

}
function tableCard(t, i) {
  let s=tableState(t), x=getCurrent(t), total=t.tickets.flatMap(q=>q.lines).reduce((a, l)=>a+(getProduct(l.product)?.price||0)*l.qty, 0);
  let sub=x?'Comanda #'+x.id+' · '+(x.state==='ready'?'retirar':x.state==='delivered'?'entregado':'en cocina'):t.occupied?'Esperando pedido':'Tocar para abrir';
  return '<button class="table-card '+s+'" data-action="table" data-id="'+t.id+'" style="animation-delay:'+i*25+'ms"><span class="table-top"><span class="table-no">Mesa '+t.id+'</span><span class="badge '+s+'-badge">'+tableLabel(t)+'</span></span><span class="table-guests">'+(t.occupied?t.guests+' comensales · '+esc(t.waiter):'Disponible para clientes')+'</span><span class="table-meta"><span>'+sub+'</span><b>'+(total?cash(total):'')+'</b></span></button>';

}
function renderTables() {
  if(role==='encargada')filter='Todas';
  let busy=tables.filter(t=>t.occupied).length, ready=tables.filter(t=>tableState(t)==='ready').length, working=tables.flatMap(t=>t.tickets).filter(x=>x.state==='sent'||x.state==='preparing').length;
  let actions=role==='encargada'?'<button class="btn secondary" data-action="remove-table">− Quitar mesa</button><button class="btn primary" data-action="add-table">＋ Agregar mesa</button>':'';
  let shown=tables.filter(t=>filter==='Todas'||filter==='Libres'&&tableState(t)==='free'||filter==='Ocupadas'&&!['free', 'ready'].includes(tableState(t))||filter==='Listas'&&tableState(t)==='ready');
  let cards=shown.map(tableCard).join('');
  content.innerHTML=header('SERVICIO DE HOY', 'Mesas', 'Un vistazo al salón, los pedidos y lo que ya está listo.', actions)+'<div class="stats"><article class="stat" style="--tint:var(--greenbg)"><div class="stat-label">Mesas libres</div><div class="stat-value">'+(tables.length-busy)+'</div><div class="stat-note">de '+tables.length+' mesas</div></article><article class="stat" style="--tint:var(--redbg)"><div class="stat-label">Ocupadas</div><div class="stat-value">'+busy+'</div><div class="stat-note">con clientes en el salón</div></article><article class="stat" style="--tint:#f0ecd8"><div class="stat-label">En cocina</div><div class="stat-value">'+working+'</div><div class="stat-note">comandas en preparación</div></article><article class="stat" style="--tint:var(--amberbg)"><div class="stat-label">Listas para llevar</div><div class="stat-value">'+ready+'</div><div class="stat-note">la cocina está avisando</div></article></div><div class="section-head"><div><h2>Plano del salón</h2><p>Elegí una mesa para tomar o revisar un pedido.</p></div><div class="filters">'+['Todas', 'Libres', 'Ocupadas', 'Listas'].map(x=>'<button class="filter '+(filter===x?'active':'')+'" data-action="filter" data-filter="'+x+'">'+x+'</button>').join('')+'</div></div><div class="table-grid">'+cards+'</div><div class="legend"><span><i class="dot free"></i>Libre</span><span><i class="dot busy"></i>Ocupada o en cocina</span><span><i class="dot ready"></i>Pedido listo</span></div>';

  if(role==='encargada') {
    content.querySelector('.stats')?.remove();
    content.querySelector('.filters')?.remove();
    content.querySelector('.legend')?.remove();
  }
}
