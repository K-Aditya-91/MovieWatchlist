const watchlistContainer = document.getElementById('watchlist-container');

function loadWatchlist() {
    if (localStorage.length === 0) {
        watchlistContainer.innerHTML = "<p>Your watchlist is empty.</p>";
        return;
    }

    for (let i = 0; i < localStorage.length; i++) {        
        const key = localStorage.key(i);
        const movieString = localStorage.getItem(key);
        const movieData = JSON.parse(movieString);

        renderMovie(movieData);
    }
}

function renderMovie(data) {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');
    
    movieCard.innerHTML = `
        <img src='${data.Poster}' />
        <h2>${data.Title}</h2>
        <p>${data.imdbRating}</p>
        <p>${data.Runtime}</p>
        <button class="remove-btn" data-id="${data.imdbID}">Remove</button>
    `;

    const removeBtn = movieCard.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        localStorage.removeItem(data.imdbID);
        movieCard.remove();
        if(localStorage.length === 0) {
            watchlistContainer.innerHTML = "<p>Your watchlist is empty.</p>";
        }
    });

    watchlistContainer.append(movieCard);
}

loadWatchlist();