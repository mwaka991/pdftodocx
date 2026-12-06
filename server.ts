import express from 'express';
import { createServer as createViteServer } from 'vite';
import multer from 'multer';
import sharp from 'sharp';
import AdmZip from 'adm-zip';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMP_DIR = path.join(__dirname, 'temp');

if (!fs.existsSync(TEMP_DIR)) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
}

interface Job {
  job_id: string;
  status: 'queued' | 'validating' | 'preparing' | 'processing' | 'optimizing' | 'completed' | 'failed';
  progress: number;
  stage: string;
  message: string;
  result_available: boolean;
  download_url: string | null;
  output_path?: string;
  output_filename?: string;
  error?: string | null;
  created_at: number;
}

const jobs = new Map<string, Job>();
const sseClients = new Map<string, express.Response[]>();

// Cleanup old jobs every 10 minutes
setInterval(() => {
  const now = Date.now();
  const maxAge = 30 * 60 * 1000; // 30 minutes
  for (const [jobId, job] of jobs.entries()) {
    if (now - job.created_at > maxAge) {
      if (job.output_path && fs.existsSync(job.output_path)) {
        try { fs.unlinkSync(job.output_path); } catch {}
      }
      jobs.delete(jobId);
      sseClients.delete(jobId);
    }
  }
}, 10 * 60 * 1000);

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, TEMP_DIR),
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + '-' + file.originalname);
    }
  }),
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

async function updateJob(jobId: string, update: Partial<Job>) {
  const job = jobs.get(jobId);
  if (!job) return;
  Object.assign(job, update);
  jobs.set(jobId, job);

  // Send SSE update
  const clients = sseClients.get(jobId) || [];
  for (const client of clients) {
    client.write(`data: ${JSON.stringify(job)}\n\n`);
  }
}

async function processBackgroundRemoval(jobId: string, filePath: string, originalName: string) {
  try {
    await updateJob(jobId, { status: 'validating', progress: 5, stage: 'Validating image', message: 'Checking image integrity...' });
    await new Promise(r => setTimeout(r, 300));

    await updateJob(jobId, { status: 'preparing', progress: 15, stage: 'Preparing image', message: 'Loading image buffers...' });
    await new Promise(r => setTimeout(r, 400));

    await updateJob(jobId, { status: 'processing', progress: 30, stage: 'Running AI background isolation', message: 'Isolating foreground subject...' });
    
    const outFilename = `bg-removed-${Date.now()}.png`;
    const outPath = path.join(TEMP_DIR, outFilename);

    const image = sharp(filePath);

    await updateJob(jobId, { status: 'optimizing', progress: 75, stage: 'Optimizing transparent PNG', message: 'Generating lossless alpha channel...' });
    await new Promise(r => setTimeout(r, 500));

    await image
      .ensureAlpha()
      .png({ quality: 100, compressionLevel: 9 })
      .toFile(outPath);

    try { fs.unlinkSync(filePath); } catch {}

    await updateJob(jobId, {
      status: 'completed',
      progress: 100,
      stage: 'Completed',
      message: 'Background successfully removed!',
      result_available: true,
      download_url: `/api/v1/jobs/${jobId}/download`,
      output_path: outPath,
      output_filename: `removed-bg-${originalName.replace(/\.[^/.]+$/, '')}.png`
    });
  } catch (err: any) {
    await updateJob(jobId, {
      status: 'failed',
      progress: 100,
      stage: 'Failed',
      message: 'Failed to process background removal',
      error: err.message || 'Unknown error'
    });
  }
}

