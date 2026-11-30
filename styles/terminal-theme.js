/* Add console framing without replacing notebook content or canonical links. */
(() => {
 if(window.dsTerminalInstalled)return;
 window.dsTerminalInstalled=true;
 let queued=false;
 function command(text){const el=document.createElement('div');el.className='ds-terminal-command';el.append('jenny@notebook:~');const dollar=document.createElement('b');dollar.textContent='$';const code=document.createElement('span');code.textContent=text;el.append(dollar,code);return el;}
 function update(){
  queued=false;
  const article=document.querySelector('.article.content');if(!article)return;
  const home=article.querySelector('.home-pixel');
  const base=dsBasePath();
  const path=decodeURI(location.pathname).slice(base.length).replace(/^\/+|\/+$/g,'');
  const key=home?'home':path;
  const navigation=document.querySelector('.ds-site-navigation');
  if(navigation){
   const homeLink=navigation.querySelector(':scope > a');
   if(homeLink){if(home&&!homeLink.hasAttribute('aria-current'))homeLink.setAttribute('aria-current','page');else if(!home&&homeLink.hasAttribute('aria-current'))homeLink.removeAttribute('aria-current');}
   navigation.querySelectorAll('.ds-nav-group>button').forEach(button=>{
    const active=path.startsWith(button.textContent.includes('Learning')?'Learning-Notes/':'Research/');
    if(button.dataset.sectionActive!==String(active))button.dataset.sectionActive=String(active);
   });
  }

  const terminalPath=path.replace(/^Learning-Notes/,'notes').replace(/^Research/,'research');
  if(!home){
  let session=article.querySelector(':scope > .ds-terminal-session');
  if(!session){session=document.createElement('div');session.className='ds-terminal-session';session.innerHTML='<span>jenny@notebook: ~</span><span>THE STATISTICS NOTEBOOK</span>';article.prepend(session);}
  let cmd=article.querySelector(':scope > .ds-terminal-command');
  if(!cmd||cmd.dataset.path!==key){cmd?.remove();cmd=command(home?'cat about.txt':(article.querySelector('.myst-grid')?'tree ':'cat ')+(terminalPath||'notebook')+(article.querySelector('.myst-grid')?'/':'.md'));cmd.dataset.path=key;session.after(cmd);}
  }
  if(home){
   article.querySelector(':scope > .ds-terminal-session')?.remove();
   article.querySelector(':scope > .ds-terminal-command')?.remove();
   const profile=home.querySelector('.home-profile');
   const chapters=home.querySelector('.home-chapters');
   if(profile&&chapters&&!home.querySelector('.ds-home-terminal')){
    const frame=document.createElement('section');frame.className='ds-home-terminal';frame.setAttribute('aria-label',"Jenny's terminal");
    const title = document.createElement('div');
    title.className = 'ds-home-titlebar';
    title.innerHTML = [
      '<span class="ds-home-window-square" aria-hidden="true">▣</span>',
      '<span class="ds-home-window-title">jenny@notebook : ~</span>',
      '<span class="ds-home-window-actions" aria-hidden="true"><span>−</span><span>□</span><span>×</span></span>',
    ].join('');
    const body=document.createElement('div');body.className='ds-home-terminal-body';
    const info=document.createElement('div');info.className='ds-home-session';info.innerHTML='<span>The Statistics Notebook</span><span>personal notes / home</span>';
    const prompt=command('');prompt.classList.add('ds-home-prompt');const cursor=document.createElement('i');cursor.className='ds-home-cursor';cursor.setAttribute('aria-hidden','true');prompt.append(cursor);
    const status=document.createElement('div');status.className='ds-home-status';status.innerHTML='<span>~/notebook</span><span>UTF-8 · bash</span>';
    home.prepend(frame);body.append(info,command('cat about.txt'),profile,command('tree notebook/'),chapters,prompt);frame.append(title,body,status);
   }
   const label=home.querySelector('.home-chapter-label p');if(label&&label.textContent!=='notebook/')label.textContent='notebook/';
  }
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
 new MutationObserver(schedule).observe(document,{childList:true,subtree:true});schedule();
})();
