export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve) => {
    if (!src) return resolve();
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
};

export const preloadImages = async (urls: string[]) => {
  const uniq = Array.from(new Set(urls.filter(Boolean)));
  await Promise.all(uniq.map((u) => preloadImage(u)));
};
