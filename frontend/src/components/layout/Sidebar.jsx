import { Folder, Plus, Trash2, UserRound, LogOut } from "lucide-react";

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
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-slate-200 bg-white md:flex">
      {/* Logo */}
      <div className="px-6 pt-7 pb-8">
        <div className="flex items-center gap-3">
          {/* Logo Container */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 p-1.5 ring-1 ring-blue-100">
            <img
              src="/Logo-icon.png"
              alt="Sipenda Cloud Logo"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Brand Text */}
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

              {/* Hapus Bucket khusus Admin */}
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

        {/* Tambah Bucket khusus Admin */}
        {isAdmin && (
          <button
            onClick={onCreateBucket}
            className="mt-5 flex w-full items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-3 text-sm text-slate-500 hover:border-blue-400 hover:text-blue-600"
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
  );
};

export default Sidebar;
