const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: __dirname + "/.env" });

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Database connected"))
  .catch((err) => console.log(err));

const storySchema = new mongoose.Schema({
  title: String,
  author: String,
  text: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Story = mongoose.model("Story", storySchema);

app.get("/stories", async (req, res) => {
  const stories = await Story.find().sort({ createdAt: -1 });
  res.json(stories);
});

app.post("/stories", async (req, res) => {
  const { title, author, text } = req.body;

  if (!title || !author || !text) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const newStory = new Story({
    title,
    author,
    text
  });

  await newStory.save();

  res.json(newStory);
});

app.delete("/stories/:id", async (req, res) => {
  await Story.findByIdAndDelete(req.params.id);

  res.json({
    message: "Story deleted"
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});