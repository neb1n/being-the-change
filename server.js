const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.get("/sdgs", (req, res) => {
  res.json(JSON.parse(fs.readFileSync("data/sdgs.json", "utf8")));
});

app.get("/team", (req, res) => {
  res.json(JSON.parse(fs.readFileSync("data/team.json", "utf8")));
});

app.post("/signup", (req, res) => {
  const { firstName, lastName, email, comments } = req.body;

  if (!firstName || !lastName || !email || !comments) {
    return res.status(400).json({ message: "Please fill in all fields." });
  }

  let signups = [];
  if (fs.existsSync("data/signups.json")) {
    signups = JSON.parse(fs.readFileSync("data/signups.json", "utf8"));
  }

  signups.push(req.body);
  fs.writeFileSync("data/signups.json", JSON.stringify(signups, null, 2));

  res.json({ success: true, message: `Thanks ${firstName}, you are signed up.` });
});

app.listen(3000, () => console.log("Running at http://localhost:3000"));