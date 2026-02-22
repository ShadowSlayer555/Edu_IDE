import React, { useState } from "react";
import { X, Search, ChevronRight, ChevronDown, Plus, Box, User, Package, FileCode, Paintbrush } from "lucide-react";
import { FileNode } from "../data/fileSystem";

interface CreatePresetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (file: FileNode, packType: "bp" | "rp") => void;
}

const PRESETS = [
  {
    category: "Block",
    icon: <Box className="w-4 h-4" />,
    items: [
      { id: "blank_block", name: "Blank Block", desc: "Create a new, basic block." },
      { id: "custom_geo_block", name: "Custom Geometry Block", desc: "Create a block with custom geometry." },
      { id: "ore", name: "Ore", desc: "Create a new ore with natural generation." },
    ]
  },
  {
    category: "Entity",
    icon: <User className="w-4 h-4" />,
    items: [
      { id: "blank_entity", name: "Blank Entity", desc: "Create a new, basic entity." },
      { id: "bee", name: "Bee", desc: "Create a new bee entity." },
      { id: "blaze", name: "Blaze", desc: "Create a new blaze entity." },
      { id: "cat", name: "Cat", desc: "Create a new cat entity." },
      { id: "cow", name: "Cow", desc: "Create a new cow entity." },
    ]
  },
  {
    category: "Item",
    icon: <Package className="w-4 h-4" />,
    items: [
      { id: "blank_item", name: "Blank Item", desc: "Create a new, basic item." },
      { id: "armor", name: "Armor", desc: "Create a new armor set." },
      { id: "food", name: "Food", desc: "Create a new food item." },
      { id: "sword", name: "Sword", desc: "Create a new sword." },
    ]
  },
  {
    category: "Simple Files",
    icon: <FileCode className="w-4 h-4" />,
    items: [
      { id: "function", name: "Function", desc: "Create a blank function." },
      { id: "loot_table", name: "Loot Table", desc: "Create a blank loot table." },
      { id: "recipe", name: "Recipe", desc: "Create a new recipe." },
    ]
  },
  {
    category: "Skins",
    icon: <Paintbrush className="w-4 h-4" />,
    items: [
      { id: "alex", name: "Alex", desc: "Create an Alex skin." },
      { id: "steve", name: "Steve", desc: "Create a Steve skin." },
    ]
  }
];

