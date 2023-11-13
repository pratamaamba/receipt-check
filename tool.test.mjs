import assert from 'node:assert/strict';
import { parse, verify } from './tool.mjs';

const sample='receipt text';
const digest=createHash('sha256').update(sample).digest('hex');
assert.deepEqual(verify(digest+'  note.txt',()=>sample),[{path:'note.txt',matches:true}]);
assert.throws(()=>parse('not a checksum'));
