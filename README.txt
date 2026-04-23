--Freaky Fashion --
Databas och SQL projekt

Den här guiden syftar enbart till att sätta upp en ny databas I Express. Kolla därför att du redan har Node.js.

Powershell > node -v (v24.14.1)

Kolla också att EJS tilläget är installerat I VS code > EJS language support


Skapa en databas i ett express projekt.

Vi ska bygga en applikation åt freaky fashion. Vi behöver lagra data, därför behöver vi en databas

Skapa grunden med Express:

Powershell > npx express-generator --view=ejs --git freaky-fashion (sätter upp express project och genrerar ett antal kataloger) (!!! OBS. använd inte mellanslag på filen för att undvika problem)

2. Gå in I mappen "freaky-fashion" med commando "cd student-manager"

3. Sedan "code ." för att öppna i VS code.

4. Tryck "shift + control + ö" för att öppna terminalen i VS code.

5. Installera beroenden genom att skriva "npm install"

6. Installera nodemon genom att skriva i terminalen "npm install nodemon --save-dev" (Nodemon låter oss jobba snabbare så vi slipper starta om projektet varje gång vi gör en ändring i vår kod.

!!Vid vulnerabilities kör npm adit fix!!

7. I package.json, ändra "start" till "nodemon", tidigare "node".

8. Nu är vi redo att starta applikationen. Det gör vi med C:\workspace\student-manager> SET DEBUG=todo:* & npm start. Detta funkar i cmd (Powershell: $env:DEBUG="todo:*"; npm start). FAST KÖR BARA "NPM START".

9. Skapa README.md -> Berätta om projektet och hur man kommer igång med det. MD står för markdown. Förklarar struktur och innehåll på en sida.  Läs mer om README.md online, privata/komerciella regler etc. Markdown Cheat Sheet är relvenat när man skriver en README.md

Kolla up >Preview för att se hur det ser ut på Github.

Ie)  RUBRIK,

<h1></h2>

kort beskrivning av projektet,

underrubrik "getting started" ,

Lista med punkter man behöver följa för att sätta upp projektet efter man har klonat.

10. Skapa ett repo:

terminal > git init (kör bara en gång). Alt gå til source control > initialize Repository.

Sedan explore . (så ser du .git katalogen)

11. Gör första commit.

terminal > git add. (syftar på allt, du kan även lägga till individuella filer, t.ex git add app.js)

terminal > git commit -m "initial commit" (ge den ett beskrivande meddelande, t.ex initial commit. ). Använd engelska med kod/commits etc.

Ladda upp till GitHub

---SÅ STARTAR VI ETT PROJEKT---

Process för projekt:

https://nodejs.org/en

https://expressjs.com/

https://expressjs.com/en/starter/generator.html

npx express-generator --view=ejs --git freakyfashion

Radera node-modules innan du lämnar in ditt projekt
-------------------------------------------------------------------

9. Öppna ny browser > localhost:3000 > här ser du projektet live

10. I index.ejs kan du ändra html på projektet. Prova ändra titel i index.js också.

11. Skapa en katalog som du kallar "data". Där skapar du två filer:

freakyfashion.db och freakyfashion.sql.

12. freakyfashion.db klicka på "query-editor". Fast se först till att sqlite3 är installerat som tillägg.





Starta en databas "freakyfashion.db. Skapa också en ny fil som heter freakyfashion.sql och lägg till följande:


CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0)
);

13. Stäng ner utvecklingsservern

powershell > Ctrl + C

14. Powershell > npm install better-sqlite3

15. npm start

16. Routes > Index > under var = Database = require("better-sqlite3") > skriv:

const db = new Database("./data/freakyfashion.db", {
  verbose: console.log
});



Tis 14/4

https://nodejs.org/en

https://expressjs.com/

https://expressjs.com/en/starter/generator.html

npx express-generator --view=ejs --git freakyfashion

 npm install

npm install nodemon --save-dev

npm install better-sqlite3

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CHECK (price >= 0)
);


INSERT INTO products (name, price)
VALUES
('Svart T-Shirt', 199),
('Vit T-Shirt', 199);




index.js
var express = require('express');
var router = express.Router();


// Importera db-objektet - vi behöver detta för att kommunicera med databasen
const db = require('../data/db');


// GET /
router.get('/', function(req, res, next) {


  const select = db.prepare('SELECT * FROM products');


  const products = select.all();


  res.render('index', {
    title: 'Express',
    products
  });
});




module.exports = router;



Generera produklt grid dynamiskt. Vad är det för infop som finns i prod kort. Länk till bild, namn, pris, brands. Få in det i tabellen. Använd chat.gpt... sql lite. URL till bild. Radera nuvarande tabell (hur tar man bort den) drop table. Lägg till uppdaterad tabell och ca 8 produkter. Få ut det soom en lista.

Ha en länk till url till bilden.

Ha som mål att få produkt grid.







 