const API_KEY = "29c8b7c3";

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieId}`)
    .then(res => res.json())
    .then(movie => {
        document.getElementById("movieDetails").innerHTML = `
            <h1>${movie.Title}</h1>
            <img src="${movie.Poster}" style="width:250px;border-radius:8px;">
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>Acteurs:</strong> ${movie.Actors}</p>
            <p><strong>Résumé:</strong> ${movie.Plot}</p>
        `;
    });
