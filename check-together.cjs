// Run with Node 20+ and the path to the clean 1.0.2 sim.html. Reads files only.
'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const html = read('Cabin-Together.html');
const panel = read('Invitations.html');
const source = fs.readFileSync(process.argv[2], 'utf8');
const code = html.split('<script id="installer">')[1].split('</script>')[0];
const build = vm.runInNewContext(code + '\nbuildCabin', {crypto:require('node:crypto').webcrypto, TextEncoder});
async function check(){
  const game = await build(source);
  assert.equal(await build(source.replace(/\r?\n/g, '\r\n')), game);
  await assert.rejects(build(source+' '));
  await assert.rejects(build(game));
  for(const page of [game,panel]){
    const script=page.split('<script type="module">')[1].split('</script>')[0];
    const result=spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'});
    assert.equal(result.status,0,result.stderr);
    assert(!page.includes("from './raine-"));
    assert(page.includes('hold_hands') && page.includes('slow_dance'));
  }
  for(const marker of ['dockEdge: true','data-cat="laps"','data-nye','data-fir','data-look="pine"','function ornament(','allowed:holdingHands','acceptedHug','kissFrame','TAKE THE MARSHMALLOW'])assert(game.includes(marker),marker);
  for (const [group, names] of Object.entries({
    rac: ['care','apples','pester','play','photo','family','baby','back'],
    sling: ['yard','close','pair'],
    view: ['screen','wide','us'],
    kit: ['follow','play','cats','photo','cam','back','sound','peep','ready','spray'],
    film: ['portrait','landscape','10','15','preview','sound','record','review','save']
  })) {
    for (const name of names) assert(game.includes(`data-${group}="${name}"`), name);
  }
  for(const marker of ['function patrolYard(', 'function raccoonFamily(', 'function hangHammock(', 'function createToast(', 'function starlight(', 'raine-lower-contrast', 'URL.revokeObjectURL(url)'])assert(game.includes(marker),marker);
  const app=game.slice(game.indexOf('  function newYearClock('),game.indexOf("  const handsBtn=document.getElementById('askHands')"));
  const buttons={}, events=[];
  let now=new Date(2026,11,31,23,59,59,123).getTime(),tick;
  class TestDate extends Date{static now(){return now}}
  vm.runInNewContext(app,{Date:TestDate,document:{getElementById:id=>buttons[id]={hidden:true,setAttribute(){}}},
    addEventListener(){},setInterval:fn=>(tick=fn,1),clearInterval:()=>{tick=null},
    invites:{local:kind=>{events.push(kind);return {}}}});
  const {midnightStart:toggle,midnightAsk:ask,midnightClock:clock,midnightPractice:practice}=buttons;
  toggle.onclick();
  assert(ask.hidden && clock.textContent==='00:00:01');
  now+=877;tick();
  assert.equal(clock.textContent,'Happy 2027!');
  assert(!ask.hidden && !events.length);
  now+=60000;tick();assert(clock.hidden && ask.hidden && !events.length);
  practice.onclick();now+=9999;tick();assert(ask.hidden);
  now+=1;tick();assert(!ask.hidden && !events.length);
  ask.onclick();ask.onclick();
  assert.deepEqual(events,['kiss']);
  assert(clock.hidden && !tick);
  toggle.onclick();toggle.onclick();assert(!tick && clock.hidden);
  const recorder = game.slice(game.indexOf('function filmCabin('),game.indexOf('function kitSound('));
  assert(recorder.includes('captureStream(') && recorder.includes('MediaRecorder'));
  assert(!/getDisplayMedia|getUserMedia|\/api\/cabin-footage|\/Users\//.test(game));
  const soundCode = game.slice(game.indexOf('function kitSound('),game.indexOf('function makeSkunks('));
  const play = vm.runInNewContext(soundCode+'\nkitSound',{});
  const audio = {on:true,ctx:{state:'running'},nodes:{noise:{},out:{}}};
  for (const [amb,distance] of [[null,0],[{...audio,on:false},2],[{...audio,ctx:{state:'suspended'}},2],[audio,24]]) {
    assert.equal(play(amb,'peep',0,distance,0),false);
  }
  // Exercise the installed invitation logic without a browser or live bridge.
  const inviteCode = game.slice(game.indexOf('const {invitations}=') ,game.indexOf('const acceptedHug='));
  assert(inviteCode.includes('function invitations('));
  let actions=[],active=false,starts=0,identity={},time=1000;
  const choices={replaceChildren(){actions=[]},append(b){actions.push(b)}};
  const document={body:{append(){}},createElement:()=>({setAttribute(){},querySelector:q=>q==='div'?choices:{}}),addEventListener(){}};
  const invitations=vm.runInNewContext(inviteCode+'\ninvitations',{document,crypto:require('node:crypto').webcrypto,Date:{now:()=>time},addEventListener(){},setTimeout(){},clearTimeout(){}});
  const gate=invitations({check:()=>'',context:()=>identity,active:()=>active,begin:()=>{active=true;starts++},stop:()=>active=false});
  const remote=(action,id)=>gate.remote({action,id});
  for(const kind of ['kiss','hug','hold_hands','slow_dance']){
    const first=gate.local(kind).pending;
    assert(!active);
    remote('decline',first.id);
    const second=gate.local(kind).pending;
    assert(remote('accept',first.id).error && !active);
    remote('accept',second.id);
    assert(active && remote('accept',second.id).error);
    remote('stop');
    const other=gate.remote({action:'ask',kind}).pending;
    assert(remote('accept',other.id).error && !active);
    actions[1].onclick();
    assert(active);
    remote('stop');
  }
  const expired=gate.local('kiss').pending;
  time+=61000;
  assert(remote('accept',expired.id).error);
  const swapped=gate.local('hug').pending;
  identity={};
  assert(remote('accept',swapped.id).error);
  assert.equal(starts,8);
  console.log('Passed version, syntax, yard, theater, holiday, recorder and two-way invitation checks.');
  return game;
}
check().catch(err=>{console.error(err);process.exitCode=1});
