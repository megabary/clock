// Locks a sound with a 12 digit code: node lock.js <in.mp3> <out.bin> <file to keep the code in, outside the repository>
// out.bin = salt (16) + iv (12) + AES-GCM. The code goes through a million rounds of PBKDF2, so that guessing takes years.
const { webcrypto: w, randomInt } = require('crypto'), fs = require('fs'), [, , src, out, keep] = process.argv;
(async () => {
  const code = fs.existsSync(keep) ? fs.readFileSync(keep, 'utf8').trim() : Array.from({ length: 12 }, () => randomInt(10)).join('');
  const salt = w.getRandomValues(new Uint8Array(16)), iv = w.getRandomValues(new Uint8Array(12));
  const base = await w.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
  const bits = await w.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 1000000 }, base, 256);
  const key = await w.subtle.importKey('raw', bits, 'AES-GCM', false, ['encrypt']);
  fs.writeFileSync(out, Buffer.concat([salt, iv, Buffer.from(await w.subtle.encrypt({ name: 'AES-GCM', iv }, key, fs.readFileSync(src)))])); fs.writeFileSync(keep, code + '\n', { mode: 0o600 });
})();
