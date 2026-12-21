// Muestra los avisos del panel aunque esté cerrado.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(self.registration.showNotification(d.titulo||'ONE Barber',{body:d.texto||'Tenés un pedido de turno nuevo.',icon:'assets/app-192.png',tag:'pedido-'+(d.id||''),data:d.id}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const id=e.notification.data||'';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.includes('panel.html'));if(!c)return self.clients.openWindow('panel.html#p='+id);c.postMessage({pedido:id});return c.focus()}))});
