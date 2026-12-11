#!/usr/bin/env node
import fs from 'node:fs';
const TYPE_INDEX = { 1:0, 3:1, 34:2, 43:3, 47:4, 50:5, 49:6, 10000:10, 10002:10 };
const [, , input, output = 'data.json'] = process.argv;
if (!input) { console.error('用法: node tools/to-data.js <chat.jsonl> [data.json]'); process.exit(1); }
const records = fs.readFileSync(input, 'utf8').split('\n').filter(l => l.trim()).map(l => JSON.parse(l));
const senders = new Map();
for (const r of records) senders.set(r.u, (senders.get(r.u) ?? 0) + 1);
const owner = [...senders.entries()].sort((a,b) => b[1]-a[1])[0]?.[0];
const messages = records.map(r => { const k = TYPE_INDEX[r.lt] ?? 9; return k === 10 ? [r.t,2,10] : [r.t, r.u === owner ? 1 : 0, k]; });
const partner = [...senders.keys()].find(u => u !== owner) ?? '对方';
fs.writeFileSync(output, JSON.stringify({ meta: { title: partner + ' × 我 · 聊天量化', partner, owner: '我', exportedAt: new Date(Date.now()+8*3600*1000).toISOString().slice(0,19) }, types: ['文字','图片','语音','视频','表情','通话','文件','链接','转账','其他','系统'], messages }));
console.log('写入 ' + output + '：' + messages.length + ' 条');
