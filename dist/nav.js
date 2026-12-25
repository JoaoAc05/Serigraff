const $ = (id) => document.getElementById(id),
  menu = document.querySelector(".menu");
function toggle() {
  menu.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
}
menu.onclick = toggle;
$("nav").onclick = toggle;
const phone = "5566999511056",
  wa = (text) => "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);
document.querySelectorAll(".whatsapp").forEach((a) => {
  a.href = wa("Olá, Serigraff! Gostaria de solicitar um orçamento.");
  a.target = "_blank";
  a.rel = "noopener";
});
