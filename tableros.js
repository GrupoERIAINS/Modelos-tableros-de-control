// Lista de tableros del portal.
//
// Para publicar un tablero, pegue su dirección entre las comillas de "enlace"
// (debe empezar por https://). Si "enlace" queda vacío, la tarjeta aparece
// como "Próximamente".
//
// Para poner una palabra en cursiva, escríbala entre asteriscos: *E. coli*.
//
// Conserve las comillas, las comas al final de cada línea y las llaves { }.
// Íconos disponibles: flu, mosquito, virus, flask, drop, microbe, chart, map,
// shield, people.

window.TABLEROS = [
  {
    titulo: "Influenza altamente patógena",
    descripcion: "Modelo de evaluación de riesgo para influenza altamente patógena.",
    icono: "flu",
    color: "#DE1D12",
    enlace: "https://huggingface.co/spaces/onorena/avian-influenza-health-risk-assessment-dashboard"
  },
  {
    titulo: "Fiebre amarilla",
    descripcion: "Tablero de control y modelo de riesgo para fiebre amarilla.",
    icono: "mosquito",
    color: "#E39B00",
    enlace: "https://grupoeriains.github.io/Modelos-tableros-de-control/Tablero-FA/tablero-resultados-FA.html"
  },
  {
    titulo: "Sarampión",
    descripcion: "Modelo de notificación de casos sospechosos y riesgo de importación.",
    icono: "virus",
    color: "#00488B",
    enlace: "https://grupoeriains-vigilancia-de-sarampion-colombia.share.connect.posit.cloud/"
  },
  {
    titulo: "Riesgo químico – agua para consumo humano",
    descripcion: "Modelo de riesgo químico en agua para consumo humano.",
    icono: "flask",
    color: "#72685B",
    enlace: "https://app.powerbi.com/groups/me/reports/3e8ac12c-ed5f-4510-ae0a-de087a29f2cb/7759d6967c705a408962?experience=power-bi"
  },
  {
    titulo: "Riesgo microbiológico – agua para consumo humano (*E. coli*)",
    descripcion: "Modelo de riesgo microbiológico por *E. coli* en agua para consumo humano.",
    icono: "microbe",
    color: "#127D96",
    enlace: "https://grupoeriains-modelo-riesgo-e--coli-o157-h7-en-agua-colombia.share.connect.posit.cloud/"
  }
];
