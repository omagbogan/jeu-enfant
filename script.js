const sons = [...document.querySelectorAll(".son")];
let couleurs = [...document.querySelectorAll(".couleur")];
const resultat = document.getElementById("resultat")

let sonAtuelle = null;

function jouerSonAleatoire() {
  if (sons.length === 0) {
    resultat.classList.remove("cacher");
    resultat.textContent = "🎉 Bravo, tu as trouvé toutes les couleurs !";
    return;
  }

  const indexAleatoire = Math.floor(Math.random() * sons.length);
  const sonChoisi = sons[indexAleatoire];

  sonChoisi.currentTime = 0;
  sonChoisi.setAttribute("autoplay", ""); 
  sonChoisi.play();
  sonAtuelle = sonChoisi.getAttribute("att");
}

function melangerCouleurs() {
  const parent = couleurs[0].parentElement;

  for (let i = couleurs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [couleurs[i], couleurs[j]] = [couleurs[j], couleurs[i]];
  }

  couleurs.forEach(couleur => parent.appendChild(couleur));
}

function ajouterEcouteurs() {
  couleurs.forEach((couleur) => {
    couleur.addEventListener("click", () => {
      if (sonAtuelle === null) return;

      const attCouleur = couleur.getAttribute("att");

      if (attCouleur === sonAtuelle) {
        couleur.remove();
        couleurs.splice(couleurs.indexOf(couleur), 1);

        const sonASupprimer = sons.find(s => s.getAttribute("att") === sonAtuelle);
        if (sonASupprimer) {
          sonASupprimer.pause();
          sonASupprimer.remove();
          sons.splice(sons.indexOf(sonASupprimer), 1);
        }

        sonAtuelle = null;
        resultat.classList.remove("cacher")
        resultat.textContent=("✅ Bonne réponse !");

        // Jouer automatiquement le prochain son
        jouerSonAleatoire();

      } else {
        couleur.classList.add("incorrect");
        resultat.classList.remove("cacher")
        resultat.textContent=("❌ Mauvaise réponse !");

        setTimeout(() => {
          couleur.classList.remove("incorrect");

          const sonActuel = sons.find(s => s.getAttribute("att") === sonAtuelle);
          if (sonActuel) {
            sonActuel.currentTime = 0;
            sonActuel.play();
          }

          melangerCouleurs();
        }, 1000);
      }
    });
  });
}

// Lancer le premier son automatiquement
window.addEventListener("load", () => {
  setTimeout(() => {
    jouerSonAleatoire();
    ajouterEcouteurs();
  }, 500);
});