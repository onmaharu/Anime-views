function searchAnime() {
    let input = document.getElementById("searchBar").value.toLowerCase();
    let animes = document.querySelectorAll(".anime");
    let found = false;

    animes.forEach(anime => {
        let title = anime.querySelector("p").innerText.toLowerCase();
        if (title.includes(input)) {
            anime.style.display = "block";
            found = true;
        } else {
            anime.style.display = "none";
        }
    });

    let noResultsMessage = document.getElementById("noResults");
    noResultsMessage.style.display = found ? "none" : "block";
}

// Attendre que tous les animes soient chargés avant de les rechercher
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(searchAnime, 1000);
});