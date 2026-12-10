// Run with node --test tests/regression.test.cjs
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),src=fs.readFileSync(path.join(root,'js/app.js'),'utf8');
const extract=name=>{const m=src.match(new RegExp('function '+name+'\\([^\\n]*'));assert.ok(m,name);const first=m[0].split(/(?<=\\})function /)[0];if(first.endsWith('}'))return first;const start=m.index,end=src.indexOf('\n}',start);assert.ok(end>start,name+' closing brace');return src.slice(start,end+2);};
test('local assets and scripts',()=>{for(const m of html.matchAll(/(?:src|href)="\.\/([^"?]+)\?v=[^"]+"/g)){assert.ok(fs.existsSync(path.join(root,m[1])),m[1]);if(m[1].endsWith('.js'))new vm.Script(fs.readFileSync(path.join(root,m[1]),'utf8'));}assert.ok(!/algSource|patchApp|DecompressionStream/.test(html));});
test('booking, permissions, routing and filters',()=>{const results=new Function(["bkShiftMonth","bkLastDate","bkAdd","bkWeekStart","bkTime","bkParse","bkAllowed","bkCanWrite","siteRouteAllowed","siteRouteApply","bkDuration","bkLimits","bkLimitText","bkProjectMembers","filteredProjects","slotType","sortedSlots","bkPolicyContent","bkPolicyNotice","bkRules"].map(extract).join('\n')+"\nconst results=[];function check(n,v){results.push([n,!!v])}\nconst bookingL=(ko,en)=>ko,esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;'),bkToday=()=>'2026-12-03',bkSession=()=>{},canWrite=()=>!!data&&!data.guest&&(data.me.admin||data.me.readOnly!==true),roles=['보컬','기타','베이스','드럼','키보드'],title=p=>p.name,memberName=id=>id||'',recruitingFirst=p=>p;\nlet data={guest:false,me:{admin:false,memberId:'a'},config:{semester:'27SS',bookingLimits:{regular:{count:2,minutes:120},project:{count:2,minutes:60}}},regularTeams:[{semester:'26FW'}],members:[{id:'a',active:true},{id:'b',active:true},{id:'c',active:false}],projects:[{id:'p',name:'Stevie',semester:'27SS',status:'모집 중',leaderId:'a',songs:[{artist:'Wonder',title:'I Wish',slots:[{role:'기타',memberId:''},{role:'보컬',memberId:'b'},{role:'드럼',memberId:'c'}]}]},{id:'old',name:'Old',semester:'26FW',status:'모집 완료',songs:[]}]};\nlet tab,semester='27SS',detail,profileDetail,bookingMonth,query='',filter='전체',instrument='',bkRulesOpen=false;\ncheck('December year rollover',bkShiftMonth('2026-12',1)==='2027-01');check('February nonleap booking cutoff',bkLastDate('2026-12-03')==='2027-02-28');check('February leap cutoff',bkLastDate('2023-12-03')==='2024-02-29');check('day rollover',bkAdd('2026-12-31',1)==='2027-01-01');check('Sunday week boundary',bkWeekStart('2026-12-03')==='2026-11-29');check('time 24:00 end only',bkParse('24:00',true)===1440);try{bkParse('24:00');check('reject 24:00 start',false)}catch(e){check('reject 24:00 start',true)}try{bkParse('12:60');check('reject invalid minutes',false)}catch(e){check('reject invalid minutes',true)}check('midnight output',bkTime(1440)==='24:00');check('normal access',siteRouteAllowed('projects')&&bkCanWrite()&&!siteRouteAllowed('admin'));data.me.readOnly=true;check('read-only cannot book',!bkCanWrite()&&bkAllowed());data.me.restricted=true;check('restricted tabs',!siteRouteAllowed('members')&&!siteRouteAllowed('regular')&&!siteRouteAllowed('projects')&&siteRouteAllowed('booking')&&siteRouteAllowed('mine'));data.me={admin:true};check('admin tabs',siteRouteAllowed('admin')&&!siteRouteAllowed('mine')&&bkCanWrite());data.guest=true;check('guest access',siteRouteAllowed('club')&&siteRouteAllowed('booking')&&!siteRouteAllowed('admin'));data.guest=false;data.me={memberId:'a'};\nsiteRouteApply({tab:'projects',semester:'27SS',project:'p',profile:'b'});check('route restores project/profile',tab==='projects'&&detail==='p'&&profileDetail==='b');siteRouteApply({tab:'admin',semester:'invalid',profile:'c'});check('invalid route fallback',tab==='club'&&semester==='27SS'&&profileDetail===null);siteRouteApply({tab:'booking',month:'2027-02'});check('valid booking month',bookingMonth==='2027-02');siteRouteApply({tab:'booking',month:'2027-03'});check('out-of-range month fallback',bookingMonth==='2026-12');check('dynamic duration text',bkLimitText('project').includes('1시간')&&bkLimitText('regular').includes('고정 예약 포함'));check('active project roster',JSON.stringify(bkProjectMembers(data.projects[0]))==='[\"a\",\"b\"]');semester='27SS';check('project semester filter',filteredProjects().length===1);query='wonder';check('artist search',filteredProjects().length===1);query='missing';check('empty search',filteredProjects().length===0);query='';instrument='기타';check('vacant slot filter',filteredProjects().length===1);instrument='보컬';check('occupied slot excluded',filteredProjects().length===0);check('disclosure collapsed',bkRules().includes('id=\"bkRulesDisclosure\">'));bkRulesOpen=true;check('disclosure expanded',bkRules().includes('id=\"bkRulesDisclosure\" open'));check('rules removed',!bkRules().includes('주간 기준')&&!bkRules().includes('예약 가능 기간'));return results;")();for(const [name,pass] of results)assert.ok(pass,name);});
test('adjacent album prefetch',()=>{const start=src.indexOf('function preloadAdjacent(){'),end=src.indexOf('\n function updatePlayback(){',start);assert.ok(start>=0&&end>start);for(const [name,pass] of new Function(src.slice(start,end)+"\nconst results=[];let called=[],index=0,photos=['a','b','c','d'],session={unavailable:new Set()},year={value:'y'},document={hidden:false};const live=()=>true,cachedAlbumPhoto=(s,y,id)=>{called.push(id);return Promise.resolve({src:id})};\npreloadAdjacent();results.push(['adjacent first wrap',JSON.stringify(called)==='[\"b\",\"d\"]']);called=[];index=2;preloadAdjacent();results.push(['adjacent middle',JSON.stringify(called)==='[\"d\",\"b\"]']);called=[];session.unavailable.add('y:d');preloadAdjacent();results.push(['skip unavailable',JSON.stringify(called)==='[\"a\",\"b\"]']);called=[];photos=['a','b'];index=0;preloadAdjacent();results.push(['deduplicate two photos',JSON.stringify(called)==='[\"b\"]']);called=[];document.hidden=true;preloadAdjacent();results.push(['hidden document skips prefetch',called.length===0]);return results;")())assert.ok(pass,name);});
test('detail URL',()=>{const route=new Function('location',extract('siteRouteRead')+';return siteRouteRead();')({hash:'#tab=projects&semester=27SS&project=p&profile=b'});assert.equal(route.project,'p');assert.equal(route.profile,'b');});
test('request deadline starts immediately and fails safely',async()=>{const start=src.indexOf('function requestWithDeadline('),end=src.indexOf('\nasync function rpc(',start);const fn=new Function('albumText',src.slice(start,end)+';return requestWithDeadline;')((a,b)=>b);let invoked=false;const p=fn(()=>{invoked=true;return Promise.resolve(42)},50);assert.ok(invoked);assert.equal(await p,42);let aborted=false;await assert.rejects(fn(()=>new Promise(()=>{}),5,true,()=>aborted=true),{code:'REQUEST_TIMEOUT'});assert.ok(aborted);});
test('persistent player and booking guidance',()=>{assert.ok(src.includes('function renderShell('));assert.ok(src.includes('id="bkRulesDisclosure"'));assert.ok(!src.includes('positionSidebarMusic'));assert.ok(!src.includes('musicExternal'));assert.ok(html.includes('id="musicTitle" target="_blank"'));});

