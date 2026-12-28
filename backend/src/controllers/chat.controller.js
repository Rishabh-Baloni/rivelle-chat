import User from "../models/User.js";
import {
  generateStreamToken,
  streamApiKey,
  upsertStreamUsers,
} from "../lib/stream.js";

export async function getStreamToken(req, res) {
  try {
    const users = [req.user];

    const {friendId} = req.query;
    if (friendId) {
      const friend = await User.findById(friendId);
      if (!friend) return res.status(404).json({message: "User not found"});
      users.push(friend);
    }

    // Stream won't open a chat with someone it doesn't know yet, and accounts
    // made while Stream was failing are missing there
    await upsertStreamUsers(users);

    res
      .status(200)
      .json({token: generateStreamToken(req.user.id), apiKey: streamApiKey});
  } catch (error) {
    console.log("Error in getStreamToken controller:", error.message);
    res.status(502).json({message: "The chat service is not available"});
  }
}
