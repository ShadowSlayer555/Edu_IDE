import React, { useState } from "react";
import { ChevronRight, ChevronDown, FileJson, Folder, FolderOpen, Plus, MoreVertical, Wrench, Paintbrush } from "lucide-react";
import { FileNode } from "../data/fileSystem";

interface SidebarProps {
  files: FileNode[];
  onToggleFolder: (id: string) => void;
  onSelectFile: (id: string) => void;
  selectedFileId: string | null;
  onNewFile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  files,
  onToggleFolder,
  onSelectFile,
  selectedFileId,
  onNewFile,
}) => {
  const [activePack, setActivePack] = useState<"bp" | "rp">("bp");

  const renderNode = (node: FileNode, depth = 0) => {
    const isSelected = selectedFileId === node.id;
    const paddingLeft = `${depth * 12 + 8}px`;

    if (node.type === "folder") {
      return (
        <div key={node.id}>
          <div
            className={`flex items-center py-1 cursor-pointer hover:bg-zinc-800 text-sm text-zinc-300 select-none`}
            style={{ paddingLeft }}
            onClick={() => onToggleFolder(node.id)}
          >
            {node.isOpen ? (
              <ChevronDown className="w-4 h-4 mr-1 text-zinc-500" />
            ) : (
              <ChevronRight className="w-4 h-4 mr-1 text-zinc-500" />
            )}
            {node.isOpen ? (
              <FolderOpen className="w-4 h-4 mr-2 text-blue-400" />
            ) : (
              <Folder className="w-4 h-4 mr-2 text-blue-400" />
            )}
            {node.name}
          </div>
          {node.isOpen && node.children && (
            <div>
              {node.children.map((child) => renderNode(child, depth + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div
        key={node.id}
        className={`flex items-center py-1 cursor-pointer text-sm select-none ${
          isSelected ? "bg-blue-600/20 text-blue-400" : "hover:bg-zinc-800 text-zinc-400"
        }`}
        style={{ paddingLeft: `${depth * 12 + 24}px` }}
        onClick={() => onSelectFile(node.id)}
      >
        <FileJson className="w-4 h-4 mr-2 text-yellow-500" />
        {node.name}
      </div>
    );
  };

  const activeFiles = files.find((f) => f.id === activePack)?.children || [];

  return (
    <div className="w-64 bg-[#252526] border-r border-zinc-800 flex flex-col h-full overflow-hidden">
      {/* Pack Tabs */}
      <div className="flex items-center p-2 gap-1 border-b border-zinc-800 shrink-0">
        <button
          onClick={() => setActivePack("bp")}
          className={`flex-1 flex items-center justify-center py-1.5 rounded ${
            activePack === "bp" ? "bg-red-500/20 text-red-400" : "text-zinc-500 hover:bg-zinc-800"
          }`}
          title="Behavior Pack"
        >
          <Wrench className="w-4 h-4" />
        </button>
        <button
          onClick={() => setActivePack("rp")}
          className={`flex-1 flex items-center justify-center py-1.5 rounded ${
            activePack === "rp" ? "bg-blue-500/20 text-blue-400" : "text-zinc-500 hover:bg-zinc-800"
          }`}
          title="Resource Pack"
        >
          <Paintbrush className="w-4 h-4" />
        </button>
        <div className="w-px h-6 bg-zinc-700 mx-1" />
        <button
          onClick={onNewFile}
          className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-700 rounded"
          title="New File"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-700 rounded">
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      <div className="p-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
        {activePack === "bp" ? "Behavior Pack" : "Resource Pack"}
      </div>
      
      <div className="flex-1 overflow-y-auto py-1">
        {activeFiles.map((file) => renderNode(file))}
      </div>
    </div>
  );
};
