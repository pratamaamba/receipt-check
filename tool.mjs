import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export function parse(source) {
  return source.split(/\r?\n/).filter(Boolean).map(line => {
    const match = /^([a-f0-9]{64})  ([^\0]+)$/.exec(line);
    if (!match) throw new Error('Invalid checksum record');
    return { expected: match[1], path: match[2] };
  });
}

