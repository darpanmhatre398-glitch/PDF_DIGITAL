export interface PdfTocEntry {
  title: string;
  page: number;
  children?: PdfTocEntry[];
}

export interface PdfMagazineEntry {
  id: string;
  title: string;
  fileName: string;
  url: string;
  pageCount: number;
  toc: PdfTocEntry[];
  textIndex: Array<{ pageIndex: number; text: string }>;
  linkIndex: Array<{
    pageIndex: number;
    links: Array<{
      url?: string;
      destPage?: number;
      rect?: number[];
    }>;
  }>;
  generatedAt: string;
}

export interface PdfMagazineManifest {
  generatedAt: string;
  defaultMagazineId: string | null;
  magazines: PdfMagazineEntry[];
}
