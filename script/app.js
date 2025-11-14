const questions = [
  {
    number: 1,
    question: "¿Qué significa la sigla CSS y para qué se utiliza en una página web?",
    answer:
      "CSS significa Cascading Style Sheets (Hojas de Estilo en Cascada). Se utiliza para dar formato y diseño a las páginas web: colores, fuentes, márgenes, tamaños, posiciones y estilos visuales en general."
  },
  {
    number: 2,
    question: "¿Qué diferencia hay entre una etiqueta y un atributo en HTML?",
    answer:
      "Una etiqueta define un elemento dentro de la página, como un párrafo <p> o una imagen img. Aquí, src y alt son atributos que complementan el comportamiento de la etiqueta img.",
  },
  {
    number: 3,
    question: "¿Qué tipo de información se coloca dentro de body?",
    answer:
      "Dentro de body se coloca todo el contenido visible de la página web, como textos, imágenes, enlaces, botones, videos y formularios. Es la parte que el usuario ve y con la que interactúa.",
  },
  {
    number: 4,
    question: "¿Qué se debe escribir al principio de un documento HTML?",
    answer:
      "Al principio se debe escribir !DOCTYPE html, que indica que el documento está escrito en HTML5. Esta declaración le dice al navegador cómo interpretar el código correctamente",
  },
  {
    number: 5,
    question: "¿Qué hace la etiqueta br dentro de un texto?",
    answer:
      "La etiqueta br sirve para hacer un salto de línea dentro de un texto sin comenzar un nuevo párrafo.",
  },
  {
    number: 6,
    question: "¿Qué significa el término estática en el desarrollo web?",
    answer:
      "Una página web estática muestra siempre el mismo contenido a todos los usuarios. Está formada por archivos HTML, CSS y JavaScript que no cambian dinámicamente. A diferencia de una web dinámica, no utiliza bases de datos ni scripts del lado del servidor.",
  },
  {
    number: 7,
    question: "¿Cuál es el significado de HTML y HTTPS?",
    answer:
      "HTML significa HyperText Markup Language y se usa para estructurar el contenido de las páginas web. HTTPS significa HyperText Transfer Protocol Secure y es el protocolo de comunicación que permite transferir datos de forma segura y cifrada entre el servidor y el navegador.",
  },
  {
    number: 8,
    question: "¿Cuáles son las partes de una etiqueta?",
    answer:
      "Una etiqueta HTML se compone de una apertura, un contenido y un cierre. Algunas, como img o br, son autocontenidas y no necesitan cierre.",
  },
  {
    number: 9,
    question: "¿Cuál es la estructura básica de un documento HTML?",
    answer:
      "La estructura básica de un documento HTML incluye la declaración !DOCTYPE html, la etiqueta html que encierra todo el contenido, el head con la información del sitio y el body con el contenido visible para el usuario.",
  },
  {
    number: 10,
    question: "¿Puede una etiqueta button estar fuera de un formulario?",
    answer:
      "Sí, puede estar fuera de un formulario. Cuando está dentro de un form, envía los datos del formulario.",
  },
  {
    number: 11,
    question: "¿Para qué sirve la etiqueta div?",
    answer:
      "La etiqueta div se usa para agrupar elementos dentro de una página. Es un contenedor genérico que organiza el contenido y permite aplicar estilos o posiciones mediante CSS.",
  },
  {
    number: 12,
    question: "h1 tiene más importancia que h6.",
    answer:
      "Los encabezados en HTML van de h1 a h6, siendo h1 el más importante. Se usan para títulos y subtítulos, y ayudan al orden del contenido.",
  },
  {
    number: 13,
    question: "¿Necesito un hosting para hacer una web y qué es un hosting?",
    answer: "Un hosting es el servicio que guarda los archivos de una web en un servidor conectado a Internet. Es necesario si querés que tu página sea pública; sin él, solo se puede ver localmente.",
  },
  {
    number: 14,
    question: "¿Para qué sirve el atributo alt en una imagen (img) y por qué es importante?",
    answer:
      "El atributo alt describe una imagen con texto alternativo, útil si no carga o para mejorar la accesibilidad del sitio.",
  },
  {
    number: 15,
    question: "¿Qué función cumple la etiqueta a en una página web?",
    answer:
      "La etiqueta a crea enlaces a otras páginas o secciones. Usa el atributo href para indicar la dirección del destino y también puede enlazar a partes internas de la misma página.",
  },
]

let currentRandomQuestions = []

// Función para obtener 3 preguntas aleatorias
function getRandomQuestions() {
  const shuffled = [...questions].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 3)
}

// Función para mostrar las 3 preguntas aleatorias
function displayRandomQuestions() {
  currentRandomQuestions = getRandomQuestions()
  const container = document.getElementById("questionsContainer")
  container.innerHTML = ""

  currentRandomQuestions.forEach((q, index) => {
    const card = document.createElement("div")
    card.className = "question-card"
    card.innerHTML = `
            <div class="question-title">❓ Pregunta ${q.number}</div>
            <div class="question-text">${q.question}</div>
            <div class="question-answer"><strong>Respuesta:</strong> ${q.answer}</div>
        `
    container.appendChild(card)
  })
}

// Función para mostrar todas las preguntas con toggle
function displayAllQuestions() {
  const container = document.getElementById("allQuestionsContainer")
  container.innerHTML = ""

  questions.forEach((q) => {
    const item = document.createElement("div")
    item.className = "all-question-item"
    item.innerHTML = `
            <div class="all-question-item-title">❓ Pregunta ${q.number}</div>
            <div class="all-question-item-text">${q.question}</div>
            <div class="all-question-item-answer"><strong>Respuesta:</strong> ${q.answer}</div>
        `
    item.addEventListener("click", () => {
      item.classList.toggle("expanded")
    })
    container.appendChild(item)
  })
}

// Event listener del botón
document.getElementById("quizBtn").addEventListener("click", displayRandomQuestions)

// Inicializar
displayAllQuestions()
displayRandomQuestions()
