import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import BucketInfo from "./components/dashboard/BucketInfo";
import SearchToolbar from "./components/dashboard/SearchToolbar";
import Breadcrumb from "./components/dashboard/Breadcrumb";
import FileTable from "./components/dashboard/FileTable";

import { useEffect, useState } from "react";
import { Trash2, X } from "lucide-react";

import { useAuth } from "./context/useAuth";
import Login from "./pages/Login";

import {
  getBuckets,
  createBucket,
  deleteBucket,
  getFolders,
  createFolder,
  deleteFolder,
  getFiles,
  uploadFile,
  searchFiles,
  getFileUrl,
  deleteFile,
} from "./services/api";

function App() {
  const { user, loading: authLoading, isAdmin, logout } = useAuth();

  const [bucketToDelete, setBucketToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [folderToDelete, setFolderToDelete] = useState(null);
  const [folderDeleteLoading, setFolderDeleteLoading] = useState(false);

  const [buckets, setBuckets] = useState([]);
  const [selectedBucket, setSelectedBucket] = useState("");
  const [folders, setFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [currentPath, setCurrentPath] = useState("");
  const [keyword, setKeyword] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  const [dataLoading, setDataLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);

  // Mengambil daftar bucket
  const loadBuckets = async () => {
    try {
      const result = await getBuckets();
      const bucketData = result.data || [];

      setBuckets(bucketData);

      if (bucketData.length > 0 && !selectedBucket) {
        setSelectedBucket(bucketData[0].name);
      }
    } catch (err) {
      setError(err.message || "Gagal mengambil daftar bucket.");
    }
  };

  // Mengambil isi bucket
  const loadContents = async () => {
    if (!selectedBucket) return;

    setDataLoading(true);
    setError("");

    try {
      const [folderResult, fileResult] = await Promise.all([
        getFolders(selectedBucket, currentPath),
        getFiles(selectedBucket, currentPath),
      ]);

      setFolders((folderResult.data || []).filter((item) => item.id === null));
      setFiles((fileResult.data || []).filter((item) => item.name !== ".keep"));
      setSearchResults(null);
    } catch (err) {
      setError(err.message || "Gagal mengambil isi bucket.");
    } finally {
      setDataLoading(false);
    }
  };

  // Mengambil bucket setelah pengguna login
  useEffect(() => {
    if (!user) return;

    let cancelled = false;

    const fetchBuckets = async () => {
      try {
        const result = await getBuckets();

        if (cancelled) return;

        const bucketData = result.data || [];
        setBuckets(bucketData);

        if (bucketData.length > 0) {
          setSelectedBucket((current) => current || bucketData[0].name);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Gagal mengambil daftar bucket.");
        }
      }
    };

    fetchBuckets();

    return () => {
      cancelled = true;
    };
  }, [user]);

  // Mengambil folder dan file ketika bucket atau folder berubah
  useEffect(() => {
    if (!user || !selectedBucket) return;

    let cancelled = false;

    const fetchContents = async () => {
      setDataLoading(true);

      try {
        const [folderResult, fileResult] = await Promise.all([
          getFolders(selectedBucket, currentPath),
          getFiles(selectedBucket, currentPath),
        ]);

        if (cancelled) return;

        setFolders(
          (folderResult.data || []).filter((item) => item.id === null),
        );

        setFiles(
          (fileResult.data || []).filter((item) => item.name !== ".keep"),
        );

        setSearchResults(null);
        setError("");
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Gagal mengambil isi folder.");
        }
      } finally {
        if (!cancelled) {
          setDataLoading(false);
        }
      }
    };

    fetchContents();

    return () => {
      cancelled = true;
    };
  }, [user, selectedBucket, currentPath]);

  // Membuat bucket
  const handleCreateBucket = async () => {
    const name = window.prompt("Masukkan nama bucket:");
    if (!name?.trim()) return;

    try {
      await createBucket(name.trim());
      setMessage("Bucket berhasil dibuat.");
      setError("");
      await loadBuckets();
    } catch (err) {
      setError(err.message || "Gagal membuat bucket.");
    }
  };

  // Membuka popup konfirmasi hapus bucket
  const handleDeleteBucket = (bucketName) => {
    if (!isAdmin) return;

    setBucketToDelete(bucketName);
  };

  // Menghapus bucket setelah konfirmasi
  const confirmDeleteBucket = async () => {
    if (!bucketToDelete || deleteLoading) return;

    try {
      setDeleteLoading(true);
      setError("");
      setMessage("");

      await deleteBucket(bucketToDelete);

      // Reset tampilan jika bucket yang dihapus sedang aktif
      if (selectedBucket === bucketToDelete) {
        setSelectedBucket("");
        setCurrentPath("");
        setFolders([]);
        setFiles([]);
        setSearchResults(null);
        setKeyword("");
      }

      setBucketToDelete(null);
      setMessage(`Bucket "${bucketToDelete}" berhasil dihapus.`);

      await loadBuckets();
    } catch (err) {
      setError(err.message || "Gagal menghapus bucket.");
    } finally {
      setDeleteLoading(false);
    }
  };

  // Membuat folder
  const handleCreateFolder = async () => {
    const folderName = window.prompt("Masukkan nama folder:");
    if (!folderName?.trim() || !selectedBucket) return;

    try {
      await createFolder(selectedBucket, folderName.trim(), currentPath);
      setMessage("Folder berhasil dibuat.");
      setError("");
      await loadContents();
    } catch (err) {
      setError(err.message || "Gagal membuat folder.");
    }
  };

  // Membuka popup konfirmasi hapus folder
  const handleDeleteFolder = (folderName) => {
    if (!isAdmin) return;

    setFolderToDelete({
      name: folderName,
      parentPath: currentPath,
    });
  };

  // Menghapus folder setelah konfirmasi
  const confirmDeleteFolder = async () => {
    if (!folderToDelete || folderDeleteLoading) return;

    try {
      setFolderDeleteLoading(true);
      setError("");
      setMessage("");

      await deleteFolder(
        selectedBucket,
        folderToDelete.name,
        folderToDelete.parentPath,
      );

      setFolderToDelete(null);
      setMessage(`Folder "${folderToDelete.name}" berhasil dihapus.`);

      await loadContents();
    } catch (err) {
      setError(err.message || "Gagal menghapus folder.");
    } finally {
      setFolderDeleteLoading(false);
    }
  };

  // Upload file
  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file || !selectedBucket) return;

    try {
      await uploadFile(selectedBucket, file, currentPath);
      setMessage("File berhasil diunggah.");
      setError("");
      await loadContents();
    } catch (err) {
      setError(err.message || "Gagal mengunggah file.");
    }

    event.target.value = "";
  };

  // Pencarian file
  const handleSearch = async (event) => {
    event.preventDefault();

    if (!selectedBucket) {
      setError("Pilih bucket terlebih dahulu.");
      return;
    }

    if (!keyword.trim()) {
      setSearchResults(null);
      return;
    }

    try {
      setDataLoading(true);
      setError("");

      const result = await searchFiles(selectedBucket, keyword.trim());
      setSearchResults(result.data || []);
    } catch (err) {
      setError(err.message || "Pencarian file gagal.");
    } finally {
      setDataLoading(false);
    }
  };

  // Preview dan download file
  const handleFileUrl = async (filePath, download = false) => {
    try {
      const result = await getFileUrl(selectedBucket, filePath, download);
      window.open(result.data.signedUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message || "Gagal membuka file.");
    }
  };

  // Menghapus file
  const handleDeleteFile = async (filePath) => {
    if (!isAdmin) return;

    const confirmed = window.confirm(`Yakin ingin menghapus ${filePath}?`);
    if (!confirmed) return;

    try {
      await deleteFile(selectedBucket, filePath);
      setMessage("File berhasil dihapus.");

      if (searchResults !== null) {
        const result = await searchFiles(selectedBucket, keyword);
        setSearchResults(result.data || []);
      } else {
        await loadContents();
      }
    } catch (err) {
      setError(err.message || "Gagal menghapus file.");
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      setLogoutLoading(true);
      await logout();
    } catch (err) {
      setError(err.message || "Gagal logout. Silakan coba kembali.");
    } finally {
      setLogoutLoading(false);
    }
  };

  // Membuka folder
  const openFolder = (folderName) => {
    setCurrentPath(currentPath ? `${currentPath}/${folderName}` : folderName);
    setKeyword("");
  };

  // File yang ditampilkan
  const displayedFiles =
    searchResults !== null
      ? searchResults
      : files.map((file) => ({
          ...file,
          path: currentPath ? `${currentPath}/${file.name}` : file.name,
        }));

  // Format ukuran file
  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Loading autentikasi
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-500">Memuat aplikasi...</p>
      </div>
    );
  }

  // Halaman login
  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Sidebar */}
      <Sidebar
        buckets={buckets}
        selectedBucket={selectedBucket}
        isAdmin={isAdmin}
        user={user}
        onCreateBucket={handleCreateBucket}
        onDeleteBucket={handleDeleteBucket}
        onLogout={handleLogout}
        logoutLoading={logoutLoading}
        onSelectBucket={(bucketName) => {
          setSelectedBucket(bucketName);
          setCurrentPath("");
          setKeyword("");
          setSearchResults(null);
        }}
      />

      {/* Main content */}
      <main className="p-5 md:ml-64 md:p-10">
        <Header onRefresh={loadContents} />

        {/* Success message */}
        {message && (
          <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {message}
            <button onClick={() => setMessage("")} className="ml-3 font-bold">
              ×
            </button>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
            <button onClick={() => setError("")} className="ml-3 font-bold">
              ×
            </button>
          </div>
        )}

        <BucketInfo selectedBucket={selectedBucket} currentPath={currentPath} />

        <SearchToolbar
          keyword={keyword}
          onKeywordChange={setKeyword}
          onSearch={handleSearch}
          isAdmin={isAdmin}
          onCreateFolder={handleCreateFolder}
          onUpload={handleUpload}
        />

        <Breadcrumb
          selectedBucket={selectedBucket}
          currentPath={currentPath}
          onNavigate={setCurrentPath}
        />

        <FileTable
          folders={folders}
          displayedFiles={displayedFiles}
          dataLoading={dataLoading}
          searchResults={searchResults}
          isAdmin={isAdmin}
          onOpenFolder={openFolder}
          onFileUrl={handleFileUrl}
          onDeleteFile={handleDeleteFile}
          onDeleteFolder={handleDeleteFolder}
          formatSize={formatSize}
        />

        <p className="mt-5 text-center text-xs text-slate-400">
          SIPENDA Storage · Academic Document Management
        </p>
      </main>

      {/* Modal Konfirmasi Hapus Bucket */}
      {bucketToDelete && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deleteLoading) {
              setBucketToDelete(null);
            }
          }}
        >
          <div className="w-full max-w-md animate-in fade-in zoom-in-95 rounded-2xl bg-white p-6 shadow-2xl duration-200">
            {/* Tombol close */}
            <div className="flex justify-end">
              <button
                onClick={() => setBucketToDelete(null)}
                disabled={deleteLoading}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                title="Tutup"
              >
                <X size={20} />
              </button>
            </div>

            {/* Icon peringatan */}
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <Trash2 size={28} className="text-red-600" />
            </div>

            {/* Judul dan deskripsi */}
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-800">
                Hapus Bucket?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Apakah kamu yakin ingin menghapus bucket{" "}
                <span className="font-semibold text-slate-800">
                  "{bucketToDelete}"
                </span>
                ?
              </p>

              <p className="mt-2 text-xs leading-relaxed text-red-500">
                Seluruh file dan folder di dalam bucket ini juga akan dihapus
                secara permanen.
              </p>
            </div>

            {/* Tombol aksi */}
            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setBucketToDelete(null)}
                disabled={deleteLoading}
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Batal
              </button>

              <button
                onClick={confirmDeleteBucket}
                disabled={deleteLoading}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleteLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Menghapus...
                  </span>
                ) : (
                  "Ya, Hapus"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Folder */}
      {folderToDelete && (
        <div
          className="fixed inset-0 z-110 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !folderDeleteLoading) {
              setFolderToDelete(null);
            }
          }}
        >
          <div className="w-full max-w-md animate-in fade-in zoom-in-95 rounded-2xl bg-white p-6 shadow-2xl duration-200">
            <div className="flex justify-end">
              <button
                onClick={() => setFolderToDelete(null)}
                disabled={folderDeleteLoading}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-40"
                title="Tutup"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
              <Trash2 size={28} className="text-red-600" />
            </div>

            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-800">
                Hapus Folder?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Apakah kamu yakin ingin menghapus folder{" "}
                <span className="font-semibold text-slate-800">
                  "{folderToDelete.name}"
                </span>
                ?
              </p>

              <p className="mt-2 text-xs leading-relaxed text-red-500">
                Seluruh file dan subfolder di dalam folder ini juga akan dihapus
                secara permanen.
              </p>
            </div>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setFolderToDelete(null)}
                disabled={folderDeleteLoading}
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Batal
              </button>

              <button
                onClick={confirmDeleteFolder}
                disabled={folderDeleteLoading}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {folderDeleteLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Menghapus...
                  </span>
                ) : (
                  "Ya, Hapus"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
