// Progressive Web App initialization only. No modifications to dhikr content.
(function(){
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('./sw.js', {scope:'./'}).catch(function(error){
      console.warn('Offline caching unavailable:',error);
    });
  });
})();
