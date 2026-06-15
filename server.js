const express = require("express");

const app = express();

app.get("/users/get", (req, res) => {
  res.status(200).json({
    id: 1,
    name: "John Doe",
    email: "john@example.com"
  });
});

app.get("/users/list", (req, res) => {
  res.status(200).json([
    {
      id: 1,
      name: "Anas Navsari",
      email: "anasnavsari04@gmail.com"
    },
    {
      id: 2,
      name: "Tasir",
      email: "tasir03@gmail.com"
    },
    {
      id: 3,
      name: "Gufran",
      email: "gugran3@gmail.com"
    }
  ]);
});

app.use((req, res) => {
  res.status(404).json({
    error: "404 Not Found"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});