import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

function createPng(width, height, getPixel) {
  const rowSize = 1 + width * 4;
  const rawData = Buffer.alloc(rowSize * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0; // Filter: None
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = getPixel(x, y, width, height);
      const pxOffset = rowOffset + 1 + x * 4;
      rawData[pxOffset] = r;
      rawData[pxOffset + 1] = g;
      rawData[pxOffset + 2] = b;
      rawData[pxOffset + 3] = a;
    }
  }

  const deflated = zlib.deflateSync(rawData);

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crc = Buffer.alloc(4);
    const crcVal = zlib.crc32(Buffer.concat([typeBuf, data]));
    crc.writeUInt32BE(crcVal >>> 0, 0);
    return Buffer.concat([len, typeBuf, data, crc]);
  }

  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', deflated),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

// Draw Excel Icon
function drawExcelIcon(isMaskable) {
  return (x, y, w, h) => {
    const nx = x / w;
    const ny = y / h;

    // Background base
    let r = 15, g = 23, b = 42, a = 255;

    // Inner badge coordinates (smaller if maskable for 15% safe margin)
    const scale = isMaskable ? 0.72 : 0.88;
    const cx = 0.5;
    const cy = 0.5;
    const rx = (nx - cx) / scale + cx;
    const ry = (ny - cy) / scale + cy;

    // Green Badge box
    const badgeLeft = 0.22;
    const badgeTop = 0.22;
    const badgeRight = 0.78;
    const badgeBottom = 0.78;

    if (rx >= badgeLeft && rx <= badgeRight && ry >= badgeTop && ry <= badgeBottom) {
      // Rounded corners
      const cornerR = 0.08;
      const dx = Math.max(badgeLeft + cornerR - rx, 0, rx - (badgeRight - cornerR));
      const dy = Math.max(badgeTop + cornerR - ry, 0, ry - (badgeBottom - cornerR));
      if (dx * dx + dy * dy <= cornerR * cornerR) {
        // Inside Green Badge
        r = 16;
        g = 124;
        b = 65; // #107C41 Excel green

        // Border highlight
        if (
          rx <= badgeLeft + 0.015 ||
          rx >= badgeRight - 0.015 ||
          ry <= badgeTop + 0.015 ||
          ry >= badgeBottom - 0.015
        ) {
          r = 74;
          g = 222;
          b = 128; // #4ADE80
        }

        // Letter 'X'
        const lx = (rx - 0.35) / 0.30;
        const ly = (ry - 0.35) / 0.30;
        if (lx >= 0 && lx <= 1 && ly >= 0 && ly <= 1) {
          const thickness = 0.16;
          const diag1 = Math.abs(lx - ly) < thickness;
          const diag2 = Math.abs(lx - (1 - ly)) < thickness;
          if (diag1 || diag2) {
            r = 255;
            g = 255;
            b = 255; // White
          }
        }
      }
    } else if (rx >= 0.50 && rx <= 0.86 && ry >= 0.16 && ry <= 0.84) {
      // Back spreadsheet card
      r = 30;
      g = 41;
      b = 59;
      // Grid lines
      if (Math.abs(ry - 0.38) < 0.01 || Math.abs(ry - 0.60) < 0.01 || Math.abs(rx - 0.68) < 0.01) {
        r = 71;
        g = 85;
        b = 105;
      }
    }

    return [r, g, b, a];
  };
}

const publicDir = path.resolve('public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 192x192 PNG
fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), createPng(192, 192, drawExcelIcon(false)));
console.log('✓ Created pwa-192x192.png');

// 512x512 PNG
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), createPng(512, 512, drawExcelIcon(false)));
console.log('✓ Created pwa-512x512.png');

// Maskable 512x512 PNG (15% safe padding)
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), createPng(512, 512, drawExcelIcon(true)));
console.log('✓ Created pwa-maskable-512x512.png');

// Apple Touch Icon 180x180 PNG
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), createPng(180, 180, drawExcelIcon(false)));
console.log('✓ Created apple-touch-icon.png');

// Favicon 48x48
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), createPng(48, 48, drawExcelIcon(false)));
console.log('✓ Created favicon.ico');
