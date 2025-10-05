// 🔹 Mostrar / ocultar experiencias adicionales
document.getElementById("verMasBtn").addEventListener("click", function () {
  const ocultas = document.querySelectorAll(".card.oculta");
  const btn = this;

  ocultas.forEach(card => {
    card.style.display = card.style.display === "block" ? "none" : "block";
  });

  btn.textContent = btn.textContent === "Ver más" ? "Ver menos" : "Ver más";
});


