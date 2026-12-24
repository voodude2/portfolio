import {useLayoutEffect} from 'react';

// A resize can fire after Safari has already clamped the old scroll offset.
export default function useSectionPosition(){
  useLayoutEffect(()=>{
    const header=document.querySelector('#root header');
    const blocks=[...document.querySelectorAll('#root main > section, #root footer, .demo-end')];
    const inset=()=>header.getBoundingClientRect().bottom;
    let width=innerWidth,height=innerHeight,anchor,ratio=0,frame=0,timer=0,restoring=false;
    function remember(){
      if(restoring||width!==innerWidth||height!==innerHeight)return;
      const top=inset();
      anchor=blocks.find(node=>node.getBoundingClientRect().bottom>top) || blocks.at(-1);
      if(anchor.id==='faq'){
        const question=[...anchor.querySelectorAll('[data-question]')].find(node=>{
          const r=node.getBoundingClientRect();
          return r.top<=top && r.bottom>top;
        });
        if(question)anchor=question;
      }
      const rect=anchor.getBoundingClientRect();
      ratio=Math.max(0,Math.min(1,(top-rect.top)/Math.max(1,rect.height)));
    }
    function restore(){
      if(!anchor?.isConnected)return;
      const rect=anchor.getBoundingClientRect();
      const offset=rect.top+ratio*rect.height-inset();
      if(Math.abs(offset)>1)window.scrollBy({top:offset,behavior:'instant'});
    }
    function cancel(){
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      restoring=false;
    }
    function resize(){
      const changed=width!==innerWidth || (width>height)!==(innerWidth>innerHeight);
      width=innerWidth;height=innerHeight;
      if(!changed&&!restoring){remember();return}
      cancel();
      restoring=true;
      frame=requestAnimationFrame(restore);
      timer=setTimeout(()=>{restore();restoring=false;remember()},180);
    }
    const controller=new AbortController();
    const options={passive:true,signal:controller.signal};
    window.addEventListener('scroll',remember,options);
    window.addEventListener('resize',resize,options);
    for(const type of ['pointerdown','wheel','keydown'])window.addEventListener(type,cancel,options);
    const observer=new ResizeObserver(remember);
    observer.observe(document.querySelector('#root main'));
    remember();
    return ()=>{controller.abort();cancel();observer.disconnect()};
  },[]);
}