test('administrator free booking is gated by server capability and role',()=>{const fn=new Function('data','bkCanWrite','bookingView','return ('+extract('bkFreeEnabled')+')();');assert.equal(fn({me:{admin:true}},()=>true,{features:{adminFreeBooking:true}}),true);assert.equal(fn({me:{admin:true}},()=>true,{}),false);assert.equal(fn({me:{admin:false}},()=>true,{features:{adminFreeBooking:true}}),false);assert.equal(fn({me:{admin:true}},()=>false,{features:{adminFreeBooking:true}}),false);});

test('weekly maintenance appears before calendar and uses independent authenticated state',()=>{const start=src.indexOf('function renderBooking(){'),end=src.indexOf('const rulesDisclosure=',start);const markup=src.slice(start,end);assert.ok(markup.indexOf('maintenanceCard')>=0&&markup.indexOf('maintenanceCard')<markup.indexOf('bk-month-toolbar'));assert.ok(src.includes("rpc('maintenanceGet',{})"));for(const action of ['maintenanceSettingsSave','maintenanceComplete','maintenanceReplace','maintenanceRequest','maintenanceResolve'])assert.ok(src.includes(action));assert.ok(src.includes("maintenanceBlocked(type,fd.get"));assert.ok(src.includes("trashResult:fd.get('trashResult')"));assert.ok(src.includes("dehumidifierResult:fd.get('dehumidifierResult')"));assert.ok(src.includes("maintenanceGuidance(false,v.threshold)"));assert.ok(src.includes("maintenanceMaybeReminder"));assert.ok(src.includes("bk-maintenance-marker"));});

test('maintenance guidance separates mandatory vacuum and conditional disposal',()=>{const helpers=src.slice(src.indexOf('function maintenanceTasks()'),src.indexOf('function maintenanceDisposalField('));const result=new Function('bookingL','esc',helpers+';return {tasks:maintenanceTaskSummary(),guide:maintenanceGuidance(false,3)};')((a,b)=>a,String);assert.ok(result.tasks.includes('청소기로 바닥 전체 청소'));assert.ok(result.tasks.includes('카펫'));assert.ok(!result.tasks.includes('봉투'));assert.ok(result.guide.includes('<details class="maintenance-guidance">'));assert.ok(result.guide.includes('1~2일'));assert.ok(result.guide.includes('팀 예약자 안내'));assert.ok(result.guide.includes('미해결 경고가 3회'));assert.ok(!src.includes('maintenanceShareMarkup'));assert.ok(src.includes('maintenance-deadline'));});

test('compact maintenance and postponement controls',()=>{assert.ok(!src.includes("+'</div>'+maintenanceTaskSummary()+maintenanceGuidance()"));assert.ok(src.includes('상태 확인은 필수입니다'));assert.ok(src.includes("'maintenanceDefer'"));assert.ok(src.includes('v.assignmentWeek||v.week'));assert.ok(src.includes('if(maintenanceVisible())maintenanceLoad();'));assert.ok(src.includes('MAINTENANCE_CACHE_MS=60000'));});

test('replacement options respect the semester assignment cap',()=>{assert.ok(src.includes('(m.assigned??0)<2'));assert.ok(src.includes('학기당 개인별 최대 2회'));});

test('administrator reservation terminology and maintenance snapshot reuse',()=>{assert.ok(!src.includes('관리자 자유 예약'));assert.ok(src.includes("L('관리자 예약','Administrator booking')"));const run=new Function('data','maintenanceVisible','maintenanceAt','bkWeekStart','bkToday','maintenanceApply',extract('maintenanceConsumeSnapshot')+';return maintenanceConsumeSnapshot();');const make=(week='2026-11-29')=>({config:{semester:'26FW'},maintenanceSnapshot:{semester:'26FW',week}});let n=0;const args=[()=>true,0,()=> '2026-11-29',()=> '2026-12-05',()=>n++];let d=make();assert.equal(run(d,...args),true);assert.equal(run(d,...args),false);assert.equal(n,1);assert.equal(run(make('2026-11-22'),...args),false);assert.equal(run(make(),()=>true,1,...args.slice(2)),false);assert.ok(src.includes('maintenancePeriodKey(previous)!==maintenancePeriodKey(maintenanceState)'));});

test('performance playlist name is independent and optional',()=>{const heading=new Function('data','albumText','performancePlaylist',extract('performanceHeading')+';return performanceHeading();');const ko=(a,b)=>a;assert.equal(heading({music:{title:'BGM',performanceTitle:'  Fall Concert  '}},ko,()=> 'PL1234567890'),'공연 영상 - Fall Concert');assert.equal(heading({music:{title:'BGM'}},ko,()=> 'PL1234567890'),'공연 영상');assert.equal(heading({music:{performanceTitle:'Fall Concert'}},ko,()=> ''),'공연 영상');assert.ok(src.includes('esc(performanceHeading())'));assert.ok(src.includes('id="performanceName"'));assert.ok(src.includes('title,url,performanceUrl,performanceTitle'));});

test('semester advance requires confirmation and exact typed code',()=>{const handler=extract('seasonTransferDialog');assert.ok(handler.includes('confirmation!==target'));assert.ok(handler.includes("rpc('advanceSemester',payload)"));assert.ok(handler.includes('teamActions'));assert.ok(extract('renderAdmin').includes("seasonTransferDialog(c,c.semester,c.nextSemester)"));});

test('assignment table disclosure survives reload and separates admin and regular views',()=>{const code=src.slice(src.indexOf('function assignmentDisclosureState(){'),src.indexOf('function bindAssignmentDisclosure(){'));const values=new Map(),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};const init=store=>new Function('localStorage',code+';return {state:assignmentExpanded,save:saveAssignmentDisclosure};')(store);const initial=init(storage);assert.deepEqual(initial.state,{admin:true,regular:false});initial.save('admin',false);const restored=init(storage);assert.deepEqual(restored.state,{admin:false,regular:false});restored.save('regular',true);assert.deepEqual(init(storage).state,{admin:false,regular:true});assert.deepEqual(init({getItem(){throw Error('blocked')}}).state,{admin:true,regular:false});assert.ok(src.includes('saveAssignmentDisclosure(key,show)'));});

test('maintenance guidance has a responsive compact grid scoped to booking card',()=>{const css=fs.readFileSync(path.join(root,'styles/refinements.css'),'utf8');assert.ok(css.includes('.maintenance-card .maintenance-guidance{container-type:inline-size}'));assert.ok(css.includes('@container (min-width:640px)'));assert.ok(css.includes('@container (min-width:1100px)'));assert.ok(css.includes('.maintenance-guidance dl>div:last-child{grid-column:span 2}'));assert.ok(css.includes('.maintenance-person-info{flex:0 1 auto}'));assert.ok(css.includes('max-width:1120px'));});

test('maintenance reminder opens immediately after login and cannot be permanently dismissed',()=>{const login=src.slice(src.indexOf('function openGuestLogin('),src.indexOf('function publicNoticeHtml(){'));assert.ok(login.indexOf('d.close();')>=0&&login.indexOf('d.close();')<login.indexOf('showBoot();')&&login.indexOf('showBoot();')<login.indexOf("await startupRPC('login'"));assert.ok(login.includes('render();')&&login.includes('await finishInitialBoot(1000);'));assert.ok(login.includes('finally{busy=false;}'));assert.ok(login.includes('else if(authenticated){bkWarm();maintenanceMaybeReminder();}'));assert.ok(login.indexOf('await finishInitialBoot(1000);')<login.indexOf('else if(authenticated){bkWarm();maintenanceMaybeReminder();}'));const reminder=extract('maintenanceMaybeReminder');assert.ok(!reminder.includes('localStorage'));assert.ok(!reminder.includes('data-maintenance-hide'));const simulate=new Function('v','data','token','busy','seen', 'let maintenanceReminderSeen=seen,opened=0;const maintenanceCurrent=()=>v,bkToday=()=> "2026-12-05",$=()=>({hidden:true}),document={querySelector:()=>null},bookingL=(a,b)=>a,maintenanceOwnPeriod=()=>({start:v.week,end:v.deadline}),esc=String,bkDialog=()=>{opened++};'+reminder+';maintenanceMaybeReminder();maintenanceMaybeReminder();return {opened,seen:maintenanceReminderSeen};');const v={active:true,semester:'26FW',week:'2026-11-29',deadline:'2026-12-05',people:[{id:'a',name:'A',done:false},{id:'b',name:'B',done:false}]},data={me:{memberId:'a'}};const first=simulate(v,data,'session1',false,'');assert.equal(first.opened,1);assert.equal(simulate(v,data,'session1',false,first.seen).opened,0);assert.equal(simulate(v,data,'session2',false,first.seen).opened,1);assert.equal(simulate(v,data,'session1',true,'').opened,0);assert.equal(simulate({...v,people:[{...v.people[0],done:true},v.people[1]]},data,'session2',false,'').opened,0);});

