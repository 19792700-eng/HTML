
const recetasBebidas = {
  horchata: {
    titulo: "Horchata Salvadoreña",
    ingredientes: [
      "1 taza de arroz",
      "1/2 taza de semillas de morro",
      "1 litro de agua",
      "1 taza de leche",
      "100 g de azúcar",
      "Canela al gusto"
    ],
    preparacion: `1. Lava bien el arroz y las semillas de morro.<br><br>
2. Coloca el arroz y el morro en un recipiente con agua y deja remojar por al menos 4 horas.<br><br>
3. Licúa el arroz y las semillas con el agua de remojo hasta obtener una mezcla homogénea.<br><br>
4. Cuela la mezcla usando un colador fino o tela de muselina.<br><br>
5. Agrega la leche, el azúcar y la canela.<br><br>
6. Mezcla bien y sirve fría.`
  },

  atolElote: {
    titulo: "Atol de Elote",
    ingredientes: [
      "6 elotes dulces",
      "1 litro de leche",
      "1/2 taza de azúcar",
      "1 ramita de canela"
    ],
    preparacion: `1. Desgrana los elotes y licúalos con un poco de leche.<br><br>
2. Coloca la mezcla en una olla con el resto de la leche.<br><br>
3. Añade la ramita de canela y el azúcar.<br><br>
4. Cocina a fuego medio, removiendo constantemente hasta que espese.<br><br>
5. Retira la canela antes de servir y disfruta caliente.`
  },

  ensalada: {
    titulo: "Fresco de Ensalada",
    ingredientes: [
      "1 taza de frutas picadas (manzana, piña, papaya)",
      "1 litro de agua",
      "100 g de azúcar",
      "Hielo al gusto"
    ],
    preparacion: `1. Coloca las frutas picadas en una licuadora con un poco de agua.<br><br>
2. Licúa hasta obtener un jugo homogéneo.<br><br>
3. Añade el resto del agua y el azúcar.<br><br>
4. Mezcla bien y sirve con hielo al gusto.`
  },

  jamaica: {
    titulo: "Agua de Jamaica",
    ingredientes: [
      "1 taza de flores de jamaica secas",
      "1 litro de agua",
      "100 g de azúcar"
    ],
    preparacion: `1. Lava las flores de jamaica y colócalas en una olla con agua.<br><br>
2. Hierve durante 10 minutos.<br><br>
3. Retira del fuego, cuela las flores y añade el azúcar.<br><br>
4. Mezcla bien y sirve fría.`
  },

  tamarindo: {
    titulo: "Fresco de Tamarindo",
    ingredientes: [
      "200 g de tamarindo sin semilla",
      "1 litro de agua",
      "100 g de azúcar"
    ],
    preparacion: `1. Coloca el tamarindo en una olla con agua y hierve durante 10 minutos.<br><br>
2. Retira del fuego y cuela la pulpa.<br><br>
3. Añade el azúcar y mezcla bien.<br><br>
4. Sirve frío.`
  },

  cebada: {
    titulo: "Cebada Salvadoreña",
    ingredientes: [
      "1 taza de cebada perlada",
      "1 litro de agua",
      "100 g de azúcar",
      "1 ramita de canela"
    ],
    preparacion: `1. Lava la cebada y colócala en una olla con agua.<br><br>
2. Cocina a fuego medio hasta que la cebada esté blanda.<br><br>
3. Añade el azúcar y la canela.<br><br>
4. Mezcla bien y sirve fría o caliente según tu preferencia.`
  },

  chan: {
    titulo: "Fresco de Chan",
    ingredientes: [
      "1 taza de chan rallado",
      "1 litro de agua",
      "100 g de azúcar"
    ],
    preparacion: `1. Lava y ralla el chan.<br><br>
2. Coloca el chan en una olla con agua y hierve durante 10 minutos.<br><br>
3. Cuela la mezcla y añade el azúcar.<br><br>
4. Mezcla bien y sirve frío.`
  }
};

function verReceta(nombre) {
  const receta = recetasBebidas[nombre];
  document.getElementById("tituloReceta").textContent = receta.titulo;
  const lista = document.getElementById ("ingredientes")
}
 

