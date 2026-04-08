const express = require("express");
const router = express.Router();
const Offer = require("../models/Offer");

router.post("/offers/publish", async (req, res) => {
  try {
    const { title, description, price, condition, brand, size, color, owner } =
      req.body;

    if (!title || !price) {
      return res
        .status(400)
        .json({ message: "Titre et prix sont obligatoires" });
    }

    const newOffer = new Offer({
      title,
      description,
      price,
      condition,
      brand,
      size,
      color,
      owner,
    });

    await newOffer.save();
    res.status(201).json(newOffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/offers/myoffers/:userId", async (req, res) => {
  try {
    const offers = await Offer.find({ owner: req.params.userId });
    res.status(200).json(offers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