test('member and project collection controls precede summaries and personal teams share a row',()=>{for(const kind of ['info-strip','directory-overview']){const start=src.indexOf('class="'+kind+' collection-toolbar"');assert.ok(start>=0);assert.ok(src.indexOf('collection-controls',start)<src.indexOf('collection-summary',start));}assert.ok(src.includes('class="my-team-columns"'));assert.equal((src.match(/class="my-team-section"/g)||[]).length,2);const css=fs.readFileSync(path.join(root,'styles/components.css'),'utf8');assert.ok(css.includes('.collection-toolbar>.collection-controls{margin:0;justify-content:flex-start}'));assert.ok(css.includes('grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)'));});

test('personal project slots reuse the existing LP and preserve all historical projects',()=>{const run=new Function('ps','myCompactProjectCard','myEmptyTeamCard',extract('myProjectSlots')+';return myProjectSlots(ps);');const real=p=>'<real>'+p.id+'</real>',blank=k=>'<blank>'+k+'</blank>';assert.equal(run([],real,blank),'<blank>project</blank><blank>project</blank>');assert.equal(run([{id:1}],real,blank),'<real>1</real><blank>project</blank>');assert.equal(run([{id:1},{id:2}],real,blank),'<real>1</real><real>2</real>');assert.equal(run([{id:1},{id:2},{id:3}],real,blank),'<real>1</real><real>2</real><real>3</real>');assert.ok(extract('myEmptyTeamCard').includes('projectEmptyTrack()'));});

test('maintenance period settings require reset acknowledgment and send generation',()=>{const panel=src.slice(src.indexOf('function maintenanceAdminDialog(){'),src.indexOf('function renderBooking(){'));assert.ok(panel.includes('name="periodStart"'));assert.ok(panel.includes('name="periodEnd"'));assert.ok(panel.includes('name="confirmReset"'));assert.ok(panel.includes('confirm.required=changed'));assert.ok(panel.includes('confirm.checked=false;syncDates()'));assert.ok(panel.includes('periodStart:start.value,periodEnd:end.value,confirmReset:confirm.checked'));assert.ok(extract('maintenanceSubmit').includes('semester:data.config.semester,generation,...fields(f)'));assert.ok(extract('maintenanceMaybeReminder').includes('v.generation||0'));});

test('member detail shares activity teams without private team-building responses',()=>{const detail=extract('renderProfileDetail'),mine=extract('renderMine'),compact=extract('myCompactProjectCard');assert.ok(detail.includes('memberActivityTeams(m.id,m.id===data.me.memberId)'));assert.ok(!detail.includes('assignmentOwnHtml'));assert.ok(mine.includes('memberActivityTeams(id,true)'));assert.ok(compact.includes('regularSetlist(p.songs)'));assert.ok(!compact.includes('session-chip'));assert.ok(compact.includes('projectDescription(p,'));assert.ok(compact.includes('filled=slots.filter'));assert.ok(!src.includes('class="assignment-semester"'));assert.ok(!src.includes('<span class="muted">${esc(sem)}</span>'));});

test('team building responses are nested in the owner profile only',()=>{const panel=extract('profilePanel'),mine=extract('renderMine'),detail=extract('renderProfileDetail');assert.ok(panel.includes('includeTeamBuilding&&own&&m.id===data.me.memberId&&canWrite()?assignmentOwnHtml()'));assert.ok(mine.includes('profilePanel(member(id),true,true)'));assert.ok(!detail.includes('profilePanel(m,m.id===data.me.memberId,true)'));assert.ok(src.includes('class="profile-field assignment-own full"'));});

test('wide personal project cards split information and songs by available card width',()=>{const css=fs.readFileSync(path.join(root,'styles/components.css'),'utf8');assert.ok(css.includes('.my-project-grid{container-type:inline-size}'));assert.ok(css.includes('@container (min-width:440px)'));assert.ok(css.includes('.my-compact-project-info{grid-column:1;grid-row:2'));assert.ok(css.includes('.my-compact-project-songs{grid-column:2;grid-row:2'));});

test('personal project setlists fill unused card height in both layouts',()=>{const css=fs.readFileSync(path.join(root,'styles/components.css'),'utf8');assert.ok(css.includes('grid-template-rows:auto auto minmax(64px,1fr)'));assert.ok(css.includes('grid-auto-rows:minmax(40px,1fr)'));assert.ok(css.includes('font-size:15px;font-weight:500'));assert.ok(css.includes('white-space:normal;overflow-wrap:anywhere;font-weight:550'));});

test('project list actions and configurable limits',()=>{assert.ok(!extract('projectCard').includes('상세 · 참여'));assert.ok(extract('projectCard').includes('projectListSlot(p,s,t)'));assert.ok(extract('renderEditor').includes('p.songs.length<limit'));assert.ok(extract('renderEditor').includes('countDescription'));assert.ok(extract('renderAdmin').includes('projectLimitsEdit'));assert.ok(extract('projectLimitsDialog').includes('projectLimitsSave'));assert.ok(extract('maintenanceReplaceDialog').includes('agreed:f.elements.agreed.checked'));});

test('maintenance replacements require member agreement and administrator approval of the submitted request',()=>{const request=extract('maintenanceReplaceDialog'),approve=extract('maintenanceApproveDialog');assert.ok(request.includes('data.me.admin||id!==data.me.memberId'));assert.ok(request.includes('name="agreed" required'));assert.ok(request.includes('신청 후 반드시 운영진에게 알려 주세요'));assert.ok(!request.includes("'maintenanceReplace'"));assert.ok(approve.includes('!p?.request'));assert.ok(approve.includes('replacementId:r.id'));assert.ok(!approve.includes('<select'));assert.ok(src.includes('maintenanceApproveDialog(b.dataset.maintenanceApprove)'));});

test('admin adjustments, project limit modal and semester placeholder',()=>{assert.ok(extract('maintenanceAdjustDialog').includes('maintenanceWarningAdjust'));assert.ok(extract('maintenanceAdjustDialog').includes('missedAdjustment'));assert.ok(extract('maintenanceAdjustDialog').includes('expected:'));assert.ok(extract('renderAdmin').includes('c.nextSemester)'));assert.ok(src.includes('if(input)input.placeholder=placeholder'));assert.ok(extract('renderConcert').indexOf('id="ctHide"')<extract('renderConcert').indexOf('id="ctOrder"'));});

test('team requests are restricted to the corresponding regular team leader',()=>{const fn=new Function('data','canWrite',extract('ownRegularLeader')+';return ownRegularLeader');const team={leaderId:'a'};assert.equal(fn({me:{memberId:'a',admin:false}},()=>true)(team),true);for(const me of [{memberId:'b',admin:false},{memberId:'',admin:true},{memberId:'a',admin:true}])assert.equal(fn({me},()=>true)(team),false);assert.equal(fn({me:{memberId:'a',admin:false}},()=>false)(team),false);assert.ok(extract('regularCard').includes('fixed=now&&bkCanWrite()&&ownRegularLeader(t)'));assert.ok(extract('concertSubmitEditor').includes('!canManageConcertApplication(t)'));assert.ok(extract('renderConcert').includes('can=canManageConcertApplication(t)'));assert.ok(extract('bkPreference').includes('const editAllowed=ownRegularLeader(t)'));});

