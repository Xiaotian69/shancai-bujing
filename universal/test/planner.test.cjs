const test=require('node:test');
const assert=require('node:assert/strict');
const m=require('../web/planner.js');
const good={km:'2',lap:'400',pace:'7:00',fast:'',slow:''};
const calc=opts=>m.plan({...good,...opts});

test('2 km on a 400 m track, 7 minutes per km',()=>{
  const r=calc({});
  assert.equal(m.lapsLabel(r),'5 圈');
  assert.equal(m.time(r.elapsed),'14:00');
  assert.equal(m.time(r.split),'02:48');
  assert.deepEqual(r.steps.map(t=>t.elapsed),[168,336,504,672,840]);
});
test('partial lap has its own exact finish time',()=>{
  const r=calc({lap:'360',km:'2.0'});
  assert.equal(m.lapsLabel(r),'5 圈 + 200 米');
  assert.equal(r.steps.at(-1).metres,2000);
  assert.equal(r.steps.at(-2).metres,1800);
  assert.equal(m.time(r.steps.at(-1).elapsed),'14:00');
  assert.equal(m.lapsLabel(calc({km:'.5'})),'—');
  assert.equal(m.lapsLabel(calc({km:'0.2'})),'200 米');
});
test('pace ranges use time per km rather than speed',()=>{
  assert.match(calc({fast:'7:01'}).warning,/快于/);
  assert.match(calc({slow:'6:59'}).warning,/慢于/);
  assert.ok(calc({fast:'8:00',slow:'7:00'}).error);
  assert.equal(calc({fast:'6:00',slow:'7:00'}).warning,'');
  assert.equal(calc({fast:'7:00'}).minTime,840);
  assert.equal(m.pace('07：02'),422);
  assert.equal(m.time(3600),'1:00:00');
  assert.equal(m.time(59.6),'01:00');
});
test('reject malformed input and zero divisions',()=>{
  for(const opts of [{km:'0'},{km:'1.2367'},{km:'-1'},{km:'1000'},{lap:0},{lap:'11.5'},{lap:''},{pace:'06:60'},{pace:'00:00'},{fast:'5:7'},{slow:'nan'},{km:'Infinity'}])
    assert.ok(calc(opts).error,JSON.stringify(opts));
});
test('fractional km, no cumulative rounding in splits',()=>{
  const r=calc({km:'2.003',lap:'337',pace:'5:15'});
  assert.equal(r.metres,2003);
  assert.equal(r.steps.at(-1).elapsed,2.003*315);
  assert.ok(calc({km:'100',lap:'10'}).steps.length<=21);
});
test('drawn route, calibrated scale and return to start',()=>{
  const pts=[{x:0,y:0},{x:50,y:0},{x:50,y:40},{x:0,y:40}];
  assert.equal(m.calibration(pts.slice(0,2),'100'),2);
  assert.equal(m.distance(pts,2,false),280);
  assert.equal(m.distance(pts,2,true),360);
  assert.equal(m.distance(pts,null,true),null);
  assert.equal(m.calibration([pts[0],pts[0]],100),null);
  assert.equal(m.calibration(pts.slice(0,2),-1),null);
  assert.equal(m.distance(pts.slice(0,1),2,false),null);
});
