const API_BASE_URL = "https://movie-api-icvs.onrender.com/api/movies";

function getMovie() {
    const id = document.getElementById("movieId").value;
    const resultDiv = document.getElementById("result");

    console.log("Movie ID entered:", id);

    if (!id) {
        resultDiv.innerHTML = "❌ Please enter a Movie ID";
        return;
    }

    fetch(`${API_BASE_URL}/${id}`)
        .then(response => {
            console.log("Response status:", response.status);

            if (!response.ok) {
                throw new Error("Movie not found");
            }
            return response.json();
        })
        .then(movie => {
            console.log("Movie data received:", movie);

            resultDiv.innerHTML = `
        <p><strong>ID:</strong> ${movie.id}</p>
        <p><strong>name:</strong> ${movie.name}</p>
        <p><strong>Description:</strong> ${movie.description}</p>
        <p><strong>Genre:</strong> ${movie.genre}</p>
        <p><strong>rating:</strong> ${movie.rating}</p>
      `;
        })
        .catch(error => {
            console.error("Fetch error:", error);
            resultDiv.innerHTML = "❌ Movie not found";
        });
}