test('action dots follow role-specific outstanding tasks and pending replacement state',()=>{const f=new Function(extract('actionDotReasons')+';return actionDotReasons')();const me={memberId:'a'},flags={response:true,fixedPreference:true,concertSubmission:true,concertOrder:true,fixedAssignment:true,unpublish:true},v={active:true,deadline:'2099-01-05',people:[{id:'a',request:{id:'b'}}]};assert.deepEqual(Object.keys(f(flags,v,me,'2099-01-01')).sort(),['booking','concert','mine','regular']);assert.deepEqual(Object.keys(f(flags,v,{admin:true},'2099-01-01')).sort(),['admin','booking','concert']);assert.deepEqual(f({},v,{...me,readOnly:true},'2099-01-01'),{});assert.deepEqual(f({}, {...v,people:[{id:'a',done:true}]},me,'2099-01-01'),{});assert.ok(src.includes('p.request?\'disabled\':\'\''));assert.ok(src.includes("submit('maintenanceReject')"));});

test('responsive safety layer covers native controls, grids and local overflow',()=>{const css=fs.readFileSync(path.join(root,'styles/refinements.css'),'utf8');assert.ok(css.includes('::-webkit-date-and-time-value'));assert.ok(css.includes('.bk-dialog .maintenance-period-fields{grid-template-columns:minmax(0,1fr)}'));assert.ok(css.includes('.bk-dialog .bk-two{grid-template-columns:minmax(0,1fr)}'));assert.ok(css.includes('max-height:calc(100dvh - 24px)'));assert.ok(css.includes('.bk-dialog .maintenance-roster table{min-width:460px}'));assert.ok(css.includes('overflow-x:auto;overscroll-behavior-x:contain'));});

test('action badges and direct replacement review use current outstanding work',()=>{const f=new Function(extract('actionItemPending')+';return actionItemPending')();const me={memberId:'a'},v={active:true,deadline:'2099-01-05',people:[{id:'a',request:{id:'b'}}]};assert.ok(f({response:true},v,me,'2099-01-01').maintenance);assert.ok(f({},v,{admin:true},'2099-01-01').replacement);assert.ok(!f({}, {...v,people:[{id:'a',done:true}]},{admin:true},'2099-01-01').replacement);assert.ok(extract('paintActionItems').includes('flags.fixedPreferenceTeamIds.includes'));assert.ok(extract('paintActionItems').includes('flags.concertSubmissionTeamIds.includes'));assert.ok(extract('maintenancePaint').includes('maintenance-review-button'));assert.ok(!extract('maintenanceAdminDialog').includes('data-maintenance-approve'));});

test('maintenance completion retains its original row without a redundant replacement alert',()=>{const fn=extract('maintenancePaint');assert.ok(!fn.includes('maintenance-request-alert'));assert.ok(!fn.includes('maintenance-request-inline'));assert.ok(fn.indexOf('class="primary maintenance-review-button"')<fn.indexOf('class="maintenance-person-actions"'));assert.ok(!extract('paintActionItems').includes('교체 요청 검토 필요'));assert.ok(fn.includes('data-maintenance-approve'));});

test('maintenance review and completion share a right-aligned control group',()=>{const fn=extract('maintenancePaint');assert.ok(fn.indexOf('class="maintenance-person-controls"')<fn.indexOf('class="primary maintenance-review-button"'));assert.ok(fn.includes("+'</div></div>').join('')"));const css=fs.readFileSync(path.join(root,'styles/refinements.css'),'utf8');assert.ok(css.includes('justify-content:flex-end;gap:8px;margin-inline-start:auto'));assert.ok(css.includes(':is(.maintenance-review-button,[data-maintenance-complete])'));});

test('maintenance settings automatically refresh roster officer status without a checkbox',()=>{const fn=extract('maintenanceAdminDialog');assert.ok(!fn.includes('refreshOfficers'));assert.ok(fn.includes('최신 명부의 임원진 정보를 자동 반영'));assert.ok(fn.includes('maintenanceSettingsSave'));});

test('guide is administrator only and includes all operating tabs',()=>{const allowed=new Function('data','bkAllowed',extract('siteRouteAllowed')+';return siteRouteAllowed') ;assert.equal(allowed({me:{admin:true}},()=>true)('guide'),true);assert.equal(allowed({me:{admin:false}},()=>true)('guide'),false);assert.equal(allowed({guest:true},()=>false)('guide'),false);const fn=extract('renderGuide');assert.ok(fn.includes('!data?.me?.admin'));assert.ok(fn.includes('guideSearch'));assert.ok(fn.includes('data-guide-tab'));const doc=fs.readFileSync(path.join(root,'docs/site-guide.md'),'utf8');for(const name of ['예약 및 합주실 관리','회원 정보','정규 팀','프로젝트 팀','정기 공연','내 활동','운영 관리','업무 알림'])assert.ok(doc.includes(name),name);});

test('guide uses concise reference rows and responsive cards',()=>{const css=fs.readFileSync(path.join(root,'styles/refinements.css'),'utf8');assert.ok(css.includes('.guide-entry{display:grid'));assert.ok(css.includes('.guide-sections{display:grid;grid-template-columns:minmax(0,1fr)'));assert.ok(src.includes('탭별 핵심 기능과 클릭 순서'));const md=fs.readFileSync(path.join(root,'docs/site-guide.md'),'utf8');assert.ok(md.includes('DB 파일 관리'));assert.ok(md.includes('현재 사이트 설정을 우선합니다.'));});

test('guest calendar retains route, displays anonymous noninteractive events and excludes private sections',()=>{
 assert.ok(src.includes('loginRoute=pendingLoginRoute||siteRouteCurrent()'));
 assert.ok(src.includes('refreshSnapshotArgs(loginRoute)'));
 assert.ok(src.includes('pendingLoginRoute=null;siteRouteApply(loginRoute);consumeBookingSnapshot()'));
 assert.ok(src.includes("guest?'publicBookingMonth':'bookingMonth'"));
 assert.ok(src.includes("candidate<now||candidate>bkLastDate(today).slice(0,7)"));
 assert.ok(src.includes("<div id=\"bkCalendar\"></div>${guest?'':bkRules()}"));
 const line=new Function('data','bkTime','bkIsAdminFree',extract('bkEventLine')+';return bkEventLine;')({guest:true},n=>String(n),e=>e.type==='admin')({id:'secret',booker:'secret',headcount:2,type:'project',start:600,end:660});
 assert.ok(line.includes('bk-public-event')&&!line.includes('secret')&&!line.includes('<button')&&!line.includes('data-bk-id'));
});

test('expired past months are unavailable before clicking navigation',()=>{
 const min=new Function(extract('bkAdd')+';'+extract('bkEarliestRetainedMonth')+';return bkEarliestRetainedMonth;')();
 assert.equal(min('2026-12-07'),'2026-12');assert.equal(min('2026-12-06'),'2026-11');
 assert.ok(extract('bkBindMonthNav').includes('candidate<bkEarliestRetainedMonth(today)'));
});

test('project placeholders are LP only and preserve accessible empty labels',()=>{
 const render=new Function('albumText','esc','projectEmptyTrack',extract('myEmptyTeamCard')+';return myEmptyTeamCard;')((ko,en)=>ko,s=>s,()=>'<div class="project-empty-track"></div>');
 const project=render('project');assert.ok(project.includes('my-empty-project-card')&&project.includes('aria-label=')&&!project.includes('<p'));assert.ok(render('regular').includes('<p'));
});
test('footer is below initial viewport and desktop activity columns stretch to the same height',()=>{
 const css=fs.readFileSync(path.join(root,'styles/design-system.css'),'utf8');
 assert.ok(css.includes('min-height:calc(100svh + var(--ds-footer-scroll-tail))'));
 assert.ok(css.includes('margin-block-end:var(--ds-footer-clearance)'));
 assert.ok(css.includes('margin-inline-end:auto;text-align:left;align-items:flex-start'));
 assert.ok(css.includes('grid-auto-rows:minmax(min-content,1fr);align-self:stretch;align-content:stretch;align-items:stretch'));
});

