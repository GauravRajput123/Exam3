const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

// ------------------------------------
// MIDDLEWARE
// ------------------------------------
app.use(bodyParser.json());               // Parse JSON data
app.use(bodyParser.urlencoded({ extended: true })); // Parse form data
app.use(express.static("public"));        // Serve HTML files

// Auto-create movies.json if not exists
if (!fs.existsSync("movies.json")) {
    fs.writeFileSync("movies.json", JSON.stringify([]));
}

// Helper functions
const getMovies = () => JSON.parse(fs.readFileSync("movies.json"));
const saveMovies = (data) =>
    fs.writeFileSync("movies.json", JSON.stringify(data, null, 2));


// ------------------------------------
// ROUTES
// ------------------------------------

// CREATE MOVIE
app.post("/movies", (req, res) => {
    const { title, director, year } = req.body;

    // Validation
    if (!title || !director || !year) {
        return res.status(400).json({
            success: false,
            message: "Title, director, and year are required!"
        });
    }

    const movies = getMovies();

    const newMovie = {
        id: movies.length + 1,
        title,
        director,
        year: Number(year)
    };

    movies.push(newMovie);
    saveMovies(movies);

    res.status(201).json({
        success: true,
        message: "Movie added successfully",
        movie: newMovie
    });
});


// ------------------------------------
// START SERVER
// ------------------------------------
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
