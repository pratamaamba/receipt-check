import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export function parse(source) {
  return source.split(/\r?\n/).filter(Boolean).map(line => {
    const match = /^([a-f0-9]{64})  ([^\0]+)$/.exec(line);
    if (!match) throw new Error('Invalid checksum record');
    return { expected: match[1], path: match[2] };
  });
}

export function verify(records, read) {
  return parse(records).map(item => {
    const actual = createHash('sha256').update(read(item.path)).digest('hex');
    return { path: item.path, matches: actual === item.expected };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const manifest=readFileSync(process.argv[2],'utf8');
  const result=verify(manifest,path=>readFileSync(path));
  console.log(JSON.stringify(result,null,2));
}
