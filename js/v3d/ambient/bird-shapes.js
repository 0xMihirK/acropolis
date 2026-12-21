export const SPECIES_SHAPES={kite:{span:1.45,body:{nose:[0,0,.24],ring:[0,.04,.055,.05],tail:[0,0,-.15],noseColor:1.7,ringColor:[1.15,1.1,1.05],tailColor:.95},shoulder:[.05,.02],lead:.1,trail:-.12,wrist:{x:.36,lead:.12,trail:-.15,y:.025},hub:[.45,.018,-.005,2.3],hand:[[.53,.02,.09,.7,1],[.715,.008,.035,1,.75],[.64,.014,-.005,1,1.45],[.725,.008,-.03,1,.75],[.64,.014,-.05,1,1.5],[.71,.008,-.095,1,.75],[.62,.014,-.1,1,1.5],[.675,.008,-.15,1,.75],[.585,.014,-.145,1,1.4],[.6,.008,-.2,1,.8],[.47,.018,-.175,.6,1.25]],tail:{base:[.035,-.12],tip:[.09,-.395],notch:-.355,y:0,color:1.25,notchColor:1.15},wing:{foldUp:.55,handAmp:.35,handLag:.75,bob:.03}},pigeon:{span:.67,body:{nose:[0,.005,.14],ring:[0,.02,.042,.04],tail:[0,0,-.09],noseColor:.85,ringColor:[.95,.95,.95],tailColor:1},shoulder:[.03,.015],lead:.06,trail:-.07,wrist:{x:.14,lead:.07,trail:-.075,y:.02},hub:[.19,.015,0,.95],hand:[[.25,.015,.04,.8,.7],[.335,.01,-.04,1,.32],[.27,.012,-.075,1,.45],[.2,.015,-.09,.7,.85]],tail:{base:[.025,-.07],tip:[.052,-.19],y:0,color:.9,tipColor:.4},wing:{foldUp:.65,handAmp:.3,handLag:.6,bob:.008}},myna:{span:.42,body:{nose:[0,.005,.105],ring:[0,.015,.03,.03],tail:[0,0,-.07],noseColor:.7,ringColor:[1.35,1.25,1.15],tailColor:.85},shoulder:[.022,.01],lead:.045,trail:-.05,wrist:{x:.085,lead:.05,trail:-.06,y:.012},hub:[.12,.01,-.005,[15,20,26]],hand:[[.16,.01,.035,.8,[6,8,10]],[.2,.008,0,1,.75],[.21,.008,-.035,1,.7],[.185,.008,-.07,1,.75],[.13,.01,-.075,.7,[7,9,11]]],tail:{base:[.022,-.06],tip:[.04,-.135],y:0,color:.85,tipColor:[8,10,12]},wing:{foldUp:.5,handAmp:.3,handLag:.6,bob:.006}},parakeet:{span:.45,body:{nose:[0,0,.1],ring:[0,.02,.028,.028],tail:[0,0,-.07],noseColor:1.1,ringColor:[1.05,1.08,1],tailColor:1},shoulder:[.02,.01],lead:.04,trail:-.04,wrist:{x:.08,lead:.045,trail:-.045,y:.012},hub:[.11,.01,-.01,.95],hand:[[.15,.01,.01,.8,.8],[.225,.008,-.07,1,.55],[.15,.01,-.065,.8,.8]],tail:{base:[.018,-.06],mid:[.022,-.16],point:-.3,y:0,color:[.9,1,1.7],tipColor:[.8,.95,1.9]},wing:{foldUp:.3,handAmp:.2,handLag:.5,bob:.004}},bat:{span:1.2,body:{nose:[0,0,.17],ring:[0,.03,.05,.045],tail:[0,-.005,-.13],noseColor:1.4,ringColor:[2,1.55,1],tailColor:1},shoulder:[.04,.01],lead:.06,trail:-.12,membrane:true,wrist:{x:.26,lead:.11,y:.015},arm:[[.3,0,-.22,.5,1],[.15,.005,-.14,0,1]],hand:[[.52,.01,.06,1,.9],[.6,0,-.02,1,.9],[.53,.005,-.07,1,1],[.46,0,-.17,1,.95],[.37,.005,-.15,.8,1]],wing:{foldUp:.9,handAmp:.45,handLag:.8,bob:.03}},crow:{span:.8,body:{nose:[0,0,.17],ring:[0,.03,.045,.045],tail:[0,0,-.1],noseColor:.9,ringColor:[3,3,3.1],tailColor:1},shoulder:[.04,.015],lead:.07,trail:-.08,wrist:{x:.2,lead:.08,trail:-.09,y:.02},hub:[.255,.015,-.01,1],hand:[[.3,.015,.05,.7,1],[.39,.01,0,1,.9],[.35,.012,-.025,1,1],[.4,.01,-.045,1,.9],[.345,.012,-.065,1,1],[.375,.01,-.095,1,.9],[.32,.012,-.095,1,1],[.33,.01,-.13,1,.9],[.26,.015,-.11,.6,1]],tail:{base:[.03,-.08],tip:[.062,-.25],point:-.27,y:0,color:1,tipColor:1},wing:{foldUp:.5,handAmp:.35,handLag:.7,bob:.02}}};const rgb=c=>Array.isArray(c)?c:[c,c,c];class Builder{constructor(){this.position=[];this.seg=[];this.color=[];this.index=[]}vertex(x,y,z,inner,hand,tail,color){const c=rgb(color);this.position.push(x,y,z);this.seg.push(inner,hand,tail);this.color.push(c[0],c[1],c[2]);return this.position.length/3-1}triangle(a,b,c,facing){const p=this.position;const ax=p[a*3],ay=p[a*3+1],az=p[a*3+2];const ux=p[b*3]-ax,uy=p[b*3+1]-ay,uz=p[b*3+2]-az;const vx=p[c*3]-ax,vy=p[c*3+1]-ay,vz=p[c*3+2]-az;const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;let flip;if(facing==="up")flip=ny<0;else{const cx=(ax+p[b*3]+p[c*3])/3-facing[0];const cy=(ay+p[b*3+1]+p[c*3+1])/3-facing[1];flip=nx*cx+ny*cy<0}if(flip)this.index.push(a,c,b);else this.index.push(a,b,c)}}function addBody(B,body){const[nx,ny,nz]=body.nose;const[,rz,hw,hh]=body.ring;const ry=body.ring[0];const[tx,ty,tz]=body.tail;const nose=B.vertex(nx,ny,nz,0,0,0,body.noseColor);const rc=body.ringColor;const ring=[B.vertex(0,ry+hh,rz,0,0,0,rc),B.vertex(hw,ry,rz,0,0,0,rc),B.vertex(0,ry-hh,rz,0,0,0,[rc[0]*1.08,rc[1]*1.08,rc[2]*1.08]),B.vertex(-hw,ry,rz,0,0,0,rc)];const tail=B.vertex(tx,ty,tz,0,0,0,body.tailColor);const axis=[0,ry];for(let i=0;i<4;i++){const a=ring[i],b=ring[(i+1)%4];B.triangle(nose,a,b,axis);B.triangle(tail,b,a,axis)}}function addWing(B,s,side){const X=x=>x*side;const[sx,sy]=s.shoulder;const w=s.wrist;const shoulderLead=B.vertex(X(sx),sy,s.lead,0,0,0,1);const shoulderTrail=B.vertex(X(sx),sy,s.trail,0,0,0,1);const wristLead=B.vertex(X(w.x),w.y,w.lead,1,0,0,1);if(s.membrane){const arm=s.arm.map(([x,y,z,hand2,color])=>B.vertex(X(x),y,z,1,hand2,0,color));B.triangle(shoulderLead,wristLead,arm[0],"up");B.triangle(shoulderLead,arm[0],arm[1],"up");B.triangle(shoulderLead,arm[1],shoulderTrail,"up");const hand=s.hand.map(([x,y,z,weight,color])=>B.vertex(X(x),y,z,1,weight,0,color));const ring=[...hand,arm[0]];for(let i=0;i<ring.length-1;i++)B.triangle(wristLead,ring[i],ring[i+1],"up");return}const wristTrail=B.vertex(X(w.x),w.y-.004,w.trail,1,0,0,1);B.triangle(shoulderLead,wristLead,wristTrail,"up");B.triangle(shoulderLead,wristTrail,shoulderTrail,"up");const[hx,hy,hz,hc]=s.hub;const hub=B.vertex(X(hx),hy,hz,1,.55,0,hc);const outline=[wristLead,...s.hand.map(([x,y,z,weight,color])=>B.vertex(X(x),y,z,1,weight,0,color)),wristTrail];for(let i=0;i<outline.length-1;i++)B.triangle(hub,outline[i],outline[i+1],"up");B.triangle(hub,wristTrail,wristLead,"up")}function addTail(B,t){if(!t)return;const y=t.y;const bl=B.vertex(t.base[0],y,t.base[1],0,0,0,t.color);const br=B.vertex(-t.base[0],y,t.base[1],0,0,0,t.color);if(t.mid){const ml=B.vertex(t.mid[0],y,t.mid[1],0,0,.6,t.color);const mr=B.vertex(-t.mid[0],y,t.mid[1],0,0,.6,t.color);const tip=B.vertex(0,y,t.point,0,0,1,t.tipColor);B.triangle(bl,br,mr,"up");B.triangle(bl,mr,ml,"up");B.triangle(ml,mr,tip,"up");return}const el=B.vertex(t.tip[0],y,t.tip[1],0,0,1,t.tipColor??t.color);const er=B.vertex(-t.tip[0],y,t.tip[1],0,0,1,t.tipColor??t.color);if(t.notch!==void 0){const notch=B.vertex(0,y,t.notch,0,0,1,t.notchColor??t.color);B.triangle(bl,br,notch,"up");B.triangle(bl,notch,el,"up");B.triangle(br,er,notch,"up");return}if(t.point!==void 0){const mid=B.vertex(0,y,t.point,0,0,1,t.tipColor??t.color);B.triangle(bl,br,mid,"up");B.triangle(bl,mid,el,"up");B.triangle(br,er,mid,"up");return}B.triangle(bl,br,er,"up");B.triangle(bl,er,el,"up")}export function buildBirdGeometry(THREE,kind){const s=SPECIES_SHAPES[kind];if(!s)throw new Error(`bird-shapes: unknown species ${kind}`);const B=new Builder;addBody(B,s.body);addWing(B,s,1);addWing(B,s,-1);addTail(B,s.tail);const geometry=new THREE.BufferGeometry;geometry.setAttribute("position",new THREE.Float32BufferAttribute(B.position,3));geometry.setAttribute("color",new THREE.Float32BufferAttribute(B.color,3));geometry.setAttribute("birdSeg",new THREE.Float32BufferAttribute(B.seg,3));geometry.setIndex(B.index);geometry.computeVertexNormals();geometry.computeBoundingSphere();const tailZ=s.tail?s.tail.base[1]:-.1;return{geometry,hingeA:[s.shoulder[0],s.shoulder[1],s.wrist.x,s.wrist.lead],hingeB:[tailZ,s.tail?s.tail.y:0,0,0],wing:[s.wing.foldUp,s.wing.handAmp,s.wing.handLag,s.wing.bob],span:s.span,triangles:B.index.length/3}}export const BIRD_DEFORM_GLSL=`
attribute vec3 birdSeg;
attribute vec4 birdFlap; // phase (rad), amplitude (rad), dihedral (rad), unused
attribute vec4 birdPose; // tail twist (rad), tail spread, hand droop (rad), hand sweep (rad)
uniform vec4 birdHingeA; // shoulder x, shoulder y, wrist x, wrist z
uniform vec4 birdHingeB; // tail hinge z, tail y
uniform vec4 birdWing;   // upstroke fold, hand amplitude ratio, hand lag (rad), body bob (m/rad)

void birdDeform(inout vec3 p, inout vec3 n) {
  float side = p.x < 0.0 ? -1.0 : 1.0;
  vec3 q = vec3(p.x * side, p.y, p.z);
  vec3 m = vec3(n.x * side, n.y, n.z);
  float phase = birdFlap.x;
  float amp = birdFlap.y;
  float s = sin(phase);
  if (birdSeg.y > 0.0) {
    // Hand: folds back on the upstroke, lags the arm and travels further.
    float sweep = birdPose.w + birdWing.x * amp * max(cos(phase), 0.0);
    float bend = birdPose.z + amp * ((1.0 + birdWing.y) * sin(phase - birdWing.z) - s);
    float cs = cos(sweep), ss = sin(sweep), cb = cos(bend), sb = sin(bend);
    vec3 wrist = vec3(birdHingeA.z, birdHingeA.y, birdHingeA.w);
    vec3 r = q - wrist;
    r = vec3(r.x * cs + r.z * ss, r.y, -r.x * ss + r.z * cs);
    r = vec3(r.x * cb - r.y * sb, r.x * sb + r.y * cb, r.z);
    vec3 k = vec3(m.x * cs + m.z * ss, m.y, -m.x * ss + m.z * cs);
    k = vec3(k.x * cb - k.y * sb, k.x * sb + k.y * cb, k.z);
    q = mix(q, wrist + r, birdSeg.y);
    m = mix(m, k, birdSeg.y);
  }
  if (birdSeg.x > 0.0) {
    // Arm: beats about the shoulder hinge.
    float a = birdFlap.z + amp * s;
    float ca = cos(a), sa = sin(a);
    vec2 r = vec2(q.x - birdHingeA.x, q.y - birdHingeA.y);
    vec3 moved = vec3(birdHingeA.x + r.x * ca - r.y * sa, birdHingeA.y + r.x * sa + r.y * ca, q.z);
    vec3 k = vec3(m.x * ca - m.y * sa, m.x * sa + m.y * ca, m.z);
    q = mix(q, moved, birdSeg.x);
    m = mix(m, k, birdSeg.x);
  }
  p = vec3(q.x * side, q.y, q.z);
  n = vec3(m.x * side, m.y, m.z);
  if (birdSeg.z > 0.0) {
    // Tail: fans with birdPose.y and twists about the body axis (kites steer with it).
    float t = birdSeg.z;
    p.x *= 1.0 + birdPose.y * t;
    float tw = birdPose.x * t;
    float ct = cos(tw), st = sin(tw);
    float y = p.y - birdHingeB.y;
    p = vec3(p.x * ct - y * st, birdHingeB.y + p.x * st + y * ct, p.z);
    n = vec3(n.x * ct - n.y * st, n.x * st + n.y * ct, n.z);
  }
  // The body rides up on the downstroke.
  p.y -= birdWing.w * amp * s;
  n = normalize(n);
}
`;export function deformCPU(p,seg,flap,pose,hingeA,hingeB,wing){const side=p[0]<0?-1:1;let qx=p[0]*side,qy=p[1],qz=p[2];const phase=flap[0],amp=flap[1],s=Math.sin(phase);if(seg[1]>0){const sweep=pose[3]+wing[0]*amp*Math.max(Math.cos(phase),0);const bend=pose[2]+amp*((1+wing[1])*Math.sin(phase-wing[2])-s);const cs=Math.cos(sweep),ss=Math.sin(sweep),cb=Math.cos(bend),sb=Math.sin(bend);let rx=qx-hingeA[2],ry=qy-hingeA[1],rz=qz-hingeA[3];const tx=rx*cs+rz*ss;rz=-rx*ss+rz*cs;rx=tx;const ux=rx*cb-ry*sb;ry=rx*sb+ry*cb;rx=ux;qx+=(hingeA[2]+rx-qx)*seg[1];qy+=(hingeA[1]+ry-qy)*seg[1];qz+=(hingeA[3]+rz-qz)*seg[1]}if(seg[0]>0){const a=flap[2]+amp*s;const ca=Math.cos(a),sa=Math.sin(a);const rx=qx-hingeA[0],ry=qy-hingeA[1];const mx=hingeA[0]+rx*ca-ry*sa,my=hingeA[1]+rx*sa+ry*ca;qx+=(mx-qx)*seg[0];qy+=(my-qy)*seg[0]}p[0]=qx*side;p[1]=qy;p[2]=qz;if(seg[2]>0){const t=seg[2];p[0]*=1+pose[1]*t;const tw=pose[0]*t,ct=Math.cos(tw),st=Math.sin(tw);const y=p[1]-hingeB[1];const x=p[0];p[0]=x*ct-y*st;p[1]=hingeB[1]+x*st+y*ct}p[1]-=wing[3]*amp*s;return p}
