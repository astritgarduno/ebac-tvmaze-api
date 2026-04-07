const createSeriesCard = (series) => {
    const card = document.createElement('div');
    card.classList.add('series-card');

    const infoDiv = document.createElement('div');
    infoDiv.classList.add('series-info');

    const name = document.createElement('h3');
    name.classList.add("series-name");
    name.textContent = series.name;
    infoDiv.appendChild(name); 

    const imageDiv = document.createElement('div');
    infoDiv.classList.add('series-image-container');

    const seriesImage = document.createElement('img');
        seriesImage.classList.add('series-image');
        seriesImage.src = series.image.original || 'Unknown';
        seriesImage.alt = 'Imagen representativa de la serie';
            imageDiv.appendChild(seriesImage);
            infoDiv.appendChild(imageDiv);

    const typeDiv = document.createElement('div');
    typeDiv.classList.add('series-type-container'); 

    const typeSpan = document.createElement('span');
        typeSpan.classList.add('series-type');
        typeSpan.textContent = series.type || 'Unknown';
            typeDiv.appendChild(typeSpan);
            infoDiv.appendChild(typeDiv);

    const languageDiv = document.createElement('div');
    languageDiv.classList.add('series-language-container');
    
    const languageSpan = document.createElement('span');
        languageSpan.classList.add('series-language');
        languageSpan.textContent = series.language || 'Unknown';
            languageDiv.appendChild(languageSpan); 
            infoDiv.appendChild(languageDiv);

    const statusDiv = document.createElement('div');
    statusDiv.classList.add('series-status-container');

    const statusSpan = document.createElement('span');
        statusSpan.classList.add('series-status');
        statusSpan.textContent = series.status || 'Unknown';
            statusDiv.appendChild(statusSpan);
            infoDiv.appendChild(statusDiv);

    const featuresContainer = document.createElement('section');
    featuresContainer.classList.add('series-features-container');
        featuresContainer.appendChild(typeDiv);
        featuresContainer.appendChild(languageDiv);
        featuresContainer.appendChild(statusDiv);
        infoDiv.appendChild(featuresContainer);

    const genresDiv = document.createElement('div');
    genresDiv.classList.add('series-genres');

    series.genres.forEach((genre) => {
        const genresSpan = document.createElement('span');
        genresSpan.classList.add('genre-tag');
        genresSpan.textContent = genre;
        genresDiv.appendChild(genresSpan);
    });
    infoDiv.appendChild(genresDiv);

    const summary = document.createElement('p');
    summary.classList.add('series-summary');
    summary.innerHTML = series.summary || 'No summary available';
    infoDiv.appendChild(summary);

    card.appendChild(infoDiv);
    return card;
};

const loadSeries = async () => {
    const seriesGrid = document.getElementById('series__grid--container');

    try {
        const response = await axios.get('https://api.tvmaze.com/shows');
        const seriesList = response.data;
        
        seriesGrid.innerHTML = '';

        seriesList.forEach(series => {
            const seriesCard = createSeriesCard(series);
            seriesGrid.appendChild(seriesCard);
        });

    } catch (error) {
        console.error("Error de sincronización: ", error);
    }
} 

document.addEventListener('DOMContentLoaded', loadSeries);

const searchSeries = async () => {
    const seriesName = document.getElementById('search__series').value.toLowerCase();

    if(seriesName) {
        try {
            const response = await axios.get(`https://api.tvmaze.com/singlesearch/shows?q=${seriesName}`);
            const seriesList = response.data;
            const seriesGrid = document.getElementById('series__grid--container');
            
            seriesGrid.innerHTML = '';

            const seriesCard = createSeriesCard(seriesList);
            seriesGrid.appendChild(seriesCard);
        } catch(error) {
            console.error('Error al buscar la SERIE: ', error);
        }
    }
}

document.getElementById('search__btn').addEventListener('click', searchSeries);

document.getElementById('search__series').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        console.log("Buscando...");
        searchSeries();
    }
})


