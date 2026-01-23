//IMPORT PACKAGE
const express = require("express");
const fileSystem = require("fs");

let app = express();
//reading the file
let jsonData = fileSystem.readFileSync("./data/movies.json");
//convert JSON Data as javascript object
let movies = JSON.parse(jsonData);

//Middleware
app.use(express.json());

//GET - api/v1/movies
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

//POST - api/v1/movies
app.post("/api/v1/movies", (req, res) => {
  //Generate id for JSON File
  const newId = movies[movies.length - 1].id + 1;
  //Submit Data into JSON File
  const newMovie = Object.assign({ id: newId }, req.body);
  //push data into Array
  movies.push(newMovie);
  //convert javascript object as JSON Data
  fileSystem.writeFile("./data/movies.json", JSON.stringify(movies), (err) => {
    res.status(201).json({
      status: "success",
      data: {
        movie: newMovie,
      },
    });
  });
});

//CREATE A SERVER
const port = 3000;
app.listen(port, () => {
  console.log("server has started...");
});
