import express from "express";
import pizzaRouter from "./routes/pizze.js";
import narudzbeRouter from "./routes/narudzbe.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/pizze", pizzaRouter);
app.use("/narudzbe", narudzbeRouter);

app.listen(PORT, () => {
  console.log(`Express poslužitelj na : ${PORT} `);
});
