import { ToolItem } from '../types';

export const TOOLS: ToolItem[] = [
  {
    id: 'background-remover',
    name: 'Background Remover',
    description: 'Remove image backgrounds automatically and export high-resolution transparent PNG files.',
    category: 'image',
    categoryLabel: 'Image Tools',
    iconName: 'Sparkles',
    route: '/tools/background-remover',
    popular: true,
    badge: 'AI Powered',
    supportedFormats: ['JPG', 'PNG', 'WebP'],
    maxFileSize: '25 MB',
    faqs: [
      {
        question: 'How does the background remover work?',
        answer: 'Our advanced AI model detects foreground subjects with pixel precision and cleanly removes the background in seconds.'
      },
      {
        question: 'Will I get a transparent PNG?',
        answer: 'Yes! The exported image will have a fully transparent background in lossless PNG format.'
      },
      {
        question: 'Is my data secure?',
        answer: 'All uploads are processed securely and automatically deleted from our temporary servers after 1 hour.'
      }
    ]
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    description: 'Convert PDF documents into fully editable DOCX files while preserving fonts, tables, and formatting.',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    iconName: 'FileText',
    route: '/tools/pdf-to-word',
    popular: true,
    badge: 'Popular',
    supportedFormats: ['PDF'],
    maxFileSize: '50 MB',
    faqs: [
      {
        question: 'Will my formatting be preserved?',
        answer: 'Yes, our intelligent layout engine reconstructs headings, tables, lists, and paragraph structures in Microsoft Word format.'
      },
      {
        question: 'Can I convert scanned PDFs?',
        answer: 'Scanned PDFs with text layers or OCR enabled are fully supported for accurate text extraction.'
      }
    ]
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    description: 'Reduce image file sizes by up to 80% while maintaining exceptional visual quality.',
    category: 'image',
    categoryLabel: 'Image Tools',
    iconName: 'Minimize2',
    route: '/tools/image-compressor',
    popular: true,
    badge: 'Fast',
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF'],
    maxFileSize: '30 MB',
    faqs: [
      {
        question: 'Will image quality decrease noticeably?',
        answer: 'Our smart compression algorithm optimizes color profiles and metadata to reduce file size with virtually zero perceptible loss in quality.'
      },
      {
        question: 'Can I compress multiple images?',
        answer: 'Yes, you can upload and compress batches of images simultaneously.'
      }
    ]
  },
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    description: 'Resize images to custom pixel dimensions or preset social media aspect ratios instantly.',
    category: 'image',
    categoryLabel: 'Image Tools',
    iconName: 'Maximize',
    route: '/tools/image-resizer',
    popular: true,
    supportedFormats: ['JPG', 'PNG', 'WebP'],
    maxFileSize: '30 MB',
    faqs: [
      {
        question: 'Can I maintain aspect ratio?',
        answer: 'Yes, the aspect ratio lock is enabled by default to prevent image distortion.'
      },
      {
        question: 'What preset dimensions are available?',
        answer: 'We provide presets for Instagram, Twitter/X, YouTube thumbnails, Facebook covers, and standard Full HD resolutions.'
      }
    ]
  },
  {
    id: 'pdf-merger-splitter',
    name: 'PDF Merger & Splitter',
    description: 'Combine multiple PDF documents into one or extract specific page ranges with ease.',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    iconName: 'Files',
    route: '/tools/pdf-merger-splitter',
    popular: true,
    badge: 'Essential',
    supportedFormats: ['PDF'],
    maxFileSize: '100 MB',
    faqs: [
      {
        question: 'How do I reorder pages or files?',
        answer: 'Simply drag and drop files in the merge queue to arrange them in your preferred sequence before combining.'
      },
      {
        question: 'Can I split a large PDF into individual pages?',
        answer: 'Yes, you can extract specific page numbers or split every page into separate PDF documents.'
      }
    ]
  },
  {
    id: 'image-converter',
    name: 'Image Format Converter',
    description: 'Convert between JPG, PNG, WebP, AVIF, and GIF formats with custom quality settings.',
    category: 'image',
    categoryLabel: 'Image Tools',
    iconName: 'RefreshCw',
    route: '/tools/image-converter',
    popular: true,
    supportedFormats: ['JPG', 'PNG', 'WebP', 'AVIF', 'GIF'],
    maxFileSize: '40 MB',
    faqs: [
      {
        question: 'Why convert to WebP or AVIF?',
        answer: 'WebP and AVIF offer significantly smaller file sizes compared to traditional JPG/PNG while retaining superior visual fidelity.'
      },
      {
        question: 'Is conversion performed locally or on server?',
        answer: 'Files are processed securely in optimized cloud containers for high-speed conversion.'
      }
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: 'ShieldCheck',
    title: 'Enterprise-Grade Security',
    description: 'Your files are encrypted during transfer and automatically deleted from our servers within 60 minutes.'
  },
  {
    icon: 'Zap',
    title: 'Lightning Fast Processing',
    description: 'Optimized cloud infrastructure processes most files in under 3 seconds, saving you valuable time.'
  },
  {
    icon: 'Layers',
    title: 'No Installation Required',
    description: 'Run all tools directly in your web browser without downloading bulky software or plugins.'
  },
  {
    icon: 'HeartHandshake',
    title: '100% Free & Unlimited',
    description: 'No hidden paywalls, subscription traps, or forced registrations for core essential utilities.'
  },
  {
    icon: 'Smartphone',
    title: 'Works Across All Devices',
    description: 'Fully responsive interface works seamlessly on desktop, laptop, tablet, and mobile phones.'
  },
  {
    icon: 'Sliders',
    title: 'Advanced Customization',
    description: 'Fine-tune quality settings, dimensions, page orders, and compression levels with intuitive controls.'
  }
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Upload Your File',
    description: 'Drag and drop your image, PDF, or document into the upload zone or browse from your device.'
  },
  {
    step: '02',
    title: 'Customize Settings',
    description: 'Select your preferred output format, compression level, target dimensions, or page ranges.'
  },
  {
    step: '03',
    title: 'Download Result',
    description: 'Preview your processed file instantly and download it with a single click. Ready to use!'
  }
];