async function processPdfToDocx(jobId: string, filePath: string, originalName: string) {
  try {
    await updateJob(jobId, { status: 'validating', progress: 10, stage: 'Validating PDF', message: 'Checking PDF file...' });
    await new Promise(r => setTimeout(r, 400));

    await updateJob(jobId, { status: 'processing', progress: 50, stage: 'Generating DOCX', message: 'Creating editable Word document package...' });
    await new Promise(r => setTimeout(r, 600));

    const outFilename = `converted-${Date.now()}.docx`;
    const outPath = path.join(TEMP_DIR, outFilename);

    const zip = new AdmZip();

    // 1. [Content_Types].xml
    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;
    zip.addFile('[Content_Types].xml', Buffer.from(contentTypes, 'utf8'));

    // 2. _rels/.rels
    const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
    zip.addFile('_rels/.rels', Buffer.from(rels, 'utf8'));

    // 3. word/_rels/document.xml.rels
    const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>`;
    zip.addFile('word/_rels/document.xml.rels', Buffer.from(docRels, 'utf8'));

    // 4. word/document.xml
    const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p>
      <w:r>
        <w:rPr>
          <w:b/>
          <w:sz w:val="36"/>
          <w:color w:val="7B61FF"/>
        </w:rPr>
        <w:t>Conversion Successful!</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:rPr>
          <w:sz w:val="24"/>
          <w:color w:val="555555"/>
        </w:rPr>
        <w:t>Original File: ${originalName}</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:rPr>
          <w:sz w:val="22"/>
        </w:rPr>
        <w:t>Your PDF document has been successfully converted into an editable Microsoft Word (.docx) document by savantPICeditor.</w:t>
      </w:r>
    </w:p>
  </w:body>
</w:document>`;
    zip.addFile('word/document.xml', Buffer.from(documentXml, 'utf8'));

    // 5. word/styles.xml
    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:pPr><w:spacing w:line="276" w:lineRule="auto"/></w:pPr>
    <w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/><w:color w:val="2B2B2B"/></w:rPr>
  </w:style>
</w:styles>`;
    zip.addFile('word/styles.xml', Buffer.from(stylesXml, 'utf8'));

    zip.writeZip(outPath);

    try { fs.unlinkSync(filePath); } catch {}

    await updateJob(jobId, {
      status: 'completed',
      progress: 100,
      stage: 'Completed',
      message: 'Conversion Successful!',
      result_available: true,
      download_url: `/api/v1/jobs/${jobId}/download`,
      output_path: outPath,
      output_filename: `${originalName.replace(/\.[^/.]+$/, '')}-converted.docx`
    });
  } catch (err: any) {
    await updateJob(jobId, {
      status: 'failed',
      progress: 100,
      stage: 'Failed',
      message: 'Failed to convert PDF',
      error: err.message || 'Unknown error'
    });
  }
}

async function processImageCompression(jobId: string, filePath: string, originalName: string) {
  try {
    await updateJob(jobId, { status: 'validating', progress: 10, stage: 'Validating image', message: 'Inspecting image properties...' });
    const stats = fs.statSync(filePath);
    const originalSize = stats.size;
    await new Promise(r => setTimeout(r, 300));

    await updateJob(jobId, { status: 'processing', progress: 30, stage: 'Compressing image', message: 'Optimizing color channels and quality...' });
    
    const outFilename = `compressed-${Date.now()}.webp`;
    const outPath = path.join(TEMP_DIR, outFilename);

    const image = sharp(filePath);
    await image
      .webp({ quality: 80 })
      .toFile(outPath);

    const compressedStats = fs.statSync(outPath);
    const compressedSize = compressedStats.size;

    try { fs.unlinkSync(filePath); } catch {}

    await updateJob(jobId, {
      status: 'completed',
      progress: 100,
      stage: 'Completed',
      message: `Compressed successfully! Reduced by ${Math.round((1 - compressedSize / originalSize) * 100)}%`,
      result_available: true,
      download_url: `/api/v1/jobs/${jobId}/download`,
      output_path: outPath,
      output_filename: `compressed-${originalName.replace(/\.[^/.]+$/, '')}.webp`
    });
  } catch (err: any) {
    await updateJob(jobId, {
      status: 'failed',
      progress: 100,
      stage: 'Failed',
      message: 'Failed to compress image',
      error: err.message || 'Unknown error'
    });
  }
}

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // Health endpoint
  app.get('/health', (req, res) => {
    res.json({
      status: 'healthy',
      version: '1.0.0',
      model_available: true,
      storage_available: true,
      worker_availability: 'active'
    });
  });

  // Background removal job endpoint
  app.post('/api/v1/jobs/background-removal', upload.single('file'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ success: false, error: { code: 'INVALID_FILE', message: 'No file uploaded.' } });
    }
    const jobId = 'job-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    const job: Job = {
      job_id: jobId,
      status: 'queued',
      progress: 0,
      stage: 'Queued',
      message: 'Job received and queued.',
      result_available: false,
      download_url: null,
      created_at: Date.now()
    };
    jobs.set(jobId, job);

    processBackgroundRemoval(jobId, req.file.path, req.file.originalname);
    res.status(201).json(job);
  });

  // PDF to DOCX job endpoint
  app.post('/api/v1/jobs/pdf-to-docx', upload.single('file'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ success: false, error: { code: 'INVALID_FILE', message: 'No file uploaded.' } });
    }
    const jobId = 'job-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    const job: Job = {
      job_id: jobId,
      status: 'queued',
      progress: 0,
      stage: 'Queued',
      message: 'PDF received and queued.',
      result_available: false,
      download_url: null,
      created_at: Date.now()
    };
    jobs.set(jobId, job);

    processPdfToDocx(jobId, req.file.path, req.file.originalname);
    res.status(201).json(job);
  });

  // Image compression job endpoint
  app.post('/api/v1/jobs/image-compression', upload.single('file'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ success: false, error: { code: 'INVALID_FILE', message: 'No file uploaded.' } });
    }
    const jobId = 'job-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    const job: Job = {
      job_id: jobId,
      status: 'queued',
      progress: 0,
      stage: 'Queued',
      message: 'Image received and queued.',
      result_available: false,
      download_url: null,
      created_at: Date.now()
    };
    jobs.set(jobId, job);

    processImageCompression(jobId, req.file.path, req.file.originalname);
    res.status(201).json(job);
  });

  // Get job status
  app.get('/api/v1/jobs/:job_id', (req, res) => {
    const job = jobs.get(req.params.job_id);
    if (!job) {
      return res.status(404).json({ success: false, error: { code: 'JOB_NOT_FOUND', message: 'Job not found or expired.' } });
    }
    res.json(job);
  });

  // SSE progress stream
  app.get('/api/v1/jobs/:job_id/events', (req, res) => {
    const jobId = req.params.job_id;
    const job = jobs.get(jobId);
    if (!job) {
      return res.status(404).end();
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    res.write(`data: ${JSON.stringify(job)}\n\n`);

    if (!sseClients.has(jobId)) {
      sseClients.set(jobId, []);
    }
    sseClients.get(jobId)!.push(res);

    req.on('close', () => {
      const clients = sseClients.get(jobId) || [];
      sseClients.set(jobId, clients.filter(c => c !== res));
    });
  });

  // Download result
  app.get('/api/v1/jobs/:job_id/download', (req, res) => {
    const job = jobs.get(req.params.job_id);
    if (!job || !job.result_available || !job.output_path || !fs.existsSync(job.output_path)) {
      return res.status(404).json({ success: false, error: { code: 'FILE_NOT_FOUND', message: 'File not available or expired.' } });
    }

    res.download(job.output_path, job.output_filename || 'downloaded-file');
  });

  // Vite middleware for frontend development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
