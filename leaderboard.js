import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  discordId: String,
  username: String,
  region: String,
  tier: Number,
});
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default async function handler(req, res) {
  await mongoose.connect(process.env.MONGO_URI);

  if (req.method === "GET") {
    const users = await User.find().sort({ tier: 1 });
    return res.json(users);
  }
  if (req.method === "POST") {
    const { discordId, username, tier, region } = req.body;
    await User.findOneAndUpdate(
      { discordId },
      { username, tier, region },
      { upsert: true }
    );
    return res.json({ success: true });
  }
}