const recetasDestacadas = {
  horchata: {
    titulo: "Fresco de Horchata",
    ingredientes: [
      "1 taza de semilla de morro molida",
      "1/2 taza de arroz tostado",
      "1/2 taza de maní o ajonjolí",
      "Azúcar al gusto",
      "Agua y leche al gusto"
    ],
    preparacion: "Mezcla todos los ingredientes molidos con agua, cuela y endulza. Sirve con hielo."
  },
  pupusas: {
    titulo: "Pupusas",
    ingredientes: [
      "2 tazas de masa de maíz",
      "Queso al gusto",
      "Frijoles refritos",
      "Chicharrón (opcional)",
      "Aceite para cocinar"
    ],
    preparacion: "Forma las pupusas rellenando con queso o frijoles, cocina en comal hasta dorar. Sirve con curtido y salsa."
  },
  yuca: {
    titulo: "Yuca Frita",
    ingredientes: [
      "1 yuca grande",
      "Aceite para freír",
      "Sal al gusto"
    ],
    preparacion: "Pela y corta la yuca en bastones, fríe hasta dorar, agrega sal y sirve caliente."
  }
};

function verRecetaDestacada(nombre) {
  const receta = recetasDestacadas[nombre];
  document.getElementById("tituloDestacada").textContent = receta.titulo;
  const lista = document.getElementById("ingredientesDestacada");
  lista.innerHTML = "";
  receta.ingredientes.forEach(ing => {
    const li = document.createElement("li");
    li.textContent = ing;
    lista.appendChild(li);
  });
  document.getElementById("preparacionDestacada").textContent = receta.preparacion;
  document.getElementById("modalDestacada").style.display = "flex";
}

function cerrarModalDestacada() {
  document.getElementById("modalDestacada").style.display = "none";
}


