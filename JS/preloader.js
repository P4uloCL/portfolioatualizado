const areaPopups = document.querySelector('.popup-area');
const mensagemFinal = document.getElementById('final-message');
const conteudoSite = document.querySelector('main');

// Lista de tecnologias e ícones
const tecnologias = [
  { nome: "HTML", icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { nome: "CSS", icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { nome: "JavaScript", icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { nome: "React", icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { nome: "Node.js", icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { nome: "Git", icone: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
];

// Função para criar popups aleatórios
function criarPopup() {
  const tecnologia = tecnologias[Math.floor(Math.random() * tecnologias.length)];
  const popup = document.createElement('div');
  popup.classList.add('popup');

  if (tecnologia.icone) {
    const imagem = document.createElement('img');
    imagem.src = tecnologia.icone;
    popup.appendChild(imagem);
  }
  popup.appendChild(document.createTextNode(tecnologia.nome));

  // Posição aleatória
  popup.style.top = Math.random() * 90 + "%";
  popup.style.left = Math.random() * 90 + "%";

  areaPopups.appendChild(popup);

  // Animação de entrada
  setTimeout(() => {
    popup.style.opacity = 1;
    popup.style.transform = "scale(1.5)";
  }, 50);

  // Animação de saída
  setTimeout(() => {
    popup.style.opacity = 0;
    popup.style.transform = "scale(3)";
    setTimeout(() => popup.remove(), 500);
  }, 1000);
}

// Criar popups continuamente
let intervaloPopups = setInterval(criarPopup, 200);

// Depois de 4 segundos, parar popups e mostrar a mensagem
setTimeout(() => {
  clearInterval(intervaloPopups);
  mensagemFinal.style.opacity = 1;
}, 4000);

// Depois de 5.5 segundos, esconder mensagem e mostrar o site
setTimeout(() => {
  mensagemFinal.style.opacity = 0;
  const preloader = document.getElementById('preloader');
  preloader.style.opacity = 0;
  preloader.style.transition = "opacity 1s ease";

  setTimeout(() => {
    preloader.remove();
    conteudoSite.style.display = 'block';
  }, 1000);
}, 5500);
