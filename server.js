const express = require("express");
const app = express();
const PORT = 3000;

const employees = [
  { id: 1, name: "Nigar", position: "Developer" },
  { id: 2, name: "Aytac", position: "Tester" },
  { id: 3, name: "Fidan", position: "Manager" }
];

app.get("/employees", (req, res) => {
  res.json(employees);
});

app.listen(PORT, () => {
  console.log(`Server isleyir: http://localhost:${PORT}`);
});
