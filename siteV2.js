const bouton = document.getElementById('BoutonMode')

bouton.addEventListener("click", function() {
    
    document.body.classList.toggle("DarkMode")

    if (document.body.classList.contains('DarkMode')) {
        bouton.innerHTML = "Dark Mode";
    } else {
        bouton.innerHTML = "Light Mode"
    }
});

/* Menu burger */
const burger = document.getElementById('BoutonBurger')
const menu = document.getElementById('MenuTransformations')

burger.addEventListener("click", function() {
    const ouvert = menu.classList.toggle("ouvert")
    burger.classList.toggle("actif", ouvert)
    burger.setAttribute("aria-expanded", ouvert)
});

/* Referme le menu quand on clique sur une transformation */
menu.querySelectorAll("a").forEach(function(lien) {
    lien.addEventListener("click", function() {
        menu.classList.remove("ouvert")
        burger.classList.remove("actif")
        burger.setAttribute("aria-expanded", false)
    });
});
