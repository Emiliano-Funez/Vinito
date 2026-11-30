function showModal(title, eyebrow, html) {
  $('#modalTitle').textContent=title;
  $('#modalEyebrow').textContent=eyebrow;
  modalBody.innerHTML=html;
  if(!modal.open)modal.showModal();

}
function productOptionMarkup(p, tableId) {
  return '<div class="menu-item" data-product-name="'+esc(p.name.toLocaleLowerCase('es-AR'))+'"><span><b>'+esc(p.name)+'</b><small>'+cash(p.price)+' · '+p.stock+' disponibles</small></span><label class="menu-quantity-control"><span>Platos</span><input class="input menu-quantity" type="number" min="1" max="'+p.stock+'" value="1" step="1" aria-label="Cantidad de platos de '+esc(p.name)+'"></label><button class="round" data-action="add-item" data-table="'+tableId+'" data-product="'+p.id+'" aria-label="Agregar cantidad de '+esc(p.name)+'">+</button></div>';
}
