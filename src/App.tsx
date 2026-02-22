/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Editor } from "./components/Editor";
import { CreatePresetModal } from "./components/CreatePresetModal";
import { initialFileSystem, FileNode } from "./data/fileSystem";
import { Settings, Play, Box, Layers, Menu } from "lucide-react";

export default function App() {
  const [files, setFiles] = useState<FileNode[]>(initialFileSystem);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const toggleFolder = (nodes: FileNode[], id: string): FileNode[] => {
    return nodes.map((node) => {
      if (node.id === id) {
        return { ...node, isOpen: !node.isOpen };
      }
      if (node.children) {
        return { ...node, children: toggleFolder(node.children, id) };
      }
      return node;
    });
  };

  const handleToggleFolder = (id: string) => {
    setFiles(toggleFolder(files, id));
  };

  const findFile = (nodes: FileNode[], id: string): FileNode | null => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.children) {
        const found = findFile(node.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  const updateFileContent = (nodes: FileNode[], id: string, content: string): FileNode[] => {
    return nodes.map((node) => {
      if (node.id === id) {
        return { ...node, content };
      }
      if (node.children) {
        return { ...node, children: updateFileContent(node.children, id, content) };
      }
      return node;
    });
  };

  const handleSave = (id: string, content: string) => {
    setFiles(updateFileContent(files, id, content));
  };

  const handleCreateFile = (newFile: FileNode, packType: "bp" | "rp") => {
    const folderName = (newFile as any)._folderName;
    delete (newFile as any)._folderName;

    setFiles((prevFiles) => {
      return prevFiles.map((pack) => {
        if (pack.id === packType) {
          // Find the target folder (e.g., "entities", "blocks")
          let targetFolder = pack.children?.find((c) => c.name === folderName);
          
          if (!targetFolder) {
            // Create the folder if it doesn't exist
            targetFolder = {
              id: `${packType}_${folderName}`,
              name: folderName,
              type: "folder",
              isOpen: true,
              children: [],
            };
            return {
              ...pack,
              children: [...(pack.children || []), targetFolder],
            };
          }

          // Add file to existing folder
          return {
            ...pack,
            children: pack.children?.map((child) => {
              if (child.id === targetFolder?.id) {
                return {
                  ...child,
                  isOpen: true,
                  children: [...(child.children || []), newFile],
                };
              }
              return child;
            }),
          };
        }
        return pack;
      });
    });

    setSelectedFileId(newFile.id);
  };

  const selectedFile = selectedFileId ? findFile(files, selectedFileId) : null;

  return (
    <div className="flex flex-col h-screen bg-[#1e1e1e] text-zinc-300 font-sans overflow-hidden">
      {/* Top Navigation Bar */}
      <div className="h-12 bg-[#333333] border-b border-zinc-800 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <Menu className="w-5 h-5 text-zinc-400 hover:text-white cursor-pointer" />
          <div className="flex items-center gap-2">
            <img src="https://picsum.photos/seed/bridge/32/32?blur=2" alt="Logo" className="w-6 h-6 rounded" referrerPolicy="no-referrer" />
            <span className="font-semibold text-white tracking-wide">Bridge Edu IDE</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded shadow-sm transition-colors">
            <Play className="w-4 h-4" />
            Export Pack
          </button>
          <button className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-700 rounded transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Activity Bar (Leftmost narrow sidebar) */}
        <div className="w-12 bg-[#333333] border-r border-zinc-800 flex flex-col items-center py-4 gap-4 shrink-0">
          <div className="p-2 bg-zinc-700 text-white rounded cursor-pointer relative group">
            <Box className="w-6 h-6" />
            <div className="absolute left-full ml-2 px-2 py-1 bg-black text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none">
              Explorer
            </div>
          </div>
          <div className="p-2 text-zinc-500 hover:text-white cursor-pointer relative group">
            <Layers className="w-6 h-6" />
            <div className="absolute left-full ml-2 px-2 py-1 bg-black text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none">
              Extensions
            </div>
          </div>
        </div>

        {/* File Explorer Sidebar */}
        <Sidebar
          files={files}
          onToggleFolder={handleToggleFolder}
          onSelectFile={setSelectedFileId}
          selectedFileId={selectedFileId}
          onNewFile={() => setIsCreateModalOpen(true)}
        />

        {/* Editor Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Editor file={selectedFile} onSave={handleSave} />
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="h-6 bg-[#007acc] text-white text-xs flex items-center px-3 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <span>Bridge Edu IDE Ready</span>
          <span>Minecraft Education Edition</span>
        </div>
        <div className="flex items-center gap-4">
          <span>UTF-8</span>
          <span>JSON</span>
        </div>
      </div>

      <CreatePresetModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateFile}
      />
    </div>
  );
}
