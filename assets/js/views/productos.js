function renderProducts() {
  let q=$('#search')?$('#search').value.toLocaleLowerCase('es-AR'):'', low=$('#low')?$('#low').checked:false;
  let items=products.filter(p=>(!q||p.name.toLocaleLowerCase('es-AR').includes(q))&&(!low||p.stock<=(p.min??4)));
  let rows=items.map(p=> {
    let lowStock=p.stock<=(p.min??4), label=p.stock===0?'Agotado':lowStock?'Stock bajo':'Disponible', tag=p.stock===0?'tag-empty':lowStock?'tag-low':'tag-good';
    return'<tr><td><b>'+esc(p.name)+'</b><div class="product-category">'+esc(p.category)+'</div></td><td>'+cash(p.price)+'</td><td>'+p.stock+'</td><td><span class="tag '+tag+'">'+label+'</span></td><td><button class="text-btn stock-add-button" data-action="add-stock" data-id="'+p.id+'">＋ Reponer</button></td><td><button class="text-btn delete-product" data-action="delete-product" data-id="'+p.id+'">Eliminar</button></td></tr>';

  }).join('');
  content.innerHTML=header('CARTA Y MERCADERÍA', 'Productos', 'Precios, existencias y avisos para reponer.', '<button class="btn primary" data-action="new-product">＋ Nuevo producto</button>')+'<section class="panel"><div class="toolbar"><input class="input search" id="search" placeholder="Buscar producto por nombre" value="'+esc(q)+'"><label><input id="low" type="checkbox" '+(low?'checked':'')+'> <small>Stock bajo</small></label></div><div class="data-wrap"><table class="data"><thead><tr><th>Producto</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Reponer</th><th>Eliminar</th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="callout">La importación de Excel la agregamos al conectar la base y validar cada fila antes de guardarla.</div></section>';

}
