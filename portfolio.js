(() => {
  const dialog=document.getElementById('evidence-dialog');
  if(!dialog) return;
  const image=dialog.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{
    image.src=button.dataset.zoom;image.alt=button.querySelector('img').alt;dialog.showModal();
  }));
  dialog.querySelector('.evidence-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
})();
