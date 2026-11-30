function render() {
  document.body.classList.toggle('manager-tables',role==='encargada'&&view==='mesas');
  let name=person();
  $('#userName').textContent=name;
  $('#userRole').textContent=role.charAt(0).toUpperCase()+role.slice(1);
  $('#avatar').textContent=name.charAt(0);
  $('#cashPill').hidden=role!=='encargada';
  $('#cashPill').className='cash-pill '+(cashOpen?'open':'');
  $('#cashPill').textContent=cashOpen?'● Caja abierta · '+cashStart:'○ Caja cerrada';
  renderNav();
  ({
    mesas:renderTables, cocina:renderKitchen, productos:renderProducts, arqueo:renderSales, ticket:renderTicket
  }
  [view]||renderTables)();

}
