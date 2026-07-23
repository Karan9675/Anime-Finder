const anime = JSON.parse(
    localStorage.getItem("selectedAnime")
);


document.getElementById("anime-image").src =
anime.coverImage.large;


document.getElementById("anime-title").innerHTML =
anime.title.english || anime.title.romaji;


document.getElementById("score").innerHTML =
`
<b>Score:</b> ${anime.averageScore}
`;


document.getElementById("episodes").innerHTML =
`
<b>Episodes:</b> ${anime.episodes}
`;


document.getElementById("status").innerHTML =
`
<b>Status:</b> ${anime.status}
`;


document.getElementById("synopsis").innerHTML =
anime.description;