test('home footer pairs credit and contacts without extra scroll clearance',()=>{
 const css=fs.readFileSync(path.join(root,'styles/design-system.css'),'utf8');
 assert.ok(css.includes('>#content[data-layout=home]{flex:0 0 auto;margin-block-end:var(--card-space)}'));
 assert.ok(css.includes('>.site-footer>.home-footer-credit{grid-column:1;grid-row:1'));
 assert.ok(css.includes('>.site-footer>.home-footer-main{grid-column:2;grid-row:1;justify-self:end'));
 assert.ok(css.includes('>.site-footer>.home-footer-main{grid-column:1;grid-row:2;justify-self:stretch;width:100%;text-align:right}'));
});

test('temporary startup failures retain credentials and only actual auth failures clear them',()=>{
 const check=new Function(extract('isAuthFailure')+';return isAuthFailure;')();
 assert.ok(check(new Error('로그인 세션이 만료되었습니다. 다시 로그인하세요.')));
 assert.ok(!check(new Error('Server HTTP 503'))&&!check(new Error('서버 응답이 지연되었습니다.')));
 assert.ok(src.includes('data=await restoreSessionSnapshot(initialRoute)'));
 assert.ok(src.includes("if(isAuthFailure(e)){enterGuest();"));
 assert.ok(src.includes("keepSession(token,remember,Number(r.expiresAt))"));
 assert.ok(src.includes("localStorage.removeItem('algRememberSession')"));
 const boot=fs.readFileSync(path.join(root,'js/bootstrap.js'),'utf8');
 assert.ok(boot.includes('window.algStartupBegin')&&boot.includes('if(!started&&!ready)'));
 assert.ok(!boot.includes('resetStartup'));
});

test('tonearm cartridge and stylus preserve separate outlines with cartridge painted last',()=>{
 const boot=fs.readFileSync(path.join(root,'js/bootstrap.js'),'utf8');
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const arm=s=>s.match(/<svg class="record-arm"[\s\S]*?<\/svg>/)?.[0];
 const a=arm(boot);assert.ok(a);assert.equal(a,arm(html));
 for(const cls of ['tonearm-outline','tonearm-fill','stylus-outline','stylus-fill','cartridge-body'])assert.equal((a.match(new RegExp('class="'+cls+'"','g'))||[]).length,1);
 assert.ok(a.indexOf('class="tonearm-outline"')<a.indexOf('class="cartridge-body"'));
 assert.ok(a.indexOf('class="stylus-outline"')<a.indexOf('class="cartridge-body"'));
 assert.ok(a.includes('92.5 79 L91.3 80.2')&&a.includes('M90 76.5 L81.5 85 L86.5 90 L95 81.5Z'));
 const points=cls=>a.match(new RegExp('class="'+cls+'"[^>]* d="([^"]+)"'))[1].match(/-?\d+(?:\.\d+)?/g).map(Number);
 const [x1,y1,x2,y2,x3,y3,x4,y4]=points('cartridge-body');
 const [sx,sy,ex,ey]=points('stylus-outline');
 assert.deepEqual([(x1+x4)/2,(y1+y4)/2],[92.5,79]);
 assert.deepEqual([sx,sy],[(x2+x3)/2,(y2+y3)/2]);
 assert.equal((sx-(x1+x4)/2)*(ey-sy)-(sy-(y1+y4)/2)*(ex-sx),0,'stylus extends along the cartridge centerline');
 assert.deepEqual(points('stylus-fill'),[sx,sy,ex,ey]);
});

test('vinyl parts share a half-unit outline and disc has one outer circle without legacy shadows',()=>{
 const boot=fs.readFileSync(path.join(root,'js/bootstrap.js'),'utf8');
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const svg=boot.match(/<svg class="record-arm"[\s\S]*?<\/svg>/)[0];
 const width=cls=>Number(svg.match(new RegExp('class="'+cls+'"[^>]*stroke-width="([^"]+)"'))[1]);
 assert.ok(Math.abs((width('tonearm-outline')-width('tonearm-fill'))/2-.5)<1e-8);
 assert.ok(Math.abs((width('stylus-outline')-width('stylus-fill'))/2-.5)<1e-8);
 assert.equal(width('cartridge-body'),.5);
 assert.equal((boot.split('const activeVinylSvg=')[1].split('\n')[0].match(/r=\\"156\\"/g)||[]).length,1);
 assert.ok(!fs.readFileSync(path.join(root,'styles/base.css'),'utf8').includes('box-shadow:0 12px 34px #1d1d1f23'));
 assert.ok(html.includes(svg));
});

test('login dialog has branded header, opt-in device guidance and preserves remember choice on retry',()=>{
 const login=extract('openGuestLogin');
 assert.ok(login.includes('guest-login-header')&&!login.includes('guest-login-logo')&&login.includes('guest-login-brand')&&login.includes('<h2 id="guest-login-title">Log in</h2>'));
 assert.ok(login.includes('rememberChecked=false')&&login.includes('aria-describedby="rememberLoginHint"'));
 assert.ok(login.includes('openGuestLogin(loginError,remember)'));
 assert.ok(login.includes("d.querySelector('#password').focus()"));
 const css=fs.readFileSync(path.join(root,'styles/design-system.css'),'utf8');
 assert.ok(css.includes('.guest-login-dialog .site-dialog-actions{display:grid;grid-template-columns:1fr 1fr'));
});
test('initial HTML has no visible redundant startup title',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.ok(!html.includes('startupFallback'));
 assert.ok(html.includes('<main id="app"><noscript>'));
 assert.ok(html.includes('id="bootScreen"'));
});

test('login form uses shared spacing and a subordinate unboxed remember row',()=>{
 const css=fs.readFileSync(path.join(root,'styles/design-system.css'),'utf8');
 assert.ok(css.includes('dialog.site-dialog.guest-login-dialog>.site-dialog-form{gap:var(--ds-dialog-gap)}'));
 const row=css.match(/dialog\.guest-login-dialog form label\.remember-login\{([^}]+)\}/)[1];
 assert.ok(row.includes('padding:0;background:transparent;border:0'));
 assert.ok(css.includes('.remember-login-copy{display:flex;align-items:baseline;flex-wrap:wrap;'));
 assert.ok(css.includes('.remember-login-title{font-size:var(--ds-text-small);font-weight:500'));
});

test('all modal backdrops dismiss only deliberate outside clicks and honor cancel guards',()=>{
 const bind=new Function(extract('bindDialogBackdrop')+';return bindDialogBackdrop;')();
 const handlers={};let closed=0,blocked=false;
 const d={open:true,getBoundingClientRect:()=>({left:10,right:100,top:20,bottom:120}),addEventListener:(n,fn)=>handlers[n]=fn,dispatchEvent:()=>!blocked,close:()=>closed++};
 bind(d);
 const inside={target:d,clientX:30,clientY:40,button:0},outside={target:d,clientX:5,clientY:10,button:0,preventDefault(){},stopPropagation(){}};
 handlers.pointerdown(inside);handlers.click(outside);assert.equal(closed,0);
 handlers.pointerdown(outside);handlers.click(inside);assert.equal(closed,0);
 handlers.pointerdown(outside);handlers.pointercancel();handlers.click(outside);assert.equal(closed,0);
 handlers.pointerdown(outside);handlers.click({...outside,clientX:150});assert.equal(closed,0);
 handlers.pointerdown(outside);handlers.click(outside);assert.equal(closed,1);
 blocked=true;handlers.pointerdown(outside);handlers.click(outside);assert.equal(closed,1);
 assert.equal((src.match(/bindDialogBackdrop\(d\);d\.showModal\(\)/g)||[]).length,5);
});

