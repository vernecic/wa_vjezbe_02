import express from "express";
const router = express.Router();

import { pizze } from "./pizze.js";

let narudzbe = [];

router.post("/", (req, res) => {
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
      return res.status(404).send(`${narudzba.pizza} nije na meniju.`);
    }
  }

  narudzbe.push(narudzbaArray);

  const narucenePizze = narudzbaArray.map((n) => n.pizza).join(",");
  const punaCijena = narudzbaArray.reduce((acc, curr) => {
    const pizza = pizze.find((p) => p.naziv === curr.pizza);
    return acc + pizza.cijena * curr.kolicina;
  }, 0);

  res.json({
    message: `Narudžba za vaše pizze ${narucenePizze} je uspješno zaprimljena. Adresa: ${narudzbaArray[0].adresa}, prezime: ${narudzbaArray[0].prezime}. Cijena: ${punaCijena}`,
  });
});

export default router;
