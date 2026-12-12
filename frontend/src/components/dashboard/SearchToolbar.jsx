import { Search, Plus, Upload } from "lucide-react";

const SearchToolbar = ({
  keyword,
  onKeywordChange,
  onSearch,
  isAdmin,
  onCreateFolder,
  onUpload,
}) => {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      {/* Form pencarian */}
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
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Cari
        </button>
      </form>

      {/* Tombol khusus Admin */}
      {isAdmin && (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={onCreateFolder}
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm hover:bg-slate-100"
          >
            <Plus size={17} />
            Folder
          </button>

          <button
            onClick={onUpload}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Upload size={17} />
            Upload File
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchToolbar;
