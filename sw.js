// Service worker d'Owen : affiche les notifications (aucun cache, aucune donnée stockée).
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("push",function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){}
e.waitUntil(self.registration.showNotification(d.t||"Owen",{body:d.b||"Nouveauté sur le site.",icon:"icon-192.png",badge:"icon-192.png",tag:d.g||"owen",renotify:true,data:{u:d.u||"./"}}))});
self.addEventListener("notificationclick",function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.u)||"./",self.registration.scope).href;
e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(L){for(var i=0;i<L.length;i++){if(L[i].url.indexOf(self.registration.scope)===0&&"focus" in L[i])return L[i].focus()}return self.clients.openWindow(u)}))});