test('footer contacts use shared role name email columns without double width deduction',()=>{
 const css=fs.readFileSync(path.join(root,'styles/refinements.css'),'utf8');
 assert.ok(css.includes('grid-template-columns:max-content minmax(0,max-content) minmax(0,max-content)'));
 assert.ok(css.includes('grid-template-columns:subgrid'));
 assert.ok(!css.includes('max-width:calc(100% - 40px)')||!css.includes('.home-footer-contacts{max-width:calc(100% - 40px)}'));
 assert.ok(css.includes('.home-footer-email{grid-column:1;grid-row:2}'));
 assert.ok(src.includes('class="home-footer-name"')&&src.includes('class="home-footer-email"'));
});

test('mobile footer aligns the actual contact tracks to the right even when the wrapper fills its row',()=>{
 const css=fs.readFileSync(path.join(root,'styles/refinements.css'),'utf8');
 assert.ok(css.includes('grid-template-columns:max-content minmax(0,max-content) minmax(0,max-content);justify-content:end;justify-self:end;width:fit-content'));
});

test('compact mobile header keeps auth on the brand row and hides season without losing admin access',()=>{
 const css=fs.readFileSync(path.join(root,'styles/design-system.css'),'utf8');
 assert.ok(css.includes('#app>.sidebar>.semester-label{display:none}'));
 assert.ok(css.includes('#app>.sidebar>.side-bottom{display:contents}'));
 assert.ok(css.includes('#app>.sidebar>.side-bottom>:is(#guestLogin,#logout){position:static;grid-column:2;grid-row:1;justify-self:end'));
 assert.ok(css.includes('#app>.sidebar>nav{grid-column:1/-1;grid-row:2'));
 assert.ok(css.includes('#app>.sidebar>.side-bottom>.userbox{grid-column:2;grid-row:1'));assert.ok(css.includes('#app>.sidebar>.side-bottom>#logout{grid-column:3;height:var(--ds-small-control-height)'));assert.ok(css.includes('#adminNav{margin-inline-start:0;width:var(--ds-small-control-height);height:var(--ds-small-control-height)'));
});

test('reference-informed layout keeps desktop sizing but removes fixed list height on mobile',()=>{
 const css=fs.readFileSync(path.join(root,'styles/design-system.css'),'utf8');
 assert.ok(css.includes('height:var(--ds-setlist-height);min-height:var(--ds-setlist-height)'));
 assert.ok(css.includes('grid-auto-rows:minmax(var(--ds-mobile-list-row),auto)'));
 assert.ok(css.includes('height:auto;min-height:0;max-height:none;grid-auto-rows:minmax(var(--ds-mobile-list-row),auto)'));
 assert.ok(css.includes('my-empty-project-card>.project-empty-track>.static-vinyl{width:76px}'));
 assert.ok(css.includes('background:transparent;border:0;border-radius:0;padding-inline:0'));
});


test('authorized non-members have only home and booking, and own-booking actions',()=>{
 const role={me:{permitted:true,restricted:true,readOnly:true,memberId:'a'}};
 const allowed=new Function('data','bkAllowed',extract('siteRouteAllowed')+';return siteRouteAllowed;')(role,()=>true);
 assert.ok(allowed('club')&&allowed('booking'));for(const tab of ['concert','mine','members','regular','projects','admin','guide'])assert.equal(allowed(tab),false);
 const write=new Function('data','bkAllowed','canWrite',extract('bkCanWrite')+';return bkCanWrite();')(role,()=>true,()=>false);assert.equal(write,true);
 const edit=new Function('data','bkCanWrite',extract('bkCanChangeEvent')+';return bkCanChangeEvent;')(role,()=>true);
 assert.equal(edit({type:'permitted',own:true}),true);assert.equal(edit({type:'permitted',own:false}),false);assert.equal(edit({type:'regular',own:true}),false);
 assert.ok(!src.includes("if(data.me.permitted){$('content').localizedHTML="));assert.ok(src.includes("['regular','project','permitted'].map"));
});

test('authorized home shares the notice section and excludes only the fixed-booking guideline',()=>{
 const home=extract('renderClub');
 assert.ok(home.includes('noticeContentHtml(n)')&&home.includes('class="club-notice-section"')&&home.includes('clubSocialHtml()'));
 const render=new Function('data','bookingL','bkRulesOpen','bkPolicyNotice',extract('bkRules')+';return bkRules();');
 const ko=(a,b)=>a;
 assert.ok(!render({me:{permitted:true}},ko,false,()=>'<p>policy</p>').includes('고정 예약 변경'));
 assert.ok(render({me:{permitted:false}},ko,false,()=>'<p>policy</p>').includes('고정 예약 변경'));
});
test('tonearm bend has tangent continuity into the centered cartridge',()=>{
 const boot=fs.readFileSync(path.join(root,'js/bootstrap.js'),'utf8');
 const svg=boot.match(/<svg class="record-arm"[\s\S]*?<\/svg>/)[0];
 const d=cls=>svg.match(new RegExp('class="'+cls+'" d="([^"]+)"'))[1];
 assert.equal(d('tonearm-outline'),d('tonearm-fill'));
 const [x0,y0,x1,y1,c1x,c1y,c2x,c2y,x2,y2,x3,y3]=d('tonearm-outline').match(/-?\d+(?:\.\d+)?/g).map(Number);
 assert.ok(Math.abs((x1-x0)*(c1y-y1)-(y1-y0)*(c1x-x1))<1e-8);
 assert.ok(Math.abs((x2-c2x)*(y3-y2)-(y2-c2y)*(x3-x2))<1e-8);
});

test('booking clock offers five-minute steps and preserves existing off-grid values',()=>{
 const options=new Function(extract('bkMinuteOptions')+';return bkMinuteOptions;')();
 const values=s=>[...s.matchAll(/<option value="(\d+)"/g)].map(m=>Number(m[1]));
 assert.deepEqual(values(options(0)),[0,5,10,15,20,25,30,35,40,45,50,55]);
 assert.deepEqual(values(options(17)),[0,5,10,15,17,20,25,30,35,40,45,50,55]);
 assert.match(options(17),/value="17" selected/);
 const fields=new Function('bookingL','bkTime',extract('bkMinuteOptions')+'\n'+extract('bkClockFields')+';return bkClockFields;')((ko,en)=>ko,n=>n===1440?'24:00':'00:00');
 assert.match(fields('end',1440),/name="end" value="24:00"/);
 assert.match(fields('start',600),/value="0" selected/);
 const clamp=new Function('bkParse','bkSetClock',extract('bkUpdateEnd')+';return bkUpdateEnd;')(Number,(f,n,v)=>{f.elements[n].value=v});
 const f={elements:{start:{value:600},end:{value:730}}};clamp(f,122);assert.equal(f.elements.end.value,720);
 assert.ok(extract('bkFreeDialog').includes("bkClockFields('start',start)"));
});

test('authorized reservation viewers see details for other bookings without edit controls',()=>{
 const role={me:{permitted:true,restricted:true,readOnly:true,memberId:'a'}};
 const e={id:'other',title:'Regular team',booker:'Booker',headcount:3,type:'regular',date:'2099-01-04',start:600,end:720,own:false};
 const esc=s=>String(s),L=(ko,en)=>ko,time=n=>String(n),admin=e=>e.type==='admin';
 const line=new Function('data','bkTime','bkIsAdminFree','bkBooker','bkCount','esc',extract('bkEventLine')+';return bkEventLine;')(role,time,admin,e=>e.booker,n=>n+'명',esc)(e);
 assert.ok(line.includes('data-bk-id="other"')&&line.includes('Booker')&&line.includes('3명'));
 const change=new Function('data','bkCanWrite',extract('bkCanChangeEvent')+';return bkCanChangeEvent;')(role,()=>true);
 let dialog=null;
 const detail=new Function('data','bookingL','bkCanChangeEvent','bkLastDate','bkIsAdminFree','bkDialog','esc','bkTime','bkBooker','bkCount',extract('bkDetail')+';return bkDetail;')(role,L,change,()=> '2099-02-01',admin,(title,body)=>{dialog={title,body}},esc,time,e=>e.booker,n=>n+'명');
 detail(e);assert.equal(dialog.title,'Regular team');assert.ok(dialog.body.includes('Booker')&&dialog.body.includes('3명'));assert.ok(!dialog.body.includes('data-bk-edit')&&!dialog.body.includes('예약 취소'));
});

