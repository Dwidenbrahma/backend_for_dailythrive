const { db } = require("../config/firebase");

// Save/update the driver device FCM token in user_infos/{driverId}
async function upsertDriverFcmToken(driverId, fcmToken) {
  const ref = db.collection("user_infos").doc(driverId);
  await ref.set({ fcmToken }, { merge: true });
  return { driverId, fcmToken };
}

async function getDriverTokenById(driverId) {
  const snap = await db.collection("user_infos").doc(driverId).get();
  if (!snap.exists) return null;
  return snap.data().fcmToken || null;
}

module.exports = { upsertDriverFcmToken, getDriverTokenById };
