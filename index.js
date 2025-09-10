import express from "express";
const app = express();
// use middleware
app.set("view engine", "ejs");
// identify the html folder to ejs
// app.set('views','path')
app.listen(5000, () => {
  console.log("Sever is running on the port : 5000");
});

app.get("/", (req, res) => {
  res.send("<h1>Home Page ❤️</h1>");
});
app.get("/about", (req, res) => {
  let items = ["Apple","Orange", "Mango", "Cherry"];
  res.render("profile", {
    title: "Profile Page",
    message: "Welcome EJS!",
    items,
  });
});
