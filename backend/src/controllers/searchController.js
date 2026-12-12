const supabase = require("../config/supabase");

// Mengambil semua file dari bucket, termasuk subfolder
const collectAllFiles = async (storage, folderPath = "") => {
  const limit = 100;
  let offset = 0;
  let allItems = [];

  // Mengambil seluruh item dengan pagination
  while (true) {
    const { data, error } = await storage.list(folderPath, {
      limit,
      offset,
      sortBy: {
        column: "name",
        order: "asc",
      },
    });

    if (error) throw error;

    allItems = allItems.concat(data);

    if (data.length < limit) break;

    offset += limit;
  }

  let files = [];

  for (const item of allItems) {
    const itemPath = folderPath ? `${folderPath}/${item.name}` : item.name;

    // Folder di Supabase memiliki id null
    if (item.id === null) {
      const nestedFiles = await collectAllFiles(storage, itemPath);
      files = files.concat(nestedFiles);
    } else if (item.name !== ".keep") {
      files.push({
        name: item.name,
        path: itemPath,
        size: item.metadata?.size || 0,
        mimetype: item.metadata?.mimetype || null,
        created_at: item.created_at,
        updated_at: item.updated_at,
      });
    }
  }

  return files;
};

// GET: Mencari file berdasarkan nama di seluruh bucket
const searchFiles = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { keyword } = req.query;

    if (!keyword || !keyword.trim()) {
      return res.status(400).json({
        success: false,
        message: "Keyword pencarian wajib diisi",
      });
    }

    const storage = supabase.storage.from(bucket);

    const allFiles = await collectAllFiles(storage);

    const searchKeyword = keyword.trim().toLowerCase();

    const results = allFiles.filter((file) =>
      file.name.toLowerCase().includes(searchKeyword),
    );

    res.status(200).json({
      success: true,
      message: "Pencarian file berhasil",
      keyword,
      total: results.length,
      data: results,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  searchFiles,
};
