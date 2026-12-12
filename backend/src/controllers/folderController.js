const supabase = require("../config/supabase");

// Validasi nama folder
const validateFolderName = (name) => {
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    !name.includes("..") &&
    !name.startsWith("/") &&
    !name.endsWith("/") &&
    !name.includes("\\")
  );
};

// Menghitung total ukuran file dalam folder secara rekursif
const calculateFolderSize = async (storage, path) => {
  const { data, error } = await storage.list(path, {
    limit: 1000,
  });

  if (error) throw error;

  let totalSize = 0;

  for (const item of data) {
    const itemPath = `${path}/${item.name}`;

    if (item.id === null) {
      totalSize += await calculateFolderSize(storage, itemPath);
    } else {
      totalSize += Number(item.metadata?.size || 0);
    }
  }

  return totalSize;
};

// GET: Melihat isi folder pada bucket
const getFolders = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { path = "" } = req.query;

    const storage = supabase.storage.from(bucket);

    const { data, error } = await storage.list(path, {
      limit: 1000,
      sortBy: { column: "name", order: "asc" },
    });

    if (error) throw error;

    const folders = await Promise.all(
      data
        .filter((item) => item.id === null)
        .map(async (folder) => {
          const folderPath = path ? `${path}/${folder.name}` : folder.name;

          const size = await calculateFolderSize(storage, folderPath);

          return {
            ...folder,
            size,
          };
        }),
    );

    res.status(200).json({
      success: true,
      data: [...folders, ...data.filter((item) => item.id !== null)],
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// POST: Membuat folder menggunakan file placeholder
const createFolder = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { folderName, parentPath = "" } = req.body;

    if (!validateFolderName(folderName)) {
      return res.status(400).json({
        success: false,
        message: "Nama folder tidak valid",
      });
    }

    if (
      typeof parentPath !== "string" ||
      parentPath.startsWith("/") ||
      parentPath.endsWith("/") ||
      parentPath.split("/").some((part) => part === ".." || part === ".")
    ) {
      return res.status(400).json({
        success: false,
        message: "Path folder induk tidak valid",
      });
    }

    const folderPath = [parentPath, folderName.trim()]
      .filter(Boolean)
      .join("/");

    const { error } = await supabase.storage
      .from(bucket)
      .upload(`${folderPath}/.keep`, Buffer.from(""), {
        contentType: "text/plain",
        upsert: false,
      });

    if (error) throw error;

    res.status(201).json({
      success: true,
      message: "Folder berhasil dibuat",
      data: { folderPath },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Mengumpulkan seluruh file di dalam folder secara rekursif
const collectFiles = async (storage, path) => {
  const { data, error } = await storage.list(path, {
    limit: 100,
  });

  if (error) throw error;

  let files = [];

  for (const item of data) {
    const itemPath = path ? `${path}/${item.name}` : item.name;

    if (item.id === null) {
      const nestedFiles = await collectFiles(storage, itemPath);
      files = files.concat(nestedFiles);
    } else {
      files.push(itemPath);
    }
  }

  return files;
};

// DELETE: Menghapus folder beserta seluruh isinya
const deleteFolder = async (req, res) => {
  try {
    const { bucket } = req.params;
    const { folderName, parentPath = "" } = req.body;

    if (
      !validateFolderName(folderName) ||
      typeof parentPath !== "string" ||
      parentPath.startsWith("/") ||
      parentPath.endsWith("/") ||
      parentPath.split("/").some((part) => part === ".." || part === ".")
    ) {
      return res.status(400).json({
        success: false,
        message: "Path folder tidak valid",
      });
    }

    const folderPath = [parentPath, folderName].filter(Boolean).join("/");

    const storage = supabase.storage.from(bucket);
    const files = await collectFiles(storage, folderPath);

    if (files.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Folder tidak ditemukan atau sudah kosong",
      });
    }

    const { error } = await storage.remove(files);

    if (error) throw error;

    res.status(200).json({
      success: true,
      message: "Folder berhasil dihapus",
      deletedFiles: files.length,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getFolders,
  createFolder,
  deleteFolder,
};
