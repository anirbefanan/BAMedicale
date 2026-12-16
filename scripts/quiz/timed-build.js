// Generates the public and unlisted test pages for seminars that define quizOpenAt (timed ice-breaker quiz).
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const template = require('./timed-template.js');
const root = path.resolve(__dirname, '../..'), check = process.argv.includes('--check');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'content.js'), 'utf8'), ctx);
function output(file, body) {
  const p = path.join(root, file), b = Buffer.from(body);
  if (check) assert(fs.existsSync(p) && fs.readFileSync(p).equals(b), 'Stale ' + file);
  else { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, b); }
}
for (const event of Object.values(ctx.window.BAMEDICALE_DATA.seminars)) {
  if (!event.quizOpenAt) continue;
  assert(/\+07:00$/.test(event.quizOpenAt) && /\+07:00$/.test(event.quizCloseAt), 'quiz window must carry +07:00');
  assert(/^quiz\/[a-z0-9-]+-t[a-z0-9]{6}\.html$/.test(event.quizTestPage || ''), 'quizTestPage is required');
  output(`quiz/${event.id}.html`, template(event, 'public'));
  output(event.quizTestPage, template(event, 'test'));
}
if (!check) console.log('timed quiz pages generated');
