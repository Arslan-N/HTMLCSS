// 1. Lista za pijacu
var namirnice = ["hljeb", "mlijeko", "jaja", "jabuke"];
var listaDugme = document.getElementById("lista-dugme");
var listaRezultat = document.getElementById("lista-rezultat");

listaDugme.onclick = function () {
  var prvi = namirnice[0];
  var zadnji = namirnice[namirnice.length - 1];

  namirnice.push("sir");
  var izbacena = namirnice.shift();

  listaRezultat.innerHTML = "Prvi: " + prvi + "<br>";
  listaRezultat.innerHTML += "Zadnji: " + zadnji + "<br>";
  listaRezultat.innerHTML += "Izbačeno: " + izbacena + "<br>";
  listaRezultat.innerHTML += "Sada: ";

  for (var i = 0; i < namirnice.length; i++) {
    listaRezultat.innerHTML += namirnice[i] + " ";
  }
};

// 2. Nasumičan odgovor
var odgovori = ["Da", "Ne", "Možda", "Pitaj ponovo", "Vjerovatno"];
var odgovorDugme = document.getElementById("odgovor-dugme");
var odgovorRezultat = document.getElementById("odgovor-rezultat");

odgovorDugme.onclick = function () {
  var indeks = Math.floor(Math.random() * odgovori.length);
  odgovorRezultat.innerHTML = odgovori[indeks];
};

// 3. Kalkulator
var prviUnos = document.getElementById("broj-prvi");
var drugiUnos = document.getElementById("broj-drugi");
var kalkulatorRezultat = document.getElementById("kalkulator-rezultat");

document.getElementById("saberi-dugme").onclick = function () {
  var prviBroj = parseInt(prviUnos.value);
  var drugiBroj = parseInt(drugiUnos.value);

  kalkulatorRezultat.innerHTML = prviBroj + drugiBroj;
};

document.getElementById("oduzmi-dugme").onclick = function () {
  var prviBroj = parseInt(prviUnos.value);
  var drugiBroj = parseInt(drugiUnos.value);

  kalkulatorRezultat.innerHTML = prviBroj - drugiBroj;
};

// 4. Pogodi broj
var zamisljeniBroj = Math.floor(Math.random() * 10) + 1;
var pogodiDugme = document.getElementById("pogodi-dugme");
var pogodiRezultat = document.getElementById("pogodi-rezultat");

pogodiDugme.onclick = function () {
  var pokusaj = parseInt(document.getElementById("pogadjanje").value);

  if (pokusaj < zamisljeniBroj) {
    pogodiRezultat.innerHTML = "Veći je! Pokušaj ponovo.";
  } else if (pokusaj > zamisljeniBroj) {
    pogodiRezultat.innerHTML = "Manji je! Pokušaj ponovo.";
  } else {
    pogodiRezultat.innerHTML = "Pogodio/la si!";
  }
};

// 5. Pozdrav prema dobu dana
document.getElementById("pozdrav-dugme").onclick = function () {
  var sat = new Date().getHours();

  if (sat < 12) {
    document.getElementById("pozdrav-rezultat").innerHTML = "Dobro jutro!";
  } else if (sat < 18) {
    document.getElementById("pozdrav-rezultat").innerHTML = "Dobar dan!";
  } else {
    document.getElementById("pozdrav-rezultat").innerHTML = "Dobro veče!";
  }
};

// 6. Sudar vremena
var vrijemePrvo = document.getElementById("vrijeme-prvo");
var vrijemeDrugo = document.getElementById("vrijeme-drugo");
var vrijemeTrece = document.getElementById("vrijeme-trece");
var vremena = ["08:00", "09:00", "10:00", "11:00", "12:00"];
var zadnjePrvo = "08:00";
var zadnjeDrugo = "09:00";
var zadnjeTrece = "10:00";

for (var i = 0; i < vremena.length; i++) {
  vrijemePrvo.innerHTML += "<option>" + vremena[i] + "</option>";
  vrijemeDrugo.innerHTML += "<option>" + vremena[i] + "</option>";
  vrijemeTrece.innerHTML += "<option>" + vremena[i] + "</option>";
}

vrijemePrvo.value = zadnjePrvo;
vrijemeDrugo.value = zadnjeDrugo;
vrijemeTrece.value = zadnjeTrece;

vrijemePrvo.onchange = function () {
  if (vrijemePrvo.value == vrijemeDrugo.value || vrijemePrvo.value == vrijemeTrece.value) {
    alert("To vrijeme je već zauzeto!");
    vrijemePrvo.value = zadnjePrvo;
  } else {
    zadnjePrvo = vrijemePrvo.value;
  }
};

vrijemeDrugo.onchange = function () {
  if (vrijemeDrugo.value == vrijemePrvo.value || vrijemeDrugo.value == vrijemeTrece.value) {
    alert("To vrijeme je već zauzeto!");
    vrijemeDrugo.value = zadnjeDrugo;
  } else {
    zadnjeDrugo = vrijemeDrugo.value;
  }
};

vrijemeTrece.onchange = function () {
  if (vrijemeTrece.value == vrijemePrvo.value || vrijemeTrece.value == vrijemeDrugo.value) {
    alert("To vrijeme je već zauzeto!");
    vrijemeTrece.value = zadnjeTrece;
  } else {
    zadnjeTrece = vrijemeTrece.value;
  }
};

// Najveći broj
var brojevi = [4, 17, 9, 23, 8, 15];
var najveciDugme = document.getElementById("najveci-dugme");
var najveciRezultat = document.getElementById("najveci-rezultat");

najveciDugme.onclick = function () {
  var najveciBroj = brojevi[0];

  for (var i = 1; i < brojevi.length; i++) {
    if (brojevi[i] > najveciBroj) {
      najveciBroj = brojevi[i];
    }
  }

  najveciRezultat.innerHTML = "Najveći broj je " + najveciBroj;
};

// Odbrojavanje
var kreniDugme = document.getElementById("kreni-dugme");
var odbrojavanjeRezultat = document.getElementById("odbrojavanje-rezultat");

kreniDugme.onclick = function () {
  var broj = 10;
  var tekst = "";

  while (broj > 0) {
    tekst += broj + " ";
    broj--;
  }

  odbrojavanjeRezultat.innerHTML = tekst;
};
