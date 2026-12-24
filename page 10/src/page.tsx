'use client';

import { useEffect, useRef, useState } from 'react';

const chapters = [
  [0, 'Overview', ''],
  [.2, 'Launch', 'Off the line.'],
  [.45, 'Cornering', 'Find the apex.'],
  [.69, 'Straight', 'Full throttle.'],
  [1, 'Cockpit', 'Driver first.']
] as const;
const specs = [['410', 'PS', 'Power'], ['550', 'Nm', 'Torque'], ['4.2', 's', '0–100 km/h']];
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export default function Home() {
  const journeyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const forwardRef = useRef<HTMLVideoElement>(null);
  const reverseRef = useRef<HTMLVideoElement>(null);

  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const drive = useRef({toggle: () => {}, stop: () => {}});
  const panel = useRef<HTMLDialogElement>(null);
  function jump(index: number) {
    drive.current.stop();
    const journey = journeyRef.current!;
    window.scrollTo({top: journey.offsetTop + chapters[index][0] * (journey.offsetHeight - stageRef.current!.offsetHeight)});
  }
  useEffect(() => {
    const journey = journeyRef.current;
    const stage = stageRef.current;
    const forward = forwardRef.current;
    const reverse = reverseRef.current;
    if (!journey || !stage || !forward || !reverse) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const controller = new AbortController();
    let target = 0;
    let direction: 1 | -1 = 1;
    let raf = 0;
    let forwardUrl = '';
    let reverseUrl = '';
    let reverseReady = false;
    let reverseStarted = false;

    const setVisuals = (progress: number) => {
      stage.style.setProperty('--journey', String(progress));
      stage.style.setProperty('--cover', String(clamp(1 - progress / .105)));
      setFinished(progress >= .998);
      setCurrent(progress < .105 ? 0 : progress < .34 ? 1 : progress < .57 ? 2 : progress < .874 ? 3 : 4);
    };

    // In drive mode the media clock controls both the scroll offset and the captions.
    let driving = false;
    let session = 0;
    function stop() {
      if (!driving) return;
      driving = false;
      session++;
      cancelAnimationFrame(raf);
      raf = 0;
      forward!.pause();
      setPlaying(false);
    }
    const follow = () => {
      if (!driving) return;
      target = forward.ended ? 1 : clamp(forward.currentTime / forward.duration);
      const top = journey.offsetTop + target * (journey.offsetHeight - stage.offsetHeight);
      window.scrollTo({top, behavior: 'instant'});
      setVisuals(target);
      if (forward.ended) stop();
      else raf = requestAnimationFrame(follow);
    };
    const start = () => {
      if (!driving || !Number.isFinite(forward.duration)) return;
      const token = ++session;
      forward.currentTime = target * forward.duration;
      forward.playbackRate = 1;
      void forward.play().catch(() => { if (token === session) stop(); });
      raf = requestAnimationFrame(follow);
    };
    drive.current = {stop, toggle() {
      if (driving) return stop();
      cancelAnimationFrame(raf);
      raf = 0;
      setDirection(1);
      if (target >= .998) target = 0;
      driving = true;
      setPlaying(true);
      start();
    }};
    const {signal} = controller;
    window.addEventListener('wheel', stop, {passive:true, signal});
    window.addEventListener('touchmove', stop, {passive:true, signal});
    window.addEventListener('keydown', e => {
      if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape'].includes(e.key)
        || (e.key === ' ' && !(e.target instanceof HTMLButtonElement))) stop();
    }, {signal});
    forward.addEventListener('error', stop, {signal});

    // Scroll and resize can arrive in either order during rotation.
    const travel = () => Math.max(journey.offsetHeight - stage.offsetHeight, 1);
    let distance = travel();
    let inside = false;
    function updateTarget() {
      const nextDistance = travel();
      if (nextDistance !== distance) {
        distance = nextDistance;
        if (inside || driving) {
          window.scrollTo({top: journey!.offsetTop + target * distance, behavior: 'instant'});
          return;
        }
      }
      if (driving) return;
      const offset = window.scrollY - journey!.offsetTop;
      inside = offset >= -1 && offset <= distance + 1;
      const nextTarget = clamp(offset / distance);
      const delta = nextTarget - target;
      target = nextTarget;

      setVisuals(target);
      if (Math.abs(delta) > .00012) setDirection(delta > 0 ? 1 : -1);
      if (!raf) {
        raf = requestAnimationFrame(animate);
      }
    }

    function setDirection(nextDirection: 1 | -1) {
      if (nextDirection === direction) return;
      const duration = Number.isFinite(forward.duration) && forward.duration > 0 ? forward.duration : 15.5;
      if (nextDirection === -1 && reverseReady) {
        forward.pause();
        reverse.currentTime = clamp(duration - forward.currentTime, 0, Math.max(duration - .06, 0));
        direction = -1;
        stage.style.setProperty('--reverse-video', '1');
      } else if (nextDirection === 1) {
        reverse.pause();
        if (reverseReady) forward.currentTime = clamp(duration - reverse.currentTime, 0, Math.max(duration - .06, 0));
        direction = 1;
        stage.style.setProperty('--reverse-video', '0');
      }
    }

    function animate() {
      const active = direction === 1 ? forward : reverse;
      const duration = Number.isFinite(active.duration) && active.duration > 0 ? active.duration : 15.5;
      const desiredTime = direction === 1
        ? target * Math.max(duration - .06, 0)
        : (1 - target) * Math.max(duration - .06, 0);
      const ready = active.readyState >= 2 && Number.isFinite(active.duration) && active.duration > 0;

      if (!ready) {
        raf = 0;
        return;
      }

      const gap = desiredTime - active.currentTime;
      if (reducedMotion) {
        active.pause();
        if (Math.abs(gap) > .02) active.currentTime = desiredTime;
      } else if (gap > .72) {
        // A fast wheel gesture makes one bounded jump, then native playback renders the final stretch at 30 FPS.
        active.pause();
        active.currentTime = Math.max(desiredTime - .55, 0);
        active.playbackRate = 1;
        void active.play().catch(() => { /* Muted inline playback can retry on the next scroll event. */ });
      } else if (gap > .035) {
        active.playbackRate = 1;
        if (active.paused) void active.play().catch(() => { /* Retry on the next scroll event. */ });
      } else {
        active.pause();
        if (Math.abs(gap) > .018) active.currentTime = desiredTime;
      }

      const remaining = desiredTime - active.currentTime;
      if (!active.paused || remaining > .035) raf = requestAnimationFrame(animate);
      else raf = 0;
    }

    const loadIntoMemory = async (video: HTMLVideoElement, source: string) => {
      try {
        const response = await fetch(source, { cache: 'force-cache', signal: controller.signal });
        if (!response.ok) throw new Error(`Film request failed: ${response.status}`);
        const blob = await response.blob();
        if (controller.signal.aborted) return '';
        const url = URL.createObjectURL(blob);
        video.src = url;
        video.load();
        return url;
      } catch {
        if (!controller.signal.aborted) {
          video.src = source;
          video.load();
        }
        return '';
      }
    };

    const mobile = window.matchMedia('(max-width: 700px)').matches;
    const forwardSource = mobile ? './m2-journey-scrub-mobile-hq.mp4?v=15' : './m2-journey-scrub.mp4?v=15';
    const reverseSource = mobile ? './m2-journey-reverse-mobile-hq.mp4?v=15' : './m2-journey-reverse.mp4?v=15';
    const loadReverse = () => {
      if (reverseStarted) return;
      reverseStarted = true;
      void loadIntoMemory(reverse, reverseSource).then((url) => { reverseUrl = url; });
    };
    const onForwardMetadata = () => {
      if (driving) start();
      else updateTarget();
      loadReverse();
    };
    const onReverseMetadata = () => {
      reverse.pause();
      reverseReady = true;
      updateTarget();
    };

    forward.addEventListener('loadedmetadata', onForwardMetadata);
    forward.addEventListener('loadeddata', updateTarget);
    reverse.addEventListener('loadedmetadata', onReverseMetadata);
    reverse.addEventListener('loadeddata', updateTarget);
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget);
    void loadIntoMemory(forward, forwardSource).then((url) => { forwardUrl = url; });
    updateTarget();
    return () => {
      cancelAnimationFrame(raf);
      controller.abort();
      forward.pause();
      reverse.pause();
      forward.removeEventListener('loadedmetadata', onForwardMetadata);
      forward.removeEventListener('loadeddata', updateTarget);
      reverse.removeEventListener('loadedmetadata', onReverseMetadata);
      reverse.removeEventListener('loadeddata', updateTarget);
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      if (forwardUrl) URL.revokeObjectURL(forwardUrl);
      if (reverseUrl) URL.revokeObjectURL(reverseUrl);
    };
  }, []);

  return (
    <main>
      <section className="journey" id="top" ref={journeyRef}>
        <div className="journey-stage" ref={stageRef}>
          <img className="journey-poster" src="./m2-opening.jpg?v=15" alt="" aria-hidden="true" fetchPriority="high" />
          <video ref={forwardRef} className="journey-video journey-video-forward" muted playsInline preload="auto" poster="./m2-opening.jpg?v=15" aria-label="A continuous cinematic journey around and inside a BMW M2 Competition" />
          <video ref={reverseRef} className="journey-video journey-video-reverse" muted playsInline preload="auto" aria-hidden="true" />
          <div className="cover"><img src="./m2-rear.jpg" alt="Silver BMW M2 Competition on the circuit" fetchPriority="high" /></div>
          <div className="shade" />
          <header>
            <button className="brand" onClick={()=>jump(0)} aria-label="BMW M2 home"><i className="stripes"/>M<span>2</span></button>
            <nav aria-label="Film chapters">{chapters.map(([,name],i)=>
              <button key={name} aria-current={i===current?'step':undefined} onClick={()=>jump(i)}>{name}</button>)}</nav>
            <button className="details" onClick={()=>{drive.current.stop(); panel.current?.showModal(); panel.current?.querySelector('article')?.scrollTo(0,0)}}>Specifications <span>+</span></button>
          </header>
          {current===0 ? <div className="intro">
            <p className="eyebrow">BMW <span>/</span> F87 <span>/</span> 2020</p>
            <h1><b>M</b><b>2</b><small>Competition</small></h1>
            <p className="tagline">Born on the <em>apex.</em></p>
          </div> : <div className="caption" key={current}>
            <p className="eyebrow"><i className="stripes"/> 0{current} / {chapters[current][1]}</p>
            <h2>{chapters[current][2].split(' ').slice(0,-1).join(' ')} <em>{chapters[current][2].split(' ').at(-1)}</em></h2>
          </div>}
          <div className="bottom">
            {!current && <dl>{specs.map(([value,unit,label])=><div key={label}><dt>{label}</dt><dd>{value} <small>{unit}</small></dd></div>)}</dl>}
            <button className="drive" onClick={()=>drive.current.toggle()}>
              {playing?'Pause':finished?'Replay':current?'Continue drive':'Scroll to drive'} <span aria-hidden="true">{playing?'Ⅱ':finished?'↺':'↓'}</span>
            </button>
          </div>
          <div className="timeline">
            {chapters.map(([,name],i)=><button key={name} aria-label={'Go to '+name} aria-current={i===current?'step':undefined} onClick={()=>jump(i)} />)}
          </div>
        </div>
      </section>
      <dialog ref={panel} aria-label="BMW M2 specifications" onClick={e=>{if(e.target===panel.current)panel.current.close()}}>
        <button className="close" aria-label="Close specifications" onClick={()=>panel.current?.close()}>×</button>
        <article>
          <img src="./m2-interior.jpg" fetchPriority="low" alt="M2 cockpit"/>
          <div className="sheet">
            <p className="eyebrow"><i className="stripes"/> F87 / 2020</p>
            <h2>M2 <em>Competition</em></h2>
            {[[ 'Engine','S55 TwinPower Turbo'], ...specs.map(([v,u,l])=>[l,v+' '+u]),['Differential','Active M Differential']].map(([k,v])=><p className="row" key={k}>{k}<strong>{v}</strong></p>)}
            <p className="legal">Independent design concept. Not affiliated with BMW AG.</p>
          </div>
        </article>
      </dialog>
    </main>
  );
}
