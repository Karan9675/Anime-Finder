const button = document.getElementById("search-button");
button.addEventListener("click", searchAnime);

async function searchAnime(){
    const animeName = document.getElementById("input-area").value;

    const result = document.getElementById("result");

    result.innerHTML = "Please wait...";

    const response = await fetch(
        `https://api.jikan.moe/v4/anime?q=${animeName}&limit=1`
    );

    const data = await response.json();

    const anime = data.data[0];

    result.innerHTML = `
    <img src = "${anime.images.jpg.image_url}">

    <h2>${anime.title}</h2>

    <p>
        Score:
        ${anime.score}
    </p>

    <p>
        Episodes:
        ${anime.episodes}
    </p>

    <p>
        Status:
        ${anime.status}
    </p>

    <p>
        ${anime.synopsis}
    </p>
    `;
}