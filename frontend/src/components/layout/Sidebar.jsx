import { useState } from "react";
import { Folder, Plus, Trash2, UserRound, LogOut, X } from "lucide-react";

const Sidebar = ({
  buckets,
  selectedBucket,
  onSelectBucket,
  isAdmin,
  onCreateBucket,
  onDeleteBucket,
  user,
  onLogout,
  logoutLoading,
}) => {
  const [showBucketModal, setShowBucketModal] = useState(false);
  const [bucketName, setBucketName] = useState("");

  const handleCreateBucket = (e) => {
    e.preventDefault();

    const name = bucketName.trim();

    if (!name) return;

    onCreateBucket(name);

    setBucketName("");
    setShowBucketModal(false);
  };

  return (
    <>
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-slate-200 bg-white md:flex">
        {/* Logo */}
        <div className="px-6 pt-7 pb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 p-1.5 ring-1 ring-blue-100">
              <img
                src="/Logo-icon.png"
                alt="Sipenda Cloud Logo"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight text-slate-800">
                Sipenda <span className="text-blue-600">Cloud</span>
              </h1>
              <p className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400">
                ACADEMIC STORAGE SYSTEM
              </p>
            </div>
          </div>
        </div>

        {/* Daftar Bucket */}
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-4">
          <p className="mb-3 text-xs font-semibold uppercase text-slate-400">
            Storage Buckets
          </p>

          <div className="space-y-2">
            {buckets.map((bucket) => (
              <div
                key={bucket.id || bucket.name}
                className={`flex items-center rounded-lg ${
                  selectedBucket === bucket.name
                    ? "bg-blue-50"
                    : "hover:bg-slate-100"
                }`}
              >
                <button
                  onClick={() => onSelectBucket(bucket.name)}
                  className={`flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left text-sm ${
                    selectedBucket === bucket.name
                      ? "font-semibold text-blue-700"
                      : "text-slate-600"
                  }`}
                >
                  <Folder size={18} className="shrink-0" />
                  <span className="truncate">{bucket.name}</span>
                </button>

                {isAdmin && (
                  <button
                    onClick={() => onDeleteBucket(bucket.name)}
                    title="Hapus bucket"
                    className="mr-2 rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Tombol Tambah Bucket */}
          {isAdmin && (
            <button
              onClick={() => setShowBucketModal(true)}
              className="mt-5 flex w-full items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-3 text-sm text-slate-500 transition hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"
            >
              <Plus size={17} />
              Tambah Bucket
            </button>
          )}
        </div>

        {/* Profile dan Logout */}
        <div className="shrink-0 border-t border-slate-200 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <UserRound size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">
                {user?.full_name || user?.email}
              </p>
              <p className="text-xs capitalize text-slate-500">{user?.role}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            disabled={logoutLoading}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut size={18} />
            {logoutLoading ? "Sedang keluar..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* Modal Tambah Bucket */}
      {showBucketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            {/* Header Modal */}
            <div className="mb-6 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Folder size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Tambah Bucket
                  </h2>
                  <p className="text-sm text-slate-500">
                    Buat ruang penyimpanan baru.
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setShowBucketModal(false);
                  setBucketName("");
                }}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateBucket}>
              <label
                htmlFor="bucketName"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Nama Bucket
              </label>

              <input
                id="bucketName"
                type="text"
                value={bucketName}
                onChange={(e) => setBucketName(e.target.value)}
                placeholder="Contoh: bucket-akademik"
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
                  onClick={() => {
                    setShowBucketModal(false);
                    setBucketName("");
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  disabled={!bucketName.trim()}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Plus size={17} />
                  Tambah Bucket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
