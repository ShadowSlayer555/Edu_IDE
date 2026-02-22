import React, { useState } from "react";
import { Code, ListTree, Play, Save } from "lucide-react";
import { CodeEditor } from "./CodeEditor";
import { TreeEditor } from "./TreeEditor";
import { FileNode } from "../data/fileSystem";

interface EditorProps {
  file: FileNode | null;
  onSave: (id: string, content: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ file, onSave }) => {
  const [mode, setMode] = useState<"tree" | "code">("tree");
  const [content, setContent] = useState(file?.content || "");

  React.useEffect(() => {
    if (file) {
      setContent(file.content || "");
    }
  }, [file]);

  if (!file) {
    return (
      <div className="flex-1 bg-[#1e1e1e] flex items-center justify-center text-zinc-500">
        <div className="text-center">
          <img src="https://picsum.photos/seed/bridge/200/200?blur=4" alt="Bridge Logo" className="w-24 h-24 mx-auto mb-4 rounded-xl opacity-50" referrerPolicy="no-referrer" />
          <p className="text-xl font-medium">Select a file to start editing</p>
          <p className="text-sm mt-2">Minecraft Education Edition Modding IDE</p>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    onSave(file.id, content);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#1e1e1e] h-full overflow-hidden">
      {/* Editor Header / Tabs */}
      <div className="flex items-center justify-between bg-[#252526] border-b border-zinc-800">
        <div className="flex items-center">
          <div className="px-4 py-2 bg-[#1e1e1e] border-t-2 border-blue-500 text-zinc-300 text-sm flex items-center gap-2">
            <span className="text-yellow-500">{}</span>
            {file.name}
          </div>
        </div>
        <div className="flex items-center gap-2 pr-4">
          <div className="flex bg-zinc-800 rounded-md overflow-hidden p-0.5">
            <button
              className={`px-3 py-1 text-xs flex items-center gap-1 rounded ${
                mode === "tree" ? "bg-zinc-600 text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
              onClick={() => setMode("tree")}
            >
              <ListTree className="w-3 h-3" />
              Tree
            </button>
            <button
              className={`px-3 py-1 text-xs flex items-center gap-1 rounded ${
                mode === "code" ? "bg-zinc-600 text-white" : "text-zinc-400 hover:text-zinc-200"
              }`}
              onClick={() => setMode("code")}
            >
              <Code className="w-3 h-3" />
              Code
            </button>
          </div>
          <button
            onClick={handleSave}
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-700 rounded"
            title="Save (Ctrl+S)"
          >
            <Save className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 overflow-hidden relative">
        {mode === "code" ? (
          <CodeEditor content={content} onChange={setContent} />
        ) : (
          <TreeEditor content={content} onChange={setContent} fileName={file.name} />
        )}
      </div>
    </div>
  );
};
