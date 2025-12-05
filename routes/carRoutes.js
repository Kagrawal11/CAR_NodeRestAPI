const express = require("express");
const Car = require("../models/car.js");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const car = new Car({
            carId: req.body.carId,
            brand: req.body.brand,
            price: req.body.price
        });
        const result = await car.save();
        res.send(result);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/", async (req, res) => {
    try {
        const cars = await Car.find();
        res.send(cars);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const car = await Car.findOne({ carId: id });
        res.send(car);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.put("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await Car.findOneAndUpdate(
            { carId: id },
            req.body,
            { new: true }
        );
        res.send(result);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await Car.findOneAndDelete({ carId: id });
        res.send(result);
    } catch (error) {
        res.status(500).send(error);
    }
});

module.exports = router;
