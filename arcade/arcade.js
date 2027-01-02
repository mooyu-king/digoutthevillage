(()=>{
 const data=[{"title":"Block Puzzle Torture","path":"/block-puzzle-torture/","cover":"/arcade/block-puzzle-torture/puzzletorture-bay-preview.webp","source":"https://puzzletorture.org","hook":"Leave enough room for the last crew","drill":[["survey","Where should a long piece go?","Along a long shore","Across a tiny cove","0","Save the cove for a compact shape."],["landing","A crew member is one tile short of a heart. Which part matters?","Any corner","The face","1","The heart checks the tile under the face."]]},{"player":"/player/pokemon-puzzle/","title":"Pokémon Puzzle","path":"/pokemon-puzzle/","cover":"/arcade/pokemon-puzzle/digoutthevillage-pokemon-puzzle-0.webp","source":"https://puzzletorture.org","hook":"Plot a Route Through the Shields","drill":[["Route choice","The meter is full and a corner has one layer. Which route ends the level?","Clear through the corner","Charge elsewhere","0","The covered position is the remaining objective."],["Depth check","Two shield layers remain on a square. What does a normal three tile pass remove directly?","Both layers","One layer","1","Plan another pass unless a bonus removes the second layer."]]},{"player":"/player/crumb-coast/","title":"Crumb Coast","path":"/crumb-coast/","cover":"/arcade/crumb-coast/digoutthevillage-crumb-coast-cover.webp","source":"https://everylastgraingame.online","hook":"Dig a Channel in a 3D Cake World","drill":[["Practice 1","Where can you open a second pit?","An exposed wall","Empty water","0","An exposed wall joins the two cavities."],["Practice 2","What opens the way past the tower?","70 percent","55 percent","1","The planet uses the higher goal."],["Practice 3","How can you protect a landmark?","Turn it away","Slice its base","0","Work across the far side first."]]},{"player":"/player/bait-the-chef/","title":"Bait the Chef","path":"/bait-the-chef/","cover":"/arcade/bait-the-chef/digoutthevillage-bait-the-chef-cover.webp","source":"https://slicefish.com","hook":"Dig down through a stack","drill":[["Order 1","Which tile loses a layer?","The one you leave","The one you enter","0","The claw falls where you were standing."],["Order 2","You want onion on order two. Which way first?","Left","Right","1","Mirror the opening route to expose the onion."]]}],host=location.hostname,home=()=>location.pathname==='/',select=s=>document.querySelector(s)
 const el=(tag,c,html)=>{const x=document.createElement(tag);x.className=c;x.innerHTML=html;return x}
 const links=data.map(g=>'<a href="'+g.path+'">'+g.title+'</a>').join('')
 const cards=data.map(g=>'<a href="'+g.path+'"><img loading="lazy" width="160" height="90" alt="'+g.title+' game cover" src="'+g.cover+'"><span><b>'+g.title+'</b><small>'+g.hook+'</small></span><span aria-hidden="true">↗</span></a>').join('')
 function update(){
 const f=select('footer'),bar=select('header')
 if(!bar||!f||!select('main'))return
 let menu=select('.play-more-menu,.medical-more nav,.medical-more>div,.play-dropdown,.grain-menu,details[data-play] nav')
 if(!menu){let m=[...bar.querySelectorAll('details')].find(x=>/play more/i.test(x.querySelector('summary')?.textContent));menu=m?.querySelector('nav,div')||m}
 if(menu?.classList.contains('grain-menu')){
   let group=menu.querySelector('.arc-grain-links')
   if(!group){
    group=el('div','arc-grain-links','')
    group.append(...menu.querySelectorAll(':scope > a'))
    menu.append(group)
   }
   menu=group
 }
 if(menu){
 for(const g of data)if(!menu.querySelector('a[href="'+g.path+'"]')){
 const l=el('a','arc-menu-link',g.title);l.href=g.path;const first=menu.querySelector('a');if(first)first.before(l);else menu.append(l)
 }
 }else if(!select('.arc-extra')){
 const more=el('details','arc-extra','<summary>Play More ▾</summary><nav>'+links+'</nav>');bar.after(more)
 }
 if(!select('.arc-cards')){
 const card=el('section','arc-cards','<h2>Play More</h2><div>'+cards+'</div>');select('main').append(card)
 }
 if(home()&&!select('.arc-news')){
 const old=select('.campus-ticker,.medical-updates,.latest-strip,.grain-ticker')
 const announcements=data.map(g=>'<a href="'+g.path+'" target="_blank" rel="noopener noreferrer">'+g.title+' · '+g.hook+' ↗</a>').join('')
 const existing=old?[...old.querySelectorAll('a')].filter(a=>!a.closest('[aria-hidden="true"]')).map(a=>a.cloneNode(true)):[]
 let group=el('div','arc-group',announcements)
 for(const link of existing)if(![...group.querySelectorAll('a')].some(a=>a.href===link.href)){const l=el('a','','');l.href=link.href;l.textContent=link.textContent.trim();l.target='_blank';l.rel='noopener noreferrer';group.append(l)}
 let news=el('div','arc-news','<b>NEW</b><div><div class="arc-track"></div></div><button type="button" aria-label="Pause updates">Ⅱ</button>')
 const twin=group.cloneNode(true);twin.inert=true;twin.setAttribute('aria-hidden','true')
 news.querySelector('.arc-track').append(group,twin)
 if(old){old.hidden=true;old.style.setProperty('display','none','important');old.before(news)}
 else (select('.arc-extra')||bar).after(news)
 const b=news.querySelector('button')
 b.onclick=()=>{let paused=news.classList.toggle('arc-pause');b.textContent=paused?'▶':'Ⅱ';b.setAttribute('aria-label',paused?'Resume updates':'Pause updates')}
 }
 if(!home())select('.arc-news')?.remove()
 }
 let pending=false
 function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;update()})}}
 update()
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of document.querySelectorAll('.arc-extra[open],details[data-play][open]')){d.open=false;d.querySelector('summary').focus()}})
 const player=select('.arc-player')
 if(!player)return
 const current=data.find(g=>g.path===location.pathname||g.path===location.pathname+'/')
 const open=select('#arc-open'),back=select('#arc-back'),zoom=select('#arc-zoom'),msg=select('#arc-status'),box=select('.arc-window')
 let frame,timer,deadline
 function stop(){clearInterval(timer);clearTimeout(deadline)}
 function reset(){stop();frame?.remove();frame=null;box.classList.remove('arc-running');open.hidden=false;back.hidden=true;msg.textContent='';open.focus({preventScroll:true})}
 window.addEventListener('message',e=>{
 if(!frame||e.source!==frame.contentWindow||e.origin!==current.source||e.data!=='game-ready')return
 stop();msg.textContent='';player.dataset.ready='yes'
 })
 open.onclick=()=>{
 stop();frame?.remove();delete player.dataset.ready
 frame=document.createElement('iframe');frame.title=current.title;frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.src=current.source+(current.player||'/play/');box.classList.add('arc-running');open.hidden=true;back.hidden=false;box.append(frame);msg.textContent='Opening game…';box.scrollIntoView({block:'center',behavior:'instant'})
 timer=setInterval(()=>frame?.contentWindow?.postMessage('check-game',current.source),350)
 deadline=setTimeout(()=>{reset();msg.textContent='The game did not respond. Check your connection and try again.';open.querySelector('span').textContent='Try again'},22000)
 }
 back.onclick=reset
 zoom.onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}
 if(player.classList.contains('arc-full'))player.classList.remove('arc-full')
 else try{await player.requestFullscreen()}catch{player.classList.add('arc-full')}
 sync()}
 function sync(){zoom.querySelector('span').textContent=document.fullscreenElement||player.classList.contains('arc-full')?'Exit':'Full screen'}
 document.addEventListener('fullscreenchange',sync)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){player.classList.remove('arc-full');sync()}})
 const drill=select('.arc-drill'),buttons=[...drill.querySelectorAll('button[data-answer]')]
 let q=0,hits=0
 function question(){const step=current.drill[q];drill.querySelector('h3').textContent=step[1];drill.querySelector('small').textContent=step[0].toUpperCase()+' · '+(q+1)+' / 2';buttons.forEach((b,i)=>{b.disabled=false;b.querySelector('span').textContent=step[i+2]});drill.querySelector('output').textContent='';drill.querySelector('.arc-next').hidden=true}
 buttons.forEach((b,i)=>b.onclick=()=>{const step=current.drill[q],ok=i==step[4];if(ok)hits++;buttons.forEach(a=>a.disabled=true);const next=drill.querySelector('.arc-next');next.hidden=false;next.textContent=q?'↻ Practice again':'Next decision →';drill.querySelector('output').textContent=(ok?'Correct. ':'Try a different approach. ')+step[5]+'  Score '+hits+' / 2'})
 drill.querySelector('.arc-next').onclick=()=>{q=1-q;if(!q)hits=0;question();buttons[0].focus()}
 question()
})();