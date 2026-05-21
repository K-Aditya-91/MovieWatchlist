const body = document.body;
const baseUrl = 'http://www.omdbapi.com/?apikey=6e62114b';
const searchBox = document.querySelector('input');
const searchBtn = document.getElementById('search-btn');
const movieContainer = document.getElementById('movie-container');

function generateCard(movie){
    const movieCard = document.createElement('div');
    fetch(`${baseUrl}&i=${movie.imdbID}`)
        .then(response => response.json())
        .then(data => {
            movieCard.innerHTML += `
                                <img src='${data.Poster}' />
                                <h2>${data.Title}</h2>
                                <p>${data.imdbRating}</p>
                                <p>${data.Runtime}</p>
                                <p>${data.Genre}</p>
                                <button class='watchlist'>Add to Watchlist</button>
                                <p>${data.Plot}</p>
                                `
            
            const watchlistBtn = movieCard.querySelector('.watchlist');
            watchlistBtn.addEventListener('click', () => {
                localStorage.setItem(`${data.imdbID}`, JSON.stringify(data));
                // console.log(JSON.parse(localStorage.getItem(`${data.imdbID}`)));
            })
        });
        
    movieContainer.append(movieCard);
}

searchBtn.addEventListener('click', () => {
    // console.log(searchBox.value);
    movieContainer.innerHTML = '';
    fetch(`${baseUrl}&s=${searchBox.value}`)
        .then(response => response.json())
        .then(movies => {
            // console.log(movies);
            for(const movie of movies.Search){
                generateCard(movie);
            }
        });
})

/*{
    Title: 'The Avengers', 
    Year: '2012', 
    imdbID: 'tt0848228', 
    Type: 'movie', 
    Poster: 'https://m.media-amazon.com/images/M/MV5BNGE0YTVjNz…TgxMzctZTY4YTE1Y2Y1ZTU4XkEyXkFqcGc@._V1_SX300.jpg'
}

{
Title: 'Avengers: Age of Ultron', Year: '2015', Rated: 'PG-13', Released: '01 May 2015', Runtime: '141 min', …}
Actors: "Robert Downey Jr., Chris Evans, Mark Ruffalo"
Awards: "8 wins & 52 nominations total"
BoxOffice: "$459,005,868"
Country: "United States, South Korea, Cambodia"
DVD: "N/A"
Director: "Joss Whedon"
Genre: "Action, Adventure, Sci-Fi"
Language: "English, Korean"
Metascore: "66"
Plot: "When Tony Stark and Bruce Banner try to jump-start a dormant peacekeeping program called Ultron, things go horribly wrong and it's up to Earth's mightiest heroes to stop the villainous Ultron from enacting his terrible plan."
Poster: "https://m.media-amazon.com/images/M/MV5BODBhYTg1NGQtNGVmNS00ZTdiLThjYTYtZDFkNzRiNTZmNDZjXkEyXkFqcGc@._V1_SX300.jpg"
Production: "N/A"
Rated: "PG-13"
Ratings: (3) [{…}, {…}, {…}]
Released: "01 May 2015"
Response: "True"
Runtime: "141 min"
Title: "Avengers: Age of Ultron"
Type: "movie"
Website: "N/A"
Writer: "Joss Whedon, Stan Lee, Jack Kirby"
Year: "2015"
imdbID: "tt2395427"
imdbRating: "7.3"
imdbVotes: "984,646"
}

// fetch(baseUrl)
//     .then(response => response.json())
//     .then(data => console.log(data));

*/