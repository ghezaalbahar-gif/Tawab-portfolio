/** Build the public URLs for a numbered image set copied from the portfolio documents. */
export function gallery(folder, count) {
  return Array.from({ length: count }, (_, i) => `/images/gallery/${folder}/${String(i + 1).padStart(2, '0')}.jpg`);
}
