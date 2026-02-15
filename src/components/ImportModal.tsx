import React, { useState, useRef } from "react";
import { UploadIcon } from "./Icons";

interface ImportModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (file: File, mode: "merge" | "replace") => void;
}

const ImportModal: React.FC<ImportModalProps> = ({ open, onClose, onImport }) => {
  const [mode, setMode] = useState<"merge" | "replace">("merge");
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-foreground/30 z-[80] backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
        <div className="bg-popover rounded-2xl shadow-2xl border border-border p-6 max-w-sm w-full">
          <h3 className="font-serif text-lg font-bold mb-4">Import Data</h3>

          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setMode("merge")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold font-sans transition-colors ${mode === "merge" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
            >Merge</button>
            <button
              onClick={() => setMode("replace")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold font-sans transition-colors ${mode === "replace" ? "bg-destructive text-destructive-foreground" : "bg-muted text-muted-foreground"}`}
            >Replace</button>
          </div>

          <p className="text-xs text-muted-foreground mb-4 font-sans">
            {mode === "merge" ? "Data baru ditambahkan, data lama tetap." : "Semua data diganti dengan file import."}
          </p>

          <input
            ref={inputRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={e => setFile(e.target.files?.[0] || null)}
          />
          <button
            onClick={() => inputRef.current?.click()}
            className="w-full py-3 rounded-lg border-2 border-dashed border-border flex items-center justify-center gap-2 text-sm font-sans text-muted-foreground hover:bg-muted/50 mb-4"
          >
            <UploadIcon size={18} />
            {file ? file.name : "Pilih file JSON"}
          </button>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-lg bg-muted text-foreground font-semibold text-sm font-sans">Batal</button>
            <button
              onClick={() => { if (file) { onImport(file, mode); onClose(); } }}
              disabled={!file}
              className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm font-sans disabled:opacity-40"
            >Import</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImportModal;
