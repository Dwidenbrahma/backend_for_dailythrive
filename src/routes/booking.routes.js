const router = require("express").Router();
const { create } = require("../controllers/booking.controller");

router.post("/", create);

module.exports = router;
