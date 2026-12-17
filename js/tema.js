(function () {
  var p = new URLSearchParams(location.search).get('tema');
  var t;
  try { t = p || sessionStorage.getItem('tema-previa'); } catch (e) { t = p; }
  if (t !== 'natal' && t !== 'ano-novo' && t !== 'normal') {
    var d = new Date(), m = d.getMonth() + 1, dia = d.getDate();
    if ((m === 11 && dia >= 20) || (m === 12 && dia <= 25)) t = 'natal';
    else if (m === 12 && dia >= 26) t = 'ano-novo';
    else t = 'normal';
  }
  document.documentElement.setAttribute('data-tema', t);
})();
