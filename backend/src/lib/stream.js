import {StreamChat} from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STEAM_API_KEY;
const apiSecret = process.env.STEAM_API_SECRET;

if (!apiKey || !apiSecret) {
  console.error("Stream API key or Secret is missing");
}

const streamClient = StreamChat.getInstance(apiKey, apiSecret);

// The browser uses the same key as the server, so the two can never be different
export const streamApiKey = apiKey;

// Set by Render. Stream needs full picture addresses, not just "/avatars/7.svg"
const SITE_URL = process.env.RENDER_EXTERNAL_URL || "";

const toStreamUser = user => {
  const oldAvatar = user.profilePic?.match(
    /^https?:\/\/avatar\.iran\.liara\.run\/public\/(\d+)/
  );
  const image = oldAvatar ? `/avatars/${oldAvatar[1]}.svg` : user.profilePic;
  return {
    id: user._id.toString(),
    name: user.fullName,
    image: image?.startsWith("/") ? SITE_URL + image : image || "",
  };
};

// Throws if Stream refuses, so the caller can report it
export const upsertStreamUsers = users =>
  streamClient.upsertUsers(users.map(toStreamUser));

export const generateStreamToken = userId =>
  streamClient.createToken(userId.toString());

let lastCheck = {at: 0, status: ""};

// For /health: "connected", or the reason Stream gives. Remembered for a minute.
export const checkStream = async () => {
  if (Date.now() - lastCheck.at > 60 * 1000) {
    let status = "connected";
    try {
      await streamClient.getAppSettings();
    } catch (error) {
      console.error("Stream check failed:", error.message);
      status = `unavailable: ${error.message.slice(0, 160)}`;
    }
    lastCheck = {at: Date.now(), status};
  }
  return lastCheck.status;
};
