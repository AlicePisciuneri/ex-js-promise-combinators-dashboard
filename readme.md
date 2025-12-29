📊 Promise Dashboard – JavaScript

Questo esercizio ha lo scopo di prendere confidenza con Promise.all() e con le chiamate asincrone in parallelo, utilizzando un server API locale.

L’obiettivo è creare una funzione che, dato il nome di una città, recuperi più informazioni contemporaneamente e le unisca in un unico oggetto “dashboard”.

🎯 Obiettivo dell’esercizio

Creare una funzione chiamata getDashboardData(query) che:

accetta una città come input (es. "london")

esegue più richieste API in parallelo usando Promise.all()

recupera:

nome della città e paese

meteo attuale

aeroporto principale

restituisce un oggetto aggregato con tutti i dati

stampa i risultati in console in modo leggibile

🛠️ Tecnologie utilizzate

JavaScript (ES6)

Fetch API

Promise e Promise.all()

Server API locale Boolean

📁 Struttura del progetto

index.html → file HTML base

main.js → logica JavaScript dell’esercizio

README.md → spiegazione dell’esercizio

Il server API NON fa parte di questa repo ed è tenuto separato.

🚀 Avvio del server API locale

Prima di eseguire l’esercizio è necessario avviare il server API locale.

Entrare nella cartella resources del server

Installare le dipendenze (solo la prima volta):

npm install


Avviare il server:

npm run start


Il server sarà disponibile su:

http://localhost:3333

🌐 Endpoint utilizzati

Tutte le chiamate sono ricerche e restituiscono un array.

/destinations?search=query

/weathers?search=query

/airports?search=query

Da ogni risposta viene preso solo il primo elemento dell’array.

🧠 Logica dell’esercizio (step principali)
1️⃣ URL base

Viene salvato l’URL del server in una costante per evitare ripetizioni:

const api_url = "http://localhost:3333";

2️⃣ Funzione asincrona

La funzione getDashboardData(query) è async perché utilizza await per gestire le Promise.

3️⃣ Costruzione degli URL

Per ogni endpoint viene costruito l’URL completo usando la città passata come parametro.

4️⃣ Chiamate in parallelo con Promise.all

Le tre fetch vengono eseguite contemporaneamente usando Promise.all():

destinazioni

meteo

aeroporti

Questo rende il codice più veloce rispetto a chiamate sequenziali.

5️⃣ Conversione in JSON

Anche la conversione delle response in JSON avviene in parallelo con un secondo Promise.all().

6️⃣ Estrazione dei dati

Ogni ricerca restituisce un array, quindi viene preso il primo elemento:

destinationsArray[0]

weathersArray[0]

airportsArray[0]

7️⃣ Creazione dell’oggetto finale

I dati vengono uniti in un unico oggetto dashboardData con questa struttura:

{
  city,
  country,
  temperature,
  weather,
  airport
}


Questo oggetto viene restituito dalla funzione.

8️⃣ Test della funzione

La funzione viene testata con la città "london" e i dati vengono stampati in console con frasi leggibili. ho aggiunto is e in e punti.

🧪 Output atteso in console

Esempio:

Dashboard data: { ... }
London is in United Kingdom.
Today there are 18 degrees and the weather is Partly cloudy.
The main airport is London Heathrow Airport.

✅ Risultato finale

Utilizzo corretto di Promise.all()

Chiamate asincrone in parallelo

Codice leggibile e commentato passo per passo

Dati aggregati in un unico oggetto

📌 Note finali

L’esercizio stampa i risultati in console, non nella pagina HTML

Il server API deve essere acceso per far funzionare le fetch

Il bonus (gestione risultati mancanti) non sono riucita a completarlo causa tempistiche molto strette.