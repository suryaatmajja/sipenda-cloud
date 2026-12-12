import { Folder, FileText, Eye, Download, Trash2 } from "lucide-react";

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
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* Judul tabel */}
      <div className="border-b border-slate-200 px-5 py-4">
        <h3 className="font-semibold">
          {searchResults !== null ? "Hasil Pencarian" : "Isi Folder"}
        </h3>
      </div>

      {dataLoading ? (
        <p className="p-8 text-center text-sm text-slate-500">Memuat data...</p>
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
                            onClick={() => onDeleteFolder(folder.name)}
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
                          onClick={() => onDeleteFile(file.path)}
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {/* Kondisi folder dan file kosong */}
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

              {/* Kondisi hasil pencarian kosong */}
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
  );
};

export default FileTable;
