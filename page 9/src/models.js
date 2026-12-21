import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const pi=Math.PI;
const sides=[-1,1];
export function buildModel(kind,detail=2){
  const group=new T.Group();
  const n=detail*8+12;
  function paint(color,metalness=.5,roughness=.32){
    return new T.MeshStandardMaterial({color,metalness,roughness});
  }
  const shell=paint(0xd9e6ee),carbon=paint(0x222d42,.68),black=paint(0x0a1020,.23,.55),
    glass=paint(0x103a51,.68,.1),trim=paint(0xff6724,.4),steel=paint(0x718798,.84),
    light=paint(0x022f37), white=new T.MeshBasicMaterial({color:0xeaffff});
  const palette={shell,carbon,black,glass,trim,steel,light,white};
  const cache=new Map();
  function put(geometry,material,x,y,z,rx=0,ry=0,rz=0){
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x,y,z);
    mesh.rotation.set(rx,ry,rz);
    group.add(mesh);
    return mesh;
  }
  function shape(key,create){
    if(!cache.has(key))cache.set(key,create());
    return cache.get(key);
  }
  function box(m,x,y,z,w,h,d,r=.045,...rot){
    return put(shape([w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,detail-1,r):new T.BoxGeometry(w,h,d)),m,x,y,z,...rot);
  }
  function ball(m,x,y,z,w,h,d){
    const mesh=put(shape('sphere',()=>new T.SphereGeometry(1,n,n/2)),m,x,y,z);
    mesh.scale.set(w,h,d);return mesh;
  }
  function drum(m,x,y,z,r,h,axis='y',top=r){
    return put(shape('c'+[r,h,top].join(),()=>new T.CylinderGeometry(top,r,h,n)),m,x,y,z,axis==='z'?pi/2:0,0,axis==='x'?pi/2:0);
  }
  function hoop(m,x,y,z,r,t,axis='z'){
    return put(shape('t'+[r,t].join(),()=>new T.TorusGeometry(r,t,8,n+12)),m,x,y,z,axis==='y'?pi/2:0,axis==='x'?pi/2:0);
  }
  function strut(m,a,b,r){
    const start=new T.Vector3(...a),end=new T.Vector3(...b),mid=start.clone().lerp(end,.5);
    const rod=drum(m,...mid.toArray(),r,start.distanceTo(end));
    rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize());
  }
  function wheel(x,s){
    const y=.53,z=1.04*s;
    drum(black,x,y,z,.5,.43,'z');
    for(let i=0;i<22;i++){
      const a=i*pi/11;
      box(black,x+.498*Math.cos(a),y+.498*Math.sin(a),z,.068,.114,.46,0,0,0,a);
    }
    drum(carbon,x,y,1.27*s,.38,.06,'z');
    hoop(steel,x,y,1.305*s,.338,.025);
    hoop(light,x,y,1.31*s,.29,.014);
    drum(steel,x,y,1.32*s,.16,.1,'z');
    drum(trim,x,y,1.38*s,.111,.035,'z');
    for(let i=0;i<6;i++){
      const a=i*pi/3;
      box(steel,x+.22*Math.cos(a),y+.22*Math.sin(a),s*1.312,.119,.052,.025,0,0,0,a);
    }
  }
  function helmet(y){
    ball(shell,0,y,0,.92,1,.95);
    box(carbon,0,y-.34,.15,1.52,1.11,1.62,.42);
    box(black,0,y+.08,.52,1.67,.78,1.02,.33);
    box(glass,0,y+.09,.58,1.62,.64,.98,.3);
    box(light,0,y+.14,1.075,1.11,.058,.035,.016);
    box(shell,0,y-.69,.66,.98,.43,.65,.16);
    for(let i=-2;i<=2;i++)box(black,i*.12,y-.68,.985,.065,.18,.025,.009);
    for(const s of sides){
      drum(carbon,s*.888,y,0,.413,.22,'x');
      drum(steel,s*1.01,y,0,.305,.045,'x');
      hoop(light,s*1.046,y,0,.225,.026,'x');
      box(trim,s*.62,y-.49,.81,.26,.65,.29,.065,0,0,-s*.47);
      box(carbon,s*.35,y+.89,-.04,.115,.16,.85,.05,-.04);
    }
  }
  if(kind==='rover'){
    box(carbon,0,.81,0,3.86,.55,1.83,.18);
    box(shell,0,1.16,0,4.05,.48,1.94,.14);
    box(carbon,0,1.41,0,3.74,.105,1.78);
    box(shell,.48,1.66,0,2.09,.64,1.66,.21);
    box(glass,.65,1.68,0,1.98,.46,1.72,.16);
    box(shell,.54,1.95,0,1.9,.15,1.74,.07);
    box(carbon,1.994,1.17,0,.11,.32,1.69);
    box(steel,2.01,.85,0,.17,.135,2.05);
    for(const s of sides){
      for(const x of [-1.41,0,1.41]){
        strut(steel,[x-.25,1.01,s*.71],[x,.5,1.04*s],.1);
        wheel(x,s);
        box(carbon,x,1.16,s*1.092,1.23,.126,.56);
        box(shell,x,1.24,s*1.09,1.22,.105,.565);
        box(trim,x+.31,1.245,s*1.376,.34,.055,.015,.004);
      }
      box(white,2.06,1.19,s*.576,.04,.09,.42);
      box(light,1.645,1.67,s*.38,.04,.054,.65);
      box(steel,.57,1.67,s*.865,.09,.46,.024);
      box(trim,-.9,1.65,s*.67,.71,.42,.355);
      for(let i=0;i<5;i++)box(black,-1.77+i*.073,1.17,s*.984,.034,.24,.02,0);
      box(carbon,1.38,1.43,s*.94,.91,.09,.08);
      drum(carbon,-1.68,1.78,s*.65,.035,.83);
      drum(light,-1.68,2.19,s*.65,.05,.06);
    }
    box(steel,-1.15,1.48,0,1.25,.22,1.17);
    for(let j=0;j<7;j++)box(carbon,-1.67+j*.17,1.61,0,.095,.052,1.09,.01);
    drum(black,.16,2.08,0,.37,.14);
    drum(steel,.16,2.32,0,.1,.45);
    box(shell,.16,2.58,0,.54,.37,1.06,.11);
    for(const s of sides){
      drum(black,.43,2.58,s*.29,.151,.13,'x');
      drum(light,.51,2.58,s*.29,.098,.035,'x');
    }
  }else if(kind==='bike'){
    for(const s of sides){
      const x=s*1.49;
      hoop(black,x,.71,0,.54,.157);
      for(const j of sides){
        hoop(steel,x,.71,j*.117,.487,.046);
        hoop(light,x,.71,j*.16,.441,.028);
        strut(carbon,[s*.63,1.18,j*.22],[x,.71,j*.21],.079);
        strut(trim,[s*.76,1.26,j*.23],[s*1.22,.86,j*.23],.043);
      }
      box(shell,.17,.86,s*.24,1.84,.34,.26,.117,0,0,.23);
      box(light,.13,.85,s*.38,1.48,.051,.02,.01,0,0,.23);
      drum(steel,-.24,.71,s*.33,.277,.09,'z');
      hoop(light,-.24,.71,s*.39,.18,.028);
      box(carbon,-1.14,1.26,s*.23,1.35,.105,.15,.04,0,0,-.25);
      strut(steel,[.7,1.44,0],[.57,1.76,.49*s],.033);
      drum(black,.57,1.76,.5*s,.066,.25,'z');
    }
    box(carbon,.05,.71,0,1.67,.55,.57,.2);
    box(black,-.55,1.124,0,1.29,.19,.64,.09,0,0,-.175);
    ball(shell,.52,1.22,0,.683,.368,.373);
    box(shell,1.22,1.378,0,1.24,.23,.61,.1,0,0,-.127);
    box(white,1.82,1.3,0,.07,.095,.45);
    box(glass,1.14,1.6,0,.817,.18,.52,.075,0,0,-.39);
  }else if(kind==='helmet'||kind==='android'){
    helmet(0);
    if(kind==='android'){
      drum(steel,0,-1,0,.47,.65);
      for(let j=0;j<5;j++)hoop(j===2?light:black,0,-.94-.086*j,0,.47,.038,'y');
      box(carbon,0,-1.59,0,2.44,.51,1.13,.23);
      for(const s of sides){
        box(shell,s*.93,-1.62,0,1.47,.59,1.24,.23,0,0,-.28*s);
        box(light,s*.71,-1.57,.63,.87,.07,.035,.02,0,0,-.28*s);
      }
      drum(black,0,-1.99,0,.88,.24);
    }
  }else if(kind==='mech'){
    for(let i=0;i<4;i++)box(steel,0,1.09+i*.108,.389,.74,.065,.09,.015);
    for(const s of sides){
      for(let i=0;i<3;i++)box(black,.85*s,2.03+i*.067,.462,.286,.035,.025,0);
      box(light,.85*s,1.894,.46,.28,.061,.045);
      box(carbon,s*1.016,1.135,.471,.26,.477,.095);
      for(let i=0;i<3;i++)box(steel,1.016*s+(i-1)*.133,.712,.464,.116,.22,.166);
      drum(steel,s*.41,.776,.481,.128,.079,'z');
      box(trim,s*.464,.17,.581,.387,.073,.048);
    }
    box(carbon,0,1.48,0,.97,1.29,.72,.16);
    box(shell,0,1.85,.03,1.36,.61,.88,.165);
    box(black,0,2.37,.05,.69,.55,.68,.15);
    box(light,0,2.4,.399,.54,.09,.03);
    drum(carbon,0,1.85,.469,.235,.14,'z');
    hoop(light,0,1.85,.548,.159,.039);
    for(const s of sides){
      box(trim,s*.85,1.99,0,.53,.55,.91,.125,0,0,-s*.22);
      box(steel,s*.88,1.52,0,.37,.67,.41,.11);
      box(shell,s*1.016,1.12,.16,.47,.68,.56,.089,-.33);
      box(black,s, .788,.29,.42,.32,.43,.06);
      box(steel,s*.357,.91,0,.46,.67,.51,.07,0,0,s*.13);
      box(carbon,s*.428,.575,0,.52,.66,.624,.09);
      box(shell,s*.426,.54,.255,.46,.56,.31,.1);
      box(light,s*.426,.616,.418,.28,.052,.022);
      box(black,s*.45,.163,.12,.65,.296,.94,.09);
    }
  }else if(kind==='chair'){
    drum(carbon,0,.095,0,.95,.15,'y',.83);
    hoop(light,0,.086,0,.934,.03,'y');
    drum(steel,0,.5,0,.185,.79);
    box(shell,0,.934,0,2,.289,1.79,.14);
    box(carbon,0,1.146,.12,1.77,.317,1.611,.147);
    box(shell,0,1.945,-.861,1.91,2.13,.32,.15,-.239);
    for(let i=0;i<5;i++)box(carbon,0,1.463+.322*i,-.47-.08*i,1.69,.303,.32,.13,-.239);
    for(const s of sides){
      box(shell,s*.989,1.32,.032,.179,.81,1.55,.085);
      box(light,s*1.083,1.601,.032,.021,.043,1.31);
    }
  }else if(kind==='drone'){
    box(shell,0,0,0,1.45,.541,1.8,.24);
    box(carbon,0,-.4,0,1.27,.43,1.32,.08);
    for(const s of sides){
      box(trim,s*.397,-.41,0,.126,.47,1.346);
      for(const j of sides){
        strut(steel,[0,0,0],[s*1.33,.13,j*1.1],.105);
        hoop(carbon,s*1.33,.22,j*1.1,.694,.073,'y');
        hoop(light,s*1.33,.26,j*1.1,.733,.017,'y');
        drum(black,s*1.33,.19,j*1.1,.153,.31);
        for(const a of [.7,2.27])box(steel,1.33*s,.26,1.1*j,1.267,.048,.11,.02,0,a);
      }
    }
    box(light,0,0,.914,.78,.077,.05);
  }else if(kind==='lounge'){
    box(carbon,0,0,0,4,.27,3,.07);
    for(let j=0;j<5;j++)box(steel,0,.148,j*.578-1.16,3.92,.042,.559,0);
    box(glass,0,1.24,-1.39,3.98,2.36,.101);
    for(let j=-3;j<=3;j++){
      const h=1.05+.54*Math.cos(j*2);
      box(carbon,j*.55,h/2+.14,-1.28,.513,h,.093);
      for(let i=0;i<5;i++)box(light,j*.55,h-.116*i,-1.217,.35,.035,.016,0);
    }
    for(const s of sides)box(shell,s*1.933,1.3,-.05,.095,2.42,2.9);
    box(carbon,0,2.52,-.56,4.22,.18,2);
    box(light,0,2.47,.45,4.07,.04,.035);
    box(shell,0,.67,-.77,3.3,.99,.31,.13);
    box(shell,0,.413,-.513,3.31,.46,.922,.14);
    for(const s of sides){
      box(carbon,s*1.74,1.26,-.07,.19,2.47,2.75);
      for(let i=0;i<6;i++)box(light,s*1.63,1.28,i*.38-1.08,.047,2.18,.043);
      box(glass,.805*s,.928,-.617,1.5,.48,.21,.092);
      box(shell,1.47*s,.67,-.371,.26,.4,1.15,.119);
      box(light,s*1.927,1.229,1.414,.049,2.43,.058);
      drum(carbon,1.32*s,2.18,-.12,.027,.67);
      ball(light,1.32*s,1.86,-.12,.161,.161,.161);
    }
    box(carbon,0,.526,.086,2.65,.155,.18);
    box(light,0,.374,.039,2.65,.05,.127);
    drum(black,0,.38,.652,.63,.427);
    hoop(light,0,.59,.652,.611,.03,'y');
  }else{
    box(carbon,0,0,0,1.85,.91,.643,.12);
    box(shell,-.61,.16,0,1.7,.67,.777,.113);
    box(black,-.54,-.72,0,.504,1.26,.474,.08,0,0,-.304);
    drum(steel,1.348,.15,0,.374,1.53,'x');
    for(let j=0;j<6;j++)hoop(j%2?light:black,.935+.178*j,.15,0,.383,.061,'x');
    drum(black,2.119,.15,0,.446,.338,'x');
    drum(light,2.3,.15,0,.3,.035,'x');
    for(const s of sides)box(light,-.61,.151,s*.39,1.315,.072,.03);
    box(trim,-1.409,.15,0,.221,.739,.824);
  }
  const bounds=new T.Box3().setFromObject(group);
  group.position.sub(bounds.getCenter(new T.Vector3()));
  return {group,palette,cache};
}
