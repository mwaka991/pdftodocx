import React, { useState, useRef } from 'react';
import { Upload, File, AlertCircle, X } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  acceptedFormats: string[];
  maxFileSize: string;
  isPdf?: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  acceptedFormats,
  maxFileSize,
  isPdf = false
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const validateAndSelect = (file: File) => {
    setError(null);
    const fileExt = file.name.split('.').pop()?.toUpperCase() || '';
    
    // Check format if specified
    if (acceptedFormats.length > 0 && !acceptedFormats.includes(fileExt) && !acceptedFormats.includes(file.type.split('/')[1]?.toUpperCase())) {
      // Allow general match or if format is in supported list
      const matches = acceptedFormats.some(fmt => file.type.toLowerCase().includes(fmt.toLowerCase()) || fileExt.toLowerCase() === fmt.toLowerCase());
      if (!matches && acceptedFormats[0] !== 'Any') {
        setError(`Unsupported file format. Please upload: ${acceptedFormats.join(', ')}`);
        return;
      }
    }

    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSelect(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-10 sm:p-14 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center ${
          dragOver 
            ? 'border-indigo-600 bg-indigo-50/50 scale-[1.01]' 
            : 'border-zinc-300 hover:border-indigo-400 bg-zinc-50/50 hover:bg-zinc-50'
        }`}
      >
        <input 
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={isPdf ? ".pdf" : "image/*,.pdf"}
          onChange={handleChange}
        />

        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 shadow-sm shadow-indigo-600/10">
          <Upload className="w-8 h-8" />
        </div>

        <h3 className="text-lg font-semibold text-zinc-900 mb-1">
          Choose a file or drag & drop it here
        </h3>
        <p className="text-sm text-zinc-500 max-w-sm mb-6">
          Supports {acceptedFormats.join(', ')} up to {maxFileSize}
        </p>

        <button
          type="button"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-md shadow-indigo-600/25 transition-all duration-200"
        >
          Browse Files
        </button>

        {error && (
          <div className="mt-4 flex items-center gap-2 text-xs text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </div>
  );
};
