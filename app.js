//IMPORT PACKAGE
const express = require("express");

let app = express();

//ROUTE
app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello, world", status: 200 });
});

//CREATE A SERVER
const port = 3000;
app.listen(port, () => {
  console.log("server has started...");
});
