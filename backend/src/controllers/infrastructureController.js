import Infrastructure from "../models/Infrastructure.js";

// Get latest infrastructure snapshot
export const getOverview = async (req, res) => {
  try {
    const data = await Infrastructure.findOne().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Create a new snapshot
export const createSnapshot = async (req, res) => {
  try {
    const snapshot = new Infrastructure(req.body);
    await snapshot.save();
    res.status(201).json(snapshot);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

