export default function saveFile(name,data,format){
  const json=format==='JSON';
  const text=json?JSON.stringify(data,null,2):Object.entries(data).map(([k,v])=>k+' = '+v).join('\n');
  const a=document.createElement('a');
  a.download=name+'.'+format.toLowerCase();
  a.href=URL.createObjectURL(new Blob([text],{type:json?'application/json':'text/plain'}));
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
