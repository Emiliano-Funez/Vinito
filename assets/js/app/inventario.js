function addStock(id) {
  let product=getProduct(id);
  if(!product)return;
  showModal('Reponer stock', 'INGRESO DE MERCADERÍA', '<form id="stockForm" data-product-id="'+product.id+'"><p class="waiter">'+esc(product.name)+' · stock actual: <b>'+product.stock+'</b></p><div class="form-grid"><div class="field full"><label for="stockQuantity">Unidades que compraste</label><input class="input" id="stockQuantity" name="quantity" type="number" min="1" step="1" required autofocus></div></div><div class="modal-actions"><button type="button" class="btn secondary" data-action="close">Cancelar</button><button class="btn primary">Sumar al stock</button></div></form>');
}

function productHasOpenOrder(id) {
  return tables.some(table=> {
    let ticket=getCurrent(table);
    return ticket&&ticket.lines.some(line=>line.product===id);
  });
}

function requestProductDelete(id) {
  let product=getProduct(id);
  if(!product)return;
  if(productHasOpenOrder(id)) {
    notify('No se puede eliminar: el producto está en una comanda activa. Cerrá ese pedido primero.', true);
    return;
  }
  showModal('Eliminar producto', 'CONFIRMAR ELIMINACIÓN', '<p class="waiter">¿Querés eliminar <b>'+esc(product.name)+'</b> de la carta? Se quitará del catálogo y no se podrá agregar a nuevos pedidos.</p><div class="modal-actions"><button class="btn secondary" data-action="close">Cancelar</button><button class="btn danger" data-action="confirm-delete-product" data-id="'+product.id+'">Eliminar definitivamente</button></div>');
}

function deleteProduct(id) {
  let product=getProduct(id);
  if(!product)return;
  if(productHasOpenOrder(id)) {
    modal.close();
    notify('No se puede eliminar: el producto está en una comanda activa. Cerrá ese pedido primero.', true);
    return;
  }
  tables.forEach(table=>table.tickets.forEach(ticket=>ticket.lines.forEach(line=> {
    if(line.product!==id)return;
    if(line.name==null)line.name=product.name;
    if(!Number.isFinite(line.price))line.price=product.price;
  })));
  products.splice(products.indexOf(product), 1);
  modal.close();
  render();
  notify(product.name+' eliminado de la carta.');
}

