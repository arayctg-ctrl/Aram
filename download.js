const express = require("express");
const router = express.Router();

router.get("/download", async (req, res) => {
  const videoUrl = req.query.url;

  if (!videoUrl || !/^https?:\/\//i.test(videoUrl)) {
    return res.status(400).json({
      error: "Invalid video URL"
    });
  }

  res.status(501).json({
    error: "Direct MP4 download is not available yet. Use an authorized video file URL."
  });
});

module.exports = router;
