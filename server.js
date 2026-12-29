const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const readJson = (file) => JSON.parse(fs.readFileSync(file));
const sendData = (file, res) => res.json(readJson(`data/${file}.json`));

app.get("/sdgs", (req, res) => {
  res.json(JSON.parse(fs.readFileSync("data/sdgs.json")));
});

app.get("/team", (req, res) => {
  res.json(JSON.parse(fs.readFileSync("data/team.json")));
});

app.post("/signup", (req, res) => {
  if (!req.body.firstName || !req.body.lastName || !req.body.email || !req.body.comments) {
    return res.status(400).json({ message: "All fields are required." });
  }

  let signups = [];
  if (fs.existsSync("data/signups.json")) {
    signups = JSON.parse(fs.readFileSync("data/signups.json"));
  }

  signups.push(req.body);
  fs.writeFileSync("data/signups.json", JSON.stringify(signups));

  res.json({ success: true, message: "Thanks " + req.body.firstName + ", you are signed up." });
});

app.listen(3000, () => console.log("Running at http://localhost:3000"));