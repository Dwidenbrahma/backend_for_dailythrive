const router = require("express").Router();
const { saveToken } = require("../controllers/driver.controller");

router.post("/token", saveToken);

module.exports = router;
