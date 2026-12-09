import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const projects=JSON.parse(fs.readFileSync('src/data/projects.json','utf8'));
assert.equal(projects.length,5);
assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
for(const p of projects){
  for(const field of ['id','title','category','problem','summary','status','github','documentation','lastVerified','scope']) assert.ok(p[field],`${p.id}: ${field}`);
  assert.ok(fs.existsSync(path.join('public',p.image)),p.image);
  for(const url of [p.github,p.documentation,p.demo].filter(Boolean))assert.equal(new URL(url).protocol,'https:');
  assert.ok(!JSON.stringify(p).includes('ai-prep-coach'),'private project must remain absent');
}
assert.ok(projects.find(p=>p.id==='careflow-ai').scope.includes('Not clinically validated'));
assert.ok(projects.find(p=>p.id==='knowdoc-ai').scope.includes('does not offer hybrid'));
assert.ok(projects.find(p=>p.id==='collabdocs').scope.includes('No secure authentication'));
const publicSource=fs.readFileSync('src/data/portfolio.ts','utf8');
assert.ok(publicSource.includes('saisakethnagavalli@gmail.com'));
assert.ok(publicSource.includes('Delray Beach, Florida'));
assert.ok(!publicSource.includes('phoneHref'));
const about=fs.readFileSync('src/App.tsx','utf8');
for(const company of ['Databricks','Informative Web Solutions','Vivma Software']) {
  assert.ok(publicSource.includes(company), `Missing experience: ${company}`);
  assert.ok(about.includes(company), `Outdated bio: ${company}`);
}
for(const company of ['Included Health','Neon IT Systems']) {
  assert.ok(!publicSource.includes(company) && !about.includes(company), `Stale experience: ${company}`);
}
assert.ok(fs.readFileSync('public/resume/Sai_Saketh_Nagavalli_Resume.pdf').subarray(0,5).equals(Buffer.from('%PDF-')));
const collab = projects.find(p=>p.id==='collabdocs');
assert.ok(!collab.demo, 'do not link the unavailable CollabDocs demo until its document workflow passes');
const featured = fs.readFileSync('src/components/FeaturedProjects.tsx','utf8');
for (const id of ['urbanlake','knowdoc-ai','careflow-ai']) {
  assert.ok(projects.some(p=>p.id===id) && featured.includes(id), `Unknown featured project: ${id}`);
}
console.log('Content verification passed: 5 projects, source links, assets and scope boundaries.');
