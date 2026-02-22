import React from "react";
import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  content: string;
  onChange: (value: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ content, onChange }) => {
  return (
    <div className="w-full h-full">
      <Editor
        height="100%"
        defaultLanguage="json"
        theme="vs-dark"
        value={content}
        onChange={(value) => onChange(value || "")}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          wordWrap: "on",
          formatOnPaste: true,
          formatOnType: true,
        }}
      />
    </div>
  );
};
