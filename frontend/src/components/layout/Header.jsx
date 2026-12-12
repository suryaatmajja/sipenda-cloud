import { RefreshCw } from "lucide-react";

const Header = ({ onRefresh }) => {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold">File Manager</h2>
        <p className="mt-1 text-sm text-slate-500">
          Kelola dokumen akademik dalam cloud storage.
        </p>
      </div>

      <button
        onClick={onRefresh}
        className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm transition hover:bg-slate-100"
      >
        <RefreshCw size={16} />
        Refresh
      </button>
    </header>
  );
};

export default Header;
