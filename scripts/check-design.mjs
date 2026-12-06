import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const read=p=>fs.readFileSync(p,'utf8');
const design=read('styles/design-system.css'),html=read('index.html'),app=read('js/app.js'),ref=read('styles/refinements.css');
const managed=["card-space","group-space","nested-card-space","card-edge","panel-radius","quiet-surface","layout-space","section-space","ui-gap","ui-pad","navigation-rail","page-max","form-label-size","form-text-size","form-control-height","form-label-gap","form-gap","form-inner-gap","form-control-radius","status-track-width","status-track-height"];
for(const n of managed){
 assert.match(design,new RegExp('--'+n+'\\s*:'));
 for(const f of ['base','components','refinements','theme','booking-dialog'])assert.doesNotMatch(read('styles/'+f+'.css'),new RegExp('--'+n+'\\s*:'),f+' duplicates '+n);
}
const known=new Set([...design.matchAll(/(--ds-[\w-]+)\s*:/g)].map(m=>m[1]));
for(const m of design.matchAll(/var\((--ds-[\w-]+)/g))assert(known.has(m[1]),'Undefined token '+m[1]);
assert(html.indexOf('styles/design-system.css?v=')>html.indexOf('styles/refinements.css?v='));
assert(design.includes('padding-block:var(--ds-row-pad)'));
assert(design.includes('.concert-songs>li:first-child{border-top:0}'));
assert(app.includes('concertSongs(s?.songs||[])'));
assert(!app.slice(app.indexOf('function renderConcert(){')).includes('<span class="muted">팀장 지정 필요</span>'));
const art=decodeURIComponent(ref.match(/--alg-static-vinyl:url\("data:image\/svg\+xml,([^"]+)"\)/)[1]);
assert(!/Gradient|url\(#shine\)/.test(art));
for(const f of ['js/app.js','js/bootstrap.js'])execFileSync(process.execPath,['--check',f],{stdio:'inherit'});
assert(!app.split('\n').filter(l=>!l.trimStart().startsWith('//')).join('\n').includes('(KST)'),'Visible KST suffix');
assert(app.includes('class="concert-application-deadline"'));
assert(design.includes('.concert-application-deadline>strong{color:var(--red)'));
assert(app.includes('<div id="bkCalendar"></div>${bkRules()}'),'Booking guidelines must follow the calendar');
assert(app.includes('regularPrinciplesHtml()+coverageHtml()+\'</section>\''),'Regular overview combines principles and coverage');
assert(design.includes('grid-template-columns:minmax(0,1fr);gap:var(--card-space);align-content:start'),'Booking major sections use shared spacing');
assert(design.includes('--ds-action-gap:var(--ds-space-3)'),'Shared action spacing missing');
assert(design.includes('.bk-legend{margin-block:var(--card-space) 0;gap:var(--ds-action-gap) var(--card-space)'),'Legend uses shared section spacing');
console.log('Design contract PASS: '+known.size+' tokens, '+managed.length+' aliases. Browser visual QA still required.');
