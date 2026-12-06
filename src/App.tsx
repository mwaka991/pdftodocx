/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Upload, CheckCircle2, Download, X, FileText, Minimize2, Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  const [activeService, setActiveService] = useState<'image-uploader' | 'pdf-to-docx' | 'compress-images' | 'background-remover'>('image-uploader');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [jobStatus, setJobStatus] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Poll or listen to SSE events when jobId changes
  useEffect(() => {
    if (!jobId) return;

    const eventSource = new EventSource(`/api/v1/jobs/${jobId}/events`);

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setJobStatus(data);
        if (data.status === 'completed' || data.status === 'failed') {
          eventSource.close();
        }
      } catch (err) {
        console.error('Failed to parse SSE event', err);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
      // Fallback polling if SSE drops
      const interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/v1/jobs/${jobId}`);
          const data = await res.json();
          setJobStatus(data);
          if (data.status === 'completed' || data.status === 'failed') {
            clearInterval(interval);
          }
        } catch (e) {
          console.error(e);
        }
      }, 1000);
      return () => clearInterval(interval);
    };

    return () => {
      eventSource.close();
    };
  }, [jobId]);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setErrorMsg(null);
    setJobId(null);
    setJobStatus(null);

    let endpoint = '/api/v1/jobs/image-compression';
    if (activeService === 'background-remover') {
      endpoint = '/api/v1/jobs/background-removal';
    } else if (activeService === 'pdf-to-docx') {
      endpoint = '/api/v1/jobs/pdf-to-docx';
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.job_id) {
        setJobId(data.job_id);
        setJobStatus(data);
      } else {
        setErrorMsg(data.error?.message || 'Failed to start processing job.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Network error while uploading file.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setJobId(null);
    setJobStatus(null);
    setErrorMsg(null);
  };

  const getServiceDetails = () => {
    switch (activeService) {
      case 'pdf-to-docx':
        return {
          title: 'PDF to DOCX Converter!',
          desc: 'Convert PDF documents into fully editable Word files with preserved layouts, fonts, and tables.',
          btnText: 'Upload PDF File',
          accept: '.pdf'
        };
      case 'compress-images':
        return {
          title: 'Compress Images!',
          desc: 'Reduce your image file sizes by up to 80% without losing visual quality. Fast, lossless optimization.',
          btnText: 'Upload Image to Compress',
          accept: 'image/*'
        };
      case 'background-remover':
        return {
          title: 'Free Background Remover!',
          desc: 'Remove image backgrounds automatically with AI precision and export high-resolution transparent PNG files.',
          btnText: 'Upload Image for BG Removal',
          accept: 'image/*'
        };
      default:
        return {
          title: 'Free Image Uploader!',
          desc: 'Quickly upload, edit, and share your photos with savantPIC’s image uploader—perfect for social posts, product listings, and beyond!',
          btnText: 'Upload Image',
          accept: 'image/*,.pdf'
        };
    }
  };

  const currentService = getServiceDetails();

  return (
    <div className="min-h-screen lg:h-screen w-full lg:overflow-hidden flex flex-col p-3 sm:p-5 bg-[#fffeef] text-[#2b2b2b] font-['Inter',sans-serif]">
      <style>{`
        :root {
          --bg: #fffeef;
          --ink: #2b2b2b;
          --accent: #7b61ff;
          --ink-faint: rgba(43, 43, 43, 0.05);
        }
        .font-gaegu { font-family: 'Gaegu', cursive; }
        .font-mono-jb { font-family: 'JetBrains Mono', monospace; }
        .btn-editorial {
          background: var(--accent);
          color: #fff;
          padding: 1.25rem 2rem;
          border-radius: 20px;
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          font-size: 1rem;
          border: 3px solid var(--ink);
          cursor: pointer;
          box-shadow: 6px 6px 0 var(--ink);
          transition: all 0.1s;
        }
        .btn-editorial:active {
          transform: translate(4px, 4px);
          box-shadow: 2px 2px 0 var(--ink);
        }
        .process-item {
          padding: 1.25rem 1.5rem;
          border: 3px solid var(--ink);
          border-radius: 20px;
          position: relative;
          background: #fff;
          cursor: pointer;
          transition: transform 0.2s, background-color 0.2s;
        }
        .process-item:hover {
          background-color: #f7f5d4;
        }
        .process-item:nth-child(even) {
          transform: rotate(0.5deg);
          background: var(--bg);
        }
        .process-item:nth-child(odd) {
          transform: rotate(-0.5deg);
        }
      `}</style>

      <div className="border-[3px] border-[#2b2b2b] bg-white flex-1 flex flex-col rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-[8px_8px_0px_rgba(43,43,43,0.05)] sm:shadow-[12px_12px_0px_rgba(43,43,43,0.05)]">
        
        {/* Header */}
        <header className="px-6 sm:px-10 py-4 sm:py-6 flex justify-between items-center border-b-[3px] border-[#2b2b2b] bg-[#fffeef] shrink-0">
          <div className="font-gaegu text-2xl sm:text-[2.2rem] text-[#7b61ff] cursor-pointer" onClick={() => { setActiveService('image-uploader'); handleReset(); }}>
            savantPICeditor
          </div>
          <a 
            href="https://daviskavenuke-simba-two.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-mono-jb text-xs font-bold shadow-md transition-all"
          >
            davis
          </a>
        </header>

        {/* Main Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-2 flex-1 overflow-y-auto">
          
          {/* Hero Section */}
          <section className="p-6 sm:p-10 lg:p-16 border-b lg:border-b-0 lg:border-r-[3px] border-[#2b2b2b] flex flex-col justify-center">
            
            <h1 className="font-gaegu text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] mb-4 sm:mb-6 transform rotate-[-1deg]">
              {currentService.title}
            </h1>

            <p className="text-base sm:text-[1.1rem] leading-[1.6] mb-6 sm:mb-8 max-w-[440px]">
              {currentService.desc}
            </p>

            <div 
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <input 
                ref={fileInputRef}
                accept={currentService.accept} 
                className="hidden" 
                type="file" 
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileSelect(e.target.files[0]);
                  }
                }}
              />

              {!selectedFile ? (
                <div>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-editorial flex items-center justify-center gap-3 w-full sm:w-auto"
                  >
                    <Upload className="w-5 h-5" />
                    {currentService.btnText}
                  </button>
                  <div className="mt-3 font-mono-jb text-[0.75rem] opacity-60">...or just drag 'em right here!</div>
                  {errorMsg && (
                    <div className="mt-3 flex items-center gap-2 text-xs text-rose-600 bg-rose-50 px-3 py-2 rounded-xl border border-rose-200">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                </div>
              ) : jobStatus && jobStatus.status !== 'completed' && jobStatus.status !== 'failed' ? (
                <div className="bg-white p-6 rounded-2xl border-2 border-[#2b2b2b] space-y-4 max-w-md shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="font-mono-jb text-xs font-bold text-indigo-600 uppercase tracking-wider">
                      {jobStatus.stage || 'Processing'}
                    </div>
                    <div className="font-mono-jb text-xs font-bold">
                      {jobStatus.progress}%
                    </div>
                  </div>
                  <div className="w-full bg-zinc-100 rounded-full h-3 overflow-hidden border border-zinc-300">
                    <div 
                      className="bg-[#7b61ff] h-3 rounded-full transition-all duration-300"
                      style={{ width: `${jobStatus.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-zinc-600 font-medium">
                    {jobStatus.message || 'Processing your file securely on backend...'}
                  </p>
                </div>
              ) : jobStatus && jobStatus.status === 'completed' ? (
                <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-[#2b2b2b] space-y-4 max-w-md shadow-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{jobStatus.message || 'Processing Successful!'}</span>
                    </div>
                    <button onClick={handleReset} className="p-1 rounded-full hover:bg-zinc-100">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {activeService !== 'pdf-to-docx' && (
                    <div className="h-36 rounded-xl bg-zinc-950 flex items-center justify-center overflow-hidden border border-zinc-200">
                      <div className="text-white text-xs font-mono">Processed Output Ready</div>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <a 
                      href={jobStatus.download_url}
                      className="flex-1 py-3 rounded-xl bg-[#7b61ff] hover:bg-[#6c22cb] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <Download className="w-4 h-4" /> Download Result
                    </a>
                    <button 
                      onClick={handleReset}
                      className="px-4 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold text-xs transition-all"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : jobStatus && jobStatus.status === 'failed' ? (
                <div className="bg-rose-50 p-6 rounded-2xl border-2 border-rose-300 space-y-3 max-w-md">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
                    <AlertCircle className="w-5 h-5" />
                    <span>Processing Failed</span>
                  </div>
                  <p className="text-xs text-rose-600">{jobStatus.error || 'An error occurred during file processing.'}</p>
                  <button onClick={handleReset} className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs">
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="py-6 font-mono-jb text-sm text-zinc-500">Initializing job queue...</div>
              )}
            </div>

            <div className="mt-8 sm:mt-12 font-mono-jb text-[0.7rem] sm:text-[0.75rem] opacity-60">
              Learn about upload formats and requirements. <br />
              <a href="#privacy" className="text-[#7b61ff] underline">Our Privacy Policy</a>
            </div>
          </section>

          {/* Content Section (Clickable Service Cards) */}
          <section className="p-6 sm:p-10 lg:p-16 bg-white flex flex-col justify-center">
            <div className="grid gap-4 sm:gap-6">
              
              {/* Card 1: pdf to docx */}
              <div 
                onClick={() => { setActiveService('pdf-to-docx'); handleReset(); }}
                className={`process-item ${activeService === 'pdf-to-docx' ? 'ring-4 ring-[#7b61ff]' : ''}`}
              >
                <span className="absolute -top-3 left-5 bg-[#7b61ff] text-white px-3 py-1 border-[3px] border-[#2b2b2b] rounded-[8px] font-mono-jb font-extrabold text-[0.65rem]">
                  SERVICE 01
                </span>
                <div className="flex items-center gap-2.5 mb-1">
                  <FileText className="w-5 h-5 text-[#7b61ff]" />
                  <h3 className="font-gaegu text-2xl sm:text-[1.6rem]">pdf to docx</h3>
                </div>
                <p className="text-[0.85rem] leading-[1.4] opacity-80">
                  Convert PDF documents into fully editable Word files with preserved layouts, fonts, and tables.
                </p>
              </div>

              {/* Card 2: compress images */}
              <div 
                onClick={() => { setActiveService('compress-images'); handleReset(); }}
                className={`process-item ${activeService === 'compress-images' ? 'ring-4 ring-[#7b61ff]' : ''}`}
              >
                <span className="absolute -top-3 left-5 bg-[#7b61ff] text-white px-3 py-1 border-[3px] border-[#2b2b2b] rounded-[8px] font-mono-jb font-extrabold text-[0.65rem]">
                  SERVICE 02
                </span>
                <div className="flex items-center gap-2.5 mb-1">
                  <Minimize2 className="w-5 h-5 text-[#7b61ff]" />
                  <h3 className="font-gaegu text-2xl sm:text-[1.6rem]">compress images</h3>
                </div>
                <p className="text-[0.85rem] leading-[1.4] opacity-80">
                  Upload images and compress them instantly to reduce file size without losing visual quality.
                </p>
              </div>

              {/* Card 3: free background remover */}
              <div 
                onClick={() => { setActiveService('background-remover'); handleReset(); }}
                className={`process-item ${activeService === 'background-remover' ? 'ring-4 ring-[#7b61ff]' : ''}`}
              >
                <span className="absolute -top-3 left-5 bg-[#7b61ff] text-white px-3 py-1 border-[3px] border-[#2b2b2b] rounded-[8px] font-mono-jb font-extrabold text-[0.65rem]">
                  SERVICE 03
                </span>
                <div className="flex items-center gap-2.5 mb-1">
                  <Sparkles className="w-5 h-5 text-[#7b61ff]" />
                  <h3 className="font-gaegu text-2xl sm:text-[1.6rem]">free background remover</h3>
                </div>
                <p className="text-[0.85rem] leading-[1.4] opacity-80">
                  Remove image backgrounds automatically with AI precision and export transparent PNGs.
                </p>
              </div>

            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="px-6 sm:px-10 py-3 sm:py-4 border-t-[3px] border-[#2b2b2b] flex flex-col sm:flex-row justify-between gap-2 font-mono-jb text-[0.65rem] font-bold bg-[#fffeef] shrink-0">
          <div>SAVANTPIC // ALL-IN-ONE SYSTEM</div>
          <div>STAY CREATIVE © 2026</div>
        </footer>

      </div>
    </div>
  );
}
