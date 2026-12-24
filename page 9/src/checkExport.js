import {Box3,Vector3} from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';

function inspect(root){
  let meshes=0,triangles=0;
  const surfaces=[];
  root.traverse(node=>{
    if(!node.isMesh)return;
    const {geometry,material}=node;
    if(!geometry.attributes.position?.count || !material?.color)throw Error('Missing geometry or material');
    meshes++;
    triangles+=(geometry.index??geometry.attributes.position).count/3;
    surfaces.push([material.color.getHex(),material.metalness,material.roughness].join('/'));
  });
  const size=new Box3().setFromObject(root).getSize(new Vector3());
  if(!meshes || !Number.isInteger(triangles) || triangles<=0 || !Number.isFinite(size.length()) || size.length()===0)
    throw Error('Invalid mesh');
  return {meshes,triangles,size,surfaces:surfaces.sort().join(',')};
}

export async function checkedGLB(model){
  const {GLTFExporter}=await import('three/examples/jsm/exporters/GLTFExporter.js');
  const expected=inspect(model);
  const data=await new GLTFExporter().parseAsync(model,{binary:true});
  const {scene}=await new GLTFLoader().parseAsync(data,'');
  try{
    const actual=inspect(scene);
    if(expected.meshes!==actual.meshes || expected.triangles!==actual.triangles ||
       expected.surfaces!==actual.surfaces || expected.size.distanceTo(actual.size)>expected.size.length()*1e-4)
      throw Error('Export mismatch');
    return data;
  }finally{
    scene.traverse(node=>{if(node.isMesh){node.geometry.dispose();node.material.dispose()}});
  }
}
