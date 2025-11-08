document.addEventListener("DOMContentLoaded", () => {
  const favButtons = document.querySelectorAll(".fav-btn");

  favButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const uni = {
        nombre: btn.dataset.nombre,
        img: btn.dataset.img,
        ubicacion: btn.dataset.ubicacion,
        link: btn.dataset.link
      };

      let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

      const existe = favoritos.find(f => f.nombre === uni.nombre);

      if (existe) {
        favoritos = favoritos.filter(f => f.nombre !== uni.nombre);
        btn.textContent = "⭐"; 
      } else {
        favoritos.push(uni);
        btn.textContent = "🌟"; 
      }

      localStorage.setItem("favoritos", JSON.stringify(favoritos));
    });
  });

  const favContainer = document.getElementById("favoritos-lista");
  if (favContainer) {
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    if (favoritos.length === 0) {
      favContainer.innerHTML = "<p>No hay universidades favoritas aún ⭐</p>";
    } else {
      favoritos.forEach(fav => {
        const card = document.createElement("div");
        card.classList.add("uni-card");
        card.innerHTML = `
          <div class="uni-header">
            <div class="info">
              <img src="${fav.img}" alt="${fav.nombre}">
              <div>
                <h3>${fav.nombre}</h3>
                <p>${fav.ubicacion}</p>
              </div>
            </div>
          </div>
          <div class="uni-content">
            <a href="${fav.link}" target="_blank">Visitar sitio oficial</a>
          </div>
        `;
        favContainer.appendChild(card);
        
      });
    }
  }
});