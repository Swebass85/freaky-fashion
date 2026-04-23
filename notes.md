// Importerar Express
const express = require("express");
const path = require('path'); 

// Skapar en instans/objekt av express
const app = express();

app.get("/", function (req, res) {
  
  // Använd sendFile() när du behöver skicka innehållet av .....?
  res.sendFile(path.join(__dirname, 'public', 'index.html'));

  // Använd send() om du behöver skicka text till klienten
  //res.send();
});

// Exportera instansen så den kan importeras (require) på andra håll
module.exports = app;

/*
//// var vs let   <- variabel vars värde vi kan förändra
// const        <- konstant / konstantvariabel - går inte att ändra på värdet

// Importerar Express
const express = require('express');

// Skapar en instans/objekt av express
const app = express();

// HTTP GET - detta är en metod i HTTP
// HyperText Transfer Protocol = applikationsprotokoll
//   = alltså språket som en klient och en server använder för att
//     kommunicera med varandra
//     klienten = webbläsaren, mobilapp, desktop, 
// GET, POST, PUT, PATCH, DELETE, HEAD, TRACE, CONNECT, OPTIONS

// request - response

// SQL SELECT   <=>   HTTP GET

// HTTP GET / -> index.html

// Routes hanterar inkommande förfrågningar / anrop
// GET, POST, PUT, PATCH, DELETE, ...

// GET /

app.get('/', function (req, res) {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>IMDb</title>
    </head>
    <body>
      <h1>IMDb =D</h1>
    </body>
    </html>
  `);
});

// Exportera instansen så den kan importeras (require) på andra håll
module.exports = app;
*/

// Servera allt från /public
app.use(express.static(pathToPublicFolder));

// UTMANING: Bygg eget "middleware" för att göra det som express.static() gör

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>IMDb</title>
    <link rel="stylesheet" href="/css/styles.css">
  </head>
  <body>
    <h1>imdb</h1>
    <ul>
      <% movies.forEach(movie => { %>
        <%= movie.title %>
      <% }) %>
    </ul>
  </body>
</html>

// Importerar Express
const express = require("express");
const path = require('path'); 

// Skapar en instans/objekt av express
const app = express();

// Använd EJS, leta efter .ejs-filer under /views
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// C:\Temp\imdb\public
const pathToPublicFolder = path.join(__dirname, 'public');

// Servera allt från /public
app.use(express.static(pathToPublicFolder));

// Detta "middleware" titta under C:\Temp\imdb\public
// för att se om det finns en fil som matchar
// URI som efterfrågas, t.ex. GET / -> index.html
// GET /css/styles.css -> /css/styles.css

// Hämta startsidan - följande GET-förfrågningar görs
// GET / -> ./public/index.html
// GET /css/styles.css -> ./public/css/styles.css
// GET /images/Avatar.png -> -/public/images/Avatar.png

// Hämta "Om oss"
// GET /about -> ./public/about.html

// TODO Bygg eget "middleware" för att göra det som express.static() gör

// // ROUTE 1 - ger oss HTML för startsidan
// // GET / -> skickar tillbaka innehållet av index.html
// app.get("/", function (req, res) {
  
//   // Bygg ihop sökvägen till filen
//   const pathToFile = path.join(__dirname, 'public', 'index.html');

//   // Använd sendFile() när du behöver skicka innehållet av en fil till klienten
//   res.sendFile(pathToFile);

//   // Använd send() om du behöver skicka text till klienten
//   //res.send("Hello World!");
// });

// // ROUTE 2: Ger oss CSS för startsidan
// // GET /css/styles.css
// app.get('/css/styles.css', function (req, res) {
  
//   // Bygg ihop sökvägen till filen
//   const pathToFile = path.join(__dirname, 'public/css', 'styles.css');

//   // Använd sendFile() när du behöver skicka innehållet av en fil till klienten
//   res.sendFile(pathToFile);

//   // Använd send() om du behöver skicka text till klienten
//   //res.send("Hello World!");
// });

// // ROUTE 2: GET /about
// app.get("/about", function (req, res) {
  
//   // Bygg ihop sökvägen till filen
//   const pathToFile = path.join(__dirname, 'public', 'about.html');

//   // Använd sendFile() när du behöver skicka innehållet av en fil till klienten
//   res.sendFile(pathToFile);
// });

// // ROUTE 2: Ger oss CSS för startsidan
// // GET /img/avatar-movie.png
// app.get('/img/avatar-movie.png', function (req, res) {
  
//   // Bygg ihop sökvägen till filen
//   const pathToFile = path.join(__dirname, 'public/images', 'Avatar.png');

//   // Använd sendFile() när du behöver skicka innehållet av en fil till klienten
//   res.sendFile(pathToFile);

//   // Använd send() om du behöver skicka text till klienten
//   //res.send("Hello World!");
// });

// TODO Mappa inkommande anrop till startisdan + about
// till routes, där dessa använder respektive mall för att
// genererea HTML som sen skickas tillbaka till klienten

// GET /
app.get("/", function (req, res) {

    res.render('index)');
});

// GET /about
app.get("/about", function (req, res) {

    res.render('about');
});



// Exportera instansen så den kan importeras (require) på andra håll
module.exports = app;

Ta bort node.modules om du ska labba