const recetasPostres = {
  dulceLeche: {
    titulo: "Dulce de Leche",
    ingredientes: [
      "1 litro de leche entera",
      "350 g de azúcar",
      "1 cucharadita de esencia de vainilla"
    ],
    preparacion: `1. Vierte la leche en una olla grande a fuego medio.<br><br>
2. Agrega el azúcar y mezcla hasta disolver completamente.<br><br>
3. Cocina a fuego lento, removiendo constantemente para que no se pegue, durante aproximadamente 1 hora o hasta que la mezcla espese y adquiera un color caramelo.<br><br>
4. Retira del fuego y añade la vainilla.<br><br>
5. Deja enfriar a temperatura ambiente antes de servir. Puedes guardar en frascos de vidrio herméticos.`
  },

  conserva: {
    titulo: "Conserva",
    ingredientes: [
      "500 g de frutas variadas (manzana, piña, mango)",
      "250 g de azúcar",
      "100 ml de agua",
      "1 ramita de canela"
    ],
    preparacion: `1. Lava, pela y corta las frutas en trozos medianos.<br><br>
2. En una olla, coloca el agua y el azúcar y calienta hasta formar un almíbar ligero.<br><br>
3. Añade las frutas y la ramita de canela.<br><br>
4. Cocina a fuego medio-bajo durante 30-40 minutos hasta que las frutas estén tiernas y el almíbar haya espesado.<br><br>
5. Deja enfriar y guarda en frascos limpios y secos.`
  },

  alboroto: {
    titulo: "Alboroto",
    ingredientes: [
      "200 g de harina de trigo",
      "150 g de azúcar",
      "2 huevos",
      "200 ml de leche",
      "1 cucharadita de canela en polvo"
    ],
    preparacion: `1. En un bol grande, bate los huevos con el azúcar hasta que la mezcla esté espumosa.<br><br>
2. Agrega la leche y mezcla bien.<br><br>
3. Incorpora poco a poco la harina y la canela, removiendo para evitar grumos.<br><br>
4. Vierte la mezcla en una olla previamente engrasada.<br><br>
5. Cocina a fuego bajo durante 20-25 minutos, removiendo de vez en cuando hasta que espese.<br><br>
6. Deja enfriar antes de servir, puede acompañarse con miel o jarabe.`
  },

  arrozEnLeche: {
    titulo: "Arroz en Leche",
    ingredientes: [
      "1 taza de arroz",
      "1 litro de leche",
      "100 g de azúcar",
      "1 ramita de canela",
      "Cáscara de limón (opcional)"
    ],
    preparacion: `1. Lava bien el arroz y colócalo en una olla con 2 tazas de agua.<br><br>
2. Cocina a fuego medio hasta que el arroz esté casi listo.<br><br>
3. Añade la leche, el azúcar, la canela y la cáscara de limón.<br><br>
4. Cocina a fuego lento, removiendo constantemente, hasta que la mezcla espese (aproximadamente 20-25 minutos).<br><br>
5. Retira la canela y la cáscara de limón antes de servir.<br><br>
6. Puedes espolvorear canela molida por encima.`
  },

  canoas: {
    titulo: "Canoas",
    ingredientes: [
      "4 plátanos maduros",
      "200 g de dulce de leche",
      "50 g de mantequilla"
    ],
    preparacion: `1. Pela los plátanos y córtalos a lo largo.<br><br>
2. Coloca una cucharada de mantequilla en una sartén y sofríe los plátanos ligeramente por ambos lados.<br><br>
3. Coloca los plátanos en una bandeja para horno y rellena cada uno con dulce de leche.<br><br>
4. Hornea a 180°C durante 10-15 minutos hasta que estén calientes y ligeramente dorados.<br><br>
5. Sirve caliente y disfruta.`
  },

  poleada: {
    titulo: "Poleada",
    ingredientes: [
      "1 taza de harina de maíz",
      "4 tazas de leche",
      "1 taza de azúcar",
      "1 cucharadita de canela en polvo"
    ],
    preparacion: `1. Disuelve la harina de maíz en una taza de leche fría.<br><br>
2. Calienta el resto de la leche en una olla a fuego medio.<br><br>
3. Añade la mezcla de harina y leche a la olla y cocina, removiendo constantemente.<br><br>
4. Agrega el azúcar y la canela.<br><br>
5. Cocina a fuego bajo hasta que la mezcla tenga consistencia espesa y cremosa.<br><br>
6. Sirve caliente o tibia, decorada con un poco de canela.`
  },

  quesadillas: {
    titulo: "Quesadillas",
    ingredientes: [
      "250 g de masa de harina",
      "150 g de queso rallado",
      "Azúcar al gusto"
    ],
    preparacion: `1. Estira la masa en forma circular sobre una superficie ligeramente enharinada.<br><br>
2. Coloca el queso rallado en el centro y dobla la masa formando media luna.<br><br>
3. Presiona los bordes para sellar bien.<br><br>
4. Cocina en un comal caliente por ambos lados hasta que estén doradas.<br><br>
5. Espolvorea azúcar al gusto y sirve caliente.`
  },

  marquesote: {
    titulo: "Marquesote",
    ingredientes: [
      "5 huevos",
      "200 g de azúcar",
      "200 g de harina"
    ],
    preparacion: `1. Precalienta el horno a 180°C.<br><br>
2. Bate los huevos con el azúcar hasta que la mezcla doble su volumen y se vea esponjosa.<br><br>
3. Agrega la harina poco a poco, mezclando suavemente.<br><br>
4. Vierte la mezcla en un molde previamente engrasado.<br><br>
5. Hornea durante 25-30 minutos o hasta que al insertar un palillo, este salga limpio.<br><br>
6. Deja enfriar antes de desmoldar y servir.`
  },

  jocote: {
    titulo: "Jocote en Miel",
    ingredientes: [
      "500 g de jocotes",
      "250 g de azúcar",
      "200 ml de agua",
      "1 rama de canela"
    ],
    preparacion: `1. Lava bien los jocotes y hazles un pequeño corte para que absorban el jarabe.<br><br>
2. En una olla, combina el agua, azúcar y canela y calienta hasta formar un almíbar ligero.<br><br>
3. Añade los jocotes y cocina a fuego medio-bajo durante 25-30 minutos hasta que estén tiernos y brillantes.<br><br>
4. Deja enfriar un poco antes de servir.`
  },

  torreja: {
    titulo: "Torreja",
    ingredientes: [
      "4 rebanadas de pan",
      "1 taza de leche",
      "2 huevos",
      "50 g de azúcar"
    ],
    preparacion: `1. Mezcla la leche con los huevos batidos y un poco de azúcar.<br><br>
2. Sumerge cada rebanada de pan en la mezcla, asegurándote de empapar bien ambos lados.<br><br>
3. Fríe en sartén con un poco de mantequilla hasta dorar ambos lados.<br><br>
4. Escurre el exceso de grasa y espolvorea con azúcar antes de servir.`
  },

  empanadas: {
    titulo: "Empanadas",
    ingredientes: [
      "500 g de masa",
      "Relleno dulce de frijol o dulce de leche",
      "Aceite para freír"
    ],
    preparacion: `1. Divide la masa en pequeñas porciones y estira en círculos.<br><br>
2. Coloca el relleno en el centro y dobla la masa, sellando los bordes con un tenedor.<br><br>
3. Calienta aceite en un sartén y fríe las empanadas hasta que estén doradas.<br><br>
4. Escurre sobre papel absorbente y sirve tibias.`
  },

  nuegados: {
    titulo: "Nuegados",
    ingredientes: [
      "500 g de yuca rallada",
      "150 g de azúcar",
      "1 cucharadita de canela",
      "Aceite para freír"
    ],
    preparacion: `1. Mezcla la yuca rallada con el azúcar y la canela.<br><br>
2. Forma pequeñas bolitas o discos con la mezcla.<br><br>
3. Fríe en aceite caliente hasta que estén dorados y crujientes.<br><br>
4. Escurre sobre papel absorbente y espolvorea un poco más de azúcar y canela si lo deseas.`
  }
};

