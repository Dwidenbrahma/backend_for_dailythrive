const { upsertDriverFcmToken } = require("../services/driver.service");

async function saveToken(req, res) {
  try {
    const { driverId, fcmToken } = req.body;
    if (!driverId || !fcmToken) {
      return res.status(400).json({ error: "driverId and fcmToken required" });
    }
    const result = await upsertDriverFcmToken(driverId, fcmToken);
    res.json({ success: true, ...result });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

module.exports = { saveToken };
