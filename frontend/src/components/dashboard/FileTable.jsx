import { useState } from "react";
import {
  Folder,
  FileText,
  Eye,
  Download,
  Trash2,
  X,
  AlertTriangle,
} from "lucide-react";

const FileTable = ({
  folders,
  displayedFiles,
  dataLoading,
  searchResults,
  isAdmin,
  onOpenFolder,
  onFileUrl,
  onDeleteFile,
  onDeleteFolder,
  formatSize,
}) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Membuka modal konfirmasi
  const handleConfirmDelete = (type, name, path = "") => {
    setDeleteTarget({ type, name, path });
    setShowDeleteModal(true);
  };

  // Menjalankan penghapusan setelah dikonfirmasi
  const handleDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === "folder") {
      onDeleteFolder(deleteTarget.name);
    } else {
      onDeleteFile(deleteTarget.path);
    }

    setShowDeleteModal(false);
    setDeleteTarget(null);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setDeleteTarget(null);
  };

  return (
    <>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {/* Judul tabel */}
        <div className="border-b border-slate-200 px-5 py-4">
          <h3 className="font-semibold">
            {searchResults !== null ? "Hasil Pencarian" : "Isi Folder"}
          </h3>
        </div>

        {dataLoading ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Memuat data...
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Nama</th>
                  <th className="px-5 py-4">Ukuran</th>
                  <th className="px-5 py-4">Jenis</th>
                  <th className="px-5 py-4 text-right">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {/* Daftar folder */}
                {searchResults === null &&
                  folders.map((folder) => (
                    <tr key={folder.name} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <button
                          onClick={() => onOpenFolder(folder.name)}
                          className="flex items-center gap-3 font-medium text-slate-700 hover:text-blue-600"
                        >
                          <Folder size={20} className="text-blue-500" />
                          {folder.name}
                        </button>
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {formatSize(folder.size ?? 0)}
                      </td>

                      <td className="px-5 py-4 text-slate-500">Folder</td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          {isAdmin && (
                            <button
                              title="Hapus Folder"
                              onClick={() =>
                                handleConfirmDelete("folder", folder.name)
                              }
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                {/* Daftar file */}
                {displayedFiles.map((file) => (
                  <tr key={file.path} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <FileText size={20} className="text-red-500" />

                        <div>
                          <p className="font-medium">{file.name}</p>

                          {searchResults !== null && (
                            <p className="mt-1 text-xs text-slate-400">
                              {file.path}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatSize(file.metadata?.size ?? file.size ?? 0)}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {file.metadata?.mimetype || file.mimetype || "File"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          title="Preview"
                          onClick={() => onFileUrl(file.path, false)}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Download"
                          onClick={() => onFileUrl(file.path, true)}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Download size={17} />
                        </button>

                        {isAdmin && (
                          <button
                            title="Hapus File"
                            onClick={() =>
                              handleConfirmDelete("file", file.name, file.path)
                            }
                            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={17} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {/* Folder dan file kosong */}
                {searchResults === null &&
                  folders.length === 0 &&
                  displayedFiles.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-5 py-12 text-center text-slate-400"
                      >
                        Tidak ada folder atau file ditemukan.
                      </td>
                    </tr>
                  )}

                {/* Hasil pencarian kosong */}
                {searchResults !== null && displayedFiles.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-5 py-12 text-center text-slate-400"
                    >
                      Tidak ada file yang cocok dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Modal Konfirmasi Hapus */}
      {showDeleteModal && deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            {/* Header */}
            <div className="mb-5 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <AlertTriangle size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Konfirmasi Hapus
                  </h2>
                  <p className="text-sm text-slate-500">
                    Tindakan ini tidak dapat dibatalkan.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDeleteModal}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <X size={19} />
              </button>
            </div>

            {/* Isi konfirmasi */}
            <p className="text-sm leading-relaxed text-slate-600">
              Apakah kamu yakin ingin menghapus{" "}
              <span className="font-semibold text-slate-800">
                {deleteTarget.type === "folder" ? "folder" : "file"} "
                {deleteTarget.name}"
              </span>
              ?
            </p>

            {deleteTarget.type === "folder" && (
              <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs leading-relaxed text-red-600">
                Perhatian: file yang berada di dalam folder ini juga dapat ikut
                terhapus.
              </p>
            )}

            {/* Tombol aksi */}
            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeDeleteModal}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleDelete}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <Trash2 size={16} />
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FileTable;
