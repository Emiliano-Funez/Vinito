function notify(msg, warn) {
  let el=document.createElement('div');
  el.className='toast'+(warn?' warn':'');
  el.innerHTML='<i class="toast-icon">'+(warn?'!':'✓')+'</i><span>'+esc(msg)+'</span>';
  $('#toasts').append(el);
  setTimeout(()=>el.remove(), 2600);

}
