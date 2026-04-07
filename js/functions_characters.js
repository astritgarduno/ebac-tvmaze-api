const createPeopleCard = (people) => {
    const cardPeople = document.createElement('div');
    cardPeople.classList.add('people-card');

    const infoPeople = document.createElement('div');
    infoPeople.classList.add('people-info');

    const imageDivPeople = document.createElement('div');
    imageDivPeople.classList.add('people-image-container');

    const peopleImage = document.createElement('img');
        peopleImage.classList.add('people-image');
        peopleImage.src = people.image ? people.image.original : 'https://api.tvmaze.com/people';
        peopleImage.alt = "Imagen del actor";
           imageDivPeople.appendChild(peopleImage);
           infoPeople.appendChild(imageDivPeople);

    const namePeople = document.createElement('h3');
    namePeople.classList.add("people-name");
    namePeople.textContent = people.name;
    infoPeople.appendChild(namePeople); 

    const genderDiv = document.createElement('div');
    genderDiv.classList.add('people-gender-container');

    const peopleGender = document.createElement('span');
        peopleGender.classList.add('people-gender');
        peopleGender.textContent = 'GÉNERO:' + (people.gender || 'Unknown');
            genderDiv.appendChild(peopleGender); 
            infoPeople.appendChild(genderDiv);

    const birthdayDiv = document.createElement('div');
    birthdayDiv.classList.add('people-birthday-container');
    
    const birthdaySpan = document.createElement('span');
        birthdaySpan.classList.add('people-birthday');
        birthdaySpan.textContent = 'NACIMIENTO:' + (people.birthday || 'Unknown');
            birthdayDiv.appendChild(birthdaySpan); 
            infoPeople.appendChild(birthdayDiv);

    cardPeople.appendChild(infoPeople);
    return cardPeople;
}

const loadPeople = async () => {
    const peopleGrid = document.getElementById('series__people');

    try {
        const responsePeople = await axios.get('https://api.tvmaze.com/people', {params: {limit: 10}});
        const peopleList = responsePeople.data;
        
        peopleGrid.innerHTML = '';

        peopleList.forEach(people => {
            const peopleCard = createPeopleCard(people);
            peopleGrid.appendChild(peopleCard);
        });

    } catch (error) {
        console.error("Error de sincronización: ", error);
    }
} 

document.addEventListener('DOMContentLoaded', loadPeople);

const createScheduleCard = (schedule) => {
    const cardSchedule = document.createElement('div');
    cardSchedule.classList.add('schedule-card');

    /*const scheduleImage = document.createElement('img');
        scheduleImage.classList.add('scheduleShow__image');
        scheduleImage.src = schedule.show.image ? schedule.show.image.original : 'https://api.tvmaze.com/shows';
        scheduleImage.alt = "Imagen del show";
           imageDivSchedule.appendChild(scheduleImage);
           cardSchedule.appendChild(imageDivSchedule);*/
    
    const infoSchedule = document.createElement('div');
    infoSchedule.classList.add('schedule-info');

    const nameShow = document.createElement('h3');
    nameShow.classList.add("scheduleShow__name");
    nameShow.textContent = schedule.show.name;
    infoSchedule.appendChild(nameShow);

    const imageDivSchedule = document.createElement('div');
    imageDivSchedule.classList.add('schedule-image-container');

    const scheduleImage = document.createElement('img');
        scheduleImage.classList.add('scheduleShow__image');
        scheduleImage.src = schedule.show.image ? schedule.show.image.original : 'https://api.tvmaze.com/shows';
        scheduleImage.alt = "Imagen del show";
           imageDivSchedule.appendChild(scheduleImage);
           cardSchedule.appendChild(imageDivSchedule);

    const infoSeries = document.createElement('div');
    infoSeries.classList.add('info__container');

    const typeShow = document.createElement('div');
    typeShow.classList.add('episode__type--container');

    const typeShowSpan = document.createElement('p');
        typeShowSpan.classList.add('episode__type');
        typeShowSpan.textContent = 'TIPO:' + (schedule.show.type || 'Unknown');
            typeShow.appendChild(typeShowSpan);
            infoSeries.appendChild(typeShow);

    const episodeSeason = document.createElement('div');
    episodeSeason.classList.add('episode__season--container');

    const episodeSeasonSpan = document.createElement('p');
        episodeSeasonSpan.classList.add('episode__season');
        episodeSeasonSpan.textContent = 'TEMPORADA:' + (schedule.season || 'Unknown');
            episodeSeason.appendChild(episodeSeasonSpan);
            infoSeries.appendChild(episodeSeason);
    
    const episodeName = document.createElement('div');
    episodeName.classList.add('episode__name--container');

        const episodeNameSpan = document.createElement('p');
        episodeNameSpan.classList.add('episode__name');
        episodeNameSpan.textContent = 'NOMBRE:' + (schedule.name || 'Unknown');
            episodeName.appendChild(episodeNameSpan);
            infoSeries.appendChild(episodeName);

    const episodeNumber = document.createElement('div');
    episodeNumber.classList.add('episode__number--container');

        const episodeNumberSpan = document.createElement('p');
        episodeNumberSpan.classList.add('episode__number');
        episodeNumberSpan.textContent = 'NÚMERO:' + (schedule.number || 'Unknown');
            episodeNumber.appendChild(episodeNumberSpan);
            infoSeries.appendChild(episodeNumber);
    
    infoSchedule.appendChild(infoSeries);        

    const infoContainer = document.createElement('div');
    infoContainer.classList.add('schedule__container');

    const episodeNetwork = document.createElement('div');
    episodeNetwork.classList.add('episode__network--container');

        const episodeNetworkSpan = document.createElement('span');
        episodeNetworkSpan.classList.add('episode__network');
        episodeNetworkSpan.textContent = 'REDES:' + (schedule.show.network ? schedule.show.network.name : 'Unknown');
            episodeNetwork.appendChild(episodeNetworkSpan);
            infoContainer.appendChild(episodeNetwork);

    const episodeTime = document.createElement('div');
    episodeTime.classList.add('episode__time--container');

        const episodeTimeSpan = document.createElement('span');
        episodeTimeSpan.classList.add('episode__time');
        episodeTimeSpan.textContent = 'HORA:' + (schedule.show.schedule.time || 'Unknown');
            episodeTime.appendChild(episodeTimeSpan);
            infoContainer.appendChild(episodeTime);
    
    infoSchedule.appendChild(infoContainer);

    const episodeDays = document.createElement('div');
    episodeDays.classList.add('episode__days--container');

        const episodeDaysSpan = document.createElement('span');
        episodeDaysSpan.classList.add('episode__days');
        episodeDaysSpan.textContent = 'DÍAS:' + (schedule.show.schedule.days || 'Unknown');
            episodeDays.appendChild(episodeDaysSpan);
            infoSchedule.appendChild(episodeDays);

    cardSchedule.appendChild(infoSchedule);
    return cardSchedule;
}

const loadSchedule = async () => {
    const scheduleGrid = document.getElementById('full__schedule');

    try {
        const response = await axios.get('https://api.tvmaze.com/schedule');
        const scheduleList = response.data;

        scheduleGrid.innerHTML = '';

        scheduleList.forEach(schedule => {
            const scheduleCard = createScheduleCard(schedule);
            scheduleGrid.appendChild(scheduleCard);
        });

    } catch (error) {
        console.error("Error de sincronización: ", error);
    }
}

document.addEventListener('DOMContentLoaded', loadSchedule);