export const CreatePresetModal: React.FC<CreatePresetModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [search, setSearch] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    Block: true,
    Entity: true,
    Item: true,
    "Simple Files": true,
    Skins: true,
  });
  const [selectedPreset, setSelectedPreset] = useState<any>(PRESETS[1].items[0]); // Default to Blank Entity
  
  const [identifier, setIdentifier] = useState("");
  const [displayName, setDisplayName] = useState("");

  if (!isOpen) return null;

  const toggleCategory = (cat: string) => {
    setExpandedCategories(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  const handleCreate = () => {
    if (!identifier) return;

    // Simple template generation based on preset
    let contentObj: any = {};
    let fileName = `${identifier.split(":").pop() || identifier}.json`;
    let folderName = "entities";
    let packType: "bp" | "rp" = "bp";

    if (selectedPreset.id.includes("entity")) {
      folderName = "entities";
      contentObj = {
        format_version: "1.20.80",
        "minecraft:entity": {
          description: {
            identifier: identifier,
            is_spawnable: true,
            is_summonable: true,
            is_experimental: false,
          },
          components: {
            "minecraft:health": { value: 10, max: 10 },
            "minecraft:movement": { value: 0.25 },
            "minecraft:collision_box": { width: 0.6, height: 1.8 },
            "minecraft:physics": {},
            "minecraft:type_family": { family: ["custom"] },
          },
        },
      };
    } else if (selectedPreset.id.includes("block")) {
      folderName = "blocks";
      contentObj = {
        format_version: "1.20.80",
        "minecraft:block": {
          description: {
            identifier: identifier,
          },
          components: {
            "minecraft:destroy_time": 1.0,
            "minecraft:friction": 0.6,
          },
        },
      };
    } else if (selectedPreset.id.includes("item")) {
      folderName = "items";
      contentObj = {
        format_version: "1.20.80",
        "minecraft:item": {
          description: {
            identifier: identifier,
          },
          components: {
            "minecraft:max_stack_size": 64,
          },
        },
      };
    } else {
      // Default fallback
      folderName = "functions";
      fileName = `${identifier.split(":").pop() || identifier}.mcfunction`;
      contentObj = "say Hello World!";
    }

    const newFile: FileNode = {
      id: `file_${Date.now()}`,
      name: fileName,
      type: "file",
      content: typeof contentObj === "string" ? contentObj : JSON.stringify(contentObj, null, 2),
    };

    // We can also create the folder if it doesn't exist, but for now we'll just pass the folderName as part of the file path or handle it in App.tsx
    // Let's pass the folderName as a property or handle it in onCreate
    (newFile as any)._folderName = folderName;

    onCreate(newFile, packType);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#1e1e1e] border border-zinc-800 rounded-lg shadow-2xl w-full max-w-5xl h-[80vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-[#252526]">
          <h2 className="text-lg font-semibold text-white">Create Preset</h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white p-1 rounded hover:bg-zinc-700 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar - Presets List */}
          <div className="w-64 border-r border-zinc-800 bg-[#252526] flex flex-col">
            <div className="p-3 border-b border-zinc-800">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search presets..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-[#1e1e1e] border border-zinc-700 rounded pl-9 pr-3 py-1.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div className="flex items-center gap-2 mt-3 text-sm text-zinc-400">
                <input type="checkbox" id="showAll" className="accent-blue-500 rounded bg-zinc-800 border-zinc-700" />
                <label htmlFor="showAll">Show all presets</label>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2">
              {PRESETS.map((category) => (
                <div key={category.category} className="mb-1">
                  <button
                    onClick={() => toggleCategory(category.category)}
                    className="flex items-center w-full px-2 py-1.5 text-sm text-zinc-300 hover:bg-zinc-800 rounded transition-colors"
                  >
                    {expandedCategories[category.category] ? (
                      <ChevronDown className="w-4 h-4 mr-1.5 text-zinc-500" />
                    ) : (
                      <ChevronRight className="w-4 h-4 mr-1.5 text-zinc-500" />
                    )}
                    <span className="mr-2 text-zinc-400">{category.icon}</span>
                    <span className="font-medium">{category.category}</span>
                  </button>
                  
                  {expandedCategories[category.category] && (
                    <div className="ml-6 mt-1 space-y-0.5">
                      {category.items
                        .filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
                        .map(item => (
                        <button
                          key={item.id}
                          onClick={() => setSelectedPreset(item)}
                          className={`w-full text-left px-3 py-1.5 text-sm rounded flex items-center gap-2 transition-colors ${
                            selectedPreset?.id === item.id
                              ? "bg-blue-600/20 text-blue-400"
                              : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                          }`}
                        >
                          {item.id.includes("blank") && <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                          {item.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Preset Details */}
          <div className="flex-1 bg-[#1e1e1e] p-6 overflow-y-auto">
            {selectedPreset ? (
              <div className="max-w-2xl mx-auto">
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-white mb-2">{selectedPreset.name}</h1>
                  <p className="text-zinc-400">{selectedPreset.desc}</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <button className="flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                      <Plus className="w-4 h-4" />
                      ADD SUBFOLDER /
                    </button>
                  </div>

                  {selectedPreset.category === "Entity" && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 border border-zinc-800 rounded bg-[#252526] text-zinc-400 hover:border-zinc-600 transition-colors cursor-pointer">
                        <Paintbrush className="w-5 h-5" />
                        <span className="text-sm">Entity Texture (Optional)</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 border border-zinc-800 rounded bg-[#252526] text-zinc-400 hover:border-zinc-600 transition-colors cursor-pointer">
                        <Box className="w-5 h-5" />
                        <span className="text-sm">Entity Model (Optional)</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 border border-zinc-800 rounded bg-[#252526] text-zinc-400 hover:border-zinc-600 transition-colors cursor-pointer">
                        <div className="w-5 h-5 rounded-full border-2 border-current border-dashed" />
                        <span className="text-sm">Spawn Egg Image (Optional)</span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4 pt-4 border-t border-zinc-800">
                    <div>
                      <label className="block text-sm font-medium text-zinc-400 mb-1.5">Identifier</label>
                      <input
                        type="text"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="bridge:example"
                        className="w-full bg-[#252526] border border-zinc-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-zinc-400 mb-1.5">Display Name</label>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Example Entity"
                        className="w-full bg-[#252526] border border-zinc-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <button
                      onClick={handleCreate}
                      disabled={!identifier}
                      className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-zinc-500 text-white font-medium rounded transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      CREATE
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-zinc-500">
                Select a preset to get started
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
