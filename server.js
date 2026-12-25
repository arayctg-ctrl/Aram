
const express = require("express");
const path = require("path");
const downloadRouter = require("./download");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/lookup", async (req, res) => {
  const videoUrl = req.query.url;

  if (!videoUrl || !/^https?:\/\/(www\.)?(tiktok\.com|vm\.tiktok\.com|vt\.tiktok\.com)\//i.test(videoUrl)) {
    return res.status(400).json({ error: "Invalid TikTok link" });
  }

  try {
    const response = await fetch(
      "https://www.tiktok.com/oembed?url=" + encodeURIComponent(videoUrl)
    );

    if (!response.ok) {
      return res.status(400).json({ error: "Video preview unavailable" });
    }

    const data = await response.json();

    res.json({
      title: data.title || "TikTok video",
      author: data.author_name || "",
      thumbnail: data.thumbnail_url || "",
      videoUrl
    });
  } catch (error) {
    res.status(500).json({ error: "Could not load video preview" });
  }
});

app.use("/api", downloadRouter);

app.listen(PORT, () => {
  console.log(`TikSave running on port ${PORT}`);
});
