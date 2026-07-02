import { useState, useCallback, useRef } from "react";
import { useRoute, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import {
  Upload, Download, X, RefreshCw, ArrowLeft, ArrowRight,
  CheckCircle, AlertTriangle, Loader2, ChevronRight, ZoomIn, ZoomOut, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import SEO from "@/components/SEO";
import AdPlaceholder from "@/components/AdPlaceholder";
import { getToolBySlug, TOOLS } from "@/lib/toolsRegistry";
import {
  changeFormat, resizeImage, rotateImage, flipImage, applyFilter,
  addWatermark, cropImage, downloadBlob, formatBytes, processImage,
  extractDominantColors, mergeImages, addTextToImage, compressToTargetSize,
} from "@/lib/imageProcessing";
import JSZip from "jszip";
import { jsPDF } from "jspdf";

interface ProcessedFile {
  name: string;
  originalFile: File;
  originalUrl: string;
  originalSize: number;
  resultBlob: Blob | null;
  resultUrl: string | null;
  resultSize: number;
  error: string | null;
  processing: boolean;
}

interface ToolOptions {
  quality: number;
  width: number;
  height: number;
  keepAspect: boolean;
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  targetKB: number;
  percentage: number;
  filterValue: number;
  watermarkText: string;
  watermarkOpacity: number;
  watermarkPosition: string;
  overlayText: string;
  overlayFontSize: number;
  overlayColor: string;
  topText: string;
  bottomText: string;
  cropX: number;
  cropY: number;
  cropW: number;
  cropH: number;
  passportSize: string;
  layout: "horizontal" | "vertical";
  splitCount: number;
  qrText: string;
}

const defaultOptions: ToolOptions = {
  quality: 80,
  width: 800,
  height: 600,
  keepAspect: true,
  rotation: 90,
  flipH: true,
  flipV: false,
  targetKB: 200,
  percentage: 50,
  filterValue: 50,
  watermarkText: "© Image Optimizer Suite",
  watermarkOpacity: 0.5,
  watermarkPosition: "bottom-right",
  overlayText: "Your Text Here",
  overlayFontSize: 48,
  overlayColor: "#ffffff",
  topText: "TOP TEXT",
  bottomText: "BOTTOM TEXT",
  cropX: 0,
  cropY: 0,
  cropW: 400,
  cropH: 300,
  passportSize: "us",
  layout: "horizontal",
  splitCount: 2,
  qrText: "https://imageoptimizersuite.com",
};

const PASSPORT_SIZES: Record<string, { w: number; h: number; label: string }> = {
  us: { w: 600, h: 600, label: "US Passport (2×2 inch)" },
  eu: { w: 413, h: 531, label: "EU/UK Passport (35×45mm)" },
  india: { w: 413, h: 531, label: "India Passport (35×45mm)" },
};

async function processFileTool(slug: string, file: File, opts: ToolOptions): Promise<Blob> {
  switch (slug) {
    case "image-compressor":
    case "image-quality-reducer":
      return processImage(file, (_, ctx, img) => ctx.drawImage(img, 0, 0), "image/jpeg", opts.quality / 100);

    case "jpg-to-png":
    case "webp-to-png":
    case "bmp-to-png":
    case "ico-to-png":
    case "tiff-to-jpg": // use png output for tiff
      return changeFormat(file, "image/png", 1.0);

    case "png-to-jpg":
    case "webp-to-jpg":
      return changeFormat(file, "image/jpeg", opts.quality / 100);

    case "jpg-to-webp":
    case "png-to-webp":
      return changeFormat(file, "image/webp", opts.quality / 100);

    case "image-resizer": {
      let w = opts.width, h = opts.height;
      if (opts.keepAspect) {
        const img = await new Promise<HTMLImageElement>((res, rej) => {
          const i = new Image(); const u = URL.createObjectURL(file);
          i.onload = () => { URL.revokeObjectURL(u); res(i); };
          i.onerror = () => { URL.revokeObjectURL(u); rej(new Error("load")); };
          i.src = u;
        });
        h = Math.round((opts.width / img.naturalWidth) * img.naturalHeight);
      }
      return resizeImage(file, w, h, file.type || "image/png", opts.quality / 100);
    }

    case "resize-by-percentage": {
      const img = await new Promise<HTMLImageElement>((res, rej) => {
        const i = new Image(); const u = URL.createObjectURL(file);
        i.onload = () => { URL.revokeObjectURL(u); res(i); };
        i.onerror = () => { URL.revokeObjectURL(u); rej(new Error("load")); };
        i.src = u;
      });
      const w = Math.round(img.naturalWidth * opts.percentage / 100);
      const h = Math.round(img.naturalHeight * opts.percentage / 100);
      return resizeImage(file, w, h, file.type || "image/png", opts.quality / 100);
    }

    case "image-enlarger":
    case "image-upscaler": {
      const img = await new Promise<HTMLImageElement>((res, rej) => {
        const i = new Image(); const u = URL.createObjectURL(file);
        i.onload = () => { URL.revokeObjectURL(u); res(i); };
        i.onerror = () => { URL.revokeObjectURL(u); rej(new Error("load")); };
        i.src = u;
      });
      const scale = opts.percentage / 100 || 2;
      const w = Math.round(img.naturalWidth * scale);
      const h = Math.round(img.naturalHeight * scale);
      return resizeImage(file, w, h, file.type || "image/png", 0.95);
    }

    case "resize-by-kb":
      return compressToTargetSize(file, opts.targetKB, "image/jpeg");

    case "rotate-image":
      return rotateImage(file, opts.rotation);

    case "flip-image":
      return flipImage(file, opts.flipH, opts.flipV);

    case "blur-image":
      return applyFilter(file, `blur(${Math.round(opts.filterValue / 10)}px)`);

    case "sharpen-image":
      return processImage(file, (canvas, ctx, img) => {
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imageData.data;
        const kernel = [0, -1, 0, -1, 5 + (opts.filterValue / 50), -1, 0, -1, 0];
        const w = canvas.width; const h = canvas.height;
        const out = new Uint8ClampedArray(d.length);
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            for (let c = 0; c < 3; c++) {
              let sum = 0;
              for (let ky = -1; ky <= 1; ky++)
                for (let kx = -1; kx <= 1; kx++)
                  sum += d[((y + ky) * w + (x + kx)) * 4 + c] * kernel[(ky + 1) * 3 + (kx + 1)];
              out[(y * w + x) * 4 + c] = Math.min(255, Math.max(0, sum));
            }
            out[(y * w + x) * 4 + 3] = d[(y * w + x) * 4 + 3];
          }
        }
        ctx.putImageData(new ImageData(out, w, h), 0, 0);
      }, file.type || "image/png");

    case "brightness-adjuster":
      return applyFilter(file, `brightness(${opts.filterValue}%)`);

    case "contrast-adjuster":
      return applyFilter(file, `contrast(${opts.filterValue}%)`);

    case "saturation-adjuster":
      return applyFilter(file, `saturate(${opts.filterValue}%)`);

    case "grayscale-converter":
    case "black-white-converter":
      return applyFilter(file, "grayscale(100%) contrast(110%)");

    case "sepia-filter":
      return applyFilter(file, "sepia(100%)");

    case "remove-metadata":
      return changeFormat(file, "image/png", 1.0);

    case "watermark-image":
      return addWatermark(file, opts.watermarkText, {
        opacity: opts.watermarkOpacity,
        position: opts.watermarkPosition,
      });

    case "add-text-to-image":
      return addTextToImage(file, opts.overlayText, {
        fontSize: opts.overlayFontSize,
        color: opts.overlayColor,
      });

    case "meme-generator":
      return addTextToImage(file, opts.topText, { fontSize: 60, color: "#ffffff", font: "Impact" })
        .then(async (blob) => {
          const tempFile = new File([blob], "temp.png", { type: "image/png" });
          return processImage(tempFile, (canvas, ctx) => {
            const img2 = new Image();
            const u = URL.createObjectURL(tempFile);
            img2.src = u;
            ctx.drawImage(img2, 0, 0);
            const fontSize = 60;
            ctx.font = `${fontSize}px Impact, sans-serif`;
            ctx.textAlign = "center";
            ctx.strokeStyle = "rgba(0,0,0,0.9)";
            ctx.lineWidth = 5;
            ctx.fillStyle = "#ffffff";
            ctx.strokeText(opts.bottomText, canvas.width / 2, canvas.height - 20);
            ctx.fillText(opts.bottomText, canvas.width / 2, canvas.height - 20);
            URL.revokeObjectURL(u);
          }, "image/png");
        });

    case "passport-photo-maker": {
      const size = PASSPORT_SIZES[opts.passportSize] ?? PASSPORT_SIZES.us;
      return resizeImage(file, size.w, size.h, "image/jpeg", 0.95);
    }

    case "crop-image":
      return cropImage(file, opts.cropX, opts.cropY, opts.cropW, opts.cropH);

    case "image-to-pdf":
    case "screenshot-to-pdf": {
      const imgBlob = await changeFormat(file, "image/jpeg", 0.9);
      const dataUrl = await blobToDataUrl(imgBlob);
      const pdf = new jsPDF({ orientation: "landscape", unit: "px" });
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      pdf.addImage(dataUrl, "JPEG", 0, 0, pdfW, pdfH);
      return new Blob([pdf.output("blob")], { type: "application/pdf" });
    }

    case "svg-to-png":
      return changeFormat(file, "image/png", 1.0);

    case "png-to-svg": {
      const url = URL.createObjectURL(file);
      const svgContent = `<svg xmlns="http://www.w3.org/2000/svg"><image href="${url}" /></svg>`;
      URL.revokeObjectURL(url);
      return new Blob([svgContent], { type: "image/svg+xml" });
    }

    case "convert-to-ico": {
      const canvas = document.createElement("canvas");
      canvas.width = 64; canvas.height = 64;
      const img = await new Promise<HTMLImageElement>((res, rej) => {
        const i = new Image(); const u = URL.createObjectURL(file);
        i.onload = () => { URL.revokeObjectURL(u); res(i); };
        i.onerror = () => { URL.revokeObjectURL(u); rej(new Error("load")); };
        i.src = u;
      });
      canvas.getContext("2d")!.drawImage(img, 0, 0, 64, 64);
      return new Promise<Blob>((resolve) => canvas.toBlob((b) => resolve(b!), "image/png"));
    }

    case "gif-frame-extractor":
      return changeFormat(file, "image/png", 1.0);

    default:
      return changeFormat(file, file.type || "image/png", opts.quality / 100);
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target!.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function getOutputFilename(slug: string, originalName: string): string {
  const base = originalName.replace(/\.[^/.]+$/, "");
  const ext: Record<string, string> = {
    "jpg-to-png": "png", "png-to-jpg": "jpg", "jpg-to-webp": "webp",
    "webp-to-jpg": "jpg", "png-to-webp": "webp", "webp-to-png": "png",
    "svg-to-png": "png", "bmp-to-png": "png", "tiff-to-jpg": "jpg",
    "convert-to-ico": "png", "ico-to-png": "png",
    "image-to-pdf": "pdf", "screenshot-to-pdf": "pdf",
    "grayscale-converter": "png", "sepia-filter": "png",
    "black-white-converter": "png", "remove-metadata": "png",
    "watermark-image": "png", "add-text-to-image": "png",
    "meme-generator": "png", "passport-photo-maker": "jpg",
    "png-to-svg": "svg", "image-compressor": "jpg",
    "image-quality-reducer": "jpg", "resize-by-kb": "jpg",
    "crop-image": "png", "merge-images": "png",
    "gif-frame-extractor": "png",
  };
  return `${base}-${slug}.${ext[slug] ?? "png"}`;
}

// ── Sub-tools that don't upload files ──────────────────────────────────────

function QRCodeTool() {
  const [text, setText] = useState("https://imageoptimizersuite.com");
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const QRCode = (await import("qrcode")).default;
      const url = await QRCode.toDataURL(text, { width: 512, margin: 2 });
      setQrUrl(url);
    } catch {
      alert("Failed to generate QR code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Text or URL</Label>
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="https://..." data-testid="input-qr-text" className="mt-1.5" />
      </div>
      <Button onClick={generate} disabled={loading || !text} data-testid="button-generate-qr">
        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Generate QR Code
      </Button>
      {qrUrl && (
        <div className="flex flex-col items-center gap-4 mt-4">
          <img src={qrUrl} alt="QR Code" className="w-48 h-48 rounded-xl border border-border" />
          <a
            href={qrUrl}
            download="qrcode.png"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90"
            data-testid="button-download-qr"
          >
            <Download className="w-4 h-4" /> Download QR Code
          </a>
        </div>
      )}
    </div>
  );
}

function BarcodeToolComponent() {
  const [text, setText] = useState("123456789012");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [generated, setGenerated] = useState(false);

  const generate = async () => {
    const JsBarcode = (await import("jsbarcode")).default;
    if (!canvasRef.current) return;
    try {
      JsBarcode(canvasRef.current, text, { format: "CODE128", lineColor: "#000", width: 2, height: 80, displayValue: true });
      setGenerated(true);
    } catch {
      alert("Invalid barcode value. Try a simpler text.");
    }
  };

  const download = () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob((blob) => { if (blob) downloadBlob(blob, "barcode.png"); });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label>Barcode Text</Label>
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter barcode text" data-testid="input-barcode-text" className="mt-1.5" />
      </div>
      <Button onClick={generate} disabled={!text} data-testid="button-generate-barcode">Generate Barcode</Button>
      <div className="bg-white rounded-xl p-4 border border-border inline-block">
        <canvas ref={canvasRef} />
      </div>
      {generated && (
        <Button variant="outline" onClick={download} data-testid="button-download-barcode">
          <Download className="w-4 h-4 mr-2" /> Download
        </Button>
      )}
    </div>
  );
}

function ImageInfoDisplay({ files }: { files: ProcessedFile[] }) {
  if (files.length === 0) return null;
  const file = files[0];
  const [info, setInfo] = useState<{ width: number; height: number } | null>(null);
  if (!info) {
    const img = new Image();
    img.onload = () => setInfo({ width: img.naturalWidth, height: img.naturalHeight });
    img.src = file.originalUrl;
  }
  return (
    <div className="bg-secondary/50 rounded-xl p-5 mt-4">
      <h3 className="font-semibold text-foreground mb-3">Image Information</h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div><span className="text-muted-foreground">File Name:</span><div className="font-medium text-foreground break-all">{file.originalFile.name}</div></div>
        <div><span className="text-muted-foreground">File Size:</span><div className="font-medium text-foreground">{formatBytes(file.originalSize)}</div></div>
        <div><span className="text-muted-foreground">Format:</span><div className="font-medium text-foreground">{file.originalFile.type || "Unknown"}</div></div>
        {info && <div><span className="text-muted-foreground">Dimensions:</span><div className="font-medium text-foreground">{info.width} × {info.height} px</div></div>}
      </div>
    </div>
  );
}

function ColorPicker({ files }: { files: ProcessedFile[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState<{ hex: string; r: number; g: number; b: number } | null>(null);

  const onImgLoad = useCallback((img: HTMLImageElement) => {
    if (!canvasRef.current) return;
    canvasRef.current.width = img.naturalWidth;
    canvasRef.current.height = img.naturalHeight;
    canvasRef.current.getContext("2d")!.drawImage(img, 0, 0);
  }, []);

  const onCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width;
    const scaleY = canvasRef.current.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);
    const [r, g, b] = canvasRef.current.getContext("2d")!.getImageData(x, y, 1, 1).data;
    const hex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
    setColor({ hex, r, g, b });
  }, []);

  if (files.length === 0) return null;
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Click anywhere on the image to pick a color.</p>
      <div className="relative overflow-hidden rounded-xl border border-border cursor-crosshair">
        <img src={files[0].originalUrl} alt="Pick color" className="w-full max-h-[400px] object-contain hidden" onLoad={(e) => onImgLoad(e.target as HTMLImageElement)} />
        <canvas ref={canvasRef} onClick={onCanvasClick} className="w-full max-h-[400px] object-contain" />
      </div>
      {color && (
        <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
          <div className="w-12 h-12 rounded-lg border border-border shadow-sm flex-shrink-0" style={{ backgroundColor: color.hex }} />
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div><span className="text-muted-foreground block">HEX</span><span className="font-mono font-medium text-foreground">{color.hex}</span></div>
            <div><span className="text-muted-foreground block">RGB</span><span className="font-mono font-medium text-foreground">{color.r}, {color.g}, {color.b}</span></div>
          </div>
        </div>
      )}
    </div>
  );
}

