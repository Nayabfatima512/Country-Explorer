// console.log(apiUrl);
let apiUrl = "https://countries.dev/countries?full=true";
let searchEle = document.getElementById("searchbar");
let btnEle = document.getElementById("searchBtn");
let countrydata = [];
async function getdata() {
    const req = await fetch(apiUrl);
    countrydata = await req.json();
    console.log(countrydata);
    console.log(countrydata[0]);

    return countrydata;

}
const displayCountries = async (data) => {
    let countrymainEle = document.getElementById("country-detail");


    let tempCountries = ` <div class="bg-green-100 mt-3 p-4">
                    <div class="flex p-4 bg-white">
                        <div class="w-25"><img src="${data.flags?.svg || data.flags?.png || ''} " alt=""></div>
                        <div>
                            <p>Countery</p>
                            <p>${data.name}</p>

                        </div>
                    </div>
                    <p>Australia is a sovereign country in Australia and New Zealand, Oceania. Its capital is Canberra. It has a population of about 25,687,041 across 7,692,024 km² — roughly 3 people per km². The currency is the Australian dollar (AUD $). The official language is English. Its ISO 3166 codes are AU, AUS, 036, and the international calling code is +61.</p>
                    
<div class="flex gap-4 mt-3">

    <!-- Left column -->
    <div class="flex flex-col gap-4">
        <div class="bg-white w-100 p-5 rounded-[10px]">
            <p>Population</p>
            <p>${data.population}</p>
        </div>

        <div class="bg-white w-100 p-5 rounded-[10px]">
            <p>Area</p>
            <p>${data.area}</p>
        </div>

        <div class="bg-white w-100 p-5 rounded-[10px]">
            <p>Region</p>
            <p>${data.region}</p>
        </div>

        <div class="bg-white w-100 p-5 rounded-[10px]">
            <p>SubRegion</p>
            <p>${data.subregion}</p>
        </div>
    </div>

    <!-- Right column -->
    <div class="flex flex-col gap-4">

        <div class="bg-white w-100 p-5 rounded-[10px]">
            <p>Currencies</p>
            <p>${data.currencies?.[0]?.code || "N/A"}</p>
        </div>

        <div class="bg-white w-100 p-5 rounded-[10px]">
            <p>Language</p>
            <p>${data.languages?.[0]?.name || "N/A"}</p>
        </div>

        <div class="bg-white w-100 p-5 rounded-[10px]">
            <p>Calling code</p>
            <p>${data.callingCodes?.[0] || "N/A"}</p>
        </div>

        <div class="bg-white p-5 rounded-[10px]">
            <p>Timezone</p>
            <div class="grid grid-cols-2 gap-3">
                ${data.timezones?.map((zone) => {
                    return `<p>${zone}</p>`;
                }).join("") || "N/A"}
            </div>
        </div>

    </div>

    <!-- Map -->
    <div class="h-80 flex-1 rounded-xl mt-4" id="map"></div>

</div>
                
                </div>
            </div>`
    countrymainEle.innerHTML = tempCountries;

    // map code
    if (data.latlng && data.latlng.length === 2) {
    let map = L.map("map").setView(data.latlng, 5);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker(data.latlng)
        .addTo(map)
        .bindPopup(data.name)
        .openPopup();
}
}
getdata().then((data) => {
    displayCountries(data);
});


function searchCountry() {
    let countrymainEle = document.getElementById("country-detail");
    let searchValue = searchEle.value.trim().toLowerCase();
    let country = countrydata.find(country =>
        country.name.toLowerCase() === searchValue
    );
    if (country) {
        displayCountries(country);
    }
    else {
        countrymainEle.innerHTML = `<p>Country not fount , try other name</p>`
    }
}

btnEle.addEventListener('click', searchCountry);