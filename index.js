import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.listen(PORT, () => {
  console.log(`Express poslužitelj na : ${PORT} `);
});

const pizze = [
  { id: 1, naziv: "Margherita", cijena: 6.5 },
  { id: 2, naziv: "Capricciosa", cijena: 8.0 },
  { id: 3, naziv: "Quattro formaggi", cijena: 10.0 },
  { id: 4, naziv: "Šunka sir", cijena: 7.0 },
  { id: 5, naziv: "Vegetariana", cijena: 9.0 },
];

app.get("/pizze", (req, res) => {
  res.json(pizze);
});

app.get("/pizze/:id", (req, res) => {
  const id = req.params.id;

  const pizza = pizze.find((p) => p.id === Number(id));
  if (isNaN(id)) {
    res.json({
      message: "Poslali ste id parmetar koji nije broj.",
    });
  }
  if (pizza) {
    res.json(pizza);
  } else {
    res.status(404).json({
      message: "Pizza nije pronađena.",
    });
  }
});
let narudzbe = [];

app.post("/naruci", (req, res) => {
  const narudzbaArray = req.body;

  if (!Array.isArray(narudzbaArray)) {
    return res.send("Traži se polje objekta.");
  }

  for (const narudzba of narudzbaArray) {
    const kljucevi = Object.keys(narudzba);
    if (
      !(
        kljucevi.includes("pizza") &&
        kljucevi.includes("velicina") &&
        kljucevi.includes("kolicina") &&
        kljucevi.includes("prezime") &&
        kljucevi.includes("adresa") &&
        kljucevi.includes("broj_telefona")
      )
    ) {
      return res.send("Niste poslali sve potrebne podatke");
    }

    const pizzaExists = pizze.some((pizza) => pizza.naziv === narudzba.pizza);
    if (!pizzaExists) {
      return res.send(`${narudzba.pizza} nije na meniju.`);
    }
  }
  narudzbe.push(narudzbaArray);

  const narucenePizze = narudzbaArray.map((n) => n.pizza).join(",");

  const punaCijena = narudzbaArray.reduce((acc, curr) => {
    const pizza = pizze.find((p) => p.naziv === curr.pizza);
    return acc + pizza.cijena * curr.kolicina;
  }, 0);

  console.log("Zaprimljene narudžbe: ", narudzbaArray);
  res.json({
    message: `Narudžba za vaše pizze ${narucenePizze} je uspješno zaprimljena. Na adresu: ${narudzbaArray[0].adresa}, prezime: ${narudzbaArray[0].prezime}. Cijena: ${punaCijena}`,
  });
});
