//IMPORT PACKAGE
const express = require("express");
const fileSystem = require("fs");

let app = express();
//reading the file
let jsonData = fileSystem.readFileSync("./data/movies.json");
//convert JSON Data as javascript object
let movies = JSON.parse(jsonData);

//GET - api/movies
app.get("/api/v1/movies", (req, res) => {
  //Sending response as JsetJson Formate
  res.status(200).json({
    status: "success",
    count: movies.length,
    data: {
      movies: movies,
    },
  });
});

//CREATE A SERVER
const port = 3000;
app.listen(port, () => {
  console.log("server has started...");
});
