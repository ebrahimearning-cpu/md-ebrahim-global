
/**
 * MD Ebrahim Global — Firebase Cloud Functions
 * Region: Singapore (asia-southeast1)
 * Runtime: Node.js 22
 *
 * Secure Admin Backend Foundation
 */

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

initializeApp();

const REGION = "asia-southeast1";

// Verified Admin UID from Firebase Authentication
const ADMIN_UID = "G6elz0gAzvbqOpcH8JECMxacnl83";

/**
 * One-time Admin Setup
 * Only the verified Admin account can assign Admin permission.
 */
exports.setInitialAdmin = onCall(
  {
    region: REGION,
    enforceAppCheck: false
  },
  async (request) => {
    if (!request.auth || request.auth.uid !== ADMIN_UID) {
      throw new HttpsError(
        "permission-denied",
        "Only the designated administrator account can perform this action."
      );
    }

    const auth = getAuth();
    const user = await auth.getUser(ADMIN_UID);
    const existingClaims = user.customClaims || {};

    if (existingClaims.admin === true) {
      return {
        success: true,
        alreadyAdmin: true,
        message: "Administrator permission is already enabled."
      };
    }

    await auth.setCustomUserClaims(ADMIN_UID, {
      ...existingClaims,
      admin: true
    });

    return {
      success: true,
      alreadyAdmin: false,
      message:
        "Administrator permission assigned. Sign out and sign in again to refresh the token."
    };
  }
);

/**
 * Check the signed-in user's role.
 */
exports.getMyRole = onCall(
  {
    region: REGION,
    enforceAppCheck: false
  },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError(
        "unauthenticated",
        "Please sign in first."
      );
    }

    return {
      uid: request.auth.uid,
      role: request.auth.token.admin === true ? "admin" : "member",
      authenticated: true
    };
  }
);

/**
 * Admin-only Health Check
 */
exports.adminHealthCheck = onCall(
  {
    region: REGION,
    enforceAppCheck: false
  },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError(
        "unauthenticated",
        "Please sign in first."
      );
    }

    if (request.auth.token.admin !== true) {
      throw new HttpsError(
        "permission-denied",
        "Administrator permission is required."
      );
    }

    return {
      ok: true,
      service: "MD Ebrahim Global backend",
      message: "Admin permission verified."
    };
  }
);
