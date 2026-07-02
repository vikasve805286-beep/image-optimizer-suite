/* Core Canvas-based image processing utilities */

export const loadImage = (file: File): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Failed to load image")); };
    img.src = url;
  });

export const canvasToBlob = (canvas: HTMLCanvasElement, format = "image/png", quality = 0.9): Promise<Blob> =>
  new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Canvas conversion failed"))),
      format,
      quality
    )
  );

export const processImage = async (
  file: File,
  operation: (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, img: HTMLImageElement) => void,
  format = "image/png",
  quality = 0.9
): Promise<Blob> => {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  operation(canvas, ctx, img);
  return canvasToBlob(canvas, format, quality);
};

export const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const formatBytes = (bytes: number, decimals = 2) => {
  if (!+bytes) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
};

export const getExtension = (format: string): string => {
  const map: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/bmp": "bmp",
  };
  return map[format] ?? "png";
};

export const changeFormat = async (file: File, format: string, quality = 0.9): Promise<Blob> =>
  processImage(file, (_, ctx, img) => ctx.drawImage(img, 0, 0), format, quality);

export const resizeImage = async (file: File, width: number, height: number, format?: string, quality = 0.9): Promise<Blob> => {
  const img = await loadImage(file);
  const fmt = format ?? (file.type || "image/png");
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, width, height);
  return canvasToBlob(canvas, fmt, quality);
};

export const rotateImage = async (file: File, degrees: number): Promise<Blob> => {
  const img = await loadImage(file);
  const rad = (degrees * Math.PI) / 180;
  const sin = Math.abs(Math.sin(rad));
  const cos = Math.abs(Math.cos(rad));
  const canvas = document.createElement("canvas");
  canvas.width = img.width * cos + img.height * sin;
  canvas.height = img.width * sin + img.height * cos;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(rad);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);
  return canvasToBlob(canvas, file.type || "image/png");
};

export const flipImage = async (file: File, horizontal: boolean, vertical: boolean): Promise<Blob> => {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(horizontal ? canvas.width : 0, vertical ? canvas.height : 0);
  ctx.scale(horizontal ? -1 : 1, vertical ? -1 : 1);
  ctx.drawImage(img, 0, 0);
  return canvasToBlob(canvas, file.type || "image/png");
};

export const applyFilter = async (file: File, filter: string, outputFormat?: string): Promise<Blob> => {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.filter = filter;
  ctx.drawImage(img, 0, 0);
  return canvasToBlob(canvas, outputFormat ?? file.type ?? "image/png");
};

export const addWatermark = async (
  file: File,
  text: string,
  options: { opacity?: number; fontSize?: number; position?: string; color?: string } = {}
): Promise<Blob> => {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);

  const { opacity = 0.5, fontSize = Math.max(24, img.width / 20), position = "bottom-right", color = "#ffffff" } = options;
  ctx.globalAlpha = opacity;
  ctx.font = `bold ${fontSize}px Inter, sans-serif`;
  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(0,0,0,0.5)";
  ctx.lineWidth = fontSize / 15;

  const padding = fontSize;
  const metrics = ctx.measureText(text);
  let x = img.width - metrics.width - padding;
  let y = img.height - padding;

  if (position === "top-left") { x = padding; y = fontSize + padding; }
  else if (position === "top-right") { x = img.width - metrics.width - padding; y = fontSize + padding; }
  else if (position === "center") { x = (img.width - metrics.width) / 2; y = img.height / 2; }
  else if (position === "bottom-left") { x = padding; y = img.height - padding; }

  ctx.strokeText(text, x, y);
  ctx.fillText(text, x, y);
  ctx.globalAlpha = 1;
  return canvasToBlob(canvas, file.type || "image/png");
};

export const cropImage = async (
  file: File,
  x: number, y: number, width: number, height: number
): Promise<Blob> => {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, x, y, width, height, 0, 0, width, height);
  return canvasToBlob(canvas, file.type || "image/png");
};

export const getImageInfo = async (file: File): Promise<{
  width: number; height: number; size: string; type: string; name: string;
}> => {
  const img = await loadImage(file);
  return {
    width: img.naturalWidth,
    height: img.naturalHeight,
    size: formatBytes(file.size),
    type: file.type,
    name: file.name,
  };
};

export const compressToTargetSize = async (
  file: File,
  targetKB: number,
  format = "image/jpeg"
): Promise<Blob> => {
  let quality = 0.9;
  let blob = await canvasToBlob(
    await (() => {
      return loadImage(file).then(img => {
        const c = document.createElement("canvas");
        c.width = img.width; c.height = img.height;
        c.getContext("2d")!.drawImage(img, 0, 0);
        return c;
      });
    })(),
    format,
    quality
  );

  while (blob.size > targetKB * 1024 && quality > 0.05) {
    quality -= 0.05;
    blob = await canvasToBlob(
      await (() => {
        return loadImage(file).then(img => {
          const c = document.createElement("canvas");
          c.width = img.width; c.height = img.height;
          c.getContext("2d")!.drawImage(img, 0, 0);
          return c;
        });
      })(),
      format,
      quality
    );
  }
  return blob;
};

export const extractDominantColors = async (file: File, count = 5): Promise<string[]> => {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 100 / Math.max(img.width, img.height));
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

  const buckets: Record<string, number> = {};
  for (let i = 0; i < data.length; i += 4) {
    const r = Math.round(data[i] / 32) * 32;
    const g = Math.round(data[i + 1] / 32) * 32;
    const b = Math.round(data[i + 2] / 32) * 32;
    if (data[i + 3] < 10) continue;
    const key = `${r},${g},${b}`;
    buckets[key] = (buckets[key] || 0) + 1;
  }

  return Object.entries(buckets)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(([k]) => {
      const [r, g, b] = k.split(",").map(Number);
      return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
    });
};

export const mergeImages = async (
  files: File[],
  layout: "horizontal" | "vertical"
): Promise<Blob> => {
  const images = await Promise.all(files.map(loadImage));
  const canvas = document.createElement("canvas");

  if (layout === "horizontal") {
    canvas.width = images.reduce((sum, img) => sum + img.width, 0);
    canvas.height = Math.max(...images.map(img => img.height));
    const ctx = canvas.getContext("2d")!;
    let x = 0;
    images.forEach(img => { ctx.drawImage(img, x, 0); x += img.width; });
  } else {
    canvas.width = Math.max(...images.map(img => img.width));
    canvas.height = images.reduce((sum, img) => sum + img.height, 0);
    const ctx = canvas.getContext("2d")!;
    let y = 0;
    images.forEach(img => { ctx.drawImage(img, 0, y); y += img.height; });
  }

  return canvasToBlob(canvas, "image/png");
};

export const addTextToImage = async (
  file: File,
  text: string,
  options: { x?: number; y?: number; fontSize?: number; color?: string; font?: string } = {}
): Promise<Blob> => {
  const img = await loadImage(file);
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);

  const { x = img.width / 2, y = img.height / 2, fontSize = 48, color = "#ffffff", font = "Impact" } = options;
  ctx.font = `${fontSize}px ${font}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.strokeStyle = "rgba(0,0,0,0.8)";
  ctx.lineWidth = fontSize / 12;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  return canvasToBlob(canvas, file.type || "image/png");
};
