const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 3000;

app.use(express.json());

// instruction: setup cors
const corsHandler = cors({
    origin: "*",
    methods: "GET, POST, PUT, DELETE",
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200,
    preflightContinue: true, 
});

app.use(corsHandler);

// instruction: setup MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/vehicle_workshop")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5123, () => {
      console.log("Server running on port 5123");
    });
  })
  .catch();

// instruction: setup routes
const vehicleRoutes = require("./routes/vehicle");
const serviceRoutes = require("./routes/service");
const mechanicRoutes = require("./routes/mechanic");

app.use("/vehicles", vehicleRoutes);
app.use("/services", serviceRoutes);
app.use("/mechanics", mechanicRoutes);

app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
