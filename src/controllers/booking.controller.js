const { createBookingAndNotify } = require("../services/booking.service");

async function create(req, res) {
  try {
    const result = await createBookingAndNotify(req.body);
    res.json({ success: true, ...result });
  } catch (e) {
    res.status(500).json({ success: false, error: e.message });
  }
}

module.exports = { create };
