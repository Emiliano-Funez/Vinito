const CASH_REGISTERS_STORAGE_KEY='vinito.arqueos.v1';
const CASH_TIME_ZONE='America/Argentina/Buenos_Aires';

function loadCashRegisters() {
  try {
    let saved=JSON.parse(localStorage.getItem(CASH_REGISTERS_STORAGE_KEY)||'[]');
    return Array.isArray(saved)?saved.filter(x=>x&&typeof x.id==='string'&&Array.isArray(x.sales)):[];
  } catch {
    return [];
  }
}

function saveCashRegisters() {
  try {
    localStorage.setItem(CASH_REGISTERS_STORAGE_KEY, JSON.stringify(cashRegisters));
  } catch {
    // El arqueo sigue disponible en memoria si el navegador bloquea el almacenamiento local.
  }
}

function getActiveCashRegister() {
  return cashRegisters.find(x=>x.id===activeCashRegisterId&&!x.closedAt)||null;
}

function cashDateKey(value) {
  let parts=new Intl.DateTimeFormat('en-US', {
    timeZone:CASH_TIME_ZONE, year:'numeric', month:'2-digit', day:'2-digit'
  }).formatToParts(new Date(value));
  let date=Object.fromEntries(parts.map(x=>[x.type, x.value]));
  return date.year+'-'+date.month+'-'+date.day;
}

function cashDateLabel(value) {
  return new Intl.DateTimeFormat('es-AR', {
    timeZone:CASH_TIME_ZONE, dateStyle:'medium'
  }).format(new Date(value));
}

function cashTimeLabel(value) {
  return new Intl.DateTimeFormat('es-AR', {
    timeZone:CASH_TIME_ZONE, hour:'2-digit', minute:'2-digit'
  }).format(new Date(value));
}

let cashRegisters=loadCashRegisters();
let restoredCashRegister=cashRegisters.find(x=>!x.closedAt)||null;
let activeCashRegisterId=restoredCashRegister?restoredCashRegister.id:null;
let cashOpen=Boolean(restoredCashRegister);
let cashStart=restoredCashRegister?cashTimeLabel(restoredCashRegister.openedAt):'—';
let cashDateFilter='';
let cashRegisterDetailId=null;

function openCashRegister() {
  if(getActiveCashRegister())return;
  let now=new Date();
  let number=cashRegisters.reduce((highest, x)=>Math.max(highest, Number(x.number)||0), 0)+1;
  let register={
    id:'caja-'+now.getTime()+'-'+number,
    number:number,
    openedAt:now.toISOString(),
    closedAt:null,
    openingAmount:0,
    sales:[]
  };
  cashRegisters.unshift(register);
  activeCashRegisterId=register.id;
  cashOpen=true;
  cashStart=cashTimeLabel(register.openedAt);
  cashDateFilter='';
  cashRegisterDetailId=null;
  saveCashRegisters();
  render();
  notify('Arqueo abierto desde $ 0.');
}

function closeCashRegister() {
  if(tables.some(x=>x.occupied)) {
    notify('Cerrá las mesas abiertas antes de cerrar el arqueo.', true);
    return;
  }
  let register=getActiveCashRegister();
  if(register)register.closedAt=new Date().toISOString();
  saveCashRegisters();
  activeCashRegisterId=null;
  cashOpen=false;
  cashStart='—';
  render();
  notify('Arqueo cerrado y guardado en el historial.');
}

