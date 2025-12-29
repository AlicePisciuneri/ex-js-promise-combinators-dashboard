/*In questo esercizio, utilizzerai Promise.all() per creare la funzione getDashboardData(query), che accetta una città come input e recupera simultaneamente:
Nome completo della città e paese da  /destinations?search=[query]
(result.name, result.country, nelle nuove proprietà city e country).
Il meteo attuale da /weathers?search={query}
(result.temperature e result.weather_description nella nuove proprietà temperature e weather).
//Il nome dell’aeroporto principale da /airports?search={query}
//(result.name nella nuova proprietà airport).
//Utilizzerai Promise.all() per eseguire queste richieste in parallelo e poi restituirai un oggetto con i dati aggregati.*/



//01) Scrivo l’URL base del server in una costante: API_URL
const api_url = "http://localhost:3333";


// 02)creo la funzione principale dell'esercizio
async function getDashboardData(query) {



    // 03) costruisco gli indirizzi completi (URL) per le 3 richieste
    const destinationsUrl =
        api_url + "/destinations?search=" + query;

    const weathersUrl =
        api_url + "/weathers?search=" + query;

    const airportsUrl =
        api_url + "/airports?search=" + query;

    /*
04): faccio partire le 3 richieste IN PARALLELO con Promise.all
Promise.all prende un array di Promise e aspetta che finiscano tutte
Qui ogni fetch  restituisce una Promise.
fetch è un comando che dice a JavaScript:“Vai su questo indirizzo e chiedi i dati” MA: i dati NON arrivano subito.
Quindi fetch NON ti dà il risultato immediatamente.
fetch ti dà una PROMESSA (Promise), uso const perchè questa variabile non la riassegno.lo uso una volta sola.
perchè responnseArray, perchè ottengo le tre risposte del server ovvero i 3 oggetti dell'array. promise.all prende quelle tre promesse e aspetta che siamo finite. await
gli sta dicendo "aspetta qui finchè non sono pronte"
*/




    const responsesArray = await Promise.all([
        fetch(destinationsUrl),
        fetch(weathersUrl),
        fetch(airportsUrl),
    ]);
    const destinationsResponse = responsesArray[0];
    const weathersResponse = responsesArray[1];
    const airportsResponse = responsesArray[2];



    /* 05) trasformo in JSON in parallelo Sono le 3 “risposte” della fetch (Response).Quindi:
        destRes = risposta dell’endpoint /destinations
        weatherRes = risposta dell’endpoint /weathers
        airportRes = risposta dell’endpoint /airports
     Ma attenzione:
     Queste risposte NON sono ancora i dati pronti.
         Sono come “buste chiuse”.*/
    const jsonArray = await Promise.all([
        destinationsResponse.json(),
        weathersResponse.json(),
        airportsResponse.json(),
    ]);

    //06) Ogni chiamata è una ricerca, quindi ritorna un array


    const destinationsArray = jsonArray[0];
    const weathersArray = jsonArray[1];
    const airportsArray = jsonArray[2];

    const destination = destinationsArray[0];
    const weather = weathersArray[0];
    const airport = airportsArray[0];


    // 07) costruisco l'oggetto finale city: prova a prendere destination.name 
    const dashboardData = {
        city: destination.name,
        country: destination.country,
        temperature: weather.temperature,
        weather: weather.weather_description,
        airport: airport.name,
    };

    return dashboardData;
}

/*
TEST richiesto: london
*/
getDashboardData("london")          //“Vai a prendere i dati per la città london”.
    .then(function (data) {         //THEN significa: QUANDO è andato tutto bene e hai i dati…” In quel momento JavaScript mi consegna i dati nella variabile data.



        console.log("Dashboard data:", data);
        console.log(data.city + " is in " + data.country + ".");
        console.log(
            "Today there are " +
            data.temperature +
            " degrees and the weather is " +
            data.weather +
            "."
        );
        console.log("The main airport is " + data.airport + ".");
    })
    .catch(function (error) {
        console.error(error);
    })
