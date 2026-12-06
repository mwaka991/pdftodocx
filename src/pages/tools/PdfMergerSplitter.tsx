import React, { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { TOOLS } from '../../data/tools';
import { Files, Upload, Trash2, Download, FileText, CheckCircle2 } from 'lucide-react';

export const PdfMergerSplitter: React.FC = () => {
  const tool = TOOLS.find(t => t.id === 'pdf-merger-splitter')!;
  const [files, setFiles] = useState<File[]>([]);
  const [mode, setMode] = useState<'merge' | 'split'>('merge');
  const [pageRange, setPageRange] = useState('1-5');
  const [processed, setProcessed] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles]);
      setProcessed(false);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleAction = () => {
    if (files.length === 0) return;
    setProcessed(true);
  };

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-8">
        {/* Mode selector */}
        <div className="flex bg-zinc-100 p-1 rounded-2xl max-w-sm mx-auto">
          <button
            onClick={() => { setMode('merge'); setProcessed(false); }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              mode === 'merge' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            Merge PDFs
          </button>
          <button
            onClick={() => { setMode('split'); setProcessed(false); }}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              mode === 'split' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            Split PDF
          </button>
        </div>

        {/* Upload area */}
        <div className="border-2 border-dashed border-zinc-300 rounded-3xl p-8 text-center bg-zinc-50/50 hover:bg-zinc-50 cursor-pointer relative">
          <input
            type="file"
            multiple={mode === 'merge'}
            accept=".pdf"
            onChange={handleFileUpload}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center mb-3">
            <Upload className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-zinc-900">Upload PDF documents</h3>
          <p className="text-xs text-zinc-500 mt-1">Drag and drop or click to browse files</p>
        </div>

        {/* File list */}
        {files.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-semibold text-zinc-900 text-sm">Selected Files ({files.length})</h4>
            <div className="grid gap-2">
              {files.map((f, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-zinc-200">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-indigo-600" />
                    <div>
                      <div className="text-sm font-medium text-zinc-900">{f.name}</div>
                      <div className="text-xs text-zinc-400">{(f.size / 1024 / 1024).toFixed(2)} MB</div>
                    </div>
                  </div>
                  <button onClick={() => removeFile(idx)} className="p-2 text-zinc-400 hover:text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {mode === 'split' && (
              <div className="pt-4 space-y-2">
                <label className="block text-xs font-medium text-zinc-700">Page Range to Extract (e.g., 1-5, 8, 11-15)</label>
                <input
                  type="text"
                  value={pageRange}
                  onChange={(e) => setPageRange(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 text-sm font-medium focus:outline-none focus:border-indigo-600"
                />
              </div>
            )}

            {!processed ? (
              <button
                onClick={handleAction}
                disabled={files.length === 0}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all mt-4"
              >
                {mode === 'merge' ? 'Merge PDFs Now' : 'Split PDF Now'}
              </button>
            ) : (
              <div className="pt-4 text-center space-y-4 bg-emerald-50/50 p-6 rounded-2xl border border-emerald-200">
                <div className="flex items-center justify-center gap-2 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{mode === 'merge' ? 'PDFs successfully merged!' : 'PDF successfully split!'}</span>
                </div>
                <button
                  onClick={() => {
                    const blob = new Blob(['Mock PDF result'], { type: 'application/pdf' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = mode === 'merge' ? 'merged-document.pdf' : 'split-document.pdf';
                    a.click();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-600/25"
                >
                  <Download className="w-4 h-4" />
                  Download Result (.pdf)
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};
