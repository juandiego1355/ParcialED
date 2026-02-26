document.getElementById('form').onsubmit = function(e) {
  e.preventDefault();
  var n = document.getElementById('nombre').value.trim();
  var p = parseFloat(document.getElementById('peso').value);
  var d = parseInt(document.getElementById('distancia').value, 10);

  if (!n || !p || p <= 0 || !d || d <= 0) return;

  var costoPeso = p * 2;
  var costoDistancia = d * 0.05;
  var subtotal = costoPeso + costoDistancia;
  var desc = 0;
  var cod = document.getElementById('codigo').value.trim().toUpperCase();
  if (cod === 'WEB10') desc = subtotal * 0.10;
  else if (cod === 'WEB20') desc = subtotal * 0.20;
  var aviso = (cod && cod !== 'WEB10' && cod !== 'WEB20') ? ' Código no valido, no se aplico descuento' : '';
  var conDesc = subtotal - desc;
  var imp = conDesc * 0.08;
  var tot = conDesc + imp;

  var f = function(x) { return '$' + x.toFixed(2); };
  document.getElementById('out').innerHTML =
    'Nombre: ' + n + '<br>' +
    'Costo peso: ' + f(costoPeso) + '<br>' +
    'Costo distancia: ' + f(costoDistancia) + '<br>' +
    'Subtotal: ' + f(subtotal) + '<br>' +
    'Descuento: ' + f(desc) + aviso + '<br>' +
    'Impuesto: ' + f(imp) + '<br>' +
    '<b>Total: ' + f(tot) + '</b>';
  document.getElementById('resultado').className = 'visible';
};
