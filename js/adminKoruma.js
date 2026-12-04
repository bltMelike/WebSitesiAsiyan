(function () {
  var girdi = false;
  try { girdi = sessionStorage.getItem('asiyanAdmin') === '1'; } catch (e) {}
  if (!girdi) {
    var sayfa = location.pathname.split('/').pop() || 'index.html';
    location.replace('adminGiris.html?donus=' + encodeURIComponent(sayfa));
  }
})();