import mongoose from "mongoose";

const RETRY_DELAY = 30 * 1000;

let firstAttempt = Promise.resolve();

const tryConnect = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Never exit here: on Render that becomes an endless restart loop and no page loads at all
    console.log(
      `Error in connecting to MongoDB (retrying in ${RETRY_DELAY / 1000}s):`,
      error.message
    );
    setTimeout(tryConnect, RETRY_DELAY);
  }
};

export const connectDB = () => {
  firstAttempt = tryConnect();
  return firstAttempt;
};

// Waits for the first connection attempt, so a cold start doesn't look like an outage
const waitForDB = async () => {
  if (mongoose.connection.readyState !== 1) await firstAttempt;
  return mongoose.connection.readyState === 1;
};

// Answer clearly while the database is down, instead of hanging
export const requireDB = async (req, res, next) => {
  if (await waitForDB()) return next();
  res
    .status(503)
    .json({message: "Database is unavailable, please try again later"});
};

// Does a real read, so Atlas sees the free cluster being used and doesn't pause it
export const checkDB = async () => {
  if (!(await waitForDB())) return false;
  try {
    await mongoose.connection.db
      .collection("users")
      .findOne({}, {projection: {_id: 1}});
    return true;
  } catch (error) {
    console.log("Database check failed:", error.message);
    return false;
  }
};
