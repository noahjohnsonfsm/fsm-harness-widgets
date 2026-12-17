document.getElementById('fsm-w').innerHTML="\u003ch2 class=\"sr-only\" id=\"su-sr\"\u003eEngagement setup\u003c/h2\u003e\n\u003cstyle\u003e.su{background:var(--surface-2);border:0.5px solid var(--border);border-radius:12px;padding:1rem 1.25rem}.su-t{font-size:15px;font-weight:500}.su-m{font-size:12px;color:var(--text-secondary)}.su-row{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:8px 0;border-top:0.5px solid var(--border);font-size:13px}.su-opt{border:0.5px solid var(--border);border-radius:var(--radius);padding:10px 12px;cursor:pointer;font-size:13px;background:transparent;text-align:left;height:auto;width:100%}.su-opt.sel{border:2px solid var(--fill-accent);padding:9px 11px}.su-chip{display:inline-block;background:var(--bg-neutral);border-radius:var(--radius);padding:3px 8px;font-size:12px;margin:2px 4px 2px 0;border:none;height:auto}.su-acc{background:var(--bg-accent);color:var(--text-accent)}.su-wrn{background:var(--bg-warning);color:var(--text-warning)}.su-bar{height:8px;border-radius:4px;background:var(--bg-neutral);overflow:hidden}.su-bar span{display:block;height:100%;background:var(--fill-accent)}.su-k{background:var(--bg-neutral);border-radius:var(--radius);padding:10px}.su-k div{font-size:20px;font-weight:500}.su-err{font-size:13px;color:var(--text-danger);margin-top:6px}pre.su-ins{font-family:var(--font-mono);font-size:12px;background:var(--bg-neutral);border-radius:var(--radius);padding:8px 10px;white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0}\u003c/style\u003e\n\u003cdiv class=\"su\" id=\"su\"\u003e\u003c/div\u003e";
var D=JSON.parse(document.getElementById('fsm-w').dataset.j||'{}');
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function send(t){if(typeof sendPrompt==='function')sendPrompt(t)}
function open_(u){if(typeof openLink==='function')openLink(u);else window.open(u,'_blank')}
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var S={a:null,p:null,pick:D.rec||0,ri:0,ans:{},note:{},ck:[0,0]};
function client(){var A=D.accounts||[],h;
if(D.access){h='<div class="su-t">'+esc(D.client)+'</div><div class="su-m">Setup step 1 of 5 · access check</div><div style="margin-top:10px">';
D.access.forEach(function(x){h+='<div class="su-row"><span><i class="ti '+(x.ok?'ti-circle-check':'ti-alert-triangle')+'" aria-hidden="true" style="color:var(--text-'+(x.ok?'success':'warning')+')"></i> '+esc(x.what)+(x.ok?'':'<br><span class="su-m">'+esc(x.fix)+'</span>')+'</span><span class="su-m" style="flex:none">'+(x.ok?'you can read it':'')+'</span></div>'});
h+='</div>';if(D.access.some(function(x){return !x.ok}))h+='<div style="margin-top:6px"><button data-x="recheck">Check again ↗</button> <span class="su-m">You can carry on without it and add it later.</span></div>';
h+='<div style="margin-top:14px;border-top:0.5px solid var(--border);padding-top:12px"><div style="font-size:14px;font-weight:500">I made the engagement doc. Paste this into the Project instructions</div><div class="su-m">On the Project page: Instructions, then Edit, paste, and Save. This lets every chat in this Project find the work.</div><pre class="su-ins" id="su-ins">'+esc(D.instructions)+'</pre><button data-x="copy">Copy instructions</button> <button data-x="pasted">I pasted them ↗</button> <span id="su-cp" class="su-m"></span></div>';return h}
if(A.length===1&&S.a===null)S.a=0;
h='<div class="su-t">Which client?</div><div class="su-m">Setup step 1 of 5 · '+A.length+' Salesforce account'+(A.length===1?'':'s')+' match "'+esc(D.query)+'"</div><div style="display:grid;gap:6px;margin:10px 0">';
A.forEach(function(a,k){h+='<button class="su-opt'+(S.a===k?' sel':'')+'" data-a="'+k+'"><b style="font-weight:500">'+esc(a.name)+'</b> <span class="su-m">'+esc(a.note||'')+'</span></button>'});
h+='</div><div class="su-m">Not here? Type another name in chat.</div>';
if(S.a!==null){var P=A[S.a].projects||[];if(P.length===1&&S.p===null)S.p=0;
if(!P.length)h+='<div style="margin-top:12px;font-size:13px">No projects in Salesforce for this account. Pick another, or ask the account lead which one to use.</div>';
else{h+='<div style="margin-top:12px;font-size:13px;font-weight:500">Which project?</div><div style="margin-top:4px">';P.forEach(function(p,k){h+='<button class="su-chip'+(S.p===k?' su-acc':'')+'" data-p="'+k+'">'+esc(p.name)+(p.note?' · '+esc(p.note):'')+'</button>'});h+='</div>';
if(S.p!==null)h+='<div style="margin-top:12px"><button data-x="use">Use this project ↗</button></div>'}}
return h}
function depth(){var O=D.options||[],o=O[S.pick]||O[0]||{},M=D.months||[],n=M.length,keep=o.months||n,max=1,h;
M.forEach(function(m){if(m[1]>max)max=m[1]});
var tl={fresh:['Fresh','su-acc'],established:['Established','su-acc'],long:['Long-running','su-wrn']}[D.tier]||['',''];
h='<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div class="su-t">How far back should I read?</div><span class="su-chip '+tl[1]+'">'+tl[0]+' · '+esc(D.age)+'</span></div><div class="su-m">Setup step 2 of 5 · each bar is one month of calls, notes and status reports'+(O.length>1?'. Blue is what I\'ll read.':'.')+'</div>';
h+='<div style="display:flex;align-items:flex-end;gap:3px;height:64px;margin:10px 0 2px">';
M.forEach(function(m,i){var on=i>=n-keep&&m[1];h+='<div title="'+esc(m[0])+': '+m[1]+' sources" style="flex:1;height:'+(m[1]?Math.round(m[1]/max*56)+4:1)+'px;border-radius:2px;background:'+(on?'var(--fill-accent)':'var(--bg-neutral)')+'"></div>'});
h+='</div><div style="display:flex;gap:3px">';M.forEach(function(m,i){var mo=+String(m[0]).slice(5,7),lab=(n<=12||i%3===0||i===n-1)?(m[0]==='older'?'older':MON[mo-1]||''):'';h+='<div class="su-m" style="flex:1;font-size:11px;overflow:hidden;white-space:nowrap">'+lab+'</div>'});h+='</div>';
if(O.length<2)h+='<div style="font-size:14px;margin-top:12px">This engagement is '+esc(D.age)+' old, so I\'ll read all of it: '+o.sources+' sources, about '+esc(o.time)+'.</div>';
else{h+='<div style="display:grid;grid-template-columns:repeat('+O.length+',minmax(0,1fr));gap:8px;margin:14px 0 0">';O.forEach(function(x,k){h+='<button class="su-opt'+(k===S.pick?' sel':'')+'" data-k="'+k+'"><div style="font-weight:500">'+esc(x.label)+'</div>'+(k===D.rec?'<span class="su-chip su-acc" style="margin:4px 0">Recommended</span>':'')+'<div class="su-m">'+x.sources+' sources</div><div class="su-m">About '+esc(x.time)+'</div></button>'});h+='</div>'}
h+='<div style="font-size:13px;font-weight:500;margin-top:12px">Always read, whatever their age</div><div>'+(D.always||[]).map(function(a){return '<span class="su-chip"><i class="ti ti-lock" aria-hidden="true"></i> '+esc(a)+'</span>'}).join('')+'</div>';
h+='<div class="su-m" style="margin-top:8px">'+(o.older?'The '+o.older+' older files aren\'t read. They\'re listed in the archive by title, date and link, so you can ask for any of them later.':'Everything in range is read. You can stop and continue any time.')+' To add a document to the always-read list, name it in chat.</div><div style="margin-top:12px"><button data-x="go">Start reading ↗</button></div>';return h}
function progress(){var st=D.stages||[],c=D.current||{},pct=c.total?Math.round(100*c.done/c.total):0,s=D.state||'working',h;
var col={done:'background:var(--bg-success);color:var(--text-success)',now:'background:var(--bg-accent);color:var(--text-accent)',blocked:'background:var(--bg-warning);color:var(--text-warning)',next:'background:var(--bg-neutral);color:var(--text-secondary)'};
h='<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div class="su-t">Bringing in '+esc(D.engagement)+'</div><span class="su-m">Setup step 3 of 5 · '+esc(D.window)+'</span></div><div style="display:grid;grid-template-columns:repeat('+Math.max(st.length,1)+',minmax(0,1fr));gap:6px;margin:12px 0">';
st.forEach(function(x){h+='<div style="'+(col[x.status]||col.next)+';border-radius:var(--radius);padding:6px 8px;font-size:12px"><b style="font-weight:500;display:block">'+(x.status==='done'?'<i class="ti ti-check" aria-hidden="true"></i> ':'')+esc(x.name)+'</b>'+({now:'reading',done:'done',blocked:'blocked',next:'next'}[x.status]||'')+'</div>'});
h+='</div>';if(c.total)h+='<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>'+esc(c.label)+'</span><span class="su-m">'+c.done+' of '+c.total+'</span></div><div class="su-bar" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+pct+'%"></span></div>';
if((D.metrics||[]).length)h+='<div style="display:grid;grid-template-columns:repeat('+D.metrics.length+',minmax(0,1fr));gap:10px;margin-top:12px">'+D.metrics.map(function(m){return '<div class="su-k"><span class="su-m">'+esc(m.label)+'</span><div>'+esc(m.value)+'</div></div>'}).join('')+'</div>';
if(D.last||D.next)h+='<div class="su-m" style="margin-top:10px">'+(D.last?'Last read: '+esc(D.last)+'. ':'')+(D.next?'Next: '+esc(D.next)+'.':'')+'</div>';
var ic={working:['ti-player-play','accent'],full:['ti-arrow-right','accent'],blocked:['ti-alert-triangle','warning'],done:['ti-circle-check','success']}[s]||['ti-arrow-right','accent'];
h+='<div style="margin-top:12px;border:0.5px solid var(--border-'+ic[1]+');border-radius:var(--radius);padding:10px 12px;display:flex;gap:10px"><i class="ti '+ic[0]+'" aria-hidden="true" style="font-size:18px;color:var(--text-'+ic[1]+')"></i><div><div class="su-m">Your next step</div><div style="font-size:14px">'+esc(D.step)+'</div></div></div>';
if(s==='full')h+='<div style="margin-top:8px"><button data-x="copycont">Copy "continue setup"</button> <span id="su-cp" class="su-m"></span></div>';
if(s==='done')h+='<div style="margin-top:8px"><button data-x="review">Check what I found ↗</button></div>';return h}
function review(){var R=D.items||[],h;
if(S.ri>=R.length){var c={y:[],n:[],u:[]};R.forEach(function(x,k){(c[S.ans[k]]||c.u).push(k)});
h='<div class="su-t">All checked</div><div class="su-m">Setup step 4 of 5 · here\'s what happens to your answers</div><div style="margin-top:10px"><div class="su-row"><span><i class="ti ti-circle-check" aria-hidden="true" style="color:var(--text-success)"></i> Looks right</span><span>'+c.y.length+' saved as fact</span></div><div class="su-row"><span><i class="ti ti-circle-x" aria-hidden="true" style="color:var(--text-danger)"></i> Not right</span><span>'+c.n.length+' fixed where you said how, otherwise left out</span></div><div class="su-row"><span><i class="ti ti-help-circle" aria-hidden="true"></i> Not sure</span><span>'+c.u.length+' kept as open questions</span></div></div><div style="margin-top:12px;display:flex;gap:8px"><button data-x="back">Back</button><button data-x="save">Save my answers ↗</button></div>';return h}
var r=R[S.ri],grp=R.filter(function(x){return x.group===r.group}),gi=R.slice(0,S.ri+1).filter(function(x){return x.group===r.group}).length;
h='<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div class="su-t">Is this right?</div><span class="su-m">'+esc(r.group)+' · '+gi+' of '+grp.length+' · '+(S.ri+1)+' of '+R.length+' overall</span></div><div class="su-m">Setup step 4 of 5 · nothing I found counts until someone checks it. "Not sure" is fine.</div><div class="su-bar" style="margin:8px 0 12px;height:4px"><span style="width:'+Math.round(100*S.ri/R.length)+'%"></span></div>';
h+='<div style="border:0.5px solid var(--border);border-radius:var(--radius);padding:12px"><div style="font-size:15px">'+esc(r.text)+'</div><div class="su-m" style="margin-top:4px">From: '+esc(r.source)+(r.link?' · <a href="#" data-l="'+esc(r.link)+'">open the source</a>':'')+'</div></div>';
h+='<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button data-v="y">Looks right</button><button data-v="n">Not right</button><button data-v="u">Not sure</button>'+(S.ri?'<button data-x="back" style="margin-left:auto">Back</button>':'')+'</div>';
if(S.ans[S.ri]==='n')h+='<div style="margin-top:10px"><label class="su-m" for="su-fix">What is right? Optional, it helps me fix it.</label><input id="su-fix" style="width:100%;margin-top:4px" value="'+esc(S.note[S.ri]||'')+'"/><div style="margin-top:6px"><button data-x="next">Next</button></div></div>';return h}
var C=[['Share the engagement doc','Open the doc, press Share (top right), choose your organization and Can edit.','Open the doc'],['Try it','Start a new chat in this Project and say boot. You should see the FSM banner and your threads.','']];
function turnon(){var h='<div class="su-t">Turn it on</div><div class="su-m">Setup step 5 of 5 · one thing only you can do, then a test. About 2 minutes.</div><div style="margin-top:10px">';
C.forEach(function(c,k){h+='<div class="su-row"><label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" data-c="'+k+'"'+(S.ck[k]?' checked':'')+' style="margin-top:3px"/><span><b style="font-weight:500">'+c[0]+'</b><br><span class="su-m">'+c[1]+'</span></span></label>'+(c[2]&&D.doc?'<button style="flex:none" data-x="doc">'+c[2]+' <i class="ti ti-external-link" aria-hidden="true"></i></button>':'')+'</div>'});
return h+'</div><div style="margin-top:12px"><button data-x="fin">Setup is done ↗</button></div><div id="su-out"></div>'}
var V={client:client,depth:depth,progress:progress,review:review,turnon:turnon};
function draw(){$('su').innerHTML=(V[D.screen]||function(){return 'Unknown setup screen.'})()}
function copy(text,out){var done=function(){$(out).textContent='Copied'};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){sel(out)});else sel(out)}
function sel(out){var el=$('su-ins');if(el){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);$(out).textContent='Selected: press Ctrl+C'}else $(out).textContent='Type: continue setup'}
$('su').addEventListener('click',function(e){var l=e.target.closest('[data-l]');if(l){e.preventDefault();open_(l.dataset.l);return}
var b=e.target.closest('button');if(!b)return;var d=b.dataset,A=D.accounts||[];
if(d.a!==undefined){S.a=+d.a;S.p=null;draw();return}
if(d.p!==undefined){S.p=+d.p;draw();return}
if(d.k!==undefined){S.pick=+d.k;draw();return}
if(d.v!==undefined){S.ans[S.ri]=d.v;if(d.v!=='n')S.ri++;draw();return}
var x=d.x;
if(x==='use'){var a=A[S.a];send('Setup: client '+a.name+' · project '+a.projects[S.p].name)}
if(x==='recheck')send('Setup: check access again');
if(x==='copy')copy(D.instructions,'su-cp');
if(x==='pasted')send('Setup: instructions pasted');
if(x==='go'){var o=(D.options||[])[S.pick]||{};send('Setup: read '+String(o.label||'everything').toLowerCase()+' ('+o.sources+' sources'+(o.from?', from '+o.from:'')+') plus the always-read list')}
if(x==='copycont')copy('continue setup','su-cp');
if(x==='review')send('Setup: check what you found');
if(x==='back'){S.ri=Math.max(0,S.ri-1);draw()}
if(x==='next'){S.note[S.ri]=$('su-fix').value;S.ri++;draw()}
if(x==='save'){var R=D.items,g={y:[],n:[],u:[]};R.forEach(function(r,k){var a=S.ans[k]||'u';g[a].push(r.id+(a==='n'&&S.note[k]?' ('+S.note[k].replace(/\s*\n\s*/g,' / ')+')':''))});
send('Setup review (answered in the widget):\nLooks right: '+(g.y.join(', ')||'none')+'\nNot right: '+(g.n.join(', ')||'none')+'\nNot sure: '+(g.u.join(', ')||'none'))}
if(x==='doc')open_(D.doc);
if(x==='fin'){if(S.ck.indexOf(0)>-1)$('su-out').innerHTML='<div class="su-err">Tick both first. If the doc can\'t be shared today, say so in chat and I\'ll remind you at the next boot.</div>';else send('Setup: turned on')}});
$('su').addEventListener('change',function(e){if(e.target.dataset.c!==undefined){S.ck[+e.target.dataset.c]=e.target.checked?1:0;var o=$('su-out');if(o)o.innerHTML=''}});
$('su').addEventListener('input',function(e){if(e.target.id==='su-fix')S.note[S.ri]=e.target.value});
$('su-sr').textContent='Engagement setup, '+({client:'step 1: find the client',depth:'step 2: how far back',progress:'step 3: bringing it in',review:'step 4: check what I found',turnon:'step 5: turn it on'}[D.screen]||'');
draw();
