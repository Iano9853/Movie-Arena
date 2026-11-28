const fs = require('fs');
const zlib = require('zlib');

async function restore() {
  const buf = fs.readFileSync('src/App.tsx');
  const target = Buffer.from([0x78, 0x9c]);
  const firstIdx = buf.indexOf(target);

  if (firstIdx === -1) {
    console.log('No compressed markers found.');
    return;
  }

  let output = [buf.slice(0, firstIdx)];
  let offset = firstIdx;

  while (offset < buf.length) {
    if (buf[offset] === 0x78 && buf[offset + 1] === 0x9c) {
      const decompResult = await new Promise((resolve, reject) => {
        const inf = zlib.createInflate();
        const chunks = [];
        inf.on('data', (c) => chunks.push(c));
        inf.on('end', () => {
          resolve({
            data: Buffer.concat(chunks),
            consumed: inf.bytesWritten,
          });
        });
        inf.on('error', (e) => reject(e));
        inf.write(buf.slice(offset));
        inf.end();
      });

      console.log(
        `Decompressed chunk at ${offset}: ${decompResult.data.length} bytes, consumed ${decompResult.consumed} bytes`
      );
      output.push(decompResult.data);
      offset += decompResult.consumed;
    } else {
      const next = buf.indexOf(target, offset);
      if (next === -1) {
        output.push(buf.slice(offset));
        break;
      } else {
        output.push(buf.slice(offset, next));
        offset = next;
      }
    }
  }

  const finalBuf = Buffer.concat(output);
  fs.writeFileSync('src/App.tsx', finalBuf);
  console.log('Successfully restored App.tsx! Total size:', finalBuf.length, 'bytes');
}

restore().catch(console.error);
