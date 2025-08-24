
 const verPelis = async () => {
      try {
        const respuesta2 = await fetch("https://ghibliapi.vercel.app/films");
        const peliculas = await respuesta2.json();
        let html = "";
        peliculas.forEach(peli => {
          html += `
            <div>
              <h2>${peli.title} (${peli.release_date})</h2>
              <img src="${peli.image}" alt="${peli.title}">
              <p>${peli.description}</p>
            </div>
          `;
        });

        const contenedor = document.getElementById("peliculas");
        contenedor.innerHTML = html;
        contenedor.classList.remove("oculto"); // fade in si estaba oculto

      } catch (error) {
        console.log("Hubo un error 😢", error);
      }
    }

    const salir = () => {
      const contenedor = document.getElementById("peliculas");
      contenedor.classList.add("oculto"); // activa fade out
      setTimeout(() => {
        contenedor.innerHTML = "";
      }, 1000); // espera 1s (tiempo de transición)
    }