test('authorized booking policy omits the unreserved-time row and retains quota',()=>{
 const policy=new Function('data','bookingL','esc','bkLimitText',extract('bkPolicyContent')+';return bkPolicyContent;');
 const L=(ko,en)=>ko;
 const permitted=policy({me:{permitted:true}},L,String,k=>'limit:'+k)();
 assert.ok(permitted.includes('별도 허가 인원 예약')&&permitted.includes('limit:permitted'));
 assert.ok(!permitted.includes('미예약 시간')&&!permitted.includes('예약을 확정한 시간에만 이용 가능'));
 const member=policy({me:{permitted:false}},L,String,k=>'limit:'+k)();
 assert.ok(member.includes('자유 연습 (미예약 시간)'));
});
test('administrator season changes preserve explicit direction without separate import buttons',()=>{const handler=extract('seasonTransferDialog'),admin=extract('renderAdmin');assert.ok(handler.includes("direction:'previous'"));assert.ok(!admin.includes('importNextSeason')&&!admin.includes('importPreviousSeason'));assert.ok(admin.includes('seasonTransferDialog(c,c.semester,c.previousSemester)'));});

test('season transfer defaults to keep and protects unrelated records with version checks',()=>{
 const version=new Function(extract('seasonTeamVersion')+';return seasonTeamVersion;')();
 assert.equal(version([{id:'b',rev:2,semester:'27SS'},{id:'a',rev:1,semester:'26FW'},{id:'c',rev:1,semester:'25FW'},{id:'d',deleted:true,semester:'26FW'}],'27SS','26FW'),'a:1|b:2');
 const dialog=extract('seasonTransferDialog');
 for(const action of ['keep','copy','move','delete'])assert.ok(dialog.includes('value="'+action+'"'));
 assert.ok(dialog.indexOf('value="keep"')<dialog.indexOf('value="copy"'));
 assert.ok(dialog.includes('clearTarget:f.elements.regularClear.checked'));
});

