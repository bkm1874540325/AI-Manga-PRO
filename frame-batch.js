(function frameBatch(){
"use strict";
const MB=1024*1024, MAX_ARCHIVE=250*MB, MAX_TOTAL=220*MB, MAX_IMAGE=25*MB, MAX_COUNT=200;
const types={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp"};
function nameOf(path){return String(path).split(/[\\/]/).pop()}
function identify(path){const name=nameOf(path),m=/^(EP\d{2,4}-\d{1,4}[A-Z]?)[_-](start|end|首帧|尾帧)\.(png|jpe?g|webp)$/i.exec(name);if(!m)return null;const no=m[1].toUpperCase(),field=/^(start|首帧)$/i.test(m[2])?"first":"last";return {name,no,field,kind:field==="first"?"首帧":"尾帧",ext:m[3].toLowerCase(),key:no+"|"+field}}
function tableCRC(){return Uint32Array.from({length:256},(_,i)=>{let c=i;for(let n=0;n<8;n++)c=(c&1)?0xedb88320^(c>>>1):c>>>1;return c>>>0})}
const CRC=tableCRC();
function crc32(bytes){let c=0xffffffff;for(const b of bytes)c=CRC[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0}
function signature(bytes,ext){return ext==="png"?bytes.length>=24&&[137,80,78,71,13,10,26,10].every((v,i)=>bytes[i]===v)&&[73,72,68,82].every((v,i)=>bytes[i+12]===v):ext==="webp"?bytes.length>=16&&String.fromCharCode(...bytes.slice(0,4))==="RIFF"&&String.fromCharCode(...bytes.slice(8,12))==="WEBP":bytes.length>=4&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255&&bytes[bytes.length-2]===255&&bytes[bytes.length-1]===217}
function checkSize(n){if(!Number.isSafeInteger(n)||n<=0||n>MAX_IMAGE)throw Error("单张图片必须大于0且不超过25MB")}
function assert(ok,msg){if(!ok)throw Error(msg)}
async function bytesOf(blob){return new Uint8Array(await blob.arrayBuffer())}
async function inflate(blob,size){
let stream;try{stream=blob.stream().pipeThrough(new DecompressionStream("deflate-raw"))}catch{throw Error("此浏览器不支持压缩 ZIP 解码。请在 iPhone 文件 App 解压，再选择多张图片导入。")}
const reader=stream.getReader(),chunks=[];let total=0;
try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>size||total>MAX_IMAGE)throw Error("ZIP 解压大小超限");chunks.push(value)}}finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
assert(total===size,"ZIP 解压长度不一致");const out=new Uint8Array(total);let pos=0;for(const c of chunks){out.set(c,pos);pos+=c.length}return out
}
function parseDirectory(bytes,number,offset,archiveSize){const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),list=[];let pos=0,total=0;
const dec=new TextDecoder("utf-8");
for(let i=0;i<number;i++){
assert(pos+46<=bytes.length&&dv.getUint32(pos,true)===0x02014b50,"ZIP 中央目录损坏");
const flags=dv.getUint16(pos+8,true),method=dv.getUint16(pos+10,true),crc=dv.getUint32(pos+16,true),compressed=dv.getUint32(pos+20,true),size=dv.getUint32(pos+24,true),n=dv.getUint16(pos+28,true),x=dv.getUint16(pos+30,true),c=dv.getUint16(pos+32,true),disk=dv.getUint16(pos+34,true),local=dv.getUint32(pos+42,true);
const end=pos+46+n+x+c;assert(end<=bytes.length,"ZIP 目录超出范围");const raw=dec.decode(bytes.subarray(pos+46,pos+46+n));pos=end;
if(raw.startsWith("__MACOSX/")||nameOf(raw).startsWith("._")||raw.endsWith("/"))continue;
const id=identify(raw);if(!id){list.push({ignored:true,name:nameOf(raw)});continue}
assert(!disk&&!(flags&0x2041)&&(method===0||method===8)&&compressed!==0xffffffff&&size!==0xffffffff&&local!==0xffffffff,"不支持加密、分卷或 ZIP64 图片");
checkSize(size);assert(compressed>0&&compressed<=MAX_IMAGE+65536&&local+30<=offset&&offset<=archiveSize,"ZIP 图片范围不合法");assert(method!==0||size===compressed,"无压缩 ZIP 长度不一致");total+=size;assert(total<=MAX_TOTAL,"图片合计超过220MB，请分批导入");
list.push({...id,flags,method,crc,compressed,size,local,raw});
}
assert(pos===bytes.length,"ZIP 中央目录长度不一致");return list
}
async function zipEntries(file,progress=()=>{}){
assert(file.size>=22&&file.size<=MAX_ARCHIVE,"ZIP 必须在250MB以内");
const tailStart=Math.max(0,file.size-65557),tail=await bytesOf(file.slice(tailStart)),d=new DataView(tail.buffer,tail.byteOffset,tail.byteLength);let end=-1;
for(let p=tail.length-22;p>=0;p--){if(d.getUint32(p,true)===0x06054b50&&p+22+d.getUint16(p+20,true)===tail.length){end=p;break}}
assert(end>=0,"不是完整 ZIP 文件");const n=d.getUint16(end+10,true),length=d.getUint32(end+12,true),offset=d.getUint32(end+16,true);
assert(d.getUint16(end+4,true)===0&&d.getUint16(end+6,true)===0&&d.getUint16(end+8,true)===n&&n<=MAX_COUNT&&n>0&&length<=2*MB&&offset+length===tailStart+end,"不支持分卷、ZIP64或超过200个条目的ZIP");
const entries=parseDirectory(await bytesOf(file.slice(offset,offset+length)),n,offset,file.size),results=[],ignored=[];
for(const e of entries){
if(e.ignored){ignored.push(e.name);continue}
const h=await bytesOf(file.slice(e.local,e.local+30));assert(h.length===30,"ZIP 本地头损坏");const v=new DataView(h.buffer);assert(v.getUint32(0,true)===0x04034b50&&v.getUint16(6,true)===e.flags&&v.getUint16(8,true)===e.method,"ZIP 本地头不匹配");
const nameLen=v.getUint16(26,true),extraLen=v.getUint16(28,true),start=e.local+30+nameLen+extraLen;assert(start+e.compressed<=offset,"ZIP 数据范围错误");const localName=new TextDecoder().decode(await bytesOf(file.slice(e.local+30,e.local+30+nameLen)));assert(localName===e.raw,"ZIP 本地文件名与目录不一致");
const chunk=file.slice(start,start+e.compressed,types[e.ext]);const bytes=e.method===0?await bytesOf(chunk):await inflate(chunk,e.size);
assert(bytes.length===e.size&&crc32(bytes)===e.crc,"ZIP 校验失败："+e.name);assert(signature(bytes,e.ext),"图片格式与文件名不一致："+e.name);
results.push({...e,blob:e.method===0?chunk:new Blob([bytes],{type:types[e.ext]})});progress(results.length,entries.length);
}
return {results,ignored}
}
async function scan(files,progress=()=>{}){
assert(files.length>0&&files.length<=MAX_COUNT,"请选择1–200个文件");const results=[],ignored=[];let total=0;
for(const file of files){
if(/\.zip$/i.test(file.name)){const z=await zipEntries(file,(i,n)=>progress("正在校验 ZIP "+i+"/"+n));for(const r of z.results){total+=r.blob.size;assert(total<=MAX_TOTAL,"图片合计超过220MB，请分批导入");results.push(r)}ignored.push(...z.ignored)}
else{const id=identify(file.name);if(!id){ignored.push(file.name);continue}checkSize(file.size);total+=file.size;assert(total<=MAX_TOTAL,"图片合计超过220MB，请分批导入");const b=await bytesOf(file);assert(signature(b,id.ext),"图片格式与文件名不一致："+file.name);results.push({...id,blob:file.slice(0,file.size,types[id.ext]),crc:crc32(b)})}
assert(results.length<=MAX_COUNT,"最多200张图片");progress("已校验 "+results.length+" 张图片");
}
return {results,ignored}
}
function plan(items,records,project,uid,now=Date.now()){
const rows=[],writes=[],changed=new Map(),used=new Map(),assets=records.filter(r=>r.project===project&&r.type==="asset"),shots=records.filter(r=>r.project===project&&r.type==="shot");
for(const e of items)used.set(e.key,(used.get(e.key)||0)+1);
for(const e of items){
const row={name:e.name,no:e.no,kind:e.kind,status:"",action:"skip"};rows.push(row);
if(used.get(e.key)>1){row.status="同一镜号和帧类型有多个文件，全部跳过";continue}
const matches=shots.filter(s=>String(s.no).toUpperCase()===e.no);
if(matches.length!==1){row.status=matches.length?"镜号重复，未关联":"当前项目没有此镜号";continue}
const s=changed.get(matches[0].id)||matches[0];if(s[e.field]){row.status="已有首尾帧关联，保留原图";continue}
const name=e.no+"-"+e.kind;const same=assets.filter(a=>a.kind===e.kind&&(a.name===name||identify(a.filename||"")?.key===e.key));
let a;
if(same.length){const exact=same.filter(a=>a.batchCRC===e.crc&&a.blob?.size===e.blob.size);if(same.length!==1||exact.length!==1){row.status="已有同名素材，未覆盖；请手动选择";continue}a=exact[0];row.status="复用已导入素材";row.action="reuse"}
else{a={id:uid(),project,type:"asset",kind:e.kind,name,filename:e.name,blob:e.blob,batchCRC:e.crc,updated:now};writes.push(a);assets.push(a);row.status="新增并关联";row.action="add"}
changed.set(s.id,{...s,[e.field]:a.id,review:false,updated:now});
}
writes.push(...changed.values());return {rows,writes,changed:[...changed.keys()],added:rows.filter(r=>r.action==="add").length,reused:rows.filter(r=>r.action==="reuse").length}
}
globalThis.FrameBatch441={identify,crc32,signature,parseDirectory,zipEntries,scan,plan,MAX_TOTAL};
})();
