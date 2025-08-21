require("dotenv").config();
const express = require("express");
const cors = require("cors");

const driverRoutes = require("./src/routes/driver.routes");
const bookingRoutes = require("./src/routes/booking.routes");

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api/driver", driverRoutes);
app.use("/api/bookings", bookingRoutes);

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`API running on :${port}`));
