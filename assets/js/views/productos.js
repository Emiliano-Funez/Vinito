function renderProducts() {
  let q=$('#search')?$('#search').value.toLocaleLowerCase('es-AR'):'', low=$('#low')?$('#low').checked:false;
  let items=products.filter(p=>(!q||(p.name+' '+p.code+' '+p.category).toLocaleLowerCase('es-AR').includes(q))&&(!low||p.stock<=p.min));
  let rows=items.map(p=> {
    let label=p.stock===0?'Agotado':p.stock<=p.min?'Stock bajo':'Disponible', tag=p.stock===0?'tag-empty':p.stock<=p.min?'tag-low':'tag-good';
    return'<tr><td><b>'+esc(p.name)+'</b><div class="product-category">'+esc(p.category)+'</div></td><td>'+esc(p.code)+'</td><td>'+cash(p.price)+'</td><td>'+p.stock+' <small>· mín. '+p.min+'</small></td><td><span class="tag '+tag+'">'+label+'</span></td><td><span class="tag '+(p.active?'tag-good':'tag-paused')+'">'+(p.active?'Activo':'Pausado')+'</span></td><td><button class="text-btn" data-action="toggle-product" data-id="'+p.id+'">'+(p.active?'Pausar':'Activar')+'</button></td></tr>';

  }).join('');
  content.innerHTML=header('CARTA Y MERCADERÍA', 'Productos', 'Precios, disponibilidad y avisos para reponer.', '<button class="btn primary" data-action="new-product">＋ Nuevo producto</button>')+'<section class="panel"><div class="toolbar"><input class="input search" id="search" placeholder="Buscar nombre o código" value="'+esc(q)+'"><label><input id="low" type="checkbox" '+(low?'checked':'')+'> <small>Stock bajo</small></label></div><div class="data-wrap"><table class="data"><thead><tr><th>Producto</th><th>Código</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Visibilidad</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="callout">La importación de Excel la agregamos al conectar la base y validar cada fila antes de guardarla.</div></section>';

}
