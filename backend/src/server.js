const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bucketRoutes = require("./routes/bucketRoutes");
const folderRoutes = require("./routes/folderRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const fileRoutes = require("./routes/fileRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Route utama
app.get("/", (req, res) => {
  res.json({
    message: "EduCloud Storage API is running!",
  });
});

// API routes
app.use("/api/buckets", bucketRoutes);
app.use("/api/folders", folderRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/files", fileRoutes);

// Menjalankan server secara lokal
if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export aplikasi untuk Vercel
module.exports = app;
