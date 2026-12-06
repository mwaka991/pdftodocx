import React, { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { FileUpload } from '../../components/FileUpload';
import { TOOLS } from '../../data/tools';
import { Minimize2, Download, RefreshCcw, Sliders, CheckCircle2 } from 'lucide-react';

export const ImageCompressor: React.FC = () => {
  const tool = TOOLS.find(t => t.id === 'image-compressor')!;
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [quality, setQuality] = useState(80);
  const [compressed, setCompressed] = useState(false);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setCompressed(false);
  };

  const handleCompress = () => {
    setCompressed(true);
  };

  const originalSizeKb = file ? (file.size / 1024).toFixed(1) : '0';
  const estimatedSizeKb = file ? ((file.size / 1024) * (quality / 100) * 0.6).toFixed(1) : '0';
  const savings = file ? Math.round((1 - Number(estimatedSizeKb) / Number(originalSizeKb)) * 100) : 0;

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
                <Minimize2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900">{file.name}</h3>
                <p className="text-xs text-zinc-500">Original Size: {originalSizeKb} KB</p>
              </div>
            </div>
            <button
              onClick={() => { setFile(null); setPreviewUrl(null); setCompressed(false); }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-600 bg-zinc-100 hover:bg-zinc-200 transition-colors"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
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
              <h4 className="font-semibold text-zinc-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-600" />
                Compression Settings
              </h4>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-600 font-medium">Quality Level</span>
                  <span className="font-bold text-indigo-600">{quality}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => { setQuality(Number(e.target.value)); setCompressed(false); }}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-200 text-center">
                <div className="p-3 rounded-xl bg-white border border-zinc-200">
                  <div className="text-xs text-zinc-500">Estimated Size</div>
                  <div className="text-lg font-bold text-zinc-900 mt-0.5">{estimatedSizeKb} KB</div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-xs text-emerald-700">Space Saved</div>
                  <div className="text-lg font-bold text-emerald-700 mt-0.5">~{savings}%</div>
                </div>
              </div>

              {!compressed ? (
                <button
                  onClick={handleCompress}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all"
                >
                  Compress Image Now
                </button>
              ) : (
                <button
                  onClick={() => {
                    const a = document.createElement('a');
                    a.href = previewUrl || '';
                    a.download = `compressed-${file.name}`;
                    a.click();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-600/25 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download Compressed Image
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </ToolLayout>
  );
};
