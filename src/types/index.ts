export type ToolCategory = 'image' | 'pdf' | 'document';

export interface ToolItem {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  categoryLabel: string;
  iconName: string;
  route: string;
  popular?: boolean;
  badge?: string;
  supportedFormats: string[];
  maxFileSize: string;
  faqs: { question: string; answer: string }[];
}

export interface FileWithPreview extends File {
  preview?: string;
  id?: string;
  sizeFormatted?: string;
}
