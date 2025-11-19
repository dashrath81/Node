const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

let student = [
  { id: "1", name: "Gopal" },
  { id: "2", name: "Sunil" },
  { id: "3", name: "Raj" }
];

app.get("/", (req, res) => {
  res.render("Home", { student });
});

app.post("/insertdata", (req, res) => {
  const { id, name } = req.body;
  student.push({ id, name });
  res.redirect("/");
});

app.get("/delete", (req, res) => {
  const { id } = req.query;
  student = student.filter(el => el.id !== id);
  res.redirect("/");
});

app.get("/edit", (req, res) => {
  const { id } = req.query;
  const editdata = student.find(el => el.id === id);
  res.render("Edit", { editdata });
});

app.post("/editData", (req, res) => {
  const { id, name } = req.body;
  const index = student.findIndex(el => el.id === id);
  if (index !== -1) {
    student[index].name = name;
  }
  res.redirect("/");
});

app.listen(7000, () => {
  console.log("Server running on http://localhost:7000");
});
