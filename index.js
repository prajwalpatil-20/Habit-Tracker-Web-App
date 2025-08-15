const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

// Sample habit data
let habits = [
  { name: "Morning Yoga", streak: 0 },
  { name: "Drink 2L Water", streak: 0 },
];

// Home route
app.get("/", (req, res) => {
  res.render("index", { habits });
});

// Add habit
app.post("/add", (req, res) => {
  const habitName = req.body.habit.trim();
  if (habitName) {
    habits.push({ name: habitName, streak: 0 });
  }
  res.redirect("/");
});

// Increase streak
app.post("/complete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (habits[id]) {
    habits[id].streak++;
  }
  res.redirect("/");
});

// Delete habit
app.post("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  habits.splice(id, 1);
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
