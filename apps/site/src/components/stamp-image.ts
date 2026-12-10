const imageTypes = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

export async function prepareStampImage(file: File): Promise<string> {
  if (!imageTypes.includes(file.type)) {
    throw new Error("Choose a PNG, JPEG, WebP, or SVG image.");
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Choose an image smaller than 10 MB.");
  }

  const url = URL.createObjectURL(file);
  try {
    // Decode SVG in image mode and export pixels so raw SVG markup never enters the stamp.
    const image = new Image();
    image.src = url;
    await image.decode();

    const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    const width = Math.max(1, Math.round(image.naturalWidth * scale));
    const height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("This browser could not prepare the image.");
    context.drawImage(image, 0, 0, width, height);

    const pixels = context.getImageData(0, 0, width, height);
    let left = width;
    let top = height;
    let right = -1;
    let bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (pixels.data[(y * width + x) * 4 + 3] === 0) continue;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
      }
    }
    if (right === -1) throw new Error("The image is fully transparent.");

    if (left !== 0 || top !== 0 || right !== width - 1 || bottom !== height - 1) {
      canvas.width = right - left + 1;
      canvas.height = bottom - top + 1;
      context.putImageData(pixels, -left, -top);
    }
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}
