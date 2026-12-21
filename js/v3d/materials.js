import*as THREE from"three";import{FINISHES}from"./finishes.js";import{TUNE,bakedIndirect}from"./render/tuning.js";import{ktx2Loader}from"./ktx2.js";import{fixtureAim}from"./lighting.js";import{inside}from"./rooms.js";import{hotelDraws,occupiedThrough}from"./hotel-night.js";const linear=hex=>new THREE.Color(hex);const TEXTURE_MEAN={stone_beige:[.616,.499,.328],metal_bronze:[.386,.262,.155]};const SANDSTONE=linear("#C8AE90");const INTERIOR_ROLES=[[/walnut|joinery|veneer|wood_dark/i,"joinery"],[/oak|parquet|wood_floor|wood_deck/i,"floor"],[/marble|travertine|porcelain|kota|stone_ivory|granite|limestone/i,"stone"],[/carpet|rug/i,"carpet"],[/linen_white|bed|ceiling/i,null],[/fabric|linen|velvet|leather|uphol|curtain|drape/i,"fabric"],[/plaster|paint/i,"wall"],[/brass|bronze/i,"metal"]];export const SPEC_MATERIALS=["concrete","plaster_white","plaster_warm","stone_beige","metal_dark","metal_bronze","glass_clear","glass_tinted","water_pool","grass","paving_stone","asphalt","wood_deck","car_paint","rubber","ceramic_white","soil","foliage","epoxy_floor","fabric_linen","fabric_dark","fabric_velvet","leather_tan","wood_walnut","wood_oak","marble_white","granite_black","kota_stone","chrome","brass","paint_white","paint_warm_white","plaster_ceiling_white","plaster_cove_warm_white","travertine_greige","porcelain_greige","carpet_loop_grey","stone_grey_large","paint_dark","plastic_black","glass_frosted","car_glass","tyre","bark","foliage_neem","foliage_ashoka","foliage_gulmohar","flower_bougainvillea","water_pond","emissive_warm","emissive_neutral","emissive_cool","led_strip"];export const REPLACE_FINISH_MAPS=new Set(["plaster_warm","plaster_ceiling_white","plaster_cove_warm_white","marble_white","porcelain_greige","porcelain_grout_greige"]);const DEFS={concrete:{tex:"concrete",roughness:1,normalScale:.8,variation:.12,aligned:true},plaster_white:{tex:"plaster_white",roughness:1,normalScale:.45,variation:.05,color:[1.04,1.04,1.03]},plaster_warm:{color:[.8,.791,.768],roughness:.76},paint_warm_white:{color:[.89,.83,.74],roughness:.85},plaster_ceiling_white:{color:[.82,.815,.802],roughness:.84},plaster_cove_warm_white:{color:[.84,.81,.76],roughness:.85},travertine_greige:{color:[.58,.56,.54],roughness:.54},porcelain_greige:{tex:"porcelain_greige",color:[.61,.595,.565],roughness:.39,normalScale:.055},porcelain_grout_greige:{color:[.405,.395,.366],roughness:.87},carpet_loop_grey:{color:[.19,.19,.19],roughness:.88,sheen:.28},stone_grey_large:{color:[.34,.34,.34],roughness:.54},stone_beige:{tex:"stone_beige",roughness:1,normalScale:.6,variation:.05,aligned:true},metal_dark:{tex:"metal_dark",roughness:1,metalness:.9,normalScale:.25},metal_bronze:{tex:"metal_bronze",roughness:1,metalness:1,normalScale:.25},grass:{tex:"grass",roughness:1,normalScale:.9,variation:.38,grass:true},paving_stone:{tex:"paving_stone",roughness:1,normalScale:.8,variation:.14,aligned:true},asphalt:{tex:"asphalt",roughness:1,normalScale:.7,variation:.22},wood_deck:{tex:"wood_deck",roughness:1,normalScale:.8,variation:.06,aligned:true},ceramic_white:{tex:"ceramic_white",roughness:1,normalScale:.6},soil:{tex:"soil",roughness:1,normalScale:1,variation:.25},foliage:{tex:"foliage",roughness:1,normalScale:.9,variation:.3,side:THREE.DoubleSide},epoxy_floor:{tex:"epoxy_floor",roughness:.62,normalScale:.14,variation:.04},bark:{tex:"bark",roughness:1,normalScale:1},rubber:{color:[.022,.022,.024],roughness:.82},fabric_linen:{tex:"fabric_linen",roughness:1,normalScale:.65,sheen:.3,tile:.6},fabric_dark:{tex:"fabric_dark",roughness:1,normalScale:.55,sheen:.28,tile:.54},fabric_velvet:{tex:"fabric_velvet",roughness:1,normalScale:.3,sheen:.85,tile:.52},leather_tan:{tex:"leather_tan",roughness:.85,normalScale:.65,tile:.46},wood_walnut:{tex:"wood_walnut",roughness:.84,normalScale:.45,variation:.08,aligned:true},wood_oak:{tex:"wood_oak",roughness:.84,normalScale:.5,variation:.08,aligned:true},marble_white:{tex:"marble_white",roughness:.34,normalScale:.055},granite_black:{tex:"granite_black",roughness:.72,normalScale:.55},kota_stone:{tex:"paving_stone",color:[.82,.84,.7],roughness:.94,normalScale:.7,variation:.14,aligned:true},chrome:{tex:"metal_dark",bare:true,color:[.59,.63,.65],metalness:1,roughness:.16,normalScale:.08},brass:{tex:"metal_bronze",bare:true,color:[.79,.52,.23],metalness:1,roughness:.47,normalScale:.14},paint_white:{tex:"plaster_white",color:[.92,.93,.92],roughness:.73,normalScale:.18},paint_dark:{tex:"plaster_white",color:[.083,.09,.098],roughness:.78,normalScale:.18},plastic_black:{tex:"metal_dark",bare:true,color:[.024,.026,.028],roughness:.73,normalScale:.23,tile:.21},tyre:{tex:"asphalt",bare:true,color:[.018,.018,.019],roughness:.95,normalScale:.16,tile:.3},foliage_neem:{tex:"foliage",color:[.87,1,.8],roughness:1,normalScale:.74,side:THREE.DoubleSide},foliage_ashoka:{tex:"foliage",color:[.69,.86,.65],roughness:1,normalScale:.8,side:THREE.DoubleSide},foliage_gulmohar:{tex:"foliage",color:[1.02,.88,.66],roughness:1,normalScale:.74,side:THREE.DoubleSide},flower_bougainvillea:{tex:"foliage",bare:true,color:[.59,.08,.26],roughness:.85,normalScale:.35,side:THREE.DoubleSide}};export const hasAuthoredMaps=material=>material&&!REPLACE_FINISH_MAPS.has(material.name)&&(material.name?.startsWith("ph_")||Object.values(material).some(value=>value?.isTexture));export function textureSets(materialNames){const sets=new Set(["soil"]);for(const name of materialNames){const set=DEFS[name]?.tex;if(set)sets.add(set);if(name==="water_pool"||name==="water_pond")sets.add("water_pool")}return sets}export class MaterialLibrary{constructor(renderer,assetsBase){this.renderer=renderer;this.base=assetsBase.replace(/\/?$/,"/");this.loader=new THREE.TextureLoader;this.aniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());this.manifest={};this.textures=new Map;this.previewTextures=new Map;this.disposed=false;this.materials=new Map;this.context=new Map;this.water=[];this.emitters=new Map;this.shadowMaterials=new Map;this.interiorLight={value:0};this.coveCount=new THREE.Uniform(0);this.coveY=new THREE.Uniform(0);this.coveRuns=new THREE.Uniform(Array.from({length:28},()=>new THREE.Vector4));this.interiorAdaptation=new THREE.Uniform(0);this.interiorCameraFloor=new THREE.Uniform(-1);this.porchBounds=new THREE.Uniform(new THREE.Vector4);this.stairRoofBounds=new THREE.Uniform(new THREE.Vector4);this.wellMin=new THREE.Uniform(new THREE.Vector3);this.wellMax=new THREE.Uniform(new THREE.Vector3);this.groundReturn=new THREE.Uniform(new THREE.Color(0));this.mezzanine=new THREE.Uniform(-1);this.interiorDaylight=new THREE.Uniform(TUNE.interiorDaySky);this.roomSchedule=new THREE.Uniform(new THREE.DataTexture(new Uint8Array([128,128,128,190]),1,1));this.roomSchedule.value.needsUpdate=true;this.roomScheduleMix=new THREE.Uniform(0);this.roomGain=new THREE.Uniform(1);this.rooms=[];this.scheduleFrame=null;this.probeMap=new THREE.Uniform(null);this.contactMap=new THREE.Uniform(null);this.frontageTyres=new THREE.Uniform([new THREE.Vector4,new THREE.Vector4]);this.probeBounds=new THREE.Uniform(new THREE.Vector4);this.probeFloors=new THREE.Uniform(new Float32Array(16).fill(1e6));this.probeFloorCount=new THREE.Uniform(1);this.clipPlanes=[];this.facadeUniforms={facadeTint:new THREE.Uniform(new THREE.Vector3(1,1,1)),facadeFlat:new THREE.Uniform(0),facadeModule:new THREE.Uniform(new THREE.Vector2(1.2,.6)),facadeJoint:new THREE.Uniform(.002),facadeJointShade:new THREE.Uniform(.4),facadeStripes:new THREE.Uniform(0),facadeGraze:new THREE.Uniform(0),facadeGrazeY:new THREE.Uniform(new Float32Array(4).fill(-1e4)),facadeGrazeBeam:new THREE.Uniform(new THREE.Vector4(TUNE.grazeGain,TUNE.grazeOffset,.2,.24)),facadeGrazeColor:new THREE.Uniform(new THREE.Vector3().fromArray(TUNE.grazeColor)),facadeGrazeFaces:new THREE.Uniform(new THREE.Vector4(0,1,-1,0)),facadePanelTone:new THREE.Uniform(TUNE.panelTone)}}setFacadeSlabs(heights){const datums=this.facadeUniforms.facadeGrazeY.value.fill(-1e4);heights.slice(0,4).forEach((y,i)=>{datums[i]=y})}setFacadeWash(amount){const u=this.facadeUniforms;u.facadeGraze.value=THREE.MathUtils.clamp(amount,0,1);u.facadeGrazeBeam.value.set(TUNE.grazeGain,TUNE.grazeOffset,THREE.MathUtils.degToRad(TUNE.grazeTilt),THREE.MathUtils.degToRad(TUNE.grazeSpread)/2.355);u.facadeGrazeColor.value.fromArray(TUNE.grazeColor);u.facadePanelTone.value=TUNE.panelTone;this.roomScheduleMix.value=u.facadeGraze.value;this.roomGain.value=TUNE.interiorNight;this.interiorDaylight.value=THREE.MathUtils.lerp(TUNE.interiorDaySky,TUNE.interiorNightSky,u.facadeGraze.value)}setRooms(rooms){this.rooms=rooms||[];const porch=this.rooms.find(r=>r.id==="GF:entrance-01")?.bbox;if(porch)this.porchBounds.value.set(porch.minX,porch.minZ,porch.maxX,porch.maxZ);else this.porchBounds.value.set(0,0,0,0);const eave=this.rooms.find(r=>r.id==="F6:stair-03")?.bbox;if(eave)this.stairRoofBounds.value.set(eave.minX,eave.minZ,eave.maxX,eave.maxZ);else this.stairRoofBounds.value.set(0,0,0,0);const well=this.rooms.find(r=>r.id==="F3:ots-01");if(well?.bbox&&well.storey){const below=this.rooms.find(r=>r.id==="F2:ots-01");this.wellMin.value.set(well.bbox.minX,below?.ffl??well.ffl,well.bbox.minZ);this.wellMax.value.set(well.bbox.maxX,well.ffl+well.storey,well.bbox.maxZ)}else{this.wellMin.value.setScalar(0);this.wellMax.value.setScalar(0)}if(this.scheduleFrame)this._buildRoomSchedule(this.scheduleFrame.bounds,this.scheduleFrame.order);this._lightOpenStairs()}_buildRoomSchedule(bounds,order){this.scheduleFrame={bounds:bounds.clone(),order};const counts=Math.max(1,order.length);const spanX=Math.max(1,bounds.max.x-bounds.min.x),spanZ=Math.max(1,bounds.max.z-bounds.min.z);const w=Math.min(256,Math.ceil(spanX/.25));const rows=Math.min(Math.floor(4096/counts),Math.ceil(spanZ/.25));const data=new Uint8Array(w*rows*counts*4);const hash=text=>{let seed=2166136261;for(let i=0;i<text.length;i++)seed=Math.imul(seed^text.charCodeAt(i),16777619);seed^=seed>>>15;seed=Math.imul(seed,2246822519);seed^=seed>>>13;return(seed>>>0)/4294967296};const tinted=(kelvin,gain)=>{const t=(kelvin-3e3)/1e3;return[(1-.06*t)*gain,gain,(1+.2*t)*gain,1]};const byId=new Map((this.rooms||[]).map(room=>[room.id,room]));const styleOf=(room,depth=0)=>{const use=String(room.use??"").toLowerCase(),label=String(room.label??"");const fraction=hotelDraws[room.id]??hash(String(room.id));const guest=use==="hotel-room"||!use&&/^ROOM$/i.test(label)&&/^F[45]$/.test(room.level);if(guest){if(fraction>occupiedThrough)return[.012,.014,.02,0];const lit=fraction/occupiedThrough;return tinted(2600+700*fraction,.59+.5*lit)}if(use==="toilet"&&depth===0){const parent=(room.neighbours||[]).map(n=>byId.get(n.id)).find(n=>n?.use==="hotel-room");if(parent)return styleOf(parent,1).map((value,i)=>i<3?value*.7:value)}if(use==="shaft"||/^(?:parking|ramp)$/.test(use))return[.3,.3,.3,1];if(/^(?:ots|ledge|canopy|lawn|pool|roof|steps)$/.test(use)||/OTS|CUTOUT|LAWN|POOL|POND|PORCH/i.test(label))return[.5,.5,.5,1];if(/^(?:corridor|lift|stair|lobby|services|escalator)$/.test(use)||/CORRIDOR|LIFT|LOBBY|SERVICE|PASSAGE/i.test(label)){return tinted(3400,.8)}if(use==="cinema")return tinted(2900,.4);if(use==="shop")return tinted(2780+220*hash(room.id+"k"),(room.level==="GF"?1.3:1)+.45*fraction);return tinted(2750+250*fraction,(room.level==="GF"?1.35:1.08)+.25*fraction)};const levelIndex=new Map(order.map(({id},i)=>[id,i]));const cellX=spanX/w,cellZ=spanZ/rows;const write=(level,x,z,style,random)=>{const offset=((level*rows+z)*w+x)*4;data[offset]=Math.min(255,Math.round(style[0]*127.5));data[offset+1]=Math.min(255,Math.round(style[1]*127.5));data[offset+2]=Math.min(255,Math.round(style[2]*127.5));data[offset+3]=(style[3]?128:0)+Math.floor(random*127)};for(let i=0;i<data.length;i+=4){data[i]=data[i+1]=data[i+2]=140;data[i+3]=190}const mezz=levelIndex.get("MZ");this.mezzanine.value=mezz>0&&order[mezz-1].id==="GF"&&this.rooms.some(room=>room.level==="MZ"&&room.polygon?.length)?mezz:-1;if(this.mezzanine.value>=0){for(let i=mezz*w*rows;i<(mezz+1)*w*rows;++i)data[4*i+3]=255}const pinned=new Map;const sorted=[...this.rooms||[]].sort((a,b)=>(b.area??0)-(a.area??0));for(const room of sorted){const level=levelIndex.get(room.level);if(level===void 0)continue;if(!room.polygon){if(!pinned.has(level))pinned.set(level,[]);pinned.get(level).push(room);continue}const style=styleOf(room),polygon=room.polygon,random=hash(room.id+"c");let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;for(const[x,z]of polygon){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)}const margin=.2;const x0=Math.max(0,Math.floor((minX-margin-bounds.min.x)/cellX)),x1=Math.min(w-1,Math.floor((maxX+margin-bounds.min.x)/cellX));const z0=Math.max(0,Math.floor((minZ-margin-bounds.min.z)/cellZ)),z1=Math.min(rows-1,Math.floor((maxZ+margin-bounds.min.z)/cellZ));for(let z=z0;z<=z1;z++){const pz=Math.min(maxZ-.01,Math.max(minZ+.01,bounds.min.z+(z+.5)*cellZ));for(let x=x0;x<=x1;x++){const px=Math.min(maxX-.01,Math.max(minX+.01,bounds.min.x+(x+.5)*cellX));if(inside(polygon,px,pz))write(level,x,z,style,random)}}}for(const[level,rooms]of pinned){const styles=rooms.map(room=>styleOf(room)),randoms=rooms.map(room=>hash(room.id+"c"));for(let z=0;z<rows;z++){const pz=bounds.min.z+(z+.5)*cellZ;for(let x=0;x<w;x++){const px=bounds.min.x+(x+.5)*cellX;let best=0,nearest=Infinity;for(let i=0;i<rooms.length;i++){const point=rooms[i].labelPoint??rooms[i].centroid;const distance=(point[0]-px)**2+(point[1]-pz)**2;if(distance<nearest){nearest=distance;best=i}}if(nearest<36)write(level,x,z,styles[best],randoms[best])}}}const map=new THREE.DataTexture(data,w,rows*counts,THREE.RGBAFormat,THREE.UnsignedByteType);map.minFilter=map.magFilter=THREE.NearestFilter;map.generateMipmaps=false;map.needsUpdate=true;this.roomSchedule.value?.dispose();this.roomSchedule.value=map}_finishBase(m){m.userData.finishBase??={color:m.color.clone(),roughness:m.roughness,metalness:m.metalness};return m.userData.finishBase}setFacade(option){const u=this.facadeUniforms;const target=linear(option.color);u.facadeTint.value.set(target.r/SANDSTONE.r,target.g/SANDSTONE.g,target.b/SANDSTONE.b);if(option.id==="sandstone-beige")u.facadeTint.value.set(1,1,1);u.facadeFlat.value=option.flat??0;u.facadeModule.value.fromArray(option.module??[1.2,.6]);u.facadeJoint.value=option.joint??.002;u.facadeJointShade.value=option.jointShade??.4;u.facadeStripes.value=option.stripes??0;for(const[key,m]of this.materials){if(!key.startsWith("stone_beige|facade|"))continue;const base=this._finishBase(m);m.roughness=base.roughness*option.roughness/.72;m.metalness=option.metalness??0}}setFrame(option){const current=option.id==="champagne";const mean=TEXTURE_MEAN.metal_bronze;const target=linear(option.color);for(const[key,m]of this.materials){const[name,variant]=key.split("|");if(name!=="metal_bronze"||!["","soffit"].includes(variant))continue;const base=this._finishBase(m);if(current){m.color.copy(base.color);m.roughness=base.roughness;m.metalness=base.metalness}else{m.color.setRGB(target.r/mean[0],target.g/mean[1],target.b/mean[2]);m.roughness=option.roughness/.324;m.metalness=option.metalness}}}setInteriorScheme(option,extra=[]){const reference=FINISHES.interior[0];const interiorVariants=new Set(["interior","interior_soffit","door_hardware","bath","dining_floor"]);const targets=[];for(const[key,m]of this.materials){const[name,variant]=key.split("|");if(interiorVariants.has(variant))targets.push([name,m])}for(const m of extra)targets.push([m.name||"",m]);for(const[name,m]of targets){const role=INTERIOR_ROLES.find(([pattern])=>pattern.test(name))?.[1];if(!role||!m.color)continue;const base=this._finishBase(m);const from=linear(reference[role]),to=linear(option[role]);m.color.setRGB(base.color.r*to.r/from.r,base.color.g*to.g/from.g,base.color.b*to.b/from.b);if(role==="stone")m.roughness=base.roughness*option.stoneRoughness/reference.stoneRoughness;if(role==="metal")m.roughness=base.roughness*option.metalRoughness/reference.metalRoughness}}_textureName(set,kind){const name=`${set}_${kind}`;return this.manifest.aliases?.[name]??name}async init(onProgress,materialNames=SPEC_MATERIALS,usePreviews=false){if(!this.manifest.ktx2){const r=await fetch(this.base+"tex/manifest.json");if(!r.ok)throw new Error(`Texture manifest HTTP ${r.status}`);this.manifest=await r.json()}const jobs=new Map;for(const s of textureSets(materialNames)){for(const kind of s==="water_pool"?["nor"]:["diff","nor","rough"]){const name=this._textureName(s,kind);if(!this.textures.has(name))jobs.set(name,kind)}}let done=0;const packed=new Set(this.manifest.ktx2);const previews=new Set(usePreviews?this.manifest.ktx2Previews:[]);const decoder=[...jobs.keys()].some(name=>packed.has(name))?await ktx2Loader(this.renderer):null;{await Promise.all([...jobs].map(async([name,kind])=>{const compressed=packed.has(name);const extension=previews.has(name)?"preview.ktx2":compressed?"ktx2":"jpg";const url=`${this.base}tex/${name}.${extension}`;const tex=await(compressed?decoder:this.loader).loadAsync(url);if(this.disposed){tex.dispose();return}if(previews.has(name))this.previewTextures.set(name,new Set);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=this.aniso;tex.colorSpace=kind==="diff"?THREE.SRGBColorSpace:THREE.NoColorSpace;if(kind==="rough"&&!compressed){tex.format=THREE.RedFormat;tex.unpackAlignment=1}tex.name=name;this.textures.set(name,tex);onProgress?.(++done,jobs.size)}))}}async upgradePreviews(){if(this.disposed||!this.previewTextures.size)return;const decoder=await ktx2Loader(this.renderer);if(this.disposed)return;{for(const[name,clones]of this.previewTextures){if(this.disposed)return;const full=await decoder.loadAsync(`${this.base}tex/${name}.ktx2`);if(this.disposed){full.dispose();return}const prior=this.textures.get(name);full.wrapS=prior.wrapS;full.wrapT=prior.wrapT;full.anisotropy=prior.anisotropy;full.colorSpace=prior.colorSpace;full.name=prior.name;for(const texture of clones){texture.dispose();texture.source=full.source;texture.mipmaps=full.mipmaps;texture.format=full.format;texture.type=full.type;texture.needsUpdate=true}this.textures.set(name,full);prior.dispose();this.previewTextures.delete(name)}}}_tex(set,kind,size){const name=this._textureName(set,kind);const t=this.textures.get(name);if(!t)return null;const c=t.clone();c.repeat.set(1/size,1/size);this.previewTextures.get(name)?.add(c);c.needsUpdate=true;return c}_size(set){return this.manifest[set]?.size||2}_build(name,fallback){let m;if(name==="glass_clear"){m=new THREE.MeshPhysicalMaterial({name,color:new THREE.Color(.94,.97,.95),metalness:0,roughness:.03,transmission:1,ior:1.52,thickness:.012,specularIntensity:.72,attenuationColor:new THREE.Color(.86,.96,.93),attenuationDistance:.4})}else if(name==="glass_tinted"||name==="glass_frosted"||name==="car_glass"){m=new THREE.MeshPhysicalMaterial({name,color:new THREE.Color(.86,.92,.88),metalness:0,roughness:.045,transmission:1,ior:1.52,thickness:.012,specularIntensity:.75});if(name==="glass_frosted"){m.color.setRGB(.88,.94,.91);m.roughness=.34;m.thickness=.02}else if(name==="car_glass"){m.color.setRGB(.37,.43,.41);m.roughness=.07}}else if(name==="water_pool"||name==="water_pond"){const size=this._size("water_pool");const n1=this._tex("water_pool","nor",size);const n2=this._tex("water_pool","nor",size*.63);m=new THREE.MeshPhysicalMaterial({name,color:new THREE.Color(.75,.93,.95),metalness:0,roughness:.02,transmission:1,ior:1.333,thickness:1.4,attenuationColor:new THREE.Color(.18,.62,.68),attenuationDistance:1.1,normalMap:n1,normalScale:new THREE.Vector2(.28,.28),clearcoat:1,clearcoatRoughness:0,clearcoatNormalMap:n2,clearcoatNormalScale:new THREE.Vector2(.22,.22),specularIntensity:1});if(name==="water_pond"){m.color.setRGB(.53,.63,.51);m.attenuationColor.setRGB(.26,.44,.3);m.roughness=.055;m.thickness=.6;m.attenuationDistance=.82}this.water.push(m)}else if(name==="car_paint"){m=new THREE.MeshPhysicalMaterial({name,color:16777215,metalness:.55,roughness:.38,clearcoat:1,clearcoatRoughness:.035})}else if(DEFS[name]){const d=DEFS[name];m=new THREE.MeshPhysicalMaterial({name,roughness:d.roughness??1,metalness:d.metalness??0});if(d.color)m.color.setRGB(...d.color);if(d.tex){const size=d.tile||this._size(d.tex);if(!d.bare)m.map=this._tex(d.tex,"diff",size);m.normalMap=this._tex(d.tex,"nor",size);m.roughnessMap=this._tex(d.tex,"rough",size);m.normalScale.setScalar(d.normalScale??1)}if(d.side!==void 0)m.side=d.side;if(name==="marble_white"){m.clearcoat=.14;m.clearcoatRoughness=.11}if(name==="epoxy_floor"){m.clearcoat=.24;m.clearcoatRoughness=.24}if(d.sheen){m.sheen=d.sheen;m.sheenColor.setRGB(.65,.59,.55)}m.userData.variation=d.variation||0;m.userData.aligned=!!d.aligned;m.userData.grass=!!d.grass}else{m=new THREE.MeshPhysicalMaterial({name,roughness:.8,metalness:0});if(fallback?.color)m.color.copy(fallback.color);if(fallback?.map)m.map=fallback.map}if(m.transmission>0&&fallback?.transmission>0&&!/^water_/.test(name)){m.transmission=fallback.transmission;m.thickness=fallback.thickness??0;m.attenuationDistance=fallback.attenuationDistance??Infinity;if(fallback.attenuationColor)m.attenuationColor.copy(fallback.attenuationColor)}m.userData.spec=name;return m}_patch(m,variant,floorY=null){const variation=m.userData.variation||0;const grass=m.userData.grass;const street=m.name==="asphalt"&&!!m.map;const aligned=m.userData.aligned;const facade=variant==="facade"&&!!m.map;const shell=variant==="plaster_shell";const roof=variant==="stair_roof";const porch=variant==="porch_slab"||roof;const outerSlab=variant==="soffit"||porch;const soffit=outerSlab||variant==="interior_soffit";const curtain=variant==="curtain";const steps=variant==="entry_steps";const entrance=variant==="entrance_canopy";const interior=(variant==="interior"||variant==="bath"||variant==="dining_floor"||steps||variant==="bedlinen"||variant==="door_hardware"||curtain||shell||soffit)&&!m.transmission;if(interior&&!shell&&!outerSlab)m.userData.roomFinish=true;const painted=["paint_warm_white","plaster_white","plaster_warm","plaster_cove_warm_white"].includes(m.name);const well=interior&&(painted||m.name==="concrete"||m.name==="stone_beige");const ceilingFinish=m.name==="plaster_ceiling_white";const marbleFloor=floorY!==null;const roughRed=m.roughnessMap?.format===THREE.RedFormat;if(!variation&&!interior&&!facade&&!marbleFloor&&!roughRed&&!entrance)return;m.onBeforeCompile=shader=>{if(porch||entrance||steps){shader.uniforms.groundReturn=this.groundReturn;shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec3 groundReturn;
        `);shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
          ${entrance?"outgoingLight += .0063 * groundReturn * max(0.0, -(transpose(mat3(viewMatrix)) * normal).y);":porch?`outgoingLight += ${roof?".062":".084"} * groundReturn * diffuseColor.rgb * vec3(1.0, .96, .85) * exposed;`:`float stepY = cameraPosition.y - (transpose(mat3(viewMatrix)) * vViewPosition).y;
                if (stepY < interiorFloors[int(max(0.0, interiorMezzanine - 1.0))] + .03)
                  outgoingLight += .42 * reflectedLight.directDiffuse * smoothstep(.0, .3, groundReturn.g);`}
          #include <opaque_fragment>
        `)}if(street){shader.uniforms.frontageTyres=this.frontageTyres;shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec4 frontageTyres[2];
        `)}if(facade){shader.vertexShader=shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            if (abs(abs(position.z) - .020) < .00002 && abs(position.x) <= .75) {
              vec3 panelCentre = (modelViewMatrix * instanceMatrix[3]).xyz;
              float halfGap = .0025 * smoothstep(8., 19., length(panelCentre));
              transformed.xy += vec2(sign(position.x), position.y > .0001 ? 1. : -1.) * halfGap;
            }
          #endif
        `);Object.assign(shader.uniforms,this.facadeUniforms);shader.uniforms.bakedIndirect=bakedIndirect;shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
          uniform vec3 facadeTint;
          uniform float facadeFlat, facadeJoint, facadeJointShade, facadeStripes;
          uniform vec2 facadeModule;
          uniform float facadeGraze, facadePanelTone, bakedIndirect;
          uniform float facadeGrazeY[4];
          uniform vec4 facadeGrazeBeam, facadeGrazeFaces;
          uniform vec3 facadeGrazeColor;
        `).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          #ifndef USE_LIGHTMAP
          if (facadeGraze > 0.0) {
            vec3 grazePoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
            mat3 grazeToWorld = transpose(mat3(viewMatrix));
            vec3 grazeNormal = normalize(grazeToWorld * normal);
            vec3 grazeFlat = normalize(grazeToWorld * nonPerturbedNormal);
            float south = smoothstep(0.6, 0.92, dot(grazeFlat.xz, facadeGrazeFaces.xy));
            float west = smoothstep(0.6, 0.92, dot(grazeFlat.xz, facadeGrazeFaces.zw));
            float lit = max(south, west);
            if (lit > 0.0) {
              vec2 outward = south > west ? facadeGrazeFaces.xy : facadeGrazeFaces.zw;
              float standoff = facadeGrazeBeam.y;
              float wash = 0.0;
              for (int i = 0; i < 4; i++) {
                float rise = grazePoint.y - facadeGrazeY[i];
                if (rise > -0.03 && rise < 9.0) {
                  float h = max(rise, 0.0);
                  float r2 = h * h + standoff * standoff;
                  // Line source: E = I cos(i) / r with cos(i) = standoff / r; the optic's lobe leans 12° to the wall.
                  float offAxis = atan(standoff, max(h, 1e-3)) - facadeGrazeBeam.z;
                  float lobe = exp(-0.5 * offAxis * offAxis / (facadeGrazeBeam.w * facadeGrazeBeam.w));
                  vec3 toSource = normalize(vec3(outward.x * standoff, -h, outward.y * standoff));
                  // The scan's relief catches the raking light: this is what makes stone read as stone at night.
                  float relief = clamp(dot(grazeNormal, toSource) / max(dot(grazeFlat, toSource), 0.05), 0.0, 2.2);
                  wash += (lobe * standoff / r2 * relief + 0.05 * exp(-h * 10.0)) * exp(-h * 0.22);
                }
              }
              // Concealed down-facing coves on the three office sills. Only the stone below
              // the sill catches this short throw. The commercial glazing stays transparent.
              float delta = (grazePoint.y < 8.9 ? 7.625 : grazePoint.y < 12.8 ? 10.975 : 15.545) - grazePoint.y;
              float profile = abs(delta - .645);
              wash += (.22 * exp(-abs(delta - .2) * 5.0) + 1.70 * exp(-profile * 18.0)) * step(0., delta);
              reflectedLight.directDiffuse += (1.0 - bakedIndirect) * facadeGraze * lit * wash * facadeGrazeBeam.x
                * facadeGrazeColor * BRDF_Lambert(material.diffuseColor);
            }
          }
          #endif
        `)}if(interior){if(m.name==="porcelain_greige"){shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>",`
            #ifdef USE_MAP
              float tone = dot(texture2D(map, vMapUv).rgb, vec3(.2126, .7152, .0722));
              diffuseColor.rgb *= mix(.945, 1.055, tone);
            #endif
          `).replace("#include <roughnessmap_fragment>",`
            float roughnessFactor = roughness;
          `)}if(m.name==="epoxy_floor"){shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float scanTone = dot(diffuseColor.rgb, vec3(.2126, .7152, .0722));
            diffuseColor.rgb = vec3(.32, .31, .295) * mix(.84, 1.16, clamp(scanTone, 0.0, 1.0));
          `)}if(ceilingFinish){shader.uniforms.coveRuns=this.coveRuns;shader.uniforms.coveCount=this.coveCount;shader.uniforms.coveY=this.coveY}if(porch)shader.uniforms.porchBounds=roof?this.stairRoofBounds:this.porchBounds;if(variant==="dining_floor"){shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
            #ifndef USE_LIGHTMAP
              outgoingLight *= 1.0 - .41 * pow2(1.0 - groundContact);
            #endif
            #include <opaque_fragment>
          `)}if(well){shader.uniforms.wellMin=this.wellMin;shader.uniforms.wellMax=this.wellMax;shader.fragmentShader=shader.fragmentShader.replace("#include <common>","#include <common>\nuniform vec3 wellMin, wellMax;").replace("#include <opaque_fragment>",`
              if (interiorAdaptation > .0 && roomScheduleMix > .0) {
                vec3 axis = transpose(mat3(viewMatrix)) * nonPerturbedNormal;
                vec3 p = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition + .48 * axis;
                vec3 edge = min(p - wellMin, wellMax - p);
                float wall = smoothstep(-.38, .12, min(edge.x, edge.z));
                float height = smoothstep(.0, .52, edge.y);
                vec3 returnLight = mix(vec3(.148, .168, .193), vec3(.31, .245, .164), max(.0, -axis.y));
                outgoingLight *= mix(vec3(1.), returnLight, wall * height * roomScheduleMix);
              }
              #include <opaque_fragment>
            `)}shader.uniforms.interiorAmbient=this.interiorLight;shader.uniforms.interiorAdaptation=this.interiorAdaptation;shader.uniforms.interiorCameraFloor=this.interiorCameraFloor;shader.uniforms.interiorMezzanine=this.mezzanine;shader.uniforms.interiorDaylight=this.interiorDaylight;shader.uniforms.interiorProbe=this.probeMap;shader.uniforms.interiorContact=this.contactMap;shader.uniforms.interiorBounds=this.probeBounds;shader.uniforms.interiorFloors=this.probeFloors;shader.uniforms.interiorFloorCount=this.probeFloorCount;shader.uniforms.roomSchedule=this.roomSchedule;shader.uniforms.roomScheduleMix=this.roomScheduleMix;shader.uniforms.roomGain=this.roomGain;if(!facade)shader.uniforms.bakedIndirect=bakedIndirect;shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
          ${ceilingFinish?"uniform vec4 coveRuns[28]; uniform int coveCount; uniform float coveY;":""}
          ${porch?"uniform vec4 porchBounds;":""}
          uniform float interiorAmbient;
          uniform float interiorAdaptation;
          uniform float interiorCameraFloor;
          uniform float interiorMezzanine;
          uniform float interiorDaylight;
          uniform sampler2D interiorProbe;
          uniform sampler2D interiorContact;
          uniform vec4 interiorBounds;
          uniform float interiorFloors[16];
          uniform float interiorFloorCount;
          uniform sampler2D roomSchedule;
          uniform float roomScheduleMix, roomGain;
          ${facade?"":"uniform float bakedIndirect;"}
        `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          #ifndef USE_LIGHTMAP
          float groundContact = 1.0;
          if (${outerSlab?"soffitFinish":shell?"interiorAdaptation":"interiorAmbient"} > 0.0) {
            vec3 world = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
            float floorIndex = 0.0;
            for (int i = 1; i < 16; i++) {
              if (world.y + 0.035 >= interiorFloors[i]) floorIndex = float(i);
            }
            vec2 planUV = clamp((world.xz - interiorBounds.xy) * interiorBounds.zw, 0.012, 0.988);
            // A wall visible through a tall shopfront belongs to GF on both
            // sides of the mezzanine datum unless a drawn mezzanine occupies it.
            float above = floorIndex + 1.0;
            if (interiorMezzanine > 0.0 && (floorIndex == interiorMezzanine || above == interiorMezzanine)) {
              vec2 mzUV = vec2(planUV.x, (interiorMezzanine + planUV.y) / interiorFloorCount);
              if (texture2D(roomSchedule, mzUV).a > .9981) {
                floorIndex = interiorMezzanine - 1.0;
                above = interiorMezzanine + 1.0;
              }
            }
            vec4 probe = texture2D(interiorProbe, vec2(planUV.x, (floorIndex + planUV.y) / interiorFloorCount));
            float up = (transpose(mat3(viewMatrix)) * nonPerturbedNormal).y;
            float height = world.y - interiorFloors[int(floorIndex)];
            float ceiling = interiorFloors[min(int(above), 15)] - interiorFloors[int(floorIndex)];
            float bounceHeight = height;
            // The reception's double-height wall and ceiling are above the mezzanine datum.
            // Continue the lower light on these surfaces, including its vertical falloff.
            if (interiorCameraFloor >= 0.0 && interiorCameraFloor + 1.0 == floorIndex && up < 0.65) {
              vec4 fromRoom = texture2D(interiorProbe, vec2(planUV.x, (interiorCameraFloor + planUV.y) / interiorFloorCount));
              float continuity = (1.0 - smoothstep(3.7, 4.5, world.y - cameraPosition.y))
                * (1.0 - smoothstep(8.0, 12.0, distance(world.xz, cameraPosition.xz)))
                * (1.0 - smoothstep(0.15, 0.65, up));
              float roomHeight = world.y - interiorFloors[int(interiorCameraFloor)];
              bounceHeight = mix(height, roomHeight, continuity);
              ceiling = mix(ceiling, roomHeight - height, continuity);
              probe = mix(probe, fromRoom, continuity);
            }
            float reflected = dot(probe.rgb, vec3(0.2126, 0.7152, 0.0722));
            if (abs(height) < 0.23 && up > 0.65) {
              float occlusion = texture2D(interiorContact, vec2(planUV.x, (floorIndex + planUV.y) / interiorFloorCount)).r;
              groundContact -= (1.0 - smoothstep(0.075, 0.23, abs(height))) * occlusion;
            }
            float vertical = 1.0 - abs(up);
            float wash = vertical * exp(-2.5 * abs(bounceHeight - (min(ceiling, 3.55) - 0.32)));
            float cove = probe.a * (1.42 * max(-up, 0.0) + 1.38 * wash);
            ${ceilingFinish?`
            if (up < -.9 && coveCount > 0 && abs(world.y - coveY) < .08) {
              float d2 = 100.0;
              for (int i = 0; i < 28; ++i) {
                if (i >= coveCount) break;
                vec4 run = coveRuns[i];
                vec2 delta = max(abs(world.xz - run.xy) - run.zw, vec2(0.0));
                d2 = min(d2, dot(delta, delta));
              }
              // Integrated strip illuminance falls rapidly over the first
              // 10 cm, then indirect return reaches across the tray.
              float height2 = max(.0025, pow2(world.y - coveY));
              cove += 14.4 * pow(height2 / (height2 + d2), 1.03) + .85 * exp(-d2 / .138);
            }`:""}
            // Keep higher-angle return on tables and floor, and leave the ceiling to its own coves.
            float bounce = mix(0.30, 1.0, clamp(0.5 + up * 0.5, 0.0, 1.0));
            bounce *= 1.0 - vertical * 0.22 * exp(-max(bounceHeight, 0.0) * 1.35);
            vec3 adapted = vec3(0.016, 0.015, 0.014) + bounce
              * mix(vec3(reflected), probe.rgb, mix(0.66, 0.93, roomScheduleMix)) * mix(0.92, 0.82, roomScheduleMix)
              + cove * vec3(1.09, 0.655, 0.292);
            ${m.name==="porcelain_greige"?`
            // Broad ceiling return on the windowless bathroom walls.
            // Limit the bounce below the vanity and towards the floor.
            adapted += vec3(.565, .368, .237) * smoothstep(.28, 2.42, height) *
              mix(.77, .795, roomScheduleMix);`:""}
            // A narrow opaque back wall under the hotel window faces the
            // room. The probe texture extends outdoors at the glazing line.
            ${shell?`
            if (abs(floorIndex - interiorCameraFloor) < .2 && vertical > .95 && height < .6) {
              vec2 inward = (transpose(mat3(viewMatrix)) * nonPerturbedNormal).xz;
              vec2 p = clamp(planUV + inward * 1.85 * interiorBounds.zw, .01, .99);
              vec3 spill = texture2D(interiorProbe, vec2(p.x, (floorIndex + p.y) / interiorFloorCount)).rgb;
              adapted += (.096 + .453 * spill) * vec3(1.0, .765, .49) * (1.0 - smoothstep(.45, .60, height));
            }`:""}
            if (interiorFloors[int(floorIndex)] < -0.5) {
              // The strip lights face down. Their housings shield the soffit,
              // which gets mostly diffuse return from the concrete below.
              adapted = probe.rgb * mix(.068, .77, smoothstep(-.92, .66, up))
                + vec3(1.0, .88, .73) * (.012 + .09 * probe.a * max(-up, 0.0));
              if (vertical > .45) {
                // A column receives the fixtures on its facing side only.
                // Compare the forward spill with the return from the floor.
                vec2 toward = (transpose(mat3(viewMatrix)) * nonPerturbedNormal).xz;
                vec2 forward = clamp(planUV + toward * 1.65 * interiorBounds.zw, .012, .988);
                vec4 side = texture2D(interiorProbe, vec2(forward.x, (floorIndex + forward.y) / interiorFloorCount));
                float edge = min(height, ceiling - height);
                float reveal = .56 + .44 * smoothstep(.0, .56, edge);
                adapted = reveal * mix(probe.rgb * .085, side.rgb * (.58 + 1.7 * side.a),
                  .46 + .36 * smoothstep(.45, 2.2, height));
              }
              ${m.name==="epoxy_floor"?`
              if (up > .85 && abs(height) < .08 && cameraPosition.y > world.y + .15) {
                // Intersect the reflected eye ray with the batten plane. The
                // atlas stores actual luminaire footprints with a soft edge.
                vec3 ray = world - cameraPosition;
                vec2 reflectedXZ = world.xz + ray.xz * ((ceiling - .21) / -ray.y);
                vec2 uv = (reflectedXZ - interiorBounds.xy) * interiorBounds.zw;
                float grazing = 1.0 + ray.y / max(.01, length(ray));
                vec2 footprint = (reflectedXZ - world.xz) * interiorBounds.zw * (.09 + .11 * grazing);
                float strip = 0.0;
                for (int tap = -3; tap <= 3; tap++) {
                  vec2 at = uv + float(tap) * footprint;
                  if (all(greaterThan(at, vec2(.01))) && all(lessThan(at, vec2(.99)))) {
                    float weight = (4.0 - abs(float(tap))) * .0625;
                    strip += texture2D(interiorProbe, vec2(at.x, (floorIndex + at.y) / interiorFloorCount)).a * weight;
                  }
                }
                adapted += vec3(1.0, .94, .83) * strip * (.27 + 1.85 * grazing);
              }`:""}
            }
            ${painted?"adapted *= vec3(1.12, 1.07, 0.96);":""}
            // Seen from outside at night each room follows its own schedule: lights off in some guest rooms, warmer
            // or brighter in others. From inside the room you stand in is simply lit.
            vec4 scheduled = texture2D(roomSchedule, vec2(clamp((world.x - interiorBounds.x) * interiorBounds.z, 0.002, 0.998),
              (floorIndex + clamp((world.z - interiorBounds.y) * interiorBounds.w, 0.002, 0.998)) / interiorFloorCount));
            vec3 roomLight = mix(vec3(1.0), scheduled.rgb * 2.0 * roomGain, roomScheduleMix * (1.0 - interiorAdaptation));
            vec3 exterior = (vec3(0.042, 0.032, 0.020) + probe.rgb + cove * vec3(1.0, 0.70, 0.37)) * roomLight;
            // Retail stays open during the day. Preserve the ground-floor
            // display lighting behind both levels of the double-height glass.
            if (floorIndex == interiorMezzanine || floorIndex + 1.0 == interiorMezzanine) {
              exterior *= mix(1.03, 2.35, roomScheduleMix) * mix(vec3(1.0), vec3(1.14, .88, .69), roomScheduleMix);
            } else if (floorIndex > interiorMezzanine && floorIndex <= interiorMezzanine + 3.0) {
              exterior *= mix(1.0, 4.35, roomScheduleMix);
            } else {
              exterior *= mix(1.0, 2.40, roomScheduleMix);
            }
            exterior *= mix(vec3(1.0), vec3(1.25, .99, .74), roomScheduleMix);
            totalEmissiveRadiance += (1.0 - bakedIndirect) * groundContact * interiorAmbient * diffuseColor.rgb
              * mix(exterior, adapted, interiorAdaptation);
          }
          #endif`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
          float availableSky = interiorDaylight;
          ${porch?`
          // Only downward faces over the plan's exterior porch or open
          // stair return receive this daylight. The banquet roof stays dark.
          vec3 canopyPoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
          vec2 edge = min(canopyPoint.xz - porchBounds.xy, porchBounds.zw - canopyPoint.xz);
          float exposed = smoothstep(-.29, .31, min(edge.x, edge.y)) * smoothstep(.8, .95, -soffitNormal.y);
          availableSky = mix(availableSky, ${roof?"mix(.78, availableSky, roomScheduleMix)":"mix(.81, .24, roomScheduleMix)"}, exposed);`:""}
          #ifndef USE_LIGHTMAP
          reflectedLight.indirectDiffuse *= mix(mix(availableSky, mix(0.33, 0.14, roomScheduleMix), interiorAdaptation), 1.0, bakedIndirect);
          float contact = (1.0 - groundContact) * (1.0 - bakedIndirect);
          reflectedLight.indirectDiffuse *= 1.0 - contact;
          reflectedLight.directDiffuse *= 1.0 - 0.77 * contact;
          reflectedLight.directSpecular *= 1.0 - 0.50 * contact;
          #endif
          reflectedLight.indirectSpecular *= mix(availableSky, mix(0.52, 0.35, roomScheduleMix), interiorAdaptation);
        `);if(soffit){shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
            if (interiorCameraFloor >= 0.0 && interiorFloors[int(max(0.0, interiorCameraFloor))] < -.5) {
              // The ceiling and a parked vehicle also mask the reflected sky,
              // including the clear coat added after the diffuse light loop.
              outgoingLight *= 1.0 - .69 * soffitFinish;
              #ifndef USE_LIGHTMAP
              outgoingLight *= mix(.14, 1.0, groundContact);
              #endif
            }
            #include <opaque_fragment>
          `)}}if(curtain){shader.fragmentShader=shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          {
            vec3 clothPoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
            float clothFloor = 0.0;
            for (int i = 1; i < 16; i++) {
              if (clothPoint.y + 0.035 >= interiorFloors[i]) clothFloor = float(i);
            }
            float clothPick = fract(texture2D(roomSchedule, vec2(clamp((clothPoint.x - interiorBounds.x) * interiorBounds.z, 0.002, 0.998),
              (clothFloor + clamp((clothPoint.z - interiorBounds.y) * interiorBounds.w, 0.002, 0.998)) / interiorFloorCount)).a * 2.0);
            vec3 cloth = clothPick < 0.24 ? vec3(0.30, 0.255, 0.205) : clothPick < 0.46 ? vec3(0.33, 0.31, 0.285)
              : clothPick < 0.66 ? vec3(0.47, 0.405, 0.31) : clothPick < 0.82 ? vec3(0.205, 0.225, 0.26) : vec3(0.56, 0.52, 0.44);
            float clothWeave = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)) / max(clothMean, 1e-3);
            diffuseColor.rgb = cloth * clamp(clothWeave, 0.55, 1.6);
          }
        `).replace("#include <common>",`#include <common>
          const float clothMean = ${(Math.max(.05,.2126*m.color.r+.7152*m.color.g+.0722*m.color.b)*(m.map?.046:1)).toFixed(4)};
        `)}if(soffit){shader.fragmentShader=shader.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          vec3 soffitNormal = transpose(mat3(viewMatrix)) * nonPerturbedNormal;
          float soffitFinish = interiorAdaptation * step(cameraPosition.y + 0.025,
            cameraPosition.y - (transpose(mat3(viewMatrix)) * vViewPosition).y) * step(0.88, -soffitNormal.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.82, 0.815, 0.802), soffitFinish);
          normal = normalize(mix(normal, nonPerturbedNormal, soffitFinish));
          roughnessFactor = mix(roughnessFactor, 0.84, soffitFinish);
        `)}if(variation>0&&m.map){shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
            float v3dHash( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
            float v3dNoise( vec2 p ) {
              vec2 i = floor( p ); vec2 f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
              return mix( mix( v3dHash( i ), v3dHash( i + vec2( 1, 0 ) ), f.x ),
                          mix( v3dHash( i + vec2( 0, 1 ) ), v3dHash( i + vec2( 1, 1 ) ), f.x ), f.y );
            }`).replace("#include <map_fragment>",`#ifdef USE_MAP
              // Anti-tiling. Loose scans (plaster, asphalt, soil) blend a rotated second tap by low-frequency noise;
              // jointed or grained scans keep their axes; façade stone is cut panel by panel from different parts of
              // the slab, the way cladding is, so no two panels repeat.
              vec2 v3dUv = vMapUv;
              float v3dN = v3dNoise( v3dUv * 0.9 ) * 0.65 + v3dNoise( v3dUv * 2.7 ) * 0.35;
              ${facade?`vec2 v3dPanel = floor( vMapUv * ${this._size("stone_beige").toFixed(3)} / facadeModule + 0.5 );
              vec3 v3dCut = vec3( v3dHash( v3dPanel + 17.3 ), v3dHash( v3dPanel.yx + 4.1 ), v3dHash( v3dPanel * 1.7 + 9.2 ) );
              vec4 sampledDiffuseColor = textureGrad( map, v3dUv + v3dCut.xy, dFdx( v3dUv ), dFdy( v3dUv ) );
              sampledDiffuseColor.rgb *= ( 1.0 + ( v3dCut.z - 0.5 ) * 2.0 * facadePanelTone )
                * mix( vec3( 1.02, 1.0, 0.97 ), vec3( 0.985, 1.0, 1.025 ), v3dCut.x );`:aligned?`vec4 sampledDiffuseColor = texture2D( map, v3dUv );`:`vec2 v3dUv2 = mat2( 0.8, -0.6, 0.6, 0.8 ) * v3dUv * 0.83 + vec2( 0.37, 0.71 );
              vec4 v3dA = texture2D( map, v3dUv );
              vec4 v3dB = texture2D( map, v3dUv2 );
              vec4 sampledDiffuseColor = mix( v3dA, v3dB, smoothstep( 0.35, 0.65, v3dN ) );`}
              float v3dM = v3dNoise( v3dUv * 0.21 + 3.1 ) * 0.6 + v3dNoise( v3dUv * 0.067 + 7.7 ) * 0.4;
              sampledDiffuseColor.rgb *= 1.0 + ( v3dM - 0.5 ) * ${(variation*2).toFixed(3)};
              ${street?`// The podium ramps and roof share this asphalt. Limit lane wear to the street.
              vec3 roadPoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
              float polish = 0.0;
              float crossRoad = dot(roadPoint.xz, vec2(0.14995376, 0.98869301)) - 6.25;
              if (abs(roadPoint.y + 0.118) < 0.02 && abs(crossRoad) < 3.76) {
                float grain = v3dNoise(roadPoint.xz * 17.0) + v3dNoise(roadPoint.xz * 4.5) - 1.0;
                sampledDiffuseColor.rgb *= (.79 + .33 * grain) * vec3(1.03, 1.0, .94);
                float radius = abs(crossRoad + 0.30 * (v3dN - 0.5));
                float track = abs(abs(radius - 1.875) - 0.8);
                polish = 0.27 * (1.0 - smoothstep(0.03, 0.57, track));
                sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, vec3(0.016,0.015,0.014), polish);
                sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, vec3(0.205,0.165,0.111),
                  0.43 * smoothstep(2.77, 3.68, radius)) * vec3(1.08,1.0,0.89);
                // Occlusion under the chassis and at each tyre. Both cars
                // are parallel to the frontage, so one road basis suffices.
                for (int i = 0; i < 2; i++) {
                  vec4 axles = frontageTyres[i];
                  if (axles.z <= .0) continue;
                  vec2 delta = roadPoint.xz - axles.xy;
                  vec2 local = abs(vec2(dot(delta, vec2(.98869301, -.14995376)),
                                         dot(delta, vec2(.14995376, .98869301))));
                  vec2 outside = max(local - axles.zw + vec2(-.08, .18), vec2(.0));
                  float shade = exp(-dot(outside, outside) * 4.8);
                  vec2 foot = (local - axles.zw) / vec2(.22, .15);
                  sampledDiffuseColor.rgb *= (1.0 - .88 * shade) * (1.0 - .88 * exp(-dot(foot, foot)));
                }
              }`:""}
              ${grass?`// December lawn: dusty olive, mottled, with dry straw patches where the turf has thinned.
              float v3dDry = smoothstep( 0.52, 0.80, v3dNoise( v3dUv * 0.16 + 1.3 ) * 0.62 + v3dNoise( v3dUv * 0.55 + 5.1 ) * 0.38 );
              float v3dLuma = dot( sampledDiffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
              vec3 v3dTurf = v3dLuma * mix( vec3( 0.975, 1.07, 0.39 ), vec3( 0.90, 1.08, 0.47 ), v3dNoise( v3dUv * 0.37 + 2.9 ) );
              vec3 v3dStraw = v3dLuma * vec3( 1.155, 1.01, 0.467 ) * 1.18;
              sampledDiffuseColor.rgb = mix( mix( sampledDiffuseColor.rgb, v3dTurf, 0.82 ), v3dStraw, v3dDry * 0.72 ) * 0.60;`:""}
              ${facade?`vec2 metres = vMapUv * ${this._size("stone_beige").toFixed(3)};
              sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, vec3(0.616, 0.499, 0.328), facadeFlat) * facadeTint * vec3(1.28, 1.07, .89);
              vec2 module = facadeModule;
              vec2 edge = abs(fract(metres / module + 0.5) - 0.5) * module;
              vec2 aa = fwidth(metres) * 0.7;
              vec2 solid = smoothstep(vec2(facadeJoint * 0.6), vec2(facadeJoint * 1.25) + aa, edge);
              vec2 coverage = clamp(vec2(facadeJoint * 2.0) / max(vec2(facadeJoint * 2.0), aa), 0.0, 1.0);
              float seam = max((1.0 - solid.x) * coverage.x, (1.0 - solid.y) * coverage.y);
              sampledDiffuseColor.rgb *= mix(1.0, facadeJointShade, seam);
              if (facadeStripes > 0.5) {
                // Terracotta baguettes: 50 mm fins at 200 mm centres over a shadowed recess.
                float pitch = metres.x / 0.2;
                float fw = fwidth(pitch);
                float u = fract(pitch);
                float fin = smoothstep(0.0, fw + 0.015, u) * (1.0 - smoothstep(0.25 - fw - 0.015, 0.25, u));
                float recess = 0.46 + 0.22 * smoothstep(0.25, 1.0, u);
                float shade = mix(recess, 1.10, fin);
                sampledDiffuseColor.rgb *= mix(shade, 0.66, smoothstep(0.35, 0.8, fw));
              }`:""}
              diffuseColor *= sampledDiffuseColor;
            #endif`);if(street)shader.fragmentShader=shader.fragmentShader.replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\n#ifdef USE_MAP\nroughnessFactor = max(0.32, roughnessFactor - 0.48 * polish);\n#endif")}if(roughRed)shader.fragmentShader=shader.fragmentShader.replace("#include <roughnessmap_fragment>",THREE.ShaderChunk.roughnessmap_fragment.replace("texelRoughness.g","texelRoughness.r"));if(marbleFloor){shader.uniforms.marbleFloorY=new THREE.Uniform(floorY);shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
          uniform float marbleFloorY;
        `).replace("#include <map_fragment>",`#include <map_fragment>
          vec3 marblePoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
          vec3 marbleFace = normalize(cross(dFdx(marblePoint), dFdy(marblePoint)));
          vec2 module = vec2(1.2, 0.6);
          vec2 edge = abs(fract(marblePoint.xz / module + 0.5) - 0.5) * module;
          vec2 halfPixel = max(vec2(0.0001), 0.5 * fwidth(marblePoint.xz));
          vec2 width = clamp(0.001 + halfPixel - edge, vec2(0.0), 2.0 * halfPixel)
            - clamp(-0.001 + halfPixel - edge, vec2(0.0), 2.0 * halfPixel);
          vec2 coverage = width / (2.0 * halfPixel);
          if (abs(marblePoint.y - marbleFloorY) < 0.025 && abs(marbleFace.y) > 0.95) {
            diffuseColor.rgb *= mix(1.0, 0.54, max(coverage.x, coverage.y));
          }
        `)}};m.customProgramCacheKey=()=>`v3d|${variation}|${grass}|${aligned}|${variant}|${marbleFloor}|${ceilingFinish}|${painted}|${street}|${m.name==="epoxy_floor"}|${m.name==="porcelain_greige"}|${well}|${roughRed}`}_interiorFinish(m,variant,authored=false){m.envMapIntensity=Math.min(m.envMapIntensity??1,authored?.68:.62);if(variant==="dining_floor"){m.color.multiply(new THREE.Color(.94,1.05,1.18));m.normalScale.setScalar(.13);m.roughness=.89}else if(variant==="bath"){m.envMapIntensity=.24;if(m.name==="metal_bronze"||m.name==="metal_dark"){m.color.setRGB(.43,.55,.8);m.roughness=.39;m.envMapIntensity=.53}else if(m.name==="stone_beige"){m.color.setRGB(.68,.8,.99)}else if(m.name==="wood_walnut"){m.color.setRGB(.48,.346,.28)}else if(m.name==="stone_stair_greige"){m.color.setRGB(1.03,.81,.59)}else if(m.name==="linen_white"){m.color.setRGB(.594,.595,.591)}else if(!authored&&m.name==="ceramic_white"){m.color.setRGB(.725,.738,.726);m.roughness=.46;m.normalScale.setScalar(.16)}}else if(variant==="bedlinen"){if(authored)m.color.setRGB(1.25,1.26,1.19);else m.color.setRGB(.89,.87,.81);m.normalScale.setScalar(.12);m.sheen=.16;m.roughness=.92}else if(m.name==="wood_oak"||m.name==="fabric_velvet"){m.color.multiply(new THREE.Color(1.16,1.41,1.66))}else if(authored&&m.name==="fabric_linen.waffle"){m.color.setRGB(1.42,1.53,1.51)}else if(authored&&m.name==="walnut_warm"){m.color.setRGB(.98,.73,.55)}else if(authored&&m.name==="lift_bronze_brushed"){m.color.setRGB(.375,.311,.235);m.metalness=.78;m.roughness=.32;m.envMapIntensity=.51}else if(authored&&m.name==="fabric_linen_oatmeal"){m.color.setRGB(1.61,1.7,1.79);m.metalness=0}else if(authored&&m.name==="ph_modern_arm_chair_01_pillow"){m.metalness=0;m.roughness=.78;m.color.setRGB(1.87,2.15,2.23)}else if(authored&&m.name==="ph_dining_chair_02"){m.roughness=.64;m.color.setRGB(1.51,1.61,1.63)}else if(variant==="door_hardware"){if(m.name==="metal_bronze"){m.color.setRGB(.49,.355,.22);m.metalness=.73;m.roughness=.37}m.envMapIntensity=.85}else if(m.name==="paint_warm_white"){if(authored)m.color.setRGB(1.09,1.02,.91);m.normalScale.setScalar(.08)}else if(m.name==="plaster_white"){m.color.setRGB(1.06,1.005,.915);m.normalScale.setScalar(.12)}}get(name,fallback,variant="",carColor=null,floorY=null){const key=`${name}|${variant}|${carColor?.join(",")??""}|${floorY??""}`;if(!this.materials.has(key)){const m=this._build(name,fallback);if(variant==="entrance_canopy"){m.metalness=.74;m.color.multiply(new THREE.Color(1.63,1.54,1.36));m.envMapIntensity=1.76}if(name==="car_paint"){if(carColor)m.color.fromArray(carColor);m.vertexColors=variant==="vertex"}if(["interior","interior_soffit","bedlinen","door_hardware","curtain","bath","dining_floor"].includes(variant))this._interiorFinish(m,variant);this._patch(m,variant,floorY);this.materials.set(key,m);if(this.clipPlanes.length)this._applyClip(m)}return this.materials.get(key)}ctx(name){if(!this.context.has(name)){const m=this._build(name);this._patch(m,"context");this.context.set(name,m)}return this.context.get(name)}emitter(src,level,extras={},exterior=false){const name=src?.name||"interior_light";const namedKelvin={emissive_warm:2850,emissive_neutral:3750,emissive_cool:5e3,led_strip:3100};const parsed=Number(extras.kelvin??name.match(/(?:^|_)([2-5][0-9]{3})(?:K|_|$)/i)?.[1]);const lumens=Number(extras.lumens);let seed=0;for(const char of String(level)+name)seed=seed*31+char.charCodeAt(0)>>>0;const kelvin=Number.isFinite(parsed)?Math.max(2200,Math.min(6500,parsed)):namedKelvin[name]??2700+seed%801;const kind=String(extras.type??"");const referenceFlux=/spot|downlight/i.test(kind)?580:/lantern|pendant|opal|lamp/i.test(kind)?1050:950;const lensGain=/menu|shelf_linear/i.test(kind)?.5:/lantern|pendant|opal|lamp/i.test(kind)?.81:1;const area=kind==="banquet_opal"?.011:kind==="lantern"?.2:0;const power=Number.isFinite(lumens)&&lumens>0?Math.max(.85,Math.min(24,lensGain*6.5*lumens/referenceFlux)):Math.max(2,Math.min(24,Number(src?.emissiveIntensity??1)*7));const key=`${name}|${kelvin}|${power}|${level}|${exterior}|${area}|${!!extras.entrance}`;if(!this.emitters.has(key)){const t=Math.max(0,(kelvin-2500)/4e3);const tint=new THREE.Color(1,.46+t*.52,.17+t*.81);const mat=new THREE.MeshPhysicalMaterial({name,color:14143427,roughness:.48,emissive:tint,emissiveIntensity:0,side:THREE.DoubleSide});mat.userData.exteriorLamp=exterior;mat.userData.entrance=!!extras.entrance;mat.userData.lampPower=exterior&&kind==="wall_sconce"?5.5*power:power;if(area&&lumens>0)mat.userData.lensPower=18*lumens/(lumens+Math.PI*area*1450);mat.onBeforeCompile=shader=>{if(exterior)return;shader.uniforms.interiorBounds=this.probeBounds;shader.uniforms.interiorFloors=this.probeFloors;shader.uniforms.interiorFloorCount=this.probeFloorCount;shader.uniforms.roomSchedule=this.roomSchedule;shader.uniforms.roomScheduleMix=this.roomScheduleMix;shader.uniforms.interiorAdaptation=this.interiorAdaptation;shader.fragmentShader=shader.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D roomSchedule;
          uniform vec4 interiorBounds;
          uniform float interiorFloors[16];
          uniform float interiorFloorCount, roomScheduleMix, interiorAdaptation;
        `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          {
            vec3 lampPoint = cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition;
            float lampFloor = 0.0;
            for (int i = 1; i < 16; i++) {
              if (lampPoint.y + 0.035 >= interiorFloors[i]) lampFloor = float(i);
            }
            vec4 lampRoom = texture2D(roomSchedule, vec2(clamp((lampPoint.x - interiorBounds.x) * interiorBounds.z, 0.002, 0.998),
              (lampFloor + clamp((lampPoint.z - interiorBounds.y) * interiorBounds.w, 0.002, 0.998)) / interiorFloorCount));
            totalEmissiveRadiance *= mix(vec3(1.0), min(lampRoom.rgb * 2.0, vec3(1.6)) * step(0.5, lampRoom.a),
              roomScheduleMix * (1.0 - interiorAdaptation));
          }
        `)};mat.customProgramCacheKey=()=>exterior?"v3d-emitter-exterior":"v3d-emitter-schedule";this.emitters.set(key,mat);this._applyClip(mat)}return this.emitters.get(key)}transparentShadow(name){if(!this.shadowMaterials.has(name)){const mat=new THREE.MeshDepthMaterial({opacity:name==="glass_tinted"?.26:.08,alphaHash:true,side:THREE.DoubleSide});this.shadowMaterials.set(name,mat)}return this.shadowMaterials.get(name)}lightInterior(material,variant="interior"){if(variant!=="soffit"&&variant!=="porch_slab"&&variant!=="stair_roof")this._interiorFinish(material,variant,true);this._patch(material,variant)}setCove(room,lamps,rooms){if(room===this.coveRoom)return;this.coveRoom=room;this.coveCount.value=0;if(!room||!["hotel-room","reception","banquet"].includes(room.use))return;const runs=this.coveRuns.value;const p=new THREE.Vector3,center=new THREE.Vector3,size=new THREE.Vector3;const b=new THREE.Box3;for(const lamp of lamps){if(lamp.userData.level!==room.level||lamp.userData.category!=="interior"||lamp.isInstancedMesh||lamp.userData.mat!=="emissive_warm")continue;const{attributes:{position},index}=lamp.geometry;for(let i=0;i<(index||position).count;i+=3){b.makeEmpty();for(let j=i;j<i+3;j++){p.fromBufferAttribute(position,index?index.getX(j):j).applyMatrix4(lamp.matrixWorld);b.expandByPoint(p)}b.getSize(size);if(size.y<.003||size.y>.009||Math.min(size.x,size.z)>.004||Math.max(size.x,size.z)<.1)continue;b.getCenter(center);if(center.y-room.ffl<2.25||rooms.at(room.level,center.x,center.z)?.id!==room.id)continue;const count=this.coveCount.value;let duplicate=false;for(let n=0;n<count;n++){const run=runs[n];if(Math.abs(run.x-center.x)<.036&&Math.abs(run.y-center.z)<.036&&Math.abs(run.z-size.x*.5)<.036&&Math.abs(run.w-size.z*.5)<.036){duplicate=true;break}}if(duplicate)continue;this.coveY.value=center.y;runs[count].set(center.x,center.z,size.x*.5,size.z*.5);if(++this.coveCount.value===runs.length)return}}}buildInteriorProbes(bounds,levels,emitters,meshes=[]){this.coveRoom=null;this.coveCount.value=0;const w=100,rows=160;const order=levels.slice(0,16);const counts=Math.max(1,order.length);const h=rows*counts;const pixels=new Float32Array(w*h*4);const decode=this.probeIndices=new Map(order.map(({id},i)=>[id,i]));const spanX=Math.max(1,bounds.max.x-bounds.min.x);const spanZ=Math.max(1,bounds.max.z-bounds.min.z);this.probeBounds.value.set(bounds.min.x,bounds.min.z,1/spanX,1/spanZ);this.probeFloorCount.value=counts;this.updateProbeElevations(order.map(level=>level.elev));this._buildRoomSchedule(bounds,order);this._buildContacts(bounds,order,meshes,decode);const position=new THREE.Vector3,transform=new THREE.Matrix4;const extent=new THREE.Vector3,world=new THREE.Matrix4,box=new THREE.Box3;const metresX=spanX/w,metresZ=spanZ/rows;for(const mesh of emitters){const level=decode.get(mesh.userData.level);if(level===void 0)continue;const mat=mesh.userData.baseMaterial;const meta=mesh.userData.fixtureMeta??{};if(!mat?.emissive||meta.type==="underwater_strip")continue;const aim=fixtureAim(meta);if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();const center=mesh.geometry.boundingBox.getCenter(new THREE.Vector3);const count=mesh.isInstancedMesh?mesh.count:1;for(let instance=0;instance<count;instance++){position.copy(center);world.copy(mesh.matrixWorld);if(mesh.isInstancedMesh){mesh.getMatrixAt(instance,transform);world.multiply(transform)}position.applyMatrix4(world);box.copy(mesh.geometry.boundingBox).applyMatrix4(world).getSize(extent);const alongX=extent.x>extent.z;const length=Math.max(extent.x,extent.z);const strip=length>.85&&Math.min(extent.x,extent.z)<.15&&extent.y<.15;const height=position.y-order[level].elev;const cove=meta.distribution==="uplight"||strip&&height>2.2&&!meta.type;const rx=strip&&alongX?length*.5:0,rz=strip&&!alongX?length*.5:0;const spot=meta.distribution==="spot"||/spot|downlight/i.test(meta.type??"");const overhead=!cove&&!strip&&height>1.85&&extent.y<.32&&aim.y<-.5&&!/menu|sconce|opal|lantern/i.test(meta.type??"");if(overhead&&spot)position.addScaledVector(aim,Math.min(3.7,(height-.65)/-aim.y));const width=THREE.MathUtils.clamp((height-.55)*(spot?.22:.27),.38,1.04);const garage=/^B[12]$/.test(mesh.userData.level);const radius=garage?8:overhead?3.2*width:cove?2:2.55;const x0=Math.max(0,Math.floor((position.x-rx-radius-bounds.min.x)/metresX));const x1=Math.min(w-1,Math.ceil((position.x+rx+radius-bounds.min.x)/metresX));const z0=Math.max(0,Math.floor((position.z-rz-radius-bounds.min.z)/metresZ));const z1=Math.min(rows-1,Math.ceil((position.z+rz+radius-bounds.min.z)/metresZ));const energy=Math.min(.61,.07+(mat.userData.lampPower??4)*(overhead?.052:.024));const spread=garage?1.85:overhead?width:cove?.68:.85;for(let z=z0;z<=z1;z++){for(let x=x0;x<=x1;x++){const dx=Math.max(0,Math.abs(bounds.min.x+(x+.5)*metresX-position.x)-rx);const dz=Math.max(0,Math.abs(bounds.min.z+(z+.5)*metresZ-position.z)-rz);const d2=dx*dx+dz*dz;const core=Math.exp(-d2/(2*spread**2));const spill=Math.exp(-d2/4.2);const light=garage?.28*core+.14*Math.exp(-d2/25):energy*(core*(cove?.24:.82)+.084*spill)/(1+(rx+rz)*.42);const offset=((level*rows+z)*w+x)*4;pixels[offset]+=light*mat.emissive.r;pixels[offset+1]+=light*mat.emissive.g;pixels[offset+2]+=light*mat.emissive.b;if(garage)pixels[offset+3]+=.75*Math.exp(-d2/.85);else if(cove){const wash=energy*1.12*Math.exp(-d2/.78);pixels[offset+3]+=wash}}}}}const codes=new Uint16Array(pixels.length);for(let i=0;i<pixels.length;i+=4){const scale=1/Math.sqrt(1+(pixels[i]/.83)**2);for(let j=0;j<3;j++)codes[i+j]=THREE.DataUtils.toHalfFloat(pixels[i+j]*scale);codes[i+3]=THREE.DataUtils.toHalfFloat(pixels[i+3]/Math.sqrt(1+(pixels[i+3]/.58)**2))}const map=new THREE.DataTexture(codes,w,h,THREE.RGBAFormat,THREE.HalfFloatType);map.minFilter=map.magFilter=THREE.LinearFilter;map.needsUpdate=true;this.probeMap.value?.dispose();this.probeMap.value=map;this._lightOpenStairs()}_lightOpenStairs(){if(!this.probeMap.value||!this.scheduleFrame)return;const{bounds,order}=this.scheduleFrame;const{data,width,height}=this.probeMap.value.image;const rows=height/order.length;const dx=(bounds.max.x-bounds.min.x)/width;const dz=(bounds.max.z-bounds.min.z)/rows;for(const room of this.rooms){if(room.use!=="stair"||!room.bbox||!room.polygon||room.ffl<0)continue;const level=this.probeIndices.get(room.level);const edges=room.openings?.filter(e=>e.kind==="open"&&e.a&&e.b);if(level===void 0||!edges?.length)continue;const{minX,maxX,minZ,maxZ}=room.bbox;for(let row=0;row<rows;row++){const z=bounds.min.z+(row+.5)*dz;if(z<minZ||z>maxZ)continue;for(let col=0;col<width;col++){const x=bounds.min.x+(col+.5)*dx;if(x<minX||x>maxX||!inside(room.polygon,x,z)||room.holes?.some(h=>inside(h,x,z)))continue;let nearest=Infinity;for(const{a,b}of edges){const u=b[0]-a[0],v=b[1]-a[1];const px=x-a[0],pz=z-a[1];const t=THREE.MathUtils.clamp((u*px+v*pz)/Math.max(1e-4,u*u+v*v),0,1);nearest=Math.min(nearest,(px-u*t)**2+(pz-v*t)**2)}const light=.37/(1+nearest/29);const i=4*((level*rows+row)*width+col);data[i]=Math.max(data[i],THREE.DataUtils.toHalfFloat(light));data[i+1]=Math.max(data[i+1],THREE.DataUtils.toHalfFloat(light*.78));data[i+2]=Math.max(data[i+2],THREE.DataUtils.toHalfFloat(light*.57))}}}this.probeMap.value.needsUpdate=true}_buildContacts(bounds,order,meshes,decode){const w=224,rows=320,h=rows*Math.max(1,order.length);const data=new Uint8Array(w*h);const sx=w/(bounds.max.x-bounds.min.x),sz=rows/(bounds.max.z-bounds.min.z);const box=new THREE.Box3,matrix=new THREE.Matrix4;const axle=new THREE.Vector3,wheelBox=new THREE.Box3;const foot=new THREE.Vector3;const frontage=this.frontageTyres.value;for(const item of frontage)item.set(0,0,0,0);let carIndex=0;for(const mesh of meshes){const level=decode.get(mesh.userData.level);if(mesh.userData.level==="SITE"&&mesh.userData.category==="car"&&mesh.userData.mat==="tyre"&&carIndex<frontage.length){const position=mesh.geometry.attributes.position;wheelBox.makeEmpty();for(let k=0;k<position.count;k++){axle.fromBufferAttribute(position,k).applyMatrix4(mesh.matrixWorld);if(axle.y>-.098)continue;wheelBox.expandByPoint(axle)}if(!wheelBox.isEmpty()){wheelBox.getCenter(axle);const halfLength=(wheelBox.max.x-wheelBox.min.x)*.5-.21;const halfWidth=(wheelBox.max.z-wheelBox.min.z)*.5-.1-.15*halfLength;if(halfLength>.7&&halfWidth>.4)frontage[carIndex++].set(axle.x,axle.z,halfLength,halfWidth)}continue}const car=mesh.userData.category==="car"&&/^B[12]$/.test(mesh.userData.level);const pier=mesh.userData.category==="column"&&/^B[12]$/.test(mesh.userData.level);if(level===void 0||!car&&!pier&&!/^(interior|furniture|sanitary|fixture)$/.test(mesh.userData.category))continue;if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();for(let i=0;i<(mesh.isInstancedMesh?mesh.count:1);i++){if(mesh.isInstancedMesh){mesh.getMatrixAt(i,matrix);matrix.premultiply(mesh.matrixWorld)}else matrix.copy(mesh.matrixWorld);box.copy(mesh.geometry.boundingBox).applyMatrix4(matrix);const gap=box.min.y-order[level].elev;const rx=(box.max.x-box.min.x)*.5,rz=(box.max.z-box.min.z)*.5;const height=box.max.y-box.min.y;if(gap<-.17||gap>.7||rx>2.4||rz>2.4||height<.08)continue;const cx=(box.min.x+rx-bounds.min.x)*sx-.5,cz=(box.min.z+rz-bounds.min.z)*sz-.5;const blur=.14+.39*Math.max(0,gap);const basin=mesh.userData.category==="sanitary"&&!mesh.userData.showerGlass&&gap<.55&&Math.max(rx,rz)>.26;const table=mesh.userData.diningSet&&gap<.1;const falloff=table?.99:car?.95:pier?1.1:basin?1:.62;if(table){const pos=mesh.geometry.attributes.position;for(let k=0;k<pos.count;k++){foot.fromBufferAttribute(pos,k).applyMatrix4(matrix);if(foot.y>box.min.y+.016)continue;const u=(foot.x-bounds.min.x)*sx-.5,v=(foot.z-bounds.min.z)*sz-.5;for(let z=Math.max(0,Math.floor(v)-1);z<=Math.min(rows-1,v+2);z++){for(let x=Math.max(0,Math.floor(u)-1);x<=Math.min(w-1,u+2);x++){const r2=((x-u)/sx)**2+((z-v)/sz)**2;const j=(level*rows+z)*w+x;data[j]=Math.max(data[j],255*Math.exp(-r2/.062))}}}}const dx=(rx*falloff+blur)*sx,dz=(rz*falloff+blur)*sz;const strength=table?132:basin?182:car?245/(1+1.8*Math.max(0,gap)):196/(1+5*Math.max(0,gap));for(let z=Math.max(0,Math.floor(cz-2*dz));z<=Math.min(rows-1,cz+2*dz);z++){for(let x=Math.max(0,Math.floor(cx-2*dx));x<=Math.min(w-1,cx+2*dx);x++){const j=(level*rows+z)*w+x;const x2=((x-cx)/dx)**2,z2=((z-cz)/dz)**2;const fall=car||pier||basin||table?x2*x2+z2*z2:x2+z2;data[j]=Math.max(data[j],strength*Math.exp(-fall))}}}}const tex=new THREE.DataTexture(data,w,h,THREE.RedFormat);tex.minFilter=tex.magFilter=THREE.LinearFilter;tex.needsUpdate=true;this.contactMap.value?.dispose();this.contactMap.value=tex}updateProbeElevations(elevations){const array=this.probeFloors.value;array.fill(1e6);for(let i=0;i<Math.min(array.length,elevations.length);i++)array[i]=elevations[i]}setInteriorLighting(amount,level=null){this.interiorLight.value=amount;this.interiorAdaptation.value=Number(level!==null);this.interiorCameraFloor.value=this.probeIndices?.get(level)??-1}_applyClip(m){const on=this.clipPlanes.length>0;m.clippingPlanes=on?this.clipPlanes:null;m.clipShadows=on;m.needsUpdate=true}setClipping(planes,extra=[]){this.clipPlanes=planes;for(const m of[...this.materials.values(),...this.emitters.values(),...this.shadowMaterials.values()])this._applyClip(m);for(const m of extra){m.clippingPlanes=planes.length?planes:null;m.clipShadows=planes.length>0;m.needsUpdate=true}}update(t){for(const m of this.water){m.normalMap.offset.set(t*.011,t*.007);m.clearcoatNormalMap.offset.set(-t*.008,t*.012)}}dispose(){this.disposed=true;this.previewTextures.clear();this.probeMap.value?.dispose();this.contactMap.value?.dispose();this.roomSchedule.value?.dispose();for(const m of[...this.materials.values(),...this.context.values(),...this.emitters.values(),...this.shadowMaterials.values()]){for(const k of["map","normalMap","roughnessMap","clearcoatNormalMap","alphaMap"])m[k]?.dispose?.();m.dispose()}for(const t of this.textures.values())t.dispose()}}export function makeGhostMaterial(){return new THREE.MeshBasicMaterial({name:"ghost",color:new THREE.Color(.78,.86,.94),transparent:true,opacity:.075,depthWrite:false,side:THREE.DoubleSide,fog:true})}export const CAR_PALETTE=[[[.8,.8,.78],.22],[[.4,.42,.44],.2],[[.06,.065,.07],.16],[[.012,.012,.014],.14],[[.025,.05,.12],.1],[[.28,.018,.018],.08],[[.42,.36,.26],.05],[[.03,.07,.045],.05]];
