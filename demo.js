(() => {
  const root = new URL('./',document.currentScript.src);
  const projects = [
    ['9','HyperRender 3D'],['2','Aetheria Voyages'],['10','BMW M2 Competition'],['11','Tbilisi from Above'],['8','AetherFlow AI'],
    ['7','Snakes of Georgia'],['4','Pawfect Haven'],['3','Fluxboard'],
    ['6','CyberPulse Arena'],['one','Nexus'],['5','Apex Hunter']
  ];
  const site = document.body.dataset.site;
  const index = projects.findIndex(([id]) => id === site);
  const [id,name] = projects[(index+1)%projects.length];
  const end = document.createElement('div');
  end.className='demo-end'; end.setAttribute('role','navigation');
  end.setAttribute('aria-label','Portfolio projects');
  end.innerHTML = `<a href="${root}index.html#work"><img src="${root}media/mark.svg" alt=""><span><small>Portfolio demo</small>All projects</span></a>
    <a href="${root}page%20${id}/index.html"><span><small>Next project</small>${name}</span><b aria-hidden="true">→</b></a>`;
  document.body.append(end);
  // The travel and React demos have their own toggles. Let their click
  // handlers update the menu, including the expanded state.
  const toggleSelector='header :is(.nav-toggle,button[aria-label="Navigation menu"])[aria-expanded="true"]';
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||document.querySelector('dialog[open]'))return;
    const button=document.querySelector(toggleSelector);
    if(button){button.click();button.focus({preventScroll:true})}
  });
  document.addEventListener('click',event=>{
    if(!event.composedPath().some(node=>node.nodeName==='HEADER'))document.querySelector(toggleSelector)?.click();
  });
  const links=document.querySelector('.navbar .nav-links');
  if(!links)return;
  const toggle=document.createElement('button');
  toggle.className='demo-switch';
  toggle.setAttribute('aria-controls','site-menu');
  links.id='site-menu';
  toggle.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h18M3 12h18M3 19h18"/></svg>';
  links.before(toggle);
  function menu(open){
    links.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  }
  menu(false);
  toggle.onclick=()=>menu(!links.classList.contains('open'));
  document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&links.classList.contains('open')){menu(false);toggle.focus()}
  });
  document.addEventListener('focusin',e=>{if(!links.parentElement.contains(e.target))menu(false)});
})();
