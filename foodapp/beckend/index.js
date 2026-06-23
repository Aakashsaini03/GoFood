const express = require("express");
const app = express();
const mongoDB = require("./db");

mongoDB();

app.use(express.json());

app.use("/api", require("./Routes/CreatUser"));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(5000, () => {
  console.log("server is runing at port 5000");
});