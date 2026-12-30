/* versão web (iPhone): funciona offline e libera o som no toque */
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
for(const ev of ['touchend','click'])addEventListener(ev,()=>{try{AC=AC||new AudioContext();if(AC.state!='running')AC.resume()}catch(e){}});
