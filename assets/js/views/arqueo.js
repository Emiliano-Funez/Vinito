function cashRegisterTotals(register) {
  let sales=register.sales||[];
  return {
    sales:sales,
    total:sales.reduce((sum, sale)=>sum+sale.total, 0),
    cash:sales.filter(sale=>sale.method==='Efectivo').reduce((sum, sale)=>sum+sale.total, 0),
    transfers:sales.filter(sale=>sale.method==='Transferencia').reduce((sum, sale)=>sum+sale.total, 0),
    cards:sales.filter(sale=>sale.method==='Tarjeta').reduce((sum, sale)=>sum+sale.total, 0)
  };
}

function cashRegisterTableRows(sales) {
  return sales.map(sale=>'<tr><td>'+esc(sale.time)+'</td><td>Mesa '+esc(sale.table)+'</td><td>'+esc(sale.waiter)+'</td><td>'+esc(sale.detail)+'</td><td>'+esc(sale.method)+'</td><td><b>'+cash(sale.total)+'</b></td></tr>').join('');
}

function cashRegisterMarkup(register) {
  let totals=cashRegisterTotals(register);
  let status=register.closedAt?'Cerrado':'En curso';
  let timeRange=cashTimeLabel(register.openedAt)+' – '+(register.closedAt?cashTimeLabel(register.closedAt):'En curso');
  return '<article class="cash-register"><div class="cash-register-title"><b>Arqueo #'+register.number+'</b><small>'+cashDateLabel(register.openedAt)+' · '+timeRange+'</small></div><div class="cash-register-total"><b>'+cash(totals.total)+'</b><small>'+totals.sales.length+' mesas cobradas</small></div><span class="tag '+(register.closedAt?'tag-paused':'tag-good')+'">'+status+'</span><button class="btn secondary" data-action="view-cash-detail" data-register-id="'+esc(register.id)+'">Ver detalle →</button></article>';
}

function renderCashRegisterDetail(register) {
  let totals=cashRegisterTotals(register);
  let rows=cashRegisterTableRows(totals.sales);
  let timeRange=cashTimeLabel(register.openedAt)+' – '+(register.closedAt?cashTimeLabel(register.closedAt):'En curso');
  let status=register.closedAt?'Arqueo cerrado':'Arqueo en curso';
  let actions='<button class="btn secondary" data-action="cash-history">← Historial de arqueos</button>';
  if(!register.closedAt)actions+='<button class="btn danger" data-action="close-cash">Cerrar arqueo</button>';
  let stats='<div class="sales-stats cash-totals"><article class="sales-stat"><small>Total vendido</small><strong>'+cash(totals.total)+'</strong><span>'+totals.sales.length+' mesas en esta caja</span></article><article class="sales-stat"><small>Efectivo</small><strong>'+cash(totals.cash)+'</strong><span>Pagos en efectivo</span></article><article class="sales-stat"><small>Transferencias</small><strong>'+cash(totals.transfers)+'</strong><span>Pagos por transferencia</span></article><article class="sales-stat"><small>Tarjeta</small><strong>'+cash(totals.cards)+'</strong><span>Pagos con tarjeta</span></article></div>';
  let table=totals.sales.length?'<div class="data-wrap"><table class="data"><thead><tr><th>Hora</th><th>Mesa</th><th>Mozo</th><th>Detalle</th><th>Pago</th><th>Total</th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<div class="empty">Todavía no hay mesas cobradas en esta caja.</div>';
  content.innerHTML=header('DETALLE DEL ARQUEO', 'Arqueo #'+register.number, cashDateLabel(register.openedAt)+' · '+timeRange+' · '+status, actions)+stats+'<section class="panel cash-history"><div class="section-head"><div><h2>Mesas cobradas</h2><p>Consumos, mozo, horario y medio de pago.</p></div><span class="tag '+(register.closedAt?'tag-paused':'tag-good')+'">'+status+'</span></div>'+table+'</section>';
}

function renderSales() {
  let selected=cashRegisters.find(register=>register.id===cashRegisterDetailId);
  if(selected) {
    renderCashRegisterDetail(selected);
    return;
  }
  cashRegisterDetailId=null;
  let action=cashOpen?'<button class="btn danger" data-action="close-cash">Cerrar arqueo</button>':'<button class="btn primary" data-action="open-cash">＋ Abrir arqueo</button>';
  let registers=cashRegisters.filter(register=>!cashDateFilter||cashDateKey(register.openedAt)===cashDateFilter);
  let history=registers.map(cashRegisterMarkup).join('');
  let emptyMessage=cashDateFilter?'No encontramos arqueos en esa fecha.':'Todavía no hay arqueos. Abrí una caja para iniciar el turno.';
  content.innerHTML=header('CONTROL DE CAJA', 'Arqueo de caja', 'Cada apertura empieza en cero. Buscá un día y consultá el detalle de sus mesas.', action)+'<section class="panel cash-history"><div class="section-head"><div><h2>Historial de arqueos</h2><p>Entrá en un arqueo para ver el resumen y todas las mesas cobradas en ese turno.</p></div><label class="cash-date-filter"><span>Buscar por fecha</span><input class="input" id="cashDateFilter" type="date" value="'+esc(cashDateFilter)+'"></label></div><div class="cash-register-list">'+(history||'<div class="empty">'+emptyMessage+'</div>')+'</div></section>';
}

function cashFmt(n) {
  return cash(n);

}
