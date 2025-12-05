const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const connectDB = require("./config/db");
const carRoutes = require("./routes/carRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(`
        <h2>Car REST API Running ✔</h2>
        <p>Try these API routes in Postman:</p>
        <ul>
            <li>POST   /api/car</li>
            <li>GET    /api/car</li>
            <li>GET    /api/car/:id</li>
            <li>PUT    /api/car/:id</li>
            <li>DELETE /api/car/:id</li>
        </ul>
    `);
});

app.use("/api/car", carRoutes);
connectDB();
const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server running at http://127.0.0.1:" + PORT);
});