test('season transfer choices explain both seasons and hide irrelevant target deletion controls',()=>{
 const dialog=extract('seasonTransferDialog');
 for(const label of ['보관 (기존 학기에만 유지)','복사 (두 학기에 모두 유지)','이동 (대상 학기에만 유지)','삭제 (기존 팀 삭제, 이관 없음)'])assert.ok(dialog.includes(label));
 assert.ok(dialog.includes('class="season-transfer-check"'));
 assert.ok(dialog.includes("to===0?'hidden':''")&&dialog.includes("to===0?'disabled':''"));
 const css=fs.readFileSync(path.join(root,'styles/refinements.css'),'utf8');
 assert.match(css,/\.season-transfer-group label\.season-transfer-check\{display:flex;flex-direction:row;align-items:center/);
 assert.match(css,/\.season-transfer-check\[hidden\]\{display:none!important\}/);
});

test('season transfer labels specify source and destination semester explicitly',()=>{
 const dialog=extract('seasonTransferDialog');
 assert.ok(dialog.includes("esc(source)+' 팀 처리'"));
 assert.ok(dialog.includes("esc(target)+' 기존 팀 삭제'"));
});

test('season transition describes shared profiles and bookings',()=>{assert.ok(extract('seasonTransferDialog').includes('회원 프로필과 편성 응답은 유지됩니다.'));assert.ok(!extract('renderAdmin').includes('선택한 학기의 팀과 예약이 표시됩니다.'));});

test('administrator can manage any concert application even after applications close',()=>{
 const team={id:'t',leaderId:'a'};
 const make=(me,event,open,writable=true)=>new Function('data','concertData','canWrite','ownRegularLeader','concertAccepting',extract('canManageConcertApplication')+';return canManageConcertApplication;')({me},()=>({event}),()=>writable,t=>t.leaderId===me.memberId,()=>open);
 assert.equal(make({admin:true},{finalized:false},false)(team),true);
 assert.equal(make({admin:false,memberId:'a'},{finalized:false},true)(team),true);
 assert.equal(make({admin:false,memberId:'a'},{finalized:false},false)(team),false);
 assert.equal(make({admin:false,memberId:'b'},{finalized:false},true)(team),false);
 assert.equal(make({admin:true},{finalized:true},false)(team),false);
 assert.equal(make({admin:true},null,false)(team),false);
 assert.ok(extract('renderConcertSubmit').includes('!canManageConcertApplication('));
 assert.ok(extract('seasonTransferDialog').includes('팀 삭제 시 연결 예약도 삭제되며, 이동 시 기존 공연 신청서는 삭제됩니다.'));
});

test('refresh starts authenticated request early and keeps existing cross-tab warmups',()=>{
 const boot=fs.readFileSync(path.join(root,'js/bootstrap.js'),'utf8');
 assert.ok(boot.includes("action:'snapshot',token:saved,data"));
 assert.ok(boot.includes('token!==saved||JSON.stringify(payload)!==key'));
 assert.ok(boot.includes('delete window.algTakeSnapshotPrefetch'));
 assert.ok(src.includes('window.algTakeSnapshotPrefetch?.(token,args)'));
 assert.ok(src.includes('if(result.error)throw result.error'));
 assert.ok(src.includes("if(!saved||initialRoute.tab==='club')ensureAlbumBootstrap();"));
 assert.ok(boot.includes("prefetch('publicBootstrap'")&&boot.includes("prefetch('publicHome'"));
 assert.ok(extract('bkWarmNow').includes("(tab==='booking'?[0,1,2]:[0])"));
 assert.ok(src.includes('minimum=minimumOverride??0'));
 assert.ok(src.includes('await finishInitialBoot(1000);'));
 assert.ok(html.match(/<link rel="preload" as="script" href="\.\/js\/app\.js\?v=[^"]+">/));
});

test('team building responses display regardless of season and reset is administrator-only',()=>{
 const own=extract('assignmentOwnHtml'),fields=extract('assignmentFields'),table=extract('assignmentTableHtml'),bind=extract('bindAssignmentTable');
 assert.ok(!own.includes('p.semester===sem')&&!fields.includes('p.semester!==sem'));
 assert.ok(own.includes('p.avoid&&p.songCount')&&fields.includes('options.push([p.songCount'));
 assert.ok(table.includes('assignmentReset')&&table.includes('manage?'));
 assert.ok(bind.includes('if(!b||!data.me.admin)return')&&bind.includes("rpc('resetTeamPreferences'")&&bind.includes('RESET_TEAM_PREFERENCES'));
 const render=new Function('data','albumText','assignmentCountLabel','afText','esc',own+';return assignmentOwnHtml();')({myTeamPreferences:{semester:'27SS',avoid:'None',songCount:'exact_4',songCountLabel:['4곡','4 songs']},config:{semester:'26FW'}},(ko,en)=>ko,(v,label)=>label[0],String,String);
 assert.ok(render.includes('None')&&render.includes('4곡')&&!render.includes('아직 완료하지 않았습니다'));
});

test('season transfer explains carried reservations and cleaning duty reset',()=>{const dialog=extract('seasonTransferDialog');assert.ok(dialog.includes('팀 복사·이동 시 예약과 고정 합주 시간은 새 팀으로 연결됩니다.'));assert.ok(dialog.includes('청소 당번·완료·경고 기록은 초기화되며 새 학기의 인원으로 다시 배정됩니다.'));assert.ok(dialog.includes('예약은 중복 생성되지 않습니다.'));});

test('fixed booking pause control is admin-only, independent from assignment save and invalidates calendar cache',()=>{
 const admin=extract('bkAdmin');
 assert.ok(admin.includes('!data?.me?.admin||bkAdminDialog?.open'));
 assert.ok(admin.includes('data-bk-fixed-toggle')&&admin.includes("r.fixedEnabled===false"));
 assert.ok(admin.includes("rpc('bookingFixedToggle'")&&admin.includes("rpc('bookingFixedSave'"));
 assert.ok(admin.includes('bookingView=null;d.close();bkReload();bkWarm();'));
 assert.ok(src.includes("'bookingFixedSave','bookingFixedToggle','bookingSettingsSave'"));
 assert.ok(extract('bkPreference').includes('고정 예약 비활성화'));
});

test('notice markdown preserves typed line breaks and paragraph boundaries without duplicating legacy breaks',()=>{
 const start=src.indexOf('function markdownInline('),end=src.indexOf('function bindNoticeMarkdown(',start);
 const render=new Function('esc',src.slice(start,end)+';return renderNoticeMarkdown;')(s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'));
 assert.equal(render('첫 줄\n둘째 줄'),'<p>첫 줄<br>둘째 줄</p>');
 assert.equal(render('첫 줄\r\n\r\n둘째 줄'),'<p>첫 줄</p><p>둘째 줄</p>');
 assert.equal(render('첫 줄<br>\n둘째 줄'),'<p>첫 줄<br>둘째 줄</p>');
 assert.equal(render('> 첫 줄\n> 둘째 줄'),'<blockquote>첫 줄<br>둘째 줄</blockquote>');
 assert.equal(render('# 제목\n**강조**\n다음 줄\n- 항목 1\n- 항목 2'),'<h3>제목</h3><p><strong>강조</strong><br>다음 줄</p><ul><li>항목 1</li><li>항목 2</li></ul>');
 const fence=String.fromCharCode(96).repeat(3);
 assert.equal(render(fence+'\na\nb\n'+fence),'<pre><code>a\nb</code></pre>');
 assert.equal(render('<script>\n본문'),'<p>&lt;script&gt;<br>본문</p>');
});

test('notice visual editor serializes supported document blocks and retains source compatibility',()=>{
 const serialize=new Function(extract('noticeEditorMarkdown')+';return noticeEditorMarkdown;')();
 const text=v=>({nodeType:3,nodeValue:v,textContent:v}),el=(tag,...childNodes)=>({nodeType:1,tagName:tag.toUpperCase(),childNodes,children:childNodes.filter(n=>n.nodeType===1),textContent:childNodes.map(n=>n.textContent||'').join(''),getAttribute:()=>null});
 const root=el('div',el('h3',text('제목')),el('p',text('첫 줄'),el('br'),el('strong',text('강조'))),el('p',el('br')),el('p',text('새 문단')),el('ul',el('li',text('항목'))),el('blockquote',text('인용')),el('hr'));
 assert.equal(serialize(root),'# 제목\n첫 줄\n**강조**\n\n새 문단\n- 항목\n> 인용\n---');
 const code=el('pre',text('a\nb')),fence=String.fromCharCode(96).repeat(3);assert.equal(serialize(el('div',code)),fence+'\na\nb\n'+fence);
 assert.equal(serialize(el('div',el('p',el('br')))),'');
 const bind=extract('bindNoticeMarkdown'),controls=extract('noticeEditorControls');
 assert.ok(controls.includes('contenteditable="true"')&&controls.includes('noticeSlashMenu')&&!controls.includes('noticeBlockType'));
 assert.ok(bind.includes('renderNoticeMarkdown(source.value)')&&bind.includes('noticeEditorMarkdown(editor)'));
 assert.ok(bind.includes("getData('text/plain')")&&bind.includes('e.isComposing'));
 assert.ok(!extract('renderClub').includes('clubMarkdownPreview'));
 assert.ok(extract('renderClub').includes("body:$('clubBody').value"));
});

test('Notion-style notice shortcuts and scheduled expiry',()=>{
 const shortcut=new Function(extract('noticeBlockShortcut')+';return noticeBlockShortcut;')();
 assert.equal(shortcut('#'),'h3');assert.equal(shortcut('##'),'h4');assert.equal(shortcut('###'),'h5');assert.equal(shortcut('+'),'ul');assert.equal(shortcut('[]'),'todo');assert.equal(shortcut('ordinary'),'');
 const expired=new Function(extract('noticeExpiryAt')+'\n'+extract('noticeExpired')+';return noticeExpired;')(),label=new Function(extract('noticeScheduleLabel')+';return noticeScheduleLabel;')();
 const n={expiresAt:'2026-12-08'};const at=Date.parse('2026-12-09T00:00:00+09:00');assert.equal(expired(n,at-1),false);assert.equal(expired(n,at),true);assert.equal(expired({},at),false);assert.equal(label(n),'2026-12-08');assert.equal(label({expiresAt:'2026-12-08T22:30'}),'2026-12-08');assert.equal(expired({expiresAt:'2026-12-08T22:30'},at-1),false);assert.equal(expired({expiresAt:'2026-02-30'},at),false);
 const bind=extract('bindNoticeMarkdown');assert.ok(bind.includes("e.key==='ArrowDown'")&&bind.includes("e.key==='Escape'")&&bind.includes("e.inputType==='insertText'")&&bind.includes('dataset.noticeKeys'));assert.ok(extract('renderClub').includes('type="date" id="clubExpiresAt"')&&extract('renderClub').includes("expiresAt:$('clubExpiresAt').value"));
});

test('compact calendar preview and complete day list preserve booking information',()=>{
 const L=(ko,en)=>ko,esc=String,compact=new Function('bookingL','bkIsAdminFree','bkTime','esc',extract('bkCompactDay')+';return bkCompactDay;')(L,e=>e.type==='admin',String,esc);
 const events=[{type:'regular',start:600},{type:'project',start:720},{type:'permitted',start:840},{type:'admin',start:960}];
 const html=compact('2026-12-09',events,true,true,'2026-12-09','2026-12-09');
 assert.equal((html.match(/class="bk-compact-event /g)||[]).length,2);assert.ok(html.includes('>+2<'));assert.ok(html.includes('예약 4건'));assert.ok(html.includes('bk-compact-duty'));assert.ok(!html.includes('>840<'));
 const paint=src.slice(src.indexOf('function bkPaint('),src.indexOf('function bkDayDetail('));
 assert.ok(paint.includes('bkCompactDay(day,es,canAdd,isDuty'));assert.ok(paint.indexOf('[data-bk-compact-day]')<paint.indexOf('if(guest)return'));
 const detail=extract('bkDayDetail');assert.ok(detail.includes('sorted.map(bkEventLine)')&&detail.includes('if(!guest)')&&detail.includes('bkCanWrite()'));
});
test('notice list Enter supports explicit item splitting and empty item exit',()=>{
 const bind=extract('bindNoticeMarkdown');assert.ok(bind.includes('const listEnter=')&&bind.includes('rest.extractContents()')&&bind.includes('li.after(next)')&&bind.includes('list.after(p)'));assert.ok(bind.includes("e.inputType==='insertParagraph'")&&bind.includes("e.key==='Enter'&&!e.shiftKey&&listEnter()"));
});

test('faculty account can view every ordinary tab but cannot enter guide or settings or book',()=>{
 const data={me:{professor:true,admin:false,readOnly:true,memberId:''}};
 const check=new Function('data',extract('bkAllowed')+'\n'+extract('siteRouteAllowed')+'\n'+extract('bkCanWrite')+'\nconst canWrite=()=>false;return {allowed:siteRouteAllowed,booking:bkAllowed(),write:bkCanWrite()};')(data);
 for(const tab of ['club','booking','members','regular','projects','concert','mine'])assert.equal(check.allowed(tab),true,tab);
 for(const tab of ['guide','admin'])assert.equal(check.allowed(tab),false,tab);
 assert.equal(check.booking,true);assert.equal(check.write,false);
 assert.ok(extract('renderMine').includes('data.me.professor'));
});

test('faculty advisor has a role label and no read-only banner',()=>{const fn=extract('renderCore');assert.ok(fn.includes("data.me.professor?'FACULTY ADVISOR'"));assert.ok(fn.includes('data.me.readOnly&&!data.me.professor&&!data.me.permitted'));assert.ok(extract('renderMine').includes('Faculty Advisor'));});
