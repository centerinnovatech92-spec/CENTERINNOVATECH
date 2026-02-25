const form = document.getElementById("formTicket");
const ticketCard = document.getElementById("ticketCard");
const totalTicketsEl = document.getElementById("totalTickets");

let totalTickets = 0;

form.addEventListener("submit", function(e) {
  e.preventDefault();

  totalTickets++;
  totalTicketsEl.textContent = totalTickets;

  const folio = "ITC-" + Date.now();
  const fecha = new Date().toLocaleString();
  const prioridad = document.getElementById("prioridad").value;

  document.getElementById("folio").textContent = folio;
  document.getElementById("fecha").textContent = fecha;
  document.getElementById("tArea").textContent =
    document.getElementById("area").value;
  document.getElementById("tOperacion").textContent =
    document.getElementById("operacion").value;
  document.getElementById("tPrioridad").textContent = prioridad;

  document.getElementById("tiempo").textContent =
    prioridad === "Alta" ? "2 días" : "5 días";

  document.getElementById("costo").textContent =
    prioridad === "Alta" ? "$3,500 MXN" : "$2,000 MXN";

  document.getElementById("progress").style.width =
    prioridad === "Alta" ? "40%" : "25%";

  document.getElementById("qrCode").innerHTML = "";
  new QRCode(document.getElementById("qrCode"), {
    text: folio,
    width: 100,
    height: 100
  });

  ticketCard.style.display = "block";
  form.reset();
});