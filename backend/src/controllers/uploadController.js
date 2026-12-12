const supabase = require("../config/supabase");

// Upload file ke Supabase Storage
const uploadFile = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { folderPath = "" } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File belum dipilih",
      });
    }

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "image/jpeg",
      "image/jpg",
    ];

    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Format file tidak didukung",
      });
    }

    const filePath = folderPath
      ? `${folderPath}/${req.file.originalname}`
      : req.file.originalname;

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (error) throw error;

    res.status(201).json({
      success: true,
      message: "File berhasil diunggah",
      data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { uploadFile };
