const supabase = require("../config/supabase");

// GET: Menampilkan daftar file dalam bucket/folder
const getFiles = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { path = "" } = req.query;

    const { data, error } = await supabase.storage.from(bucket).list(path, {
      limit: 100,
      sortBy: { column: "name", order: "asc" },
    });

    if (error) throw error;

    // Hanya mengambil file, bukan folder
    const files = data.filter((item) => item.id !== null);

    res.status(200).json({
      success: true,
      data: files,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// POST: Membuat signed URL untuk melihat/mengunduh file
const getFileUrl = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { filePath, download = false } = req.body;

    if (
      typeof filePath !== "string" ||
      !filePath.trim() ||
      filePath.startsWith("/") ||
      filePath.split("/").some((part) => !part || part === "." || part === "..")
    ) {
      return res.status(400).json({
        success: false,
        message: "Path file tidak valid",
      });
    }

    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(filePath, 3600, {
        download: download ? true : false,
      });

    if (error) throw error;

    res.status(200).json({
      success: true,
      message: "Signed URL berhasil dibuat",
      data: {
        signedUrl: data.signedUrl,
        expiresIn: 3600,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE: Menghapus file
const deleteFile = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { filePath } = req.body;

    if (
      typeof filePath !== "string" ||
      !filePath.trim() ||
      filePath.startsWith("/") ||
      filePath.split("/").some((part) => !part || part === "." || part === "..")
    ) {
      return res.status(400).json({
        success: false,
        message: "Path file tidak valid",
      });
    }

    const { error } = await supabase.storage.from(bucket).remove([filePath]);

    if (error) throw error;

    res.status(200).json({
      success: true,
      message: "File berhasil dihapus",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getFiles,
  getFileUrl,
  deleteFile,
};
