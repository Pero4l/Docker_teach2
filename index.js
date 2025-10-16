const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Docker and Node.js! version 1");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`App running on http://localhost:${PORT}`);
});
