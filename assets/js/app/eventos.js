document.addEventListener('click', e=> {
  let b=e.target.closest('[data-action]');
  if(!b)return;
  let a=b.dataset.action, id=Number(b.dataset.id);
  if(a==='nav') {
    if(view!==b.dataset.view)cashRegisterDetailId=null;
    view=b.dataset.view;
    render();

  }
  else if(a==='filter') {
    filter=b.dataset.filter;
    render();

  }
  else if(a==='table'||a==='open-table')openTable(id);
  else if(a==='start-table') {
    let t=tables.find(x=>x.id===id);
    if(t) {
      t.occupied=true;
      t.waiter=person();
      t.guests=2;

    }
    render();
    openTable(id);

  }
  else if(a==='close'){modalProductSearch='';modal.close();}
  else if(a==='add-item') {
    let row=b.closest('.menu-item'), quantity=row?Number(row.querySelector('.menu-quantity')?.value):1;
    addItem(Number(b.dataset.table), Number(b.dataset.product), quantity);
  }
  else if(a==='send')sendToKitchen(id);
  else if(a==='accept')updateTicket(id, 'preparing');
  else if(a==='sale')updateTicket(id, 'ready');
  else if(a==='delivered')updateTicket(id, 'delivered');
  else if(a==='guests') {
    let t=tables.find(x=>x.id===id);
    if(t)t.guests=Math.max(1, t.guests+Number(b.dataset.n));
    render();
    openTable(id);

  }
  else if(a==='checkout')checkout(id);
  else if(a==='pay')confirmPay(id);
  else if(a==='add-table') {
    tables.push({
      id:Math.max(...tables.map(t=>t.id))+1, occupied:false, guests:0, waiter:'', tickets:[]
    });
    render();
    notify('Mesa agregada.');

  }
  else if(a==='remove-table') {
    let t=[...tables].reverse().find(x=>!x.occupied);
    if(!t)notify('No hay mesas libres para quitar.', true);
    else {
      tables.splice(tables.indexOf(t), 1);
      render();
      notify('Mesa '+t.id+' quitada.');

    }

  }
  else if(a==='add-stock')addStock(id);
  else if(a==='delete-product')requestProductDelete(id);
  else if(a==='confirm-delete-product')deleteProduct(id);
  else if(a==='new-product')newProduct();
  else if(a==='open-cash')openCashRegister();
  else if(a==='close-cash')closeCashRegister();
  else if(a==='view-cash-detail') {
    cashRegisterDetailId=b.dataset.registerId;
    renderSales();
  }
  else if(a==='cash-history') {
    cashRegisterDetailId=null;
    renderSales();
  }

});
$('#role').addEventListener('change', e=> {
  role=e.target.value;
  view=navItems.find(x=>x.roles.includes(role)).id;
  render();

});
document.addEventListener('input', e=> {
  if(e.target.id==='productSearch') {
    modalProductSearch=e.target.value;
    let query=modalProductSearch.trim().toLocaleLowerCase('es-AR');
    let matches=query?products.filter(p=>p.stock>0&&p.name.toLocaleLowerCase('es-AR').includes(query)):[];
    let results=$('#productResults');
    if(results)results.innerHTML=matches.map(p=>productOptionMarkup(p,Number(e.target.dataset.table))).join('');
    let empty=$('#noProductResults');
    if(empty) {
      empty.hidden=matches.length>0;
      empty.textContent=query?'No encontramos productos con ese nombre.':'Escribí el nombre del producto para buscar.';
    }
  }
  if(e.target.id==='search') {
    let pos=e.target.selectionStart;
    renderProducts();
    $('#search').focus();
    $('#search').setSelectionRange(pos, pos);

  }

});
document.addEventListener('change', e=> {
  if(e.target.id==='low') {
    renderProducts();
    $('#low').focus();

  }
  else if(e.target.id==='cashDateFilter') {
    cashDateFilter=e.target.value;
    renderSales();
  }

});
document.addEventListener('submit', e=> {
  if(e.target.id==='stockForm') {
    e.preventDefault();
    let f=new FormData(e.target), product=getProduct(Number(e.target.dataset.productId)), amount=Number(f.get('quantity'));
    if(!product||!Number.isInteger(amount)||amount<1) {
      notify('Ingresá una cantidad válida de unidades.', true);
      return;
    }
    product.stock+=amount;
    modal.close();
    render();
    notify('Se sumaron '+amount+' unidades. Stock actual: '+product.stock+'.');

  }
  else if(e.target.id==='productForm') {
    e.preventDefault();
    let f=new FormData(e.target);
    products.push({
      id:nextProductId++, name:String(f.get('name')).trim(), category:f.get('category'), price:Number(f.get('price')), stock:Number(f.get('stock')), min:Number(f.get('min'))
    });
    modal.close();
    render();
    notify('Producto agregado a la carta.');

  }
  else if(e.target.id==='receiptForm') {
    e.preventDefault();
    $('#previewName').textContent=$('#business').value||'Bodegón';
    $('#previewAddress').textContent=$('#address').value||'Calle, localidad · Teléfono';
    $('#previewThanks').textContent=$('#thanksInput').value||'¡Gracias por su compra!';
    notify('Vista previa actualizada.');

  }

});
setInterval(()=>document.querySelectorAll('[data-time]').forEach(el=>el.textContent=elapsed(Number(el.dataset.time))), 15000);
render();
