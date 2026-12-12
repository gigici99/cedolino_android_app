import fs from 'node:fs';
import path from 'node:path';
export const Paths = { cache: process.env.COMPAT_DIR + '/cache' };
export class File {
  uri: string;
  constructor(a: any, b?: string) { this.uri = b ? path.join(typeof a === 'string' ? a : a.uri ?? a, b) : a; }
  get exists() { return fs.existsSync(this.uri); }
  delete() { fs.rmSync(this.uri); }
  create() { fs.mkdirSync(path.dirname(this.uri), { recursive: true }); fs.writeFileSync(this.uri, ''); }
  async write(b: Uint8Array) { fs.writeFileSync(this.uri, b); }
  async bytes() { return new Uint8Array(fs.readFileSync(this.uri)); }
}
