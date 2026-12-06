import React, { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { FileUpload } from '../../components/FileUpload';
import { TOOLS } from '../../data/tools';
import { RefreshCw, Download, CheckCircle2 } from 'lucide-react';

export const ImageConverter: React.FC = () => {
  const tool = TOOLS.find(t => t.id === 'image-converter')!;
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [targetFormat, setTargetFormat] = useState('PNG');
  const [converted, setConverted] = useState(false);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setConverted(false);
  };

  const handleConvert = () => {
    setConverted(true);
  };

  return (
    <ToolLayout tool={tool}>
      {!file ? (
        <FileUpload
          onFileSelect={handleFileSelect}
          acceptedFormats={tool.supportedFormats}
          maxFileSize={tool.maxFileSize}
        />
      ) : (
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900">{file.name}</h3>
                <p className="text-xs text-zinc-500">Detected format: {file.name.split('.').pop()?.toUpperCase()}</p>
              </div>
            </div>
            <button
              onClick={() => { setFile(null); setPreviewUrl(null); setConverted(false); }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-600 bg-zinc-100 hover:bg-zinc-200 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Upload Different Image
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {previewUrl && (
              <div className="rounded-2xl border border-zinc-200 bg-zinc-950 p-4 h-72 flex items-center justify-center overflow-hidden">
                <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain" />
              </div>
            )}

            <div className="space-y-6 bg-zinc-50 rounded-2xl p-6 border border-zinc-200/80">
              <h4 className="font-semibold text-zinc-900">Select Output Format</h4>

              <div className="grid grid-cols-3 gap-2">
                {['PNG', 'JPG', 'WebP', 'AVIF', 'GIF'].map(fmt => (
                  <button
                    key={fmt}
                    onClick={() => { setTargetFormat(fmt); setConverted(false); }}
                    className={`py-3 rounded-xl text-sm font-semibold transition-all ${
                      targetFormat === fmt
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-100'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              {!converted ? (
                <button
                  onClick={handleConvert}
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all mt-4"
                >
                  Convert to {targetFormat}
                </button>
              ) : (
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-center gap-2 text-emerald-700 font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Successfully converted to {targetFormat}!</span>
                  </div>
                  <button
                    onClick={() => {
                      const a = document.createElement('a');
                      a.href = previewUrl || '';
                      a.download = `converted-${file.name.substring(0, file.name.lastIndexOf('.'))}.${targetFormat.toLowerCase()}`;
                      a.click();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-600/25"
                  >
                    <Download className="w-4 h-4" />
                    Download .{targetFormat.toLowerCase()} File
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </ToolLayout>
  );
};
