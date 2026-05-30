const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const authRoutes =
  require("./routes/authRoutes");

const noteRoutes =
  require("./routes/noteRoutes");

const app = express();

app.use(cors());

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {

    console.log(
      "MongoDB Connected"
    );

    app.listen(5000, () => {

      console.log(
        "Server Running"
      );
    });

  })
  .catch((err) => {

    console.log(err);
  });

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/notes",
  noteRoutes
);