import express from "express";
const router = express.Router();

export const pizze = [
  { id: 1, naziv: "Margherita", cijena: 6.5 },
  { id: 2, naziv: "Capricciosa", cijena: 8.0 },
  { id: 3, naziv: "Quattro formaggi", cijena: 10.0 },
  { id: 4, naziv: "Šunka sir", cijena: 7.0 },
  { id: 5, naziv: "Vegetariana", cijena: 9.0 },
];

router.get("/", (req, res) => {
  res.json(pizze);
});

router.get("/:id", (req, res) => {
  const id = req.params.id;

  const pizza = pizze.find((p) => p.id === Number(id));
  if (isNaN(id)) {
    res.status(404).json({
      message: "Poslali ste id parmetar koji nije broj.",
    });
  }
  if (pizza) {
    return res.status(200).json(pizza);
  } else {
    res.status(404).json({
      message: "Pizza nije pronađena.",
    });
  }
});

router.put("/:id", (req, res) => {
  const id_pizza = req.params.id;
  const nova_pizza = req.body;

  nova_pizza.id = id_pizza;
  const index = pizze.findIndex((pizza) => pizza.id == id_pizza);

  if (index !== -1) {
    pizze[index] = nova_pizza;
    return res.status(200).json(pizze[index]);
  } else {
    res.json({ message: "Pizza s traženim ID-em ne postoji." });
  }
});

router.patch("/:id", (req, res) => {
  const id_pizza = req.params.id;
  const nova_pizza = req.body;
  const index = pizze.findIndex((pizza) => pizza.id == id_pizza);
  if (index !== -1) {
    for (const key in nova_pizza) {
      pizze[index][key] = nova_pizza[key];
    }

    res.json(pizze[index]);
  } else {
    res.json({ message: "Pizza s traženim ID-em ne postoji." });
  }
});

router.delete("/:id", (req, res) => {
  const id_pizza = req.params.id;
  const index = pizze.findIndex((pizza) => pizza.id == id_pizza);
  if (index !== -1) {
    pizze.splice(index, 1);
    res.json({ message: "Pizza uspješno obrisana." });
  } else {
    res.json({ message: "Pizza s traženim ID-em ne postoji." });
  }
});

export default router;
