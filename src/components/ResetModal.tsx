import React, { useState } from "react";

interface ResetModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ResetModal: React.FC<ResetModalProps> = ({ open, onClose, onConfirm }) => {
  const [text, setText] = useState("");

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-foreground/30 z-[80] backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
        <div className="bg-popover rounded-2xl shadow-2xl border border-border p-6 max-w-sm w-full">
          <h3 className="font-serif text-lg font-bold text-destructive mb-2">Reset Semua Data</h3>
          <p className="text-sm text-muted-foreground mb-4 font-sans">
            Semua data akan dihapus permanen. Ketik <strong>RESET</strong> untuk konfirmasi.
          </p>
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Ketik RESET"
            className="w-full p-3 rounded-lg border border-border bg-muted/50 text-sm font-sans mb-4"
          />
          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-2.5 rounded-lg bg-muted text-foreground font-semibold text-sm font-sans">Batal</button>
            <button
              onClick={() => { if (text === "RESET") { onConfirm(); onClose(); setText(""); } }}
              disabled={text !== "RESET"}
              className="flex-1 py-2.5 rounded-lg bg-destructive text-destructive-foreground font-semibold text-sm font-sans disabled:opacity-40"
            >Hapus Semua</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ResetModal;
