const express = require('express');

const app = express();

app.use((req, res, next) => {
  console.log("Requête reçu !");
  next();
})

app.use((req, res, next) => {
  res.status(201);
  next();
})

app.use((req, res, next) => {
   res.json({message: "Votre réponse à bien été reçu !"})
   next();
})

app.use((req, res) => {
    console.log("Réponse a été envoyée avec succès!")
})

module.exports = app;