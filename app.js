const express = require("express");
const sturl = require("./Router/router");
require("./db/mongoose");
const app = express();
const Port = process.env.PORT || 3000;
app.use(express.json());
app.use(sturl);
app.listen(Port, () => {
  console.log("it is ruuuuuuuuuuuuuuuuuuuuuuuuun");
});