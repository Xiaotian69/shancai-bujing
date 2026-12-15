(() => {
  'use strict';
  const M=window.RunMath;
  const $=id=>document.getElementById(id);
  const key='campusrun-1';
  const fields=['km','lap','pace','fast','slow'];
  const Android=/CampusRunAndroid\//.test(navigator.userAgent);
  const originalMap=()=>({image:'',width:360,height:260,scale:2,points:[],closed:false,marks:[],known:'100'});
  const newPlan=name=>({name,km:'2',lap:'400',pace:'7:00',fast:'',slow:'',route:originalMap(),checkpoints:[],sample:true});
  const initial=()=>({current:0,plans:[newPlan('操场计划')],page:'plan'});
  function load(){
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved && Array.isArray(saved.plans) && saved.plans[saved.current]
          && saved.plans.every(p=>p.route&&Array.isArray(p.route.points)&&Array.isArray(p.checkpoints))
          && ['plan','map','ready'].includes(saved.page)) return saved;
    }catch(e){ /* Storage may be unavailable when opening a local file. */ }
    return initial();
  }
  const data=load();
  const plan=()=>data.plans[data.current];
  const route=()=>plan().route;
  let timer, mapBusy=false;
  function notify(text){
    clearTimeout(timer);
    $('toast').textContent=text;
    $('toast').hidden=false;
    timer=setTimeout(()=>$('toast').hidden=true,2600);
  }
  function save(){
    try{
      localStorage.setItem(key,JSON.stringify(data));
      $('storage').textContent='已保存在本机';
      $('storage').className='hint';
      return true;
    }catch(e){
      $('storage').textContent='暂未保存，存储空间不足或当前浏览器不支持本地保存。';
      $('storage').className='hint warn';
      return false;
    }
  }
  function node(tag,text,className){
    const item=document.createElement(tag);
    item.textContent=text;
    if(className)item.className=className;
    return item;
  }
  function empty(parent){while(parent.firstChild)parent.removeChild(parent.firstChild)}
  function hideSheet(){ $('overlay').hidden=true; }
  function modal(title,descriptions,actions,name){
    pauseRoute();
    $('overlay').hidden=false;
    $('sheetTitle').textContent=title;
    const text=$('sheetContent');empty(text);
    descriptions.forEach(t=>text.appendChild(node('p',t)));
    $('planName').hidden=name===undefined;
    $('planName').value=name||'';
    const buttons=$('actions');empty(buttons);
    actions.forEach(([s,go,danger])=>{
      const button=node('button',s,danger?'danger':'');
      button.onclick=()=>{ hideSheet(); if(go)go(); };
      buttons.appendChild(button);
    });
    if(name!==undefined){$('planName').focus();$('planName').select()}
    else $('exit').focus();
  }
  const confirmAction=(title,body,yes,go)=>modal(title,[body],[[yes,go],['取消']]);
  $('exit').onclick=hideSheet;
  $('overlay').onclick=e=>{if(e.target===$('overlay'))hideSheet()};
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')hideSheet();
    if(e.key==='Enter' && e.target===$('planName') && !$('overlay').hidden) $('actions').firstChild.click();
  });
  $('help').onclick=()=>modal('怎么配合步道乐跑用？',[
    '1　打开步道乐跑，确认本校的距离、配速、有效时段和跑区。回到「计划」填数字，点「每圈什么时候到」看累计用时。',
    '2　「路线」可导入带比例尺的俯视截图，在刻度线两端各点一下，填实际米数后沿道路画线。点「回到起点」，橙色标记表示预计终点。点「预览全程」或拖动进度条查看沿途位置和估算用时。',
    '3　「跑前清单」记下本次要经过的点位。回到步道乐跑开始和结束跑步，再核对成绩。计划与勾选只保存在本机，不会提交给学校。',
    '换校区时点「新建」，点计划名可以切换。卸载或清除应用数据会移除本机计划。'
  ],[['知道了']]);
  function rename(creating){
    if(creating && data.plans.length>=10){notify('最多保留 10 个计划，请先整理旧计划。');return}
    function edit(){
      const name=$('planName').value.trim();
      if(!name || data.plans.some((p,i)=>p.name===name&&(creating||i!==data.current))){
        notify(name?'已存在同名计划，请换一个名称。':'请填计划名称。');rename(creating);return;
      }
      if(creating){data.plans.push(newPlan(name));data.current=data.plans.length-1;data.page='plan'}
      else plan().name=name;
      refresh();
    }
    const actions=[[creating?'创建计划':'保存名称',edit]];
    if(!creating)actions.push(['删除计划',()=>{
      confirmAction('删除「'+plan().name+'」？','此计划的地图、路线和清单会从本机删除。','确认删除',()=>{
        data.plans.splice(data.current,1);
        if(!data.plans.length)data.plans.push(newPlan('操场计划'));
        data.current=0;data.page='plan';refresh();
      });
    },true]);
    modal(creating?'新建计划':'管理计划',[creating?'按学校、跑区或路线分别保存。':'修改名字不会改变路线或清单。'],actions,creating?'':plan().name);
  }
  $('new').onclick=()=>rename(true);
  $('manage').onclick=()=>rename(false);
  $('plans').onchange=()=>{
    data.current=Number($('plans').value);data.page='plan';refresh();
  };
  function refresh(){
    empty($('plans'));
    data.plans.forEach((p,i)=>{const opt=node('option',p.name);opt.value=i;$('plans').appendChild(opt)});
    $('plans').value=data.current;
    fields.forEach(k=>$(k).value=plan()[k]);
    $('checkpoint').value='';
    $('bounds').open=Boolean(plan().fast||plan().slow);
    $('table').open=false;
    $('known').value=route().known;
    show(data.page);
  }
  function show(name){
    pauseRoute();
    data.page=name;
    document.querySelectorAll('.page').forEach(p=>p.hidden=p.id!==name);
    document.querySelectorAll('nav button').forEach(b=>{
      if(b.dataset.next===name)b.setAttribute('aria-current','page');
      else b.removeAttribute('aria-current');
    });
    if(name==='plan')preview();
    if(name==='map'){resetZoom();draw()}
    if(name==='ready')prepare();
    save();window.scrollTo(0,0);
  }
  document.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>show(b.dataset.next));
  function preview(){
    const p=plan(), v=M.plan(p);
    $('duration').textContent=v.error?'—':M.time(v.elapsed);
    $('targetlabel').textContent=v.error?'预计用时':p.km+' 公里 · 预计用时';
    $('laps').textContent=M.lapsLabel(v);
    $('split').textContent=M.time(v.split);
    $('lapsublabel').textContent=v.error?'每圈用时':p.lap+' 米用时';
    $('tableCaption').textContent=v.error?'请检查输入':v.count>20?'关键圈次':'分圈表';
    const f=$('feedback');
    f.className=v.error||v.warning?'warn':'';
    const limits=[];
    if(v.minTime)limits.push('最快 '+M.time(v.minTime));
    if(v.maxTime)limits.push('最慢 '+M.time(v.maxTime));
    f.textContent=v.error||v.warning||limits.join(' · ');
    f.hidden=!f.textContent;
    $('sampleHint').textContent=p.sample?'示例数值可改。打开步道乐跑，按本校规则填写。':'圈数按匀速估算。打卡点和跑步要求以本校乐跑页面为准。';
    const rows=$('splits');empty(rows);
    (v.steps||[]).forEach(step=>{
      const tr=document.createElement('tr');
      [step.lap?'第 '+step.lap+' 圈':'最后 '+v.rest+' 米',step.metres+' 米',M.time(step.elapsed)].forEach(x=>tr.appendChild(node('td',x)));
      rows.appendChild(tr);
    });
  }
  fields.forEach(k=>{
    $(k).oninput=()=>{plan()[k]=$(k).value.trim();plan().sample=false;preview();save()};
    $(k).onblur=()=>{
      const value=$(k).value.trim().replace('：',':');
      if(['pace','fast','slow'].includes(k) && /^\d{1,2}$/.test(value) && Number(value)>0){
        $(k).value=value+':00'; $(k).oninput();
      }
    };
  });
  function svg(tag,attrs){
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    Object.keys(attrs).forEach(k=>el.setAttribute(k,attrs[k]));
    $('lines').appendChild(el);
    return el;
  }
  // Zoom changes only the SVG viewport. Route vertices stay in original image pixels.
  const drawing=$('drawing');
  let zoom=1, left=0, top=0, drag, lastDrag=-1000;
  function viewport(){
    const r=route(), w=r.width/zoom, h=r.height/zoom;
    left=Math.min(Math.max(0,left),r.width-w);
    top=Math.min(Math.max(0,top),r.height-h);
    drawing.setAttribute('viewBox',[left,top,w,h].join(' '));
    drawing.style.touchAction=zoom>1?'none':'manipulation';
    drawing.style.cursor=zoom>1?'move':'crosshair';
    $('zoom').textContent=zoom===1?'放大':zoom===2?'再放大':'还原';
  }
  function resetZoom(){zoom=1;left=top=0;drag=undefined}
  $('zoom').onclick=()=>{
    const r=route(), old=zoom;
    zoom=old===4?1:old*2;
    left+=r.width*(1/old-1/zoom)/2;
    top+=r.height*(1/old-1/zoom)/2;
    draw();
  };
  drawing.addEventListener('pointerdown',e=>{
    if(zoom===1||!e.isPrimary)return;
    drag={x:e.clientX,y:e.clientY,left,top,ratio:drawing.getScreenCTM().a,moved:false};
    drawing.setPointerCapture(e.pointerId);
  });
  drawing.addEventListener('pointermove',e=>{
    if(!drag||!e.isPrimary)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved && Math.hypot(dx,dy)<5)return;
    drag.moved=true;left=drag.left-dx/drag.ratio;top=drag.top-dy/drag.ratio;viewport();
  });
  function endDrag(e){
    if(!e.isPrimary)return;
    if(drag&&drag.moved)lastDrag=performance.now();
    drag=undefined;
  }
  drawing.addEventListener('pointerup',endDrag);
  drawing.addEventListener('pointercancel',endDrag);

  // The preview is transient. It only changes the marker on the visible SVG.
  let playback=null, frameId=null;
  const playButton=$('playRoute'), slider=$('metreSlider');
  function pauseRoute(){
    if(frameId!==null)cancelAnimationFrame(frameId);
    frameId=null;
    playButton.textContent=playback && playback.at>0 && playback.at<playback.info.metres?'继续预览':'预览全程';
  }
  function seekRoute(metres){
    const p=playback;
    if(!p)return;
    const at=Math.max(0,Math.min(metres,p.info.metres));
    const pos=p.locate(at);
    p.at=at;
    p.dot.setAttribute('cx',pos.x);
    p.dot.setAttribute('cy',pos.y);
    const done=at===p.info.metres;
    p.dot.setAttribute('visibility',done?'hidden':'visible');
    const step=done?at:Math.floor(at);
    if(p.last===step)return;
    p.last=step;
    const text=step+' 米 · '+M.time(step*p.info.target/1000);
    slider.value=step;
    slider.setAttribute('aria-valuetext',text);
    $('progressInfo').textContent=text;
  }
  function mountPlayback(points,info,factor){
    const locate=M.pathLocator(points,info.lap);
    if(!locate)return;
    const end=locate(info.metres);
    svg('circle',{id:'finishMark',cx:end.x,cy:end.y,r:9.1*factor,fill:'#ed510f',stroke:'white','stroke-width':2.1*factor});
    svg('circle',{cx:end.x,cy:end.y,r:3.1*factor,fill:info.rest?'white':'#075637'});
    const dot=svg('circle',{id:'previewMark',r:6.5*factor,fill:'#1131ba',stroke:'#fff','stroke-width':2.5*factor});
    playback={info,locate,dot,at:0};
    slider.max=info.metres;
    $('playback').hidden=false;
    seekRoute(info.metres);
    pauseRoute();
  }
  playButton.onclick=()=>{
    if(!playback)return;
    if(frameId!==null){pauseRoute();return}
    if(zoom!==1){
      const saved=playback.at;
      resetZoom();draw();seekRoute(saved);
    }
    const p=playback;
    if(p.at===p.info.metres)seekRoute(0);
    const start=p.at, origin=performance.now();
    // Give short routes enough screen time and avoid rapid loops.
    const speed=Math.min(p.info.lap/5200,p.info.metres/8000);
    playButton.textContent='暂停';
    function tick(now){
      if(p!==playback)return;
      seekRoute(start+Math.max(0,now-origin)*speed);
      if(p.at>=p.info.metres)pauseRoute();
      else frameId=requestAnimationFrame(tick);
    }
    frameId=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{seekRoute(Number(slider.value));pauseRoute()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseRoute()});
  window.addEventListener('pagehide',pauseRoute);
  function draw(){
    pauseRoute();
    playback=null;
    $('playback').hidden=true;
    const r=route(), cal=!r.scale, points=cal?r.marks:r.points;
    const lens=M.distance(r.points,r.scale,r.closed);
    const useRoute=!cal&&r.closed&&lens>=10&&lens<=20000;
    const info=M.plan(useRoute?{...plan(),lap:String(lens)}:plan());
    viewport();
    $('demo').setAttribute('visibility',r.image?'hidden':'visible');
    $('photoBg').setAttribute('visibility',r.image?'visible':'hidden');
    if(r.image){
      $('photoBg').setAttribute('width',r.width);
      $('photoBg').setAttribute('height',r.height);
      if($('photoBg').getAttribute('href')!==r.image)$('photoBg').setAttribute('href',r.image);
    }else $('photoBg').removeAttribute('href');
    $('mapbadge').textContent=cal?'校准 '+r.marks.length+'/2':r.image?'本校截图':'示例图';
    $('distance').textContent=cal?'校准比例尺':(lens||0)+' 米';
    $('maplabel').textContent=cal?'第一次导入':r.closed?'闭合路线 · 估算':'路线估算';
    $('maphelp').textContent=cal?(r.marks.length<2?'点选比例尺的第 '+(r.marks.length+1)+' 个端点。':'填写两点间的实际米数，然后确认。') :
      r.closed?'路线已闭合。点「打开路线」可以继续修改。':
      r.points.length?'依次点击转弯点，沿实际能走的路画。':'点一下起点，再沿道路点选转弯处。';
    if(useRoute&&!info.error)$('maphelp').textContent=info.rest?'橙色标记是预计终点。拖动进度条看沿途用时。':'跑满目标刚好回到起点，橙色标记与起点重合。';
    if(zoom>1)$('maphelp').textContent=zoom+' 倍 · 拖动画面，'+(cal?'轻点比例尺端点。':r.closed?'点「还原」查看整条路线。':'轻点添加转弯点。');
    $('scaleBox').hidden=!cal;$('routeSummary').hidden=cal;
    $('recalibrate').hidden=!r.image||cal;
    $('close').textContent=r.closed?'打开路线':'回到起点';
    $('close').disabled=cal||points.length<2;
    $('undo').disabled=!points.length;
    $('clear').disabled=!points.length;
    $('asLap').disabled=!useRoute;
    $('example').hidden=!r.image;
    if(!cal){
      const diff=info.metres-lens;
      $('diff').textContent=!lens?'画好一圈，再算圈数':info.error?'请先完善跑步计划':diff===0?'刚好达到目标距离':diff>0?'离目标还差 '+diff+' 米':'超过目标 '+(-diff)+' 米';
      $('routeTip').textContent=!r.image?'示例图只供练习。计算本校距离请导入自己的截图。':
        '路线按平面折线估算，拐弯处可以多点几下。以实际跑步记录为准。';
      if(useRoute && !info.error){
        $('routeTip').textContent='按此路线跑 '+plan().km+' 公里，需要 '+M.lapsLabel(info)+'。'+(r.image?'':'当前为示例图。');
      }
    }
    empty($('lines'));
    if(!points.length)return;
    const factor=Math.max(r.width/360,r.height/430)/zoom;
    let coords=points.map(p=>p.x+','+p.y).join(' ');
    if(!cal&&r.closed)coords+=' '+points[0].x+','+points[0].y;
    if(points.length>=2){
      for(const [color,w] of [['white',7], [cal?'#d15816':'#035cde',4]]){
        svg('polyline',{points:coords,fill:'none',stroke:color,'stroke-width':w*factor,'stroke-linecap':'round','stroke-linejoin':'round'});
      }
    }
    points.forEach((p,i)=>{
      svg('circle',{cx:p.x,cy:p.y,r:((i===0||i===points.length-1)?6:3.2)*factor,fill:cal?'#ff690c':i===0?'#076e47':'#075fdb',stroke:'white','stroke-width':1.8*factor});
    });
    if(useRoute&&!info.error)mountPlayback(points,info,factor);
  }
  function saveDraw(){draw();save()}
  $('drawing').addEventListener('click',e=>{
    if(performance.now()-lastDrag<200)return;
    const r=route();
    if(r.closed && r.scale){notify('先点「打开路线」再添加点。');return}
    const screen=$('drawing').getScreenCTM();if(!screen)return;
    const pt=$('drawing').createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
    const p=pt.matrixTransform(screen.inverse());
    if(p.x<0||p.y<0||p.x>r.width||p.y>r.height)return;
    const points=r.scale?r.points:r.marks;
    if(!r.scale&&points.length===2){notify('已选两点，填好实际长度后确认。');return}
    if(points.length>=500){notify('最多添加 500 个转弯点。');return}
    if(points.length && M.segment(points[points.length-1],p)<.5)return;
    points.push({x:Math.round(p.x*10)/10,y:Math.round(p.y*10)/10});saveDraw();
  });
  $('undo').onclick=()=>{
    const r=route();
    if(r.closed)r.closed=false;
    else (r.scale?r.points:r.marks).pop();
    saveDraw();
  };
  $('close').onclick=()=>{route().closed=!route().closed;saveDraw()};
  $('clear').onclick=()=>confirmAction('清除当前画线？','会保留底图和跑步计划。','清除',()=>{
    const r=route();r.closed=false;if(r.scale)r.points=[];else r.marks=[];saveDraw();
  });
  $('confirmScale').onclick=()=>{
    const r=route(),scale=M.calibration(r.marks,$('known').value);
    if(!scale){notify('请选择两个不同的端点，实际米数请填 1 到 50000。');return}
    r.scale=scale;r.known=$('known').value;resetZoom();saveDraw();window.scrollTo(0,0);notify('校准完成，可以开始画路线了。');
  };
  $('recalibrate').onclick=()=>{const r=route();r.scale=null;r.marks=[];saveDraw()};
  $('asLap').onclick=()=>{
    const r=route(), d=M.distance(r.points,r.scale,r.closed);
    if(!r.closed||!d||d<10||d>20000)return;
    plan().lap=String(d);plan().sample=false;$('lap').value=d;show('plan');notify('每圈距离已更新为 '+d+' 米。');
  };
  $('example').onclick=()=>confirmAction('还原示例图？','此计划的截图和画线会被替换。','还原',()=>{
    plan().route=originalMap();resetZoom();saveDraw();
  });
  $('photo').onclick=()=>{if(!mapBusy)$('file').click()};
  $('file').onchange=async()=>{
    const file=$('file').files[0];$('file').value='';
    if(!file || mapBusy)return;
    if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>12*1024**2){notify('请选择不超过 12 MB 的 JPG、PNG 或 WebP 图片。');return}
    const oldPlan=plan();
    mapBusy=true;
    const url=URL.createObjectURL(file);
    try{
      const img=await new Promise((resolve,reject)=>{
        const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url;
      });
      if(plan()!==oldPlan)return;
      if(img.naturalWidth<80||img.naturalHeight<80||img.naturalWidth*img.naturalHeight>40000000){
        notify('请换一张清晰的校园地图截图，长宽至少 80 像素。');return;
      }
      const ratio=Math.min(1,1440/Math.max(img.naturalWidth,img.naturalHeight));
      const canvas=document.createElement('canvas');
      canvas.width=Math.round(img.naturalWidth*ratio);canvas.height=Math.round(img.naturalHeight*ratio);
      const ctx=canvas.getContext('2d');ctx.fillStyle='#fcfcf8';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      const bg=canvas.toDataURL('image/jpeg',0.83);
      function replace(){
        const old=route();
        oldPlan.route={...originalMap(),image:bg,width:canvas.width,height:canvas.height,scale:null,known:''};
        if(!save()){
          oldPlan.route=old;save();notify('本机空间不足，原图保留。请压缩截图或整理计划。');return;
        }
        $('known').value='';resetZoom();draw();window.scrollTo(0,0);
      }
      if(route().image||route().points.length)confirmAction('换一张底图？','当前计划的底图和画线会被替换，其他计划不受影响。','换图',replace);
      else replace();
    }catch(e){notify('图片没有打开，请换一张 PNG 或 JPG 截图。')}
    finally{mapBusy=false;URL.revokeObjectURL(url)}
  };
  function prepare(){
    const cp=plan().checkpoints;
    empty($('checklist'));
    cp.forEach((item,i)=>{
      const entry=document.createElement('li'),label=document.createElement('label');
      const box=document.createElement('input');box.type='checkbox';box.checked=item.done;
      box.onchange=()=>{item.done=box.checked;prepare();save()};
      label.appendChild(box);label.appendChild(document.createTextNode(item.name));
      if(item.done)label.className='checked';
      entry.appendChild(label);
      const remove=node('button','×');remove.setAttribute('aria-label','移除 '+item.name);
      remove.onclick=()=>{cp.splice(i,1);prepare();save()};
      entry.appendChild(remove);$('checklist').appendChild(entry);
    });
    $('checked').textContent=cp.length?'已核对 '+cp.filter(c=>c.done).length+' / '+cp.length+' 处':'还没添加点位';
    $('uncheck').disabled=cp.every(c=>!c.done);
    const v=M.plan(plan());
    $('brief').textContent=v.error?'计划还没填完整':plan().km+' 公里 · '+M.lapsLabel(v)+' · '+M.time(v.elapsed);
    $('webHint').hidden=Android;$('launch').hidden=!Android;
  }
  $('addPoint').onclick=()=>{
    const name=$('checkpoint').value.trim(),cp=plan().checkpoints;
    if(!name){notify('先输入打卡点名称。');return}
    if(cp.length>=50){notify('每次最多记 50 个点位。');return}
    if(cp.some(c=>c.name===name)){notify('这个点位已经在清单里。');return}
    cp.push({name,done:false});$('checkpoint').value='';prepare();save();
  };
  $('checkpoint').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('addPoint').click()};
  $('uncheck').onclick=()=>{plan().checkpoints.forEach(p=>p.done=false);prepare();save()};
  refresh();
})();