function verReceta(nombre) {
  const receta = recetasPostres[nombre];
  document.getElementById("tituloPostre").textContent = receta.titulo;
  const lista = document.getElementById("ingredientesPostre");
  lista.innerHTML = "";
  receta.ingredientes.forEach(ing => {
    const li = document.createElement("li");
    li.textContent = ing;
    lista.appendChild(li);
  });
  document.getElementById("preparacionPostre").innerHTML = receta.preparacion;
  document.getElementById("modalPostre").style.display = "flex";
}

function cerrarModal() {
  document.getElementById("modalPostre").style.display = "none";
}

const recetas = {
  pupusas: `
  <b>Ingredientes:</b><br>
  • 2 tazas de masa de maíz<br>
  • 1 taza de queso rallado<br>
  • ½ taza de frijoles refritos<br>
  • Sal y agua al gusto<br><br>
  <b>Preparación:</b><br>
  1. Mezcla la masa con agua y sal hasta obtener una textura suave.<br>
  2. Forma una bola y aplánala ligeramente.<br>
  3. Coloca en el centro queso o frijoles y ciérrala.<br>
  4. Aplana de nuevo y cocina en un comal caliente hasta que dore por ambos lados.<br>
  5. Sírvela con curtido y salsa roja.<br>`,

  tamales: `
  <b>Ingredientes:</b><br>
  • 1 libra de masa de maíz<br>
  • ½ libra de pollo o cerdo<br>
  • Salsa de tomate, ajo y condimentos<br>
  • Hojas de plátano<br><br>
  <b>Preparación:</b><br>
  1. Cocina la carne y desmenúzala.<br>
  2. Prepara la salsa con tomate y condimentos.<br>
  3. Coloca masa sobre las hojas y añade carne y salsa.<br>
  4. Envuelve y amarra bien.<br>
  5. Cocina al vapor por 90 minutos.<br>`,

  panpollo: `
  <b>Ingredientes:</b><br>
  • Pan francés o baguette<br>
  • Pollo guisado<br>
  • Ensalada y mayonesa casera<br><br>
  <b>Preparación:</b><br>
  1. Cocina el pollo con tomate, cebolla y especias.<br>
  2. Parte el pan y rellénalo con pollo.<br>
  3. Agrega ensalada y mayonesa.<br>
  4. Sirve caliente.<br>`,

  sopagallina: `
  <b>Ingredientes:</b><br>
  • 1 gallina india<br>
  • Yuca, güisquil, elote y repollo<br>
  • Sal, ajo y hierbas aromáticas<br><br>
  <b>Preparación:</b><br>
  1. Cocina la gallina con ajo y sal hasta ablandar.<br>
  2. Añade las verduras y continúa cocinando.<br>
  3. Sirve caliente con arroz y limón.<br>`,

  sopapata: `
  <b>Ingredientes:</b><br>
  • Pata de res<br>
  • Verduras variadas (yuca, elote, plátano)<br>
  • Especias y sal<br><br>
  <b>Preparación:</b><br>
  1. Lava bien las patas y cocina hasta que estén suaves.<br>
  2. Agrega verduras y condimentos.<br>
  3. Cocina hasta que todo esté tierno.<br>
  4. Sirve con limón y chile.<br>`,

  sopares: `
  <b>Ingredientes:</b><br>
  • Carne de res en trozos<br>
  • Yuca, repollo, elote y zanahoria<br>
  • Ajo y sal<br><br>
  <b>Preparación:</b><br>
  1. Cocina la carne en agua con ajo y sal.<br>
  2. Agrega las verduras y deja cocer 40 minutos.<br>
  3. Sirve caliente con arroz.<br>`,

  sopamariscos: `
  <b>Ingredientes:</b><br>
  • Camarones, almejas y pescado<br>
  • Leche de coco<br>
  • Tomate, cebolla y ajo<br><br>
  <b>Preparación:</b><br>
  1. Sofríe los mariscos con tomate y ajo.<br>
  2. Añade leche de coco y hierve 20 minutos.<br>
  3. Sirve caliente con pan o arroz.<br>`,

  mariscada: `
  <b>Ingredientes:</b><br>
  • Mariscos variados (camarón, almejas, jaibas, pescado)<br>
  • Leche de coco y condimentos<br><br>
  <b>Preparación:</b><br>
  1. Cocina los mariscos por separado.<br>
  2. Agrega leche de coco y condimenta al gusto.<br>
  3. Cocina todo junto 25 minutos.<br>`,

  carneasada: `
  <b>Ingredientes:</b><br>
  • Filetes de res<br>
  • Limón, sal y chimol<br><br>
  <b>Preparación:</b><br>
  1. Marina la carne con limón y sal.<br>
  2. Ásala al gusto.<br>
  3. Acompaña con arroz, frijoles y chimol.<br>`,

  costillas: `
  <b>Ingredientes:</b><br>
  • Costillas de cerdo<br>
  • Salsa barbacoa<br>
  • Ajo, sal y pimienta<br><br>
  <b>Preparación:</b><br>
  1. Marina las costillas con salsa y condimentos.<br>
  2. Hornea 1 hora o asa hasta que estén doradas.<br>
  3. Sírvelas con ensalada fresca.<br>`,

  carneguisada: `
  <b>Ingredientes:</b><br>
  • Carne de res<br>
  • Tomate, papa, cebolla y especias<br><br>
  <b>Preparación:</b><br>
  1. Sofríe la carne con ajo y cebolla.<br>
  2. Añade tomate, papa y agua.<br>
  3. Cocina a fuego medio hasta espesar.<br>`
};

// Modal
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");
const cerrar = document.querySelector(".cerrar");

document.querySelectorAll(".ver-receta").forEach(btn => {
  btn.addEventListener("click", () => {
    const receta = btn.parentElement.getAttribute("data-receta");
    modalTitulo.innerText = btn.previousElementSibling.innerText;
    modalTexto.innerHTML = recetas[receta];
    modal.style.display = "block";
  });
});

cerrar.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// ======= CARRUSEL =======
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

// Mostrar slide según índice
function showSlide(index) {
  if (!slides.length) return; // Evita errores si no hay slides
  slides.forEach((slide, i) => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

// Siguiente slide
function nextSlide() {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
}

// Slide anterior
function prevSlide() {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
}

// Eventos de botones
next?.addEventListener("click", nextSlide);
prev?.addEventListener("click", prevSlide);

// Auto-slide cada 4 segundos
setInterval(() => {
  if (slides.length) nextSlide();
}, 4000);

// Inicializa el primer slide
showSlide(slideIndex);
