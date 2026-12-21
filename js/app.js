var ye={pin:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",right:"m9 5 7 7-7 7",left:"m15 5-7 7 7 7",up:"m6 15 6-6 6 6",down:"m6 9 6 6 6-6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",close:"m6 6 12 12M6 18 18 6",building:"M2 21h20M4 21V6l9-3v18m0-13 7 2v11M8 8v1m0 3v1m0 3v1m8.5-4v1m0 3v1",section:"M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",plan:"M3 4h18v16H3zM9 4v6H3m12-6v11m0-3h6M9 15v5",sphere:"M4.4 8.7a8.5 8.5 0 0 1 15.3-.1M19.5 16a8.5 8.5 0 0 1-15 0M7 10c-3 .5-5 1.5-5 2.5C2 14.4 6.5 16 12 16c5.6 0 10-1.6 10-3.5 0-1.3-2.2-2.3-5.6-3M9 7l2.6 2.4L9 12m2.6-2.6-5 .5",door:"M3 21h18M5 21V4h13v17m-11 0 6-3V2L5 4m5 8v1",skip:"m5 5 10 7-10 7V5Zm14 0v14",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5",expand:"M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6",shrink:"M9 3v6H3m18 0h-6V3M9 21v-6H3m12 6v-6h6",info:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM11 11h1v6m-1 0h3M12 7v.6",target:"M19.5 12a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M12 2v4m0 12v4M2 12h4m12 0h4m-9 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",moon:"M21 14.3A9.2 9.2 0 0 1 9.7 3a9.3 9.3 0 1 0 11.3 11.3Z",show:"M2 12c2.7-5 6.2-7 10-7s7.3 2 10 7c-2.7 5-6.2 7-10 7S4.7 17 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0",hide:"m3 3 18 18M10 5h2c3.8 0 7.3 2 10 7a16 16 0 0 1-3 4m-3 2.2q-2 .8-4 .8c-3.8 0-7.3-2-10-7a17 17 0 0 1 3.5-4.7M10 10a3 3 0 0 0 4 4",north:"m12 2 8 19-8-4-8 4 8-19Zm0 0v15",drag:"M2 12h20m-4-4 4 4-4 4M6 8l-4 4 4 4",go:"M3 12h17m-7-7 7 7-7 7",tick:"m4 13 5 5 11-12",play:"M7 4v16l12-8Z",back:"M21 12H4m7 7-7-7 7-7"},l=a=>document.getElementById(a),z=Math.PI/180,x=(a,t,e)=>Math.max(t,Math.min(e,a)),I=a=>(a%360+360)%360,M=a=>I(a+180)-180,U=matchMedia("(prefers-reduced-motion: reduce)"),j=matchMedia("(max-width: 760px)"),A=a=>String(a).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),_=a=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+ye[a]+'"/></svg>',Gt=document.documentElement.dataset.media,S=a=>Gt?a+"?v="+Gt:a,dt=async(a,t=fetch(a))=>{let e=await t;if(!e?.ok)throw Error("Missing "+a);return e.json()};function rt(a){if(a)try{navigator.serviceWorker?.controller?.postMessage({action:"evict",images:[a]})}catch{}}var q=async(a,t="auto",e)=>{let i=new Image;i.decoding="async",i.fetchPriority=t;let s=()=>i.removeAttribute("src");if(e?.aborted)throw new DOMException("Cancelled","AbortError");e?.addEventListener("abort",s,{once:!0});try{return i.src=S(a),await i.decode(),i}catch(r){throw e?.aborted||rt(i.src),r}finally{e?.removeEventListener("abort",s)}};async function $(a,t,e){if(!window.createImageBitmap)return q(a,t,e);let i=await fetch(S(a),{mode:"same-origin",headers:{Accept:"image/webp"},priority:t,signal:e});if(!i.ok)throw Error("Missing "+a);let s=await i.blob();if(e.aborted)throw new DOMException("Cancelled","AbortError");try{return await createImageBitmap(s)}catch(r){if(e.aborted)throw r;return q(a,t,e)}}function G(a,t,e){let i=a.createProgram();for(let[o,h]of[[a.VERTEX_SHADER,t],[a.FRAGMENT_SHADER,e]]){let n=a.createShader(o);if(a.shaderSource(n,`#version 300 es
`+h),a.compileShader(n),!a.getShaderParameter(n,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(n));a.attachShader(i,n),a.deleteShader(n)}if(a.linkProgram(i),!a.getProgramParameter(i,a.LINK_STATUS))throw Error(a.getProgramInfoLog(i));let s=new Map;return{program:i,at:o=>(s.has(o)||s.set(o,a.getUniformLocation(i,o)),s.get(o))}}function O(a,t,e=!1,i=!1){let s=a.createTexture();return a.bindTexture(a.TEXTURE_2D,s),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,e?a.REPEAT:a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,i?a.R8:a.RGBA,i?a.RED:a.RGBA,a.UNSIGNED_BYTE,t),s}var Q=`
out vec2 uv;
void main() {
  vec2 pos = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(pos, 0., 1.);
  uv = .5 + .5 * vec2(pos.x, -pos.y);
}`;function J(a,t=2560,e=43e5){let i=Math.max(1,a.clientWidth),s=Math.max(1,a.clientHeight),r=Math.min(devicePixelRatio||1,t/i,Math.sqrt(e/(i*s))),o=Math.round(i*r),h=Math.round(s*r);return a.width!==o&&(a.width=o),a.height!==h&&(a.height=h),[o,h]}var ft=class{constructor(t){this.done=t,this.canvas=l("movie"),this.video=l("arrival"),this.video.addEventListener("ended",()=>this.finish()),this.video.addEventListener("error",()=>this.finish()),this.video.addEventListener("playing",()=>{this.active&&this.video.classList.add("playing")}),this.frames=[],this.token=0}async start(){this.stop(!0);let t=this.token;if(this.active=!0,this.control=new AbortController,l("scene").classList.add("film"),l("skip").hidden=!1,l("entrance-poster").src=S("./arrival.webp"),l("entrance-poster").hidden=!1,this.limit=setTimeout(()=>this.finish(),16e3),this.canvas.dataset.time="0","VideoDecoder"in window&&"EncodedVideoChunk"in window)try{if(this.index??(this.index=await dt(S("./arrival.json"))),this.token!==t)return;let{codec:e,width:i,height:s,description:r}=this.index,o={codec:e,codedWidth:i,codedHeight:s,description:new Uint8Array(r),hardwareAcceleration:"prefer-software"},h=await VideoDecoder.isConfigSupported(o);if(this.token!==t)return;if(h.supported){this.decode(o,t).catch(()=>{t===this.token&&this.finish()});return}}catch{if(this.token!==t)return}this.video.hidden=!1,this.video.getAttribute("src")||(this.video.src=S("./arrival.mp4")),this.video.muted=!0,this.video.currentTime=0,this.video.play().catch(()=>{t===this.token&&this.finish()})}async decode(t,e){let{chunks:i,size:s,width:r,height:o}=this.index,h=this.canvas;h.width=r,h.height=o;let n=h.getContext("2d",{alpha:!1,willReadFrequently:!0}),c=n.createImageData(r,o),d={format:"RGBA"},f=!0,p=this.decoder=new VideoDecoder({output:y=>{this.token===e?this.frames.push(y):y.close()},error:()=>{e===this.token&&this.finish()}});p.configure(t);let u=await fetch(S("./arrival.mp4"),{signal:this.control.signal,priority:"high"});if(!u.ok)throw Error("Film unavailable");let g=u.body.getReader(),v=new Uint8Array(s),b=0,w=0,E=0,F,k=0,D=async y=>{if(this.token!==e)return;for(;w-E<10&&w<i.length;){let[R,L,H,lt]=i[w];if(R+L>b)break;p.decode(new EncodedVideoChunk({type:lt?"key":"delta",timestamp:H,data:v.subarray(R,R+L)})),++w===i.length&&p.flush().catch(()=>{})}let T=this.frames;if(F==null&&T.length>=2&&(F=k=y,h.hidden=!1,h.classList.add("playing")),F!=null){!T.length&&E<i.length&&(F+=y-k),k=y;let R=(y-F)*1e3;for(;T.length&&T[0].timestamp<=R;){let L=T.shift();try{if(!T.length||T[0].timestamp>R){if(f){try{f=L.allocationSize(d)===c.data.byteLength,f&&await L.copyTo(c.data,d)}catch{f=!1}if(e!==this.token)return}f?n.putImageData(c,0,0):n.drawImage(L,0,0),h.dataset.time=(L.timestamp/1e6).toFixed(3)}}finally{L.close()}E++}if(E===i.length&&R>=this.index.duration*1e6)return this.finish()}this.animation=requestAnimationFrame(m)},m=y=>D(y).catch(()=>{e===this.token&&this.finish()});for(this.animation=requestAnimationFrame(m);e===this.token;){let{value:y,done:T}=await g.read();if(T)break;v.set(y,b),b+=y.length}if(e===this.token&&b!==s)throw Error("Incomplete clip")}finish(){this.active&&(this.stop(),this.done())}stop(t=!1){this.token++,this.active=!1,clearTimeout(this.limit),clearTimeout(this.fade),cancelAnimationFrame(this.animation),this.control?.abort(),this.decoder&&this.decoder.state!=="closed"&&this.decoder.close();for(let i of this.frames)i.close();this.frames.length=0,this.video.pause(),l("skip").hidden=!0,l("scene").classList.remove("film"),l("entrance-poster").hidden=!0;for(let i of[this.video,this.canvas])i.classList.remove("playing");let e=()=>{this.video.hidden=!0,this.canvas.hidden=!0,this.canvas.width=1};t||U.matches?e():this.fade=setTimeout(e,370)}};function ut(a,t){let e=new Map,i,s,r,o,h,n,c,d,f,p,u=()=>performance.now(),g=(m,y)=>Math.hypot(y.x-m.x,y.y-m.y),v=([m,y])=>y?{x:(m.x+y.x)/2,y:(m.y+y.y)/2}:m,b=m=>({x:m.clientX,y:m.clientY}),w=()=>{let m=Array.from(e.values());i=v(m),o=m[1]?Math.max(g(...m),8):0,c=u(),h=n=0};function E(m=!1){cancelAnimationFrame(f),clearTimeout(p),f=0,m||t.moving?.(!1)}function F(m){let y=Math.min(38,Math.max(0,m-c)),T=Math.exp(-y/76);c=m,t.pan(h*76*(1-T),n*76*(1-T)),h*=T,n*=T,Math.hypot(h,n)<.027?E():f=requestAnimationFrame(F)}a.addEventListener("pointerdown",m=>{m.button!==0||e.size>=2||t.ignore?.(m.target)||(E(!0),e.size?(d=!0,t.moving?.(!0)):(s=b(m),r=m.target,d=!1,t.start?.()),e.set(m.pointerId,b(m)),a.setPointerCapture(m.pointerId),w())}),a.addEventListener("pointermove",m=>{if(!e.has(m.pointerId))return;let y=d?i:s,T=o,R=u(),L=x(R-c,3,80);e.set(m.pointerId,b(m));let H=Array.from(e.values());if(i=v(H),!d){if(g(i,s)<(m.pointerType==="touch"?6:3))return;t.moving?.(!0),d=!0}let lt=i.x-y.x,Bt=i.y-y.y;if(t.pan(lt,Bt,H.length===2),H.length===2)o=Math.max(8,g(...H)),t.zoom(o/T,i),h=n=0;else{let qt=1-Math.exp(-L/30),ct=x(a.clientWidth/435,.78,1.45);h=x(h+(lt/L-h)*qt,-ct,ct),n=x(n+(Bt/L-n)*qt,-ct,ct)}c=R});function k(m){if(e.delete(m.pointerId)){if(e.size)return w();if(m.type==="pointerup"&&!d&&t.tap?.(b(m),r),r=null,m.type!=="pointerup"||U.matches||u()-c>60||Math.hypot(h,n)<.08||!d)return E();c=u(),f=requestAnimationFrame(F)}}for(let m of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(m,k);a.addEventListener("wheel",m=>{if(m.preventDefault(),e.size)return;f&&E(!0),t.start?.(),t.moving?.(!0);let y=m.deltaMode===1?16:m.deltaMode===2?a.clientHeight:1;!m.ctrlKey&&Math.abs(m.deltaX)>Math.abs(m.deltaY)*1.35?t.pan(-m.deltaX*y,0):t.zoom(Math.exp(-x(m.deltaY*y*(m.ctrlKey?.008:.00165),-.35,.35)),b(m)),clearTimeout(p),p=setTimeout(E,135)},{passive:!1});let D=()=>{for(let m of e.keys())a.hasPointerCapture(m)&&a.releasePointerCapture(m);e.clear(),r=null,E()};return window.addEventListener("blur",D),document.addEventListener("visibilitychange",D),D}function W(a,t=!1){let e=0,i=!1,s=()=>{e=0;let r=i&&t;i=!1,a(),r&&!e&&(e=requestAnimationFrame(s))};return()=>{i=!0,e||(e=requestAnimationFrame(s))}}function X(){let a,t=()=>cancelAnimationFrame(a);return{stop:t,to:(i,s=260)=>{if(t(),U.matches)return i(1);let r=performance.now();function o(h){let n=x((h-r)/s,0,1);i(1-(1-n)**3),n<1&&(a=requestAnimationFrame(o))}a=requestAnimationFrame(o)}}}function Ct(){let a=X(),t=1;return{stop(){a.stop(),t=1},by(e,i){let s=t*e,r=1;t=s,a.to(o=>{let h=o===1?s:Math.pow(s,o);i(h/r),r=h,t=s/h},145)}}}var Ft=a=>a.toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),Ht=new Intl.Collator("en",{numeric:!0,sensitivity:"base"}),Ee=new Intl.NumberFormat("en-IN",{maximumFractionDigits:2}),Nt=(a,t)=>a+":"+a[1]+{"01":"07","02":"21","03":"31"}[t],Me=a=>S("./tiles/"+a.image+".webp"),Wt=a=>'<img loading="lazy" alt=""'+(a.mirror?' class="mirrored"':"")+' src="'+Me(a)+'">',N=a=>Ee.format(a.area)+" m²",C=a=>"#room/"+a.id,Tt=a=>"#section/"+a.id,Fe={"hotel-room":"bed bedroom suite hotel",toilet:"bath en suite restroom washroom",stair:"staircase stairs landing",shop:"retail store outlet shopping mall",lift:"elevator",cinema:"multiplex audi auditorium theatre theater screen movie",foyer:"entry gate entrance arrival",entrance:"entry arrival canopy",reception:"front desk check in reception","terrace-restaurant":"restaurant rooftop dining tables",pool:"rooftop water deck","food-court":"foodcourt dining",banquet:"hall wedding event",parking:"car garage basement",corridor:"passage walkway",lobby:"foyer hall",mezzanine:"shop retail gallery",ots:"open to sky"},Te={forecourt:[["GF:steps-03",-94,-5],["GF:entrance-01",-55,-4],["GF:ramp-01",-149,-9],["GF:ramp-02",-25,-9]],"steps-main":[["GF:corridor-01",-90,-1],["GF:foyer-01",154,-13],["GF:entrance-01",-32,-8]],"steps-north":[["GF:corridor-01",90,-9]],"steps-hotel":[["GF:reception-01",-90,0],["GF:entrance-01",5,-13],["GF:foyer-01",100,-12]],porch:[["GF:steps-02",-123,-10],["GF:foyer-01",114,-11],["GF:ramp-02",-4,-11]],reception:[["GF:steps-02",-110,-7],["F4:lobby-01",74,-5],["F5:lobby-01",99,-5]],atrium:[["GF:escalator-01",62,-19],["GF:shop-09",-115,-10],["GF:steps-01",0,-5],["GF:steps-03",180,-7],["GF:shop-18",117,-9],["GF:escalator-02",91,-19]],"upper-concourse":[["F1:shop-09",137,-10],["F1:escalator-01",-109,-12],["F1:shop-18",-141,-10],["F1:escalator-02",108,-12]],"cinema-01":[["F2:lobby-02",156,15],["F2:lobby-01",-156,15]],"cinema-02":[["F2:lobby-02",-97,-11],["F2:corridor-01",131,6]],"cinema-03":[["F2:lobby-02",180,3]],"cinema-passage":[["F2:lobby-02",0,-5],["F2:lobby-01",-97,-7],["F2:stair-03",96,-6]],multiplex:[["F2:cinema-01",0,-4],["F2:cinema-02",-44,-6],["F2:cinema-03",44,-6],["F2:lobby-01",-66,-12],["F2:corridor-01",67,-12]],"lobby-north":[["F2:corridor-01",0,-9],["F1:corridor-01",-87,-8],["F3:food-court-01",-55,-8]],"dining-corridor":[["F3:restaurant-01",-149,-7],["F3:banquet-01",148,-7],["F3:food-court-01",-112,-8],["F3:meeting-01",106,-8],["F3:stair-03",132,-26]],restaurant:[["F3:food-court-01",-33,-12],["F3:corridor-01",-14,-5]],pantry:[["F3:banquet-01",73,-3],["F3:food-court-01",-78,-2]],"food-court":[["F3:corridor-01",-176,-9],["F3:restaurant-01",9,-9]],banquet:[["F3:corridor-01",127,-4],["F3:services-01",84,-4]],meeting:[["F3:corridor-01",89,-6]],"terrace-banquet":[["F6:lawn-01",-103,-5],["F6:terrace-restaurant-01",105,-5]],lawn:[["F6:banquet-01",121,-5],["F6:terrace-restaurant-01",-68,-13]],pool:[["F6:terrace-restaurant-01",-157,-15],["F6:stair-02",132,-2]],terrace:[["F6:pool-01",158,-11],["F6:stair-03",102,-5],["F6:lawn-01",-157,-22],["F6:services-01",40,-5]],"service-passage":[["F6:terrace-restaurant-01",-138,-10],["F6:service-room-01",97,-10],["F6:service-room-02",124,-10]],"parking-b1":[["B1:ramp-04",-52,-6],["B1:ramp-03",-143,-21],["B1:ramp-01",137,-21]],"parking-b2":[["B2:ramp-01",-2,-13]],"bath-standard":[["bed",-150,-12]],"bath-417":[["bed",88,-10]],"bath-425":[["bed",-73,-12]],"bath-431":[["bed",78,-8]],"bath-432":[["bed",-87,-10]]},Xt={"shop-cinema":[179,-11],"service-small":[0,-10],"service-large":[0,-4],housekeeping:[0,-8],store:[82,-12]},ze={"stair-bottom":-96,"stair-basement":-96,"stair-basement-west":114,"stair-retail":100,"stair-retail-west":100,"stair-hotel":112,"stair-hotel-west":101},Ae=["GF:foyer-01","GF:ramp-01","B1:ramp-03","B1:parking-01"],ke=["B1:parking-01","B1:ramp-04","GF:ramp-02","GF:foyer-01"],Re=["B1:parking-01","B1:ramp-01","B1:ramp-02","B2:ramp-01","B2:parking-01"],Le={"B1:parking-01":["B1:ramp-03","B1:parking-01","B1:ramp-04","B1:ramp-01","B2:parking-01"],"B2:parking-01":["B1:parking-01","B2:ramp-01","B2:parking-01","B2:stair-02"]},jt={"stair-bottom":[-19,0],"stair-basement":[-19,0],"stair-basement-west":[0,-5],"stair-retail":[0,-5],"stair-retail-west":[0,-5],"stair-hotel":[0,-5],"stair-hotel-west":[0,-5]},Ot={"stair-basement":[51,-38],"stair-hotel":[-83,-30],"stair-retail":[-32,-21],"stair-basement-west":[34,-29],"stair-retail-west":[34,-29],"stair-hotel-west":[34,-29]};function V(a){return a.use==="canopy"?"Porch canopy":a.image==="lift-lobby"||["stair","escalator","ramp","roof"].includes(a.use)?a.name+" · "+a.floor:a.name}function zt(a,t){return Wt(a)+'<span class="label"><b>'+A(a.name)+"</b>"+(t?"<small>"+A(t)+"</small>":"")+'</span><span class="area">'+N(a)+"</span>"}var pt=class{constructor(t){this.levels=t.levels,this.floors=new Map(t.levels.map(e=>[e.id,e])),this.rooms=new Map(t.rooms.map(e=>[e.id,e])),this.highlights=t.highlights.map(([e,i])=>({title:e,rooms:i.map(s=>this.rooms.get(s))})),this.popular=new Set(t.highlights.flatMap(([,e])=>e)),this.byFloor=new Map,this.lastSuite=new Map,this.returns=new Map;for(let e of t.rooms)for(let[i]of this.shortcuts(e))this.returns.has(i.id)||this.returns.set(i.id,[]),this.returns.get(i.id).push(e.id);this.index=t.rooms.map(e=>{let i=this.floors.get(e.floor),s=Ft(e.name);return{r:e,name:s,terms:Ft([e.name,e.id,e.use,Fe[e.use]||"",i.name,e.floor,e.floor==="GF"?"ground gf groundfloor":e.floor==="RF"?"roof rooftop":""].join(" "))}})}level(t){return this.floors.get(t.floor)}camera(t){return this.rooms.get(t.from)||t}flights(t){let e=t.id.slice(-2),i=this.levels.map(r=>r.id+(r.id==="RF"?":roof-":":stair-")+e).filter(r=>this.rooms.has(r)),s=i.indexOf(t.id);return[i[s-1],i[s+1]]}disclaimer(t){return t.from?"View from "+this.camera(t).name:t.typical?"Typical view":t.outside?"Exterior view":"Design concept"}shortcuts(t){if(t.from)return[];let e=t.id.slice(-2),i=t.floor,s=Te[t.image]||[];if(Xt[t.image]&&(s=[[t.near?.[0]||i+":corridor-01",...Xt[t.image]]]),t.use==="roof"&&(s=[[this.flights(t)[0],-106,-9]]),t.use==="hotel-room"&&(s=[[t.id+"-bath",-80,-5],[t.corridor,-104,-4]]),t.image==="lift-lobby"){let r=i==="F4"?"F5":"F4";s=[[i+":corridor-01",-107,-9],["GF:reception-01",-33,-7],[r+":lobby-01",33,-7],[i+":stair-03",-87,-5]]}if(t.use==="corridor"&&["F4","F5"].includes(i)){let r=Nt(i,e),o=n=>i+":"+i[1]+n;e==="01"&&(s=[[r,-96,-7],[o("13"),96,-7],[i+":lobby-01",180,-1],[i+":stair-01",0,-4],[o("06"),-30,-5],[o("12"),30,-5]]),e==="02"&&(s=[[r,-145,-6],[o("22"),145,-6],[o("20"),-116,-5],[o("23"),116,-5],[o("19"),-107,-4],[i+":corridor-03",88,-2],[i+":stair-02",-88,-2]]),e==="03"&&(s=[[r,-119,-7],[o("30"),-46,-6],[i+":lobby-01",0,-2],[i+":corridor-02",180,-7]]);let h=this.lastSuite.get(t.id);h&&!s.some(([n])=>n===h)&&(s[0][0]=h)}if(t.use==="mezzanine"&&(s=[["GF:shop-"+e,...t.image==="mezzanine-deep"?[-73,-24]:[-107,-38]]]),t.use==="shop"&&t.floor==="GF"&&(s=[["MZ:mezzanine-"+e,73,-10],["GF:corridor-01",180,-10]]),t.use==="shop"&&t.floor==="F1"&&(s=[["F1:corridor-01",179,-10]]),t.use==="stair"){let[r,o]=this.flights(t);s=[],o&&jt[t.image]&&s.push([o,...jt[t.image]]),r&&Ot[t.image]&&s.push([r,...Ot[t.image]]),s.push([t.near?.[0]||i+":corridor-02",ze[t.image],-9])}return t.outside&&t.use==="ramp"&&(s=[["B1:ramp-0"+(Number(e)+2),t.bearing,-8],["GF:foyer-01",90,-10]]),t.id==="B1:ramp-03"&&(s=[["GF:ramp-01",0,1],["B1:parking-01",-139,-8]]),t.id==="B1:ramp-04"&&(s=[["GF:ramp-02",0,1],["B1:parking-01",159,-8]]),t.id==="B1:ramp-01"&&(s=[["B1:ramp-02",0,-10],["B1:parking-01",118,-8]]),t.id==="B1:ramp-02"&&(s=[["B2:ramp-01",0,-8],["B1:ramp-01",169,-10]]),t.id==="B2:ramp-01"&&(s=[["B1:ramp-02",0,1],["B2:parking-01",142,-8]]),t.image==="escalator-base"&&(s=[["F1:escalator-"+e,4,-7],["GF:corridor-01",99,-16]]),t.image==="escalator-top"&&(s=[["GF:escalator-"+e,16,-29],["F1:corridor-01",-146,-10]]),s.map(([r,o,h])=>[this.rooms.get(r==="bed"?t.id.replace("-bath",""):r),t.mirror?-o:o,h])}floorList(t){if(this.byFloor.has(t))return this.byFloor.get(t);let e=s=>s.from?4:s.use==="hotel-room"||s.use==="cinema"?0:s.use==="shop"||s.use==="mezzanine"?2:this.popular.has(s.id)&&s.use!=="toilet"?1:3,i=this.index.map(s=>s.r).filter(s=>s.floor===t).sort((s,r)=>e(s)-e(r)||Ht.compare(s.name,r.name));return this.byFloor.set(t,i),i}links(t){let e=this.camera(t),i=e.id,s=this.floors.get(e.floor).start,r=[];if(["hotel-room","toilet"].includes(e.use)){let o=i.replace("-bath","");this.lastSuite.set(e.corridor,o),r=[e.floor+":lobby-01",e.corridor,o,o+"-bath"]}else if(["F4","F5"].includes(e.floor)&&["corridor","lobby"].includes(e.use)){let o=e.use==="lobby"?"01":i.slice(-2),h=e.floor+":corridor-"+o,n=this.lastSuite.get(h)||Nt(e.floor,o);r=[e.floor+":lobby-01",h,n,n+"-bath"],e.use==="lobby"&&r.unshift("GF:reception-01")}else if(e.floor==="GF"&&["entrance","foyer","steps","reception"].includes(e.use))r=["GF:foyer-01","GF:steps-03","GF:entrance-01","GF:steps-02","GF:reception-01"],e.use==="steps"&&i.endsWith("01")&&(r=["GF:corridor-01",i,"GF:foyer-01"]),i==="GF:steps-03"&&(r=["GF:foyer-01",i,"GF:corridor-01","GF:entrance-01"]);else if(e.use==="mezzanine"||e.use==="shop"&&e.floor==="GF"){let o=i.slice(-2);r=["GF:corridor-01","GF:shop-"+o,"MZ:mezzanine-"+o,"GF:escalator-01"]}else if(e.use==="escalator")r=["GF:corridor-01","GF:escalator-"+i.slice(-2),"F1:escalator-"+i.slice(-2),"F1:corridor-01"];else if(e.use==="stair"){let[o,h]=this.flights(e);r=[...e.near||[],o,i,h]}else if(e.use==="roof")r=[this.flights(e)[0],i,"F6:pool-01","F6:terrace-restaurant-01"];else if(e.use==="ramp")r=[Ae,ke,Re].find(o=>o.includes(i)).slice();else if(e.use==="parking")r=Le[i].slice();else if(i==="F2:other-03"||i==="F2:other-04")r=["F2:lobby-02","F2:other-03","F2:other-04","F2:corridor-01"];else if(e.floor==="F2"&&(e.use==="corridor"||e.use==="other"&&!e.near))r=["F2:lobby-01","F2:lobby-02",i,"F2:corridor-01"],e.use==="corridor"&&r.push("F2:other-03","F2:other-04");else if(["F4","F5"].includes(e.floor)&&e.use==="services"&&!e.near)r=[e.floor+":lobby-01",i,e.floor+":corridor-01"];else if(e.near)r=[...e.near,i,s],e.floor==="F2"&&e.use==="shop"&&r.push("F2:cinema-01"),e.floor==="F1"&&e.use==="shop"&&r.push("F1:escalator-01");else{let o=this.highlights.find(h=>h.rooms.includes(e));o?r=o.rooms.map(h=>h.id):r=[s,i,...this.floorList(e.floor).filter(h=>!h.from&&h!==e&&h.image!==e.image).slice(0,3).map(h=>h.id)]}e.floor==="GF"&&r.includes("GF:reception-01")&&r.push("F4:lobby-01"),e.floor==="F2"&&e.use==="cinema"&&(r=["F2:lobby-02","F2:cinema-01","F2:cinema-02","F2:cinema-03"]);for(let[o]of this.shortcuts(e))r.push(o.id);return r.push(...this.returns.get(i)||[]),r.includes(t.id)||r.splice(1,0,t.id),[...new Set(r)].map(o=>this.rooms.get(o)).filter(Boolean)}find(t){let e=Ft(t),i=t.toLowerCase(),s=e.split(" ");return this.index.filter(r=>s.every(o=>r.terms.includes(o))).map(({r,name:o,terms:h})=>{let n=r.from?9:this.popular.has(r.id)?2:5;return(o===e||r.id.toLowerCase()===i)&&(n-=25),o.startsWith(e)&&(n-=7),o.includes(e)&&(n-=4),h.split(" ").includes(e)&&(n-=3),r.use==="hotel-room"&&r.id.endsWith(":"+e)&&(n-=12),{r,rank:n}}).sort((r,o)=>r.rank-o.rank||Ht.compare(r.r.name,o.r.name)).map(r=>r.r)}},mt=class{constructor(t){this.spaces=t;let e=["Highlights","All spaces",...t.highlights.map(s=>s.title)];l("filters").innerHTML=e.map((s,r)=>'<button data-tab="'+r+'">'+A(s)+"</button>").join(""),l("filters").addEventListener("click",s=>{let r=s.target.closest("[data-tab]");r&&(this.tab=Number(r.dataset.tab),l("query").value="",this.render(),r.scrollIntoView({block:"nearest",inline:"nearest"}))}),l("query").addEventListener("input",()=>{this.tab=l("query").value.trim()?1:0,this.render()}),l("query").addEventListener("keydown",s=>{s.key!=="Enter"||s.isComposing||(s.preventDefault(),l("results").querySelector("a")?.click())});let i=window.visualViewport;this.fit=()=>{let s=l("finder");if(!s.open||!i)return;let r=Math.floor(i.height);if(i.scale>1.05||innerHeight-r<100&&r>=300){delete s.dataset.keyboard;return}s.dataset.keyboard=r<270?"short":"open",s.style.setProperty("--visible-top",Math.round(i.offsetTop)+"px"),s.style.setProperty("--visible-height",r+"px")},i?.addEventListener("resize",this.fit),i?.addEventListener("scroll",this.fit)}open(t,e=!0){this.room=t,this.tab=0,l("query").value="",this.render(),l("finder").showModal(),this.fit(),l("filters").scrollLeft=0,e?l("query").focus():l("finder").querySelector("button").focus({preventScroll:!0})}render(){let t=l("results");for(let i of l("filters").children)i.setAttribute("aria-pressed",Number(i.dataset.tab)===this.tab);let e=i=>this.room===i?' aria-current="location"':"";if(this.tab===1){let i=l("query").value.trim(),s=i?this.spaces.find(i):this.spaces.levels.flatMap(h=>this.spaces.floorList(h.id)),r=s.length===1?"space":"spaces",o='<div class="summary">'+s.length+" "+r+"</div>";s.length||(o+="<p>Try a room number, a floor or a name such as “Cinema”.</p>");for(let h of s){let n=h.floor+" · "+(h.from?this.spaces.disclaimer(h):this.spaces.level(h).name);o+='<div class="search-result"><a class="row" href="'+C(h)+'"'+e(h)+">"+zt(h,n)+'</a><a class="square" href="'+Tt(h)+'" title="Show on plan" aria-label="Show '+A(h.name)+' on plan">'+_("plan")+"</a></div>"}t.innerHTML=o}else{let i=this.tab===0?this.spaces.highlights:[this.spaces.highlights[this.tab-2]];t.innerHTML=i.map(s=>"<h2>"+s.title+'</h2><div class="gallery">'+s.rooms.map(r=>'<a class="tile" href="'+C(r)+'"'+e(r)+"><figure>"+Wt(r)+"</figure><b>"+A(r.name)+"</b><small>"+this.spaces.level(r).name+" · "+N(r)+"</small></a>").join("")+"</div>").join("")}t.scrollTop=0}};var at=.032,Z=([a,t])=>[(a+5)/at+.5,(t+85)/at+.5],Vt=a=>a.rings.map(t=>"M"+t.map(e=>Z(e).map(i=>i.toFixed(2)).join(" ")).join("L")+"Z").join(""),Yt=a=>{let t=a.map(i=>i[0]),e=a.map(i=>i[1]);return{left:Math.min(...t),right:Math.max(...t),top:Math.min(...e),bottom:Math.max(...e)}},Se=(a,t)=>a.left<t.right&&a.right>t.left&&a.top<t.bottom&&a.bottom>t.top,gt=a=>["shop","hotel-room","mezzanine"].includes(a.use);function De(a){if(!["hotel-room","shop","mezzanine","cinema"].includes(a.use))return"";let[t,e]=Z(a.label),i=a.use==="cinema"?"C"+Number(a.id.slice(-2)):At(a),s=a.use==="hotel-room"?' textLength="98" lengthAdjust="spacingAndGlyphs"':"";return'<text x="'+t+'" y="'+e+'"'+s+">"+A(i)+"</text>"}function At(a){return a.use==="shop"||a.use==="mezzanine"?a.id.slice(-2):a.use==="hotel-room"?a.id.slice(-3):a.use==="toilet"?"Bath":a.use==="other"?a.id.slice(-2):a.name.replace("Shopping atrium","Atrium").replace("North cinema foyer","Foyer").replace("Hotel reception","Reception").replace("Swimming pool","Pool").replace("Guest corridor","Hall").replace("Terrace banquet","Banquet").replace("Terrace dining","Dining").replace("Service shaft","Shaft").replace("Shop ","").replace("Lift lobby","Lifts")}var vt=class{constructor(t,e){this.spaces=t;let i=this.svg=l("inset-plan");this.small=matchMedia("(max-width:760px), (max-height:600px)"),this.small.addEventListener("change",()=>this.enlarge(!1)),l("inset-zoom").addEventListener("click",()=>this.enlarge(!this.enlarged)),document.addEventListener("pointerdown",r=>{this.enlarged&&!l("inset-dock").contains(r.target)&&this.enlarge(!1)});let s=r=>{let o=r.type==="focusout"?null:t.rooms.get(r.target.closest("[data-stop]")?.dataset.stop);l("inset-title").textContent=o?.name||this.level?.name||""};for(let r of["pointerover","focusin","pointerleave","focusout"])i.addEventListener(r,s);i.addEventListener("click",r=>{let o=r.target.closest("[data-stop]");if(!o||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;r.preventDefault();let h=o.dataset.stop;this.enlarged&&this.enlarge(!1),this.id!==h&&e(h)}),i.addEventListener("keydown",r=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r.key))return;let o=[...i.querySelectorAll("[data-stop]")],h=o.indexOf(r.target);if(h<0)return;r.stopPropagation(),r.preventDefault();let n=["ArrowLeft","ArrowUp"].includes(r.key)?-1:1;o[(h+n+o.length)%o.length].focus({preventScroll:!0})})}get visible(){return!l("inset").hidden}enlarge(t){let e=l("inset"),i=l("inset-zoom"),s=l("inset-drawing"),r=this.small.matches&&!t;this.enlarged=t,e.classList.toggle("compact",r),e.classList.toggle("enlarged",t),i.setAttribute("aria-expanded",t),i.setAttribute("aria-label",t?"Shrink mini map":"Enlarge mini map"),i.innerHTML=_(t?"shrink":"expand"),r&&s.contains(document.activeElement)&&i.focus({preventScroll:!0}),s.inert=r,this.level&&(l("inset-title").textContent=r?this.level.id:this.level.name)}show(t){let e=l("locate"),i=t?"Hide mini map":"Show mini map";e.setAttribute("aria-expanded",t),e.setAttribute("aria-label",i),e.title=i+" (M)",e.innerHTML=_(t?"minus":"plan"),l("inset").hidden=!t}close(){this.visible&&(l("inset").contains(document.activeElement)&&l("locate").focus({preventScroll:!0}),this.enlarged&&this.enlarge(!1),this.show(!1))}open(t){let e=this.svg,i=this.spaces.level(t);if(this.id=t.id,i!==this.level){this.level=i;let c=this.spaces.floorList(i.id),d=Yt(c.flatMap(v=>v.rings[0].map(Z))),{left:f,right:p,top:u,bottom:g}=d;e.setAttribute("viewBox",[f-60,u-60,p-f+120,g-u+120].join(" ")),e.innerHTML='<image href="'+S("./maps/"+i.id+".webp")+'" width="1532" height="2688"/>'+c.map(v=>'<a href="'+C(v)+'" data-stop="'+v.id+'" tabindex="-1" aria-label="'+A(v.name)+'"><path d="'+Vt(v)+'"/>'+De(v)+"</a>").join("")+'<circle r="42" aria-hidden="true"/>',l("inset").setAttribute("aria-label",i.name+" map")}let s=e.querySelector("[aria-current]");s&&(s.removeAttribute("aria-current"),s.setAttribute("tabindex",-1));let r=e.querySelector('[data-stop="'+t.id+'"]');r.setAttribute("aria-current","location"),r.setAttribute("tabindex",0);let o=e.querySelector("circle"),[h,n]=Z(t.label);o.setAttribute("cx",h),o.setAttribute("cy",n),this.enlarge(!1),this.show(!0)}},bt=class{constructor(t,e,i,s){this.spaces=t,this.select=e,this.enter=i,this.onError=s,this.map=l("map"),this.paper=l("paper"),this.render=W(()=>this.paint()),this.reframe=X();let r=ut(this.map,{start:()=>this.reframe.stop(),pan:(n,c)=>this.pan(n,c),zoom:(n,c)=>this.zoom(n,c),moving:n=>this.map.classList.toggle("moving",n),tap:n=>this.tap(n)});this.cancel=()=>{this.reframe.stop(),r()};let o=[...t.levels].reverse();l("levels").innerHTML=o.map(n=>'<button data-level="'+n.id+'" title="'+n.name+" · "+n.uses+'" aria-label="'+n.name+'">'+n.id+"</button>").join("");let h=n=>100*(35-n)/41;l("cuts").innerHTML=o.map((n,c)=>{let d=h(c?o[c-1].elevation:35),f="top:"+d+"%;height:"+(h(n.elevation)-d)+"%";return'<button data-level="'+n.id+'" title="'+n.name+" · "+n.uses+'" aria-label="'+n.name+'" style="'+f+'"><span>'+n.id+"</span></button>"}).join(""),l("open-levels").addEventListener("click",()=>{j.matches&&this.expand(!this.expanded)}),l("section").addEventListener("click",n=>{let c=n.target.closest("button[data-level],button[data-space]");c&&(c.dataset.level?this.select(c.dataset.level):this.overview?this.enter(c.dataset.space):this.select(c.dataset.space),this.expand(!1))}),l("selection").addEventListener("click",n=>{n.target.closest("#names")&&(this.names=!this.names,this.showNames())}),j.addEventListener("change",()=>{this.expand(!1),l("open-levels").tabIndex=j.matches?0:-1})}expand(t){this.expanded=t,l("chooser").classList.toggle("open",t),l("open-levels").setAttribute("aria-expanded",t),t&&this.scrollList()}tap({x:t,y:e}){if(this.expanded)return this.expand(!1);let i=document.elementsFromPoint(t,e).find(s=>s.dataset.region);if(i){let s=i.dataset.region;this.overview||s===this.room.id?this.enter(s):this.select(s)}else this.overview||this.select(this.floor)}loadDrawing(){let t=l("drawing"),e=new Image;e.id="drawing",e.alt=this.spaces.floors.get(this.floor).name+" cutaway seen from above",e.draggable=!1,e.fetchPriority="high",e.decoding="async",this.paper.classList.add("outline"),e.setAttribute("aria-busy","true"),t.complete||(t.onload=t.onerror=null,t.removeAttribute("src")),e.onload=e.onerror=async()=>{let i=e.naturalWidth>0;if(i&&e.decode)try{await e.decode()}catch{i=!1}e.isConnected&&(e.removeAttribute("aria-busy"),i?this.paper.classList.remove("outline"):(rt(e.src),l("section").hidden||this.onError(Error("Plan unavailable"))))},t.replaceWith(e),e.src=S("./maps/"+this.floor+".webp")}build(t){this.floor=t.id;let e=this.spaces.floorList(t.id);this.extent=Yt(e.flatMap(n=>n.rings[0].map(Z)));let i=e.map(n=>[n,Z(n.label)]);this.loadDrawing(),l("cutaway").hasAttribute("src")||(l("cutaway").src=S("./maps/section.webp")),l("open-levels").innerHTML="<b>"+t.name+"</b>"+_("down")+"<small>"+t.uses+"</small>",l("open-levels").tabIndex=j.matches?0:-1,l("open-levels").setAttribute("aria-label",t.name+" · "+t.uses+". Select level or space");let s=n=>'<button data-space="'+n.id+'" class="row">'+zt(n,n.from?this.spaces.disclaimer(n):"")+"</button>",r=new Map(e.filter(n=>n.use==="toilet"&&n.id.endsWith("-bath")).map(n=>[n.id.slice(0,-5),n]).filter(([n])=>this.spaces.rooms.get(n)?.use==="hotel-room")),o=new Set(r.values());l("room-list").innerHTML=e.filter(n=>!o.has(n)).map(n=>{let c=r.get(n.id);if(!c)return s(n);let d=A(c.name+" · "+N(c));return'<div class="suite">'+s(n)+'<button class="row bath" data-space="'+c.id+'" title="'+d+'" aria-label="'+d+'"><b>Bath</b><span class="area">'+N(c)+"</span></button></div>"}).join(""),l("areas").innerHTML=[...e].sort((n,c)=>c.area-n.area).map(n=>'<path data-region="'+n.id+'" d="'+Vt(n)+'"><title>'+A(n.name)+" · "+N(n)+"</title></path>").join(""),l("labels").innerHTML=i.map(([n,[c,d]])=>'<span data-region="'+n.id+'"'+(gt(n)?n.use==="hotel-room"?' class="unit"':' class="unit bay"':"")+' style="left:'+c+"px;top:"+d+'px">'+A(At(n))+"</span>").join(""),this.marks=i.map(([n,[c,d]],f)=>({r:n,x:c,y:d,node:l("labels").children[f],width:At(n).length*6.1+13}));for(let n of l("section").querySelectorAll("[data-level]"))n.dataset.level===t.id?n.setAttribute("aria-current","location"):n.removeAttribute("aria-current");let h=l("levels").querySelector("[aria-current]");h&&(h.parentElement.scrollTop=h.offsetTop-(h.parentElement.clientHeight-h.offsetHeight)/2)}scrollList(){let t=l("room-list"),e=t.querySelector("[aria-current]");if(!e||!t.clientHeight)return;let i=e.offsetTop-t.offsetTop;(i<t.scrollTop||i+e.offsetHeight>t.scrollTop+t.clientHeight)&&(t.scrollTop=i-(t.clientHeight-e.offsetHeight)/2)}get sameSize(){return this.map.clientWidth===this.fitWidth&&this.map.clientHeight===this.fitHeight}showNames(){let t=!this.overview||!!this.names;this.paper.classList.toggle("unlabelled",!t),this.overview&&(l("names").textContent=t?"Hide labels":"Show labels",l("names").setAttribute("aria-pressed",t))}open(t,e,i){let s=e==="room"&&this.room===t&&this.sameSize;this.room=t,this.overview=i;let r=this.floor!==t.floor,o=this.spaces.level(t);this.expand(!1),r?this.build(o):l("drawing").complete&&!l("drawing").naturalWidth&&this.loadDrawing();let h=l("room-list");if(h.querySelector("[aria-current]")?.removeAttribute("aria-current"),l("areas").querySelector(".selected")?.classList.remove("selected"),l("selection").classList.toggle("overview",i),i){h.scrollTop=0;let c=matchMedia("(pointer:coarse)").matches?"Tap a space":"Select a space";l("selection").innerHTML="<div><b>Top view</b><small>"+c+' to enter 360°</small></div><button id="names"></button>',this.showNames(),this.fit(e==="section"&&!r);return}this.showNames(),h.querySelector('[data-space="'+t.id+'"]').setAttribute("aria-current","location"),this.scrollList(),l("areas").querySelector('[data-region="'+t.id+'"]').classList.add("selected");let n=t.from?this.spaces.disclaimer(t):t.inferred?"Inferred detail":this.spaces.disclaimer(t);if(l("selection").innerHTML="<div><b>"+A(t.name)+"</b><small>"+N(t)+" · "+A(n)+'</small></div><a class="primary" href="'+C(t)+'">'+_("sphere")+(t.from?"See view":"View 360°")+"</a>",s)this.render();else if(e!=="section"||r)this.fit();else{let[c,d]=Z(t.label),{cx:f,cy:p,halfW:u,halfH:g}=this.frame();if(Math.abs(c*this.s+this.x-f)>u+1||Math.abs(d*this.s+this.y-p)>g+1)return this.place(f-c*this.s,p-d*this.s,this.s,!0);this.render()}}frame(){let t=this.map.clientWidth,e=this.map.clientHeight,i=j.matches?70:17,s=e-l("selection").offsetTop+(j.matches?7:14),r=j.matches?61:74;return{w:t,h:e,cx:t/2,cy:(e+i-s)/2,halfW:t/2-r,halfH:Math.max(35,(e-i-s)/2)}}place(t,e,i,s){let{x:r,y:o,s:h}=this;if(!s||!h||r===t&&o===e&&h===i){Object.assign(this,{x:t,y:e,s:i}),this.render();return}this.reframe.to(n=>{this.x=r+(t-r)*n,this.y=o+(e-o)*n,this.s=h+(i-h)*n,this.render()},185)}fit(t=!1){if(this.map.offsetWidth===0)return;this.cancel();let{cx:e,cy:i,halfW:s,halfH:r,w:o,h}=this.frame();this.fitWidth=o,this.fitHeight=h;let{left:n,right:c,top:d,bottom:f}=this.extent,p=this.base=Math.min(2*s/(c-n),2*r/(f-d));this.place(e-(n+c)*.5*p,i-(d+f)*.5*p,p,t)}pan(t,e){this.reframe.stop(),this.x+=t,this.y+=e,this.render()}zoom(t,e){this.reframe.stop();let{cx:i,cy:s}=this.frame(),r=this.map.getBoundingClientRect(),o=e?e.x-r.left:i,h=e?e.y-r.top:s,n=x(this.s*t,this.base,Math.max(1.55,this.base*7));if(n===this.base){let{left:c,right:d,top:f,bottom:p}=this.extent;this.x=i-(c+d)*.5*this.base,this.y=s-(f+p)*.5*this.base}else this.x=o-(o-this.x)*n/this.s,this.y=h-(h-this.y)*n/this.s;this.s=n,this.render()}paint(){if(!l("map").offsetWidth||!this.s)return;let{cx:t,cy:e,w:i,h:s}=this.frame(),{left:r,right:o,top:h,bottom:n}=this.extent;this.x=x(this.x,t-this.s*o,t-this.s*r),this.y=x(this.y,e-this.s*n,e-this.s*h),this.paper.style.transform="translate("+this.x+"px,"+this.y+"px) scale("+this.s+")",this.paper.style.setProperty("--inv",1/this.s);let c=[.2,.5,1,2,5,10,20,50].find(v=>v*this.s/at>35)||50;l("measure").style.width=c*this.s/at+"px",this.unit!==c&&(l("measure").innerHTML="<span>"+c+" m</span>",this.unit=c);let d=[],f=this.s/this.base,p=this.s/at<6.3;l("labels").classList.toggle("tight",p);let u=this.overview?null:this.room,g=this.marks.find(v=>v.r===u);for(let{r:v,x:b,y:w,node:E,width:F}of[...g?[g]:[],...this.marks.filter(k=>k!==g&&gt(k.r)),...this.marks.filter(k=>k!==g&&!gt(k.r))]){let k=this.x+this.s*b,D=this.y+this.s*w,m=gt(v),y=m?(p?10:12.5)-(v.use==="hotel-room"?0:1.5):F/2+2,T=m?p?8.5:10:11,R={left:k-y,right:k+y,top:D-T,bottom:D+T},L=v!==u&&(v.from&&f<2.6||!m&&!this.spaces.popular.has(v.id)&&(v.area<14&&f<2||v.area<36&&f<1.2&&v.use!=="stair")||R.right<0||R.bottom<0||R.left>i||R.top>s||d.some(H=>Se(R,H)));E.hidden!==L&&(E.hidden=L),E.classList.toggle("selected",v===u),L||d.push(R)}l("map").dataset.level=this.floor,l("map").dataset.space=u?.id||"",l("map").dataset.zoom=f.toFixed(2)}};var Y=Math.asin((1.6-14)/112)/z,Zt=a=>a*a*(3-2*a);function Kt(a,t,e,i){let s=Math.cos(a*z),r=Math.sin(a*z),o=1-Zt(x((t-Y)/(14-Y),0,1)),n=112+(68+10*r*r*s*s*4-5*r+7*Math.max(0,-s)-112)*o,c=(1-Zt(x((t-48)/42,0,1)))/n,d=Math.sin(t*z)*(1-o),f=Math.sqrt(Math.max(0,1-d*d)),p=14+112*Math.sin(t*z),u=p-n*d,g=0,v=1/0,b=-1/0;for(let F of[-20.1,20.1])for(let k of[-32.3,32.3])for(let D of[0,32.5]){let m=F*r-k*s,y=D-u,T=1-c*(m*f+y*d);g=Math.max(g,Math.abs(F*s+k*r)/T);let R=(y*f-m*d)/T;v=Math.min(v,R),b=Math.max(b,R)}let w=.5*(b+v)*o,E=i*Math.min(.828*e/g,.735/Math.max(b-w,w-v));return{right:[s,r,0],up:[-r*d,s*d,f],back:[r*f,-s*f,d],fx:E/e,fy:E,inv:c,pitch:t,target:u,shift:w,eye:p}}var tt=`
uniform vec3 rightAxis,upAxis,back;
uniform vec2 scale;
uniform float reciprocal,shift;
uniform vec3 centre;
vec4 project(vec3 p) {
  float z=dot(p,back);
  float q=1.-reciprocal*z;
  return vec4(vec2(dot(p,rightAxis),dot(p,upAxis)-q*shift)*scale,-z/1536.,q);
}
`,kt=`
uniform sampler2D aerial;
uniform sampler2D pavement,detailMap;
uniform float night;
vec3 plan(vec2 p) {
  return texture(aerial,vec2(.480,.500)+vec2(p.x,-p.y)/128.).rgb;
}
vec3 grade(vec2 p) {
  return texture(pavement,.5+vec2(p.x,-p.y)/128.).rgb;
}
vec3 finishTile(vec2 tile,float index) {
  // Use gradients before wrapping a tile so the join keeps its detail.
  vec2 at=vec2(index,3.)+.006+.988*fract(tile);
  return textureGrad(detailMap,at*.25,dFdx(tile)*.247,dFdy(tile)*.247).rgb;
}
vec3 asphalt(vec2 p) {
  vec2 tile=abs(fract(p/vec2(31.,26.))*2.-1.);
  vec3 tex=texture(detailMap,vec2(.506,.339)+tile*vec2(.486,.225)).rgb;
  vec3 chip=finishTile(p/5.65,1.);
  return tex*mix(vec3(.82,.86,.93),vec3(.94,.97,1.),night)*(.46+chip*1.98);
}
`,$t=`
uniform sampler2D sky;
vec3 skyline(vec3 ray) {
  float elevation=degrees(asin(clamp(ray.z,-1.,1.)));
  float az=atan(ray.x,ray.y)/6.28318530718;
  float eye=centre.z+112.*back.z;
  float h=elevation+clamp((eye-22.)*.035,0.,3.5);
  h=clamp(h,-6.,6.)+10.35*tanh((h-clamp(h,-6.,6.))/10.35);
  float curb=degrees(atan(eye,44.+112.*length(back.xy)));
  float v=elevation+curb;
  v=clamp(v,-7.,7.)+10.*tanh((v-clamp(v,-7.,7.))*.1);
  vec3 horizon=textureLod(sky,vec2(az,(192.-h*11.42)/832.),.62).rgb;
  vec3 avenue=textureLod(sky,vec2(az+.11,(616.-v*12.5)/832.),.58).rgb;
  float raised=smoothstep(.006,.213,back.z);
  horizon=mix(avenue,horizon,raised);
  return horizon*(1.-smoothstep(8.,45.,elevation)*mix(vec3(.09,.14,.18),vec3(.38),night));
}
float clarity(vec2 p,vec3 ray) {
  float far=1.-smoothstep(50.,117.,length(p));
  float side=smoothstep(0.,45.,dot(p,back.xy));
  float high=smoothstep(.39,.69,back.z)*smoothstep(.24,.73,-ray.z);
  return mix(max(far,side),1.,high);
}
`,Qt=`
precision highp float;
in vec2 uv;
out vec4 colour;
uniform sampler2D district;
uniform bool overhead,extended;
`+tt+kt+$t+`
// The outer plate spans 501.6 m. Both plates are centred on the surveyed
// site. Ease the distant edge towards the horizon without tiling the city.
vec3 streets(vec2 p) {
  vec3 detail=overhead?plan(p):mix(grade(p),plan(p),smoothstep(.98,1.,back.z));
  if (!extended) return detail;
  vec2 edge=abs(p-vec2(2.56,0.));
  float radius=length(p);
  float distance=min(radius,148.)+96.*tanh(max(radius-148.,0.)/96.);
  vec2 at=.5+vec2(p.x,-p.y)*(distance/(max(radius,.001)*501.6));
  vec3 neighbourhood=texture(district,at).rgb;
  return mix(detail,neighbourhood,smoothstep(51.,63.,max(edge.x,edge.y)));
}
void main() {
  vec2 d=(uv-.5)*vec2(2.,-2.)/scale;
  vec3 offset=d.x*rightAxis+(d.y+shift)*upAxis;
  if (overhead) { colour=vec4(streets(offset.xy),1.); return; }
  vec3 ray=normalize(offset*reciprocal-back);
  vec3 horizon=skyline(ray);
  // A ray above the horizon never intersects the ground. Sampling a
  // clamped point there used to stretch the outer map across the sky.
  if(ray.z>=-.0005) { colour=vec4(horizon,1.); return; }
  vec3 anchor=centre+offset;
  vec2 p=anchor.xy+ray.xy*(anchor.z+.123)/(-ray.z);
  float distanceToSite=length(p);
  vec3 base=streets(p);
  float fade=smoothstep(82.,222.,distanceToSite);
  vec3 haze=mix(vec3(.53,.56,.55),vec3(.068,.095,.14),night);
  base=mix(base,haze,.38*fade);
  // At eye height, meet the far curb where the street actually ends.
  // Looking into the foreground, resolve the aggregate of the carriageway
  // before the photograph can show a second, flattened row of houses.
  vec2 front=normalize(back.xy+vec2(.00001));
  float nearSide=dot(p,front);
  float low=1.-smoothstep(.012,.32,back.z);
  float paving=low*smoothstep(31.,72.,nearSide);
  // Pavement and markings stay fixed to the four surveyed streets.
  vec2 delta=p-vec2(-18.92,-50.73);
  vec2 block=vec2(dot(delta,vec2(.9887,.15)),dot(delta,vec2(.15,-.9887)));
  vec2 spacing=min(abs(block-vec2(-38.,-112.)),abs(block-vec2(69.,6.25)));
  float dRoad=min(spacing.x,spacing.y);
  float across=max(spacing.x,spacing.y);
  float longitudinal=spacing.x<spacing.y?block.y:block.x;
  vec3 road=asphalt(block);
  float tone=dot(base,vec3(.23,.62,.15));
  road*=mix(.74+.56*tone,.79+1.9*tone,night);
  road+=night*vec3(.55,.31,.13)*max(.0,base.r-base.b);
  float curb=1.-smoothstep(.042,.12,abs(dRoad-3.73));
  float marking=1.-smoothstep(.035,.085,min(abs(dRoad-3.31),dRoad));
  float dash=smoothstep(.16,.19,abs(fract(longitudinal/6.)-.5));
  marking*=smoothstep(4.,5.,across)*mix(dash,1.,step(1.,dRoad));
  vec3 pavingStone=finishTile(block/3.6,2.)*mix(vec3(1.13,1.13,1.19),vec3(.49,.435,.41),night);
  pavingStone*=.54+min(.69,1.11*tone)+.54*night*tone;
  road=mix(road,pavingStone,smoothstep(3.71,3.82,dRoad));
  road=mix(road,vec3(.79,.75,.66)*(1.-.66*night),.59*marking+.77*curb);
  paving*=1.-smoothstep(6.,9.3,dRoad);
  base=mix(base,road,paving);
  float coverage=clarity(p,ray)*smoothstep(.0006,.010,-ray.z);
  colour=vec4(mix(horizon,base,coverage),1.);
}`,Jt=`
precision highp float;
layout(location=2) in vec3 origin;
layout(location=3) in vec2 appearance;
out vec2 st;
out float opacity;
out float tone;
`+tt+`
const vec4 localTrees[5]=vec4[5](
  vec4(-15.06,-44.38,7.4,0.),vec4(-7.55,-43.63,8.25,1.),vec4(4.58,-41.65,7.8,0.),
  vec4(22.38,35.57,7.9,1.),vec4(12.08,43.97,8.2,0.)
);
void main() {
  bool nearTree=gl_InstanceID<5;
  vec4 row=nearTree?localTrees[min(gl_InstanceID,4)]:vec4(origin.xy/128.,appearance.x/12.,appearance.y);
  vec2 uv=vec2(gl_VertexID%2,gl_VertexID/2);
  float t=dot(row.xy,back.xy);
  float h=row.z;
  float random=fract(dot(row.xy,vec2(.888,.133)));
  bool garden=row.w>1.5;
  float floorZ=garden?origin.z/128.:(nearTree?.02:-.19);
  vec3 p=vec3(row.xy,floorZ)+rightAxis*(uv.x-.5)*h*(garden?1.045:mix(1.24,1.02,row.w));
  p+=vec3(0.,0.,(uv.y-.02)*h);
  p+=vec3(upAxis.xy,0.)*(uv.y-.02)*h*(garden?.28:.62);
  if(garden) p+=back*h*.185*smoothstep(.1,.47,uv.y);
  p-=centre;
  gl_Position=project(p);
  float side=abs(dot(row.xy,rightAxis.xy));
  float spread=smoothstep(17.,36.,side)*19.;
  float show=1.-smoothstep(7.+spread,26.+spread,t);
  // Tree crowns in front can enter along the edges, or once the viewer
  // can see over them. Keep the centre of the elevation legible.
  show=max(show,smoothstep(.055,.30,back.z)*smoothstep(21.,49.,side));
  show=max(show,smoothstep(.18,.52,back.z));
  show*=1.-smoothstep(45.,60.,t);
  show*=1.-smoothstep(75.,125.,length(row.xy));
  opacity=nearTree?1.-smoothstep(.28,.64,back.z):show*(1.-smoothstep(.45,.88,back.z));
  tone=nearTree?.95+.09*random:.70+.24*random;
  if(garden) {
    opacity=1.-smoothstep(.50,.88,back.z);
    tone=1.02+.15*random;
  }
  if (random>.5) uv.x=1.-uv.x;
  st=garden?vec2(.75+uv.x*.25,(1.-uv.y)*2./3.):vec2((uv.x+row.w)*.375,1.-uv.y);
}`,te=`
precision highp float;
in vec2 st;
in float opacity,tone;
uniform sampler2D treePhoto;
uniform float night;
out vec4 colour;
void main() {
  vec4 leaf=texture(treePhoto,st);
  if (leaf.a*opacity<.08) discard;
  vec3 c=leaf.rgb*mix(vec3(.82,.82,.83),vec3(.24,.27,.33),night);
  c+=night*vec3(.165,.103,.035)*smoothstep(.31,.98,st.y);
  if(st.x>.75) c+=night*vec3(.39,.242,.08)*smoothstep(.05,.50,st.y);
  c*=.82+.18*(1.-smoothstep(.46,.95,st.y));
  colour=vec4(c*tone,leaf.a*opacity);
}`,xt=`
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 attributes;
uniform float pointScale;
out vec3 world;
out float pane;
flat out vec2 info;
`+tt+`
void main() {
  world=position/256.;
  info=attributes;
  pane=mod(attributes.y,32.)/30.;
  vec3 p=world-centre;
  gl_Position=project(p);
  gl_PointSize=max(1.,attributes.x*pointScale/gl_Position.w);
}`,ee=`
precision highp float;
flat in vec2 info;
in vec3 world;
uniform vec3 back;
uniform float night;
uniform float fade;
out vec4 colour;
void main() {
  vec2 p=gl_PointCoord*2.-1.;
  float shape=1.-dot(p,p);
  float detail=fract(sin(dot(floor(p*6.),vec2(13.4,57.3))+info.y)*1763.34);
  float blend=world.y<0.||world.y>39.||world.x>20.&&world.y>30.?smoothstep(.26,.66,back.z):1.;
  float alpha=fade*blend*smoothstep(.005,.51,shape+(detail-.52)*.55);
  if (alpha<.16) discard;
  float tone=info.y/255.;
  vec3 shadow=mix(vec3(.066,.097,.043),vec3(.022,.034,.028),night);
  vec3 sun=mix(vec3(.48,.53,.203),vec3(.15,.176,.067),night);
  vec3 leaf=mix(shadow,sun,tone*tone*.82+.18*tone);
  colour=vec4(leaf*(.83+.24*detail+.12*shape),alpha);
}`,ie=`
precision highp float;
flat in vec2 info;
out vec4 colour;
void main() { colour=vec4(info.x/255.,0.,0.,1.); }`,se=`
precision highp float;
in vec3 world;
in float pane;
flat in vec2 info;
out vec4 colour;
uniform sampler2D walls,zmap,sky,shadeMap;
uniform float selected;
`+tt+kt+`
// Each cell is a calibrated, perspective-correct photograph. Test depth
// before sampling. Occluded returns use their own material under the eaves.
vec4 projection(vec2 dir,vec2 cell) {
  float q=126.-dot(world.xy,dir);
  float x=dot(world.xy,vec2(-dir.y,dir.x));
  vec2 st=vec2(.5,608./1408.)+2366.666667*vec2(x/q,-32.3/126.-(world.z-42.)/q)/vec2(2048.,1408.);
  vec2 uv=(cell+st)*vec2(.5,1056./3136.);
  float seen=64.+texture(zmap,uv).r*127.5;
  float valid=1.-smoothstep(.45,1.4,abs(seen-q));
  vec3 shade=texture(walls,uv).rgb;
  return vec4(shade,valid);
}
vec4 frontage(vec2 dir,float side) {
  vec2 p=world.xy+vec2(0.,15.73);
  float q=max(1.,53.5-dot(p,dir));
  vec2 uv=vec2(768.+1536.*side,2616.)+984.*vec2(dot(p,vec2(-dir.y,dir.x))/q,
     19.795/53.5-(world.z-1.67)/q);
  vec2 edge=abs(uv-vec2(768.+1536.*side,2624.))/vec2(768.,512.);
  uv/=vec2(3072.,3136.);
  float seen=102.*texture(zmap,uv).r;
  float valid=(1.-smoothstep(.24,.79,abs(seen-q)))*(1.-smoothstep(.97,1.,max(edge.x,edge.y)));
  return vec4(texture(walls,uv).rgb,valid);
}
// Depth along the late afternoon sun and a nine-direction sky dome was
// baked from the same exterior mesh in roofscape.py. A position on a
// tread or soffit must use its own height, not the deck below it.
float heightAt(vec2 pixel) {
  return 25.+textureLod(shadeMap,pixel/vec2(3072.,2048.),0.).r*(255./32.);
}
vec2 visibility(vec3 n) {
  const vec2 slope=vec2(1.03,.62);
  vec3 p=world+n*.048;
  vec2 ground=p.xy-vec2(0.,2.);
  float z=p.z-26.2258;
  float sun=0.,total=0.,sky=0.,weight=0.;
  vec2 uv=vec2(768.,1024.)+(ground+z*slope)*vec2(1.,-1.)*(1536./54.);
  vec2 start=floor(uv)+.5;
  for (int iy=-1;iy<=1;iy++) {
    for (int ix=-1;ix<=1;ix++) {
      vec2 k=vec2(ix,iy);
      vec2 tap=start+k;
      vec2 d=uv-tap;
      float w=exp(-1.32*dot(d,d));
      sun+=w*smoothstep(.021,.093,heightAt(tap)-p.z);
      total+=w;
      vec2 tile=vec2(1792.,341.)+vec2(512.,682.)*(k+1.);
      vec2 at=tile+(ground+z*k)*vec2(1.,-1.)*(512./54.);
      float gap=heightAt(at)-p.z;
      float lambert=max(0.,dot(n,normalize(vec3(-k,1.))));
      float falloff=smoothstep(.04,.20,gap)*(1.-.4*smoothstep(.5,4.,gap));
      sky+=falloff*lambert;
      weight+=lambert;
    }
  }
  return vec2(sun/total,sky/max(weight,.5));
}
void main() {
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  vec3 facing=normalize(back-(world-centre)*reciprocal);
  float level=info.x,material=info.y;
  // The road is just below the datum. The service ramp descends below
  // grade but its foundation should never show through the carriageway.
  if (level<2.&&world.z<-.129) discard;
  bool lateral=abs(n.x)>abs(n.y);
  vec2 dir=lateral?vec2(sign(n.x),0.):vec2(0.,sign(n.y));
  if (abs(n.z)>.76) {
    lateral=abs(facing.x)>abs(facing.y);
    dir=lateral?vec2(sign(facing.x),0.):vec2(0.,sign(facing.y));
  }
  vec2 cell=vec2(lateral?1.:0.,dir.x<0.||dir.y>0.?1.:0.);
  vec4 sampleA=projection(dir,cell);
  // Use the same 255 mm lighting transition at the two south stone returns
  // as the Street photographs. Leave the surveyed silhouette untouched.
  vec3 bisector=vec3(sign(world.x),-1.,0.)*.70710678;
  float corner=length(vec2(abs(world.x)-19.977,world.y+32.247));
  float turn=(1.-smoothstep(.012,.255,corner))*step(.64,dot(n,bisector))*float(material==0.);
  vec3 light=normalize(vec3(-1.03,-.62,1.));
  vec3 finish=normalize(mix(n,bisector,turn));
  float sun=clamp(dot(finish,light),0.,1.);
  float grain=fract(sin(dot(floor(world.xy*38.)+floor(world.z*24.),vec2(7.1,11.7)))*3847.13);
  float face=dot(world.xy,vec2(-dir.y,dir.x));
  vec2 unit=vec2(face/1.32,(world.z-.09)/.61);
  float variation=fract(sin(dot(floor(unit),vec2(4.37,7.19)))*3724.73);
  vec2 grout=abs(fract(unit+.5)-.5);
  vec2 lines=1.-smoothstep(vec2(.003),vec2(.009)+min(fwidth(unit),vec2(.065)),grout);
  float seam=max(lines.x,lines.y);
  float relief=1.+.066*(variation-.5)-.085*seam;
  vec3 stone=mix(vec3(.735,.675,.57),vec3(.31,.262,.238),night)*relief;
  vec3 base=stone*(.74+.53*sun+.034*grain);
  if (material==1.) base=mix(vec3(.16,.178,.17)+.07*sun,vec3(.39,.276,.153),night);
  if (material==2.) base=mix(vec3(.27,.24,.20),vec3(.149,.115,.074),night)*(.66+sun);
  if (material==3.) base=vec3(.054,.518,.518);
  if (material==4.) base=mix(vec3(.32,.405,.157),vec3(.092,.107,.024),night);
  if (material==5.) base=mix(vec3(.226,.24,.248),vec3(.075,.075,.088),night);
  if (n.z<-.35) base*=.63;
  vec3 paint=mix(base,sampleA.rgb,sampleA.a);
  // The two lower captures reveal glazing and recessed entrances behind
  // the canopy. If an object occluded the camera, keep the other sample.
  vec4 straight=frontage(vec2(0.,-1.),0.);
  vec4 oblique=frontage(vec2(-.5,-.8660254),1.);
  float lower=1.-smoothstep(.19,.52,back.z);
  float weight=max(lower*(1.-smoothstep(7.3,8.32,world.z)),.90*(1.-sampleA.a));
  weight*=1.-smoothstep(-24.,-9.,world.y);
  float side=smoothstep(.62,.95,-back.x)*(1.-straight.a);
  float a=straight.a*(1.-side),b=oblique.a*side*.47;
  float total=a+b;
  vec3 low=(straight.rgb*a+oblique.rgb*b)/max(.001,total);
  float toward=smoothstep(-.1,.58,-n.y);
  if(n.z<-.5) toward=1.;
  weight*=toward;
  paint=mix(paint,low,total*weight);
  paint+=.17*(1.-night*.78)*(sun-clamp(dot(n,light),0.,1.))*sampleA.a*(1.-total*weight);
  vec3 overhead=plan(world.xy);
  vec3 site=grade(world.xy);
  if (level==0.) {
    float baseShade=.67+.33*smoothstep(.0,1.08,world.z);
    paint=base*baseShade;
    if (n.z>.63&&world.z<.24) paint=site;
    if (material==5.) paint=site*.82+asphalt(world.xy)*.18;
    if (material==4.) paint=base*(.66+grain*.34);
    if (material==3.) paint=mix(vec3(.07,.39,.414),vec3(.012,.22,.246),night);
    if (material==13.) paint=mix(vec3(.67,.65,.60),vec3(.31,.285,.245),night);
    if (material==14.) paint=mix(vec3(.174,.17,.16),vec3(.08),night);
    if (material==15.) paint=site*.72;
    if (material==2.) paint*=.86+.26*abs(n.z);
    if (material==0.&&n.z<.6) paint+=night*site*vec3(.68,.47,.33);
    if (material==1.) paint=mix(vec3(.116,.14,.16),vec3(.42,.28,.12),night);
  }
  if (level>=8.&&world.z>25.65) {
    vec2 deckUV=vec2(.25,.375)+world.xy/vec2(88.,-88.);
    vec3 deck=texture(detailMap,deckUV).rgb;
    float h=world.z-26.224;
    bool floorFace=n.z>.62&&(abs(h)<.18||abs(world.z-30.48)<.038);
    float skyRatio=clamp(.67+.41*sun+.155*n.z,.20,1.28);
    float lightDistance=abs(fract(face/5.72+.29)-.5)*5.72;
    float wash=exp(-lightDistance*lightDistance/(.45+abs(h)*.57))*
               exp(-.49*abs(h));
    float toe=exp(-max(0.,h)*3.7);
    vec3 fixture=vec3(1.,.636,.31);
    vec2 surfaceUV=abs(n.z)>.55?world.xy:vec2(abs(n.x)>.65?world.y:world.x,world.z);
    vec3 finishAlbedo=finishTile(surfaceUV/3.93,0.);
    vec3 pores=mix(vec3(1.),finishAlbedo/vec3(.696,.615,.478),.78);
    vec2 shade=visibility(n);
    float stairwell=step(9.4,world.x)*step(world.x,15.1)*step(-28.24,world.y)*step(world.y,-23.3);
    bool fascia=world.y< -32.16&&world.z<27.36&&n.y<-.65;
    vec3 bounce=vec3(.176,.178,.20)+fixture*(.036+.37*wash+.08*toe);
    vec3 wall=mix(vec3(.835,.744,.626)*skyRatio,bounce,night)*relief*pores;
    wall*=.84+.16*smoothstep(.0,.65,h);
    if (material==0.) {
      float survey=sampleA.a*(1.-smoothstep(.34,.77,abs(n.z)));
      // A street camera cannot see the wall behind the open flights.
      // Keep the shadow there without painting a second staircase on it.
      if (world.x>9.1&&world.y> -28.1&&world.y< -22.7&&h>.12) survey=0.;
      paint=mix(wall,sampleA.rgb,survey*.94);
      if(n.z>.63) paint=mix(wall,vec3(.34,.395,.468),night*.32)*1.02;
      if (floorFace) paint=deck;
      if (fascia) {
        // One continuous limestone course, never the baked street sign.
        vec2 stamp=vec2((world.x-.08)/7.2,(26.746-world.z)/1.8);
        vec2 texel=vec2(.875)+clamp(stamp,vec2(-.49),vec2(.49))*vec2(.25,.0625);
        vec3 halo=texture(detailMap,texel).rgb*(1.-smoothstep(.43,.49,abs(stamp.x)));
        float underCap=smoothstep(27.106,27.27,world.z);
        float cove=exp(-8.*abs(world.z-26.119));
        paint=pores*(.973+.05*variation-.044*lines.x);
        paint*=mix(vec3(.835,.775,.677)*(1.-.54*halo.r),vec3(.195,.188,.192)+fixture*(.132+.41*cove+.14*wash),night);
        paint*=1.-.24*underCap;
        paint+=night*fixture*(1.18*halo.g+1.92*halo.b);
      }
    }
    if (material==4.||material==5.) paint=deck;
    if (material==3.) {
      float glint=pow(max(0.,1.-dot(n,facing)),3.);
      paint=mix(deck,vec3(.665,.78,.85)*(1.-night*.7),glint*.36);
    }
    if (material==1.) {
      vec3 view=mix(vec3(.275,.37,.418),vec3(.05,.087,.125),night);
      paint=mix(view,sampleA.rgb,.43*sampleA.a);
    }
    if (material==2.) paint=mix(vec3(.235,.211,.17)*(.77+.79*sun),vec3(.127,.116,.101)+fixture*.16*wash,night);
    float lit=.62+.46*sun+.17*n.z+.045*grain;
    if (material==7.) paint=mix(vec3(.669,.419,.241),vec3(.544,.324,.143),night)*lit;
    if (material==8.) paint=mix(vec3(.952,.911,.822),vec3(.666,.49,.319),night)*lit;
    if (material==9.) paint=mix(vec3(.225,.18,.132),vec3(.122,.105,.077),night)*lit;
    if (material==10.) {
      float canopy=smoothstep(.0,2.4,h);
      paint=mix(vec3(.268,.349,.112),vec3(.111,.143,.051),night)*lit*(.71+.55*grain)*(.74+.39*canopy);
      paint+=night*vec3(.126,.115,.038)*wash;
    }
    if (material==11.) paint=vec3(.74,.216,.227)*lit*(1.-night*.57);
    if (material==16.) {
      // A 305 mm going along the exposed south flights. Shade each
      // underside, riser and stone tread separately, including landings.
      vec3 finish=mix(vec3(.787,.736,.653),vec3(.26,.239,.222)+fixture*.13*wash,night)*pores;
      float top=max(0.,n.z);
      float factor=.57+.27*sun+.35*top+.046*grain;
      if (n.z<-.3) factor*=.71;
      if (world.y< -23.&&world.x>11.812&&top>.8) {
        float tread=fract((world.x-11.812)/.3048);
        if (world.y< -26.) tread=1.-tread;
        float foot=.72+.28*smoothstep(0.,.32,tread);
        factor*=mix(1.,foot+.16*smoothstep(.86,.995,tread),1.-smoothstep(.076,.285,fwidth(world.x)));
      }
      paint=finish*factor;
    }
    if (material>=17.&&material<=24.) {
      float rim=pow(clamp(1.-dot(n,facing),0.,1.),3.);
      vec3 r=reflect(-facing,n);
      float gloss=pow(max(dot(r,light),0.),12.);
      float brushed=.56+.54*sun+.2*n.z+.29*rim+.09*grain;
      vec3 bronze=vec3(.298,.231,.171)*brushed+vec3(.29,.207,.127)*gloss;
      bronze+=vec3(.103,.129,.165)*max(.0,r.z);
      paint=mix(bronze,bronze*.52+fixture*(.016+.19*wash+.145*rim),night);
      if (material==18.) paint=mix(vec3(.407,.243,.131),vec3(.245,.146,.085),night)*brushed;
      if (material==19.) paint=mix(vec3(.429,.368,.298)*brushed,vec3(1.,.818,.535),night);
      if (material==20.) paint=wall*vec3(.60,.60,.59);
      if (material==21.) paint=mix(vec3(.304,.224,.143),vec3(.147,.10,.064),night)*(.83+.38*gloss+.34*rim);
      if (material==22.) paint=mix(vec3(.126,.093,.061),vec3(.83,.526,.249),night)*(.91+.56*sun);
      if (material==23.) paint=paint*1.42+fixture*.048;
      if (material==24.) paint=wall*vec3(1.08,1.07,1.05);
    }
    // Warm rail spill and a shaded soffit make the two flights distinct.
    float sideDist=min(abs(abs(world.y+25.848)-.154),abs(abs(world.y+25.848)-2.135));
    float slotGlow=stairwell*exp(-2.5*sideDist);
    if (material!=19.&&material!=21.&&material!=22.) {
      float solar=.27+.14*sun;
      if(fascia) solar=.12;
      float contrast=material==0.&&!floorFace&&stairwell<.5?.68:1.;
      vec3 shadeTint=vec3(1.,.853,.65)*solar*shade.x*contrast;
      paint*=1.-(1.-night)*shadeTint;
      paint*=1.-shade.y*mix(.37,.27,night)*contrast;
      paint+=night*fixture*slotGlow*(.09+.272*max(.0,n.z));
    }
  }
  if (material==12.) paint=mix(vec3(.73,.69,.58),vec3(1.,.823,.55),night);
  // A single interior extends across the panes of a real opening. Keep
  // glazing and frames separate so a reflection moves as the viewer turns.
  if ((material==1.||material>=32.)&&level>=1.&&level<=7.&&abs(n.z)<.3) {
    vec3 r=reflect(-facing,n);
    float incidence=max(0.,dot(n,facing));
    float az=atan(r.x,r.y)/6.2831853;
    float el=degrees(asin(clamp(r.z,-1.,1.)));
    vec2 reflectUV=vec2(az,(192.-152.*tanh(el/13.))/832.);
    vec3 reflected=textureLod(sky,reflectUV,1.25).rgb;
    reflected=mix(reflected,vec3(.32,.42,.54)*(1.-night*.79),.29);
    if (material>=32.) {
      float index=floor(material/32.)-1.;
      vec2 cell=vec2(mod(index,2.),floor(mod(index,4.)/2.));
      float height=level==6.?22.222656:25.574219;
      vec2 uv=vec2(pane,(height-world.z)/2.176);
      vec2 offset=vec2(dot(facing.xy,vec2(-n.y,n.x)),-facing.z);
      uv=.5+(uv-.5)*.83-.18*offset;
      if (index>=4.) uv.x=1.-uv.x;
      vec2 room=clamp(uv,.008,.992)+cell;
      vec3 interior=texture(detailMap,vec2(.5,0.)+room*vec2(.25,342./2048.)).rgb;
      float lights=index==1.||index==4.||index==6.?.17:1.;
      vec3 roomLight=mix(interior*.53,interior*lights,night);
      // Each window already contains its own furnishings. Reveal a small
      // parallax shift through the pane, without repeating an entire room
      // across every bay or lighting a bedroom whose blinds are closed.
      float presence=.045+.09*(1.-incidence);
      float opening=smoothstep(.08,.39,dot(paint,vec3(.27,.60,.13)));
      roomLight*=mix(1.,.25+.84*opening,night);
      paint=mix(roomLight,paint,sampleA.a*(1.-presence));
      paint*=.84+.16*smoothstep(0.,.11,height-world.z);
    }
    float strength=(.089+.48*pow(1.-incidence,3.))*(1.-.52*night);
    paint=mix(paint,reflected,strength);
  }
  if (material==6.) paint=mix(vec3(.16,.122,.078),vec3(.033,.026,.021),night)*(.81+.45*sun);
  // Sunlit caps and light fixtures stand out above the darker recesses.
  if (level>0.&&level<8.&&material==0.&&world.z<.68) paint*=.76+.24*smoothstep(.0,.68,world.z);
  paint=mix(paint,overhead,smoothstep(.9848,.99995,back.z));
  if (selected>0.&&level==selected) {
    paint=mix(paint,vec3(1.,.79,.48),.105);
  }
  colour=vec4(paint,1.);
}`,re=`
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 attributes;
out vec3 world;
out vec2 texel;
flat out float surface;
`+tt+`
void main() {
  world=position/128.;
  texel=attributes;
  surface=attributes.y<224.?0.:attributes.y;
  vec3 p=world-centre;
  gl_Position=project(p);
}`,ae=`
precision highp float;
in vec3 world;
in vec2 texel;
flat in float surface;
out vec4 colour;
uniform sampler2D district;
`+tt+kt+$t+`
void main() {
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  float t=dot(world.xy,back.xy);
  float distanceToSite=length(world.xy);
  bool home=surface<228.;
  float opacity=1.-smoothstep(.79,.975,back.z);
  if (home) {
    float edge=17.*smoothstep(25.,56.,abs(dot(world.xy,rightAxis.xy)));
    float over=smoothstep(.155,.54,back.z);
    opacity*=mix(1.-smoothstep(2.+edge,25.+edge,t),1.,over);
    opacity*=1.-smoothstep(44.+19.*over,80.,t);
    opacity*=1.-smoothstep(98.,138.,distanceToSite);
  } else if (surface==228.||surface==229.) {
    opacity*=1.-smoothstep(31.,60.,t);
  }
  if (opacity<.08||world.z<-.17) discard;
  float sun=clamp(dot(n,normalize(vec3(-.85,-.42,.73))),0.,1.);
  vec3 c;
  if (home) {
    vec2 uv=vec2(.5+texel.x/512.,(1168.+texel.y*368./222.)/2048.);
    c=texture(detailMap,uv).rgb;
    if (surface==226.) c=texture(district,.5+vec2(world.x,-world.y)/501.6).rgb;
    if (surface==227.) c=mix(vec3(.68,.632,.562),vec3(.18,.194,.233),night);
    float contact=.58+.42*smoothstep(.0,5.2,world.z);
    c*=contact*mix(.67+.35*sun,.77+.05*n.z,night);
    vec3 ray=normalize((world-centre)*reciprocal-back);
    float depth=clarity(world.xy,ray);
    c=mix(c,vec3(.61,.66,.70)*(1.-.78*night),.125+.255*smoothstep(46.,122.,distanceToSite));
    c=mix(skyline(ray),c,depth);
    opacity*=mix(.22,1.,depth);
  } else {
    float diffuse=.48+.45*sun+.17*n.z;
    c=vec3(.097,.097,.102);
    if (surface==228.) c=vec3(.23,.235,.242);
    if (surface==229.) c=vec3(.91,.89,.82);
    if (surface==230.) c=texel.x<.5?vec3(.934,.918,.88):texel.x<1.5?vec3(.6,.61,.63):
                        texel.x<2.5?vec3(.225,.275,.34):vec3(.27,.201,.17);
    if (surface==232.) c=vec3(.098,.142,.19)+.14*max(0.,n.z);
    if (surface==233.) c=vec3(.54,.55,.55);
    if (surface==234.) c=vec3(.62,.04,.01);
    if (surface==235.) c=vec3(.89,.844,.72);
    c*=diffuse*mix(vec3(1.),vec3(.354,.325,.32),night);
    if (surface==229.) c=mix(c,vec3(1.,.83,.55),night);
    if (surface==234.) c+=night*vec3(.21,.017,.006);
    c*=.62+.38*smoothstep(-.1,.42,world.z);
  }
  colour=vec4(c,opacity);
}`;var oe=[null,"GF","MZ","F1","F2","F3","F4","F5","F6","RF"],Rt=["top","sky","walls","depth","district","ground","detail","trees","shade"],he="./free/";async function _e(a){let t=S(he+"skin.bin.gz"),e=await fetch(t,{signal:a,mode:"same-origin",headers:{Accept:"application/octet-stream"},priority:"high"});if(!e.ok)throw Error("Exterior geometry unavailable");try{let i=await e.arrayBuffer(),s=new Uint8Array(i,0,2);if(s[0]===31&&s[1]===139){let d=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));i=await new Response(d).arrayBuffer()}let r=new DataView(i,0,16),o=r.getUint32(4,!0),h=r.getUint32(8,!0),n=r.getUint32(12,!0),c=(i.byteLength-16)/8-o-h-n;if(r.getUint32(0)!==1094930995||c%3||c<300||!o||!h||h%3||!n)throw Error("Incomplete exterior geometry");return{stream:new Uint8Array(i,16),vertices:c,points:o,setting:h,trees:n}}catch(i){throw a.aborted||rt(new URL(t,location.href).href),i}}function ne([a,t],e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[o,h]=e[s],[n,c]=e[r];h>t!=c>t&&a<o+(n-o)*(t-h)/(c-h)&&(i=!i)}return i}var wt=class{constructor(t,e,i,s){this.canvas=t,this.rooms=e.filter(r=>["RF","F6","GF"].includes(r.floor)&&!r.from),this.onFrame=i,this.onError=s,this.tween=X(),this.redraw=W(()=>this.paint()),this.bearing=330,this.pitch=23,this.zoom=1,this.textures={},this.init(),this.gl&&(t.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.request?.abort(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{t===this.canvas&&(this.lost=!1,this.init(),this.gl||(this.pitch=90),this.visible&&this.retry())}))}init(){let t=this.gl=typeof DecompressionStream<"u"&&this.canvas.getContext("webgl2",{depth:!0,alpha:!1,antialias:!0,powerPreference:"low-power"});if(this.mesh=this.pick=null,this.textures={},!t){this.ctx=this.canvas.getContext("2d",{alpha:!1});return}try{if(t.getParameter(t.MAX_TEXTURE_SIZE)<4096)throw Error("Texture size limited");this.landscape=G(t,Q,Qt),this.building=G(t,xt,se),this.ids=G(t,xt,ie),this.trees=G(t,xt,ee),this.plants=G(t,Jt,te),this.neighbours=G(t,re,ae)}catch{let e=this.canvas.cloneNode(!1);this.canvas.replaceWith(e),this.canvas=e,this.gl=null,this.ctx=e.getContext("2d",{alpha:!1});return}t.disable(t.DITHER),this.aniso=t.getExtension("EXT_texture_filter_anisotropic")}get overhead(){return!this.gl||this.pitch>=89.999}get modelReady(){return!!this.mesh&&Rt.every(t=>this.textures[t]||t==="district"&&this.districtFailed)}open(t,e,i=!1,s=!1){this.visible=!0,this.interrupt(),this.canvas.hidden=!1,this.highlight(null),e&&Object.assign(this,e),this.targetTop=i,!this.gl||i&&!s?this.pitch<89.999&&Object.assign(this,{pitch:90,bearing:0,zoom:1}):!i&&this.overhead&&(this.pitch=23),this.flyOnLoad=i&&s&&!!this.gl,this.light!==t||!this.request?(this.light=t,this.retry()):this.ensure()}retry(){this.release(!0),this.request=new AbortController,this.ensure()}release(t=!1){this.request?.abort(),this.request=null,this.pending=new Set;let e=t&&!this.lost?["depth","trees","shade"]:[];if(this.gl&&!this.lost)for(let[i,s]of Object.entries(this.textures))e.includes(i)||this.gl.deleteTexture(s);this.textures=Object.fromEntries(Object.entries(this.textures).filter(([i])=>e.includes(i))),this.plan=this.district=null,this.districtFailed=!1,this.ready=!1}close(){if(this.interrupt(),this.visible=!1,this.release(),this.mesh&&!this.lost){let t=this.gl;t.deleteBuffer(this.mesh.buffer),t.deleteVertexArray(this.mesh.vao),t.deleteVertexArray(this.mesh.grove),this.mesh=null,this.pick&&(t.deleteRenderbuffer(this.pick.depth),t.deleteRenderbuffer(this.pick.colour),t.deleteFramebuffer(this.pick.frame),this.pick=null)}this.canvas.hidden=!0,delete this.canvas.dataset.quality}ensure(){if(!(!this.visible||this.lost)){if(this.gl&&(!this.overhead||this.departure)){this.modelReady||(this.ready=!1),this.mesh||this.receive("skin");for(let t of Rt.slice(1))!this.textures[t]&&!(t==="district"&&this.districtFailed)&&this.receive(t)}!this.textures.top&&!this.plan&&this.receive("top"),this.departure||this.redraw()}}async receive(t){let e=this.pending;if(e.has(t))return;e.add(t);let{signal:i}=this.request;try{if(t==="skin"){let s=await _e(i);i.aborted||this.install(s)}else{let s=t==="depth"||t==="shade",r=!this.gl||t==="top"||s?q:$,o=s?t+".png":t==="trees"?"trees.webp":(t==="walls"?"":t+"-")+this.light+".webp",h=await r(he+o,"high",i);if(!i.aborted)if(!this.gl)this[t==="top"?"plan":"district"]=h;else{let n=this.gl,c=this.textures[t]=O(n,h,t==="sky",s);s?(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)):(n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),this.aniso&&n.texParameterf(n.TEXTURE_2D,this.aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,n.getParameter(this.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))))}h.close?.()}}catch(s){if(i.aborted)return;if(t==="district")this.districtFailed=!0;else{this.onError(s);return}}finally{e.delete(t)}i.aborted||(this.departure?this.modelReady&&this.animate(...this.departure):this.redraw())}install({stream:t,vertices:e,points:i,setting:s,trees:r}){let o=this.gl,h=o.createVertexArray(),n=o.createBuffer();o.bindVertexArray(h),o.bindBuffer(o.ARRAY_BUFFER,n),o.bufferData(o.ARRAY_BUFFER,t,o.STATIC_DRAW),o.vertexAttribPointer(0,3,o.SHORT,!1,8,0),o.vertexAttribPointer(1,2,o.UNSIGNED_BYTE,!1,8,6),o.enableVertexAttribArray(0),o.enableVertexAttribArray(1);let c=o.createVertexArray();o.bindVertexArray(c);let d=(e+i+s-5)*8;o.vertexAttribPointer(2,3,o.SHORT,!1,8,d),o.vertexAttribPointer(3,2,o.UNSIGNED_BYTE,!1,8,d+6);for(let f of[2,3])o.enableVertexAttribArray(f),o.vertexAttribDivisor(f,1);o.bindVertexArray(null),this.mesh={vao:h,grove:c,buffer:n,count:e,points:i,setting:s,trees:r}}setProgram(t){let e=this.gl,{program:i,at:s}=t,{right:r,up:o,back:h,fx:n,fy:c,inv:d,target:f,shift:p}=this.basis;e.useProgram(i),e.uniform3fv(s("rightAxis"),r),e.uniform3fv(s("upAxis"),o),e.uniform3fv(s("back"),h),e.uniform2f(s("scale"),n,c),e.uniform1f(s("reciprocal"),d),e.uniform3f(s("centre"),0,0,f),e.uniform1f(s("shift"),p),e.uniform1f(s("night"),this.light==="night"?1:0),e.uniform1f(s("selected"),this.selection||0),e.uniform1i(s("overhead"),Number(this.overhead)),e.uniform1i(s("extended"),+!!this.textures.district);for(let[u,g]of["aerial","sky","walls","zmap","district","pavement","detailMap","treePhoto","shadeMap"].entries())e.uniform1i(s(g),u)}drawModel(t){let e=this.gl;e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),this.setProgram(t),e.bindVertexArray(this.mesh.vao),e.drawArrays(e.TRIANGLES,0,this.mesh.count),t===this.building&&this.pitch<85&&(e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),this.setProgram(this.neighbours),e.drawArrays(e.TRIANGLES,this.mesh.count+this.mesh.points,this.mesh.setting),this.setProgram(this.trees),e.uniform1f(this.trees.at("pointScale"),this.basis.fy*e.drawingBufferHeight/256),e.uniform1f(this.trees.at("fade"),x((85-this.pitch)/15,0,1)),e.drawArrays(e.POINTS,this.mesh.count,this.mesh.points),this.pitch<63&&(this.setProgram(this.plants),e.bindVertexArray(this.mesh.grove),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,this.mesh.trees+5)),e.disable(e.BLEND)),e.bindVertexArray(null)}flat(t,e){let i=this.ctx,{right:s,fy:r}=this.basis,o=64*e*r;if(i.save(),i.fillStyle=this.light==="day"?"#5f6b56":"#131a21",i.fillRect(0,0,t,e),i.translate(t/2,e/2),i.rotate(Math.atan2(s[1],s[0])),this.district){let h=o*1254/320;i.drawImage(this.district,-h/2,-h/2,h,h)}i.drawImage(this.plan,-o*.48,-o*.5,o,o),i.restore()}paint(){let t=this.gl,e=this.canvas;if(!this.visible||this.lost||e.hidden||this.departure||(t?!this.textures.top||!this.overhead&&!this.modelReady:!this.plan))return;let[i,s]=J(e,2560,34e5),r=[i,s,this.bearing,this.pitch,this.zoom].join("/");if(this.pose!==r&&(this.basis=Kt(this.bearing,this.pitch,i/s,this.zoom),this.pose=r),this.overhead&&!this.district&&!this.textures.district&&!this.districtFailed){let{right:o,up:h,fx:n,fy:c}=this.basis,d=f=>Math.abs(o[f])/n+Math.abs(h[f])/c;(d(0)>59||d(1)>62)&&this.receive("district")}if(t){t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,i,s),t.disable(t.DEPTH_TEST);for(let[o,h]of Rt.entries())t.activeTexture(t.TEXTURE0+o),t.bindTexture(t.TEXTURE_2D,this.textures[h]||this.textures.top);this.setProgram(this.landscape),t.drawArrays(t.TRIANGLES,0,3),this.overhead||this.drawModel(this.building)}else this.flat(i,s);this.ready=!0,Object.assign(e.dataset,{quality:"full",bearing:this.bearing.toFixed(2),pitch:this.pitch.toFixed(2),zoom:this.zoom.toFixed(2),light:this.light,camera:this.overhead?"top":"free"}),this.onFrame("full"),this.flyOnLoad&&(this.flyOnLoad=!1,this.animate(0,90,1,630))}levelAt(t){if(!this.visible||!this.ready||this.lost||this.turning)return null;let e=this.canvas.getBoundingClientRect(),i=(t.x-e.left)/e.width,s=(t.y-e.top)/e.height;if(i<0||s<0||i>=1||s>=1)return null;if(this.overhead){let{fx:f,fy:p,right:u,up:g}=this.basis,v=(2*i-1)/f,b=(1-2*s)/p,w=[18.92+v*u[0]+b*g[0],-50.73-v*u[1]-b*g[1]];return["RF","F6","GF"].find(E=>this.rooms.some(F=>F.floor===E&&ne(w,F.rings[0])&&!F.rings.slice(1).some(k=>ne(w,k))))||null}if(!this.mesh||!this.textures.depth)return null;let r=this.gl;this.pick||(this.pick={frame:r.createFramebuffer(),colour:r.createRenderbuffer(),depth:r.createRenderbuffer()});let o=this.pick;r.bindFramebuffer(r.FRAMEBUFFER,o.frame);let h=Math.min(1,950/Math.max(e.width,e.height)),n=Math.ceil(e.width*h),c=Math.ceil(e.height*h);if(n!==o.w||c!==o.h){for(let[f,p,u]of[[o.colour,r.RGBA8,r.COLOR_ATTACHMENT0],[o.depth,r.DEPTH_COMPONENT24,r.DEPTH_ATTACHMENT]])r.bindRenderbuffer(r.RENDERBUFFER,f),r.renderbufferStorage(r.RENDERBUFFER,p,n,c),r.framebufferRenderbuffer(r.FRAMEBUFFER,u,r.RENDERBUFFER,f);Object.assign(o,{w:n,h:c,pose:null})}o.pose!==this.pose&&(r.viewport(0,0,n,c),r.clear(r.COLOR_BUFFER_BIT),this.drawModel(this.ids),o.pose=this.pose);let d=new Uint8Array(4);return r.readPixels(Math.floor(i*n),c-1-Math.floor(s*c),1,1,r.RGBA,r.UNSIGNED_BYTE,d),r.bindFramebuffer(r.FRAMEBUFFER,null),oe[d[0]]||null}highlight(t){let e=oe.indexOf(t);this.selection!==e&&(this.selection=e,this.overhead||this.redraw())}resize(){this.redraw()}interrupt(){this.tween.stop(),this.departure=null,this.turning=this.flyOnLoad=!1}pan(t,e){this.interrupt(),this.turning=!0;let i=1/Math.sqrt(this.zoom);this.bearing=I(this.bearing-t*168/Math.max(500,this.canvas.clientWidth)*i),this.gl&&(this.pitch=x(this.pitch-e*148/Math.max(460,this.canvas.clientHeight)*i,Y,90)),this.ensure()}magnify(t){this.zoom=x(this.zoom*t,.64,3.6),this.redraw()}settle(){this.turning=!1,this.ensure()}animate(t,e,i,s=340){let{bearing:r,pitch:o,zoom:h}=this;if(this.interrupt(),this.turning=!0,this.gl&&e<89.999&&!this.modelReady){this.departure=[t,e,i,s],this.ensure();return}this.tween.to(n=>{this.turning=n<1,this.bearing=I(r+n*M(t-r)),this.pitch=this.gl?o+(x(e,Y,90)-o)*n:90,this.zoom=h+(i-h)*n,this.ensure()},s)}move(t,e=0){this.animate(this.bearing+t,this.pitch+e,this.zoom)}reset(){this.overhead||this.targetTop?this.animate(0,90,1):this.animate(330,23,1)}};var Pe=`
precision highp float;
uniform vec4 camera; // focal length, aspect, vertical offset, radius/depthScale
uniform vec3 district; // far and near inverse depth thresholds, source height
uniform vec2 turn;
uniform sampler2D zmap;
uniform vec4 crop;
uniform ivec2 grid;
out vec2 source;
out vec2 local;
void main() {
  ivec2 ij=ivec2(gl_VertexID%(grid.x+1),gl_VertexID/(grid.x+1));
  local=vec2(ij)/vec2(grid);
  vec2 inset=vec2(.5)/vec2(textureSize(zmap,0));
  vec2 zUV=crop.xy+clamp(local*crop.zw,inset,crop.zw-inset);
  float r=textureLod(zmap,zUV,0.).r*camera.w;
  // The horizon plate replaces the far district. It must turn at infinity,
  // without inheriting silhouettes from those hidden towers' depth.
  float row=.5+(local.y-.5)*district.z;
  float sky=(1.-smoothstep(.43,.505,row))*(1.-smoothstep(district.x,district.y,r));
  r*=1.-sky;
  float x=(local.x-.5)/camera.x;
  float y=(.5-local.y)/(camera.x*camera.y)+camera.z;
  float X=turn.x*x-turn.y*(r-1.);
  float Z=r-turn.y*x-turn.x*(r-1.);
  // Offscreen surfaces have positive Y downward, like the source rows.
  // Preserve the close road surface in the eye-height camera too.
  float nearScale=min(.36,1.44/camera.w);
  gl_Position=vec4(2.*camera.x*X,-2.*camera.x*camera.y*(y-camera.z*Z),Z-nearScale*r,Z);
  source=crop.xy+local*crop.zw;
}`,Ie=`
precision highp float;
uniform sampler2D image;
uniform vec4 crop;
uniform float area;
in vec2 source;
in vec2 local;
out vec4 color;
void main() {
  vec2 inset=vec2(.5)/vec2(textureSize(image,0));
  vec2 st=clamp(source,crop.xy+inset,crop.xy+crop.zw-inset);
  // Foreshortened and disoccluded triangles must cede to the other view.
  float jacobian=abs(dFdx(local.x)*dFdy(local.y)-dFdy(local.x)*dFdx(local.y))*area;
  float trust=smoothstep(.06,.78,jacobian)*(1.-smoothstep(2.,5.,jacobian));
  // Premultiply before the framebuffer is filtered at coverage boundaries.
  float weight=.06+.94*trust;
  color=vec4(texture(image,st).rgb*weight,weight);
}`,Ue=`
precision highp float;
in vec2 uv;
uniform sampler2D first;
uniform sampler2D second;
uniform sampler2D background;
uniform sampler2D floors;
uniform vec3 highlight;
uniform vec4 crop;
uniform vec4 windowSize;
uniform float blend;
uniform bool still;
out vec4 colour;

vec3 original(vec2 st) {
  vec2 pad=vec2(.5)/vec2(textureSize(background,0));
  return texture(background,clamp(crop.xy+st*crop.zw,crop.xy+pad,crop.xy+crop.zw-pad)).rgb;
}
// On small displays several source pixels cover one output pixel. Integrate
// that footprint so fine stone joints and railings do not break into dots.
// At native size use the original sample. The motion pass stays unchanged.
vec3 photograph(vec2 st) {
  vec2 size=vec2(textureSize(background,0));
  vec2 span=fwidth(st)*size;
  float scale=max(span.x,span.y);
  if (scale<=1.15) return original(st);
  if (scale>3.) {
    vec2 stepUV=min(span/3.,max(vec2(0.),(span-1.)*.5))/size;
    vec3 sum=vec3(0.);
    for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++)
      sum+=original(st+vec2(x,y)*stepUV);
    return sum/9.;
  }
  vec2 d=min(span*.25,max(vec2(0.),(span-1.)*.5))/size;
  return .25*(original(st+d)+original(st-d)+original(st+vec2(d.x,-d.y))+original(st+vec2(-d.x,d.y)));
}
void main() {
  vec2 p=uv-.5;
  vec2 pt=.5+p*windowSize.xy;
  pt.x-=p.x*p.x*p.x*windowSize.z;
  pt.y+=windowSize.w;
  vec3 rgb;
  if (blend<0.) rgb=still?photograph(pt):original(pt);
  else {
    vec4 a=texture(first,pt), b=texture(second,pt);
    vec2 weight=vec2((1.-blend)*a.a,blend*b.a);
    float total=weight.x+weight.y;
    rgb=total<.001?original(pt):mix(a.rgb,b.rgb,blend)/total;
  }
  if (highlight.z>0.) {
    vec2 at=.5+(pt-.5)*highlight.xy;
    vec2 px=1./vec2(textureSize(floors,0));
    float level=texture(floors,at).r;
    if (abs(level-highlight.z)<.01) {
      float top=texture(floors,at-vec2(0.,px.y)).r;
      float bottom=texture(floors,at+vec2(0.,px.y)).r;
      float edge=step(.01,max(abs(top-level),abs(bottom-level)));
      rgb=mix(rgb,vec3(1.,.808,.52),mix(.30,.96,edge));
    }
  }
  colour=vec4(rgb,1.);
}`,Lt=[0,0,1,1];function St(a,t,e,i=!1){let s=a/e,r=e<1,o=s>1?r?1/s:Math.max(i?.92:.84,1/s):1,h=Math.min(1.22,Math.max(r?.84:.73,o*s)),n=r||i?0:Math.min(.044,(1-o)*.32);return[h/t,o/t,Math.max(0,h-1)*4/t,n/t]}function le(a,t,e){let i=a.createBuffer();a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,i);let s=new Uint32Array(t*e*6),r=0;for(let o=0;o<e;o++)for(let h=0;h<t;h++){let n=o*(t+1)+h;s[r++]=n,s[r++]=n+1,s[r++]=n+t+1,s[r++]=n+1,s[r++]=n+t+2,s[r++]=n+t+1}return a.bufferData(a.ELEMENT_ARRAY_BUFFER,s,a.STATIC_DRAW),{nx:t,ny:e,id:i,count:r}}function ce(a,t,e){let i=a.createFramebuffer(),s=a.createTexture();a.bindTexture(a.TEXTURE_2D,s),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,t,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);let r=a.createRenderbuffer();if(a.bindRenderbuffer(a.RENDERBUFFER,r),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,t,e),a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,s,0),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,r),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw Error("Camera buffer unavailable");return a.bindFramebuffer(a.FRAMEBUFFER,null),{frame:i,tex:s,dispose(){a.deleteFramebuffer(i),a.deleteTexture(s),a.deleteRenderbuffer(r)}}}var et=class{constructor(t,e){this.canvas=t,this.profile={...e},this.original={...e};let i=this.gl=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!i){this.ctx=t.getContext("2d",{alpha:!1});return}this.warp=G(i,Pe,Ie),this.mix=G(i,Q,Ue),i.clearColor(0,0,0,0),i.depthFunc(i.LEQUAL)}prepareMotion(){let t=this.gl,{motionSize:[e,i],depthSize:s,ringSize:r}=this.profile;this.width===e&&this.height===i||(this.releaseMotion(),this.width=e,this.height=i,this.surfaces=[ce(t,e,i),ce(t,e,i)],this.grids=[le(t,...r.map(o=>2*Math.floor(o/3))),le(t,...s.map(o=>o/2))])}releaseMotion(){if(this.surfaces){for(let t of this.surfaces)t.dispose();for(let t of this.grids)this.gl.deleteBuffer(t.id);this.surfaces=this.grids=null,this.width=this.height=0}}upload(t,e){let i=this.gl;if(i){i.activeTexture(i.TEXTURE0);let s;try{s=O(i,t)}finally{t.close?.()}let r={color:s,z:null,setDepth(o){i.activeTexture(i.TEXTURE0),this.z=O(i,o,!1,!0)},dispose(){i.deleteTexture(s),this.z&&i.deleteTexture(this.z)}};return e&&r.setDepth(e),r}return{img:t,dispose(){t.close?.()}}}bind(t,e){let i=this.gl;i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,e)}get gateScale(){let t=this.original.lens/this.profile.lens;return[t,t*this.original.aspect/this.profile.aspect]}point({x:t,y:e},i){let s=this.canvas,r=s.getBoundingClientRect(),o=(t-r.left)/r.width-.5,h=(e-r.top)/r.height-.5,[n,c,d,f]=St(s.width/s.height,i,this.profile.aspect,!!this.profile.limits),[p,u]=this.gateScale,g=this.gl?o*n-o*o*o*d:o*Math.min(n,1);return[.5+p*g,.5+u*(h*c+f)]}highlight(t,e){let i=this.gl;i&&(this.regions!==t&&(this.floorTexture&&i.deleteTexture(this.floorTexture),this.floorTexture=null,this.regions=t,t&&(i.activeTexture(i.TEXTURE3),this.floorTexture=O(i,t,!1,!0),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST))),this.code=e)}project(t,e,i){let s=this.gl,{program:r,at:o}=this.warp,{lens:h,aspect:n,centre:c,height:d,radius:f,depthScale:p}=this.profile,u=this.grids[t.crop?0:1];s.bindFramebuffer(s.FRAMEBUFFER,this.surfaces[i].frame),s.viewport(0,0,this.width,this.height),s.enable(s.DEPTH_TEST),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT),s.useProgram(r),this.bind(0,t.color),this.bind(1,t.z),s.uniform1i(o("image"),0),s.uniform1i(o("zmap"),1),s.uniform1f(o("area"),this.width*this.height),s.uniform4fv(o("crop"),t.crop||Lt),s.uniform4f(o("camera"),h/36,n,(c[2]-d)/f,f/p),this.profile.limits?s.uniform3f(o("district"),0,.001,1):s.uniform3f(o("district"),f/302,f/187,this.gateScale[1]),s.uniform2f(o("turn"),Math.cos(e*z),Math.sin(e*z)),s.uniform2i(o("grid"),u.nx,u.ny),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,u.id),s.drawElements(s.TRIANGLES,u.count,s.UNSIGNED_INT,0)}paint(t,e,i,s,r,o){let h=this.gl,[n,c]=J(this.canvas,o?1650:2880,o?175e4:48e5),d=St(n/c,r,this.profile.aspect,!!this.profile.limits);if(!h){let{img:g,crop:v=Lt}=t,b=g.width*v[2],w=g.height*v[3],E=b*Math.min(d[0],1),F=w*Math.min(d[1],1);this.ctx.drawImage(g,g.width*v[0]+(b-E)*.5,g.height*v[1]+x((w-F)*.5+d[3]*w,0,w-F),E,F,0,0,n,c);return}let f=-1;t.z&&Math.abs(i)>.008&&Math.abs(i)<7&&(this.prepareMotion(),this.project(t,i,0),f=0,e?.z&&i*s<0&&Math.abs(s)<7&&(this.project(e,s,1),f=i/(i-s),f=f*f*(3-2*f)));let{program:p,at:u}=this.mix;h.bindFramebuffer(h.FRAMEBUFFER,null),h.disable(h.DEPTH_TEST),h.viewport(0,0,n,c),h.useProgram(p),f>=0&&(this.bind(0,this.surfaces[0].tex),this.bind(1,this.surfaces[1].tex)),this.bind(2,t.color),h.uniform1i(u("first"),f<0?2:0),h.uniform1i(u("second"),f<0?2:1),h.uniform1i(u("background"),2),this.code&&this.floorTexture?(this.bind(3,this.floorTexture),h.uniform1i(u("floors"),3),h.uniform3f(u("highlight"),...this.gateScale,this.code/255)):(h.uniform1i(u("floors"),2),h.uniform3f(u("highlight"),0,0,0)),h.uniform1f(u("blend"),f),h.uniform1i(u("still"),t.full&&!o?1:0),h.uniform4fv(u("windowSize"),d),h.uniform4fv(u("crop"),t.crop||Lt),h.drawArrays(h.TRIANGLES,0,3)}};var Be=(a,t)=>a+"-"+String(t).padStart(3,"0"),Dt=(a,t)=>a.reduce((e,i)=>Math.abs(M(e-t))<=Math.abs(M(i-t))?e:i),de=()=>navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType),fe=a=>a.clientWidth<1.36*a.clientHeight?"portrait":"landscape",yt=class{constructor(t,e,i,s){this.canvas=t,this.profile=e,this.onFrame=i,this.onError=s,this.bearing=e.start,this.zoom=1,this.saved=new Map,this.light="day",this.generation=0,this.tween=X(),this.redraw=W(()=>this.paint(),!0),this.view=new et(t,e),this.release(),t.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.release()}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.view=new et(t,this.profile),this.visible&&this.open(this.light)})}release(){this.generation++,this.tween.stop(),clearTimeout(this.timer),clearTimeout(this.warmup),this.warming=!1,this.timer=0;for(let t of this.pending?.values()||[])t.control.abort();this.selection?.control.abort(),this.lastChange=0;for(let t of this.cache?.values()||[])t.dispose();this.atlas?.dispose(),this.sharp?.dispose(),this.view.highlight(null,0),this.selection=null,delete this.canvas.dataset.pick,this.cache=new Map,this.pending=new Map,this.errors=new Set,this.atlas=this.sharp=null,this.atlasFrames=new Map}open(t,e=this.profile){this.release(),e!==this.profile&&(this.saved.set(this.profile,{bearing:this.bearing,zoom:this.zoom}),this.profile=e,Object.assign(this,this.saved.get(e)||{bearing:e.start,zoom:1})),this.visible=!0,this.light=t,this.gate=fe(this.canvas);let i=e.limits?"front":"orbit";this.base="./"+i+"/"+this.gate+"/",this.view.original=e,this.view.profile={...e,...e.gates[this.gate]},this.canvas.dataset.camera=i,this.canvas.dataset.gate=this.gate,this.frames=this.profile.frames[this.light],this.ring=this.frames.filter(s=>s%6===0),this.turning=!1,delete this.canvas.dataset.quality,this.bearing=this.nearest(),this.lastWanted=this.nearest(),this.retry()}retry(){this.errors.clear(),this.load("motion",this.lastWanted),this.load("full",this.lastWanted)}warm(){clearTimeout(this.warmup),this.warming=!0,this.atlas||this.load("ring"),this.prefetch()}afterFocus(){this.warming||de()||navigator.onLine===!1||(this.warmup=setTimeout(()=>{!document.hidden&&navigator.onLine!==!1&&this.warm()},150))}close(){this.visible=!1,this.release(),this.view.releaseMotion()}resize(){this.visible&&this.gate!==fe(this.canvas)?this.open(this.light):this.redraw()}nearest(){return Dt(this.frames,this.bearing)}async prepareSelection(t){if(!this.profile.floors||this.selection?.n===t)return;this.selection?.control.abort();let e=this.selection={n:t,control:new AbortController};delete this.canvas.dataset.pick,this.view.highlight(null,0);try{let i=await q(this.base+"../pick/"+String(t).padStart(3,"0")+".png","auto",e.control.signal);if(e!==this.selection)return;let s=document.createElement("canvas");s.width=i.width,s.height=i.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0),e.ctx=r,this.canvas.dataset.pick=t}catch{e===this.selection&&(this.selection=null)}}levelAt(t){let e=this.selection;if(!e?.ctx||!this.visible||this.turning||this.lost||Math.abs(M(e.n-this.bearing))>.008||+this.canvas.dataset.frame!==e.n)return null;let[i,s]=this.view.point(t,this.zoom);if(i<0||i>=1||s<0||s>=1)return null;let{ctx:r}=e,o=r.getImageData(Math.floor(i*r.canvas.width),Math.floor(s*r.canvas.height),1,1).data[0];return this.profile.floors[o/32-1]||null}highlight(t){if(!this.selection?.ctx||this.selection.floor===t)return;this.selection.floor=t;let e=(this.profile.floors.indexOf(t)+1)*32;this.view.highlight(this.selection.ctx.canvas,e),this.redraw()}async load(t,e){let i=this.generation,s=t==="ring"?t:Be(this.light,e),r=t+"_"+s;if(this.pending.has(r)||this.errors.has(r)||!this.visible||this.lost||(t==="full"&&this.prepareSelection(e),t==="motion"&&this.cache.has(e)||t==="full"&&this.sharp?.n===e))return;let o=new AbortController;this.pending.set(r,{layer:t,n:e,control:o});let h=t==="ring"?this.base+"ring/"+this.light:this.base+t+"/"+s,n=t==="ring"?h:this.base+"depth/"+s,c=t==="full"||e===this.lastWanted?"high":t==="ring"?"auto":"low";try{let d=t==="full"||!this.view.gl?null:q(n+".png",c,o.signal).catch(()=>null),p=await(t==="motion"?q:$)(h+".webp",c,o.signal);if(i!==this.generation||o.signal.aborted||t==="full"&&e!==this.nearest()){p.close?.();return}let u=this.view.upload(p);if(t==="ring"){this.atlas=u;let g=Math.ceil(this.ring.length/10);this.ring.forEach((v,b)=>this.atlasFrames.set(v,{...u,n:v,crop:[b%10/10,Math.floor(b/10)/g,.1,1/g]}))}else if(t==="motion"){if(u.n=e,this.cache.set(e,u),this.cache.size>12){let g=Dt([...this.cache.keys()],I(this.bearing+180));this.cache.get(g).dispose(),this.cache.delete(g)}}else this.sharp?.dispose(),this.sharp={...u,n:e,full:!0},this.afterFocus();if((t==="full"||this.turning||+this.canvas.dataset.frame!==this.lastWanted||!this.canvas.dataset.quality)&&this.redraw(),d){let g=await d;if(!g||i!==this.generation||o.signal.aborted||t==="motion"&&this.cache.get(e)!==u)return;if(u.setDepth(g),t==="ring")for(let v of this.atlasFrames.values())v.z=u.z;this.turning&&this.redraw()}}catch(d){if(i!==this.generation||o.signal.aborted)return;t!=="full"&&this.errors.add(r),t==="full"&&e===this.nearest()&&(this.afterFocus(),this.onError(d,!!(this.cache.size||this.atlas)))}finally{i===this.generation&&this.pending.get(r)?.control===o&&(this.pending.delete(r),this.warming&&t!=="full"&&this.prefetch())}}prefetch(){if(!this.visible||this.lost||this.timer)return;let t=this.frames,e=t.indexOf(this.lastWanted);if(this.load("motion",this.lastWanted),!this.warming||document.hidden||navigator.onLine===!1)return;let i=de()?1:3;for(let s of[1,-1,2,-2,3,-3]){if(Math.abs(s)>i||this.pending.size>=5)break;let r=t[(e+s+t.length)%t.length];Math.abs(M(r-this.bearing))<=this.profile.step*3.6&&this.load("motion",r)}}setTurn(t){this.profile.limits&&(t=x(t,...this.profile.limits)),this.bearing=I(t);let e=this.nearest();if(!this.warming&&this.turning&&this.warm(),e!==this.lastWanted){this.lastWanted=e;for(let[s,r]of this.pending)r.layer==="ring"||Math.abs(M(r.n-e))<=this.profile.step*(r.layer==="full"?1:4)||(this.pending.delete(s),r.control.abort());let i=performance.now();this.turning&&this.atlas&&i-this.lastChange<58?(clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=0,this.prefetch()},90)):this.fetchNearby(),this.lastChange=i}this.redraw()}fetchNearby(){clearTimeout(this.timer),this.timer=0,this.prefetch()}interrupt(){this.tween.stop(),this.turning=!1}pan(t){this.turning=!0;let e=!!this.profile.limits,i=t*(e?54:168)/Math.max(510,this.canvas.clientWidth)/Math.sqrt(this.zoom);this.setTurn((e?M(this.bearing):this.bearing)-i)}settle(){if(!this.visible)return;let t=this.nearest();this.load("full",t),this.fetchNearby(),this.turning&&Math.abs(M(t-this.bearing))>.008?this.animate(t,125):(this.interrupt(),this.setTurn(this.profile.limits?M(t):t))}animate(t,e=510,i=!1){this.interrupt();let s=this.profile.limits?M(this.bearing):this.bearing,r=this.zoom;this.turning=!0;let o=Dt(this.frames,t);this.tween.to(h=>{this.turning=h<1,i&&(this.zoom=r+(1-r)*h),this.setTurn(s+M(o-s)*h),h===1&&this.load("full",o)},e)}move(t){this.profile.limits?this.animate(x(M(this.bearing)+t/5,...this.profile.limits),380):this.animate(this.bearing+t)}reset(){this.animate(this.profile.start,460,!0)}magnify(t){this.zoom=x(this.zoom*t,1,2.35),this.redraw()}paint(){if(!this.visible||this.canvas.hidden||this.lost)return;let t=this.bearing,e,i,s;if(this.sharp&&Math.abs(M(t-this.sharp.n))<.008)e=this.sharp,s="full";else{let r=1/0,o=1/0;for(let h of this.frames){let n=this.cache.get(h)||this.atlasFrames.get(h);if(!n)continue;let c=M(t-h);c>=0&&c<r&&(r=c,e=n),c<0&&-c<o&&(o=-c,i=n)}if(o<r&&([e,i]=[i,e]),!e)return;s=e.crop?"ring":"motion"}this.view.paint(e,i,M(t-e.n),i?M(t-i.n):0,this.zoom,this.turning),Object.assign(this.canvas.dataset,{bearing:t.toFixed(2),frame:e.n,light:this.light,zoom:this.zoom.toFixed(2),quality:s}),this.onFrame(this.light,s)}};var qe=`
precision highp float;
in vec2 uv;
out vec4 colour;
uniform sampler2D scene;
uniform vec4 lens;   // focal length, compression, vertical scale, aspect
uniform vec2 view;   // bearing, elevation
uniform float squeeze;
uniform float handedness;
const float pi=3.14159265;
void main() {
  vec2 p=uv-0.5;
  float a=atan(p.x,(1.0+lens.y)*lens.x);
  float theta=a+asin(lens.y*sin(a));
  float c=cos(theta), s=sin(theta);
  // Shift the horizon for small inclinations, as on the exterior camera.
  // As the viewer looks up or down, transition to a true spherical turn.
  float offset=clamp(view.y,-.245,.245)*(1.-smoothstep(.245,1.32,abs(view.y)));
  float h=(-p.y*lens.z/(lens.w*lens.x)+tan(offset))*mix(1.,(c+lens.y)/(1.+lens.y),squeeze);
  float v=sin(view.y-offset), u=cos(view.y-offset);
  vec3 ray=vec3(u*c-v*h,s,u*h+v*c);
  float longitude=atan(ray.y,ray.x)+view.x;
  float latitude=atan(ray.z,length(ray.xy));
  vec2 coord=vec2(.5+handedness*longitude/(2.*pi),.5-latitude/pi);
  // U repeats on the photograph, including when crossing the opposite meridian.
  vec2 du=dFdx(coord), dv=dFdy(coord);
  du.x-=round(du.x); dv.x-=round(dv.x);
  colour=textureGrad(scene,coord,du,dv);
}`;function ue(a,t,e=1){let i=x((1.65-t)/1.17,0,1),s=x((t-1.85)*12,0,12),r=a.angle+s-i*(16+(a.angle-112)*.24),o=a.exterior?0:.6+.19*i,h=a.exterior?124:Math.min(146,141-i*18+s),n=x(r/e,43,h),c=n*z/2,d=(Math.cos(c)+o)/(2*(1+o)*Math.sin(c)),f=a.exterior?1:x(1.19+.08*(t-1.7)-.21*i,.82,1.36);return{field:n,base:r,f:d,d:o,vertical:f,aspect:t,squeeze:a.exterior?1:.37}}function pe(a,t,e,i,s){let r=M(i-t)*z,o=s*z,h=e*z;if(a.span)return Math.abs(r)>=a.field*z/2?null:[.5+a.f*(1+a.d)*Math.sin(r)/(Math.cos(r)+a.d),(.5-s/180-a.top)/a.span];let n=x((Math.abs(h)-.245)/(1.32-.245),0,1),c=x(h,-.245,.245)*(1-n*n*(3-2*n)),d=Math.cos(h-c),f=Math.sin(h-c),p=Math.cos(r)*Math.cos(o),u=Math.sin(r)*Math.cos(o),g=Math.sin(o),v=d*p+f*g,b=d*g-f*p,w=Math.hypot(v,u);if(w<.001||Math.abs(Math.atan2(u,v))>=a.field*z*.5)return null;let E=1-a.squeeze+a.squeeze*(v/w+a.d)/(1+a.d);return[.5+a.f*(1+a.d)*u/(a.d*w+v),.5+(Math.tan(c)-b/(w*E))*a.aspect*a.f/a.vertical]}var K=new Map,me=a=>"./preview/"+a+".webp",ot;function nt(a=[],t=320){clearTimeout(ot),ot=null;let e=navigator.connection;if(!a.length||navigator.onLine===!1||e?.saveData||/2g|3g/.test(e?.effectiveType))return;let i=ot=setTimeout(async()=>{for(let s of new Set(a)){if(document.hidden||i!==ot)return;if(!K.has(s))try{let r=await q(me(s),"low");if(i!==ot)return;K.set(s,r),K.size>4&&K.delete(K.keys().next().value)}catch{}}},t)}function Ge(a,t,e,i,s,r){let{width:o,height:h}=a.canvas;a.save(),r&&(a.translate(o,0),a.scale(-1,1),i=-i);let{f:n,d:c,vertical:d,aspect:f}=e,p=w=>{let E=Math.atan((w/o-.5)/((1+c)*n));return(E+Math.asin(c*Math.sin(E)))/(2*Math.PI)},u=Math.min(.96,2*Math.atan(.5*d/(n*f))/Math.PI),g=x(.5-s/180-u/2,0,1-u);e.span=u,e.top=g;let v=.5+i/360,b=Math.max(1,Math.round(o/650));for(let w=0;w<o;w+=b){let E=v+p(w),F=v+p(w+b),k=E-Math.floor(E),D=F-E,m=Math.min(D,1-k),y=(T,R,L,H)=>a.drawImage(t,T*t.width,g*t.height,R*t.width,u*t.height,L,0,H,h);y(k,m,w,b*m/D),m<D&&y(0,D-m,w+b*m/D,b*(1-m/D))}a.restore()}var Et=class{constructor(t,e,i){this.canvas=t,this.onFrame=e,this.onError=i,this.tween=X(),this.redraw=W(()=>this.paint(),!0),this.version=0,this.visible=!1,this.init(),t.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.init(),this.image&&this.setTexture(this.image),this.redraw()})}init(){let t=this.gl=this.canvas.getContext("webgl2",{antialias:!1,depth:!1,alpha:!1,powerPreference:"low-power"});this.tex=null,t?this.pass=G(t,Q,qe):this.ctx=this.canvas.getContext("2d",{alpha:!1})}setTexture(t){this.image!==t&&this.image?.close?.(),this.image=t;let e=this.gl;!e||this.lost||(this.tex&&e.deleteTexture(this.tex),this.tex=O(e,t,!0),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR))}open(t,e,i,s){let r=++this.version;if(this.request?.abort(),this.visible=!0,this.ready=i,this.spec=e,this.tween.stop(),this.yaw=s?.yaw??e.yaw,this.pitch=s?.pitch??e.pitch,this.zoom=s?.zoom??1,t===this.key&&this.full&&this.image){this.redraw(),i(!0);return}this.key=t,this.full=!1,this.current=!1,delete this.canvas.dataset.view,delete this.canvas.dataset.quality,this.receive(r)}retry(){!this.visible||this.full||this.receive(++this.version)}async receive(t){let e=this.key,{signal:i}=this.request=new AbortController,s=(o,h)=>{if(t!==this.version||this.full){o.close?.();return}this.setTexture(o),this.current=!0,this.full=h,this.canvas.dataset.quality=h?"full":"preview",this.redraw(),this.ready(h)};!this.current&&K.has(e)&&s(K.get(e),!1);let r=this.current?null:q(me(e),"high",i).then(o=>s(o,!1)).catch(()=>{});try{s(await $("./rooms/"+e+".webp","high",i),!0)}catch(o){await r,t===this.version&&this.onError(o,this.current)}}close(){++this.version,this.request?.abort(),this.visible=!1,this.tween.stop(),this.tex&&!this.lost&&this.gl.deleteTexture(this.tex),this.image?.close?.(),this.tex=this.key=this.image=null}get lens(){return ue(this.spec,this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight),this.zoom)}pan(t,e){let{field:i,f:s,vertical:r}=this.lens,o=Math.max(1,this.canvas.clientWidth);this.yaw=I(this.yaw-t*i/o),this.pitch=x(this.pitch+e*r/(o*s*z),-87,87),this.redraw()}move(t,e=0){let{yaw:i,pitch:s}=this;this.tween.to(r=>{this.yaw=I(i+t*r),this.pitch=x(s+e*r,-87,87),this.redraw()})}magnify(t){let{base:e,field:i}=this.lens,s=ue(this.spec,this.lens.aspect,e/i*t);this.zoom=e/s.field,this.redraw()}reset(){let{yaw:t,pitch:e,zoom:i,spec:s}=this;this.tween.to(r=>{this.yaw=I(t+M(s.yaw-t)*r),this.pitch=e*(1-r)+s.pitch*r,this.zoom=i*(1-r)+r,this.redraw()},350)}paint(){if(!this.visible||this.canvas.hidden||!this.image||!this.current||this.lost)return;let t=this.gl,[e,i]=J(this.canvas,t?2880:1700,t?47e5:2e6),s=this.lens;if(t){let{program:r,at:o}=this.pass;t.viewport(0,0,e,i),t.useProgram(r),t.bindTexture(t.TEXTURE_2D,this.tex),t.uniform4f(o("lens"),s.f,s.d,s.vertical,s.aspect),t.uniform1f(o("squeeze"),s.squeeze),t.uniform1f(o("handedness"),this.spec.mirror?-1:1),t.uniform2f(o("view"),this.yaw*z,this.pitch*z),t.drawArrays(t.TRIANGLES,0,3)}else Ge(this.ctx,this.image,s,this.yaw,this.pitch,this.spec.mirror);this.canvas.dataset.mirrored=String(!!this.spec.mirror),this.canvas.dataset.field=s.field.toFixed(2),this.canvas.dataset.yaw=I(this.yaw).toFixed(2),this.canvas.dataset.pitch=this.pitch.toFixed(2),this.canvas.dataset.view=this.key,this.onFrame(s,this.yaw,this.pitch)}};var ge={"bath-standard":[16,32],"bath-417":[15,31],"bath-425":[13,32],"bath-431":[9,22],"bath-432":[16,31],"stair-retail":[10,16],"stair-retail-west":[14,23],"stair-bottom":[17,28],"stair-basement":[17,28],"stair-basement-west":[10,20],"stair-hotel":[12,27],"stair-hotel-west":[10,20],housekeeping:[10,17],"service-large":[6,8],"service-small":[16,27],meeting:[11,23],store:[18,31],roof:[4,9]};function Ce(a,t,e){if(a.use==="hotel-room")return t.use==="toilet"?[a.image==="guest-long"?9:4.9,17]:[8,13];if(!(a.use==="stair"&&a.floor!==t.floor)){if(ge[a.image])return ge[a.image];if(a.use==="shop"&&t.use!=="mezzanine")return[17,29];if(a.image==="reception")return t.use==="steps"?[17,19]:[7,16];if(a.image==="atrium"&&e===180)return[22,20];if(a.image==="steps-hotel"&&t.use==="reception")return[9,9];if(a.image==="steps-main"&&t.use==="corridor")return[8,8];if(a.image==="cinema-01")return[6,11];if(a.image==="cinema-02")return t.use==="lobby"?[7,15]:[6,15];if(a.image==="cinema-03")return[9,16];if(a.image==="multiplex"&&t.use==="cinema")return e?[4,9]:[21,17];if(a.image==="cinema-passage"&&!e)return[26,25];if(a.image==="lift-lobby"&&Math.abs(e)===33)return[13,23];if(a.image==="hotel-cross"&&t.use==="corridor")return[20,23];if(a.image==="hotel-cross"&&t.use==="lobby")return[6,6];if(a.image==="hotel-inner"&&t.use!=="hotel-room")return[3,5];if(a.image==="hotel-corridor"&&t.use!=="hotel-room")return t.use==="stair"?[3,4]:[6,4];if(a.image==="lobby-north"&&a.floor!==t.floor)return[8,15];if(a.image==="dining-corridor"&&Math.abs(e)>140)return[10,17];if(a.image==="pantry")return[5,7];if(a.image==="pool"&&t.use==="stair")return[8,14];if(a.image==="terrace"&&t.use==="pool")return[16,7];if(a.image==="terrace"&&t.use==="services")return[5,14];if(t.use==="hotel-room"){if(a.image==="hotel-inner")return Math.abs(e)>80?[15,30]:[3,10];if(a.image==="hotel-cross")return Math.abs(e)>80?[13,28]:[3,11];if(a.image==="hotel-corridor")return Math.abs(e)>140?[6,24]:[3,10]}if(a.image==="banquet"||a.image==="terrace-banquet")return[8,13];if(a.image==="lawn"&&t.use==="banquet")return[8,11];if(a.image==="terrace"&&t.use==="stair")return[7,11];if(a.image==="service-passage"&&t.use==="service-room")return[6,16]}}function He(a,t){return a.use==="hotel-room"?t.use==="toilet"?"Bathroom":"Corridor":a.use==="toilet"?"Bedroom":a.image==="reception"&&t.use==="steps"?"Entrance":a.image==="steps-hotel"&&t.use==="reception"?"Reception":a.image==="atrium"&&t.id==="GF:steps-03"?"Main exit":a.use==="shop"&&t.use!=="mezzanine"?t.floor==="F2"?"Cinema lobby":"Gallery":t.use==="mezzanine"?"Mezzanine":a.use==="mezzanine"?"Shop floor":t.use==="pool"?"Pool deck":a.image==="terrace"&&t.use==="services"?"Service hall":a.image==="pool"&&t.use==="terrace-restaurant"?"Dining terrace":t.use==="stair"&&a.use==="stair"?(t.elevation<a.elevation?"Down to ":"Up to ")+t.floor:t.use==="corridor"&&t.name.startsWith("Guest")?"Corridor "+t.id.slice(-1):t.use==="lobby"&&t.floor!==a.floor?"Lift to "+t.floor:V(t)}function Ne({f:a,d:t,vertical:e,aspect:i,squeeze:s,span:r,top:o},h,n,c,d){let f=Math.atan2(c-.5,(1+t)*a),p=f+Math.asin(t*Math.sin(f)),u=Math.cos(p);if(r)return[h+p/z,180*(.5-o-d*r)];let g=n*z,v=x((Math.abs(g)-.245)/1.075,0,1),b=x(g,-.245,.245)*(1-v*v*(3-2*v)),w=((.5-d)*e/(i*a)+Math.tan(b))*(1-s+s*(u+t)/(1+t)),E=Math.cos(g-b)*u-Math.sin(g-b)*w,F=Math.cos(g-b)*w+Math.sin(g-b)*u;return[h+Math.atan2(Math.sin(p),E)/z,Math.atan2(F,Math.hypot(E,Math.sin(p)))/z]}var Mt=class{constructor(t){this.surface=t}open(t,e){this.active=null,this.entries=e.map(([r,o,h])=>{let n=He(t,r),c=Ce(t,r,o),d=document.createElement("a");d.className="hotspot",d.href=C(r);let f=c?"door":r.elevation<t.elevation?"down":"up";return d.innerHTML=_(f)+"<span>"+A(n)+"</span>",d.setAttribute("aria-label","Go to "+V(r)),d.title=V(r),d.hidden=!0,c&&d.classList.add("door"),l("spots").append(d),{a:d,to:r,yaw:o,pitch:h,label:n,box:c}});let i=l("passage"),s=this.entries.find(({to:r,box:o})=>o&&(["toilet","hotel-room","reception","shop","cinema","meeting","stair","steps"].includes(t.use)||t.image==="atrium")&&(t.image!=="reception"||r.use==="steps"));i.hidden=!s,s?(i.href=C(s.to),i.innerHTML=_("door")+"<span>"+A(s.label)+"</span>",i.setAttribute("aria-label","Go to "+V(s.to))):(i.removeAttribute("href"),i.removeAttribute("aria-label"),i.replaceChildren())}hit(t,e){if(!this.active)return;let{lens:i,yaw:s,pitch:r,w:o,h}=this.active,[n,c]=Ne(i,s,r,t/o,e/h);return this.entries.find(d=>d.box&&Math.abs(M(n-d.yaw))<=d.box[0]&&Math.abs(c-d.pitch)<=d.box[1])?.a}draw(t,e,i){let s=this.surface.clientWidth,r=this.surface.clientHeight;this.active={lens:t,yaw:e,pitch:i,w:s,h:r};let o=(c,d)=>Math.abs(c.x-d.x)<c.w+d.w&&Math.abs(c.y-d.y)<c.h+d.h,h=["camera-tools","inset-dock","caption","actions"].map(c=>{let d=l(c).getBoundingClientRect();return{x:d.left+d.width/2,y:d.top+d.height/2,w:d.width/2,h:d.height/2}}),n=[];for(let c of this.entries){let d=pe(t,e,i,c.yaw,c.pitch);if(!d){c.a.hidden=!0;continue}let f={x:d[0]*s,y:d[1]*r,w:22,h:22};if(!(f.x>23&&f.x<s-23&&f.y>(r<500?69:94)&&f.y<r-78)||h.some(u=>o(u,f))){c.a.hidden=!0;continue}c.a.hidden=!1,c.a.style.left=f.x+"px",c.a.style.top=f.y+"px",n.push([c,f]),h.push(f)}for(let[c,d]of n){let f=Math.min(67,12+3.6*c.label.length),p=x(d.x,f+6,s-f-6);c.a.style.setProperty("--offset",p-d.x+"px");let u=[37,-37].map(g=>({x:p,y:d.y+g,w:f,h:13})).find(g=>g.y>60&&g.y<r-64&&!h.some(v=>o(v,g)));c.a.classList.toggle("above",!!u&&u.y<d.y),c.a.classList.toggle("crowded",!u),u&&h.push(u)}}};var _t="GF:reception-01",B=l("surface"),P=l("tour");function ve(){let a;try{a=navigator.serviceWorker}catch{return}if(!a||!document.documentElement.dataset.media)return;let t=()=>a.controller?.scriptURL===new URL("./tour-worker.js",location.href).href,e=t(),i=new Set,s=()=>{if(!t())return;let r=[];for(let{name:o,responseEnd:h,workerStart:n}of performance.getEntriesByType("resource"))h&&!n&&!i.has(o)&&/\.(webp|png|bin\.gz)\?v=/.test(o)&&(i.add(o),r.push(o));r.length&&a.controller.postMessage({action:"prime",images:r})};a.register("./tour-worker.js",{scope:"./"}).then(async()=>{e||(await a.ready,t()?s():a.addEventListener("controllerchange",s,{once:!0}),document.readyState!=="complete"&&window.addEventListener("load",s,{once:!0}))}).catch(()=>{}),e||document.addEventListener("detailed-view",s,{once:!0})}function It(){if(!P.hasAttribute("inert"))return;P.removeAttribute("inert");let a=l("opening");a.classList.add("complete"),a.setAttribute("aria-hidden","true"),a.inert=!0,"serviceWorker"in navigator&&(window.requestIdleCallback?requestIdleCallback(ve,{timeout:1800}):setTimeout(ve,260))}function Xe(){let a=matchMedia("(pointer:coarse) and (orientation:landscape) and (min-width:480px) and (max-height:520px) and (max-width:1080px)"),t=l("portrait"),e="acropolis-portrait",i=!1;try{i=sessionStorage.getItem(e)==="1"}catch{}let s=()=>{t.hidden=i||!a.matches},r=()=>{if(!t.hidden){i=!0,s();try{sessionStorage.setItem(e,"1")}catch{}}};l("dismiss-portrait").onclick=r,P.addEventListener("pointerdown",o=>{t.contains(o.target)||r()},!0),a.addEventListener("change",s),s()}var be,xe="";function it(a=""){if(a===xe)return;xe=a,clearTimeout(be);let t=l("loading");t.hidden=!0,a&&(be=setTimeout(()=>{l("error").hidden&&(t.textContent=a==="preview"?"Loading full detail":"Loading view",t.hidden=!1)},a==="preview"?1400:420))}function ht(a,t=!1){It(),it(),l("error").querySelector("span").textContent=t?"The sharper version could not load.":"This view could not load. Check your connection.",l("error").hidden=!1,console.error(a)}function Pt(){for(let a of document.querySelectorAll("dialog[open]"))a.close()}var Ut=class{constructor(t){this.data=t,this.zoom=Ct(),this.film=new ft(()=>this.ready()),this.spaces=new pt(t),this.room=this.spaces.rooms.get(_t),this.finder=new mt(this.spaces),this.wayfinding=new Mt(B),this.inset=new vt(this.spaces,e=>this.go("room",e)),this.plan=new bt(this.spaces,e=>this.go("section",e,!0),e=>this.go("room",e),ht),this.light="day",this.mode="aerial",this.seen=new Set,this.hooks(),this.route()}get camera(){return this.view==="room"?this.sphere:this.outside}get street(){return this.mode==="street"}get freeMode(){return this.mode==="free"||this.mode==="top"}get playing(){return this.film.active}get exteriorId(){return this.mode!=="aerial"?this.mode+(this.light==="night"?"-night":""):this.light==="night"?"night":null}go(t,e,i=!1,s=!1){let r="#"+t+(e?"/"+e:""),o=i||r===location.hash?"replaceState":"pushState";history[o](null,"",r),this.route(s)}change(t,e=!0,i="building"){this.zoom.stop();let s=this.sequence=(this.sequence||0)+1;if(this.present?.(),e&&this.fade&&i===this.view&&!P.classList.contains("leaving")&&!U.matches&&!document.hidden){t();return}if(this.fade?.skipTransition(),!e||U.matches||!document.startViewTransition||document.hidden){P.classList.remove("leaving"),t();return}P.classList.add("leaving");let r=this.fade=document.startViewTransition(()=>{if(s!==this.sequence||(P.classList.remove("leaving"),t(),this.playing))return;let o=this.view==="section"?l("drawing"):this.view==="building"?l("poster"):null;if(!(o?.naturalWidth||!o&&this.sphere.current))return new Promise(h=>{let n=this.present=()=>{clearTimeout(c),this.present===n&&(this.present=null),h()},c=setTimeout(n,100);o&&o.decode().then(n,n)})});r.ready.catch(()=>{}),r.finished.finally(()=>{this.fade===r&&(this.fade=null)})}route(t=!1){let[e,i]=st.destination();if(["section","room"].includes(e)||(e="building"),e==="building"){let n=i?.replace(/-night$/,"");this.mode=n==="street"&&this.data.front?"street":["top","free"].includes(n)?n:"aerial",this.light=i==="night"||i?.endsWith("-night")?"night":"day"}let s=this.spaces.rooms.get(i)||this.spaces.rooms.get(this.spaces.floors.get(i)?.start)||this.room,r=e==="section"&&!this.spaces.rooms.has(i),o=this.view,h=o&&(e!==o||e==="building"||s.floor!==this.room.floor||e==="room"&&this.room.image!==s.image);this.change(()=>this.show(e,s,r,o,t),!!h,e)}show(t,e,i,s,r){if(e!==this.room||t==="building")this.roomPose=null;else if(s==="room"&&t==="section"&&this.sphere.current&&!this.playing){let{yaw:o,pitch:h,zoom:n}=this.sphere;this.roomPose={yaw:o,pitch:h,zoom:n}}this.clearFloor(),this.cancelInput(),this.plan.cancel(),this.film.stop(!0),this.ui(!0),Pt(),clearTimeout(this.tip),nt(),l("error").hidden=!0,it(),l("hint").replaceChildren(),l("scene").classList.remove("moving"),s==="room"&&t!=="room"&&this.sphere.close(),s==="building"&&t!=="building"&&this.outside.close(),this.view=t,this.overview=i,this.room=e,t!=="room"&&this.inset.close(),this.approach?.cancel(),P.dataset.view=t,this.header(),l("section").hidden=t!=="section",l("scene").hidden=t==="section",l("orbit").hidden=t!=="building"||this.freeMode&&!this.orbit?.visible,l("free").hidden=t!=="building"||!this.freeMode,l("sphere").hidden=t!=="room";for(let o of["turn","light"])l(o).hidden=t!=="building";l("height").hidden=t!=="building"||!this.data.front;for(let o of["caption","all","nearby"])l(o).hidden=t!=="room";if(l("spots").replaceChildren(),B.classList.remove("over-opening"),t==="section"){l("poster").hidden=!0,this.plan.open(e,s,i),s&&s!=="section"&&!U.matches&&(this.approach=l("map").animate([{transform:"perspective(980px) rotateX(19deg) scale(.89)",opacity:.52},{transform:"perspective(980px) rotateX(0deg) scale(1)",opacity:1}],{duration:460,easing:"cubic-bezier(.18,.65,.21,1)"})),It(),i||nt([e.image]);return}t==="building"?(l("poster").hidden=!1,this.openBuilding()):(this.openRoom(r),s==="section"&&!U.matches&&(this.approach=l("sphere").animate([{transform:"scale(1.075)"},{transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.65,.22,1)"})))}header(){let{view:t,room:e}=this,i=this.spaces.level(e),s=t==="building"?"Acropolis":t==="room"?e.name:i.name;document.title=s+" · "+(t==="building"?"Gurugram":"Acropolis"),l("announce").textContent=s+(t==="room"?", 360 degree view, "+i.name:"");let r="#section/"+i.id;l("crumb").innerHTML=t==="building"?"":_("right")+'<a href="'+r+'">'+i.name+"</a>";for(let o of l("modes").children)o.dataset.mode===t?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current"),o.dataset.mode==="section"&&(o.href=t==="room"?Tt(e):r),o.dataset.mode==="room"&&(o.href=C(e))}ready(t=!1){this.present?.(),It(),t&&!this.hasDetail&&(this.hasDetail=!0,document.dispatchEvent(new Event("detailed-view"))),t&&(l("error").hidden=!0);let e=this.view==="room"?this.sphere?.full:t;it(e||!l("error").hidden?"":"preview"),l("poster").hidden=!0;let i=this.view==="building"?this.mode:this.view;if(this.playing||this.seen.has(i))return;this.seen.add(i);let s=matchMedia("(pointer:coarse)").matches,r=this.mode==="top"?this.flat?"Drag down for Aerial":"Drag down to tilt":this.freeMode?"Drag to orbit":"Drag up for a higher view";l("hint").innerHTML=_("drag")+(this.view==="building"?r+" · "+(s?"Tap":"Click")+" a floor":"Drag to look around · "+(s?"Pinch":"Scroll")+" to zoom"),this.tip=setTimeout(()=>l("hint").replaceChildren(),3850)}address(){history.replaceState(null,"","#building"+(this.exteriorId?"/"+this.exteriorId:""))}presets(){for(let i of l("light").children)i.setAttribute("aria-pressed",i.dataset.action===this.light);for(let i of l("height").children)i.setAttribute("aria-pressed",i.dataset.action===this.mode);let t=this.mode==="top"?"Overhead view.":this.freeMode?"Free camera.":this.street?"Street view.":"Aerial view.",e=this.flat?"Drag up or down to switch between Street, Aerial and Top.":"Drag up to rise, down to descend.";B.setAttribute("aria-label",t+" Drag sideways to turn. "+e+" Use arrow keys to move, plus and minus to zoom. Choose a floor on the building or open Floors.")}buildingFrame(t,e){if(this.view!=="building"||this.outside!==t||!t.visible||t.light!==this.light||this.freeMode!==(t===this.free)||!this.freeMode&&this.street!==!!t.profile.limits)return;if(l("needle").style.transform="rotate("+t.bearing+"deg)",this.freeMode&&(!l("orbit").hidden&&!this.hidePhoto&&(this.hidePhoto=setTimeout(()=>{this.hidePhoto=null,this.outside===t&&(l("orbit").hidden=!0)},U.matches?0:250)),!t.turning&&!t.flyOnLoad)){let h=t.overhead?"top":"free";this.mode!==h&&(this.mode=h,this.address(),this.presets()),t.targetTop=t.overhead}let i=document.querySelector("[data-action=up]"),s=document.querySelector("[data-action=down]"),r=this.freeMode&&t.overhead,o=this.freeMode?t.pitch<=Y+.001:this.street;i.disabled!==r&&(i.disabled=r),s.disabled!==o&&(s.disabled=o),this.ready(e==="full")}usePresets(){if(this.flat)return;this.flat=!0;let t=document.querySelector("[data-action=free]");t.disabled=t.hidden=!0,this.presets()}stepHeight(t){return this.mode==="top"?t?null:"aerial":this.street?t?"aerial":null:t?"top":this.data.front?"street":null}freeCamera(){return this.free||(this.free=new wt(l("free"),this.data.rooms,t=>this.buildingFrame(this.free,t),ht),this.free.gl||this.usePresets()),this.free}openBuilding(t=!1){it("opening");let e=this.outside,i=!!e&&e===this.orbit&&e.visible;if(this.presets(),clearTimeout(this.tip),l("hint").replaceChildren(),this.freeMode){let o=this.freeCamera(),h=this.mode==="top",n=!o.visible,c=i?{bearing:e.bearing,zoom:e.zoom,pitch:e.profile.limits?Y:t?13:23}:null;i&&e.close(),this.outside=o,n&&!i&&(l("poster").src=S("./free/top-"+this.light+".webp"),l("poster").hidden=!1),!n&&o.light===this.light?h?o.animate(0,90,1,620):o.overhead?o.animate(o.bearing,23,1,520):o.redraw():o.open(this.light,c,h,i&&h&&!U.matches&&!this.flat);return}clearTimeout(this.hidePhoto),this.hidePhoto=null,this.free?.visible&&this.free.close(),l("orbit").hidden=!1,this.orbit??(this.orbit=new yt(l("orbit"),this.data.orbit,(o,h)=>this.buildingFrame(this.orbit,h),ht)),(!this.orbit.view.gl||typeof DecompressionStream>"u")&&this.usePresets(),this.outside=this.orbit,this.orbit.open(this.light,this.street?this.data.front:this.data.orbit);let s=String(this.orbit.lastWanted).padStart(3,"0"),r=S(this.orbit.base+"motion/"+this.light+"-"+s+".webp");l("poster").getAttribute("src")!==r&&(l("poster").src=r),l("poster").hidden=!1}unlock(){return this.freeMode?!!this.free?.gl:this.freeCamera().gl?(this.zoom.stop(),this.mode="free",this.address(),this.openBuilding(!0),!0):!1}pan(t,e,i){if(!(i&&this.view==="building")){if(this.view==="building"){this.travelX+=t,this.travelY+=e;let s=Math.abs(this.travelY)>9&&Math.abs(this.travelY)>.46*Math.abs(this.travelX);if(this.flat){if(this.stepped)return;if(!s)return this.camera.pan(t,0);let n=this.stepHeight(this.travelY<0);n&&Math.abs(this.travelY)>54&&(this.stepped=!0,this.action(n));return}if(this.freeMode||this.outside!==this.orbit)return this.camera.pan(t,e);let r=this.orbit.profile.limits,o=M(this.orbit.bearing)-t*54/Math.max(510,B.clientWidth)/Math.sqrt(this.orbit.zoom),h=r&&(o<r[0]-.05||o>r[1]+.05);(s||h)&&this.unlock()&&(e=this.travelY)}this.camera.pan(t,e)}}openRoom(t){it("opening");let{room:e,spaces:i}=this,s=i.level(e),r=e.name+" · "+s.id;B.setAttribute("aria-label",r+". Drag or use arrow keys to look around. Use plus and minus to zoom."),l("poster").hidden=!0,l("space-info").innerHTML="<b>"+A(r)+"</b><small>"+N(e)+" · "+A(i.disclaimer(e))+"</small>",this.insetHidden||this.inset.open(e);let o=i.links(e),h=o.indexOf(e),n=p=>o[(h+p+o.length)%o.length],c=(p,u)=>{let g=n(p);return'<a class="next" href="'+C(g)+'" aria-label="'+u+" · "+A(V(g))+'">'+_(p>0?"right":"left")+"</a>"};l("nearby").innerHTML=c(-1,"Previous")+o.map(p=>'<a href="'+C(p)+'"'+(p===e?' aria-current="location"':"")+">"+A(V(p))+"</a>").join("")+c(1,"Next");let d=l("nearby").querySelector("[aria-current]");d&&(l("nearby").scrollLeft=d.offsetLeft-(d.parentElement.clientWidth-d.offsetWidth)/2),this.sphere??(this.sphere=new Et(l("sphere"),(p,u,g)=>this.wayfinding.draw(p,u,g),ht)),this.wayfinding.open(e,i.shortcuts(e)),B.classList.remove("over-opening"),t&&!U.matches&&e.id===_t&&this.film.start();let f={...this.data.optics[e.image],exterior:!!e.outside,mirror:!!e.mirror};f.mirror&&(f.yaw=-f.yaw),this.sphere.open(e.image,f,p=>{this.ready(p),p&&nt([n(1).image,n(-1).image].filter(u=>u!==e.image))},this.roomPose),this.roomPose=null}about(){let t=this.room,e=l("place-info");if(e.hidden=this.view==="building"||this.overview,!e.hidden){let i=this.spaces.level(t),s=["steps","stair","ramp","escalator"].includes(t.use),r=t.soffit&&!t.from&&!s&&t.use!=="entrance";l("place-name").textContent=t.name+" · "+i.name,l("place-area").textContent=N(t),l("place-level").textContent=(t.elevation>0?"+":"")+t.elevation+" m",l("place-height").parentElement.hidden=!r,l("place-height").textContent=r?t.soffit+" m":"";let o=["Floor elevations are relative to ground level."];s&&o.push("The listed elevation marks the storey. The surface changes height."),r&&o.push("Slab height excludes ceiling finishes."),t.inferred&&o.push("The name or part of the boundary is inferred from the drawing."),t.from&&o.push("The view opens in "+this.spaces.camera(t).name+"."),l("place-note").textContent=o.join(" ")}l("about").showModal(),l("about").scrollTop=0}toggleInset(){this.insetHidden=this.inset.visible,this.insetHidden?this.inset.close():this.inset.open(this.room),this.sphere.redraw()}ui(t){this.clearFloor(),P.classList.toggle("clear",!t),l("restore-ui").hidden=t,l("restore-ui").tabIndex=t?-1:0,l("actions").inert=l("height").inert=l("camera-tools").inert=l("spots").inert=l("caption").inert=!t,this.view!=="section"&&this.camera?.redraw()}clearFloor(){l("storey").hidden||(l("storey").hidden=!0,delete l("storey").dataset.floor,B.classList.remove("over-floor"),this.outside?.highlight(null))}hoverFloor(t){if(t.pointerType!=="mouse"||t.buttons||this.view!=="building"||P.classList.contains("clear")||l("scene").classList.contains("moving"))return;let e=this.outside.levelAt({x:t.clientX,y:t.clientY});if(!e)return this.clearFloor();let i=this.spaces.floors.get(e),s=l("storey");s.dataset.floor!==e&&(s.innerHTML="<div><b>"+A(i.name)+"</b><small>"+A(i.uses)+"</small></div>"+_("go"),s.dataset.floor=e,s.hidden=!1,B.classList.add("over-floor"),this.outside.highlight(e));let r=B.getBoundingClientRect(),o=s.offsetWidth,h=s.offsetHeight,n=t.clientX-r.left,c=t.clientY-r.top;s.style.left=Math.max(8,n+20+o<r.width-12?n+20:n-o-20)+"px",s.style.top=Math.max(8,Math.min(r.height-h-8,c-h-12))+"px"}hooks(){for(let i of["pointerdown","wheel"])P.addEventListener(i,s=>{s.target.closest("#surface,#map")&&this.zoom.stop()},{capture:!0,passive:!0});let t=i=>{let s=i.target.closest('a[href^="#room/"]:not([data-mode])');if(!s||s.contains(i.relatedTarget))return;let r=this.spaces.rooms.get(s.getAttribute("href").slice(6));r&&(this.view!=="room"||this.room.image!==r.image)&&nt([r.image],i.type==="pointerdown"?0:135)};document.addEventListener("pointerover",i=>{i.pointerType==="mouse"&&t(i)}),document.addEventListener("pointerdown",t),document.addEventListener("focusin",t),B.addEventListener("pointermove",i=>{this.view==="room"&&i.pointerType==="mouse"&&!i.buttons?B.classList.toggle("over-opening",!!this.wayfinding.hit(i.clientX,i.clientY)):this.hoverFloor(i)}),B.addEventListener("pointerleave",()=>this.clearFloor()),this.cancelInput=ut(B,{start:()=>{this.clearFloor(),this.travelX=this.travelY=0,this.stepped=!1,this.stopping=this.view==="building"&&(this.outside?.turning||l("scene").classList.contains("moving")),this.view==="building"?this.outside?.interrupt():this.camera?.tween.stop(),this.playing&&this.film.stop(!0)},moving:i=>{if(this.view==="section")return;let s=l("scene");s.classList.contains("moving")!==i&&(s.classList.toggle("moving",i),i?l("hint").replaceChildren():this.view==="building"&&this.outside.settle())},pan:(i,s,r)=>this.pan(i,s,r),zoom:i=>this.camera.magnify(i),tap:(i,s)=>{let r=this.view==="building"&&(this.stopping||this.outside.turning);if(r&&this.outside.settle(),P.classList.contains("clear"))return this.ui(!0);if(this.view==="room"){let h=s?.closest(".hotspot")||this.wayfinding.hit(i.x,i.y);h?.isConnected&&h.click();return}if(r||this.view!=="building")return;let o=this.outside.levelAt(i);o&&this.go("section",o)}}),window.addEventListener("hashchange",()=>this.route()),window.addEventListener("online",()=>{l("error").hidden||this.action("retry")}),document.addEventListener("click",i=>this.click(i)),document.addEventListener("keydown",i=>this.key(i));for(let i of document.querySelectorAll("dialog"))i.addEventListener("click",s=>{if(s.target!==i)return;let r=i.getBoundingClientRect();(s.clientX<r.left||s.clientX>r.right||s.clientY<r.top||s.clientY>r.bottom)&&i.close()});document.addEventListener("fullscreenchange",()=>{let i=document.querySelector("[data-action=full]"),s=!!document.fullscreenElement;i.innerHTML=_(s?"shrink":"expand"),i.title=s?"Exit full screen (F)":"Full screen (F)",i.setAttribute("aria-label",s?"Exit full screen":"Full screen")}),document.fullscreenEnabled||(document.querySelector("[data-action=full]").hidden=!0),document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&this.film.stop(!0)}),new ResizeObserver(()=>{this.clearFloor(),this.view==="section"?this.plan.sameSize||this.plan.fit():this.view==="building"?this.outside?.resize():this.camera?.redraw()}).observe(l("stage"));let e=new ResizeObserver(()=>{this.view==="room"&&this.sphere?.redraw()});for(let i of["inset-dock","caption"])e.observe(l(i))}click(t){let e=t.target.closest("a,button");if(!e||t.defaultPrevented||t.metaKey||t.ctrlKey||t.altKey||t.shiftKey)return;if(e.dataset.mode==="room"&&(this.view!=="section"||this.overview))return t.preventDefault(),this.action("search");if(e.tagName==="A"&&e.hash){if(t.preventDefault(),Pt(),e.closest("#nearby")&&e.hasAttribute("aria-current")){l("nearby").querySelector(".next").offsetWidth?this.action("search"):this.sphere.reset();return}if(e.hash==="#building")this.view==="building"?this.outside.reset():this.go("building",this.exteriorId);else{let[s,r]=e.hash.slice(1).split("/");this.go(s,r)}return}e.dataset.action&&this.action(e.dataset.action)}key(t){if(t.altKey||t.ctrlKey||t.metaKey||t.isComposing||document.querySelector("dialog[open]"))return;if(t.key==="Escape"){if(this.playing)return this.film.stop();if(P.classList.contains("clear"))return this.ui(!0);if(this.inset.enlarged)return this.inset.enlarge(!1);if(this.plan.expanded)return this.plan.expand(!1);this.view!=="building"&&this.go(this.view==="room"?"section":"building",this.view==="room"?this.room.id:this.exteriorId);return}let e=this.view==="section",i=t.key.toLowerCase(),r={"+":"in","=":"in","-":"out",0:"restore","/":"search",f:"full",h:"hide",m:"locate",arrowleft:"left",arrowright:"right",arrowup:"up",arrowdown:"down"}[i];if(r)if(t.preventDefault(),e&&i.startsWith("arrow")){let[o,h]={left:[38,0],right:[-38,0],up:[0,38],down:[0,-38]}[r];this.plan.pan(o,h)}else(!t.repeat||["in","out"].includes(r))&&this.action(r,!0)}action(t,e=!1){let i=this.camera,s=this.view==="section";if(this.clearFloor(),t!=="skip"&&this.playing&&this.film.stop(!0),t==="skip"){this.film.stop(),this.ready();return}if(t==="close")return Pt();if(t==="search")return this.finder.open(this.room,e||!matchMedia("(pointer:coarse)").matches);if(t==="about")return this.about();if(t==="full"){document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled&&document.documentElement.requestFullscreen().catch(()=>this.ui(!1));return}if(t==="retry"){if(l("error").hidden=!0,s){this.plan.loadDrawing();return}it(this.view==="room"&&this.sphere.current?"preview":"opening"),this.camera.retry();return}if(t==="plan")return this.go("section",this.view==="building"?this.room.floor:this.room.id);if(t==="locate"&&this.view==="room"&&!P.classList.contains("clear"))return l("hint").replaceChildren(),this.toggleInset();if(t==="enter")return this.go("room",_t,!1,!0);if(t==="restore"||t==="fit")return this.zoom.stop(),s?this.plan.fit(!0):i.reset();if(t==="hide"||t==="show"){s||this.ui(P.classList.contains("clear"));return}if(["in","out","map-in","map-out"].includes(t)){let r=t.endsWith("in")?1.19:.8403361344537815;this.zoom.by(r,o=>s?this.plan.zoom(o):i.magnify(o));return}if(["day","night","aerial","street","free","top"].includes(t)){let r=t==="day"||t==="night";if(r?t===this.light:this.mode===t){t==="top"&&this.free?.animate(0,90,1);return}this.cancelInput(),this.zoom.stop(),r?this.light=t:this.mode=t,l("error").hidden=!0,this.address(),this.freeMode&&!r&&!this.flat?(this.sequence++,this.fade?.skipTransition(),P.classList.remove("leaving"),this.openBuilding()):this.change(()=>this.openBuilding());return}if(t==="left"||t==="right"){let r=t==="left"?-1:1,o=this.street&&this.view==="building"&&i===this.orbit&&i.profile.limits;o&&!this.flat&&Math.abs(M(i.bearing)-o[r>0?1:0])<.01&&this.unlock(),this.camera.move(r*30)}if(t==="up"||t==="down")if(this.view==="room")i.move(0,t==="up"?12:-12);else if(this.flat){let r=this.stepHeight(t==="up");r&&this.action(r)}else this.unlock()&&this.camera.move(0,t==="up"?16:-16)}};for(let a of document.querySelectorAll("i[data-icon]"))a.innerHTML=_(a.dataset.icon);Xe();var we=l("first-view");we&&(l("poster").src=we.getAttribute("href"));var st=l("catalogue");dt(st.content,st.request).then(a=>(!l("opening").classList.contains("complete")&&l("reconnect").hidden&&(l("opening-note").textContent="Preparing the view"),new Ut(a))).catch(a=>{if(P.hasAttribute("inert")&&st.unavailable){console.error(a),st.unavailable();return}ht(a),document.querySelector("[data-action=retry]").onclick=()=>location.reload()});delete st.request;export{et as Parallax,pt as Spaces,I as angle,St as framing,q as photo,Tt as planURL,C as roomURL,V as stopName};
