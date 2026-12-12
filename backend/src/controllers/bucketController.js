const supabase = require("../config/supabase");

// GET: Menampilkan semua bucket
const getBuckets = async (req, res) => {
  try {
    const { data, error } = await supabase.storage.listBuckets();

    if (error) throw error;

    res.status(200).json({
      success: true,
      message: "Buckets retrieved successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST: Membuat bucket baru
const createBucket = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Bucket name is required",
      });
    }

    // Validasi nama bucket
    const bucketName = name.trim().toLowerCase();

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(bucketName)) {
      return res.status(400).json({
        success: false,
        message:
          "Bucket name must contain lowercase letters, numbers, and hyphens",
      });
    }

    const { data, error } = await supabase.storage.createBucket(bucketName, {
      public: false,
    });

    if (error) throw error;

    res.status(201).json({
      success: true,
      message: "Bucket created successfully",
      data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE: Menghapus bucket beserta seluruh isinya
const deleteBucket = async (req, res) => {
  try {
    const { name } = req.params;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Bucket name is required",
      });
    }

    // Ambil seluruh file dan folder secara rekursif
    const getAllFiles = async (path = "") => {
      const { data, error } = await supabase.storage
        .from(name)
        .list(path, { limit: 1000 });

      if (error) throw error;

      let files = [];

      for (const item of data) {
        const itemPath = path ? `${path}/${item.name}` : item.name;

        // Folder biasanya memiliki id null
        if (!item.id) {
          const nestedFiles = await getAllFiles(itemPath);
          files = [...files, ...nestedFiles];
        } else {
          files.push(itemPath);
        }
      }

      return files;
    };

    const files = await getAllFiles();

    // Hapus seluruh file jika ada
    if (files.length > 0) {
      const { error: removeError } = await supabase.storage
        .from(name)
        .remove(files);

      if (removeError) throw removeError;
    }

    // Hapus bucket
    const { error } = await supabase.storage.deleteBucket(name);

    if (error) throw error;

    res.status(200).json({
      success: true,
      message: `Bucket ${name} beserta seluruh isinya berhasil dihapus.`,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getBuckets,
  createBucket,
  deleteBucket,
};
