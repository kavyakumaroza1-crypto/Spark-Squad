// Welcome Message
window.onload = function() {
    alert("Welcome to MovieHub Website!");
};


// Search Movie Function

function searchMovie() {

    let input = document.getElementById("search").value.toLowerCase();
    let movies = document.getElementsByTagName("li");

    for (let i = 0; i < movies.length; i++) {

        let movieName = movies[i].textContent.toLowerCase();

        if (movieName.includes(input)) {
            movies[i].style.display = "block";
        } 
        else {
            movies[i].style.display = "none";
        }

    }

}


// Trailer Button

function watchTrailer(movie){

    alert("Opening trailer for " + movie);

}