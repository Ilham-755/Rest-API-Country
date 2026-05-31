
document.getElementById('searchBtn').addEventListener('click', function() {
    
    const countryName = document.getElementById('countryInput').value;

    fetch('https://restcountries.com/v3.1/name/' + countryName)
        .then(function(response) {
            return response.json(); 
        })
        .then(function(data) {
            const country = data[0];

            document.getElementById('countryName').innerText = country.name.common;
            document.getElementById('mainFlag').src = country.flags.png;
            document.getElementById('capital').innerText = country.capital[0];

            const populationMillion = country.population / 1000000;
            document.getElementById('population').innerText = populationMillion.toFixed(1) + ' milyon';

            const languagesArray = Object.values(country.languages);
            document.getElementById('languages').innerText = languagesArray.join(', ');

            const currencyKey = Object.keys(country.currencies)[0];
            document.getElementById('currency').innerText = country.currencies[currencyKey].name;

            document.getElementById('resultSection').classList.remove('d-none');

            const neighborsList = document.getElementById('neighborsList');
            neighborsList.innerHTML = '';

            if (country.borders) {
                const codes = country.borders.join(',');

                fetch('https://restcountries.com/v3.1/alpha?codes=' + codes)
                    .then(function(res) { 
                        return res.json(); 
                    })
                    .then(function(neighborsData) {

                        for (let i = 0; i < neighborsData.length; i++) {
                            const neighbor = neighborsData[i];
                            

                            const card = `
                                <div class="col">
                                    <div class="card h-100 neighbor-card" onclick="getCountryData('${neighbor.name.common}')">
                                        <img src="${neighbor.flags.png}" class="neighbor-flag">
                                        <div class="card-body p-2 text-center">
                                            <small class="fw-bold text-dark">${neighbor.name.common}</small>
                                        </div>
                                    </div>
                                </div>
                            `;
                            neighborsList.innerHTML = neighborsList.innerHTML + card;
                        }
                        document.getElementById('neighborsSection').classList.remove('d-none');
                    });
            }
        });
});

function getCountryData(name) {
    document.getElementById('countryInput').value = name;
    document.getElementById('searchBtn').click();
}