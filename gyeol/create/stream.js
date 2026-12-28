'use strict';
/* Keep a welded physical surface. Split UVs only at texture chart boundaries. */
function renderData(mesh){
 const {points,tri,uv,normals,faces,shadow}=mesh;
 const n=points.length/3;
 const lookup=new Int32Array(n*(mesh.sideU?5:3)).fill(-1),indices=new Uint32Array(tri.length);
 let count=0;
 for(let i=0;i<indices.length;i++){
  const k=tri[i]+faces[i/3|0]*n;
  if(lookup[k]<0)lookup[k]=count++;
  indices[i]=lookup[k]
 }
 const positions=new Float32Array(count*3),norms=new Float32Array(count*3),coords=new Float32Array(count*2),occlusion=new Uint8Array(count);
 for(let k=0;k<lookup.length;k++){
  const v=lookup[k];if(v<0)continue;
  const id=k%n,layer=k/n|0;
  for(let c=0;c<3;c++){
   positions[3*v+c]=points[3*id+c];norms[3*v+c]=layer===2?(c===1?-1:0):normals[3*id+c]
  }
  coords[v*2]=(layer>2?mesh.sideU[id]:uv[2*id])*.5+((layer===1||layer===4)?.5:0);
  coords[v*2+1]=(uv[2*id+1]+(layer>2?1:0))*(mesh.sideU?.5:1);occlusion[v]=shadow[id]
 }
 return {positions,norms,coords,indices,occlusion}
}
