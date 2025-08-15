const { db } = require("../config/firebase");
const { sendNotificationToToken } = require("./fcm.service");
const { getDriverTokenById } = require("./driver.service");

// Create booking in bookings_info and notify driver (by truckId → driverId)
async function createBookingAndNotify({
  farmerId,
  fullName,
  truckId,
  phoneNumber,
  pickupLocation, // { _latitude, _longitude } or GeoPoint from app
  dropLocation,
  loadDescription,
  scheduledDate, // ISO string or millis
}) {
  // 1) Create booking
  const bookingRef = await db.collection("bookings_info").add({
    farmerId,
    fullName,
    truckId,
    phoneNumber,
    pickupLocation,
    dropLocation,
    loadDescription,
    scheduledDate,
    bookingStatus: "requested",
    createdAt: new Date(),
  });

  // 2) truck -> driverId
  const truckDoc = await db.collection("trucks_info").doc(truckId).get();
  if (!truckDoc.exists) throw new Error("Truck not found");

  const { driverId } = truckDoc.data();
  if (!driverId) throw new Error("Truck has no driverId");

  // 3) driver -> fcmToken
  const driverToken = await getDriverTokenById(driverId);
  if (!driverToken) {
    console.warn("Driver FCM token missing");
    return { bookingId: bookingRef.id, notified: false };
  }

  // 4) send push
  const title = "New Booking Request 🚜";
  const body = `Farmer ${fullName} requested your truck`;
  await sendNotificationToToken(driverToken, {
    title,
    body,
    data: {
      bookingId: bookingRef.id,
      truckId,
      farmerId,
      type: "BOOKING_REQUEST",
    },
  });

  return { bookingId: bookingRef.id, notified: true };
}

module.exports = { createBookingAndNotify };
