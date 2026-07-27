import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

// User Registration Trigger
export const onUserCreated = functions.auth.user().onCreate(async (user) => {
  const { uid, email, displayName, photoURL } = user;
  const userDoc = {
    uid,
    email: email || "",
    displayName: displayName || "Max Fire Listener",
    photoURL: photoURL || "",
    role: "Standard User",
    country: "US",
    language: "en",
    subscription: "free",
    favoritesCount: 0,
    followers: 0,
    following: 0,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    lastLogin: admin.firestore.FieldValue.serverTimestamp()
  };

  await admin.firestore().collection("users").doc(uid).set(userDoc, { merge: true });
});

// Increment Song Play Count
export const incrementPlayCount = functions.https.onCall(async (data, context) => {
  const { songId } = data;
  if (!songId) {
    throw new functions.https.HttpsError("invalid-argument", "songId is required");
  }

  const songRef = admin.firestore().collection("songs").doc(songId);
  await songRef.update({
    playCount: admin.firestore.FieldValue.increment(1)
  });

  return { success: true };
});

// DMCA / Copyright Report Takedown Notification
export const submitCopyrightReport = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "Authentication required to submit report");
  }

  const { targetType, targetId, reason, contactEmail } = data;
  if (!targetType || !targetId || !reason) {
    throw new functions.https.HttpsError("invalid-argument", "Missing required report details");
  }

  const reportRef = await admin.firestore().collection("reports").add({
    reportId: Date.now().toString(),
    reporterId: context.auth.uid,
    contactEmail: contactEmail || context.auth.token.email || "",
    targetType,
    targetId,
    reason,
    status: "pending",
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  });

  return { success: true, reportId: reportRef.id };
});

// Send FCM Push Notification
export const sendFCMNotification = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "Admin auth required");
  }

  const { title, body, topic } = data;
  const message = {
    notification: { title, body },
    topic: topic || "all_listeners"
  };

  await admin.messaging().send(message);
  return { success: true };
});
