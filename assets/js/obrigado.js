/* /obrigado: mostra se o cliente pediu início antes do 8º dia (gravado no resumo da compra). */
(function () {
  var v = null;
  try { v = localStorage.getItem("7arch-expresso"); } catch (e) {}
  if (v !== "sim") return;
  var f = document.getElementById("ob-expresso"), t = document.getElementById("ob-inicio");
  if (f) f.value = "sim";
  if (t) t.textContent = "Você pediu para começar antes do 8º dia: pode escolher o primeiro horário livre.";
})();
