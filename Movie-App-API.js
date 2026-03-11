<!DOCTYPE html>
<html>
<head>
  <title>Movie Search</title>
</head>
<body>

  <h1>🎬 Movie Search</h1>

  <input id="movie" placeholder="Enter Movie" />
  <button onclick="searchMovie()">Search</button>
  <div id="result"></div>

  <script>
    const API_KEY = "43141785";

    async function searchMovie() {
      let movieName = document.getElementById("movie").value;
      if (movieName === "") return;

      document.getElementById("result").innerHTML = "Loading...";

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?t=${movieName}&apikey=${API_KEY}`
        );
        const data = await response.json();

        // ← PEHLE check karo
        if (data.Response === "False") {
          document.getElementById("result").innerHTML = "Movie nahi mili!";
          return;
        }

        // ← PHIR data nikalo
        let title  = data.Title;
        let year   = data.Year;
        let poster = data.Poster;
        let rating = data.imdbRating;
        let plot   = data.Plot;   
        let genre  = data.Genre;  

        // ← PHIR dikhao
        document.getElementById("result").innerHTML = `
          <img src="${poster}" height="200" />
          <h2>${title} (${year})</h2>
          <p>⭐ Rating: ${rating}</p>
          <p>🎭 ${genre}</p>
          <p>${plot}</p>
        `;

      } catch(error) {
        document.getElementById("result").innerHTML = "Movie nahi mili!";
      }
    }
  </script>

</body>
</html>
