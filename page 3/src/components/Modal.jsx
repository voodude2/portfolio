import {useRef,useEffect} from 'react';
export default function Modal({isOpen,onClose,modalContent}){
  const ref=useRef(null);
  useEffect(()=>{
    if(isOpen)ref.current.showModal();
    else ref.current.close();
  },[isOpen]);
  return <dialog ref={ref} onCancel={onClose} aria-labelledby="trial-title" className="m-auto w-11/12 max-w-md bg-slate-950 border border-indigo-400/50 rounded-3xl p-8 text-white backdrop:bg-black/70">
    <h3 id="trial-title" className="font-bold text-2xl mb-4">{modalContent}</h3>
    <p className="text-slate-300">This is a portfolio demo. Try a simulated API request in the playground without creating an account.</p>
    <div className="flex flex-wrap gap-5 mt-6 items-center">
      <a href="#playground" onClick={onClose} className="px-5 py-3 rounded-xl bg-indigo-600 font-semibold">Open playground</a>
      <button onClick={onClose}>Close</button>
    </div>
  </dialog>
}
