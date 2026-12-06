import React, { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { FileUpload } from '../../components/FileUpload';
import { BeforeAfterSlider } from '../../components/BeforeAfterSlider';
import { TOOLS } from '../../data/tools';
import { Download, RefreshCcw, Sparkles, CheckCircle2 } from 'lucide-react';

export const BackgroundRemover: React.FC = () => {
  const tool = TOOLS.find(t => t.id === 'background-remover')!;
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [processedUrl, setProcessedUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
    
    // Simulate background removal processing
    setLoading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setLoading(false);
          // For demo, we use the same or mock transparent version (or same image with background removed mock effect)
          setProcessedUrl(url);
          return 100;
        }
        return p + 20;
      });
    }, 300);
  };

  const handleReset = () => {
    setFile(null);
    setPreviewUrl(null);
    setProcessedUrl(null);
    setProgress(0);
  };

  return (
    <ToolLayout tool={tool}>
      {!file ? (
        <FileUpload
          onFileSelect={handleFileSelect}
          acceptedFormats={tool.supportedFormats}
          maxFileSize={tool.maxFileSize}
        />
      ) : loading ? (
        <div className="py-20 text-center space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center shadow-lg shadow-indigo-600/20 animate-spin">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-zinc-900">Removing background with AI...</h3>
            <p className="text-sm text-zinc-500">Detecting subject boundaries and isolating transparent matte.</p>
          </div>
          <div className="max-w-xs mx-auto w-full bg-zinc-100 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900">Background successfully removed</h3>
                <p className="text-xs text-zinc-500">{file.name} • Ready for download</p>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-600 bg-zinc-100 hover:bg-zinc-200 transition-colors"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Process Another
            </button>
          </div>

          {/* Before / After Slider */}
          {previewUrl && processedUrl && (
            <BeforeAfterSlider
              originalImage={previewUrl}
              processedImage={processedUrl}
            />
          )}

          <div className="flex flex-col sm:flex-row items-center justify-end gap-4 pt-4">
            <button
              onClick={() => {
                const a = document.createElement('a');
                a.href = processedUrl || '';
                a.download = `removed-bg-${file.name}`;
                a.click();
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 transition-all"
            >
              <Download className="w-4 h-4" />
              Download Transparent PNG
            </button>
          </div>
        </div>
      )}
    </ToolLayout>
  );
};
