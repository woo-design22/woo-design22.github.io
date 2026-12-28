/* A single validated, indexed mesh supplies both print formats. Y-up, mm
   inside the editor, Z-up mm for printers and Y-up metres for glTF. */
'use strict';
const Output=(()=>{
 const utf8=s=>new TextEncoder().encode(s),pad=n=>(n+3)&~3;
 function check(mesh){
  const {info,tri,points}=mesh,n=info.vertices;
  const size=2**Math.ceil(Math.log2(info.triangles*2.36));
  const table=new Float64Array(size),flags=new Uint8Array(size),parent=new Uint32Array(n);
  for(let i=0;i<n;i++)parent[i]=i;
  function root(i){while(i!==parent[i]){parent[i]=parent[parent[i]];i=parent[i]}return i}
  let edges=0,components=n;
  if(!Number.isFinite(info.volume)||info.volume<=0||!n)throw Error('부피가 양수인 입체가 필요합니다.');
  for(let i=0;i<tri.length;i+=3){
   for(let j=0;j<3;j++){
    const a=tri[i+j],b=tri[i+(j+1)%3];
    if(a===b||a>=n||b>=n)throw Error('면의 꼭짓점을 확인할 수 없습니다.');
    const l=Math.min(a,b),r=Math.max(a,b),key=l*n+r;
    let id=(Math.imul(l,73856093)^Math.imul(r,19349663))&(size-1);
    while(table[id]&&table[id]!==key)id=(id+1)&(size-1);
    if(!table[id]){table[id]=key;edges++}
    const dir=a<b?1:2;
    if(flags[id]&dir)throw Error('서로 겹친 모서리가 있습니다. 배경 편집에서 경계를 정리해 주세요.');
    flags[id]|=dir;
    const u=root(a),v=root(b);if(u!==v){parent[v]=u;components--}
   }
  }
  if(edges*2!==tri.length)throw Error('열린 모서리가 있습니다. 연결 설정을 바꾸거나 배경을 다듬어 주세요.');
  if(components!==1)throw Error('분리된 부분이 있습니다. 받침대를 끄거나 가까운 부분을 연결하세요.');
  return {edges,closed:true,components}
 }
 function stl(mesh){
  const {points:v,tri:t,info}=mesh;
  const out=new ArrayBuffer(84+50*info.triangles),d=new DataView(out);
  new Uint8Array(out).set(utf8('GYEOL   /   Character   /   '+info.dimensions[1]+' mm   /   +Z up'));
  d.setUint32(80,info.triangles,true);
  let j=84;
  function vector(x,y,z){
   d.setFloat32(j,x,true);d.setFloat32(j+4,-z,true);d.setFloat32(j+8,y,true);j+=12
  }
  for(let i=0;i<t.length;i+=3){
   const a=t[i]*3,b=t[i+1]*3,c=t[i+2]*3;
   const px=v[b]-v[a],py=v[b+1]-v[a+1],pz=v[b+2]-v[a+2],qx=v[c]-v[a],qy=v[c+1]-v[a+1],qz=v[c+2]-v[a+2];
   const nx=py*qz-pz*qy,ny=pz*qx-px*qz,nz=px*qy-py*qx,s=1/Math.hypot(nx,ny,nz);
   vector(nx*s,ny*s,nz*s);
   for(const k of [a,b,c])vector(v[k],v[k+1],v[k+2]);j+=2
  }
  return new Blob([out],{type:'model/stl'})
 }
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n';
 function threeMF(mesh,color){
  const {points:v,tri:t,colors:rgb,info}=mesh;
  // Write sizes and checksums into the local ZIP headers. Several strict OPC
  // readers cannot use unknown sizes followed by streaming data descriptors.
  const files=[],chunks=[],directory=[];
  function entry(name,level){
   const f=new fflate.ZipDeflate(name,{level}),record={name:utf8(name),f,parts:[],size:0};
   f.ondata=(error,bytes)=>{if(error)throw error;record.parts.push(bytes);record.size+=bytes.length};
   files.push(record);return f
  }
  function record(path,data){
   entry(path,2).push(utf8(data),true)
  }
  record('[Content_Types].xml',xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>');
  record('_rels/.rels',xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>');
  const f=entry('3D/3dmodel.model',3);
  let pending='';
  const flush=(end=false)=>{f.push(utf8(pending),end);pending=''};
  const add=chunk=>{pending+=chunk;if(pending.length>196608)flush()};
  add(xml+'<model xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" '+(color?'xmlns:m="http://schemas.microsoft.com/3dmanufacturing/material/2015/02" ':'')+'unit="millimeter" xml:lang="ko-KR">\n<metadata name="Title">GYEOL Character</metadata><resources>\n');
  const palette=new Map(),ids=new Uint32Array(info.vertices);
  if(color){
   add('<m:colorgroup id="2">');
   for(let i=0;i<info.vertices;i++){
    const r=rgb[i*3]>>3,g=rgb[i*3+1]>>3,b=rgb[i*3+2]>>3,k=r*1024+g*32+b;
    if(!palette.has(k)){
     palette.set(k,palette.size);
     const value=[r,g,b].map(x=>Math.round(x*255/31).toString(16).padStart(2,'0')).join('').toUpperCase();
     add('<m:color color="#'+value+'"/>')
    }
    ids[i]=palette.get(k)
   }
   add('</m:colorgroup>\n')
  }
  add('<object id="1" type="model" name="GYEOL Character"'+(color?' pid="2" pindex="0"':'')+'><mesh><vertices>\n');
  for(let i=0;i<v.length;i+=3)add('<vertex x="'+v[i].toFixed(6)+'" y="'+(-v[i+2]).toFixed(6)+'" z="'+v[i+1].toFixed(6)+'"/>\n');
  add('</vertices><triangles>\n');
  for(let i=0;i<t.length;i+=3){
   const a=t[i],b=t[i+1],c=t[i+2];
   add('<triangle v1="'+a+'" v2="'+b+'" v3="'+c+'"'+(color?' pid="2" p1="'+ids[a]+'" p2="'+ids[b]+'" p3="'+ids[c]+'"':'')+'/>\n')
  }
  add('</triangles></mesh></object></resources><build><item objectid="1"/></build></model>');
  flush(true);
  let offset=0,dirLength=0;
  for(const {name,f,parts,size} of files){
   const head=new Uint8Array(30+name.length),dir=new Uint8Array(46+name.length);
   const l=new DataView(head.buffer),d=new DataView(dir.buffer);
   l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(8,8,true);
   l.setUint16(12,0x5a21,true);l.setUint32(14,f.crc>>>0,true);
   l.setUint32(18,size,true);l.setUint32(22,f.size,true);l.setUint16(26,name.length,true);head.set(name,30);
   d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);dir.set(head.subarray(4,30),6);
   d.setUint32(42,offset,true);dir.set(name,46);
   chunks.push(head,...parts);directory.push(dir);
   offset+=head.length+size;dirLength+=dir.length
  }
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
  end.setUint32(12,dirLength,true);end.setUint32(16,offset,true);
  chunks.push(...directory,end.buffer);
  return new Blob(chunks,{type:'model/3mf'})
 }
 function glb(m,png){
  const {positions:v,norms,coords,indices}=m,P=new Float32Array(v.length);
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<v.length;i++){
   const c=i%3;
   P[i]=v[i]*.001;min[c]=Math.min(min[c],P[i]);max[c]=Math.max(max[c],P[i]);
  }
  const buffers=[P,norms,coords,indices,png],binParts=[],bufferViews=[];
  let length=0;
  for(let i=0;i<buffers.length;i++){
   const b=buffers[i],view={buffer:0,byteOffset:length,byteLength:b.byteLength};
   if(i<4)view.target=i===3?34963:34962;
   bufferViews.push(view);binParts.push(b);
   if(b.byteLength&3)binParts.push(new Uint8Array(pad(b.byteLength)-b.byteLength));
   length+=pad(b.byteLength)
  }
  const json={
   asset:{version:'2.0',generator:'GYEOL Character Studio'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:'Character'}],
   meshes:[{name:'GYEOL Character',primitives:[{attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3,material:0}]}],
   accessors:[{bufferView:0,componentType:5126,count:P.length/3,type:'VEC3',min,max},{bufferView:1,componentType:5126,count:P.length/3,type:'VEC3'},
    {bufferView:2,componentType:5126,count:P.length/3,type:'VEC2'},{bufferView:3,componentType:5125,count:indices.length,type:'SCALAR'}],
   images:[{bufferView:4,mimeType:'image/png'}],textures:[{source:0,sampler:0}],samplers:[{magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071}],
   materials:[{name:'Character colours',pbrMetallicRoughness:{baseColorTexture:{index:0},metallicFactor:0,roughnessFactor:.84}}],
   bufferViews,buffers:[{byteLength:length}]
  };
  const data=utf8(JSON.stringify(json)),jl=pad(data.length),fullLength=28+jl+length;
  return new Blob([new Uint32Array([0x46546c67,2,fullLength,jl,0x4e4f534a]),data,new Uint8Array(jl-data.length).fill(32),new Uint32Array([length,0x004e4942]),...binParts],{type:'model/gltf-binary'})
 }
 return {check,stl,threeMF,glb}
})();
