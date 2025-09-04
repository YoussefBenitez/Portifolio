// ==== MENU RESPONSIVO ====
function toggleMenu() {
  document.querySelector(".menu").classList.toggle("show");
}

// ==== BOTÃO VOLTAR AO TOPO ====
const btnTop = document.getElementById("btnTop");

window.onscroll = function () {
  if (document.documentElement.scrollTop > 200) {
    btnTop.style.display = "block";
  } else {
    btnTop.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==== ANIMAÇÃO DE DIGITAÇÃO ====
const typingText = "Olá, eu sou Youssef Benitez";
const typingElement = document.getElementById("typing");
let index = 0;

function typeEffect() {
  if (index < typingText.length) {
    typingElement.innerHTML += typingText.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

if (typingElement) {
  typeEffect();
}