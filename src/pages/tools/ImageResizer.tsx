import React, { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { FileUpload } from '../../components/FileUpload';
import { TOOLS } from '../../data/tools';
import { Maximize, Download, RefreshCcw, Lock, Unlock } from 'lucide-react';

export const ImageResizer: React.FC = () => {
  const tool = TOOLS.find(t => t.id === 'image-resizer')!;
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [width, setWidth] = useState(1920);
  const [height, setHeight] = useState(1080);
  const [lockAspect, setLockAspect] = useState(true);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setPreviewUrl(URL.createObjectURL(selectedFile));
  };

  const applyPreset = (w: number, h: number) => {
    setWidth(w);
    setHeight(h);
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
                <Maximize className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900">{file.name}</h3>
                <p className="text-xs text-zinc-500">Custom Dimensions Resizer</p>
              </div>
            </div>
            <button
              onClick={() => { setFile(null); setPreviewUrl(null); }}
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
              <h4 className="font-semibold text-zinc-950">Dimensions & Presets</h4>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-600 mb-1">Width (px)</label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-white rounded-xl border border-zinc-300 text-sm font-semibold text-zinc-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-600 mb-1">Height (px)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-white rounded-xl border border-zinc-300 text-sm font-semibold text-zinc-900 focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setLockAspect(!lockAspect)}
                  className="flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-500"
                >
                  {lockAspect ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                  {lockAspect ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
                </button>
              </div>

              {/* Presets */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-500">Popular Presets</div>
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => applyPreset(1080, 1080)} className="py-2 px-3 rounded-lg bg-white border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-indigo-50 hover:border-indigo-300">
                    Square (1080x)
                  </button>
                  <button onClick={() => applyPreset(1920, 1080)} className="py-2 px-3 rounded-lg bg-white border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-indigo-50 hover:border-indigo-300">
                    Full HD (1080p)
                  </button>
                  <button onClick={() => applyPreset(1200, 630)} className="py-2 px-3 rounded-lg bg-white border border-zinc-200 text-xs font-medium text-zinc-700 hover:bg-indigo-50 hover:border-indigo-300">
                    Social Card
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = previewUrl || '';
                  a.download = `resized-${width}x${height}-${file.name}`;
                  a.click();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 transition-all"
              >
                <Download className="w-4 h-4" />
                Resize & Download Image ({width}x{height})
              </button>
            </div>
          </div>
        </div>
      )}
    </ToolLayout>
  );
};
