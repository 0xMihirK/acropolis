var yt={pin:"M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",right:"m9 5 7 7-7 7",left:"m15 5-7 7 7 7",up:"m6 15 6-6 6 6",down:"m6 9 6 6 6-6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",close:"m6 6 12 12M6 18 18 6",building:"M2 21h20M4 21V6l9-3v18m0-13 7 2v11M8 8v1m0 3v1m0 3v1m8.5-4v1m0 3v1",section:"M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",plan:"M3 4h18v16H3zM9 4v6H3m12-6v11m0-3h6M9 15v5",sphere:"M4.4 8.7a8.5 8.5 0 0 1 15.3-.1M19.5 16a8.5 8.5 0 0 1-15 0M7 10c-3 .5-5 1.5-5 2.5C2 14.4 6.5 16 12 16c5.6 0 10-1.6 10-3.5 0-1.3-2.2-2.3-5.6-3M9 7l2.6 2.4L9 12m2.6-2.6-5 .5",door:"M3 21h18M5 21V4h13v17m-11 0 6-3V2L5 4m5 8v1",skip:"m5 5 10 7-10 7V5Zm14 0v14",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5",expand:"M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6",shrink:"M9 3v6H3m18 0h-6V3M9 21v-6H3m12 6v-6h6",info:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM11 11h1v6m-1 0h3M12 7v.6",target:"M19.5 12a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M12 2v4m0 12v4M2 12h4m12 0h4m-9 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",moon:"M21 14.3A9.2 9.2 0 0 1 9.7 3a9.3 9.3 0 1 0 11.3 11.3Z",show:"M2 12c2.7-5 6.2-7 10-7s7.3 2 10 7c-2.7 5-6.2 7-10 7S4.7 17 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0",hide:"m3 3 18 18M10 5h2c3.8 0 7.3 2 10 7a16 16 0 0 1-3 4m-3 2.2q-2 .8-4 .8c-3.8 0-7.3-2-10-7a17 17 0 0 1 3.5-4.7M10 10a3 3 0 0 0 4 4",north:"m12 2 8 19-8-4-8 4 8-19Zm0 0v15",drag:"M2 12h20m-4-4 4 4-4 4M6 8l-4 4 4 4",go:"M3 12h17m-7-7 7 7-7 7",tick:"m4 13 5 5 11-12",play:"M7 4v16l12-8Z",back:"M21 12H4m7 7-7-7 7-7"},l=a=>document.getElementById(a),F=Math.PI/180,w=(a,e,t)=>Math.max(e,Math.min(t,a)),I=a=>(a%360+360)%360,E=a=>I(a+180)-180,U=matchMedia("(prefers-reduced-motion: reduce)"),O=matchMedia("(max-width: 760px)"),z=a=>String(a).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),D=a=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+yt[a]+'"/></svg>',Ne=document.documentElement.dataset.media,S=a=>Ne?a+"?v="+Ne:a,de=async(a,e=fetch(a))=>{let t=await e;if(!t?.ok)throw Error("Missing "+a);return t.json()};function ae(a){if(a)try{navigator.serviceWorker?.controller?.postMessage({action:"evict",images:[a]})}catch{}}var G=async(a,e="auto",t)=>{let i=new Image;i.decoding="async",i.fetchPriority=e;let s=()=>i.removeAttribute("src");if(t?.aborted)throw new DOMException("Cancelled","AbortError");t?.addEventListener("abort",s,{once:!0});try{return i.src=S(a),await i.decode(),i}catch(r){throw t?.aborted||ae(i.src),r}finally{t?.removeEventListener("abort",s)}};async function $(a,e,t,i){if(!window.createImageBitmap)return i&&await i(),G(a,e,t);let s=await fetch(S(a),{mode:"same-origin",headers:{Accept:a.endsWith(".png")?"image/png":"image/webp"},priority:e,signal:t});if(!s.ok)throw Error("Missing "+a);let r=await s.blob();if(i&&await i(),t.aborted)throw new DOMException("Cancelled","AbortError");try{return await createImageBitmap(r)}catch(o){if(t.aborted)throw o;return G(a,e,t)}}function C(a,e,t){let i=a.createProgram();for(let[o,n]of[[a.VERTEX_SHADER,e],[a.FRAGMENT_SHADER,t]]){let h=a.createShader(o);if(a.shaderSource(h,`#version 300 es
`+n),a.compileShader(h),!a.getShaderParameter(h,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(h));a.attachShader(i,h),a.deleteShader(h)}if(a.linkProgram(i),!a.getProgramParameter(i,a.LINK_STATUS))throw Error(a.getProgramInfoLog(i));let s=new Map;return{program:i,at:o=>(s.has(o)||s.set(o,a.getUniformLocation(i,o)),s.get(o))}}function Q(a,e,t=!1,i=!1){let s=a.createTexture();return a.bindTexture(a.TEXTURE_2D,s),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,t?a.REPEAT:a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,i?a.R8:a.RGBA,i?a.RED:a.RGBA,a.UNSIGNED_BYTE,e),s}var J=`
out vec2 uv;
void main() {
  vec2 pos = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(pos, 0., 1.);
  uv = .5 + .5 * vec2(pos.x, -pos.y);
}`;function ee(a,e=2560,t=43e5,i=1){let s=Math.max(1,a.clientWidth),r=Math.max(1,a.clientHeight),o=Math.min(Math.max(devicePixelRatio||1,i),e/s,Math.sqrt(t/(s*r))),n=Math.round(s*o),h=Math.round(r*o);return a.width!==n&&(a.width=n),a.height!==h&&(a.height=h),[n,h]}var fe=class{constructor(e){this.done=e,this.canvas=l("movie"),this.video=l("arrival"),this.video.addEventListener("ended",()=>this.finish()),this.video.addEventListener("error",()=>this.finish()),this.video.addEventListener("playing",()=>{this.active&&this.video.classList.add("playing")}),this.frames=[],this.token=0}async start(){this.stop(!0);let e=this.token;if(this.active=!0,this.control=new AbortController,l("scene").classList.add("film"),l("skip").hidden=!1,l("entrance-poster").src=S("./arrival.webp"),l("entrance-poster").hidden=!1,this.limit=setTimeout(()=>this.finish(),16e3),this.canvas.dataset.time="0","VideoDecoder"in window&&"EncodedVideoChunk"in window)try{if(this.index??(this.index=await de(S("./arrival.json"))),this.token!==e)return;let{codec:t,width:i,height:s,description:r}=this.index,o={codec:t,codedWidth:i,codedHeight:s,description:new Uint8Array(r),hardwareAcceleration:"prefer-software"},n=await VideoDecoder.isConfigSupported(o);if(this.token!==e)return;if(n.supported){this.decode(o,e).catch(()=>{e===this.token&&this.finish()});return}}catch{if(this.token!==e)return}this.video.hidden=!1,this.video.getAttribute("src")||(this.video.src=S("./arrival.mp4")),this.video.muted=!0,this.video.currentTime=0,this.video.play().catch(()=>{e===this.token&&this.finish()})}async decode(e,t){let{chunks:i,size:s,width:r,height:o}=this.index,n=this.canvas;n.width=r,n.height=o;let h=n.getContext("2d",{alpha:!1,willReadFrequently:!0}),c=h.createImageData(r,o),d={format:"RGBA"},f=!0,p=this.decoder=new VideoDecoder({output:M=>{this.token===t?this.frames.push(M):M.close()},error:()=>{t===this.token&&this.finish()}});p.configure(e);let u=await fetch(S("./arrival.mp4"),{signal:this.control.signal,priority:"high"});if(!u.ok)throw Error("Film unavailable");let g=u.body.getReader(),v=new Uint8Array(s),b=0,x=0,y=0,T,R=0,_=async M=>{if(this.token!==t)return;for(;x-y<10&&x<i.length;){let[k,L,B,Y]=i[x];if(k+L>b)break;p.decode(new EncodedVideoChunk({type:Y?"key":"delta",timestamp:B,data:v.subarray(k,k+L)})),++x===i.length&&p.flush().catch(()=>{})}let A=this.frames;if(T==null&&A.length>=2&&(T=R=M,n.hidden=!1,n.classList.add("playing")),T!=null){!A.length&&y<i.length&&(T+=M-R),R=M;let k=(M-T)*1e3;for(;A.length&&A[0].timestamp<=k;){let L=A.shift();try{if(!A.length||A[0].timestamp>k){if(f){try{f=L.allocationSize(d)===c.data.byteLength,f&&await L.copyTo(c.data,d)}catch{f=!1}if(t!==this.token)return}f?h.putImageData(c,0,0):h.drawImage(L,0,0),n.dataset.time=(L.timestamp/1e6).toFixed(3)}}finally{L.close()}y++}if(y===i.length&&k>=this.index.duration*1e6)return this.finish()}this.animation=requestAnimationFrame(m)},m=M=>_(M).catch(()=>{t===this.token&&this.finish()});for(this.animation=requestAnimationFrame(m);t===this.token;){let{value:M,done:A}=await g.read();if(A)break;v.set(M,b),b+=M.length}if(t===this.token&&b!==s)throw Error("Incomplete clip")}finish(){this.active&&(this.stop(),this.done())}stop(e=!1){this.token++,this.active=!1,clearTimeout(this.limit),clearTimeout(this.fade),cancelAnimationFrame(this.animation),this.control?.abort(),this.decoder&&this.decoder.state!=="closed"&&this.decoder.close();for(let i of this.frames)i.close();this.frames.length=0,this.video.pause(),l("skip").hidden=!0,l("scene").classList.remove("film"),l("entrance-poster").hidden=!0;for(let i of[this.video,this.canvas])i.classList.remove("playing");let t=()=>{this.video.hidden=!0,this.canvas.hidden=!0,this.canvas.width=1};e||U.matches?t():this.fade=setTimeout(t,370)}};function ue(a,e){let t=new Map,i,s,r,o,n,h,c,d,f,p,u=()=>performance.now(),g=(m,M)=>Math.hypot(M.x-m.x,M.y-m.y),v=([m,M])=>M?{x:(m.x+M.x)/2,y:(m.y+M.y)/2}:m,b=m=>({x:m.clientX,y:m.clientY}),x=()=>{let m=Array.from(t.values());i=v(m),o=m[1]?Math.max(g(...m),8):0,c=u(),n=h=0};function y(m=!1){cancelAnimationFrame(f),clearTimeout(p),f=0,m||e.moving?.(!1)}function T(m){let M=Math.min(38,Math.max(0,m-c)),A=Math.exp(-M/76);c=m,e.pan(n*76*(1-A),h*76*(1-A)),n*=A,h*=A,Math.hypot(n,h)<.027?y():f=requestAnimationFrame(T)}a.addEventListener("pointerdown",m=>{m.button!==0||t.size>=2||e.ignore?.(m.target)||(y(!0),t.size?(d=!0,e.moving?.(!0)):(s=b(m),r=m.target,d=!1,e.start?.()),t.set(m.pointerId,b(m)),a.setPointerCapture(m.pointerId),x())}),a.addEventListener("pointermove",m=>{if(!t.has(m.pointerId))return;let M=d?i:s,A=o,k=u(),L=w(k-c,3,80);t.set(m.pointerId,b(m));let B=Array.from(t.values());if(i=v(B),!d){if(g(i,s)<(m.pointerType==="touch"?6:3))return;e.moving?.(!0),d=!0}let Y=i.x-M.x,Ge=i.y-M.y;if(e.pan(Y,Ge,B.length===2),B.length===2)o=Math.max(8,g(...B)),e.zoom(o/A,i),n=h=0;else{let Ce=1-Math.exp(-L/30),ce=w(a.clientWidth/435,.78,1.45);n=w(n+(Y/L-n)*Ce,-ce,ce),h=w(h+(Ge/L-h)*Ce,-ce,ce)}c=k});function R(m){if(t.delete(m.pointerId)){if(t.size)return x();if(m.type==="pointerup"&&!d&&e.tap?.(b(m),r),r=null,m.type!=="pointerup"||U.matches||u()-c>60||Math.hypot(n,h)<.08||!d)return y();c=u(),f=requestAnimationFrame(T)}}for(let m of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(m,R);a.addEventListener("wheel",m=>{if(m.preventDefault(),t.size)return;f&&y(!0),e.start?.(),e.moving?.(!0);let M=m.deltaMode===1?16:m.deltaMode===2?a.clientHeight:1;!m.ctrlKey&&Math.abs(m.deltaX)>Math.abs(m.deltaY)*1.35?e.pan(-m.deltaX*M,0):e.zoom(Math.exp(-w(m.deltaY*M*(m.ctrlKey?.008:.00165),-.35,.35)),b(m)),clearTimeout(p),p=setTimeout(y,135)},{passive:!1});let _=()=>{for(let m of t.keys())a.hasPointerCapture(m)&&a.releasePointerCapture(m);t.clear(),r=null,y()};return window.addEventListener("blur",_),document.addEventListener("visibilitychange",_),_}function W(a,e=!1){let t=0,i=!1,s=()=>{t=0;let r=i&&e;i=!1,a(),r&&!t&&(t=requestAnimationFrame(s))};return()=>{i=!0,t||(t=requestAnimationFrame(s))}}function X(){let a,e=()=>cancelAnimationFrame(a);return{stop:e,to:(i,s=260)=>{if(e(),U.matches)return i(1);let r=performance.now();function o(n){let h=w((n-r)/s,0,1);i(1-(1-h)**3),h<1&&(a=requestAnimationFrame(o))}a=requestAnimationFrame(o)}}}function He(){let a=X(),e=1;return{stop(){a.stop(),e=1},by(t,i){let s=e*t,r=1;e=s,a.to(o=>{let n=o===1?s:Math.pow(s,o);i(n/r),r=n,e=s/n},145)}}}var Te=a=>a.toLowerCase().replace(/[^a-z0-9]+/g," ").trim(),Xe=new Intl.Collator("en",{numeric:!0,sensitivity:"base"}),Mt=new Intl.NumberFormat("en-IN",{maximumFractionDigits:2}),Oe=(a,e)=>a+":"+a[1]+{"01":"07","02":"21","03":"31"}[e],Et=a=>S("./tiles/"+a.image+".webp"),Ye=a=>'<img loading="lazy" alt=""'+(a.mirror?' class="mirrored"':"")+' src="'+Et(a)+'">',H=a=>Mt.format(a.area)+" m²",N=a=>"#room/"+a.id,Fe=a=>"#section/"+a.id,Tt={"hotel-room":"bed bedroom suite hotel",toilet:"bath en suite restroom washroom",stair:"staircase stairs landing",shop:"retail store outlet shopping mall",lift:"elevator",cinema:"multiplex audi auditorium theatre theater screen movie",foyer:"entry gate entrance arrival",entrance:"entry arrival canopy",reception:"front desk check in reception","terrace-restaurant":"restaurant rooftop dining tables",pool:"rooftop water deck","food-court":"foodcourt dining",banquet:"hall wedding event",parking:"car garage basement",corridor:"passage walkway",lobby:"foyer hall",mezzanine:"shop retail gallery",ots:"open to sky"},Ft={forecourt:[["GF:steps-03",-94,-5],["GF:entrance-01",-55,-4],["GF:ramp-01",-149,-9],["GF:ramp-02",-25,-9]],"steps-main":[["GF:corridor-01",-90,-1],["GF:foyer-01",154,-13],["GF:entrance-01",-32,-8]],"steps-north":[["GF:corridor-01",90,-9]],"steps-hotel":[["GF:reception-01",-90,0],["GF:entrance-01",5,-13],["GF:foyer-01",100,-12]],porch:[["GF:steps-02",-123,-10],["GF:foyer-01",114,-11],["GF:ramp-02",-4,-11]],reception:[["GF:steps-02",-110,-7],["F4:lobby-01",74,-5],["F5:lobby-01",99,-5]],atrium:[["GF:escalator-01",62,-19],["GF:shop-09",-115,-10],["GF:steps-01",0,-5],["GF:steps-03",180,-7],["GF:shop-18",117,-9],["GF:escalator-02",91,-19]],"upper-concourse":[["F1:shop-09",137,-10],["F1:escalator-01",-109,-12],["F1:shop-18",-141,-10],["F1:escalator-02",108,-12]],"cinema-01":[["F2:lobby-02",156,15],["F2:lobby-01",-156,15]],"cinema-02":[["F2:lobby-02",-97,-11],["F2:corridor-01",131,6]],"cinema-03":[["F2:lobby-02",180,3]],"cinema-passage":[["F2:lobby-02",0,-5],["F2:lobby-01",-97,-7],["F2:stair-03",96,-6]],multiplex:[["F2:cinema-01",0,-4],["F2:cinema-02",-44,-6],["F2:cinema-03",44,-6],["F2:lobby-01",-66,-12],["F2:corridor-01",67,-12]],"lobby-north":[["F2:corridor-01",0,-9],["F1:corridor-01",-87,-8],["F3:food-court-01",-55,-8]],"dining-corridor":[["F3:restaurant-01",-149,-7],["F3:banquet-01",148,-7],["F3:food-court-01",-112,-8],["F3:meeting-01",106,-8],["F3:stair-03",132,-26]],restaurant:[["F3:food-court-01",-33,-12],["F3:corridor-01",-14,-5]],pantry:[["F3:banquet-01",73,-3],["F3:food-court-01",-78,-2]],"food-court":[["F3:corridor-01",-176,-9],["F3:restaurant-01",9,-9]],banquet:[["F3:corridor-01",127,-4],["F3:services-01",84,-4]],meeting:[["F3:corridor-01",89,-6]],"terrace-banquet":[["F6:lawn-01",-103,-5],["F6:terrace-restaurant-01",105,-5]],lawn:[["F6:banquet-01",121,-5],["F6:terrace-restaurant-01",-68,-13]],pool:[["F6:terrace-restaurant-01",-157,-15],["F6:stair-02",132,-2]],terrace:[["F6:pool-01",158,-11],["F6:stair-03",102,-5],["F6:lawn-01",-157,-22],["F6:services-01",40,-5]],"service-passage":[["F6:terrace-restaurant-01",-138,-10],["F6:service-room-01",97,-10],["F6:service-room-02",124,-10]],"parking-b1":[["B1:ramp-04",-52,-6],["B1:ramp-03",-143,-21],["B1:ramp-01",137,-21]],"parking-b2":[["B2:ramp-01",-2,-13]],"bath-standard":[["bed",-150,-12]],"bath-417":[["bed",88,-10]],"bath-425":[["bed",-73,-12]],"bath-431":[["bed",78,-8]],"bath-432":[["bed",-87,-10]]},We={"shop-cinema":[179,-11],"service-small":[0,-10],"service-large":[0,-4],housekeeping:[0,-8],store:[82,-12]},zt={"stair-bottom":-96,"stair-basement":-96,"stair-basement-west":114,"stair-retail":100,"stair-retail-west":100,"stair-hotel":112,"stair-hotel-west":101},At=["GF:foyer-01","GF:ramp-01","B1:ramp-03","B1:parking-01"],kt=["B1:parking-01","B1:ramp-04","GF:ramp-02","GF:foyer-01"],Rt=["B1:parking-01","B1:ramp-01","B1:ramp-02","B2:ramp-01","B2:parking-01"],Lt={"B1:parking-01":["B1:ramp-03","B1:parking-01","B1:ramp-04","B1:ramp-01","B2:parking-01"],"B2:parking-01":["B1:parking-01","B2:ramp-01","B2:parking-01","B2:stair-02"]},je={"stair-bottom":[-19,0],"stair-basement":[-19,0],"stair-basement-west":[0,-5],"stair-retail":[0,-5],"stair-retail-west":[0,-5],"stair-hotel":[0,-5],"stair-hotel-west":[0,-5]},Ve={"stair-basement":[51,-38],"stair-hotel":[-83,-30],"stair-retail":[-32,-21],"stair-basement-west":[34,-29],"stair-retail-west":[34,-29],"stair-hotel-west":[34,-29]};function j(a){return a.use==="canopy"?"Porch canopy":a.image==="lift-lobby"||["stair","escalator","ramp","roof"].includes(a.use)?a.name+" · "+a.floor:a.name}function ze(a,e){return Ye(a)+'<span class="label"><b>'+z(a.name)+"</b>"+(e?"<small>"+z(e)+"</small>":"")+'</span><span class="area">'+H(a)+"</span>"}var pe=class{constructor(e){this.levels=e.levels,this.floors=new Map(e.levels.map(t=>[t.id,t])),this.rooms=new Map(e.rooms.map(t=>[t.id,t])),this.highlights=e.highlights.map(([t,i])=>({title:t,rooms:i.map(s=>this.rooms.get(s))})),this.popular=new Set(e.highlights.flatMap(([,t])=>t)),this.byFloor=new Map,this.lastSuite=new Map,this.returns=new Map;for(let t of e.rooms)for(let[i]of this.shortcuts(t))this.returns.has(i.id)||this.returns.set(i.id,[]),this.returns.get(i.id).push(t.id);this.index=e.rooms.map(t=>{let i=this.floors.get(t.floor),s=Te(t.name);return{r:t,name:s,terms:Te([t.name,t.id,t.use,Tt[t.use]||"",i.name,t.floor,t.floor==="GF"?"ground gf groundfloor":t.floor==="RF"?"roof rooftop":""].join(" "))}})}level(e){return this.floors.get(e.floor)}camera(e){return this.rooms.get(e.from)||e}flights(e){let t=e.id.slice(-2),i=this.levels.map(r=>r.id+(r.id==="RF"?":roof-":":stair-")+t).filter(r=>this.rooms.has(r)),s=i.indexOf(e.id);return[i[s-1],i[s+1]]}disclaimer(e){return e.from?"View from "+this.camera(e).name:e.typical?"Typical view":e.outside?"Exterior view":"Design concept"}shortcuts(e){if(e.from)return[];let t=e.id.slice(-2),i=e.floor,s=Ft[e.image]||[];if(We[e.image]&&(s=[[e.near?.[0]||i+":corridor-01",...We[e.image]]]),e.use==="roof"&&(s=[[this.flights(e)[0],-106,-9]]),e.use==="hotel-room"&&(s=[[e.id+"-bath",-80,-5],[e.corridor,-104,-4]]),e.image==="lift-lobby"){let r=i==="F4"?"F5":"F4";s=[[i+":corridor-01",-107,-9],["GF:reception-01",-33,-7],[r+":lobby-01",33,-7],[i+":stair-03",-87,-5]]}if(e.use==="corridor"&&["F4","F5"].includes(i)){let r=Oe(i,t),o=h=>i+":"+i[1]+h;t==="01"&&(s=[[r,-96,-7],[o("13"),96,-7],[i+":lobby-01",180,-1],[i+":stair-01",0,-4],[o("06"),-30,-5],[o("12"),30,-5]]),t==="02"&&(s=[[r,-145,-6],[o("22"),145,-6],[o("20"),-116,-5],[o("23"),116,-5],[o("19"),-107,-4],[i+":corridor-03",88,-2],[i+":stair-02",-88,-2]]),t==="03"&&(s=[[r,-119,-7],[o("30"),-46,-6],[i+":lobby-01",0,-2],[i+":corridor-02",180,-7]]);let n=this.lastSuite.get(e.id);n&&!s.some(([h])=>h===n)&&(s[0][0]=n)}if(e.use==="mezzanine"&&(s=[["GF:shop-"+t,...e.image==="mezzanine-deep"?[-73,-24]:[-107,-38]]]),e.use==="shop"&&e.floor==="GF"&&(s=[["MZ:mezzanine-"+t,73,-10],["GF:corridor-01",180,-10]]),e.use==="shop"&&e.floor==="F1"&&(s=[["F1:corridor-01",179,-10]]),e.use==="stair"){let[r,o]=this.flights(e);s=[],o&&je[e.image]&&s.push([o,...je[e.image]]),r&&Ve[e.image]&&s.push([r,...Ve[e.image]]),s.push([e.near?.[0]||i+":corridor-02",zt[e.image],-9])}return e.outside&&e.use==="ramp"&&(s=[["B1:ramp-0"+(Number(t)+2),e.bearing,-8],["GF:foyer-01",90,-10]]),e.id==="B1:ramp-03"&&(s=[["GF:ramp-01",0,1],["B1:parking-01",-139,-8]]),e.id==="B1:ramp-04"&&(s=[["GF:ramp-02",0,1],["B1:parking-01",159,-8]]),e.id==="B1:ramp-01"&&(s=[["B1:ramp-02",0,-10],["B1:parking-01",118,-8]]),e.id==="B1:ramp-02"&&(s=[["B2:ramp-01",0,-8],["B1:ramp-01",169,-10]]),e.id==="B2:ramp-01"&&(s=[["B1:ramp-02",0,1],["B2:parking-01",142,-8]]),e.image==="escalator-base"&&(s=[["F1:escalator-"+t,4,-7],["GF:corridor-01",99,-16]]),e.image==="escalator-top"&&(s=[["GF:escalator-"+t,16,-29],["F1:corridor-01",-146,-10]]),s.map(([r,o,n])=>[this.rooms.get(r==="bed"?e.id.replace("-bath",""):r),e.mirror?-o:o,n])}floorList(e){if(this.byFloor.has(e))return this.byFloor.get(e);let t=s=>s.from?4:s.use==="hotel-room"||s.use==="cinema"?0:s.use==="shop"||s.use==="mezzanine"?2:this.popular.has(s.id)&&s.use!=="toilet"?1:3,i=this.index.map(s=>s.r).filter(s=>s.floor===e).sort((s,r)=>t(s)-t(r)||Xe.compare(s.name,r.name));return this.byFloor.set(e,i),i}links(e){let t=this.camera(e),i=t.id,s=this.floors.get(t.floor).start,r=[];if(["hotel-room","toilet"].includes(t.use)){let o=i.replace("-bath","");this.lastSuite.set(t.corridor,o),r=[t.floor+":lobby-01",t.corridor,o,o+"-bath"]}else if(["F4","F5"].includes(t.floor)&&["corridor","lobby"].includes(t.use)){let o=t.use==="lobby"?"01":i.slice(-2),n=t.floor+":corridor-"+o,h=this.lastSuite.get(n)||Oe(t.floor,o);r=[t.floor+":lobby-01",n,h,h+"-bath"],t.use==="lobby"&&r.unshift("GF:reception-01")}else if(t.floor==="GF"&&["entrance","foyer","steps","reception"].includes(t.use))r=["GF:foyer-01","GF:steps-03","GF:entrance-01","GF:steps-02","GF:reception-01"],t.use==="steps"&&i.endsWith("01")&&(r=["GF:corridor-01",i,"GF:foyer-01"]),i==="GF:steps-03"&&(r=["GF:foyer-01",i,"GF:corridor-01","GF:entrance-01"]);else if(t.use==="mezzanine"||t.use==="shop"&&t.floor==="GF"){let o=i.slice(-2);r=["GF:corridor-01","GF:shop-"+o,"MZ:mezzanine-"+o,"GF:escalator-01"]}else if(t.use==="escalator")r=["GF:corridor-01","GF:escalator-"+i.slice(-2),"F1:escalator-"+i.slice(-2),"F1:corridor-01"];else if(t.use==="stair"){let[o,n]=this.flights(t);r=[...t.near||[],o,i,n]}else if(t.use==="roof")r=[this.flights(t)[0],i,"F6:pool-01","F6:terrace-restaurant-01"];else if(t.use==="ramp")r=[At,kt,Rt].find(o=>o.includes(i)).slice();else if(t.use==="parking")r=Lt[i].slice();else if(i==="F2:other-03"||i==="F2:other-04")r=["F2:lobby-02","F2:other-03","F2:other-04","F2:corridor-01"];else if(t.floor==="F2"&&(t.use==="corridor"||t.use==="other"&&!t.near))r=["F2:lobby-01","F2:lobby-02",i,"F2:corridor-01"],t.use==="corridor"&&r.push("F2:other-03","F2:other-04");else if(["F4","F5"].includes(t.floor)&&t.use==="services"&&!t.near)r=[t.floor+":lobby-01",i,t.floor+":corridor-01"];else if(t.near)r=[...t.near,i,s],t.floor==="F2"&&t.use==="shop"&&r.push("F2:cinema-01"),t.floor==="F1"&&t.use==="shop"&&r.push("F1:escalator-01");else{let o=this.highlights.find(n=>n.rooms.includes(t));o?r=o.rooms.map(n=>n.id):r=[s,i,...this.floorList(t.floor).filter(n=>!n.from&&n!==t&&n.image!==t.image).slice(0,3).map(n=>n.id)]}t.floor==="GF"&&r.includes("GF:reception-01")&&r.push("F4:lobby-01"),t.floor==="F2"&&t.use==="cinema"&&(r=["F2:lobby-02","F2:cinema-01","F2:cinema-02","F2:cinema-03"]);for(let[o]of this.shortcuts(t))r.push(o.id);return r.push(...this.returns.get(i)||[]),r.includes(e.id)||r.splice(1,0,e.id),[...new Set(r)].map(o=>this.rooms.get(o)).filter(Boolean)}find(e){let t=Te(e),i=e.toLowerCase(),s=t.split(" ");return this.index.filter(r=>s.every(o=>r.terms.includes(o))).map(({r,name:o,terms:n})=>{let h=r.from?9:this.popular.has(r.id)?2:5;return(o===t||r.id.toLowerCase()===i)&&(h-=25),o.startsWith(t)&&(h-=7),o.includes(t)&&(h-=4),n.split(" ").includes(t)&&(h-=3),r.use==="hotel-room"&&r.id.endsWith(":"+t)&&(h-=12),{r,rank:h}}).sort((r,o)=>r.rank-o.rank||Xe.compare(r.r.name,o.r.name)).map(r=>r.r)}},me=class{constructor(e){this.spaces=e;let t=["Highlights","All spaces",...e.highlights.map(s=>s.title)];l("filters").innerHTML=t.map((s,r)=>'<button data-tab="'+r+'">'+z(s)+"</button>").join(""),l("filters").addEventListener("click",s=>{let r=s.target.closest("[data-tab]");r&&(this.tab=Number(r.dataset.tab),l("query").value="",this.render(),r.scrollIntoView({block:"nearest",inline:"nearest"}))}),l("query").addEventListener("input",()=>{this.tab=l("query").value.trim()?1:0,this.render()}),l("query").addEventListener("keydown",s=>{s.key!=="Enter"||s.isComposing||(s.preventDefault(),l("results").querySelector("a")?.click())});let i=window.visualViewport;this.fit=()=>{let s=l("finder");if(!s.open||!i)return;let r=Math.floor(i.height);if(i.scale>1.05||innerHeight-r<100&&r>=300){delete s.dataset.keyboard;return}s.dataset.keyboard=r<270?"short":"open",s.style.setProperty("--visible-top",Math.round(i.offsetTop)+"px"),s.style.setProperty("--visible-height",r+"px")},i?.addEventListener("resize",this.fit),i?.addEventListener("scroll",this.fit)}open(e,t=!0){this.room=e,this.tab=0,l("query").value="",this.render(),l("finder").showModal(),this.fit(),l("filters").scrollLeft=0,t?l("query").focus():l("finder").querySelector("button").focus({preventScroll:!0})}render(){let e=l("results");for(let i of l("filters").children)i.setAttribute("aria-pressed",Number(i.dataset.tab)===this.tab);let t=i=>this.room===i?' aria-current="location"':"";if(this.tab===1){let i=l("query").value.trim(),s=i?this.spaces.find(i):this.spaces.levels.flatMap(n=>this.spaces.floorList(n.id)),r=s.length===1?"space":"spaces",o='<div class="summary">'+s.length+" "+r+"</div>";s.length||(o+="<p>Try a room number, a floor or a name such as “Cinema”.</p>");for(let n of s){let h=n.floor+" · "+(n.from?this.spaces.disclaimer(n):this.spaces.level(n).name);o+='<div class="search-result"><a class="row" href="'+N(n)+'"'+t(n)+">"+ze(n,h)+'</a><a class="square" href="'+Fe(n)+'" title="Show on plan" aria-label="Show '+z(n.name)+' on plan">'+D("plan")+"</a></div>"}e.innerHTML=o}else{let i=this.tab===0?this.spaces.highlights:[this.spaces.highlights[this.tab-2]];e.innerHTML=i.map(s=>"<h2>"+s.title+'</h2><div class="gallery">'+s.rooms.map(r=>'<a class="tile" href="'+N(r)+'"'+t(r)+"><figure>"+Ye(r)+"</figure><b>"+z(r.name)+"</b><small>"+this.spaces.level(r).name+" · "+H(r)+"</small></a>").join("")+"</div>").join("")}e.scrollTop=0}};var oe=.032,Z=([a,e])=>[(a+5)/oe+.5,(e+85)/oe+.5],Ze=a=>a.rings.map(e=>"M"+e.map(t=>Z(t).map(i=>i.toFixed(2)).join(" ")).join("L")+"Z").join(""),Ke=a=>{let e=a.map(i=>i[0]),t=a.map(i=>i[1]);return{left:Math.min(...e),right:Math.max(...e),top:Math.min(...t),bottom:Math.max(...t)}},St=(a,e)=>a.left<e.right&&a.right>e.left&&a.top<e.bottom&&a.bottom>e.top,ge=a=>["shop","hotel-room","mezzanine"].includes(a.use);function _t(a){if(!["hotel-room","shop","mezzanine","cinema"].includes(a.use))return"";let[e,t]=Z(a.label),i=a.use==="cinema"?"C"+Number(a.id.slice(-2)):Ae(a),s=a.use==="hotel-room"?' textLength="98" lengthAdjust="spacingAndGlyphs"':"";return'<text x="'+e+'" y="'+t+'"'+s+">"+z(i)+"</text>"}function Ae(a){return a.use==="shop"||a.use==="mezzanine"?a.id.slice(-2):a.use==="hotel-room"?a.id.slice(-3):a.use==="toilet"?"Bath":a.use==="other"?a.id.slice(-2):a.name.replace("Shopping atrium","Atrium").replace("North cinema foyer","Foyer").replace("Hotel reception","Reception").replace("Swimming pool","Pool").replace("Guest corridor","Hall").replace("Terrace banquet","Banquet").replace("Terrace dining","Dining").replace("Service shaft","Shaft").replace("Shop ","").replace("Lift lobby","Lifts")}var ve=class{constructor(e,t){this.spaces=e;let i=this.svg=l("inset-plan");this.small=matchMedia("(max-width:760px), (max-height:600px)"),this.small.addEventListener("change",()=>this.enlarge(!1)),l("inset-zoom").addEventListener("click",()=>this.enlarge(!this.enlarged)),document.addEventListener("pointerdown",r=>{this.enlarged&&!l("inset-dock").contains(r.target)&&this.enlarge(!1)});let s=r=>{let o=r.type==="focusout"?null:e.rooms.get(r.target.closest("[data-stop]")?.dataset.stop);l("inset-title").textContent=o?.name||this.level?.name||""};for(let r of["pointerover","focusin","pointerleave","focusout"])i.addEventListener(r,s);i.addEventListener("click",r=>{let o=r.target.closest("[data-stop]");if(!o||r.ctrlKey||r.metaKey||r.shiftKey||r.altKey)return;r.preventDefault();let n=o.dataset.stop;this.enlarged&&this.enlarge(!1),this.id!==n&&t(n)}),i.addEventListener("keydown",r=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r.key))return;let o=[...i.querySelectorAll("[data-stop]")],n=o.indexOf(r.target);if(n<0)return;r.stopPropagation(),r.preventDefault();let h=["ArrowLeft","ArrowUp"].includes(r.key)?-1:1;o[(n+h+o.length)%o.length].focus({preventScroll:!0})})}get visible(){return!l("inset").hidden}enlarge(e){let t=l("inset"),i=l("inset-zoom"),s=l("inset-drawing"),r=this.small.matches&&!e;this.enlarged=e,t.classList.toggle("compact",r),t.classList.toggle("enlarged",e),i.setAttribute("aria-expanded",e),i.setAttribute("aria-label",e?"Shrink mini map":"Enlarge mini map"),i.innerHTML=D(e?"shrink":"expand"),r&&s.contains(document.activeElement)&&i.focus({preventScroll:!0}),s.inert=r,this.level&&(l("inset-title").textContent=r?this.level.id:this.level.name)}show(e){let t=l("locate"),i=e?"Hide mini map":"Show mini map";t.setAttribute("aria-expanded",e),t.setAttribute("aria-label",i),t.title=i+" (M)",t.innerHTML=D(e?"minus":"plan"),l("inset").hidden=!e}close(){this.visible&&(l("inset").contains(document.activeElement)&&l("locate").focus({preventScroll:!0}),this.enlarged&&this.enlarge(!1),this.show(!1))}open(e){let t=this.svg,i=this.spaces.level(e);if(this.id=e.id,i!==this.level){this.level=i;let c=this.spaces.floorList(i.id),d=Ke(c.flatMap(v=>v.rings[0].map(Z))),{left:f,right:p,top:u,bottom:g}=d;t.setAttribute("viewBox",[f-60,u-60,p-f+120,g-u+120].join(" ")),t.innerHTML='<image href="'+S("./maps/"+i.id+".webp")+'" width="1532" height="2688"/>'+c.map(v=>'<a href="'+N(v)+'" data-stop="'+v.id+'" tabindex="-1" aria-label="'+z(v.name)+'"><path d="'+Ze(v)+'"/>'+_t(v)+"</a>").join("")+'<circle r="42" aria-hidden="true"/>',l("inset").setAttribute("aria-label",i.name+" map")}let s=t.querySelector("[aria-current]");s&&(s.removeAttribute("aria-current"),s.setAttribute("tabindex",-1));let r=t.querySelector('[data-stop="'+e.id+'"]');r.setAttribute("aria-current","location"),r.setAttribute("tabindex",0);let o=t.querySelector("circle"),[n,h]=Z(e.label);o.setAttribute("cx",n),o.setAttribute("cy",h),this.enlarge(!1),this.show(!0)}},be=class{constructor(e,t,i,s){this.spaces=e,this.select=t,this.enter=i,this.onError=s,this.map=l("map"),this.paper=l("paper"),this.render=W(()=>this.paint()),this.reframe=X();let r=ue(this.map,{start:()=>this.reframe.stop(),pan:(h,c)=>this.pan(h,c),zoom:(h,c)=>this.zoom(h,c),moving:h=>this.map.classList.toggle("moving",h),tap:h=>this.tap(h)});this.cancel=()=>{this.reframe.stop(),r()};let o=[...e.levels].reverse();l("levels").innerHTML=o.map(h=>'<button data-level="'+h.id+'" title="'+h.name+" · "+h.uses+'" aria-label="'+h.name+'">'+h.id+"</button>").join("");let n=h=>100*(35-h)/41;l("cuts").innerHTML=o.map((h,c)=>{let d=n(c?o[c-1].elevation:35),f="top:"+d+"%;height:"+(n(h.elevation)-d)+"%";return'<button data-level="'+h.id+'" title="'+h.name+" · "+h.uses+'" aria-label="'+h.name+'" style="'+f+'"><span>'+h.id+"</span></button>"}).join(""),l("open-levels").addEventListener("click",()=>{O.matches&&this.expand(!this.expanded)}),l("section").addEventListener("click",h=>{let c=h.target.closest("button[data-level],button[data-space]");c&&(c.dataset.level?this.select(c.dataset.level):this.overview?this.enter(c.dataset.space):this.select(c.dataset.space),this.expand(!1))}),l("selection").addEventListener("click",h=>{h.target.closest("#names")&&(this.names=!this.names,this.showNames())}),O.addEventListener("change",()=>{this.expand(!1),l("open-levels").tabIndex=O.matches?0:-1})}expand(e){this.expanded=e,l("chooser").classList.toggle("open",e),l("open-levels").setAttribute("aria-expanded",e),e&&this.scrollList()}tap({x:e,y:t}){if(this.expanded)return this.expand(!1);let i=document.elementsFromPoint(e,t).find(s=>s.dataset.region);if(i){let s=i.dataset.region;this.overview||s===this.room.id?this.enter(s):this.select(s)}else this.overview||this.select(this.floor)}loadDrawing(){let e=l("drawing"),t=new Image;t.id="drawing",t.alt=this.spaces.floors.get(this.floor).name+" cutaway seen from above",t.draggable=!1,t.fetchPriority="high",t.decoding="async",this.paper.classList.add("outline"),t.setAttribute("aria-busy","true"),e.complete||(e.onload=e.onerror=null,e.removeAttribute("src")),t.onload=t.onerror=async()=>{let i=t.naturalWidth>0;if(i&&t.decode)try{await t.decode()}catch{i=!1}t.isConnected&&(t.removeAttribute("aria-busy"),i?this.paper.classList.remove("outline"):(ae(t.src),l("section").hidden||this.onError(Error("Plan unavailable"))))},e.replaceWith(t),t.src=S("./maps/"+this.floor+".webp")}build(e){this.floor=e.id;let t=this.spaces.floorList(e.id);this.extent=Ke(t.flatMap(h=>h.rings[0].map(Z)));let i=t.map(h=>[h,Z(h.label)]);this.loadDrawing(),l("cutaway").hasAttribute("src")||(l("cutaway").src=S("./maps/section.webp")),l("open-levels").innerHTML="<b>"+e.name+"</b>"+D("down")+"<small>"+e.uses+"</small>",l("open-levels").tabIndex=O.matches?0:-1,l("open-levels").setAttribute("aria-label",e.name+" · "+e.uses+". Select level or space");let s=h=>'<button data-space="'+h.id+'" class="row">'+ze(h,h.from?this.spaces.disclaimer(h):"")+"</button>",r=new Map(t.filter(h=>h.use==="toilet"&&h.id.endsWith("-bath")).map(h=>[h.id.slice(0,-5),h]).filter(([h])=>this.spaces.rooms.get(h)?.use==="hotel-room")),o=new Set(r.values());l("room-list").innerHTML=t.filter(h=>!o.has(h)).map(h=>{let c=r.get(h.id);if(!c)return s(h);let d=z(c.name+" · "+H(c));return'<div class="suite">'+s(h)+'<button class="row bath" data-space="'+c.id+'" title="'+d+'" aria-label="'+d+'"><b>Bath</b><span class="area">'+H(c)+"</span></button></div>"}).join(""),l("areas").innerHTML=[...t].sort((h,c)=>c.area-h.area).map(h=>'<path data-region="'+h.id+'" d="'+Ze(h)+'"><title>'+z(h.name)+" · "+H(h)+"</title></path>").join(""),l("labels").innerHTML=i.map(([h,[c,d]])=>'<span data-region="'+h.id+'"'+(ge(h)?h.use==="hotel-room"?' class="unit"':' class="unit bay"':"")+' style="left:'+c+"px;top:"+d+'px">'+z(Ae(h))+"</span>").join(""),this.marks=i.map(([h,[c,d]],f)=>({r:h,x:c,y:d,node:l("labels").children[f],width:Ae(h).length*6.1+13}));for(let h of l("section").querySelectorAll("[data-level]"))h.dataset.level===e.id?h.setAttribute("aria-current","location"):h.removeAttribute("aria-current");let n=l("levels").querySelector("[aria-current]");n&&(n.parentElement.scrollTop=n.offsetTop-(n.parentElement.clientHeight-n.offsetHeight)/2)}scrollList(){let e=l("room-list"),t=e.querySelector("[aria-current]");if(!t||!e.clientHeight)return;let i=t.offsetTop-e.offsetTop;(i<e.scrollTop||i+t.offsetHeight>e.scrollTop+e.clientHeight)&&(e.scrollTop=i-(e.clientHeight-t.offsetHeight)/2)}get sameSize(){return this.map.clientWidth===this.fitWidth&&this.map.clientHeight===this.fitHeight}showNames(){let e=!this.overview||!!this.names;this.paper.classList.toggle("unlabelled",!e),this.overview&&(l("names").textContent=e?"Hide labels":"Show labels",l("names").setAttribute("aria-pressed",e))}open(e,t,i){let s=t==="room"&&this.room===e&&this.sameSize;this.room=e,this.overview=i;let r=this.floor!==e.floor,o=this.spaces.level(e);this.expand(!1),r?this.build(o):l("drawing").complete&&!l("drawing").naturalWidth&&this.loadDrawing();let n=l("room-list");if(n.querySelector("[aria-current]")?.removeAttribute("aria-current"),l("areas").querySelector(".selected")?.classList.remove("selected"),l("selection").classList.toggle("overview",i),i){n.scrollTop=0;let c=matchMedia("(pointer:coarse)").matches?"Tap a space":"Select a space";l("selection").innerHTML="<div><b>Top view</b><small>"+c+' to enter 360°</small></div><button id="names"></button>',this.showNames(),this.fit(t==="section"&&!r);return}this.showNames(),n.querySelector('[data-space="'+e.id+'"]').setAttribute("aria-current","location"),this.scrollList(),l("areas").querySelector('[data-region="'+e.id+'"]').classList.add("selected");let h=e.from?this.spaces.disclaimer(e):e.inferred?"Inferred detail":this.spaces.disclaimer(e);if(l("selection").innerHTML="<div><b>"+z(e.name)+"</b><small>"+H(e)+" · "+z(h)+'</small></div><a class="primary" href="'+N(e)+'">'+D("sphere")+(e.from?"See view":"View 360°")+"</a>",s)this.render();else if(t!=="section"||r)this.fit();else{let[c,d]=Z(e.label),{cx:f,cy:p,halfW:u,halfH:g}=this.frame();if(Math.abs(c*this.s+this.x-f)>u+1||Math.abs(d*this.s+this.y-p)>g+1)return this.place(f-c*this.s,p-d*this.s,this.s,!0);this.render()}}frame(){let e=this.map.clientWidth,t=this.map.clientHeight,i=O.matches?70:17,s=t-l("selection").offsetTop+(O.matches?7:14),r=O.matches?61:74;return{w:e,h:t,cx:e/2,cy:(t+i-s)/2,halfW:e/2-r,halfH:Math.max(35,(t-i-s)/2)}}place(e,t,i,s){let{x:r,y:o,s:n}=this;if(!s||!n||r===e&&o===t&&n===i){Object.assign(this,{x:e,y:t,s:i}),this.render();return}this.reframe.to(h=>{this.x=r+(e-r)*h,this.y=o+(t-o)*h,this.s=n+(i-n)*h,this.render()},185)}fit(e=!1){if(this.map.offsetWidth===0)return;this.cancel();let{cx:t,cy:i,halfW:s,halfH:r,w:o,h:n}=this.frame();this.fitWidth=o,this.fitHeight=n;let{left:h,right:c,top:d,bottom:f}=this.extent,p=this.base=Math.min(2*s/(c-h),2*r/(f-d));this.place(t-(h+c)*.5*p,i-(d+f)*.5*p,p,e)}pan(e,t){this.reframe.stop(),this.x+=e,this.y+=t,this.render()}zoom(e,t){this.reframe.stop();let{cx:i,cy:s}=this.frame(),r=this.map.getBoundingClientRect(),o=t?t.x-r.left:i,n=t?t.y-r.top:s,h=w(this.s*e,this.base,Math.max(1.55,this.base*7));if(h===this.base){let{left:c,right:d,top:f,bottom:p}=this.extent;this.x=i-(c+d)*.5*this.base,this.y=s-(f+p)*.5*this.base}else this.x=o-(o-this.x)*h/this.s,this.y=n-(n-this.y)*h/this.s;this.s=h,this.render()}paint(){if(!l("map").offsetWidth||!this.s)return;let{cx:e,cy:t,w:i,h:s}=this.frame(),{left:r,right:o,top:n,bottom:h}=this.extent;this.x=w(this.x,e-this.s*o,e-this.s*r),this.y=w(this.y,t-this.s*h,t-this.s*n),this.paper.style.transform="translate("+this.x+"px,"+this.y+"px) scale("+this.s+")",this.paper.style.setProperty("--inv",1/this.s);let c=[.2,.5,1,2,5,10,20,50].find(v=>v*this.s/oe>35)||50;l("measure").style.width=c*this.s/oe+"px",this.unit!==c&&(l("measure").innerHTML="<span>"+c+" m</span>",this.unit=c);let d=[],f=this.s/this.base,p=this.s/oe<6.3;l("labels").classList.toggle("tight",p);let u=this.overview?null:this.room,g=this.marks.find(v=>v.r===u);for(let{r:v,x:b,y:x,node:y,width:T}of[...g?[g]:[],...this.marks.filter(R=>R!==g&&ge(R.r)),...this.marks.filter(R=>R!==g&&!ge(R.r))]){let R=this.x+this.s*b,_=this.y+this.s*x,m=ge(v),M=m?(p?10:12.5)-(v.use==="hotel-room"?0:1.5):T/2+2,A=m?p?8.5:10:11,k={left:R-M,right:R+M,top:_-A,bottom:_+A},L=v!==u&&(v.from&&f<2.6||!m&&!this.spaces.popular.has(v.id)&&(v.area<14&&f<2||v.area<36&&f<1.2&&v.use!=="stair")||k.right<0||k.bottom<0||k.left>i||k.top>s||d.some(B=>St(k,B)));y.hidden!==L&&(y.hidden=L),y.classList.toggle("selected",v===u),L||d.push(k)}l("map").dataset.level=this.floor,l("map").dataset.space=u?.id||"",l("map").dataset.zoom=f.toFixed(2)}};var V=Math.asin((1.6-14)/112)/F,$e=a=>a*a*(3-2*a);function Qe(a,e,t,i){let s=Math.cos(a*F),r=Math.sin(a*F),o=1-$e(w((e-V)/(14-V),0,1)),h=112+(68+10*r*r*s*s*4-5*r+7*Math.max(0,-s)-112)*o,c=(1-$e(w((e-48)/42,0,1)))/h,d=Math.sin(e*F)*(1-o),f=Math.sqrt(Math.max(0,1-d*d)),p=14+112*Math.sin(e*F),u=p-h*d,g=0,v=1/0,b=-1/0;for(let m of[-20.1,20.1])for(let M of[-32.3,32.3])for(let A of[0,32.5]){let k=m*r-M*s,L=A-u,B=1-c*(k*f+L*d);g=Math.max(g,Math.abs(m*s+M*r)/B);let Y=(L*f-k*d)/B;v=Math.min(v,Y),b=Math.max(b,Y)}let x=.5*(b+v)*o,y=i*Math.min(.828*t/g,.735/Math.max(b-x,x-v)),T=.6,R=(f*(1/y-x)+T-u)/(d+c*(u-T)),_=1/Math.max(1536,R/1.5);return{right:[s,r,0],up:[-r*d,s*d,f],back:[r*f,-s*f,d],fx:y/t,fy:y,inv:c,pitch:e,target:u,shift:x,depthScale:_,eye:p}}var te=`
uniform vec3 rightAxis,upAxis,back;
uniform vec2 scale;
uniform float reciprocal,shift,depthScale;
uniform vec3 centre;
vec4 project(vec3 p) {
  float z=dot(p,back);
  float q=1.-reciprocal*z;
  return vec4(vec2(dot(p,rightAxis),dot(p,upAxis)-q*shift)*scale,.75*q-z*depthScale,q);
}
`,ke=`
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
vec3 grassTile(vec2 tile) {
  vec2 span=vec2(506.,186.)/2048.;
  vec2 at=vec2(1539.,1859.)/2048.+span*fract(tile);
  vec3 tuft=textureGrad(detailMap,at,dFdx(tile)*span,dFdy(tile)*span).rgb;
  return tuft*mix(vec3(.52,.773,.628),vec3(.184,.257,.218),night);
}
vec3 asphalt(vec2 p) {
  vec2 tile=abs(fract(p/vec2(31.,26.))*2.-1.);
  vec3 tex=texture(detailMap,vec2(.506,.339)+tile*vec2(.486,.225)).rgb;
  vec3 chip=finishTile(p/5.65,1.);
  return tex*mix(vec3(.82,.86,.93),vec3(.94,.97,1.),night)*(.46+chip*1.98);
}
`,Re=`
uniform sampler2D sky;
vec3 skyline(vec3 ray) {
  float elevation=degrees(asin(clamp(ray.z,-1.,1.)));
  float az=atan(ray.x,ray.y)/6.28318530718;
  float eye=centre.z+112.*back.z;
  float h=elevation+clamp((eye-22.)*.114,0.,10.);
  h=clamp(h,-6.,6.)+10.35*tanh((h-clamp(h,-6.,6.))/10.35);
  float curb=degrees(atan(eye,44.+112.*length(back.xy)));
  float v=elevation+curb;
  v=clamp(v,-7.,7.)+10.*tanh((v-clamp(v,-7.,7.))*.1);
  vec3 horizon=textureLod(sky,vec2(az,(192.-h*11.42)/832.),.62).rgb;
  float strip=48.+1360.*fract((az+.11)*3.);
  vec3 avenue=textureLod(sky,vec2(strip/4096.,(616.-v*12.5)/832.),.58).rgb;
  float raised=smoothstep(.006,.213,back.z);
  horizon=mix(avenue,horizon,raised);
  // Above the skyline use a continuous sky dome. The top few pixels of
  // a street photo cannot cover a whole hemisphere without streaking.
  float zenith=sqrt(max(0.,ray.z));
  vec3 daylight=mix(vec3(.868,.882,.91),vec3(.498,.617,.761),zenith);
  float sunlight=max(0.,dot(ray,normalize(vec3(-1.03,-.62,1.))));
  daylight+=vec3(.39,.324,.22)*pow(sunlight,9.);
  vec3 evening=mix(vec3(.161,.211,.316),vec3(.019,.053,.118),zenith);
  // Align the actual Cycles environment with the shadow azimuth. Keep a
  // little warm haze from the street plate at the distant tree line.
  float u=fract(az+mix(.942,.932,night));
  vec2 uv=vec2(1536.+1024.*u,655.-2.84*max(0.,elevation));
  vec3 clouds=textureLod(sky,uv/vec2(4096.,832.),.25).rgb;
  vec3 dome=mix(mix(daylight,clouds,.41),mix(evening,clouds*vec3(.18,.24,.44),.62),night);
  return mix(horizon,dome,smoothstep(4.,15.,elevation));
}
float clarity(vec2 p,vec3 ray) {
  float far=1.-smoothstep(88.,196.,length(p));
  float side=smoothstep(0.,45.,dot(p,back.xy));
  // The 501.6 m neighbourhood covers every steep downward ray. Blend
  // the skyline only where that ray approaches the far edge of the map.
  float high=smoothstep(.155,.338,-ray.z);
  return mix(max(far,side),1.,high);
}
`,Je=`
precision highp float;
in vec2 uv;
out vec4 colour;
uniform sampler2D district;
uniform bool overhead,extended;
`+te+ke+Re+`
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
  vec2 mask=clamp(.5+vec2(p.x,-p.y)/168.,.012,.988);
  float garden=textureLod(detailMap,(vec2(1536.)+mask*192.)/2048.,0.).r;
  float groundTone=dot(base,vec3(.23,.62,.15));
  vec3 turf=grassTile(p/vec2(6.,2.2));
  turf*=mix(.52+1.32*groundTone,.42+3.*groundTone,night);
  turf+=night*vec3(.62,.33,.09)*max(.0,base.r-base.b);
  base=mix(base,turf,.98*low*garden);
  float paving=low*smoothstep(31.,72.,nearSide);
  // Pavement and markings stay fixed to the four surveyed streets.
  vec2 delta=p-vec2(-18.92,-50.73);
  vec2 block=vec2(dot(delta,vec2(.9887,.15)),dot(delta,vec2(.15,-.9887)));
  vec2 spacing=min(abs(block-vec2(-38.,-112.)),abs(block-vec2(69.,6.25)));
  float dRoad=min(spacing.x,spacing.y);
  float across=max(spacing.x,spacing.y);
  float longitudinal=spacing.x<spacing.y?block.y:block.x;
  vec3 road=asphalt(block);
  float tone=groundTone;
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
}`,et=`
precision highp float;
layout(location=2) in vec3 origin;
layout(location=3) in vec2 appearance;
out vec2 st;
out float opacity;
out float tone;
out vec2 canopy;
flat out int crownView;
`+te+`
void main() {
  bool nearTree=appearance.y>=3.;
  vec4 row=vec4(origin.xy/128.,appearance.x/12.,appearance.y-(nearTree?3.:0.));
  vec2 uv=vec2(gl_VertexID%2,(gl_VertexID%4)/2);
  float t=dot(row.xy,back.xy);
  float h=row.z;
  float random=fract(dot(row.xy,vec2(.888,.133)));
  bool garden=row.w>1.5;
  float floorZ=origin.z/128.;
  canopy=vec2(0.);
  crownView=gl_VertexID/4;
  // Look down on the same frangipani as in the registered overhead.
  // Their highest modelled leaves are 0.86 of the specimen height.
  // Keep the crown fixed to world north as the camera orbits.
  if (crownView==1) {
    if (!garden) { gl_Position=vec4(2.,2.,2.,1.); return; }
    vec2 offset=uv-.5;
    vec2 source=floorZ<26.45?row.xy+vec2(.34,.16):vec2(-10.13,-15.60);
    st=source+offset*4.2;
    canopy=offset;
    tone=1.;
    opacity=smoothstep(.32,.74,back.z)*(1.-smoothstep(.9848,.996,back.z));
    vec3 top=vec3(row.xy+offset*h*1.36,floorZ+.86*h);
    gl_Position=project(top-centre);
    return;
  }
  vec3 p=vec3(row.xy,floorZ)+rightAxis*(uv.x-.5)*h*(garden?1.045:mix(1.24,1.02,row.w));
  p+=vec3(0.,0.,(uv.y-.02)*h);
  p+=vec3(upAxis.xy,0.)*(uv.y-.02)*h*(garden?.28:.62);
  if(garden) p+=back*h*.185*smoothstep(.1,.47,uv.y);
  p-=centre;
  gl_Position=project(p);
  float side=abs(dot(row.xy,rightAxis.xy));
  float spread=smoothstep(17.,36.,side)*19.;
  float show=1.-smoothstep(7.+spread,26.+spread,t);
  show=max(show,smoothstep(19.,28.,side)*(1.-smoothstep(23.,44.,t)));
  // Tree crowns in front can enter along the edges, or once the viewer
  // can see over them. Keep the centre of the elevation legible.
  show=max(show,smoothstep(.055,.30,back.z)*smoothstep(21.,49.,side));
  show=max(show,smoothstep(.18,.52,back.z));
  show*=1.-smoothstep(45.,60.,t);
  // At eye height let the nearest branches frame the street, provided
  // the inner edge of the crown stays clear of the central entrance.
  float inner=(side-.43*h)*scale.x/max(.04,1.-reciprocal*t);
  float fringe=smoothstep(.64,1.06,inner)*smoothstep(.065,.24,1.-reciprocal*t);
  show=max(show,fringe*(1.-smoothstep(.04,.24,back.z)));
  show=mix(smoothstep(.37,.87,show),show,smoothstep(.05,.32,back.z));
  show*=1.-smoothstep(75.,125.,length(row.xy));
  opacity=nearTree?1.-smoothstep(.435,.735,back.z):show*(1.-smoothstep(.45,.88,back.z));
  tone=nearTree?.95+.09*random:.70+.24*random;
  if(garden) {
    opacity=1.-smoothstep(.50,.88,back.z);
    tone=1.02+.15*random;
  }
  if (random>.5) uv.x=1.-uv.x;
  st=garden?vec2(.75+uv.x*.25,(1.-uv.y)*2./3.):vec2((uv.x+row.w)*.375,1.-uv.y);
}`,tt=`
precision highp float;
in vec2 st;
in float opacity,tone;
in vec2 canopy;
flat in int crownView;
uniform sampler2D treePhoto,aerial;
uniform float night;
out vec4 colour;
void main() {
  if (crownView==1) {
    // The neighbouring lawn and baked shadows stay on the ground.
    vec3 crown=texture(aerial,vec2(.48,.5)+st*vec2(1.,-1.)/128.).rgb;
    float petals=smoothstep(.38,.83,crown.r);
    float rim=length(canopy);
    vec2 maskUV=(vec2(1664.,640.)+canopy*275.)/vec2(2048.,768.);
    float leaves=texture(treePhoto,maskUV).a;
    float cover=(1.-smoothstep(.285+.115*petals,.46,rim))*mix(leaves,1.,petals);
    if (cover*opacity<.025) discard;
    colour=vec4(crown,cover*opacity);
    return;
  }
  vec4 leaf=texture(treePhoto,st);
  if (leaf.a*opacity<.025) discard;
  vec3 c=leaf.rgb*mix(vec3(.82,.82,.83),vec3(.24,.27,.33),night);
  c+=night*vec3(.165,.103,.035)*smoothstep(.31,.98,st.y);
  if(st.x>.75) c+=night*vec3(.39,.242,.08)*smoothstep(.05,.50,st.y);
  c*=.82+.18*(1.-smoothstep(.46,.95,st.y));
  colour=vec4(c*tone,leaf.a*opacity);
}`,xe=`
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 attributes;
uniform float pointScale;
out vec3 world;
out float pane;
flat out vec2 info;
`+te+`
void main() {
  world=position/256.;
  info=attributes;
  pane=mod(attributes.y,32.)/30.;
  vec3 p=world-centre;
  gl_Position=project(p);
  gl_PointSize=max(1.,attributes.x*pointScale/gl_Position.w);
}`,it=`
precision highp float;
flat in vec2 info;
in vec3 world;
uniform vec3 back;
uniform vec3 rightAxis,upAxis;
uniform sampler2D treePhoto;
uniform float night;
uniform float fade;
out vec4 colour;
void main() {
  vec2 p=gl_PointCoord*2.-1.;
  float shape=1.-dot(p,p);
  float detail=fract(sin(dot(floor(p*6.),vec2(13.4,57.3))+info.y)*1763.34);
  bool broad=world.y<0.||world.y>39.||world.x>20.&&world.y>30.;
  float blend=broad?smoothstep(.455,.656,back.z):1.;
  float alpha=fade*blend*smoothstep(.005,.51,shape+(detail-.52)*.55);
  if (alpha<.16) discard;
  float tone=info.y/255.;
  vec3 shadow=mix(vec3(.066,.097,.043),vec3(.022,.034,.028),night);
  vec3 sun=mix(vec3(.48,.53,.203),vec3(.15,.176,.067),night);
  vec3 leaf=mix(shadow,sun,tone*tone*.82+.18*tone);
  if (broad) {
    // Sample in world space across the real leaf clusters. The image
    // varies with height and the branches keep their surveyed parallax.
    vec4 tree=world.y<0.?(world.x< -11.3?vec4(-15.06,-44.38,8.25,0.):
              world.x<-.6?vec4(-7.55,-43.63,7.55,1.):vec4(4.58,-41.65,8.97,0.)):
              (world.x>18.?vec4(22.38,35.57,5.68,1.):vec4(12.08,43.97,6.25,0.));
    vec2 point=world.xy+(rightAxis.xy*p.x-upAxis.xy*p.y)*info.x/256.;
    vec2 rel=clamp(.5+(point-tree.xy)*vec2(1.,-1.)/tree.z,.012,.988);
    vec2 tile=vec2(1536.+256.*tree.w,512.)+256.*rel;
    vec4 crown=textureLod(treePhoto,tile/vec2(2048.,768.),1.18);
    vec3 painted=crown.rgb*(.59+.63*tone)*mix(vec3(.95,.995,.92),vec3(.26,.265,.279),night);
    leaf=mix(leaf,painted,.89*crown.a);
    alpha*=.4+.6*crown.a;
  }
  colour=vec4(leaf*(.83+.24*detail+.12*shape),alpha);
}`,st=`
precision highp float;
flat in vec2 info;
out vec4 colour;
void main() { colour=vec4(info.x/255.,0.,0.,1.); }`,rt=`
precision highp float;
in vec3 world;
in float pane;
flat in vec2 info;
out vec4 colour;
uniform sampler2D walls,zmap,shadeMap;
uniform float selected;
`+te+ke+Re+`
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
    if (material==7.) paint=mix(vec3(.571,.369,.218),vec3(.286,.179,.094),night)*(.53+.54*sun);
    if (material==10.||material==11.) {
      vec3 leaves=grassTile(vec2(world.x+world.y*.37,world.y+world.z)*vec2(.87,1.97));
      float foliageLight=(.58+.44*sun+.18*n.z)*(.63+.37*smoothstep(.0,.48,world.z));
      paint=(material==10.?leaves:mix(vec3(.71,.225,.257),vec3(.328,.122,.075),night))*foliageLight;
      paint+=night*site*vec3(.22,.192,.092);
    }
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
  // A registered head-on elevation cannot describe the side and bottom
  // of a 200 mm reveal. Let the stone returns and bronze profiles shade
  // themselves all the way around each edge of the real window.
  if (level>=1.&&level<=7.) {
    vec2 plane=abs(n.z)>.64?world.xy:vec2(lateral?world.y:world.x,world.z);
    vec3 limestone=finishTile(plane/3.93,0.)/vec3(.696,.615,.478);
    bool south=world.y< -31.91&&abs(world.x)<19.60;
    bool north=world.y>31.91&&abs(world.x)<19.60;
    bool ends=(south||north)&&abs(n.y)<.35;
    bool sides=abs(world.x)>19.66&&abs(world.y)<31.85&&abs(n.x)<.35;
    if(material==0.) {
      paint*=mix(vec3(1.),limestone,.25);
      paint*=1.-.029*seam;
      if((ends||sides)&&level>=5.) {
        float depth=ends?32.245-abs(world.y):19.989-abs(world.x);
        float recess=smoothstep(.012,.238,depth);
        vec3 returnStone=stone*limestone*(.59+.52*sun+.17*n.z)*(1.-.30*recess);
        paint=mix(paint,returnStone,.34+.53*recess);
      }
    }
    if (material==2.) {
      float glancing=pow(1.-clamp(dot(n,facing),0.,1.),2.);
      float lightEdge=.54+.56*sun+.28*max(0.,n.z)+.51*glancing;
      vec3 frame=mix(vec3(.227,.192,.158),vec3(.132,.117,.102),night)*lightEdge;
      float bronze=level>=6.?.84:.58;
      paint=mix(paint,frame,bronze);
    }
  }
  // A single interior extends across the panes of a real opening. Keep
  // glazing and frames separate so a reflection moves as the viewer turns.
  if ((material==1.||material>=32.)&&level>=1.&&level<=7.&&abs(n.z)<.3) {
    vec3 r=reflect(-facing,n);
    float incidence=max(0.,dot(n,facing));
    vec3 reflected=skyline(r);
    reflected=mix(reflected,vec3(.31,.409,.515)*(1.-night*.79),.19);
    float skylight=smoothstep(-.24,.07,r.z);
    reflected*=mix(vec3(.58,.69,.74),vec3(.955,1.,1.035),skylight);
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
      float presence=.104+.095*(1.-incidence);
      float opening=smoothstep(.08,.39,dot(paint,vec3(.27,.60,.13)));
      roomLight*=mix(1.,.25+.84*opening,night);
      paint=mix(roomLight,paint,sampleA.a*(1.-presence));
      paint*=.84+.16*smoothstep(0.,.11,height-world.z);
    }
    float strength=(.139+.091*skylight+.57*pow(1.-incidence,3.))*(1.-.72*night);
    paint=mix(paint,reflected,strength);
    if (material>=32.) {
      float below=(level==6.?22.222656:25.574219)-world.z;
      float surround=min(min(pane,1.-pane)*3.,min(below,2.176-below));
      paint*=.68+.32*smoothstep(.0,.13,surround);
    }
  }
  if (material==6.) paint=mix(vec3(.16,.122,.078),vec3(.033,.026,.021),night)*(.81+.45*sun);
  // Sunlit caps and light fixtures stand out above the darker recesses.
  if (level>0.&&level<8.&&material==0.&&world.z<.68) paint*=.76+.24*smoothstep(.0,.68,world.z);
  paint=mix(paint,overhead,smoothstep(.9848,.99995,back.z));
  if (selected>0.&&level==selected) {
    paint=mix(paint,vec3(1.,.79,.48),.105);
  }
  colour=vec4(paint,1.);
}`,at=`
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 attributes;
out vec3 world;
out vec2 texel;
flat out float surface;
`+te+`
void main() {
  world=position/128.;
  texel=attributes;
  surface=attributes.y<224.?0.:attributes.y;
  vec3 p=world-centre;
  gl_Position=project(p);
}`,ot=`
precision highp float;
in vec3 world;
in vec2 texel;
flat in float surface;
out vec4 colour;
uniform sampler2D district;
`+te+ke+Re+`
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
  } else if (surface>=230.&&surface<=235.) {
    // Cars and their contact shadows on the ground plate hand over to
    // the overhead photograph together. Buildings recede sooner.
    opacity=1.-smoothstep(.98,.996,back.z);
  } else if (surface>=236.) {
    opacity*=1.-smoothstep(76.,107.,distanceToSite);
    opacity*=1.-smoothstep(.39,.72,back.z);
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
  } else if(surface>=236.) {
    vec2 q=world.xy-vec2(-18.92,-50.73);
    vec2 uv=vec2(dot(q,vec2(.9887,.15)),dot(q,vec2(.15,-.9887)));
    vec3 plate=mix(grade(world.xy),texture(district,.5+vec2(world.x,-world.y)/501.6).rgb,
                   smoothstep(54.,63.,max(abs(world.x),abs(world.y))));
    float value=dot(plate,vec3(.23,.62,.15));
    vec3 warm=night*max(.0,plate.r-plate.b)*vec3(.88,.51,.23);
    float daylight=mix(.62+.92*value,.71+1.82*value,night);
    if (surface==236.) {
      c=grassTile(uv/vec2(6.,2.2))*daylight+warm;
    } else if (surface==237.) {
      c=finishTile(uv/3.6,2.)*mix(vec3(1.13,1.13,1.19),vec3(.43,.43,.45),night);
      c=(c*daylight+warm)*(.63+.37*max(0.,n.z));
    } else if (surface==238.) {
      float along=dot(uv,vec2(1.));
      float stripe=step(.5,fract(along*.76));
      c=vec3(texel.x>.5?.52:mix(.19,.79,stripe));
      c=c*(.46+.34*sun+.17*n.z)*(1.-night*.69)+warm;
    } else {
      float h=smoothstep(-.1,.49,world.z);
      vec2 sheet=abs(n.z)>.55?uv:vec2(uv.x+uv.y,world.z);
      c=grassTile(sheet/vec2(1.65,.62))*(.4+.46*h+.45*sun)*vec3(.82,.86,.65)+warm;
    }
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
    if (surface==230.||surface==232.||surface==233.) {
      vec3 incident=normalize((world-centre)*reciprocal-back);
      vec3 reflected=reflect(incident,n);
      float rim=pow(1.-clamp(dot(-incident,n),0.,1.),3.);
      float sunspot=pow(max(0.,dot(reflected,normalize(vec3(-1.03,-.62,1.)))),20.);
      vec3 skyLight=skyline(reflected);
      c=mix(c,skyLight,(surface==232.?.35:surface==233.?.5:.094)+.36*rim);
      c+=vec3(.85,.78,.64)*sunspot*(1.-.82*night);
    }
    if (surface==229.) c=mix(c,vec3(1.,.83,.55),night);
    if (surface==234.) c+=night*vec3(.21,.017,.006);
    c*=.62+.38*smoothstep(-.1,.42,world.z);
  }
  colour=vec4(c,opacity);
}`;var nt=[null,"GF","MZ","F1","F2","F3","F4","F5","F6","RF"],Le=["top","sky","walls","depth","district","ground","detail","trees","shade"],Se="./free/";function Dt(a){let e=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0);if(e)return a.flush(),new Promise(t=>{let i=()=>{if(a.isContextLost()||!a.isSync(e))return t();if(a.clientWaitSync(e,0,0)===a.TIMEOUT_EXPIRED)return setTimeout(i,6);a.deleteSync(e),t()};i()})}async function Pt(a){let e=S(Se+"skin.bin.gz"),t=await fetch(e,{signal:a,mode:"same-origin",headers:{Accept:"application/octet-stream"},priority:"high"});if(!t.ok)throw Error("Exterior geometry unavailable");try{let i=await t.arrayBuffer(),s=new Uint8Array(i,0,2);if(s[0]===31&&s[1]===139){let d=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));i=await new Response(d).arrayBuffer()}let r=new DataView(i,0,16),o=r.getUint32(4,!0),n=r.getUint32(8,!0),h=r.getUint32(12,!0),c=(i.byteLength-16)/8-o-n-h;if(r.getUint32(0)!==1094930995||c%3||c<300||!o||!n||n%3||!h)throw Error("Incomplete exterior geometry");return{stream:new Uint8Array(i,16),vertices:c,points:o,setting:n,trees:h}}catch(i){throw a.aborted||ae(new URL(e,location.href).href),i}}function ht([a,e],t){let i=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let[o,n]=t[s],[h,c]=t[r];n>e!=c>e&&a<o+(h-o)*(e-n)/(c-n)&&(i=!i)}return i}var we=class{constructor(e,t,i,s){this.canvas=e,this.rooms=t.filter(r=>["RF","F6","GF"].includes(r.floor)&&!r.from),this.onFrame=i,this.onError=s,this.tween=X(),this.redraw=W(()=>this.paint()),this.bearing=330,this.pitch=23,this.zoom=1,this.textures={},this.init(),this.gl&&(e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.request?.abort(),this.lost=!0}),e.addEventListener("webglcontextrestored",()=>{e===this.canvas&&(this.lost=!1,this.init(),this.gl||(this.pitch=90),this.visible&&this.retry())}))}init(){let e=this.gl=typeof DecompressionStream<"u"&&this.canvas.getContext("webgl2",{depth:!0,alpha:!1,antialias:!0,powerPreference:"low-power"});if(this.mesh=this.pick=null,this.textures={},this.spares={},!e){this.ctx=this.canvas.getContext("2d",{alpha:!1});return}try{if(e.getParameter(e.MAX_TEXTURE_SIZE)<4096)throw Error("Texture size limited");this.landscape=C(e,J,Je),this.building=C(e,xe,rt),this.ids=C(e,xe,st),this.trees=C(e,xe,it),this.plants=C(e,et,tt),this.neighbours=C(e,at,ot)}catch{let t=this.canvas.cloneNode(!1);this.canvas.replaceWith(t),this.canvas=t,this.gl=null,this.ctx=t.getContext("2d",{alpha:!1});return}e.disable(e.DITHER),this.aniso=e.getExtension("EXT_texture_filter_anisotropic")}get overhead(){return!this.gl||this.pitch>=89.999}get modelReady(){return!!this.mesh&&Le.every(e=>this.textures[e]||e==="district"&&this.districtFailed)}open(e,t,i=!1,s=!1){this.visible=!0,this.interrupt(),this.canvas.hidden=!1,this.highlight(null),t&&Object.assign(this,t),this.targetTop=i,!this.gl||i&&!s?this.pitch<89.999&&Object.assign(this,{pitch:90,bearing:0,zoom:1}):!i&&this.overhead&&(this.pitch=23),this.flyOnLoad=i&&s&&!!this.gl,this.light!==e||!this.request?(this.light=e,this.retry()):this.ensure()}retry(){this.release(!0),this.request=new AbortController,this.ensure()}release(e=!1){this.request?.abort(),this.request=null,this.pending=new Set;let t=e&&!this.lost?["depth","trees","shade"]:[],i={...this.spares,...this.textures};if(this.spares={},this.gl&&!this.lost)for(let[s,r]of Object.entries(i))t.includes(s)||(e?this.spares[s]=r:this.gl.deleteTexture(r));this.textures=Object.fromEntries(Object.entries(this.textures).filter(([s])=>t.includes(s))),this.plan=this.district=null,this.districtFailed=!1,this.ready=!1}close(){if(this.interrupt(),this.visible=!1,this.release(),this.mesh&&!this.lost){let e=this.gl;e.deleteBuffer(this.mesh.buffer),e.deleteBuffer(this.mesh.roots),e.deleteVertexArray(this.mesh.vao),e.deleteVertexArray(this.mesh.grove),this.mesh=null,this.pick&&(e.deleteRenderbuffer(this.pick.depth),e.deleteRenderbuffer(this.pick.colour),e.deleteFramebuffer(this.pick.frame),this.pick=null),e.flush()}this.canvas.hidden=!0,delete this.canvas.dataset.quality}ensure(){if(!(!this.visible||this.lost)){if(this.gl&&(!this.overhead||this.departure)){this.modelReady||(this.ready=!1),this.mesh||this.receive("skin");for(let e of Le.slice(1))!this.textures[e]&&!(e==="district"&&this.districtFailed)&&this.receive(e)}!this.textures.top&&!this.plan&&this.receive("top"),this.departure||this.redraw()}}async receive(e){let t=this.pending;if(t.has(e))return;t.add(e);let{signal:i}=this.request,s,r=!1,o=()=>{let n=this.transfer;return this.transfer=new Promise(h=>{s=h}),n};try{if(e==="skin"){let n=await Pt(i);i.aborted||this.install(n)}else{let n=e==="depth"||e==="shade",h=n?e+".png":e==="trees"?"trees.webp":(e==="walls"?"":e+"-")+this.light+".webp",c=!this.gl||e==="top",d=c?await G(Se+h,"high",i):await $(Se+h,"high",i,o);try{c&&this.gl&&!i.aborted&&await o(),i.aborted||(this.gl?(this.upload(e,d,n),r=!0):this[e==="top"?"plan":"district"]=d)}finally{d.close?.()}}}catch(n){if(i.aborted)return;if(e==="district")this.districtFailed=!0;else{this.onError(n);return}}finally{s?.(r?Dt(this.gl):void 0),t.delete(e)}i.aborted||(this.departure?this.modelReady&&this.animate(...this.departure):this.redraw())}upload(e,t,i){let s=this.gl,r=s.TEXTURE_2D,o=this.spares[e];if(o)delete this.spares[e],s.bindTexture(r,o);else{o=s.createTexture(),s.bindTexture(r,o);let n=i?1:1+Math.floor(Math.log2(Math.max(t.width,t.height)));s.texStorage2D(r,n,i?s.R8:s.RGBA8,t.width,t.height),s.texParameteri(r,s.TEXTURE_WRAP_S,e==="sky"?s.REPEAT:s.CLAMP_TO_EDGE),s.texParameteri(r,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(r,s.TEXTURE_MIN_FILTER,i?s.NEAREST:s.LINEAR_MIPMAP_LINEAR),s.texParameteri(r,s.TEXTURE_MAG_FILTER,i?s.NEAREST:s.LINEAR),this.aniso&&!i&&s.texParameterf(r,this.aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,s.getParameter(this.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}s.texSubImage2D(r,0,0,0,i?s.RED:s.RGBA,s.UNSIGNED_BYTE,t),i||s.generateMipmap(r),this.textures[e]=o}install({stream:e,vertices:t,points:i,setting:s,trees:r}){let o=this.gl,n=o.createVertexArray(),h=o.createBuffer();o.bindVertexArray(n),o.bindBuffer(o.ARRAY_BUFFER,h);let c=(t+i+s)*8;o.bufferData(o.ARRAY_BUFFER,e.subarray(0,c),o.STATIC_DRAW),o.vertexAttribPointer(0,3,o.SHORT,!1,8,0),o.vertexAttribPointer(1,2,o.UNSIGNED_BYTE,!1,8,6),o.enableVertexAttribArray(0),o.enableVertexAttribArray(1);let d=o.createVertexArray();o.bindVertexArray(d);let f=o.createBuffer(),p=new Int16Array(e.buffer,e.byteOffset+c,r*4).slice(),u=new Int16Array(p.length),g=Array.from({length:r},(v,b)=>p.subarray(b*4,b*4+4));o.bindBuffer(o.ARRAY_BUFFER,f),o.bufferData(o.ARRAY_BUFFER,u.byteLength,o.DYNAMIC_DRAW),o.vertexAttribPointer(2,3,o.SHORT,!1,8,0),o.vertexAttribPointer(3,2,o.UNSIGNED_BYTE,!1,8,6);for(let v of[2,3])o.enableVertexAttribArray(v),o.vertexAttribDivisor(v,1);o.bindVertexArray(null),this.mesh={vao:n,grove:d,buffer:h,count:t,points:i,setting:s,trees:r,roots:f,list:g,sorted:u}}drawPlanting(){let e=this.gl,t=this.mesh;if(t.bearing!==this.bearing||t.pitch!==this.pitch){let[i,s,r]=this.basis.back;t.list.sort((o,n)=>i*(o[0]-n[0])+s*(o[1]-n[1])+r*(o[2]-n[2]));for(let o=0;o<t.list.length;o++)t.sorted.set(t.list[o],4*o);e.bindBuffer(e.ARRAY_BUFFER,t.roots),e.bufferSubData(e.ARRAY_BUFFER,0,t.sorted),t.bearing=this.bearing,t.pitch=this.pitch}this.setProgram(this.plants),e.bindVertexArray(t.grove),e.depthMask(!1),this.pitch<63&&e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.trees),this.pitch>18&&e.drawArraysInstanced(e.TRIANGLE_STRIP,4,4,t.trees),e.depthMask(!0)}setProgram(e){let t=this.gl,{program:i,at:s}=e,{right:r,up:o,back:n,fx:h,fy:c,inv:d,target:f,shift:p,depthScale:u}=this.basis;t.useProgram(i),t.uniform3fv(s("rightAxis"),r),t.uniform3fv(s("upAxis"),o),t.uniform3fv(s("back"),n),t.uniform2f(s("scale"),h,c),t.uniform1f(s("reciprocal"),d),t.uniform3f(s("centre"),0,0,f),t.uniform1f(s("shift"),p),t.uniform1f(s("depthScale"),u),t.uniform1f(s("night"),this.light==="night"?1:0),t.uniform1f(s("selected"),this.selection||0),t.uniform1i(s("overhead"),Number(this.overhead)),t.uniform1i(s("extended"),+!!this.textures.district);for(let[g,v]of["aerial","sky","walls","zmap","district","pavement","detailMap","treePhoto","shadeMap"].entries())t.uniform1i(s(v),g)}drawModel(e){let t=this.gl;t.enable(t.DEPTH_TEST),t.clear(t.DEPTH_BUFFER_BIT),this.setProgram(e),t.bindVertexArray(this.mesh.vao),t.drawArrays(t.TRIANGLES,0,this.mesh.count),e===this.building&&this.pitch<85&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),this.setProgram(this.neighbours),t.drawArrays(t.TRIANGLES,this.mesh.count+this.mesh.points,this.mesh.setting),this.setProgram(this.trees),t.uniform1f(this.trees.at("pointScale"),this.basis.fy*t.drawingBufferHeight/256),t.uniform1f(this.trees.at("fade"),w((85-this.pitch)/15,0,1)),t.drawArrays(t.POINTS,this.mesh.count,this.mesh.points),this.drawPlanting(),t.disable(t.BLEND)),t.bindVertexArray(null)}flat(e,t){let i=this.ctx,{right:s,fy:r}=this.basis,o=64*t*r;if(i.save(),i.fillStyle=this.light==="day"?"#5f6b56":"#131a21",i.fillRect(0,0,e,t),i.translate(e/2,t/2),i.rotate(Math.atan2(s[1],s[0])),this.district){let n=o*1254/320;i.drawImage(this.district,-n/2,-n/2,n,n)}i.drawImage(this.plan,-o*.48,-o*.5,o,o),i.restore()}paint(){let e=this.gl,t=this.canvas;if(!this.visible||this.lost||t.hidden||this.departure||(e?!this.textures.top||!this.overhead&&!this.modelReady:!this.plan))return;let i=Math.min(2,1520/Math.max(t.clientWidth,t.clientHeight,1)),[s,r]=ee(t,2560,34e5,e?i:1),o=[s,r,this.bearing,this.pitch,this.zoom].join("/");if(this.pose!==o&&(this.basis=Qe(this.bearing,this.pitch,s/r,this.zoom),this.pose=o),this.overhead&&!this.district&&!this.textures.district&&!this.districtFailed){let{right:n,up:h,fx:c,fy:d}=this.basis,f=p=>Math.abs(n[p])/c+Math.abs(h[p])/d;(f(0)>59||f(1)>62)&&this.receive("district")}if(e){e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,s,r),e.disable(e.DEPTH_TEST);for(let[n,h]of Le.entries())e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,this.textures[h]||this.textures.top);this.setProgram(this.landscape),e.drawArrays(e.TRIANGLES,0,3),this.overhead||this.drawModel(this.building)}else this.flat(s,r);this.ready=!0,Object.assign(t.dataset,{quality:"full",bearing:this.bearing.toFixed(2),pitch:this.pitch.toFixed(2),zoom:this.zoom.toFixed(2),light:this.light,camera:this.overhead?"top":"free"}),this.onFrame("full"),this.flyOnLoad&&(this.flyOnLoad=!1,this.animate(0,90,1,630))}levelAt(e){if(!this.visible||!this.ready||this.lost||this.turning)return null;let t=this.canvas.getBoundingClientRect(),i=(e.x-t.left)/t.width,s=(e.y-t.top)/t.height;if(i<0||s<0||i>=1||s>=1)return null;if(this.overhead){let{fx:f,fy:p,right:u,up:g}=this.basis,v=(2*i-1)/f,b=(1-2*s)/p,x=[18.92+v*u[0]+b*g[0],-50.73-v*u[1]-b*g[1]];return["RF","F6","GF"].find(y=>this.rooms.some(T=>T.floor===y&&ht(x,T.rings[0])&&!T.rings.slice(1).some(R=>ht(x,R))))||null}if(!this.mesh||!this.textures.depth)return null;let r=this.gl;this.pick||(this.pick={frame:r.createFramebuffer(),colour:r.createRenderbuffer(),depth:r.createRenderbuffer()});let o=this.pick;r.bindFramebuffer(r.FRAMEBUFFER,o.frame);let n=Math.min(1,950/Math.max(t.width,t.height)),h=Math.ceil(t.width*n),c=Math.ceil(t.height*n);if(h!==o.w||c!==o.h){for(let[f,p,u]of[[o.colour,r.RGBA8,r.COLOR_ATTACHMENT0],[o.depth,r.DEPTH_COMPONENT24,r.DEPTH_ATTACHMENT]])r.bindRenderbuffer(r.RENDERBUFFER,f),r.renderbufferStorage(r.RENDERBUFFER,p,h,c),r.framebufferRenderbuffer(r.FRAMEBUFFER,u,r.RENDERBUFFER,f);Object.assign(o,{w:h,h:c,pose:null})}o.pose!==this.pose&&(r.viewport(0,0,h,c),r.clear(r.COLOR_BUFFER_BIT),this.drawModel(this.ids),o.pose=this.pose);let d=new Uint8Array(4);return r.readPixels(Math.floor(i*h),c-1-Math.floor(s*c),1,1,r.RGBA,r.UNSIGNED_BYTE,d),r.bindFramebuffer(r.FRAMEBUFFER,null),nt[d[0]]||null}highlight(e){let t=nt.indexOf(e);this.selection!==t&&(this.selection=t,this.overhead||this.redraw())}resize(){this.redraw()}interrupt(){this.tween.stop(),this.departure=null,this.turning=this.flyOnLoad=!1}pan(e,t){this.interrupt(),this.turning=!0;let i=1/Math.sqrt(this.zoom);this.bearing=I(this.bearing-e*168/Math.max(500,this.canvas.clientWidth)*i),this.gl&&(this.pitch=w(this.pitch-t*148/Math.max(460,this.canvas.clientHeight)*i,V,90)),this.ensure()}magnify(e){this.zoom=w(this.zoom*e,.64,3.6),this.redraw()}settle(){this.turning=!1,this.ensure()}animate(e,t,i,s=340){let{bearing:r,pitch:o,zoom:n}=this;if(this.interrupt(),this.turning=!0,this.gl&&t<89.999&&!this.modelReady){this.departure=[e,t,i,s],this.ensure();return}this.tween.to(h=>{this.turning=h<1,this.bearing=I(r+h*E(e-r)),this.pitch=this.gl?o+(w(t,V,90)-o)*h:90,this.zoom=n+(i-n)*h,this.ensure()},s)}move(e,t=0){this.animate(this.bearing+e,this.pitch+t,this.zoom)}reset(){this.overhead||this.targetTop?this.animate(0,90,1):this.animate(330,23,1)}};var Bt=`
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
}`,It=`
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
}`,Ut=`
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
}`,_e=[0,0,1,1];function De(a,e,t,i=!1){let s=a/t,r=t<1,o=s>1?r?1/s:Math.max(i?.92:.84,1/s):1,n=Math.min(1.22,Math.max(r?.84:.73,o*s)),h=r||i?0:Math.min(.044,(1-o)*.32);return[n/e,o/e,Math.max(0,n-1)*4/e,h/e]}function lt(a,e,t){let i=a.createBuffer();a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,i);let s=new Uint32Array(e*t*6),r=0;for(let o=0;o<t;o++)for(let n=0;n<e;n++){let h=o*(e+1)+n;s[r++]=h,s[r++]=h+1,s[r++]=h+e+1,s[r++]=h+1,s[r++]=h+e+2,s[r++]=h+e+1}return a.bufferData(a.ELEMENT_ARRAY_BUFFER,s,a.STATIC_DRAW),{nx:e,ny:t,id:i,count:r}}function ct(a,e,t){let i=a.createFramebuffer(),s=a.createTexture();a.bindTexture(a.TEXTURE_2D,s),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,e,t),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);let r=a.createRenderbuffer();if(a.bindRenderbuffer(a.RENDERBUFFER,r),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT16,e,t),a.bindFramebuffer(a.FRAMEBUFFER,i),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,s,0),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,r),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw Error("Camera buffer unavailable");return a.bindFramebuffer(a.FRAMEBUFFER,null),{frame:i,tex:s,dispose(){a.deleteFramebuffer(i),a.deleteTexture(s),a.deleteRenderbuffer(r)}}}var ie=class{constructor(e,t){this.canvas=e,this.profile={...t},this.original={...t};let i=this.gl=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,powerPreference:"low-power"});if(!i){this.ctx=e.getContext("2d",{alpha:!1});return}this.warp=C(i,Bt,It),this.mix=C(i,J,Ut),i.clearColor(0,0,0,0),i.depthFunc(i.LEQUAL)}prepareMotion(){let e=this.gl,{motionSize:[t,i],depthSize:s,ringSize:r}=this.profile;this.width===t&&this.height===i||(this.releaseMotion(),this.width=t,this.height=i,this.surfaces=[ct(e,t,i),ct(e,t,i)],this.grids=[lt(e,...r.map(o=>2*Math.floor(o/3))),lt(e,...s.map(o=>o/2))])}releaseMotion(){if(this.surfaces){for(let e of this.surfaces)e.dispose();for(let e of this.grids)this.gl.deleteBuffer(e.id);this.surfaces=this.grids=null,this.width=this.height=0}}upload(e,t){let i=this.gl;if(i){i.activeTexture(i.TEXTURE0);let s;try{s=Q(i,e)}finally{e.close?.()}let r={color:s,z:null,setDepth(o){i.activeTexture(i.TEXTURE0),this.z=Q(i,o,!1,!0)},dispose(){i.deleteTexture(s),this.z&&i.deleteTexture(this.z)}};return t&&r.setDepth(t),r}return{img:e,dispose(){e.close?.()}}}bind(e,t){let i=this.gl;i.activeTexture(i.TEXTURE0+e),i.bindTexture(i.TEXTURE_2D,t)}get gateScale(){let e=this.original.lens/this.profile.lens;return[e,e*this.original.aspect/this.profile.aspect]}point({x:e,y:t},i){let s=this.canvas,r=s.getBoundingClientRect(),o=(e-r.left)/r.width-.5,n=(t-r.top)/r.height-.5,[h,c,d,f]=De(s.width/s.height,i,this.profile.aspect,!!this.profile.limits),[p,u]=this.gateScale,g=this.gl?o*h-o*o*o*d:o*Math.min(h,1);return[.5+p*g,.5+u*(n*c+f)]}highlight(e,t){let i=this.gl;i&&(this.regions!==e&&(this.floorTexture&&i.deleteTexture(this.floorTexture),this.floorTexture=null,this.regions=e,e&&(i.activeTexture(i.TEXTURE3),this.floorTexture=Q(i,e,!1,!0),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST))),this.code=t)}project(e,t,i){let s=this.gl,{program:r,at:o}=this.warp,{lens:n,aspect:h,centre:c,height:d,radius:f,depthScale:p}=this.profile,u=this.grids[e.crop?0:1];s.bindFramebuffer(s.FRAMEBUFFER,this.surfaces[i].frame),s.viewport(0,0,this.width,this.height),s.enable(s.DEPTH_TEST),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT),s.useProgram(r),this.bind(0,e.color),this.bind(1,e.z),s.uniform1i(o("image"),0),s.uniform1i(o("zmap"),1),s.uniform1f(o("area"),this.width*this.height),s.uniform4fv(o("crop"),e.crop||_e),s.uniform4f(o("camera"),n/36,h,(c[2]-d)/f,f/p),this.profile.limits?s.uniform3f(o("district"),0,.001,1):s.uniform3f(o("district"),f/302,f/187,this.gateScale[1]),s.uniform2f(o("turn"),Math.cos(t*F),Math.sin(t*F)),s.uniform2i(o("grid"),u.nx,u.ny),s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,u.id),s.drawElements(s.TRIANGLES,u.count,s.UNSIGNED_INT,0)}paint(e,t,i,s,r,o){let n=this.gl,[h,c]=ee(this.canvas,o?1650:2880,o?175e4:48e5),d=De(h/c,r,this.profile.aspect,!!this.profile.limits);if(!n){let{img:g,crop:v=_e}=e,b=g.width*v[2],x=g.height*v[3],y=b*Math.min(d[0],1),T=x*Math.min(d[1],1);this.ctx.drawImage(g,g.width*v[0]+(b-y)*.5,g.height*v[1]+w((x-T)*.5+d[3]*x,0,x-T),y,T,0,0,h,c);return}let f=-1;e.z&&Math.abs(i)>.008&&Math.abs(i)<7&&(this.prepareMotion(),this.project(e,i,0),f=0,t?.z&&i*s<0&&Math.abs(s)<7&&(this.project(t,s,1),f=i/(i-s),f=f*f*(3-2*f)));let{program:p,at:u}=this.mix;n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.DEPTH_TEST),n.viewport(0,0,h,c),n.useProgram(p),f>=0&&(this.bind(0,this.surfaces[0].tex),this.bind(1,this.surfaces[1].tex)),this.bind(2,e.color),n.uniform1i(u("first"),f<0?2:0),n.uniform1i(u("second"),f<0?2:1),n.uniform1i(u("background"),2),this.code&&this.floorTexture?(this.bind(3,this.floorTexture),n.uniform1i(u("floors"),3),n.uniform3f(u("highlight"),...this.gateScale,this.code/255)):(n.uniform1i(u("floors"),2),n.uniform3f(u("highlight"),0,0,0)),n.uniform1f(u("blend"),f),n.uniform1i(u("still"),e.full&&!o?1:0),n.uniform4fv(u("windowSize"),d),n.uniform4fv(u("crop"),e.crop||_e),n.drawArrays(n.TRIANGLES,0,3)}};var qt=(a,e)=>a+"-"+String(e).padStart(3,"0"),Pe=(a,e)=>a.reduce((t,i)=>Math.abs(E(t-e))<=Math.abs(E(i-e))?t:i),dt=()=>navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType),ft=a=>a.clientWidth<1.36*a.clientHeight?"portrait":"landscape",ye=class{constructor(e,t,i,s){this.canvas=e,this.profile=t,this.onFrame=i,this.onError=s,this.bearing=t.start,this.zoom=1,this.saved=new Map,this.light="day",this.generation=0,this.tween=X(),this.redraw=W(()=>this.paint(),!0),this.view=new ie(e,t),this.release(),e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.lost=!0,this.release()}),e.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.view=new ie(e,this.profile),this.visible&&this.open(this.light)})}release(){this.generation++,this.tween.stop(),clearTimeout(this.timer),clearTimeout(this.warmup),this.warming=!1,this.timer=0;for(let e of this.pending?.values()||[])e.control.abort();this.selection?.control.abort(),this.lastChange=0;for(let e of this.cache?.values()||[])e.dispose();this.atlas?.dispose(),this.sharp?.dispose(),this.view.highlight(null,0),this.selection=null,delete this.canvas.dataset.pick,this.cache=new Map,this.pending=new Map,this.errors=new Set,this.atlas=this.sharp=null,this.atlasFrames=new Map}open(e,t=this.profile){this.release(),t!==this.profile&&(this.saved.set(this.profile,{bearing:this.bearing,zoom:this.zoom}),this.profile=t,Object.assign(this,this.saved.get(t)||{bearing:t.start,zoom:1})),this.visible=!0,this.light=e,this.gate=ft(this.canvas);let i=t.limits?"front":"orbit";this.base="./"+i+"/"+this.gate+"/",this.view.original=t,this.view.profile={...t,...t.gates[this.gate]},this.canvas.dataset.camera=i,this.canvas.dataset.gate=this.gate,this.frames=this.profile.frames[this.light],this.ring=this.frames.filter(s=>s%6===0),this.turning=!1,delete this.canvas.dataset.quality,this.bearing=this.nearest(),this.lastWanted=this.nearest(),this.retry()}retry(){this.errors.clear(),this.load("motion",this.lastWanted),this.load("full",this.lastWanted)}warm(){clearTimeout(this.warmup),this.warming=!0,this.atlas||this.load("ring"),this.prefetch()}afterFocus(){this.warming||dt()||navigator.onLine===!1||(this.warmup=setTimeout(()=>{!document.hidden&&navigator.onLine!==!1&&this.warm()},150))}close(){this.visible=!1,this.release(),this.view.releaseMotion()}resize(){this.visible&&this.gate!==ft(this.canvas)?this.open(this.light):this.redraw()}nearest(){return Pe(this.frames,this.bearing)}async prepareSelection(e){if(!this.profile.floors||this.selection?.n===e)return;this.selection?.control.abort();let t=this.selection={n:e,control:new AbortController};delete this.canvas.dataset.pick,this.view.highlight(null,0);try{let i=await G(this.base+"../pick/"+String(e).padStart(3,"0")+".png","auto",t.control.signal);if(t!==this.selection)return;let s=document.createElement("canvas");s.width=i.width,s.height=i.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0),t.ctx=r,this.canvas.dataset.pick=e}catch{t===this.selection&&(this.selection=null)}}levelAt(e){let t=this.selection;if(!t?.ctx||!this.visible||this.turning||this.lost||Math.abs(E(t.n-this.bearing))>.008||+this.canvas.dataset.frame!==t.n)return null;let[i,s]=this.view.point(e,this.zoom);if(i<0||i>=1||s<0||s>=1)return null;let{ctx:r}=t,o=r.getImageData(Math.floor(i*r.canvas.width),Math.floor(s*r.canvas.height),1,1).data[0];return this.profile.floors[o/32-1]||null}highlight(e){if(!this.selection?.ctx||this.selection.floor===e)return;this.selection.floor=e;let t=(this.profile.floors.indexOf(e)+1)*32;this.view.highlight(this.selection.ctx.canvas,t),this.redraw()}async load(e,t){let i=this.generation,s=e==="ring"?e:qt(this.light,t),r=e+"_"+s;if(this.pending.has(r)||this.errors.has(r)||!this.visible||this.lost||(e==="full"&&this.prepareSelection(t),e==="motion"&&this.cache.has(t)||e==="full"&&this.sharp?.n===t))return;let o=new AbortController;this.pending.set(r,{layer:e,n:t,control:o});let n=e==="ring"?this.base+"ring/"+this.light:this.base+e+"/"+s,h=e==="ring"?n:this.base+"depth/"+s,c=e==="full"||t===this.lastWanted?"high":e==="ring"?"auto":"low";try{let d=e==="full"||!this.view.gl?null:G(h+".png",c,o.signal).catch(()=>null),p=await(e==="motion"?G:$)(n+".webp",c,o.signal);if(i!==this.generation||o.signal.aborted||e==="full"&&t!==this.nearest()){p.close?.();return}let u=this.view.upload(p);if(e==="ring"){this.atlas=u;let g=Math.ceil(this.ring.length/10);this.ring.forEach((v,b)=>this.atlasFrames.set(v,{...u,n:v,crop:[b%10/10,Math.floor(b/10)/g,.1,1/g]}))}else if(e==="motion"){if(u.n=t,this.cache.set(t,u),this.cache.size>12){let g=Pe([...this.cache.keys()],I(this.bearing+180));this.cache.get(g).dispose(),this.cache.delete(g)}}else this.sharp?.dispose(),this.sharp={...u,n:t,full:!0},this.afterFocus();if((e==="full"||this.turning||+this.canvas.dataset.frame!==this.lastWanted||!this.canvas.dataset.quality)&&this.redraw(),d){let g=await d;if(!g||i!==this.generation||o.signal.aborted||e==="motion"&&this.cache.get(t)!==u)return;if(u.setDepth(g),e==="ring")for(let v of this.atlasFrames.values())v.z=u.z;this.turning&&this.redraw()}}catch(d){if(i!==this.generation||o.signal.aborted)return;e!=="full"&&this.errors.add(r),e==="full"&&t===this.nearest()&&(this.afterFocus(),this.onError(d,!!(this.cache.size||this.atlas)))}finally{i===this.generation&&this.pending.get(r)?.control===o&&(this.pending.delete(r),this.warming&&e!=="full"&&this.prefetch())}}prefetch(){if(!this.visible||this.lost||this.timer)return;let e=this.frames,t=e.indexOf(this.lastWanted);if(this.load("motion",this.lastWanted),!this.warming||document.hidden||navigator.onLine===!1)return;let i=dt()?1:3;for(let s of[1,-1,2,-2,3,-3]){if(Math.abs(s)>i||this.pending.size>=5)break;let r=e[(t+s+e.length)%e.length];Math.abs(E(r-this.bearing))<=this.profile.step*3.6&&this.load("motion",r)}}setTurn(e){this.profile.limits&&(e=w(e,...this.profile.limits)),this.bearing=I(e);let t=this.nearest();if(!this.warming&&this.turning&&this.warm(),t!==this.lastWanted){this.lastWanted=t;for(let[s,r]of this.pending)r.layer==="ring"||Math.abs(E(r.n-t))<=this.profile.step*(r.layer==="full"?1:4)||(this.pending.delete(s),r.control.abort());let i=performance.now();this.turning&&this.atlas&&i-this.lastChange<58?(clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=0,this.prefetch()},90)):this.fetchNearby(),this.lastChange=i}this.redraw()}fetchNearby(){clearTimeout(this.timer),this.timer=0,this.prefetch()}interrupt(){this.tween.stop(),this.turning=!1}pan(e){this.turning=!0;let t=!!this.profile.limits,i=e*(t?54:168)/Math.max(510,this.canvas.clientWidth)/Math.sqrt(this.zoom);this.setTurn((t?E(this.bearing):this.bearing)-i)}settle(){if(!this.visible)return;let e=this.nearest();this.load("full",e),this.fetchNearby(),this.turning&&Math.abs(E(e-this.bearing))>.008?this.animate(e,125):(this.interrupt(),this.setTurn(this.profile.limits?E(e):e))}animate(e,t=510,i=!1){this.interrupt();let s=this.profile.limits?E(this.bearing):this.bearing,r=this.zoom;this.turning=!0;let o=Pe(this.frames,e);this.tween.to(n=>{this.turning=n<1,i&&(this.zoom=r+(1-r)*n),this.setTurn(s+E(o-s)*n),n===1&&this.load("full",o)},t)}move(e){this.profile.limits?this.animate(w(E(this.bearing)+e/5,...this.profile.limits),380):this.animate(this.bearing+e)}reset(){this.animate(this.profile.start,460,!0)}magnify(e){this.zoom=w(this.zoom*e,1,2.35),this.redraw()}paint(){if(!this.visible||this.canvas.hidden||this.lost)return;let e=this.bearing,t,i,s;if(this.sharp&&Math.abs(E(e-this.sharp.n))<.008)t=this.sharp,s="full";else{let r=1/0,o=1/0;for(let n of this.frames){let h=this.cache.get(n)||this.atlasFrames.get(n);if(!h)continue;let c=E(e-n);c>=0&&c<r&&(r=c,t=h),c<0&&-c<o&&(o=-c,i=h)}if(o<r&&([t,i]=[i,t]),!t)return;s=t.crop?"ring":"motion"}this.view.paint(t,i,E(e-t.n),i?E(e-i.n):0,this.zoom,this.turning),Object.assign(this.canvas.dataset,{bearing:e.toFixed(2),frame:t.n,light:this.light,zoom:this.zoom.toFixed(2),quality:s}),this.onFrame(this.light,s)}};var Gt=`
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
}`;function ut(a,e,t=1){let i=w((1.65-e)/1.17,0,1),s=w((e-1.85)*12,0,12),r=a.angle+s-i*(16+(a.angle-112)*.24),o=a.exterior?0:.6+.19*i,n=a.exterior?124:Math.min(146,141-i*18+s),h=w(r/t,43,n),c=h*F/2,d=(Math.cos(c)+o)/(2*(1+o)*Math.sin(c)),f=a.exterior?1:w(1.19+.08*(e-1.7)-.21*i,.82,1.36);return{field:h,base:r,f:d,d:o,vertical:f,aspect:e,squeeze:a.exterior?1:.37}}function pt(a,e,t,i,s){let r=E(i-e)*F,o=s*F,n=t*F;if(a.span)return Math.abs(r)>=a.field*F/2?null:[.5+a.f*(1+a.d)*Math.sin(r)/(Math.cos(r)+a.d),(.5-s/180-a.top)/a.span];let h=w((Math.abs(n)-.245)/(1.32-.245),0,1),c=w(n,-.245,.245)*(1-h*h*(3-2*h)),d=Math.cos(n-c),f=Math.sin(n-c),p=Math.cos(r)*Math.cos(o),u=Math.sin(r)*Math.cos(o),g=Math.sin(o),v=d*p+f*g,b=d*g-f*p,x=Math.hypot(v,u);if(x<.001||Math.abs(Math.atan2(u,v))>=a.field*F*.5)return null;let y=1-a.squeeze+a.squeeze*(v/x+a.d)/(1+a.d);return[.5+a.f*(1+a.d)*u/(a.d*x+v),.5+(Math.tan(c)-b/(x*y))*a.aspect*a.f/a.vertical]}var K=new Map,mt=a=>"./preview/"+a+".webp",ne;function he(a=[],e=320){clearTimeout(ne),ne=null;let t=navigator.connection;if(!a.length||navigator.onLine===!1||t?.saveData||/2g|3g/.test(t?.effectiveType))return;let i=ne=setTimeout(async()=>{for(let s of new Set(a)){if(document.hidden||i!==ne)return;if(!K.has(s))try{let r=await G(mt(s),"low");if(i!==ne)return;K.set(s,r),K.size>4&&K.delete(K.keys().next().value)}catch{}}},e)}function Ct(a,e,t,i,s,r){let{width:o,height:n}=a.canvas;a.save(),r&&(a.translate(o,0),a.scale(-1,1),i=-i);let{f:h,d:c,vertical:d,aspect:f}=t,p=x=>{let y=Math.atan((x/o-.5)/((1+c)*h));return(y+Math.asin(c*Math.sin(y)))/(2*Math.PI)},u=Math.min(.96,2*Math.atan(.5*d/(h*f))/Math.PI),g=w(.5-s/180-u/2,0,1-u);t.span=u,t.top=g;let v=.5+i/360,b=Math.max(1,Math.round(o/650));for(let x=0;x<o;x+=b){let y=v+p(x),T=v+p(x+b),R=y-Math.floor(y),_=T-y,m=Math.min(_,1-R),M=(A,k,L,B)=>a.drawImage(e,A*e.width,g*e.height,k*e.width,u*e.height,L,0,B,n);M(R,m,x,b*m/_),m<_&&M(0,_-m,x+b*m/_,b*(1-m/_))}a.restore()}var Me=class{constructor(e,t,i){this.canvas=e,this.onFrame=t,this.onError=i,this.tween=X(),this.redraw=W(()=>this.paint(),!0),this.version=0,this.visible=!1,this.init(),e.addEventListener("webglcontextlost",s=>{s.preventDefault(),this.lost=!0}),e.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.init(),this.image&&this.setTexture(this.image),this.redraw()})}init(){let e=this.gl=this.canvas.getContext("webgl2",{antialias:!1,depth:!1,alpha:!1,powerPreference:"low-power"});this.tex=null,e?this.pass=C(e,J,Gt):this.ctx=this.canvas.getContext("2d",{alpha:!1})}setTexture(e){this.image!==e&&this.image?.close?.(),this.image=e;let t=this.gl;!t||this.lost||(this.tex&&t.deleteTexture(this.tex),this.tex=Q(t,e,!0),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR))}open(e,t,i,s){let r=++this.version;if(this.request?.abort(),this.visible=!0,this.ready=i,this.spec=t,this.tween.stop(),this.yaw=s?.yaw??t.yaw,this.pitch=s?.pitch??t.pitch,this.zoom=s?.zoom??1,e===this.key&&this.full&&this.image){this.redraw(),i(!0);return}this.key=e,this.full=!1,this.current=!1,delete this.canvas.dataset.view,delete this.canvas.dataset.quality,this.receive(r)}retry(){!this.visible||this.full||this.receive(++this.version)}async receive(e){let t=this.key,{signal:i}=this.request=new AbortController,s=(o,n)=>{if(e!==this.version||this.full){o.close?.();return}this.setTexture(o),this.current=!0,this.full=n,this.canvas.dataset.quality=n?"full":"preview",this.redraw(),this.ready(n)};!this.current&&K.has(t)&&s(K.get(t),!1);let r=this.current?null:G(mt(t),"high",i).then(o=>s(o,!1)).catch(()=>{});try{s(await $("./rooms/"+t+".webp","high",i),!0)}catch(o){await r,e===this.version&&this.onError(o,this.current)}}close(){++this.version,this.request?.abort(),this.visible=!1,this.tween.stop(),this.tex&&!this.lost&&this.gl.deleteTexture(this.tex),this.image?.close?.(),this.tex=this.key=this.image=null}get lens(){return ut(this.spec,this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight),this.zoom)}pan(e,t){let{field:i,f:s,vertical:r}=this.lens,o=Math.max(1,this.canvas.clientWidth);this.yaw=I(this.yaw-e*i/o),this.pitch=w(this.pitch+t*r/(o*s*F),-87,87),this.redraw()}move(e,t=0){let{yaw:i,pitch:s}=this;this.tween.to(r=>{this.yaw=I(i+e*r),this.pitch=w(s+t*r,-87,87),this.redraw()})}magnify(e){let{base:t,field:i}=this.lens,s=ut(this.spec,this.lens.aspect,t/i*e);this.zoom=t/s.field,this.redraw()}reset(){let{yaw:e,pitch:t,zoom:i,spec:s}=this;this.tween.to(r=>{this.yaw=I(e+E(s.yaw-e)*r),this.pitch=t*(1-r)+s.pitch*r,this.zoom=i*(1-r)+r,this.redraw()},350)}paint(){if(!this.visible||this.canvas.hidden||!this.image||!this.current||this.lost)return;let e=this.gl,[t,i]=ee(this.canvas,e?2880:1700,e?47e5:2e6),s=this.lens;if(e){let{program:r,at:o}=this.pass;e.viewport(0,0,t,i),e.useProgram(r),e.bindTexture(e.TEXTURE_2D,this.tex),e.uniform4f(o("lens"),s.f,s.d,s.vertical,s.aspect),e.uniform1f(o("squeeze"),s.squeeze),e.uniform1f(o("handedness"),this.spec.mirror?-1:1),e.uniform2f(o("view"),this.yaw*F,this.pitch*F),e.drawArrays(e.TRIANGLES,0,3)}else Ct(this.ctx,this.image,s,this.yaw,this.pitch,this.spec.mirror);this.canvas.dataset.mirrored=String(!!this.spec.mirror),this.canvas.dataset.field=s.field.toFixed(2),this.canvas.dataset.yaw=I(this.yaw).toFixed(2),this.canvas.dataset.pitch=this.pitch.toFixed(2),this.canvas.dataset.view=this.key,this.onFrame(s,this.yaw,this.pitch)}};var gt={"bath-standard":[16,32],"bath-417":[15,31],"bath-425":[13,32],"bath-431":[9,22],"bath-432":[16,31],"stair-retail":[10,16],"stair-retail-west":[14,23],"stair-bottom":[17,28],"stair-basement":[17,28],"stair-basement-west":[10,20],"stair-hotel":[12,27],"stair-hotel-west":[10,20],housekeeping:[10,17],"service-large":[6,8],"service-small":[16,27],meeting:[11,23],store:[18,31],roof:[4,9]};function Nt(a,e,t){if(a.use==="hotel-room")return e.use==="toilet"?[a.image==="guest-long"?9:4.9,17]:[8,13];if(!(a.use==="stair"&&a.floor!==e.floor)){if(gt[a.image])return gt[a.image];if(a.use==="shop"&&e.use!=="mezzanine")return[17,29];if(a.image==="reception")return e.use==="steps"?[17,19]:[7,16];if(a.image==="atrium"&&t===180)return[22,20];if(a.image==="steps-hotel"&&e.use==="reception")return[9,9];if(a.image==="steps-main"&&e.use==="corridor")return[8,8];if(a.image==="cinema-01")return[6,11];if(a.image==="cinema-02")return e.use==="lobby"?[7,15]:[6,15];if(a.image==="cinema-03")return[9,16];if(a.image==="multiplex"&&e.use==="cinema")return t?[4,9]:[21,17];if(a.image==="cinema-passage"&&!t)return[26,25];if(a.image==="lift-lobby"&&Math.abs(t)===33)return[13,23];if(a.image==="hotel-cross"&&e.use==="corridor")return[20,23];if(a.image==="hotel-cross"&&e.use==="lobby")return[6,6];if(a.image==="hotel-inner"&&e.use!=="hotel-room")return[3,5];if(a.image==="hotel-corridor"&&e.use!=="hotel-room")return e.use==="stair"?[3,4]:[6,4];if(a.image==="lobby-north"&&a.floor!==e.floor)return[8,15];if(a.image==="dining-corridor"&&Math.abs(t)>140)return[10,17];if(a.image==="pantry")return[5,7];if(a.image==="pool"&&e.use==="stair")return[8,14];if(a.image==="terrace"&&e.use==="pool")return[16,7];if(a.image==="terrace"&&e.use==="services")return[5,14];if(e.use==="hotel-room"){if(a.image==="hotel-inner")return Math.abs(t)>80?[15,30]:[3,10];if(a.image==="hotel-cross")return Math.abs(t)>80?[13,28]:[3,11];if(a.image==="hotel-corridor")return Math.abs(t)>140?[6,24]:[3,10]}if(a.image==="banquet"||a.image==="terrace-banquet")return[8,13];if(a.image==="lawn"&&e.use==="banquet")return[8,11];if(a.image==="terrace"&&e.use==="stair")return[7,11];if(a.image==="service-passage"&&e.use==="service-room")return[6,16]}}function Ht(a,e){return a.use==="hotel-room"?e.use==="toilet"?"Bathroom":"Corridor":a.use==="toilet"?"Bedroom":a.image==="reception"&&e.use==="steps"?"Entrance":a.image==="steps-hotel"&&e.use==="reception"?"Reception":a.image==="atrium"&&e.id==="GF:steps-03"?"Main exit":a.use==="shop"&&e.use!=="mezzanine"?e.floor==="F2"?"Cinema lobby":"Gallery":e.use==="mezzanine"?"Mezzanine":a.use==="mezzanine"?"Shop floor":e.use==="pool"?"Pool deck":a.image==="terrace"&&e.use==="services"?"Service hall":a.image==="pool"&&e.use==="terrace-restaurant"?"Dining terrace":e.use==="stair"&&a.use==="stair"?(e.elevation<a.elevation?"Down to ":"Up to ")+e.floor:e.use==="corridor"&&e.name.startsWith("Guest")?"Corridor "+e.id.slice(-1):e.use==="lobby"&&e.floor!==a.floor?"Lift to "+e.floor:j(e)}function Xt({f:a,d:e,vertical:t,aspect:i,squeeze:s,span:r,top:o},n,h,c,d){let f=Math.atan2(c-.5,(1+e)*a),p=f+Math.asin(e*Math.sin(f)),u=Math.cos(p);if(r)return[n+p/F,180*(.5-o-d*r)];let g=h*F,v=w((Math.abs(g)-.245)/1.075,0,1),b=w(g,-.245,.245)*(1-v*v*(3-2*v)),x=((.5-d)*t/(i*a)+Math.tan(b))*(1-s+s*(u+e)/(1+e)),y=Math.cos(g-b)*u-Math.sin(g-b)*x,T=Math.cos(g-b)*x+Math.sin(g-b)*u;return[n+Math.atan2(Math.sin(p),y)/F,Math.atan2(T,Math.hypot(y,Math.sin(p)))/F]}var Ee=class{constructor(e){this.surface=e}open(e,t){this.active=null,this.entries=t.map(([r,o,n])=>{let h=Ht(e,r),c=Nt(e,r,o),d=document.createElement("a");d.className="hotspot",d.href=N(r);let f=c?"door":r.elevation<e.elevation?"down":"up";return d.innerHTML=D(f)+"<span>"+z(h)+"</span>",d.setAttribute("aria-label","Go to "+j(r)),d.title=j(r),d.hidden=!0,c&&d.classList.add("door"),l("spots").append(d),{a:d,to:r,yaw:o,pitch:n,label:h,box:c}});let i=l("passage"),s=this.entries.find(({to:r,box:o})=>o&&(["toilet","hotel-room","reception","shop","cinema","meeting","stair","steps"].includes(e.use)||e.image==="atrium")&&(e.image!=="reception"||r.use==="steps"));i.hidden=!s,s?(i.href=N(s.to),i.innerHTML=D("door")+"<span>"+z(s.label)+"</span>",i.setAttribute("aria-label","Go to "+j(s.to))):(i.removeAttribute("href"),i.removeAttribute("aria-label"),i.replaceChildren())}hit(e,t){if(!this.active)return;let{lens:i,yaw:s,pitch:r,w:o,h:n}=this.active,[h,c]=Xt(i,s,r,e/o,t/n);return this.entries.find(d=>d.box&&Math.abs(E(h-d.yaw))<=d.box[0]&&Math.abs(c-d.pitch)<=d.box[1])?.a}draw(e,t,i){let s=this.surface.clientWidth,r=this.surface.clientHeight;this.active={lens:e,yaw:t,pitch:i,w:s,h:r};let o=(c,d)=>Math.abs(c.x-d.x)<c.w+d.w&&Math.abs(c.y-d.y)<c.h+d.h,n=["camera-tools","inset-dock","caption","actions"].map(c=>{let d=l(c).getBoundingClientRect();return{x:d.left+d.width/2,y:d.top+d.height/2,w:d.width/2,h:d.height/2}}),h=[];for(let c of this.entries){let d=pt(e,t,i,c.yaw,c.pitch);if(!d){c.a.hidden=!0;continue}let f={x:d[0]*s,y:d[1]*r,w:22,h:22};if(!(f.x>23&&f.x<s-23&&f.y>(r<500?69:94)&&f.y<r-78)||n.some(u=>o(u,f))){c.a.hidden=!0;continue}c.a.hidden=!1,c.a.style.left=f.x+"px",c.a.style.top=f.y+"px",h.push([c,f]),n.push(f)}for(let[c,d]of h){let f=Math.min(67,12+3.6*c.label.length),p=w(d.x,f+6,s-f-6);c.a.style.setProperty("--offset",p-d.x+"px");let u=[37,-37].map(g=>({x:p,y:d.y+g,w:f,h:13})).find(g=>g.y>60&&g.y<r-64&&!n.some(v=>o(v,g)));c.a.classList.toggle("above",!!u&&u.y<d.y),c.a.classList.toggle("crowded",!u),u&&n.push(u)}}};var Be="GF:reception-01",q=l("surface"),P=l("tour");function vt(){let a;try{a=navigator.serviceWorker}catch{return}if(!a||!document.documentElement.dataset.media)return;let e=()=>a.controller?.scriptURL===new URL("./tour-worker.js",location.href).href,t=e(),i=new Set,s=()=>{if(!e())return;let r=[];for(let{name:o,responseEnd:n,workerStart:h}of performance.getEntriesByType("resource"))n&&!h&&!i.has(o)&&/\.(webp|png|bin\.gz)\?v=/.test(o)&&(i.add(o),r.push(o));for(let o=0;o<r.length;o+=10)a.controller.postMessage({action:"prime",images:r.slice(o,o+10)})};a.register("./tour-worker.js",{scope:"./"}).then(async()=>{t||(await a.ready,e()?s():a.addEventListener("controllerchange",s,{once:!0}),document.readyState!=="complete"&&window.addEventListener("load",s,{once:!0}))}).catch(()=>{}),t||document.addEventListener("detailed-view",s,{once:!0})}function Ue(){if(!P.hasAttribute("inert"))return;P.removeAttribute("inert");let a=l("opening");a.classList.add("complete"),a.setAttribute("aria-hidden","true"),a.inert=!0,"serviceWorker"in navigator&&(window.requestIdleCallback?requestIdleCallback(vt,{timeout:1800}):setTimeout(vt,260))}function Ot(){let a=matchMedia("(pointer:coarse) and (orientation:landscape) and (min-width:480px) and (max-height:520px) and (max-width:1080px)"),e=l("portrait"),t="acropolis-portrait",i=!1;try{i=sessionStorage.getItem(t)==="1"}catch{}let s=()=>{e.hidden=i||!a.matches},r=()=>{if(!e.hidden){i=!0,s();try{sessionStorage.setItem(t,"1")}catch{}}};l("dismiss-portrait").onclick=r,P.addEventListener("pointerdown",o=>{e.contains(o.target)||r()},!0),a.addEventListener("change",s),s()}var bt,xt="";function se(a=""){if(a===xt)return;xt=a,clearTimeout(bt);let e=l("loading");e.hidden=!0,a&&(bt=setTimeout(()=>{l("error").hidden&&(e.textContent=a==="preview"?"Loading full detail":"Loading view",e.hidden=!1)},a==="preview"?1400:420))}function le(a,e=!1){Ue(),se(),l("error").querySelector("span").textContent=e?"The sharper version could not load.":"This view could not load. Check your connection.",l("error").hidden=!1,console.error(a)}function Ie(){for(let a of document.querySelectorAll("dialog[open]"))a.close()}var qe=class{constructor(e){this.data=e,this.zoom=He(),this.film=new fe(()=>this.ready()),this.spaces=new pe(e),this.room=this.spaces.rooms.get(Be),this.finder=new me(this.spaces),this.wayfinding=new Ee(q),this.inset=new ve(this.spaces,t=>this.go("room",t)),this.plan=new be(this.spaces,t=>this.go("section",t,!0),t=>this.go("room",t),le),this.light="day",this.mode="aerial",this.seen=new Set,this.hooks(),this.route()}get camera(){return this.view==="room"?this.sphere:this.outside}get street(){return this.mode==="street"}get freeMode(){return this.mode==="free"||this.mode==="top"}get playing(){return this.film.active}get exteriorId(){return this.mode!=="aerial"?this.mode+(this.light==="night"?"-night":""):this.light==="night"?"night":null}go(e,t,i=!1,s=!1){let r="#"+e+(t?"/"+t:""),o=i||r===location.hash?"replaceState":"pushState";history[o](null,"",r),this.route(s)}change(e,t=!0,i="building"){this.zoom.stop();let s=this.sequence=(this.sequence||0)+1;if(this.present?.(),t&&this.fade&&i===this.view&&!P.classList.contains("leaving")&&!U.matches&&!document.hidden){e();return}if(this.fade?.skipTransition(),!t||U.matches||!document.startViewTransition||document.hidden){P.classList.remove("leaving"),e();return}P.classList.add("leaving");let r=this.fade=document.startViewTransition(()=>{if(s!==this.sequence||(P.classList.remove("leaving"),e(),this.playing))return;let o=this.view==="section"?l("drawing"):this.view==="building"?l("poster"):null;if(!(o?.naturalWidth||!o&&this.sphere.current))return new Promise(n=>{let h=this.present=()=>{clearTimeout(c),this.present===h&&(this.present=null),n()},c=setTimeout(h,100);o&&o.decode().then(h,h)})});r.ready.catch(()=>{}),r.finished.finally(()=>{this.fade===r&&(this.fade=null)})}route(e=!1){let[t,i]=re.destination();if(["section","room"].includes(t)||(t="building"),t==="building"){let h=i?.replace(/-night$/,"");this.mode=h==="street"&&this.data.front?"street":["top","free"].includes(h)?h:"aerial",this.light=i==="night"||i?.endsWith("-night")?"night":"day"}let s=this.spaces.rooms.get(i)||this.spaces.rooms.get(this.spaces.floors.get(i)?.start)||this.room,r=t==="section"&&!this.spaces.rooms.has(i),o=this.view,n=o&&(t!==o||t==="building"||s.floor!==this.room.floor||t==="room"&&this.room.image!==s.image);this.change(()=>this.show(t,s,r,o,e),!!n,t)}show(e,t,i,s,r){if(t!==this.room||e==="building")this.roomPose=null;else if(s==="room"&&e==="section"&&this.sphere.current&&!this.playing){let{yaw:o,pitch:n,zoom:h}=this.sphere;this.roomPose={yaw:o,pitch:n,zoom:h}}this.clearFloor(),this.cancelInput(),this.plan.cancel(),this.film.stop(!0),this.ui(!0),Ie(),clearTimeout(this.tip),he(),l("error").hidden=!0,se(),l("hint").replaceChildren(),l("scene").classList.remove("moving"),s==="room"&&e!=="room"&&this.sphere.close(),s==="building"&&e!=="building"&&this.outside.close(),this.view=e,this.overview=i,this.room=t,e!=="room"&&this.inset.close(),this.approach?.cancel(),P.dataset.view=e,this.header(),l("section").hidden=e!=="section",l("scene").hidden=e==="section",l("orbit").hidden=e!=="building"||this.freeMode&&!this.orbit?.visible,l("free").hidden=e!=="building"||!this.freeMode,l("sphere").hidden=e!=="room";for(let o of["turn","light"])l(o).hidden=e!=="building";l("height").hidden=e!=="building"||!this.data.front;for(let o of["caption","all","nearby"])l(o).hidden=e!=="room";if(l("spots").replaceChildren(),q.classList.remove("over-opening"),e==="section"){l("poster").hidden=!0,this.plan.open(t,s,i),s&&s!=="section"&&!U.matches&&(this.approach=l("map").animate([{transform:"perspective(980px) rotateX(19deg) scale(.89)",opacity:.52},{transform:"perspective(980px) rotateX(0deg) scale(1)",opacity:1}],{duration:460,easing:"cubic-bezier(.18,.65,.21,1)"})),Ue(),i||he([t.image]);return}e==="building"?(l("poster").hidden=!1,this.openBuilding()):(this.openRoom(r),s==="section"&&!U.matches&&(this.approach=l("sphere").animate([{transform:"scale(1.075)"},{transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.65,.22,1)"})))}header(){let{view:e,room:t}=this,i=this.spaces.level(t),s=e==="building"?"Acropolis":e==="room"?t.name:i.name;document.title=s+" · "+(e==="building"?"Gurugram":"Acropolis"),l("announce").textContent=s+(e==="room"?", 360 degree view, "+i.name:"");let r="#section/"+i.id;l("crumb").innerHTML=e==="building"?"":D("right")+'<a href="'+r+'">'+i.name+"</a>";for(let o of l("modes").children)o.dataset.mode===e?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current"),o.dataset.mode==="section"&&(o.href=e==="room"?Fe(t):r),o.dataset.mode==="room"&&(o.href=N(t))}ready(e=!1){this.present?.(),Ue(),e&&!this.hasDetail&&(this.hasDetail=!0,document.dispatchEvent(new Event("detailed-view"))),e&&(l("error").hidden=!0);let t=this.view==="room"?this.sphere?.full:e;se(t||!l("error").hidden?"":"preview"),l("poster").hidden=!0;let i=this.view==="building"?this.mode:this.view;if(this.playing||this.seen.has(i))return;this.seen.add(i);let s=matchMedia("(pointer:coarse)").matches,r=this.mode==="top"?this.flat?"Drag down for Aerial":"Drag down to tilt":this.freeMode?"Drag to orbit":"Drag up for a higher view";l("hint").innerHTML=D("drag")+(this.view==="building"?r+" · "+(s?"Tap":"Click")+" a floor":"Drag to look around · "+(s?"Pinch":"Scroll")+" to zoom"),this.tip=setTimeout(()=>l("hint").replaceChildren(),3850)}address(){history.replaceState(null,"","#building"+(this.exteriorId?"/"+this.exteriorId:""))}presets(){for(let i of l("light").children)i.setAttribute("aria-pressed",i.dataset.action===this.light);for(let i of l("height").children)i.setAttribute("aria-pressed",i.dataset.action===this.mode);let e=this.mode==="top"?"Overhead view.":this.freeMode?"Free camera.":this.street?"Street view.":"Aerial view.",t=this.flat?"Drag up or down to switch between Street, Aerial and Top.":"Drag up to rise, down to descend.";q.setAttribute("aria-label",e+" Drag sideways to turn. "+t+" Use arrow keys to move, plus and minus to zoom. Choose a floor on the building or open Floors.")}buildingFrame(e,t){if(this.view!=="building"||this.outside!==e||!e.visible||e.light!==this.light||this.freeMode!==(e===this.free)||!this.freeMode&&this.street!==!!e.profile.limits)return;if(l("needle").style.transform="rotate("+e.bearing+"deg)",this.freeMode&&(!l("orbit").hidden&&!this.hidePhoto&&(this.hidePhoto=setTimeout(()=>{this.hidePhoto=null,this.outside===e&&(l("orbit").hidden=!0)},U.matches?0:250)),!e.turning&&!e.flyOnLoad)){let n=e.overhead?"top":"free";this.mode!==n&&(this.mode=n,this.address(),this.presets()),e.targetTop=e.overhead}let i=document.querySelector("[data-action=up]"),s=document.querySelector("[data-action=down]"),r=this.freeMode&&e.overhead,o=this.freeMode?e.pitch<=V+.001:this.street;i.disabled!==r&&(i.disabled=r),s.disabled!==o&&(s.disabled=o),this.ready(t==="full")}usePresets(){if(this.flat)return;this.flat=!0;let e=document.querySelector("[data-action=free]");e.disabled=e.hidden=!0,this.presets()}stepHeight(e){return this.mode==="top"?e?null:"aerial":this.street?e?"aerial":null:e?"top":this.data.front?"street":null}freeCamera(){return this.free||(this.free=new we(l("free"),this.data.rooms,e=>this.buildingFrame(this.free,e),le),this.free.gl||this.usePresets()),this.free}openBuilding(e=!1){se("opening");let t=this.outside,i=!!t&&t===this.orbit&&t.visible;if(this.presets(),clearTimeout(this.tip),l("hint").replaceChildren(),this.freeMode){let o=this.freeCamera(),n=this.mode==="top",h=!o.visible,c=i?{bearing:t.bearing,zoom:t.zoom,pitch:t.profile.limits?V:e?13:23}:null;i&&t.close(),this.outside=o,h&&!i&&(l("poster").src=S("./free/top-"+this.light+".webp"),l("poster").hidden=!1),!h&&o.light===this.light?n?o.animate(0,90,1,620):o.overhead?o.animate(o.bearing,23,1,520):o.redraw():o.open(this.light,c,n,i&&n&&!U.matches&&!this.flat);return}clearTimeout(this.hidePhoto),this.hidePhoto=null,this.free?.visible&&this.free.close(),l("orbit").hidden=!1,this.orbit??(this.orbit=new ye(l("orbit"),this.data.orbit,(o,n)=>this.buildingFrame(this.orbit,n),le)),(!this.orbit.view.gl||typeof DecompressionStream>"u")&&this.usePresets(),this.outside=this.orbit,this.orbit.open(this.light,this.street?this.data.front:this.data.orbit);let s=String(this.orbit.lastWanted).padStart(3,"0"),r=S(this.orbit.base+"motion/"+this.light+"-"+s+".webp");l("poster").getAttribute("src")!==r&&(l("poster").src=r),l("poster").hidden=!1}unlock(){return this.freeMode?!!this.free?.gl:this.freeCamera().gl?(this.zoom.stop(),this.mode="free",this.address(),this.openBuilding(!0),!0):!1}pan(e,t,i){if(!(i&&this.view==="building")){if(this.view==="building"){this.travelX+=e,this.travelY+=t;let s=Math.abs(this.travelY)>9&&Math.abs(this.travelY)>.46*Math.abs(this.travelX);if(this.flat){if(this.stepped)return;if(!s)return this.camera.pan(e,0);let h=this.stepHeight(this.travelY<0);h&&Math.abs(this.travelY)>54&&(this.stepped=!0,this.action(h));return}if(this.freeMode||this.outside!==this.orbit)return this.camera.pan(e,t);let r=this.orbit.profile.limits,o=E(this.orbit.bearing)-e*54/Math.max(510,q.clientWidth)/Math.sqrt(this.orbit.zoom),n=r&&(o<r[0]-.05||o>r[1]+.05);(s||n)&&this.unlock()&&(t=this.travelY)}this.camera.pan(e,t)}}openRoom(e){se("opening");let{room:t,spaces:i}=this,s=i.level(t),r=t.name+" · "+s.id;q.setAttribute("aria-label",r+". Drag or use arrow keys to look around. Use plus and minus to zoom."),l("poster").hidden=!0,l("space-info").innerHTML="<b>"+z(r)+"</b><small>"+H(t)+" · "+z(i.disclaimer(t))+"</small>",this.insetHidden||this.inset.open(t);let o=i.links(t),n=o.indexOf(t),h=p=>o[(n+p+o.length)%o.length],c=(p,u)=>{let g=h(p);return'<a class="next" href="'+N(g)+'" aria-label="'+u+" · "+z(j(g))+'">'+D(p>0?"right":"left")+"</a>"};l("nearby").innerHTML=c(-1,"Previous")+o.map(p=>'<a href="'+N(p)+'"'+(p===t?' aria-current="location"':"")+">"+z(j(p))+"</a>").join("")+c(1,"Next");let d=l("nearby").querySelector("[aria-current]");d&&(l("nearby").scrollLeft=d.offsetLeft-(d.parentElement.clientWidth-d.offsetWidth)/2),this.sphere??(this.sphere=new Me(l("sphere"),(p,u,g)=>this.wayfinding.draw(p,u,g),le)),this.wayfinding.open(t,i.shortcuts(t)),q.classList.remove("over-opening"),e&&!U.matches&&t.id===Be&&this.film.start();let f={...this.data.optics[t.image],exterior:!!t.outside,mirror:!!t.mirror};f.mirror&&(f.yaw=-f.yaw),this.sphere.open(t.image,f,p=>{this.ready(p),p&&he([h(1).image,h(-1).image].filter(u=>u!==t.image))},this.roomPose),this.roomPose=null}about(){let e=this.room,t=l("place-info");if(t.hidden=this.view==="building"||this.overview,!t.hidden){let i=this.spaces.level(e),s=["steps","stair","ramp","escalator"].includes(e.use),r=e.soffit&&!e.from&&!s&&e.use!=="entrance";l("place-name").textContent=e.name+" · "+i.name,l("place-area").textContent=H(e),l("place-level").textContent=(e.elevation>0?"+":"")+e.elevation+" m",l("place-height").parentElement.hidden=!r,l("place-height").textContent=r?e.soffit+" m":"";let o=["Floor elevations are relative to ground level."];s&&o.push("The listed elevation marks the storey. The surface changes height."),r&&o.push("Slab height excludes ceiling finishes."),e.inferred&&o.push("The name or part of the boundary is inferred from the drawing."),e.from&&o.push("The view opens in "+this.spaces.camera(e).name+"."),l("place-note").textContent=o.join(" ")}l("about").showModal(),l("about").scrollTop=0}toggleInset(){this.insetHidden=this.inset.visible,this.insetHidden?this.inset.close():this.inset.open(this.room),this.sphere.redraw()}ui(e){this.clearFloor(),P.classList.toggle("clear",!e),l("restore-ui").hidden=e,l("restore-ui").tabIndex=e?-1:0,l("actions").inert=l("height").inert=l("camera-tools").inert=l("spots").inert=l("caption").inert=!e,this.view!=="section"&&this.camera?.redraw()}clearFloor(){l("storey").hidden||(l("storey").hidden=!0,delete l("storey").dataset.floor,q.classList.remove("over-floor"),this.outside?.highlight(null))}hoverFloor(e){if(e.pointerType!=="mouse"||e.buttons||this.view!=="building"||P.classList.contains("clear")||l("scene").classList.contains("moving"))return;let t=this.outside.levelAt({x:e.clientX,y:e.clientY});if(!t)return this.clearFloor();let i=this.spaces.floors.get(t),s=l("storey");s.dataset.floor!==t&&(s.innerHTML="<div><b>"+z(i.name)+"</b><small>"+z(i.uses)+"</small></div>"+D("go"),s.dataset.floor=t,s.hidden=!1,q.classList.add("over-floor"),this.outside.highlight(t));let r=q.getBoundingClientRect(),o=s.offsetWidth,n=s.offsetHeight,h=e.clientX-r.left,c=e.clientY-r.top;s.style.left=Math.max(8,h+20+o<r.width-12?h+20:h-o-20)+"px",s.style.top=Math.max(8,Math.min(r.height-n-8,c-n-12))+"px"}hooks(){for(let i of["pointerdown","wheel"])P.addEventListener(i,s=>{s.target.closest("#surface,#map")&&this.zoom.stop()},{capture:!0,passive:!0});let e=i=>{let s=i.target.closest('a[href^="#room/"]:not([data-mode])');if(!s||s.contains(i.relatedTarget))return;let r=this.spaces.rooms.get(s.getAttribute("href").slice(6));r&&(this.view!=="room"||this.room.image!==r.image)&&he([r.image],i.type==="pointerdown"?0:135)};document.addEventListener("pointerover",i=>{i.pointerType==="mouse"&&e(i)}),document.addEventListener("pointerdown",e),document.addEventListener("focusin",e),q.addEventListener("pointermove",i=>{this.view==="room"&&i.pointerType==="mouse"&&!i.buttons?q.classList.toggle("over-opening",!!this.wayfinding.hit(i.clientX,i.clientY)):this.hoverFloor(i)}),q.addEventListener("pointerleave",()=>this.clearFloor()),this.cancelInput=ue(q,{start:()=>{this.clearFloor(),this.travelX=this.travelY=0,this.stepped=!1,this.stopping=this.view==="building"&&(this.outside?.turning||l("scene").classList.contains("moving")),this.view==="building"?this.outside?.interrupt():this.camera?.tween.stop(),this.playing&&this.film.stop(!0)},moving:i=>{if(this.view==="section")return;let s=l("scene");s.classList.contains("moving")!==i&&(s.classList.toggle("moving",i),i?l("hint").replaceChildren():this.view==="building"&&this.outside.settle())},pan:(i,s,r)=>this.pan(i,s,r),zoom:i=>this.camera.magnify(i),tap:(i,s)=>{let r=this.view==="building"&&(this.stopping||this.outside.turning);if(r&&this.outside.settle(),P.classList.contains("clear"))return this.ui(!0);if(this.view==="room"){let n=s?.closest(".hotspot")||this.wayfinding.hit(i.x,i.y);n?.isConnected&&n.click();return}if(r||this.view!=="building")return;let o=this.outside.levelAt(i);o&&this.go("section",o)}}),window.addEventListener("hashchange",()=>this.route()),window.addEventListener("online",()=>{l("error").hidden||this.action("retry")}),document.addEventListener("click",i=>this.click(i)),document.addEventListener("keydown",i=>this.key(i));for(let i of document.querySelectorAll("dialog"))i.addEventListener("click",s=>{if(s.target!==i)return;let r=i.getBoundingClientRect();(s.clientX<r.left||s.clientX>r.right||s.clientY<r.top||s.clientY>r.bottom)&&i.close()});document.addEventListener("fullscreenchange",()=>{let i=document.querySelector("[data-action=full]"),s=!!document.fullscreenElement;i.innerHTML=D(s?"shrink":"expand"),i.title=s?"Exit full screen (F)":"Full screen (F)",i.setAttribute("aria-label",s?"Exit full screen":"Full screen")}),document.fullscreenEnabled||(document.querySelector("[data-action=full]").hidden=!0),document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&this.film.stop(!0)}),new ResizeObserver(()=>{this.clearFloor(),this.view==="section"?this.plan.sameSize||this.plan.fit():this.view==="building"?this.outside?.resize():this.camera?.redraw()}).observe(l("stage"));let t=new ResizeObserver(()=>{this.view==="room"&&this.sphere?.redraw()});for(let i of["inset-dock","caption"])t.observe(l(i))}click(e){let t=e.target.closest("a,button");if(!t||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;if(t.dataset.mode==="room"&&(this.view!=="section"||this.overview))return e.preventDefault(),this.action("search");if(t.tagName==="A"&&t.hash){if(e.preventDefault(),Ie(),t.closest("#nearby")&&t.hasAttribute("aria-current")){l("nearby").querySelector(".next").offsetWidth?this.action("search"):this.sphere.reset();return}if(t.hash==="#building")this.view==="building"?this.outside.reset():this.go("building",this.exteriorId);else{let[s,r]=t.hash.slice(1).split("/");this.go(s,r)}return}t.dataset.action&&this.action(t.dataset.action)}key(e){if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||document.querySelector("dialog[open]"))return;if(e.key==="Escape"){if(this.playing)return this.film.stop();if(P.classList.contains("clear"))return this.ui(!0);if(this.inset.enlarged)return this.inset.enlarge(!1);if(this.plan.expanded)return this.plan.expand(!1);this.view!=="building"&&this.go(this.view==="room"?"section":"building",this.view==="room"?this.room.id:this.exteriorId);return}let t=this.view==="section",i=e.key.toLowerCase(),r={"+":"in","=":"in","-":"out",0:"restore","/":"search",f:"full",h:"hide",m:"locate",arrowleft:"left",arrowright:"right",arrowup:"up",arrowdown:"down"}[i];if(r)if(e.preventDefault(),t&&i.startsWith("arrow")){let[o,n]={left:[38,0],right:[-38,0],up:[0,38],down:[0,-38]}[r];this.plan.pan(o,n)}else(!e.repeat||["in","out"].includes(r))&&this.action(r,!0)}action(e,t=!1){let i=this.camera,s=this.view==="section";if(this.clearFloor(),e!=="skip"&&this.playing&&this.film.stop(!0),e==="skip"){this.film.stop(),this.ready();return}if(e==="close")return Ie();if(e==="search")return this.finder.open(this.room,t||!matchMedia("(pointer:coarse)").matches);if(e==="about")return this.about();if(e==="full"){document.fullscreenElement?document.exitFullscreen():document.fullscreenEnabled&&document.documentElement.requestFullscreen().catch(()=>this.ui(!1));return}if(e==="retry"){if(l("error").hidden=!0,s){this.plan.loadDrawing();return}se(this.view==="room"&&this.sphere.current?"preview":"opening"),this.camera.retry();return}if(e==="plan")return this.go("section",this.view==="building"?this.room.floor:this.room.id);if(e==="locate"&&this.view==="room"&&!P.classList.contains("clear"))return l("hint").replaceChildren(),this.toggleInset();if(e==="enter")return this.go("room",Be,!1,!0);if(e==="restore"||e==="fit")return this.zoom.stop(),s?this.plan.fit(!0):i.reset();if(e==="hide"||e==="show"){s||this.ui(P.classList.contains("clear"));return}if(["in","out","map-in","map-out"].includes(e)){let r=e.endsWith("in")?1.19:.8403361344537815;this.zoom.by(r,o=>s?this.plan.zoom(o):i.magnify(o));return}if(["day","night","aerial","street","free","top"].includes(e)){let r=e==="day"||e==="night";if(r?e===this.light:this.mode===e){e==="top"&&this.free?.animate(0,90,1);return}this.cancelInput(),this.zoom.stop(),r?this.light=e:this.mode=e,l("error").hidden=!0,this.address(),this.freeMode&&!r&&!this.flat?(this.sequence++,this.fade?.skipTransition(),P.classList.remove("leaving"),this.openBuilding()):this.change(()=>this.openBuilding());return}if(e==="left"||e==="right"){let r=e==="left"?-1:1,o=this.street&&this.view==="building"&&i===this.orbit&&i.profile.limits;o&&!this.flat&&Math.abs(E(i.bearing)-o[r>0?1:0])<.01&&this.unlock(),this.camera.move(r*30)}if(e==="up"||e==="down")if(this.view==="room")i.move(0,e==="up"?12:-12);else if(this.flat){let r=this.stepHeight(e==="up");r&&this.action(r)}else this.unlock()&&this.camera.move(0,e==="up"?16:-16)}};for(let a of document.querySelectorAll("i[data-icon]"))a.innerHTML=D(a.dataset.icon);Ot();var wt=l("first-view");wt&&(l("poster").src=wt.getAttribute("href"));var re=l("catalogue");de(re.content,re.request).then(a=>(!l("opening").classList.contains("complete")&&l("reconnect").hidden&&(l("opening-note").textContent="Preparing the view"),new qe(a))).catch(a=>{if(P.hasAttribute("inert")&&re.unavailable){console.error(a),re.unavailable();return}le(a),document.querySelector("[data-action=retry]").onclick=()=>location.reload()});delete re.request;export{ie as Parallax,pe as Spaces,I as angle,De as framing,G as photo,Fe as planURL,N as roomURL,j as stopName};