function DominantColors({ files }: { files: ProcessedFile[] }) {
  const [colors, setColors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const extract = async () => {
    if (!files[0]) return;
    setLoading(true);
    try {
      const c = await extractDominantColors(files[0].originalFile, 8);
      setColors(c);
    } finally {
      setLoading(false);
    }
  };

  if (files.length === 0) return null;
  return (
    <div className="space-y-4">
      <Button onClick={extract} disabled={loading} data-testid="button-extract-colors">
        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Extract Dominant Colors
      </Button>
      {colors.length > 0 && (
        <div>
          <h3 className="font-semibold text-foreground mb-3">Color Palette</h3>
          <div className="flex gap-3 flex-wrap">
            {colors.map((c) => (
              <div key={c} className="flex flex-col items-center gap-1.5">
                <div className="w-14 h-14 rounded-xl shadow-sm border border-border" style={{ backgroundColor: c }} />
                <span className="text-xs font-mono text-muted-foreground">{c}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MergeImagesComponent({ files, opts }: { files: ProcessedFile[]; opts: ToolOptions }) {
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [layout, setLayout] = useState<"horizontal" | "vertical">("horizontal");

  const merge = async () => {
    if (files.length < 2) { alert("Please upload at least 2 images"); return; }
    setLoading(true);
    try {
      const blob = await mergeImages(files.map(f => f.originalFile), layout);
      setResultUrl(URL.createObjectURL(blob));
    } finally {
      setLoading(false);
    }
  };

  if (files.length === 0) return null;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Label>Layout</Label>
        <div className="flex gap-2">
          {(["horizontal", "vertical"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLayout(l)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${layout === l ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
            >
              {l === "horizontal" ? "Side by Side" : "Stacked"}
            </button>
          ))}
        </div>
      </div>
      <Button onClick={merge} disabled={loading || files.length < 2} data-testid="button-merge">
        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        Merge {files.length} Images
      </Button>
      {resultUrl && (
        <div className="space-y-3">
          <img src={resultUrl} alt="Merged" className="rounded-xl border border-border max-h-96 object-contain" />
          <a href={resultUrl} download="merged.png" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90">
            <Download className="w-4 h-4" /> Download Merged Image
          </a>
        </div>
      )}
    </div>
  );
}

// ── Main ToolPage ─────────────────────────────────────────────────────────

export default function ToolPage() {
  const [, params] = useRoute("/tools/:slug");
  const slug = params?.slug ?? "";
  const tool = getToolBySlug(slug);

  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [opts, setOpts] = useState<ToolOptions>(defaultOptions);
  const [processing, setProcessing] = useState(false);
  const [allDone, setAllDone] = useState(false);
  const [compareIndex, setCompareIndex] = useState(0);

  const isInfoOnly = ["image-metadata-viewer", "image-size-checker", "exif-viewer"].includes(slug);
  const isColorPicker = slug === "image-color-picker";
  const isDominantColor = slug === "dominant-color-extractor";
  const isQR = slug === "qr-code-generator";
  const isBarcode = slug === "barcode-generator";
  const isMerge = slug === "merge-images";
  const isPdfConvert = slug === "pdf-to-image";
  const isMultiUpload = ["batch-image-compressor", "merge-images"].includes(slug);

  const onDrop = useCallback((accepted: File[]) => {
    const newFiles: ProcessedFile[] = accepted.map((f) => ({
      name: f.name,
      originalFile: f,
      originalUrl: URL.createObjectURL(f),
      originalSize: f.size,
      resultBlob: null,
      resultUrl: null,
      resultSize: 0,
      error: null,
      processing: false,
    }));
    setFiles(isMultiUpload ? (prev) => [...prev, ...newFiles] : newFiles);
    setAllDone(false);
    setCompareIndex(0);
  }, [isMultiUpload, slug]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: isQR || isBarcode ? {} :
      slug === "svg-to-png" ? { "image/svg+xml": [] } :
      slug === "pdf-to-image" ? { "application/pdf": [] } :
      { "image/*": [] },
    multiple: isMultiUpload,
  });

  const processAll = async () => {
    if (files.length === 0) return;
    setProcessing(true);
    setAllDone(false);

    const updated = [...files];
    for (let i = 0; i < updated.length; i++) {
      updated[i] = { ...updated[i], processing: true };
      setFiles([...updated]);
      try {
        const blob = await processFileTool(slug, updated[i].originalFile, opts);
        const url = URL.createObjectURL(blob);
        updated[i] = { ...updated[i], processing: false, resultBlob: blob, resultUrl: url, resultSize: blob.size, error: null };
      } catch (e) {
        updated[i] = { ...updated[i], processing: false, error: (e as Error).message ?? "Processing failed" };
      }
      setFiles([...updated]);
    }
    setAllDone(true);
    setProcessing(false);
  };

  const downloadAll = async () => {
    const done = files.filter((f) => f.resultBlob);
    if (done.length === 1) {
      downloadBlob(done[0].resultBlob!, getOutputFilename(slug, done[0].originalFile.name));
      return;
    }
    const zip = new JSZip();
    done.forEach((f) => zip.file(getOutputFilename(slug, f.name), f.resultBlob!));
    const content = await zip.generateAsync({ type: "blob" });
    downloadBlob(content, "image-optimizer-suite.zip");
  };

  const removeFile = (i: number) => setFiles((prev) => prev.filter((_, j) => j !== i));
  const reset = () => { setFiles([]); setAllDone(false); };

  const setOpt = <K extends keyof ToolOptions>(k: K, v: ToolOptions[K]) =>
    setOpts((p) => ({ ...p, [k]: v }));

  if (!tool) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Tool not found.</p>
          <Link href="/tools" className="text-primary hover:underline">Browse all tools</Link>
        </div>
      </div>
    );
  }

  const Icon = tool.icon;
  const currentFile = files[compareIndex];
  const doneCount = files.filter((f) => f.resultBlob).length;
  const similarTools = TOOLS.filter((t) => t.category === tool.category && t.slug !== slug).slice(0, 4);

  return (
    <>
      <SEO
        title={`${tool.name} — Free Online Image Tool`}
        description={tool.description}
        canonical={`/tools/${slug}`}
      />
      <div className="min-h-screen pt-20 pb-20">
        {/* Header */}
        <div className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-white dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-900 border-b border-border py-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/tools" className="hover:text-foreground transition-colors">Tools</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-foreground font-medium">{tool.name}</span>
            </nav>

            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-950 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-2">{tool.name}</h1>
                <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">{tool.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="text-xs bg-blue-50 dark:bg-blue-950 text-primary border border-blue-200 dark:border-blue-800 px-3 py-1 rounded-full font-medium">{tool.category}</span>
                  <span className="text-xs bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 px-3 py-1 rounded-full font-medium">100% Free</span>
                  <span className="text-xs bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800 px-3 py-1 rounded-full font-medium">No Upload</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <AdPlaceholder className="mb-8" />

          {/* Special tools that don't need file upload */}
          {isQR && <div className="bg-card border border-card-border rounded-2xl p-8"><QRCodeTool /></div>}
          {isBarcode && <div className="bg-card border border-card-border rounded-2xl p-8"><BarcodeToolComponent /></div>}

          {isPdfConvert && (
            <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-6">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Browser Limitation</h3>
                  <p className="text-sm text-muted-foreground">PDF to Image conversion requires server-side rendering which isn't available in client-only mode. For PDF conversion, we recommend using tools like Adobe Acrobat, Smallpdf.com, or ILovePDF.com. Alternatively, use our <Link href="/tools/image-to-pdf" className="text-primary hover:underline">Image to PDF</Link> tool to go the other direction.</p>
                </div>
              </div>
            </div>
          )}

          {!isQR && !isBarcode && !isPdfConvert && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left: Controls */}
              <div className="space-y-5">
                {/* Upload Zone */}
                {files.length === 0 || isMultiUpload ? (
                  <div
                    {...getRootProps()}
                    data-testid="dropzone-upload"
                    className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
                      isDragActive
                        ? "border-primary bg-blue-50/50 dark:bg-blue-950/20 scale-[1.02]"
                        : "border-border hover:border-primary/50 hover:bg-secondary/30"
                    }`}
                  >
                    <input {...getInputProps()} />
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <Upload className="w-6 h-6 text-primary" />
                    </div>
                    <p className="font-semibold text-foreground mb-1">
                      {isDragActive ? "Drop files here" : isMultiUpload ? "Drop images here" : "Drop your image here"}
                    </p>
                    <p className="text-sm text-muted-foreground">or click to browse</p>
                    {isMultiUpload && <p className="text-xs text-muted-foreground mt-2">Multiple files supported</p>}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {files.map((f, i) => (
                      <div key={i} className="flex items-center gap-3 bg-secondary/50 rounded-xl px-3 py-2.5">
                        <img src={f.originalUrl} alt={f.name} className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-foreground truncate">{f.name}</div>
                          <div className="text-xs text-muted-foreground flex gap-2">
                            <span>{formatBytes(f.originalSize)}</span>
                            {f.resultSize > 0 && (
                              <>
                                <ArrowRight className="w-3 h-3 my-auto" />
                                <span className={f.resultSize < f.originalSize ? "text-green-600 dark:text-green-400" : "text-foreground"}>{formatBytes(f.resultSize)}</span>
                                {f.resultSize < f.originalSize && (
                                  <span className="text-green-600 dark:text-green-400 font-medium">
                                    -{Math.round((1 - f.resultSize / f.originalSize) * 100)}%
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                        {f.processing && <Loader2 className="w-4 h-4 animate-spin text-primary flex-shrink-0" />}
                        {f.resultBlob && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                        {f.error && <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0" />}
                        <button onClick={() => removeFile(i)} className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      {...(getRootProps() as any)}
                      className="w-full border border-dashed border-border rounded-xl py-2.5 text-sm text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      <input {...getInputProps()} />
                      + Add more files
                    </button>
                  </div>
                )}

                {/* Tool Options */}
                {files.length > 0 && !isInfoOnly && !isColorPicker && !isDominantColor && !isMerge && (
                  <div className="bg-card border border-card-border rounded-2xl p-5 space-y-4">
                    <h3 className="font-semibold text-foreground">Options</h3>

                    {/* Quality slider */}
                    {["image-compressor", "image-quality-reducer", "png-to-jpg", "webp-to-jpg", "jpg-to-webp", "png-to-webp", "jpg-to-png"].includes(slug) && (
                      <div>
                        <Label className="flex items-center justify-between mb-2">
                          <span>Quality</span>
                          <span className="text-primary font-semibold">{opts.quality}%</span>
                        </Label>
                        <Slider
                          value={[opts.quality]}
                          onValueChange={([v]) => setOpt("quality", v)}
                          min={10} max={100} step={1}
                          data-testid="slider-quality"
                        />
                      </div>
                    )}

                    {/* Filter value slider */}
                    {["blur-image", "sharpen-image", "brightness-adjuster", "contrast-adjuster", "saturation-adjuster"].includes(slug) && (
                      <div>
                        <Label className="flex items-center justify-between mb-2">
                          <span>{slug.includes("blur") ? "Blur Intensity" : slug.includes("sharpen") ? "Sharpness" : slug.includes("brightness") ? "Brightness" : slug.includes("contrast") ? "Contrast" : "Saturation"}</span>
                          <span className="text-primary font-semibold">{opts.filterValue}%</span>
                        </Label>
                        <Slider
                          value={[opts.filterValue]}
                          onValueChange={([v]) => setOpt("filterValue", v)}
                          min={0} max={200} step={1}
                          data-testid="slider-filter"
                        />
                      </div>
                    )}

                    {/* Rotate options */}
                    {slug === "rotate-image" && (
                      <div>
                        <Label className="mb-2 block">Rotation Angle</Label>
                        <div className="grid grid-cols-4 gap-2">
                          {[90, 180, 270, 45].map((a) => (
                            <button
                              key={a}
                              onClick={() => setOpt("rotation", a)}
                              className={`py-2 rounded-lg text-sm font-medium transition-colors ${opts.rotation === a ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
                            >
                              {a}°
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Flip options */}
                    {slug === "flip-image" && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label>Flip Horizontal</Label>
                          <Switch checked={opts.flipH} onCheckedChange={(v) => setOpt("flipH", v)} data-testid="switch-flip-h" />
                        </div>
                        <div className="flex items-center justify-between">
                          <Label>Flip Vertical</Label>
                          <Switch checked={opts.flipV} onCheckedChange={(v) => setOpt("flipV", v)} data-testid="switch-flip-v" />
                        </div>
                      </div>
                    )}

                    {/* Resize options */}
                    {["image-resizer", "image-enlarger", "image-upscaler"].includes(slug) && (
                      <div className="space-y-3">
                        {slug === "image-resizer" ? (
                          <>
                            <div>
                              <Label className="mb-1.5 block">Width (px)</Label>
                              <Input type="number" value={opts.width} onChange={(e) => setOpt("width", Number(e.target.value))} data-testid="input-width" />
                            </div>
                            <div>
                              <Label className="mb-1.5 block">Height (px)</Label>
                              <Input type="number" value={opts.height} onChange={(e) => setOpt("height", Number(e.target.value))} data-testid="input-height" disabled={opts.keepAspect} />
                            </div>
                            <div className="flex items-center justify-between">
                              <Label>Keep Aspect Ratio</Label>
                              <Switch checked={opts.keepAspect} onCheckedChange={(v) => setOpt("keepAspect", v)} />
                            </div>
                          </>
                        ) : (
                          <div>
                            <Label className="flex items-center justify-between mb-2">
                              <span>Scale Factor</span>
                              <span className="text-primary font-semibold">{(opts.percentage / 100).toFixed(1)}×</span>
                            </Label>
                            <Slider value={[opts.percentage]} onValueChange={([v]) => setOpt("percentage", v)} min={110} max={400} step={10} />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Resize by percentage */}
                    {slug === "resize-by-percentage" && (
                      <div>
                        <Label className="flex items-center justify-between mb-2">
                          <span>Scale</span>
                          <span className="text-primary font-semibold">{opts.percentage}%</span>
                        </Label>
                        <Slider value={[opts.percentage]} onValueChange={([v]) => setOpt("percentage", v)} min={10} max={200} step={5} />
                      </div>
                    )}

                    {/* Resize by KB */}
                    {slug === "resize-by-kb" && (
                      <div>
                        <Label className="mb-1.5 block">Target Size (KB)</Label>
                        <Input type="number" value={opts.targetKB} onChange={(e) => setOpt("targetKB", Number(e.target.value))} data-testid="input-target-kb" />
                      </div>
                    )}

                    {/* Crop options */}
                    {slug === "crop-image" && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div><Label className="mb-1 block text-xs">X (px)</Label><Input type="number" value={opts.cropX} onChange={(e) => setOpt("cropX", Number(e.target.value))} /></div>
                          <div><Label className="mb-1 block text-xs">Y (px)</Label><Input type="number" value={opts.cropY} onChange={(e) => setOpt("cropY", Number(e.target.value))} /></div>
                          <div><Label className="mb-1 block text-xs">Width (px)</Label><Input type="number" value={opts.cropW} onChange={(e) => setOpt("cropW", Number(e.target.value))} /></div>
                          <div><Label className="mb-1 block text-xs">Height (px)</Label><Input type="number" value={opts.cropH} onChange={(e) => setOpt("cropH", Number(e.target.value))} /></div>
                        </div>
                      </div>
                    )}

                    {/* Watermark options */}
                    {slug === "watermark-image" && (
                      <div className="space-y-3">
                        <div><Label className="mb-1.5 block">Watermark Text</Label><Input value={opts.watermarkText} onChange={(e) => setOpt("watermarkText", e.target.value)} data-testid="input-watermark-text" /></div>
                        <div>
                          <Label className="flex items-center justify-between mb-2"><span>Opacity</span><span className="text-primary">{Math.round(opts.watermarkOpacity * 100)}%</span></Label>
                          <Slider value={[opts.watermarkOpacity * 100]} onValueChange={([v]) => setOpt("watermarkOpacity", v / 100)} min={10} max={100} step={5} />
                        </div>
                        <div>
                          <Label className="mb-1.5 block">Position</Label>
                          <Select value={opts.watermarkPosition} onValueChange={(v) => setOpt("watermarkPosition", v)}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="top-left">Top Left</SelectItem>
                              <SelectItem value="top-right">Top Right</SelectItem>
                              <SelectItem value="center">Center</SelectItem>
                              <SelectItem value="bottom-left">Bottom Left</SelectItem>
                              <SelectItem value="bottom-right">Bottom Right</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    {/* Add text options */}
                    {slug === "add-text-to-image" && (
                      <div className="space-y-3">
                        <div><Label className="mb-1.5 block">Text</Label><Input value={opts.overlayText} onChange={(e) => setOpt("overlayText", e.target.value)} /></div>
                        <div><Label className="flex items-center justify-between mb-2"><span>Font Size</span><span className="text-primary">{opts.overlayFontSize}px</span></Label>
                          <Slider value={[opts.overlayFontSize]} onValueChange={([v]) => setOpt("overlayFontSize", v)} min={12} max={200} step={2} />
                        </div>
                        <div><Label className="mb-1.5 block">Color</Label><input type="color" value={opts.overlayColor} onChange={(e) => setOpt("overlayColor", e.target.value)} className="w-full h-9 rounded-lg border border-border cursor-pointer" /></div>
                      </div>
                    )}

                    {/* Meme options */}
                    {slug === "meme-generator" && (
                      <div className="space-y-3">
                        <div><Label className="mb-1.5 block">Top Text</Label><Input value={opts.topText} onChange={(e) => setOpt("topText", e.target.value)} data-testid="input-top-text" /></div>
                        <div><Label className="mb-1.5 block">Bottom Text</Label><Input value={opts.bottomText} onChange={(e) => setOpt("bottomText", e.target.value)} data-testid="input-bottom-text" /></div>
                      </div>
                    )}

                    {/* Passport size */}
                    {slug === "passport-photo-maker" && (
                      <div>
                        <Label className="mb-1.5 block">Photo Size</Label>
                        <Select value={opts.passportSize} onValueChange={(v) => setOpt("passportSize", v)}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {Object.entries(PASSPORT_SIZES).map(([k, v]) => (
                              <SelectItem key={k} value={k}>{v.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                {files.length > 0 && !isInfoOnly && !isColorPicker && !isDominantColor && !isMerge && !isPdfConvert && (
                  <div className="space-y-3">
                    <Button
                      onClick={processAll}
                      disabled={processing}
                      className="w-full h-11 font-semibold"
                      data-testid="button-process"
                    >
                      {processing ? (
                        <><Loader2 className="w-4 h-4 animate-spin mr-2" />Processing...</>
                      ) : (
                        <><Zap className="w-4 h-4 mr-2" />{files.length > 1 ? `Process ${files.length} Images` : `Process Image`}</>
                      )}
                    </Button>

                    {allDone && doneCount > 0 && (
                      <Button variant="outline" onClick={downloadAll} className="w-full h-11 font-semibold" data-testid="button-download-all">
                        <Download className="w-4 h-4 mr-2" />
                        {doneCount > 1 ? `Download All (${doneCount}) as ZIP` : "Download Result"}
                      </Button>
                    )}

                    <button onClick={reset} className="w-full text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-1.5 py-2 transition-colors">
                      <RefreshCw className="w-3.5 h-3.5" /> Start Over
                    </button>
                  </div>
                )}
              </div>

              {/* Right: Preview */}
              <div className="lg:col-span-2 space-y-4">
                {/* Special tools */}
                {isColorPicker && <ColorPicker files={files} />}
                {isDominantColor && <DominantColors files={files} />}
                {isMerge && <MergeImagesComponent files={files} opts={opts} />}
                {isInfoOnly && <ImageInfoDisplay files={files} />}

                {/* Standard before/after */}
                {!isColorPicker && !isDominantColor && !isMerge && !isInfoOnly && files.length > 0 && (
                  <>
                    {files.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto pb-2">
                        {files.map((f, i) => (
                          <button
                            key={i}
                            onClick={() => setCompareIndex(i)}
                            className={`relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${compareIndex === i ? "border-primary" : "border-border"}`}
                          >
                            <img src={f.originalUrl} alt={f.name} className="w-full h-full object-cover" />
                            {f.resultBlob && <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center"><CheckCircle className="w-5 h-5 text-green-500" /></div>}
                          </button>
                        ))}
                      </div>
                    )}

                    {currentFile && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Original */}
                        <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
                          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                            <span className="text-sm font-medium text-muted-foreground">Original</span>
                            <span className="text-xs text-muted-foreground">{formatBytes(currentFile.originalSize)}</span>
                          </div>
                          <div className="p-3 flex items-center justify-center min-h-[200px] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjhmOGY4Ii8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNmOGY4ZjgiLz48cmVjdCB4PSIxMCIgeT0iMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZThlOGU4Ii8+PHJlY3QgeD0iMCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2U4ZThlOCIvPjwvc3ZnPg==')] dark:bg-muted/10">
                            <img src={currentFile.originalUrl} alt="Original" className="max-w-full max-h-[250px] object-contain rounded-lg" />
                          </div>
                        </div>

                        {/* Result */}
                        <div className="bg-card border border-card-border rounded-2xl overflow-hidden">
                          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                            <span className="text-sm font-medium text-muted-foreground">Result</span>
                            {currentFile.resultSize > 0 && (
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-muted-foreground">{formatBytes(currentFile.resultSize)}</span>
                                {currentFile.resultSize < currentFile.originalSize && (
                                  <span className="text-xs font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/50 px-2 py-0.5 rounded-full">
                                    -{Math.round((1 - currentFile.resultSize / currentFile.originalSize) * 100)}%
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="p-3 flex items-center justify-center min-h-[200px] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjhmOGY4Ii8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNmOGY4ZjgiLz48cmVjdCB4PSIxMCIgeT0iMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZThlOGU4Ii8+PHJlY3QgeD0iMCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2U4ZThlOCIvPjwvc3ZnPg==')] dark:bg-muted/10">
                            {currentFile.processing ? (
                              <div className="flex flex-col items-center gap-3">
                                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                                <span className="text-sm text-muted-foreground">Processing...</span>
                              </div>
                            ) : currentFile.error ? (
                              <div className="flex flex-col items-center gap-2 text-destructive">
                                <AlertTriangle className="w-8 h-8" />
                                <span className="text-sm">{currentFile.error}</span>
                              </div>
                            ) : currentFile.resultUrl ? (
                              <img src={currentFile.resultUrl} alt="Result" className="max-w-full max-h-[250px] object-contain rounded-lg" />
                            ) : (
                              <div className="text-center">
                                <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-3">
                                  <Icon className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <p className="text-sm text-muted-foreground">Click "Process Image" to see the result</p>
                              </div>
                            )}
                          </div>
                          {currentFile.resultBlob && (
                            <div className="p-3 border-t border-border">
                              <button
                                onClick={() => downloadBlob(currentFile.resultBlob!, getOutputFilename(slug, currentFile.originalFile.name))}
                                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                                data-testid="button-download-single"
                              >
                                <Download className="w-4 h-4" /> Download
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {files.length === 0 && (
                  <div className="bg-card border border-card-border rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-[300px]">
                    <div className="w-20 h-20 bg-blue-50 dark:bg-blue-950 rounded-3xl flex items-center justify-center mb-4">
                      <Icon className="w-10 h-10 text-primary/60" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">Ready to {tool.name}</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">Upload an image to get started. Processing happens instantly in your browser.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Similar Tools */}
          {similarTools.length > 0 && (
            <section className="mt-12">
              <h2 className="text-xl font-bold text-foreground mb-5">Similar Tools</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {similarTools.map((t) => {
                  const TIcon = t.icon;
                  return (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}`}
                      className="tool-card flex flex-col gap-2.5 no-underline block"
                      data-testid={`similar-tool-${t.slug}`}
                    >
                      <div className="w-8 h-8 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center">
                        <TIcon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="font-medium text-sm text-foreground">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.shortDesc}</div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          <AdPlaceholder className="mt-10" />
        </div>
      </div>
    </>
  );
}

