import React, { useState, useEffect } from "react";
import { ChevronRight, ChevronDown, Plus, Trash2, Search } from "lucide-react";
import { bedrockSchema } from "../data/bedrockSchema";

interface TreeEditorProps {
  content: string;
  onChange: (value: string) => void;
  fileName: string;
}

export const TreeEditor: React.FC<TreeEditorProps> = ({ content, onChange, fileName }) => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const parsed = JSON.parse(content);
      setData(parsed);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  }, [content]);

  const handleUpdate = (newData: any) => {
    setData(newData);
    onChange(JSON.stringify(newData, null, 2));
  };

  if (error) {
    return (
      <div className="p-4 text-red-500 bg-red-900/20 m-4 rounded border border-red-900">
        <h3 className="font-bold mb-2">Invalid JSON</h3>
        <p className="font-mono text-sm">{error}</p>
        <p className="mt-4 text-sm text-zinc-400">Switch to Code mode to fix the syntax error.</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="h-full overflow-y-auto bg-[#1e1e1e] text-zinc-300 p-4 font-mono text-sm">
      <TreeNode
        name="root"
        value={data}
        onChange={handleUpdate}
        path={[]}
        isRoot
      />
    </div>
  );
};

interface TreeNodeProps {
  name: string;
  value: any;
  onChange: (newValue: any) => void;
  path: string[];
  isRoot?: boolean;
}

const TreeNode: React.FC<TreeNodeProps> = ({ name, value, onChange, path, isRoot }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newKey, setNewKey] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const isObject = value !== null && typeof value === "object" && !Array.isArray(value);
  const isArray = Array.isArray(value);

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue: any = e.target.value;
    if (typeof value === "number") {
      newValue = Number(newValue);
      if (isNaN(newValue)) newValue = 0;
    } else if (typeof value === "boolean") {
      newValue = e.target.checked;
    }
    onChange(newValue);
  };

  const handleDeleteChild = (key: string | number) => {
    if (isArray) {
      const newArray = [...value];
      newArray.splice(key as number, 1);
      onChange(newArray);
    } else {
      const newObj = { ...value };
      delete newObj[key];
      onChange(newObj);
    }
  };

  const handleChildChange = (key: string | number, newValue: any) => {
    if (isArray) {
      const newArray = [...value];
      newArray[key as number] = newValue;
      onChange(newArray);
    } else {
      const newObj = { ...value, [key]: newValue };
      onChange(newObj);
    }
  };

  const handleAddChild = (key: string, initialValue: any = "") => {
    if (isArray) {
      onChange([...value, initialValue]);
    } else {
      onChange({ ...value, [key]: initialValue });
    }
    setIsAdding(false);
    setNewKey("");
  };

  // Determine if we are inside a "components" object to show schema suggestions
  const isComponentsNode = name === "components" && isObject;
  
  // Simple heuristic to determine schema type based on path
  let schemaType = "entity";
  if (path.includes("minecraft:block")) schemaType = "block";
  if (path.includes("minecraft:item")) schemaType = "item";

  const availableComponents = isComponentsNode
    ? Object.entries((bedrockSchema as any)[schemaType]?.components || {})
        .filter(([k]) => !value[k])
        .filter(([k]) => k.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  if (!isObject && !isArray) {
    return (
      <div className="flex items-center py-1 group hover:bg-zinc-800/50 rounded px-1 -ml-1">
        <span className="text-blue-400 mr-2 min-w-[120px] truncate" title={name}>
          "{name}":
        </span>
        {typeof value === "boolean" ? (
          <input
            type="checkbox"
            checked={value}
            onChange={handleValueChange}
            className="accent-blue-500 w-4 h-4"
          />
        ) : (
          <input
            type={typeof value === "number" ? "number" : "text"}
            value={value}
            onChange={handleValueChange}
            className="bg-zinc-900 border border-zinc-700 rounded px-2 py-0.5 text-green-400 focus:outline-none focus:border-blue-500 flex-1 min-w-0"
          />
        )}
      </div>
    );
  }

  return (
    <div className="ml-4 border-l border-zinc-800 pl-2 my-1">
      <div className="flex items-center group">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-0.5 hover:bg-zinc-700 rounded text-zinc-400 -ml-5 bg-[#1e1e1e]"
        >
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
        {!isRoot && (
          <span className="text-blue-400 ml-1 font-semibold">
            {isArray ? `[${name}]` : `"${name}"`}
            <span className="text-zinc-500 font-normal ml-1">
              {isArray ? `(${value.length} items)` : `{${Object.keys(value).length} keys}`}
            </span>
          </span>
        )}
        
        {isOpen && (
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="ml-2 p-1 text-zinc-500 hover:text-white hover:bg-zinc-700 rounded opacity-0 group-hover:opacity-100 transition-opacity"
            title="Add item"
          >
            <Plus className="w-3 h-3" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="mt-1">
          {isAdding && isComponentsNode && (
            <div className="mb-2 p-2 bg-zinc-900 border border-zinc-700 rounded shadow-lg">
              <div className="flex items-center mb-2 px-2 py-1 bg-zinc-800 rounded border border-zinc-700">
                <Search className="w-4 h-4 text-zinc-400 mr-2" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search components..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm w-full text-zinc-200"
                />
              </div>
              <div className="max-h-60 overflow-y-auto">
                {availableComponents.length === 0 ? (
                  <div className="text-zinc-500 text-xs p-2 text-center">No components found</div>
                ) : (
                  availableComponents.map(([compName, compDef]: [string, any]) => (
                    <div
                      key={compName}
                      onClick={() => {
                        // Create default object based on schema
                        const defaultObj: any = {};
                        if (compDef.properties) {
                          Object.entries(compDef.properties).forEach(([propName, propDef]: [string, any]) => {
                            if (propDef.default !== undefined) {
                              defaultObj[propName] = propDef.default;
                            }
                          });
                        }
                        handleAddChild(compName, defaultObj);
                      }}
                      className="p-2 hover:bg-blue-600/20 cursor-pointer rounded border-b border-zinc-800/50 last:border-0"
                    >
                      <div className="text-blue-400 font-semibold">{compName}</div>
                      <div className="text-zinc-500 text-xs mt-0.5">{compDef.description}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {isAdding && !isComponentsNode && (
            <div className="flex items-center mb-2 ml-4">
              {!isArray && (
                <input
                  autoFocus
                  type="text"
                  placeholder="Key"
                  value={newKey}
                  onChange={(e) => setNewKey(e.target.value)}
                  className="bg-zinc-900 border border-zinc-700 rounded px-2 py-1 text-sm mr-2 w-32 focus:outline-none focus:border-blue-500"
                />
              )}
              <button
                onClick={() => handleAddChild(newKey, isArray ? "" : {})}
                disabled={!isArray && !newKey}
                className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded text-sm disabled:opacity-50"
              >
                Add
              </button>
              <button
                onClick={() => setIsAdding(false)}
                className="ml-2 text-zinc-400 hover:text-white text-sm"
              >
                Cancel
              </button>
            </div>
          )}

          {Object.entries(value).map(([key, childValue]) => (
            <div key={key} className="flex group/item relative">
              <div className="flex-1">
                <TreeNode
                  name={key}
                  value={childValue}
                  onChange={(newVal) => handleChildChange(key, newVal)}
                  path={[...path, key]}
                />
              </div>
              <button
                onClick={() => handleDeleteChild(key)}
                className="absolute right-0 top-1 p-1 text-zinc-600 hover:text-red-400 hover:bg-red-900/20 rounded opacity-0 group-hover/item:opacity-100 transition-opacity"
                title="Remove"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
