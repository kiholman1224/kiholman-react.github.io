// The database stores paths like "img/mars.jpg". The app is hosted in a
// subfolder of the github.io site and uses hash routing, so image paths must
// stay relative to index.html (no leading slash) to load from that subfolder.
export function imagePath(src = "") {
  return src.replace(/^\/+/, "");
}
