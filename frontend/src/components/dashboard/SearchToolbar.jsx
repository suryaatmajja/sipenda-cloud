import { useRef, useState } from "react";
import { Search, Plus, Upload, FolderPlus, X } from "lucide-react";

const SearchToolbar = ({
  keyword,
  onKeywordChange,
  onSearch,
  isAdmin,
  onCreateFolder,
  onUpload,
}) => {
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [folderName, setFolderName] = useState("");
  const fileInputRef = useRef(null);

  const handleCreateFolder = (e) => {
    e.preventDefault();

    const name = folderName.trim();

    if (!name) return;

    onCreateFolder(name);

    setFolderName("");
    setShowFolderModal(false);
  };

  const closeFolderModal = () => {
    setShowFolderModal(false);
    setFolderName("");
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {/* Form Pencarian */}
        <form onSubmit={onSearch} className="flex flex-1 gap-2">
          <div className="relative min-w-50 flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={keyword}
              onChange={(e) => onKeywordChange(e.target.value)}
              placeholder="Cari nama file..."
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Cari
          </button>
        </form>

        {/* Tombol Khusus Admin */}
        {isAdmin && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowFolderModal(true)}
              className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"
            >
              <Plus size={17} />
              Folder
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <Upload size={17} />
              Upload File
            </button>

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={onUpload}
            />
          </div>
        )}
      </div>

      {/* Modal Tambah Folder */}
      {showFolderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            {/* Header Modal */}
            <div className="mb-6 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <FolderPlus size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Tambah Folder
                  </h2>
                  <p className="text-sm text-slate-500">
                    Buat folder baru untuk menyimpan file.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeFolderModal}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form Folder */}
            <form onSubmit={handleCreateFolder}>
              <label
                htmlFor="folderName"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Nama Folder
              </label>

              <input
                id="folderName"
                type="text"
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                placeholder="Contoh: Data_Mahasiswa"
                autoFocus
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-slate-400">
                Gunakan nama yang mudah dikenali untuk mengelompokkan file.
              </p>

              {/* Tombol Aksi */}
              <div className="mt-7 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeFolderModal}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={!folderName.trim()}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Plus size={17} />
                  Tambah Folder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchToolbar;
