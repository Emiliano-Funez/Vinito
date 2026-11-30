const navItems=[{
  id:'mesas', name:'Mesas', icon:'▦', roles:['encargada', 'mozo']
}, {
  id:'cocina', name:'Cocina', icon:'♨', roles:['encargada', 'cocina']
}, {
  id:'productos', name:'Productos', icon:'◉', roles:['encargada']
}, {
  id:'arqueo', name:'Arqueo', icon:'▤', roles:['encargada']
}, {
  id:'ticket', name:'Ticket', icon:'▧', roles:['encargada']
} ];
const products=[{
  id:1, code:'PL-001', name:'Milanesa napolitana', category:'Platos', price:12800, stock:12, min:4, active:true
}, {
  id:2, code:'PL-002', name:'Ravioles de verdura', category:'Platos', price:10500, stock:3, min:4, active:true
}, {
  id:3, code:'PL-003', name:'Empanadas de carne', category:'Entradas', price:1800, stock:24, min:8, active:true
}, {
  id:4, code:'BE-001', name:'Gaseosa línea Coca', category:'Bebidas', price:2600, stock:18, min:6, active:true
}, {
  id:5, code:'BE-002', name:'Vino de la casa', category:'Vinos', price:7400, stock:2, min:4, active:true
}, {
  id:6, code:'PO-001', name:'Flan casero', category:'Postres', price:3900, stock:0, min:3, active:true
} ];
const stamp=Date.now();
function ticket(id, table, waiter, state, mins, lines) {
  return {
    id:id, table:table, waiter:waiter, state:state, sentAt:stamp-mins*60000, lines:lines
  };

}
const tables=Array.from({
  length:8
}, (_, i)=>({
  id:i+1, occupied:false, guests:0, waiter:'', tickets:[]
}));
tables[1].occupied=true;
tables[1].guests=2;
tables[1].waiter='Mateo';
tables[2].occupied=true;
tables[2].guests=3;
tables[2].waiter='Sofía';
tables[2].tickets=[ticket(104, 3, 'Sofía', 'preparing', 12, [{
  product:1, qty:2, note:'Una sin ajo'
}, {
  product:3, qty:3, note:''
}])];
tables[3].occupied=true;
tables[3].guests=4;
tables[3].waiter='Mateo';
tables[3].tickets=[ticket(105, 4, 'Mateo', 'ready', 19, [{
  product:2, qty:2, note:''
}, {
  product:4, qty:2, note:'Sin hielo'
}])];
tables[4].occupied=true;
tables[4].guests=2;
tables[4].waiter='Sofía';
tables[4].tickets=[ticket(102, 5, 'Sofía', 'delivered', 36, [{
  product:1, qty:1, note:''
}])];
tables[6].occupied=true;
tables[6].guests=5;
tables[6].waiter='Mateo';
tables[6].tickets=[ticket(106, 7, 'Mateo', 'sent', 5, [{
  product:1, qty:1, note:''
}, {
  product:3, qty:5, note:''
}])];
let role='encargada', view='mesas', filter='Todas', nextId=107, lastArrival=106;
let modalProductSearch='';
