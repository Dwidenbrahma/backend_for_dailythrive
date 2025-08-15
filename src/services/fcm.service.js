const { admin } = require("../config/firebase");

async function sendNotificationToToken(token, { title, body, data = {} }) {
  const message = {
    token,
    notification: { title, body },
    data, // custom key/values (strings only)
    android: {
      priority: "high",
      notification: { sound: "default", channelId: "booking_channel" },
    },
    apns: { payload: { aps: { sound: "default" } } },
  };

  return admin.messaging().send(message);
}

module.exports = { sendNotificationToToken };
