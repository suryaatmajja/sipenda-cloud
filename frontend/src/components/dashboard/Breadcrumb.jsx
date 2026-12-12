import { ChevronRight, Folder } from "lucide-react";

const Breadcrumb = ({ selectedBucket, currentPath, onNavigate }) => {
  const folders = currentPath ? currentPath.split("/").filter(Boolean) : [];

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
      <button
        onClick={() => onNavigate("")}
        className="flex items-center gap-2 font-medium text-blue-600 hover:text-blue-800"
      >
        <Folder size={16} />
        {selectedBucket}
      </button>

      {folders.map((folder, index) => {
        const path = folders.slice(0, index + 1).join("/");

        return (
          <div key={path} className="flex items-center gap-2">
            <ChevronRight size={15} className="text-slate-400" />

            <button
              onClick={() => onNavigate(path)}
              className={`hover:text-blue-600 ${
                index === folders.length - 1
                  ? "font-semibold text-slate-800"
                  : "text-slate-500"
              }`}
            >
              {folder}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Breadcrumb;
