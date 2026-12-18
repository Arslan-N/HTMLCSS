// 1
const listaNamirnica = ["hljeb", "mlijeko", "jaja", "jabuke"];
document.querySelector("#lista-dugme").addEventListener("click", function () {
  const prviElement = listaNamirnica[0];
  const zadnjiElement = listaNamirnica[listaNamirnica.length - 1];

  listaNamirnica.push("sir");
  const izbaceniElement = listaNamirnica.shift();

  document.querySelector("#lista-rezultat").textContent =
    `Prvi: ${prviElement} · Zadnji: ${zadnjiElement} · Izbačeno: ${izbaceniElement} · Sada: ${listaNamirnica.join(", ")}`;
});

// 2
const odgovori = ["Da", "Ne", "Možda", "Pitaj ponovo", "Vjerovatno"];
document.querySelector("#odgovor-dugme").addEventListener("click", function () {
  const slucajanIndeks = Math.floor(Math.random() * odgovori.length);
  document.querySelector("#odgovor-rezultat").textContent = odgovori[slucajanIndeks];
});

// 3
function izracunaj(operacija) {
  const prviBroj = parseInt(document.querySelector("#broj-prvi").value, 10);
  const drugiBroj = parseInt(document.querySelector("#broj-drugi").value, 10);
  const rezultat = document.querySelector("#kalkulator-rezultat");

  if (Number.isNaN(prviBroj) || Number.isNaN(drugiBroj)) {
    rezultat.textContent = "Unesi oba broja.";
    return;
  }

  rezultat.textContent = operacija === "saberi"
    ? `${prviBroj} + ${drugiBroj} = ${prviBroj + drugiBroj}`
    : `${prviBroj} - ${drugiBroj} = ${prviBroj - drugiBroj}`;
}

document.querySelector("#saberi-dugme").addEventListener("click", function () {
  izracunaj("saberi");
});
document.querySelector("#oduzmi-dugme").addEventListener("click", function () {
  izracunaj("oduzmi");
});

// 4
const zamisljeniBroj = Math.floor(Math.random() * 10) + 1;
document.querySelector("#pogodi-dugme").addEventListener("click", function () {
  const pokusaj = parseInt(document.querySelector("#pogadjanje").value, 10);
  const poruka = document.querySelector("#pogodi-rezultat");

  if (Number.isNaN(pokusaj) || pokusaj < 1 || pokusaj > 10) {
    poruka.textContent = "Unesi cijeli broj od 1 do 10.";
  } else if (pokusaj < zamisljeniBroj) {
    poruka.textContent = "Veći je! Pokušaj ponovo.";
  } else if (pokusaj > zamisljeniBroj) {
    poruka.textContent = "Manji je! Pokušaj ponovo.";
  } else {
    poruka.textContent = "Pogodio/la si!";
  }
});

// 5
document.querySelector("#pozdrav-dugme").addEventListener("click", function () {
  const sat = new Date().getHours();
  let pozdrav;

  if (sat < 12) {
    pozdrav = "Dobro jutro!";
  } else if (sat < 18) {
    pozdrav = "Dobar dan!";
  } else {
    pozdrav = "Dobro veče!";
  }

  document.querySelector("#pozdrav-rezultat").textContent = `${pozdrav} (sada je ${sat}:00 ili kasnije).`;
});

// 6
const listeVremena = [
  document.querySelector("#vrijeme-prvo"),
  document.querySelector("#vrijeme-drugo"),
  document.querySelector("#vrijeme-trece")
];
const posljednjiIzbor = ["08:00", "09:00", "10:00"];
const ponudjenaVremena = ["08:00", "09:00", "10:00", "11:00", "12:00"];

listeVremena.forEach(function (lista, indeks) {
  ponudjenaVremena.forEach(function (vrijeme) {
    const opcija = document.createElement("option");
    opcija.value = vrijeme;
    opcija.textContent = vrijeme;
    lista.appendChild(opcija);
  });

  lista.value = posljednjiIzbor[indeks];
  lista.addEventListener("change", function () {
    const izabranoVrijeme = lista.value;
    const sudar = listeVremena.some(function (drugaLista, drugiIndeks) {
      return drugiIndeks !== indeks && drugaLista.value === izabranoVrijeme;
    });

    if (sudar) {
      alert(`Vrijeme ${izabranoVrijeme} je već zauzeto. Izaberi drugi termin.`);
      lista.value = posljednjiIzbor[indeks];
    } else {
      posljednjiIzbor[indeks] = izabranoVrijeme;
    }
  });
});
