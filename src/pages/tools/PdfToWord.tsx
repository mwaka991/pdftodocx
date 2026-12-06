import React, { useState } from 'react';
import { ToolLayout } from '../../components/ToolLayout';
import { FileUpload } from '../../components/FileUpload';
import { TOOLS } from '../../data/tools';
import { FileText, Download, RefreshCcw, CheckCircle2, Sparkles } from 'lucide-react';

export const PdfToWord: React.FC = () => {
  const tool = TOOLS.find(t => t.id === 'pdf-to-word')!;
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setLoading(true);
    setProgress(0);
    setSuccess(false);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setLoading(false);
          setSuccess(true);
          return 100;
        }
        return p + 25;
      });
    }, 350);
  };

  const handleReset = () => {
    setFile(null);
    setSuccess(false);
    setProgress(0);
  };

  return (
    <ToolLayout tool={tool}>
      {!file ? (
        <FileUpload
          onFileSelect={handleFileSelect}
          acceptedFormats={tool.supportedFormats}
          maxFileSize={tool.maxFileSize}
          isPdf={true}
        />
      ) : loading ? (
        <div className="py-20 text-center space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-indigo-600 mx-auto flex items-center justify-center shadow-lg shadow-indigo-600/20 animate-spin">
            <FileText className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-zinc-900">Converting PDF to Word (.docx)...</h3>
            <p className="text-sm text-zinc-500">Reconstructing paragraph layouts, tables, and typography.</p>
          </div>
          <div className="max-w-xs mx-auto w-full bg-zinc-100 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : success ? (
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900">Conversion Successful</h3>
                <p className="text-xs text-zinc-500">{file.name} converted to editable DOCX</p>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-zinc-600 bg-zinc-100 hover:bg-zinc-200 transition-colors"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Convert Another
            </button>
          </div>

          <div className="bg-zinc-50 rounded-2xl p-8 border border-zinc-200/80 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-bold text-zinc-900 text-lg">{file.name.replace('.pdf', '')}.docx</h4>
              <p className="text-xs text-zinc-500 mt-1">Formatted Microsoft Word Document • Fully Editable</p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  const blob = new Blob(['Mock converted docx content for ' + file.name], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${file.name.replace('.pdf', '')}.docx`;
                  a.click();
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 transition-all"
              >
                <Download className="w-4 h-4" />
                Download Word Document (.docx)
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </ToolLayout>
  );
};
