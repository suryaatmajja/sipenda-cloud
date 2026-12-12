const API_URL = import.meta.env.VITE_API_URL;

// Fungsi utama untuk request API
export const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, options);

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Terjadi kesalahan pada server");
  }

  return result;
};

// Mengambil seluruh bucket
export const getBuckets = () => {
  return apiRequest("/buckets");
};

// Membuat bucket
export const createBucket = (name) => {
  return apiRequest("/buckets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
};

// Menghapus bucket
export const deleteBucket = (name) => {
  return apiRequest(`/buckets/${encodeURIComponent(name)}`, {
    method: "DELETE",
  });
};

// Mengambil folder
export const getFolders = (bucket, path = "") => {
  return apiRequest(
    `/folders/${encodeURIComponent(bucket)}?path=${encodeURIComponent(path)}`,
  );
};

// Membuat folder
export const createFolder = (bucket, folderName, parentPath = "") => {
  return apiRequest(`/folders/${encodeURIComponent(bucket)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ folderName, parentPath }),
  });
};

// Menghapus folder
export const deleteFolder = (bucket, folderName, parentPath = "") => {
  return apiRequest(`/folders/${encodeURIComponent(bucket)}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      folderName,
      parentPath,
    }),
  });
};

// Mengambil file
export const getFiles = (bucket, path = "") => {
  return apiRequest(
    `/files/${encodeURIComponent(bucket)}?path=${encodeURIComponent(path)}`,
  );
};

// Upload file
export const uploadFile = (bucket, file, folderPath = "") => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("folderPath", folderPath);

  return apiRequest(`/upload/${encodeURIComponent(bucket)}`, {
    method: "POST",
    body: formData,
  });
};

// Mencari file
export const searchFiles = (bucket, keyword) => {
  return apiRequest(
    `/files/${encodeURIComponent(bucket)}/search?keyword=${encodeURIComponent(keyword)}`,
  );
};

// Membuat Signed URL
export const getFileUrl = (bucket, filePath, download = false) => {
  return apiRequest(`/files/${encodeURIComponent(bucket)}/signed-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filePath, download }),
  });
};

// Menghapus file
export const deleteFile = (bucket, filePath) => {
  return apiRequest(`/files/${encodeURIComponent(bucket)}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filePath }),
  });
};
