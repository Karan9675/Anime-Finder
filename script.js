const button = document.getElementById("search-button");
button.addEventListener("click", searchAnime);

async function searchAnime(){

    const animeName = document.getElementById("input-area").value.trim();
    const result = document.getElementById("result");


    if(animeName === ""){
        result.innerHTML = "Please enter an anime name";
        return;
    }


    result.innerHTML = "Loading...";


    const query = `
    query {
        Media(search: "${animeName}", type: ANIME) {
            title {
                romaji
                english
            }

            coverImage {
                large
            }

            episodes

            averageScore

            status

            description(asHtml: false)
        }
    }
    `;


    try {

        const response = await fetch("https://graphql.anilist.co", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify({
                query: query
            })

        });


        const data = await response.json();


        if(!data.data || !data.data.Media){

            result.innerHTML = "Anime not found 😢";
            return;

        }


        const anime = data.data.Media;


        result.innerHTML = `

        <img 
        src="${anime.coverImage.large}"
        alt="${anime.title.romaji}"
        >

        <h2>
        ${anime.title.english || anime.title.romaji}
        </h2>


        <p>
        <b>Score:</b>
        ${anime.averageScore ?? "N/A"}
        </p>


        <p>
        <b>Episodes:</b>
        ${anime.episodes ?? "Unknown"}
        </p>


        <p>
        <b>Status:</b>
        ${anime.status}
        </p>


        <p>
        ${anime.description || "No description available"}
        </p>

        `;


    }
    catch(error){

        console.log(error);

        result.innerHTML =
        "Something went wrong. Try again.";

    }

}