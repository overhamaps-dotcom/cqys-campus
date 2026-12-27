import{a as G,c as bt,m as et}from"./c-JGWGMVRW.js";var je=[[1,22],[1,-16.5],[-1,16.7],[-1,-17.9]],Ne=2.5,st=468,nt=49.58,ke={offset:8.5,spacing:12.5,radius:3.14},it=[-2,-1,0,1,2].flatMap(e=>[-ke.offset,ke.offset].map(ee=>[ee,e*ke.spacing])),yt=G((e,ee)=>Math.hypot(Math.abs(e)-ke.offset,ee-Math.round(ee/ke.spacing)*ke.spacing),"lampDistance"),Qe=G(e=>e.toFixed(6),"fixed"),tt=`
  const float poolPitch=${Qe(Ne)},floatSpacing=${Qe(nt/st)};
  const vec4 ladderLocations=vec4(${je.map(([,e])=>Qe(e)).join(",")});
  const float ringRadius=${Qe(ke.radius)};
  float lampDistance(vec2 q){
    const float offset=${Qe(ke.offset)},spacing=${Qe(ke.spacing)};
    return length(vec2(abs(q.x)-offset,mod(q.y+spacing*.5,spacing)-spacing*.5));
  }
`;function wt(e,ee){let M=ee?.063:.042;function U(d,l){let c=[-d];for(let W of l.slice().sort((I,V)=>I-V)){let I=Math.max(c.at(-1),W-2.32),V=Math.min(d,W+2.32);if(I>=V)continue;I-c.at(-1)>1e-4&&c.push(I);let Q=Math.ceil((V-I)/M);for(let v=1;v<=Q;v++)c.push(I+(V-I)*v/Q)}return c.at(-1)<d-1e-4&&c.push(d),c}G(U,"axis");let R=U(12.503,[-11.94,11.94]),g=U(25.003,je.map(d=>d[1])),z=R.length,o=g.length,b=new Float32Array(z*o*3),n=new(z*o>65535?Uint32Array:Uint16Array)((z-1)*(o-1)*6),u=0;for(let d=0;d<o;d++)for(let l=0;l<z;l++){let c=l+z*d;b[3*c]=R[l],b[3*c+1]=-g[d],!(l===z-1||d===o-1)&&(n[u++]=c,n[u++]=c+z,n[u++]=c+1,n[u++]=c+1,n[u++]=c+z,n[u++]=c+z+1)}let r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(b,3)),r.setIndex(new e.BufferAttribute(n,1)),r.computeBoundingSphere(),r.boundingSphere.radius+=.072,r}G(wt,"basinGrid");var lt=`
  uniform vec3 uPulse,uPrevious;
  uniform float uTime;
  vec4 packet(vec2 p,vec3 impulse){
    float t=uTime-impulse.z;
    if(t<0.||t>=3.05)return vec4(0.);
    vec2 delta=p-impulse.xy;
    float r=max(length(delta),.001);
    if(r>=2.295)return vec4(0.);
    float front=r-t*1.34;
    float endFade=(1.-smoothstep(1.76,2.29,r))*(1.-smoothstep(2.25,3.,t));
    float diff=front+.046;
    float e=exp(-.73*t-1.83*abs(diff))*(1.-smoothstep(.035,.291,front))*endFade;
    float phase=25.1*front+2.47*t;
    float h=.0155*e*sin(phase);
    float slope=.389*e*cos(phase);
    // Slower, shorter trailing wavelets.
    float back=r-t*.91;
    float e2=exp(-1.11*t-3.85*abs(back))*(1.-smoothstep(.02,.18,back))*endFade;
    float theta=39.2*back-3.01*t;
    h+=.0047*e2*sin(theta);
    slope+=.184*e2*cos(theta);
    float dip=exp(-8.9*t-67.*r*r);
    h-=.031*dip;slope+=4.154*r*dip;
    return vec4(h,delta/r*slope*smoothstep(.0,.041,r),e*sin(phase)+.32*e2*sin(theta));
  }
  vec4 impulseAt(vec2 p){
    if(uTime-uPulse.z>3.05)return vec4(0.);
    vec4 wave=packet(p,uPulse)+.77*packet(p,uPrevious);
    vec3 image=vec3(sign(uPulse.x)*25.-uPulse.x,uPulse.yz);
    wave+=.48*packet(p,image);
    return wave;
  }
`;function Mt(e,ee,M,U){let R=U?50:98,g=new e.IcosahedronGeometry(1,1),z=new e.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 eyeDir;
    varying vec3 N;
    void main(){
      vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
      eyeDir=-p.xyz;
      mat3 a=mat3(instanceMatrix);
      vec3 scale=vec3(dot(a[0],a[0]),dot(a[1],a[1]),dot(a[2],a[2]));
      N=normalMatrix*a*(normal/scale);
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`
    varying vec3 eyeDir;
    varying vec3 N;
    void main(){
      vec3 n=normalize(N),v=normalize(eyeDir),r=reflect(-v,n);
      float f=pow(1.-max(dot(n,v),0.),2.);
      float glint=pow(max(0.,dot(r,normalize(vec3(-.29,.86,.53)))),13.);
      vec3 tint=mix(vec3(.032,.22,.28),vec3(.74,.96,1.),smoothstep(-.36,.28,r.y));
      gl_FragColor=vec4(tint+glint*vec3(3.2,3.2,3.04)+f*.38,.44+f*.45+glint*.33);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),o=new e.InstancedMesh(g,z,R);o.name="拨水 · 飞溅水珠",o.count=0,o.visible=!1,o.frustumCulled=!1,o.userData.skipPoolMirror=!0,o.userData.poolDynamic=!0,o.renderOrder=4,o.instanceMatrix.setUsage(e.DynamicDrawUsage),ee.add(o);let b=[],n=new e.Vector3,u=new e.Vector3(0,1,0),r=new e.Object3D,d=98712,l=G(()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,"r");function c(I,V,Q){let v=R/2;b.length>v&&b.splice(0,b.length-v);for(let B=0;B<v;B++){let J=l()*Math.PI*2,$=Math.cos(J),w=Math.sin(J),m=.25+l()*.78,ie=.054+l()*.079,S=.78+1.46*l();b.push({x:I+$*ie,z:V+w*ie,dx:$*m-.14*Math.sign(I),dz:w*m,dy:S,start:Q+.102*l(),size:.0028+l()**2*.0066})}}G(c,"fire");function W(I){if(!b.length&&!o.visible)return;let V=0;for(let Q=b.length-1;Q>=0;Q--){let v=b[Q],B=I-v.start;if(B<0)continue;let J=B*(v.dy-4.905*B);if(J<0){b.splice(Q,1);continue}let $=v.x+v.dx*B;if(Math.abs($)>=12.49)continue;r.position.set($,M+J,v.z+v.dz*B),n.set(v.dx,v.dy-9.81*B,v.dz);let w=1+.63*n.length(),m=v.size/Math.sqrt(w);r.scale.set(m,v.size*w,m),r.quaternion.setFromUnitVectors(u,n.normalize()),r.updateMatrix(),o.setMatrixAt(V++,r.matrix)}o.visible=V>0,o.count=V,V&&(o.instanceMatrix.needsUpdate=!0)}return G(W,"tick"),{fire:c,tick:W,clear(){b.length=0,o.count=0,o.visible=!1}}}G(Mt,"splashes");function Xt(e,ee){let M=ee?128:256,U=3.7,R=M*M,g=M-1,z=new Float32Array(R),o=new Uint8Array(R*4),b=[[3,2,.008],[-2,6,.011],[7,3,.009],[-5,9,.009],[4,10,.009],[11,-4,.006],[1,16,.007],[-11,9,.005],[18,-7,.006],[-18,-8,.005],[16,19,.005],[19,-13,.004],[-17,26,.004],[9,30,.003],[32,6,.0035],[25,-31,.003]].map(([r,d,l],c)=>{let W=l/Math.hypot(r,d),I=new Float32Array(M);for(let V=0;V<M;V++)I[V]=Math.sin(V*2*Math.PI/M+c*2.39996);return{i:r,j:d,sx:r*W,sz:d*W,v:I}}),n=G((r,d)=>(r&g)+M*(d&g),"index");for(let r=0;r<M;r++)for(let d=0;d<M;d++){let l=0,c=0;for(let $ of b){let w=$.v[d*$.i+r*$.j&g];l+=$.sx*w,c+=$.sz*w}let W=n(d,r)*4;o[W]=Math.round(127.5+Math.min(.085,Math.max(-.085,l))*1490),o[W+1]=Math.round(127.5+Math.min(.085,Math.max(-.085,c))*1490),o[W+3]=255;let I=d-.42*l*M/U,V=r-.42*c*M/U,Q=Math.floor(I),v=Math.floor(V),B=I-Q,J=V-v;z[n(Q,v)]+=(1-B)*(1-J),z[n(Q+1,v)]+=B*(1-J),z[n(Q,v+1)]+=(1-B)*J,z[n(Q+1,v+1)]+=B*J}for(let r=0;r<M;r++)for(let d=0;d<M;d++){let l=0;for(let c=-1;c<=1;c++)for(let W=-1;W<=1;W++)l+=z[n(d+W,r+c)]*(W?1:2)*(c?1:2);o[n(d,r)*4+2]=Math.min(255,Math.round(l*5.5))}let u=new e.DataTexture(o,M,M,e.RGBAFormat);return u.wrapS=u.wrapT=e.RepeatWrapping,u.magFilter=e.LinearFilter,u.minFilter=e.LinearMipmapLinearFilter,u.generateMipmaps=!0,u.needsUpdate=!0,u}G(Xt,"makeWaveField");function _t(e,ee,M,U,R,g){let o=new e.PerspectiveCamera;o.layers.set(28);let b=new e.Plane,n=new e.Vector3(0,1,0),u=new e.Vector4,r=new e.Vector4,d=new e.Vector3,l=new e.Vector3,c=new e.Vector3(1/0,1/0,1/0),W=new e.Quaternion,I=new e.Matrix4,V=new e.Box3(new e.Vector3(-12.5,g-.1,-25),new e.Vector3(12.5,g+.12,25)),Q=new e.Frustum,v=new e.Matrix4,B,J=!0,$=0,w=!1,m=!0,ie=new Map,S=[];function oe(q){if(!q?.isMeshStandardMaterial||q.transparent)return q;if(!ie.has(q)){let se=new e.MeshBasicMaterial({color:q.color,side:q.side,map:q.map,vertexColors:!!q.vertexColors});se.color.multiplyScalar(.74),q.emissive&&se.color.add(q.emissive.clone().multiplyScalar(q.emissiveIntensity)),ie.set(q,se)}return ie.get(q)}G(oe,"mirrorMaterial");function le(){ee.traverse(q=>{if(!(q===M||q.userData?.skipPoolMirror)){if(q.isMesh){q.layers.enable(28);let se=oe(q.material);se!==q.material&&S.push([q,q.material,se])}q.userData?.poolMirrorOnly&&q.layers.set(28)}}),w=!0}G(le,"setupLayers");function we(q,se,he,ce,me){if(!q?.isPerspectiveCamera||!he?.setRenderTarget||!ce?.isScene||(w||le(),q.updateMatrixWorld(),$+=se||0,v.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),m=Q.setFromProjectionMatrix(v).intersectsBox(V),!m))return;let pe=me==="smooth",Me=R?pe?320:416:pe?480:800;B&&B.width!==Me&&(B.setSize(Me,Math.ceil(Me*.66)),J=!0);let be=c.distanceToSquared(q.position)>4e-5||1-Math.abs(W.dot(q.quaternion))>5e-6||!I.equals(q.projectionMatrix);if(!J&&!be||!J&&$<(pe?1/14:R?1/18:1/35)&&c.distanceToSquared(q.position)<.12&&1-Math.abs(W.dot(q.quaternion))<.001&&I.equals(q.projectionMatrix))return;let T=he.extensions?.has("EXT_color_buffer_float");B||(B=new e.WebGLRenderTarget(Me,Math.ceil(Me*.66),{type:T?e.HalfFloatType:e.UnsignedByteType,minFilter:e.LinearFilter,magFilter:e.LinearFilter,stencilBuffer:!1,depthBuffer:!0,generateMipmaps:!1}),B.texture.name="泳馆倒影 · 现场投影",U.uMirror.value=B.texture,U.uMirrorHDR.value=T?1:0),c.copy(q.position),W.copy(q.quaternion),I.copy(q.projectionMatrix),o.position.copy(q.position),o.position.y=2*g-q.position.y,q.getWorldDirection(d),d.y*=-1,o.up.set(0,1,0).applyQuaternion(q.quaternion),o.up.y*=-1,o.lookAt(l.copy(o.position).add(d)),o.near=q.near,o.far=q.far,o.aspect=q.aspect,o.fov=q.fov,o.updateMatrixWorld();let ne=o.projectionMatrix.copy(q.projectionMatrix),ae=ne.elements;ae[0]*=.87,ae[5]*=.87,U.uProject.value.multiplyMatrices(ne,o.matrixWorldInverse),b.set(n,-g+.003).applyMatrix4(o.matrixWorldInverse),u.set(b.normal.x,b.normal.y,b.normal.z,b.constant),r.set((Math.sign(u.x)+ae[8])/ae[0],(Math.sign(u.y)+ae[9])/ae[5],-1,(1+ae[10])/ae[14]),u.multiplyScalar(2/u.dot(r)),ae[2]=u.x,ae[6]=u.y,ae[10]=u.z+1,ae[14]=u.w,o.projectionMatrixInverse.copy(ne).invert();let de=he.getRenderTarget(),ye=he.xr.enabled,X=he.shadowMap,s=X.autoUpdate,C=X.needsUpdate,E=ce.overrideMaterial;try{he.xr.enabled=!1,X.autoUpdate=!1,X.needsUpdate=!1,ce.overrideMaterial=null;for(let[O,re,j]of S)re.emissive&&(j.color.copy(re.color).multiplyScalar(.74),j.color.r+=re.emissive.r*re.emissiveIntensity,j.color.g+=re.emissive.g*re.emissiveIntensity,j.color.b+=re.emissive.b*re.emissiveIntensity),O.material=j;he.setRenderTarget(B),he.autoClear||he.clear(),he.render(ce,o),U.uHasMirror.value=1,J=!1,$=0}finally{for(let[O,re]of S)O.material=re;ce.overrideMaterial=E,he.setRenderTarget(de),he.xr.enabled=ye,X.autoUpdate=s,X.needsUpdate=C}}G(we,"beforeRender");function ze(){B?.dispose(),B=null,J=!0,U.uMirror.value=null,U.uHasMirror.value=0}return G(ze,"release"),{beforeRender:we,release:ze,get visible(){return m},invalidate(){J=!0},dropGraphics(){ze();for(let q of ie.values())q.dispose()},dispose(){ze();for(let q of ie.values())q.dispose();ie.clear(),S.length=0}}}G(_t,"makeMirror");var Ot=`
  ${lt}
  uniform mat4 uProject;
  varying vec3 vWorld;
  varying vec4 vMirror;
  void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    p.y+=clamp(impulseAt(p.xz).x,-.055,.055);
    vWorld=p.xyz;vMirror=uProject*p;
    gl_Position=projectionMatrix*viewMatrix*p;
  }
`,Zt=`
  precision highp float;
  ${tt}
  varying vec3 vWorld;
  varying vec4 vMirror;
  uniform float uRoof,uHasMirror,uMirrorHDR;
  ${lt}
  uniform sampler2D uWaves,uTile,uMirror;
  float stripe(float d,float w,float blur){ return 1.-smoothstep(w-blur*.5,w+blur*.5,abs(d)); }
  float hash2(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1021,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  mat2 turn=mat2(.7926,.6097,-.6097,.7926);

  // Lighting on the submerged steel. Trace the two upright portions and the
  // patterned treads at the same dimensions used by makeLadder(). Analytic hits
  // stay tied to their real contact points as the refracted eye ray turns.
  vec3 wetLadder(vec3 base,vec2 p,vec3 ray,float path) {
    float z=p.y>0.?(p.x>0.?ladderLocations.x:ladderLocations.z)
                     :(p.x>0.?ladderLocations.y:ladderLocations.w);
    if(abs(p.x)<10.2 || abs(p.y-z)>2.6)return base;
    vec3 ro=vec3(abs(p.x)-12.25,0.,p.y-z);
    vec3 rd=vec3(ray.x*sign(p.x),ray.y,ray.z);
    float nearest=path,metal=0.;
    float aa=max(.0015,length(fwidth(p))*.58);
    for(int i=0;i<2;i++){
      vec2 ctr=vec2(0.,float(i)*.54-.27);
      vec2 r=ro.xz-ctr;
      float a=max(.00001,dot(rd.xz,rd.xz)),b=dot(r,rd.xz);
      float det=b*b-a*(dot(r,r)-.0235*.0235);
      if(det>0.){
        float t=(-b-sqrt(det))/a;
        if(t<nearest&&t>-.001&&t*rd.y> -1.06){
          vec2 n=normalize(r+t*rd.xz);
          metal=.17+.61*pow(1.-abs(dot(n,rd.xz)),3.)+.32*max(0.,n.y);
          nearest=max(t,0.);
        }
      }
    }
    for(int i=0;i<4;i++){
      float h=.075+.272*float(i);
      float t=-h/rd.y;
      vec2 at=ro.xz+rd.xz*t;
      if(t<nearest&&abs(at.x)<.072&&abs(at.y)<.256){
        float groove=stripe(mod(at.x+.011,.022)-.011,.006,aa);
        metal=mix(.36,.105,groove*stripe(at.y,.21,aa)*stripe(at.x,.052,aa));
        metal+=.51*smoothstep(.062,.071,abs(at.x));
        nearest=t;
      }
    }
    if(nearest<path) {
      vec3 wet=vec3(.96,1.,1.01)*metal;
      return mix(wet,vec3(.04,.49,.61),1.-exp(-.46*nearest));
    }
    return base;
  }

  vec3 shadeCeramic(vec2 p,vec3 refractDir){
    // Underwater coordinates, y = 0 at mean water height. The plane equation
    // includes both the physical depth gradient and refracted ray inclination.
    float floorT=(1.5+.012*p.y)/max(.3,-refractDir.y-.012*refractDir.z);
    vec2 sideT=(vec2(12.5,25.)-p*sign(refractDir.xz))/max(abs(refractDir.xz),vec2(.0001));
    float t=max(.001,min(floorT,min(sideT.x,sideT.y)));
    vec3 hit=vec3(p.x,0.,p.y)+t*refractDir;
    bool endWall=sideT.y<min(floorT,sideT.x);
    bool sideWall=sideT.x<min(floorT,sideT.y);
    vec2 uv=endWall?hit.xy:sideWall?hit.zy:hit.xz;
    vec2 widths=max(fwidth(uv),vec2(.0001));
    vec2 tile=uv*vec2(6.,6.);
    vec2 dist=abs(fract(tile+.5)-.5)/6.;
    vec2 joint=1.-smoothstep(vec2(.0005),vec2(.0023)+widths*.76,dist);
    joint*=1.-smoothstep(vec2(.015),vec2(.055),widths);
    float grout=max(joint.x,joint.y);
    float lane=abs(mod(hit.x,poolPitch)-poolPitch*.5);
    float stripeMask=stripe(lane,.145,.006+widths.x);
    float mask=0.;
    if (!endWall && !sideWall) {
      mask=max(stripeMask*stripe(hit.z,22.99,.009+widths.y),
           stripe(lane,.51,.009+widths.x)*stripe(abs(hit.z)-22.96,.115,.009+widths.y));
    } else if (endWall){
      mask=max(stripeMask*step(.06,-hit.y),
           stripe(lane,.48,.009+widths.x)*stripe(hit.y+.39,.10,.009+widths.y));
    }
    mask*=1.-step(4.*poolPitch,abs(hit.x));
    // The scan supplies ceramic variation. Grout and the race pattern use one
    // world-space grid; even the dark T markers carry pale tile joints.
    vec3 tileSample=texture2D(uTile,uv*.5).rgb;
    float whiteness=dot(tileSample,vec3(.21,.72,.07));
    vec3 color=vec3(.42,.83,1.02)*(.943+.094*whiteness+.034*hash2(floor(tile)));
    color=mix(color,vec3(.006,.046,.245),mask*.984);
    color=mix(color,mix(vec3(.185,.43,.57),vec3(.11,.325,.46),mask),grout*.70);
    float edge=min(12.5-abs(hit.x),25.-abs(hit.z));
    if (endWall||sideWall) {
      color*=.83+.11*exp(hit.y*2.);
      color*=.78+.22*smoothstep(.0,.35,hit.y+1.5+.012*hit.z);
    } else color*=.75+.25*smoothstep(.0,.56,edge);
    float light=texture2D(uWaves,uv*.291+vec2(.013,.021)*uTime).b;
    float crossed=texture2D(uWaves,turn*uv*.242-vec2(.014,.011)*uTime).b;
    float sparkle=max(0.,light*crossed*7.-.76);
    color*=.978+.025*(light+crossed);
    color+=vec3(.068,.083,.074)*min(2.3,sparkle)*(.94-.56*mask);
    float rayDepth=t+min(-hit.y,1.8)*.33;
    vec3 through=exp(-vec3(.348,.116,.093)*rayDepth);
    vec3 shaded=mix(vec3(.022,.225,.30),color,through);
    return wetLadder(shaded,p,refractDir,t);
  }
  vec3 analyticLights(vec2 p,vec3 R) {
    vec2 q=p+R.xz*(uRoof/max(.055,R.y));
    float inside=1.-smoothstep(.0,2.,max(abs(q.y)-30.4,max(-21.1-q.x,q.x-17.6)));
    vec3 room=mix(vec3(.55,.46,.346),vec3(.30,.52,.61),inside);
    float d=lampDistance(q);
    float disk=stripe(d,ringRadius*.703,.11)-stripe(d,.25,.05)+stripe(d-ringRadius*.919,ringRadius*.081,.07);
    vec2 grid=mod(q+vec2(18.4,28.15)+vec2(1.225,1.525),vec2(2.45,3.05))-vec2(1.225,1.525);
    float dotLamp=stripe(length(grid),.067,.074);
    return room+vec3(12.,12.2,12.4)*inside*(disk+dotLamp*.78);
  }
  void main() {
    vec2 p=vWorld.xz;
    vec3 V=normalize(cameraPosition-vWorld);
    float d=length(cameraPosition-vWorld),t=uTime;
    vec2 adv=p/3.7;
    vec2 small=texture2D(uWaves,adv+vec2(.045,-.029)*t).rg-.5;
    vec2 crossFlow=texture2D(uWaves,turn*adv*.831+vec2(-.046,.057)*t).rg-.5;
    vec2 slope=.126*small+.112*(crossFlow*turn);
    slope+=vec2(.012,.0033)*sin(dot(p,vec2(2.366,.682))+t*1.48);
    slope+=vec2(-.003,.009)*cos(dot(p,vec2(-.924,2.372))-t*1.36);
    slope*=1.-.37*smoothstep(8.,45.,d);
    // Localised disturbance caused only by the user's pool-edge interaction.
    vec4 impulse=impulseAt(p);
    slope+=impulse.yz;
    vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 ray=refract(-V,N,1./1.333);
    vec3 reflected=reflect(-V,N);
    float nv=clamp(dot(N,V),0.,1.);
    float F=.02037+.97963*pow(1.-nv,5.);
    vec3 bottom=shadeCeramic(p,ray);
    vec3 env=analyticLights(p,reflected);
    if (uHasMirror>.5 && vMirror.w>0.) {
      vec2 uv=vMirror.xy/vMirror.w*.5+.5;
      vec2 distortion=slope*min(.62,.88/max(1.,d*.14));
      // Project world-oriented slopes into the reflected image's screen basis.
      vec3 dir=normalize(vec3(V.x,0.0001,V.z));
      vec2 lateral=vec2(dir.z,-dir.x);
      float reach=min(12.5-abs(p.x),25.-abs(p.y));
      float ratio=.26+.74*smoothstep(.0,1.7,reach);
      uv+=vec2(dot(lateral,distortion),dot(dir.xz,distortion)*1.75)*ratio;
      float area=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
      vec3 live=texture2D(uMirror,clamp(uv,vec2(.001),vec2(.999))).rgb;
      if(uMirrorHDR<.5) live+=max(env-.98,0.);
      env=mix(env,live,smoothstep(.0,.023,area));
    }
    float rippleEdge=1.-smoothstep(.0,.32,min(12.5-abs(p.x),25.-abs(p.y)));
    vec3 col=mix(bottom,env,min(.89,F+.029));
    // Light focuses below a crest and opens out under a trough.
    col*=1.+.32*clamp(impulse.w,-1.,1.);
    float cable=abs(mod(p.x+poolPitch*.5,poolPitch)-poolPitch*.5);
    float contact=stripe(cable,.056,.12)*(1.-step(3.5*poolPitch,abs(p.x)));
    col*=1.-.19*contact-.09*rippleEdge;
    col*=.97+.036*sin(p.x*.43+p.y*.18+sin(p.y*.62)*.7);
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function zt(e,ee,{waterY:M,H:U,scan:R,mobile:g,clock:z,pulse:o}){let b=Xt(e,g),n={uTime:z,uWaves:{value:b},uTile:{value:R},uPulse:o,uPrevious:{value:new e.Vector3(0,0,-20)},uRoof:{value:U-M},uHasMirror:{value:0},uMirrorHDR:{value:1},uMirror:{value:null},uProject:{value:new e.Matrix4}},u=new e.ShaderMaterial({uniforms:n,vertexShader:Ot,fragmentShader:Zt}),r=new e.PlaneGeometry(25.006,50.006),d=Mt(e,ee,M,g),l,c=new e.Mesh(r,u);c.rotation.x=-Math.PI/2,c.position.y=M,c.name="泳池水面 · 折射、实景倒影与扰动",ee.add(c);let W=_t(e,ee,c,n,g,M),I=0,V=0,Q=g?18:30;return{update(v){I+=v,V+=v;let B=I-o.value.z,J=1/(B<.67?g?30:60:Q);return V<J?!1:(V%=J,n.uTime.value=I,d.tick(I),B>=3.05&&(c.geometry=r),W.visible)},disturb(v,B){n.uPrevious.value.copy(o.value),o.value.set(v,B,I),c.geometry=l??=wt(e,g),d.fire(v,B,I)},beforeRender:W.beforeRender,invalidate:W.invalidate,leave(){W.release(),d.clear(),c.geometry=r,o.value.z=n.uPrevious.value.z=-20},dropGraphics(){W.dropGraphics(),r.dispose(),l?.dispose(),b.dispose()},dispose(){W.dispose(),b.dispose(),c.geometry===r?l?.dispose():r.dispose()}}}G(zt,"makeWater");function St(e,ee){let M={pLightField:{value:null},pLightReady:{value:0}},U=!1;return{ready:typeof window>"u"||!window.Image?Promise.resolve(!1):new e.TextureLoader().loadAsync(new URL(ee?"./pool-light-mobile.png":"./pool-light.png",import.meta.url).href).then(g=>U?(g.dispose(),!1):(g.name="泳馆 · 漫反射照度与遮挡",g.flipY=!1,g.colorSpace=e.NoColorSpace,g.anisotropy=ee?2:4,g.needsUpdate=!0,M.pLightField.value=g,M.pLightReady.value=1,!0),()=>!1),uniforms:M,dispose(){U=!0,M.pLightField.value?.dispose()}}}G(St,"makeLightField");var Pt=`
  uniform sampler2D pLightField;
  uniform float pLightReady,pCabinetLight;
  vec3 bakedLight(vec2 uv,vec4 chart){
    vec2 tc=(chart.xy+chart.zw*clamp(uv,0.,1.))/2048.;
    return texture2D(pLightField,tc).rgb;
  }
  vec3 floorResponse(vec3 p,vec3 base) {
    if(pLightReady<.5||abs(p.y)>.04||abs(p.z)>30.60)return base;
    // The final lane spacing and one ladder were refined against the photo
    // after baking. Carry their small contact shadows with the fittings,
    // fading the remap to zero before the benches, timer and wall returns.
    vec2 deck=p.xz;
    float strip=smoothstep(24.9,25.2,p.z)*(1.-smoothstep(26.30,26.86,p.z))
         *(1.-smoothstep(9.97,11.03,abs(p.x)));
    deck.x+=${(2.75/Ne-1).toFixed(6)}*p.x*strip;
    float rail=(1.-smoothstep(.58,1.33,abs(p.x-13.26)))*smoothstep(9.6,20.65,p.z)
         *(1.-smoothstep(22.90,24.95,p.z));
    deck.y+=${(18-je[0][1]).toFixed(6)}*rail;
    vec3 l=bakedLight((deck+vec2(21.2,30.6))/vec2(38.9,61.2),vec4(4.,4.,1030.,1620.));
    float ao=.19+.81*pow(l.x,1.65);
    vec3 radiance=vec3(.716,.700,.702)+vec3(.63,.674,.704)*l.y*l.y
         +vec3(.66,.92,1.16)*l.z*l.z;
    return base*radiance*ao;
  }
  vec3 wallResponse(vec3 p,vec3 n,vec3 base){
    if(pLightReady<.5 || min(min(abs(p.x+21.2),abs(p.x-17.7)),abs(abs(p.z)-30.6))>.15)return base;
    vec2 uv;vec4 bounds;
    if(abs(n.x)>.5){
      uv=vec2((p.z+30.6)/61.2,p.y/6.66);
      bounds=p.x<0.?vec4(4.,1632.,1468.,160.):vec4(4.,1802.,1468.,160.);
    }else{
      uv=vec2((p.x+21.2)/38.9,p.y/6.66);
      bounds=p.z<0.?vec4(1040.,1240.,934.,160.):vec4(1040.,1410.,934.,160.);
    }
    vec3 l=bakedLight(uv,bounds);
    float ao=.24+.76*pow(l.x,1.47);
    vec3 radiance=vec3(.805,.808,.788)+vec3(.71,.737,.804)*l.y*l.y
        +vec3(.69,.91,1.08)*l.z*l.z;
    return base*radiance*ao;
  }
  vec3 ceilingResponse(vec3 p,vec3 base) {
    if(pLightReady<.5)return base;
    vec3 l=bakedLight(vec2((p.x+21.2)/38.9,(p.z+30.6)/61.2),vec4(1040.,4.,778.,1224.));
    return (base+vec3(.76,.85,.88)*l.z*l.z)*(.35+.65*l.x*l.x);
  }
`;function kt({H:e,LEFT:ee,RIGHT:M,Z:U,field:R,clock:g,pulse:z,cabinetLight:o}){let b=`
    ${tt}
    varying vec3 vPoolSurface;
    const float poolRoof=${e.toFixed(3)}, xLeft=${ee.toFixed(3)}, xRight=${M.toFixed(3)}, zWall=${U.toFixed(3)};
    float pHash(vec2 p){vec3 s=fract(p.xyx*vec3(.1031,.11369,.13787));s+=dot(s,s.yzx+19.19);return fract((s.x+s.y)*s.z);}
    float pNoise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(pHash(i),pHash(i+vec2(1,0)),f.x),mix(pHash(i+vec2(0,1)),pHash(i+1.),f.x),f.y);
    }
    float pBand(float d, float width, float feather){return 1.-smoothstep(width-feather*.5,width+feather*.5,abs(d));}
    float pSq(float a){return a*a;}
    // A broadened analytic reflection of the actual circular pendants. The
    // roughest components are generated directly, no screen-space feedback.
    vec3 pLamp(vec3 p, vec3 r, float blur) {
      if(r.y<.03)return vec3(0.);
      vec2 q=p.xz+r.xz*(poolRoof-p.y)/r.y;
      float d=lampDistance(q);
      float mainDisc=pBand(d,ringRadius*.703,blur)-.6*pBand(d,.25,blur)
         +pBand(d-ringRadius*.919,ringRadius*.081,blur);
      float halo=exp(-.18*d*d);
      float area=pBand(q.y,28.6,1.2)*pBand(q.x,12.2,1.);
      vec2 small=mod(q+vec2(18.4,28.15)+vec2(1.225,1.525),vec2(2.45,3.05))-vec2(1.225,1.525);
      float spot=pBand(length(small),.085,.06+blur*.21)*pBand(q.y,29.,.5)*pBand(q.x,18.,.5);
      return vec3(.96,1.,1.05)*((mainDisc+.18*halo)*area+.28*spot);
    }
    vec3 pHall(vec3 p,vec3 r) {
      vec3 hit=mix(vec3(xLeft,-.04,-zWall),vec3(xRight,poolRoof,zWall),step(vec3(.0),r));
      vec3 t=abs(hit-p)/max(vec3(.0001),abs(r));
      float k=min(t.x,min(t.y,t.z));
      vec3 q=p+r*k;
      vec3 c=vec3(.41,.28,.17);
      if(t.y<=min(t.x,t.z)){
        if(r.y>0.)c=vec3(.35,.56,.65)+pLamp(p,r,.22)*5.;
        else {
          float water=pBand(q.x,12.5,.32)*pBand(q.z,25.,.33);
          c=mix(vec3(.40,.31,.20),vec3(.118,.49,.73),water);
          c*=.66+.28*cos(q.x*2.26)*water;
        }
      } else if (t.x<t.z&&r.x<0.) {
        float window=pBand(mod(q.z+24.+4.5,9.)-4.5,2.76,.18)*pBand(q.y-4.56,1.27,.3);
        c=mix(c,vec3(.037,.164,.43),pBand(q.y-1.4,1.22,.35));
        c+=vec3(2.1,2.45,2.72)*window;
      }
      c*=.46+.54*smoothstep(.0,.65,abs(q.y-.15));
      return c;
    }
    float pGrout(vec2 uv,vec2 size,float gap) {
      vec2 delta=abs(fract(uv/size+.5)-.5)*size;
      vec2 fw=max(fwidth(uv),vec2(.0001));
      vec2 grout=(1.-smoothstep(vec2(0.),vec2(gap)+fw*.84,delta))
         *(1.-smoothstep(size*.04,size*.20,fw));
      return max(grout.x,grout.y);
    }
  `,n=`
    vec3 pp=vPoolSurface, pn=inverseTransformDirection(normal,viewMatrix);
    vec3 pv=normalize(cameraPosition-pp), pr=reflect(-pv,pn);
    float h=pp.y, edgeX=min(pp.x-xLeft,xRight-pp.x), edgeZ=zWall-abs(pp.z);
    float wallDist=min(edgeX,edgeZ);
    float glass=exp(-max(0.,pp.x-xLeft)*.21);
    float poolWindow=pBand(mod(pp.z+24.+4.5,9.)-4.5,2.73,3.0)*pBand(pp.z,25.,3.0);
    float breadth=.60+.4*poolWindow;
    float waterEdge=max(abs(pp.x)-12.5,abs(pp.z)-25.);
    float falloff=exp(-.22*max(waterEdge,0.));
    float run=mod(pp.z+6.45+5.55,11.1)-5.55;
  `,u={wall:`
      vec2 uv=vec2(abs(pn.x)>.5?pp.z:pp.x,h);
      float corner=abs(pn.x)>.5?edgeZ:edgeX;
      float ao=(.59+.41*smoothstep(.0,1.05,corner))*(.59+.41*smoothstep(.0,.83,h))
          *(.55+.45*smoothstep(.0,1.97,poolRoof-h));
      float horizontal=1.-.13*pBand(h-1.28,.027,.11);
      float poolMosaic=1.-smoothstep(1.257,1.26,h);
      float tile=pGrout(uv-vec2(.0,.04),vec2(.82,.405),.0032);
      float joint=pGrout(uv-vec2(.0,1.26),vec2(2.46,2.45),.0024);
      vec3 base=outgoingLight*(.82+.048*pNoise(uv*vec2(.22,.36))+.027*pNoise(uv*vec2(1.3,3.4)));
      base*=1.-mix(.082*joint,.24*tile,poolMosaic);
      float soft=glass*(.23+.55*poolWindow)*exp(-pSq((h-4.55)*.49));
      float beam=exp(-pSq((poolRoof-.4-h)*.95))*exp(-pSq((mod(uv.x+2.28,4.56)-2.28)*.98));
      base+=vec3(.74,.87,1.)*soft+vec3(.42,.31,.20)*beam*.35;
      base+=vec3(.014,.053,.067)*falloff*max(.0,1.-abs(h-1.)*.55);
      outgoingLight=wallResponse(pp,pn,base*ao*horizontal);
      if(pp.x>14.91&&abs(pp.z+.45)<2.225&&h<3.24)outgoingLight*=.44+.42*pCabinetLight;
    `,ceiling:`
      float corner=.55+.45*smoothstep(.0,2.0,wallDist);
      float col=length(max(abs(vec2(pp.x+15.73,run))-vec2(.36,.48),0.));
      float haloColumn=1.-.25*exp(-col*3.3);
      float seams=pGrout(pp.xz,vec2(1.2,2.4),.003);
      vec3 indirect=vec3(.23,.26,.285)*glass*breadth;
      outgoingLight=(outgoingLight*(1.-.042*seams)+indirect)*corner*haloColumn;
      float ring=lampDistance(pp.xz);
      outgoingLight+=vec3(.42,.46,.53)*exp(-pSq((ring-ringRadius)*2.4))*pBand(pp.z,28.6,.20);
      outgoingLight=ceilingResponse(pp,outgoingLight*(.95+.07*pNoise(pp.xz*.16)));
    `,column:`
      float frontEdge=abs(pn.x)>.5 ? abs(run) : abs(pp.x+15.73);
      float ao=(.48+.52*smoothstep(.08,.68,h))*(.52+.48*smoothstep(.10,1.11,poolRoof-h));
      float seam=pGrout(vec2(frontEdge,h-.12),vec2(1.,.745),.0028);
      vec3 indirect=vec3(.092,.113,.141)*(.56+.44*pn.x);
      vec3 reflection=pHall(pp,pr);
      float fres=.016+.18*pow(1.-max(0.,dot(pn,pv)),4.);
      outgoingLight=((outgoingLight+indirect)*(.90+.10*pNoise(pp.yz*.78))+reflection*fres)
          *ao*(1.-.079*seam);
    `,deck:`
      vec2 uv=pp.xz;
      float ao=.47+.53*smoothstep(.0,.72,wallDist);
      float col=length(max(abs(vec2(pp.x+15.73,run))-vec2(.40,.48),0.));
      ao*=1.-.52*exp(-col*3.9);
      float booth=length(max(abs(pp.xz-vec2(16.265,-.45))-vec2(1.51,2.36),0.));
      float inside=smoothstep(14.70,14.92,pp.x)*(1.-smoothstep(2.14,2.35,abs(pp.z+.45)));
      float aperture=pBand(pp.z+.45,.60,.4);
      ao*=1.-.45*exp(-booth*4.)*(1.-max(aperture,inside));
      ao*=1.-.28*exp(-abs(waterEdge-.53)*21.);
      float n=pNoise(uv*vec2(1.18,1.92))*.56+pNoise(uv*vec2(5.08,3.71))*.30+pNoise(uv*17.)*.14;
      float patches=smoothstep(.516,.69,n)*exp(-max(.0,waterEdge-.53)*.97);
      float wet=clamp(patches+.34*exp(-abs(waterEdge-.55)*2.),.0,1.);
      vec3 coat=outgoingLight*vec3(1.055,1.00,.919)+vec3(.048,.047,.042);
      coat*=1.-.128*wet;
      coat+=vec3(.165,.22,.26)*glass*breadth*(.9+.2*n);
      vec3 glint=pLamp(pp,pr,.92);
      float gleam=pow(1.-max(.0,dot(pn,pv)),2.);
      coat+=glint*(.015+wet*.19)*(.24+.76*gleam);
      coat+=vec3(.014,.073,.097)*falloff*(.8+.2*n);
      outgoingLight=floorResponse(pp,coat*ao*(.92+.09*pNoise(uv*.26)))*mix(1.,.52+.34*pCabinetLight,inside);
    `,steel:`
      vec3 roomRefl=pHall(pp,pr);
      float grazing=pow(1.-max(0.,dot(pn,pv)),2.);
      float edge=.55+.45*smoothstep(-.055,.24,h);
      vec3 specular=outgoingLight*.38+roomRefl*(.74+.24*grazing);
      outgoingLight=specular*edge;
    `,rim:`
      bool sideRim=abs(pp.x)>12.481;
      vec2 uv=sideRim?pp.zx:pp.xz;
      float joint=pGrout(uv,vec2(.5,1.),.003);
      float groove=pBand(waterEdge-.158,.004,.005)+pBand(waterEdge-.176,.004,.005)+pBand(waterEdge-.194,.004,.005);
      float n=.96+.051*pNoise(uv*13.)+.025*pNoise(uv*48.);
      outgoingLight=outgoingLight*(1.-.23*joint-.14*groove)*n;
      outgoingLight+=.063*pLamp(pp,pr,.72);
    `,seat:`
      float lightness=smoothstep(.1,1.,h);
      float radius=exp(-abs(h-1.97));
      outgoingLight*=.75+.16*lightness;
      outgoingLight+=vec3(.038,.081,.159)*glass*breadth*(.6+.4*radius);
      outgoingLight+=vec3(.068,.084,.17)*pow(1.-max(0.,dot(pn,pv)),2.)+.066*pLamp(pp,pr,1.2);
    `,stand:`
      float rowHeight=ceil(max(.0,-pp.x-16.25)/.93)*.42;
      float rim=.72+.28*smoothstep(.0,.29,h-rowHeight+.42);
      float ao=.73+.27*smoothstep(.0,.94,wallDist);
      outgoingLight=(outgoingLight*.87+vec3(.13,.109,.082)*breadth)*rim*ao;
    `,rope:`
      float below=1.-smoothstep(-.069,-.018,pp.y);
      float high=pow(max(.0,1.-abs(pn.y-.81)*5.),3.);
      float part=abs(mod(pp.z+24.79,floatSpacing)-.5*floatSpacing);
      float ridge=pBand(part-.017,.005,.006);
      outgoingLight=outgoingLight*(.94-.41*below-.21*ridge)+.03*high;
      outgoingLight+=.071*pLamp(pp,pr,.67);
    `};return G(function(d,l){if(!Object.hasOwn(u,l))throw new Error("Unknown pool surface "+l);return d.onBeforeCompile=c=>{let W=["deck","wall","ceiling"].includes(l);W&&Object.assign(c.uniforms,R.uniforms,{pCabinetLight:o}),l==="rope"&&(c.uniforms.pTime=g,c.uniforms.pPulse=z,c.vertexShader=`uniform float pTime; uniform vec3 pPulse;
`+c.vertexShader),c.vertexShader=`varying vec3 vPoolSurface;
`+c.vertexShader.replace("#include <project_vertex>",`
      vec4 pLocal=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        pLocal=instanceMatrix*pLocal;
      #endif
      vPoolSurface=(modelMatrix*pLocal).xyz;
      #include <project_vertex>`),l==="rope"&&(c.vertexShader=c.vertexShader.replace("#include <project_vertex>",`
        float d=length(vPoolSurface.xz-pPulse.xy),t=pTime-pPulse.z;
        float front=d-1.34*t;
        float splash=.024*exp(-.37*t-1.35*abs(front))*(1.-smoothstep(.02,.36,front))*cos(14.*front);
        pLocal.y+=splash+.0035*sin(vPoolSurface.z*2.4+vPoolSurface.x*.21-pTime*1.54);
        vec4 mvPosition=modelViewMatrix*pLocal;
        gl_Position=projectionMatrix*mvPosition;`)),c.fragmentShader=c.fragmentShader.replace("void main() {",(W?Pt:"")+b+`
void main() {`).replace("#include <opaque_fragment>",`{
`+n+u[l]+`
}
#include <opaque_fragment>`)},d.customProgramCacheKey=()=>"pool-finish-03:"+l,d},"finish")}G(kt,"poolFinishes");function Qt(e,ee){let M=[[.242,.37,.183,.012,0],[.253,.398,.191,.014,0],[.22,.417,.214,.021,0],[.147,.402,.225,.029,.001],[.045,.38,.228,.041,.004],[-.08,.379,.227,.043,.009],[-.133,.398,.223,.036,.017],[-.156,.446,.22,.021,.023],[-.166,.532,.221,.016,.04],[-.17,.63,.228,.005,.042],[-.187,.721,.229,0,.032],[-.19,.753,.214,-.006,.029],[-.201,.769,.191,-.009,.029],[-.223,.762,.192,-.009,.029],[-.225,.73,.223,0,.032],[-.204,.627,.229,.005,.042],[-.201,.532,.221,.016,.04],[-.194,.433,.22,.021,.023],[-.165,.377,.22,.036,.017],[-.085,.346,.227,.043,.009],[.045,.346,.228,.041,.004],[.147,.364,.225,.029,.001],[.208,.377,.21,.021,0]],U=ee?[-1,-.62,0,.62,1]:[-1,-.9,-.68,-.34,0,.34,.68,.9,1],R=[],g=[],z=[],o=U.length;for(let n=0;n<M.length;n++){let[u,r,d,l,c]=M[n];for(let W=0;W<o;W++){let I=U[W],V=I*I;R.push(u+c*V,r+l*V,d*I);let Q=(n<13?1:.61)*(n===5||n===6?.85:1)*(W===0||W===o-1?.93:1);if(z.push(Q,Q,Q),W<o-1){let v=n*o+W,B=(n+1)%M.length*o+W;g.push(v,B,v+1,B,B+1,v+1)}}}for(let n of[0,o-1]){let u=[[1,0],[2,22],[3,21],[4,20],[5,19],[6,18],[7,17],[8,16],[9,15],[10,14],[11,13],[12,13]];for(let r=1;r<u.length;r++){let d=u[r-1][0]*o+n,l=u[r][0]*o+n,c=u[r-1][1]*o+n,W=u[r][1]*o+n;n?g.push(d,c,l,l,c,W):g.push(d,l,c,l,W,c)}}let b=new e.BufferGeometry;return b.setAttribute("position",new e.Float32BufferAttribute(R,3)),b.setAttribute("color",new e.Float32BufferAttribute(z,3)),b.setIndex(g),b.computeVertexNormals(),b}G(Qt,"shell");function Ct(e,ee){let{H:M,LEFT:U,group:R,geom:g,mobile:z,finish:o,mat:b,box:n,plane:u,canvas:r,collision:d,cylinderBetween:l,tube:c,floorMat:W,steel:I,steelDark:V,columnMat:Q,edge:v,addInstance:B,rnd:J}=ee,$=4,w=.93,m=.42,ie=-16.25,S=9,oe=[-22,-10.9,.2,11.3,22.4],le=o(b(14400658,.8),"stand"),we=o(b(15191977,.71),"stand"),ze=b(9664596,.73),q=b(14406845,.45,.22),se=o(b(16777215,.31,.017,{vertexColors:!0}),"seat"),he=b(5464421,.48,.52),ce=Qt(e,z),me=oe.length*$*16,pe=new e.InstancedMesh(ce,se,me),Me=new e.InstancedMesh(g,b(16777215,.58),me),be=new e.InstancedMesh(g,he,me*2),T=new e.InstancedMesh(g,he,me),ne=r(64,64,(a,h,L)=>{let D=a.createRadialGradient(32,32,0,32,32,31);D.addColorStop(0,"rgba(32,24,16,.55)"),D.addColorStop(.55,"rgba(36,23,11,.29)"),D.addColorStop(1,"rgba(34,31,27,0)"),a.fillStyle=D,a.fillRect(0,0,h,L)}),ae=new e.MeshBasicMaterial({map:ne,transparent:!0,depthWrite:!1}),de=new e.InstancedMesh(new e.PlaneGeometry(1,1),ae,me);pe.userData.poolBins=[20,11.1,27.5],pe.userData.skipPoolMirror=!0,be.userData.skipPoolMirror=!0,T.userData.skipPoolMirror=!0,de.userData.skipPoolMirror=!0,Me.userData.poolMirrorOnly=!0,Me.layers.set(28);let ye=W(w,S,"indoorTile",1.5,15452575);o(ye,"stand");let X=0;for(let a of oe){for(let h=0;h<$;h++){let L=ie-(h+.5)*w,D=(h+1)*m;n(w,D,S,le,L,D/2,a,!0),u(w,S,ye,L,D+.003,a),n(.035,.033,S+.003,ze,L+w/2-.012,D-.015,a,!1);for(let P of[-.07,.115])n(.062,.052,S-.28,he,L+P,D+.317,a);for(let P=0;P<16;P++){let y=a+(P-7.5)*.53;B(pe,X,L,D,y,1,1,1),B(Me,X,L-.163,D+.565,y,.056,.38,.44,0,0,.14),B(be,X*2,L,D+.159,y,.065,.295,.082,0,0,-.089),B(be,X*2+1,L+.024,D+.282,y,.263,.035,.068),B(T,X,L-.016,D+.019,y,.186,.034,.157),B(de,X,L+.013,D+.009,y,.674,.57,1,-Math.PI/2);let A=new e.Color().setHSL(.606+(J()-.5)*.015,.8+J()*.1,.352+J()*.073);pe.setColorAt(X,A),Me.setColorAt(X,A),X++}}d(ie-$*w/2,a,$*w,S+.024)}for(let a of[pe,be,T])a.castShadow=!0,a.receiveShadow=!0;R.add(pe,be,T,Me,de);let s=$*m,C=ie-$*w,E=oe[0]-S/2,O=oe.at(-1)+S/2;n(C-U,s,O-E,we,(U+C)/2,s/2,(O+E)/2),u(C-U,O-E,W(C-U,O-E,"indoorTile",1.5,14861983),(U+C)/2,s+.003,(O+E)/2);for(let a of[E,O]){d((U+C)/2,a,C-U+.06,.08);for(let h of[U+.13,C-.13])l([h,s,a],[h,s+1.06,a],.027,I),n(.13,.027,.13,V,h,s+.014,a);for(let h of[.31,.68,1.06])l([U+.1,s+h,a],[C-.1,s+h,a],.025,I)}let re=[];for(let a=0;a<oe.length-1;a++){let h=(oe[a]+oe[a+1])/2,L=oe[a+1]-oe[a]-S;re.push(h);let D=w/2,P=m/2;for(let y=0;y<$*2;y++){let A=ie-(y+.5)*D,Y=(y+1)*P;n(D,Y,L-.002,we,A,Y/2,h,!0),n(.047,.022,L-.01,ze,A+D/2-.021,Y-.008,h,!1);for(let fe of[.064,.087])n(.01,.0035,L-.03,q,A+D/2-fe,Y+.002,h,!1)}for(let y of[-1,1]){let A=h+y*(L/2-.16),Y=ie-D*.5,fe=G(Ie=>.98+(Y-Ie)*m/w+P,"railY"),ve=C+D*.5;c([[Y,P+.015,A],[Y,fe(Y)-.14,A],[Y-.02,fe(Y)-.048,A],[Y-.091,fe(Y-.091),A],[ve+.11,fe(ve+.11),A],[ve+.021,fe(ve)-.043,A],[ve,fe(ve)-.14,A],[ve,s+.015,A]],.026,I,36);for(let Ie of[0,2,5,7]){let Be=ie-(Ie+.5)*D,Le=(Ie+1)*P;n(.118,.025,.123,V,Be,Le+.013,A,!1),Ie!==0&&Ie!==7&&l([Be,Le+.01,A],[Be,fe(Be),A],.021,I)}d((ve+Y)/2,A,Y-ve+.1,.12)}}let j=[-27.2,...re.map(a=>a-1.1),27.35];for(let a of j)n(.72,M,.86,Q,-15.73,M/2,a),n(.84,.14,.98,v,-15.73,.07,a),n(.8,.047,.94,q,-15.73,.158,a,!1),n(.84,.125,.98,q,-15.73,M-.125,a,!1),n(.77,.043,.91,v,-15.73,M-.21,a,!1),d(-15.73,a,.84,.98);return{groundHeight:G((a,h)=>a>=ie||h<E||h>O?0:a<=C?s:Math.min(2*$,Math.ceil((ie-a)/(w*.5)))*m*.5,"groundHeight"),columns:j,stands:oe,front:ie,width:S}}G(Ct,"makeStands");function Lt(e,ee){let{group:M,hx:U,hz:R,geom:g,waterY:z,mobile:o,finish:b,mat:n,box:u,plane:r,canvas:d,collision:l,cylinderBetween:c,tube:W,steel:I,steelDark:V,ceramic:Q,addInstance:v,rnd:B}=ee,J=n(2504763,.8,.018),$=n(15199463,.39,.07),w=n(1399175,.51,.025),m=n(12179415,.5,.066),ie=n(3362913,.51,.31),S=n(9160147,.31,.048),oe=G((p,a,h,L,D,P,y=16)=>{let A=new e.Mesh(new e.CylinderGeometry(L,L,D,y),P);return A.position.set(p,a,h),A.castShadow=A.receiveShadow=!0,M.add(A),A},"cylinder"),le=new e.Shape;le.moveTo(0,-.134),le.lineTo(0,-.006),le.quadraticCurveTo(0,.022,.019,.022),le.lineTo(.065,.022),le.lineTo(.076,.017),le.lineTo(.128,.017),le.lineTo(.136,.021),le.lineTo(.226,.021),le.quadraticCurveTo(.241,.021,.241,.008),le.lineTo(.241,-.134),le.closePath();let we=G((p,a,h,L)=>{let D=new e.ExtrudeGeometry(le,{depth:p,bevelEnabled:!1,curveSegments:5});D.translate(0,0,-p/2);let P=new e.Mesh(D,Q);P.position.set(a,0,h),P.rotation.y=L,P.receiveShadow=!0,M.add(P)},"coping");for(let p of[-1,1]){we(50.484,p*U,0,p>0?0:Math.PI),we(25,0,p*R,-p*Math.PI/2),u(.009,.065,50,S,p*(U-.004),-.057,0,!1),u(25,.065,.009,S,0,-.057,p*(R-.004),!1);for(let a of[.252,.548])u(.012,.013,50.49,V,p*(U+a),.003,0,!1),u(25.5,.013,.012,V,0,.003,p*(R+a),!1);for(let a of[.3,.5])u(.012,.016,50.46,J,p*(U+a),.007,0,!1),u(25.47,.016,.012,J,0,.007,p*(R+a),!1)}for(let[p,a]of je){let h=p*(U+.76),L=p*(U-.25);for(let D of[-.27,.27]){let P=a+D,y=G((fe,ve)=>new e.Vector3(p*(U+fe),ve,P),"p"),A=new e.CurvePath;A.add(new e.LineCurve3(y(.76,.028),y(.76,.4))),A.add(new e.CubicBezierCurve3(y(.76,.4),y(.76,.73),y(.6,.863),y(.39,.858))),A.add(new e.CubicBezierCurve3(y(.39,.858),y(.2,.855),y(.1,.745),y(-.002,.591))),A.add(new e.CubicBezierCurve3(y(-.002,.591),y(-.11,.418),y(-.25,.294),y(-.25,.108))),A.add(new e.LineCurve3(y(-.25,.108),y(-.25,z-1.06))),A.add(new e.CubicBezierCurve3(y(-.25,z-1.06),y(-.25,z-1.15),y(-.1,z-1.15),y(-.04,z-1.15)));let Y=new e.Mesh(new e.TubeGeometry(A,o?48:72,.0235,o?12:20,!1),I);Y.castShadow=Y.receiveShadow=!0,M.add(Y),Y.name="钢梯 · 入水弯管",c([p*(U-.06),z-1.15,P],[p*U,z-1.15,P],.043,J),oe(h,.005,P,.082,.01,J,22),oe(h,.013,P,.078,.011,I,24),oe(h,.024,P,.047,.019,V,20),oe(h,.046,P,.033,.027,I,20);for(let fe=0;fe<3;fe++){let ve=fe*2*Math.PI/3+.15;oe(h+.058*Math.sin(ve),.021,P+.058*Math.cos(ve),.0067,.006,V,6)}}for(let D=0;D<4;D++){let P=z-.075-.272*D;u(.144,.029,.515,I,L,P-.0145,a,!1).userData.skipPoolMirror=!0;for(let y=-2;y<=2;y++)u(.012,.007,.428,J,L+y*.022,P+.001,a,!1).userData.skipPoolMirror=!0;for(let y of[-.25,.25])u(.11,.045,.032,V,L,P-.021,a+y,!1).userData.skipPoolMirror=!0}l(p*(U+.413),a,.854,.696)}let ze=new e.Color(14100025),q=new e.Color(16765492),se=new e.Color(1531580),he=nt,ce=st,me=he/ce,pe=new e.LatheGeometry([new e.Vector2(.009,-.048),new e.Vector2(.062,-.027),new e.Vector2(.06,0),new e.Vector2(.062,.027),new e.Vector2(.009,.048)],o?6:8);pe.rotateX(Math.PI/2);let Me=b(n(16777215,.37,.018),"rope"),be=new e.InstancedMesh(pe,Me,ce*7);be.userData.poolBins=[8.34,12.5,25],be.userData.skipPoolMirror=!0,be.receiveShadow=!0;let T=n(14014672,.55,.15),ne=n(5202794,.38,.45),ae=new e.CylinderGeometry(1,1,1,6,1,!0);ae.rotateX(Math.PI/2);let de=new e.InstancedMesh(ae,new e.MeshBasicMaterial({color:12965337}),175);de.userData.poolMirrorOnly=!0,de.layers.set(28);let ye=0,X=new e.Color;for(let p=1;p<8;p++){let a=(p-4)*Ne,h=z+.017;c([a,h,-R+.16],[a,h,R-.16],.008,T,6);let L=null,D=0;for(let P=0;P<=ce;P++){let y=-he/2+(P+.5)*me,A=P===ce?null:Math.abs(y)>20?ze:(Math.floor((y+20)/2.5)+p)%2?se:q;if(A!==L&&(L&&(v(de,ye,a,h,-he/2+(P+D)*me*.5,.055,.055,(P-D)*me),de.setColorAt(ye++,L)),D=P,L=A),!A)break;let Y=(p-1)*ce+P;v(be,Y,a,h+.004*Math.sin(y*1.72+p),y,1,1,1,0,0,B()*6.283),be.setColorAt(Y,X.copy(A).multiplyScalar(.96+.082*B()))}for(let P of[-1,1]){u(.119,.076,.015,V,a,h,P*(R-.011),!1),c([a,h,P*(R-.016)],[a,h,P*(R-.064)],.019,I,12);let y=new e.Mesh(new e.TorusGeometry(.027,.008,7,14),I);y.position.set(a,h,P*(R-.084)),y.rotation.x=Math.PI/2,M.add(y);let A=new e.Mesh(new e.TorusGeometry(.028,.007,7,14),ne);A.position.set(a,h,P*(R-.129)),A.rotation.y=Math.PI/2,M.add(A),c([a,h,P*(R-.149)],[a,h,P*(R-.224)],.015,I,12)}}de.count=ye,M.add(be,de);let s=d(o?256:512,o?256:512,(p,a,h)=>{p.fillStyle="#15649c",p.fillRect(0,0,a,h);for(let L=0;L<64;L++)for(let D=0;D<64;D++){let P=(D+L%2*.5)*a/64,y=L*h/64,A=a/256;p.fillStyle="rgba(7,28,53,.52)",p.beginPath(),p.arc(P+.25,y+.66,A*1.15,0,6.283),p.fill(),p.fillStyle="rgba(93,178,211,.68)",p.beginPath(),p.arc(P,y,A,0,6.283),p.fill()}}),C=n(16777215,.82,.018,{map:s,bumpMap:s,bumpScale:.0018}),E=d(1024,512,(p,a,h)=>{p.fillStyle="#dde8ec",p.fillRect(0,0,a,h),p.textAlign="center",p.textBaseline="middle",p.font="bold 194px Arial,sans-serif";for(let L=0;L<8;L++){let D=L%4*256,P=Math.floor(L/4)*256;p.fillStyle="#195580",p.fillRect(D+4,P+4,248,248),p.fillStyle="#f8f8f3",p.fillRect(D+9,P+9,238,238),p.fillStyle="#125482",p.fillText(String(L+1),D+128,P+145)}}),O=n(16777215,.55,.06,{map:E}),re=n(7376013,.27,.21,{emissive:3760745,emissiveIntensity:.44});function j(p,a,h,L,D){let y=r(.237,.237,O,a,h,L,0,D).geometry.attributes.uv;for(let A=0;A<y.count;A++)y.setXY(A,(p%4+y.getX(A))/4,(1-Math.floor(p/4)+y.getY(A))/2)}G(j,"number");for(let p=0;p<8;p++){let a=(p-3.5)*Ne,h=R+.91;u(.54,.011,.571,J,a,.005,h),u(.535,.032,.566,$,a,.026,h),u(.395,.052,.383,m,a,.059,h+.026),u(.372,.427,.338,$,a,.28,h+.026);for(let Y of[-1,1]){for(let fe of[-.236,.236])oe(a+Y*.217,.051,h+fe,.014,.018,V,6);u(.039,.404,.356,m,a+Y*.172,.282,h+.026),u(.053,.065,.724,V,a+Y*.165,.471,h-.148,!0).rotation.x=-.09,u(.044,.331,.066,V,a+Y*.169,.343,h-.212,!0).rotation.x=-.78,j(p,a+Y*.193,.272,h+.02,Y*Math.PI/2)}u(.445,.09,.415,$,a,.504,h+.009),j(p,a,.272,h+.198,0);let L=h-.257,D=.567,P=-.095;u(.62,.059,.812,w,a,D,L,!0).rotation.x=P,u(.606,.016,.795,m,a,D+.031,L-.003).rotation.x=P,r(.594,.78,C,a,D+.041,L-.004,-Math.PI/2+P);for(let Y of[-1,1]){let fe=a+Y*.258;u(.022,.014,.347,V,fe,D+.062,L+.186).rotation.x=P;for(let ve=0;ve<5;ve++)u(.02,.009,.017,I,fe,D+.06+ve*.006,L+.068+ve*.065,!1);u(.027,.154,.051,V,a+Y*.209,D+.134,L+.288).rotation.x=-.063,c([a+Y*.2,D+.193,L+.288],[a+Y*.236,D+.193,L+.288],.017,I),W([[a+Y*.19,.492,h-.442],[a+Y*.19,.405,h-.503],[a+Y*.19,.297,h-.635],[a+Y*.19,.259,h-.695],[a+Y*.19,.253,h-.814],[a+Y*.162,.253,h-.839]],.0165,I,14)}c([a-.165,.253,h-.839],[a+.165,.253,h-.839],.0165,I);let y=L+.215,A=-.535;u(.432,.041,.235,w,a,D+.13,y).rotation.x=A,r(.415,.222,C,a,D+.149,y-.011,-Math.PI/2+A);for(let Y=-3;Y<=3;Y++){let fe=Y*.026;u(.41,.006,.009,w,a,D+.153-Math.sin(A)*fe,y-.011+Math.cos(A)*fe,!1).rotation.x=A}u(.133,.021,.017,re,a,.448,h+.198,!1),l(a,h-.156,.62,.896),l(a,h-.725,.399,.246)}return{signal:re}}G(Lt,"makeBasin");function Dt(e,ee){for(let g of[...ee.children]){let z=g.userData.poolBins;if(!z||!g.isInstancedMesh)continue;let o=new Map,b=new e.Matrix4,n=new e.Color;for(let u=0;u<g.count;u++){g.getMatrixAt(u,b);let r=b.elements[12],d=b.elements[14],l=Math.floor((r+12.5)/z[0])+100*Math.floor((d+z[2])/z[1]);o.has(l)||o.set(l,[]),o.get(l).push(u)}for(let u of o.values()){let r=new e.InstancedMesh(g.geometry,g.material,u.length);for(let d=0;d<u.length;d++)g.getMatrixAt(u[d],b),r.setMatrixAt(d,b),g.instanceColor&&(g.getColorAt(u[d],n),r.setColorAt(d,n));r.castShadow=g.castShadow,r.receiveShadow=g.receiveShadow,r.userData.skipPoolMirror=g.userData.skipPoolMirror,r.computeBoundingSphere(),r.boundingSphere.radius+=.045,ee.add(r)}ee.remove(g),g.dispose()}let M=new Map;for(let g of ee.children){if(!g.isMesh||g.isInstancedMesh||Array.isArray(g.material)||g.userData.poolDynamic||g.material.isShaderMaterial||g.geometry.morphAttributes?.position)continue;let z=Object.keys(g.geometry.attributes).sort().join(",");if(!["normal,position,uv","normal,position"].includes(z))continue;let o=[g.material.uuid,g.castShadow,g.receiveShadow,g.renderOrder,g.layers.mask,!!g.userData.skipPoolMirror,!!g.userData.poolMirrorOnly,z].join(":");M.has(o)||M.set(o,[]),M.get(o).push(g)}let U=new e.Vector3,R=new e.Matrix3;for(let g of M.values()){if(g.length<2)continue;let z=g[0],o=z.geometry,b;if(g.every(n=>n.geometry===o))b=new e.InstancedMesh(o,z.material,g.length),g.forEach((n,u)=>{n.updateMatrix(),b.setMatrixAt(u,n.matrix)}),b.instanceMatrix.needsUpdate=!0,b.computeBoundingSphere();else{let n=0,u=0;for(let Q of g){let v=Q.geometry;n+=v.attributes.position.count,u+=v.index?.count||v.attributes.position.count}let r=new e.BufferGeometry,d=new Float32Array(n*3),l=new Float32Array(n*3),c=o.attributes.uv?new Float32Array(n*2):null,W=n>=65536?new Uint32Array(u):new Uint16Array(u),I=0,V=0;for(let Q of g){Q.updateMatrix(),R.getNormalMatrix(Q.matrix);let{position:v,normal:B,uv:J}=Q.geometry.attributes;for(let w=0;w<v.count;w++)U.fromBufferAttribute(v,w).applyMatrix4(Q.matrix).toArray(d,3*(I+w)),U.fromBufferAttribute(B,w).applyNormalMatrix(R).toArray(l,3*(I+w)),c&&(c[(I+w)*2]=J.getX(w),c[(I+w)*2+1]=J.getY(w));let $=Q.geometry.index;if($)for(let w=0;w<$.count;w++)W[V++]=I+$.getX(w);else for(let w=0;w<v.count;w++)W[V++]=I+w;I+=v.count}r.setAttribute("position",new e.BufferAttribute(d,3)),r.setAttribute("normal",new e.BufferAttribute(l,3)),c&&r.setAttribute("uv",new e.BufferAttribute(c,2)),r.setIndex(new e.BufferAttribute(W,1)),r.computeBoundingSphere(),b=new e.Mesh(r,z.material)}b.name=z.material.name||z.name||"泳馆 · 固定构件",b.castShadow=z.castShadow,b.receiveShadow=z.receiveShadow,b.renderOrder=z.renderOrder,b.layers.mask=z.layers.mask,b.userData.skipPoolMirror=z.userData.skipPoolMirror,b.userData.poolMirrorOnly=z.userData.poolMirrorOnly;for(let n of g)ee.remove(n);ee.add(b)}}G(Dt,"batchPoolStatics");function Rt(e,ee,M,U){let{RIGHT:R,group:g,finish:z,box:o,plane:b,mat:n,canvas:u,tube:r,cylinderBetween:d,collision:l,steel:c,steelDark:W,mobile:I,rnd:V,cabinetLight:Q}=ee,v=14.83,B=-.45,J=R-v,$=4.55,w=3.25,m=1.18,ie=2.19,S=B-$/2,oe=B+$/2,le=B-m/2-.075,we=B+m/2+.075,ze=n(14865853,.82),q=n(9939884,.46,.28),se=n(4018522,.58,.27),he=n(14867145,.55,.033),ce=n(14674407,.51,.08),me=n(2174256,.87),pe=z(n(14602169,.71,.03),"wall"),Me=n(2258049,.44,.09);for(let[i,x]of[[S,le],[we,oe]])o(.15,w,x-i,pe,v,w/2,(i+x)/2),l(v,(i+x)/2,.15,x-i),o(.19,.087,x-i,q,v,.05,(i+x)/2),o(.026,.9,x-i-.029,ce,v-.085,.546,(i+x)/2,!1),o(.034,.036,x-i-.016,Me,v-.089,1.012,(i+x)/2,!1);o(.15,w-ie-.05,we-le,pe,v,(w+ie+.05)/2,B,!0);for(let i of[S,oe])o(J,w,.15,pe,(R+v)/2,w/2,i),l((R+v)/2,i,J,.15),o(J,.091,.19,q,(R+v)/2,.047,i),o(J,.9,.18,ce,(R+v)/2,.546,i,!1),o(J,.036,.188,Me,(R+v)/2,1.012,i,!1),o(.138,w,.19,q,v+.03,w/2,i);o(J,.13,$,ze,(R+v)/2,w+.05,B,!1),o(.233,.085,$+.19,se,v-.023,w-.045,B),o(.27,.083,$+.2,ce,v-.028,w+.029,B);for(let i of[S,oe])o(J,.108,.243,q,(R+v)/2,w-.025,i);let be=et(e,{x:v,z:B,width:m,height:ie,rotation:Math.PI/2,room:null,label:"器材展示间",swing:-1,style:"light",wallDepth:.15});g.add(be.group),M.push(be);let T=u(768,192,(i,x,_)=>{i.fillStyle="#174c58",i.fillRect(0,0,x,_),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#e4f4f2",i.font='600 91px "PingFang SC",Arial,sans-serif',i.fillText("训练器材",x*.56,_*.5),i.lineCap="round",i.lineWidth=6,i.strokeStyle="#9ad2cf";for(let H of[86,105,124])i.beginPath(),i.moveTo(57,H),i.bezierCurveTo(84,H-16,104,H+17,132,H),i.stroke();i.fillStyle="#f2d8a6",i.beginPath(),i.arc(95,60,11,0,Math.PI*2),i.fill()}),ne=new e.MeshBasicMaterial({map:T});o(.036,.343,1.31,se,v-.093,2.565,B),b(1.27,.3175,ne,v-.112,2.565,B,0,-Math.PI/2);for(let i of[S,oe])o(1.19,.312,.031,se,(R+v)/2,2.134,i+Math.sign(i-B)*.087),b(1.152,.288,ne,(R+v)/2,2.134,i+Math.sign(i-B)*.104,0,i>B?0:Math.PI);function ae(i){return i.onBeforeCompile=x=>{x.uniforms.earlyLamp=Q,x.vertexShader=`varying vec3 vEquipment;
`+x.vertexShader.replace("#include <project_vertex>",`
       vec4 gearCoord=vec4(transformed,1.);
       #ifdef USE_INSTANCING
          gearCoord=instanceMatrix*gearCoord;
       #endif
       vEquipment=(modelMatrix*gearCoord).xyz;
       #include <project_vertex>`),x.fragmentShader=`uniform float earlyLamp; varying vec3 vEquipment;
`+x.fragmentShader.replace("#include <opaque_fragment>",`
        float fromShelf=mod(vEquipment.y-.230,.502);
        float frontLip=.39+.61*smoothstep(.0,.096,fromShelf);
        float topShade=.73+.27*smoothstep(.0,.24,.502-fromShelf);
        float inCabinet=smoothstep(16.06,16.52,vEquipment.x)*(1.-smoothstep(.96,1.14,abs(vEquipment.z-.118)));
        float lit=mix(.54,.92,earlyLamp);
        outgoingLight*=lit*mix(1.,frontLip*topShade,inCabinet);
        #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"pool-gear-shelf",i}G(ae,"gearFinish");let de=ae(n(10201514,.51,.42)),ye=ae(n(14278619,.64,.028)),X=17.298,s=.118,C=.63,E=2.105;for(let i of[-1,1])for(let x of[-1,1]){let _=X+x*(C/2-.024),H=s+i*(E/2-.024);if(o(.069,.03,.066,se,_,.015,H),o(.041,2.086,.041,de,_,1.064,H),o(.045,.019,.046,me,_,2.116,H),x<0)for(let Z=0;Z<17;Z++)o(.003,.022,.011,se,_-.021,.162+Z*.115,H,!1)}for(let i of[-1,1])d([X+.27,.225,s+i*.972],[X+.27,1.745,s-i*.972],.01,de,7);let O=new e.Group;g.add(O);let re=[.215,.713,1.216,1.723];for(let i=0;i<4;i++){let x=re[i],_=i===2?O:g;o(C-.048,.035,E-.1,ye,X,x,s,!0,_),o(.028,.062,E-.09,de,X-C*.45,x-.008,s,!0,_),o(.018,.044,E-.097,se,X+C*.45,x-.005,s,!0,_);for(let H of[-1,1]){let Z=s+H*(E/2-.074);o(C-.021,.024,.031,se,X,x-.036,Z),o(C-.056,.025,.023,de,X,x-.054,Z,!0,_)}if(i<3){d([X+.056,x+.267,s-.987],[X+.056,x+.267,s+.987],.009,W,8,_);for(let H of[-1,1])o(.027,.267,.016,de,X+.056,x+.139,s+H*.989,!0,_)}}r([[X-.287,1.218,s-.158],[X-.348,1.216,s-.142],[X-.353,1.216,s+.142],[X-.287,1.218,s+.158]],.013,c,14,O);let j=new e.Shape;j.moveTo(-.105,0),j.quadraticCurveTo(-.134,.002,-.134,.033),j.bezierCurveTo(-.134,.148,-.119,.203,-.133,.291),j.bezierCurveTo(-.133,.446,.133,.446,.133,.291),j.bezierCurveTo(.119,.203,.134,.148,.134,.033),j.quadraticCurveTo(.134,.002,.105,0),j.bezierCurveTo(.047,.032,-.047,.032,-.105,0);for(let i of[-1,1]){let x=new e.Path,_=i*.062,H=.326,Z=G((xe,Ze)=>[_+xe,H+Ze-i*xe*.137],"at");x.moveTo(...Z(-.024,-.019)),x.lineTo(...Z(.024,-.019)),x.bezierCurveTo(...Z(.049,-.019),...Z(.049,.019),...Z(.024,.019)),x.lineTo(...Z(-.024,.019)),x.bezierCurveTo(...Z(-.049,.019),...Z(-.049,-.019),...Z(-.024,-.019)),j.holes.push(x)}let p=new e.ExtrudeGeometry(j,{depth:.031,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:I?6:13});p.translate(0,0,-.0155);let a=u(I?256:512,I?384:768,(i,x,_)=>{i.fillStyle="#f2f4f3",i.fillRect(0,0,x,_);let H=i.getImageData(0,0,x,_);for(let Z=0;Z<H.data.length;Z+=4){let xe=(V()-.5)*17;V()<.047&&(H.data[Z]-=32,H.data[Z+1]-=32,H.data[Z+2]-=32),H.data[Z]+=xe,H.data[Z+1]+=xe,H.data[Z+2]+=xe}i.putImageData(H,0,0),i.strokeStyle="rgba(49,62,62,.34)",i.lineWidth=x*.008;for(let Z=0;Z<3;Z++){let xe=_*(.77+.035*Z);i.beginPath(),i.moveTo(-7,xe),i.bezierCurveTo(x*.32,xe-_*.096,x*.73,xe+_*.062,x+7,xe-_*.025),i.stroke()}i.lineWidth=x*.013,i.lineCap="round";for(let Z=0;Z<3;Z++){let xe=_*(.384+Z*.024);i.beginPath(),i.moveTo(.413*x,xe),i.bezierCurveTo(.491*x,xe-.033*_,.514*x,xe+.026*_,.586*x,xe-.008*_),i.stroke()}i.fillStyle="rgba(71,82,79,.21)";for(let Z of[0,1])for(let xe=0;xe<7;xe++){let Ze=x*(Z?.912:.088),$e=_*(.365+xe*.034);i.beginPath(),i.ellipse(Ze,$e,x*.047,_*.007,Z?.183:-.183,0,Math.PI*2),i.fill()}});a.repeat.set(1/.282,1/.425),a.offset.set(.5,.018);let h=[2522807,14646840,3976876,14395955,3315136,14798441].map(i=>ae(n(i,.87,0,{map:a,bumpMap:a,bumpScale:4e-4}))),L=u(64,64,(i,x,_)=>{let H=i.createRadialGradient(32,32,1,32,32,31);H.addColorStop(0,"rgba(29,37,35,.63)"),H.addColorStop(.4,"rgba(36,37,30,.33)"),H.addColorStop(1,"rgba(31,39,29,0)"),i.fillStyle=H,i.fillRect(0,0,x,_)}),D=new e.MeshBasicMaterial({map:L,depthWrite:!1,transparent:!0});for(let i=0;i<3;i++){let x=i===2?O:g,_=re[i]+.022;o(.016,.024,E-.152,q,X-.069,_+.009,s,!1,x);for(let H=0;H<6;H++){let Z=new e.Mesh(p,h[(H+i*2)%h.length]);Z.position.set(X-.033,_,s+(H-2.5)*.312),b(.226,.342,D,X-.041,_-.002,s+(H-2.5)*.312,-Math.PI/2,0,0,x),Z.rotation.set(0,-Math.PI/2,.225+(V()-.5)*.012,"ZXY"),Z.rotation.z*=-1,Z.castShadow=Z.receiveShadow=!0,x.add(Z)}}l(X-.175,s,C+.395,E+.02),l(X-.554,s,.147,.4);let P=!1,y=0,A=!1,Y=!1,fe=new e.Vector3(X-.5,1.235,s);U.push({point:fe,range:1.83,sound:"drawer",get disabled(){return!Y},get label(){return P?"推回浮板托盘":"拉出浮板托盘"},activate(){P=!P}});let ve=u(128,128,(i,x,_)=>{i.fillStyle="#e6eded",i.fillRect(0,0,x,_),i.fillStyle="#b7bbba";for(let H=0;H<128;H+=3)i.fillRect(H,0,1,128),i.fillRect(0,H,128,1);i.fillStyle="#8b9090";for(let H=0;H<128;H+=32)i.fillRect(H,0,1,128)});ve.repeat.set(8,4);let Ie=ae(n(2319988,.92,0,{map:ve,bumpMap:ve,bumpScale:48e-5})),Be=ae(n(14865070,.82));for(let i=0;i<3;i++){let x=s+(i-1)*.594;d([X-.177,1.85,x],[X+.159,1.85,x],.109,Ie,19);for(let H of[-.132,.105])d([X+H,1.85,x],[X+H+.027,1.85,x],.111,Be,19);let _=[];for(let H=0;H<86;H++){let Z=H*.191,xe=.022+92e-5*H;_.push([X-.178,1.85+Math.sin(Z)*xe,x+Math.cos(Z)*xe])}r(_,.0023,se,I?36:68),r([[X-.122,1.954,x],[X-.114,1.994,x],[X-.08,2.002,x],[X+.08,2.002,x],[X+.115,1.994,x],[X+.121,1.954,x]],.0085,Be,22)}let Le=16.22,Se=S+.436;o(.571,.071,.483,se,Le,.097,Se);for(let i of[-.259,.259])for(let x of[-.218,.218]){let _=Le+i,H=Se+x;d([_,.056,H],[_,.709,H],.012,c,8),d([_-.012,.043,H],[_+.012,.043,H],.043,me,10)}for(let i of[.18,.42,.697])for(let x of[-1,1])d([Le-.262,i,Se+x*.218],[Le+.262,i,Se+x*.218],.012,de,8),d([Le+x*.259,i,Se-.22],[Le+x*.259,i,Se+.22],.012,de,8);for(let i=0;i<10;i++){let x=Le+(i%5-2)*.09,_=Se+(Math.floor(i/5)-.5)*.122,H=1.38+V()*.19,Z=(i%5-2)*.023;r([[x,.135,_],[x+Z*.5,.69,_+.023],[x+Z,.94,_+.055],[x+Z*1.55,H,_+.09]],.04,h[(i+1)%h.length],13),d([x+Z*1.55,H-.002,_+.09],[x+Z*1.55,H+.002,_+.09],.039,h[(i+1)%h.length],10)}l(Le,Se,.66,.58);let Fe=n(15069678,.39,.03,{emissive:15004658,emissiveIntensity:3.2}),Oe=(v+R)/2;o(.372,.049,1.23,q,Oe,w-.045,B,!1),o(.318,.037,1.126,Fe,Oe,w-.086,B,!1);let Ke=new e.PointLight(16773336,8.75,4.18,2);Ke.position.set(Oe-.13,w-.37,B),g.add(Ke);let Ve=15.35,qe=S+.114,Ue=1.343;o(.128,.172,.025,se,Ve,Ue,qe-.013),o(.121,.165,.018,ce,Ve,Ue,qe+.007);let De=o(.086,.116,.026,he,Ve,Ue,qe+.021);De.userData.poolDynamic=!0,De.rotation.x=-.147;let Ae=n(10871473,.33,.02,{emissive:5489576,emissiveIntensity:1.1});o(.026,.005,.005,Ae,Ve,Ue+.074,qe+.016,!1);let Ce=!0;U.push({point:new e.Vector3(Ve,Ue,qe+.041),range:1.42,get disabled(){return!Y},get label(){return Ce?"关闭器材灯":"打开器材灯"},activate(){Ce=!Ce,Q.value=Ce?1:0,Ke.intensity=Ce?8.75:0,De.rotation.x=Ce?-.147:.147,Fe.emissiveIntensity=Ce?3.2:.015,Ae.emissiveIntensity=Ce?1.1:.04,A=!0}});function Xe(i){let x=e.MathUtils.clamp(y+(P?1:-1)*i*1.7,0,1);if(x===y)return!1;y=x;let _=y*y*(3-2*y);return O.position.x=-.337*_,fe.x=X-.406-.337*_,A=!0,!0}return G(Xe,"update"),{update:Xe,track(i){Y=i.x>v+.02&&i.z>S&&i.z<oe},consumeShadowDirty(){let i=A;return A=!1,i}}}G(Rt,"makeEquipment");function It(e,ee,M,U,R,g){let{H:z,Z:o,LEFT:b,RIGHT:n,group:u,box:r,plane:d,mat:l,canvas:c,cylinderBetween:W,tube:I,collision:V,steel:Q,steelDark:v,floorMat:B,mobile:J,rnd:$}=ee,w=l(13876119,.71,.03),m=l(15000273,.67,.055),ie=l(3294793,.83,.09),S=l(11906458,.38,.32),oe=l(3621960,.84),le=l(13585454,.62,.037),we=l(16052707,.54,.018),ze=l(13880503,.82,.024),q=l(16317695,.42,.06,{emissive:15858687,emissiveIntensity:1.54});for(let s of[-1,1]){let C=s<0?b:n,E=s*o;r(.148,.072,2*o-.04,w,C-s*.07,z-.113,0,!1),r(.084,.038,2*o-.35,m,C-s*.041,z-.176,0,!1),r(n-b-.12,.072,.148,w,(b+n)/2,z-.113,E-s*.07,!1),r(n-b-.34,.038,.084,m,(b+n)/2,z-.176,E-s*.041,!1)}for(let s of[-24,-14,-4,6,16,26]){let C=z-.87;r(.104,.243,2.46,w,n-.052,C,s,!1),r(.037,.182,2.352,ie,n-.11,C,s,!1);for(let E=-2;E<=2;E++)r(.036,.013,2.33,S,n-.136,C+E*.035,s,!1).rotation.z=-.265;for(let E=-2;E<=2;E++)r(.013,.195,.023,m,n-.148,C,s+E*.58,!1)}for(let s of[.114,1.237])r(.058,.023,2*o-.1,w,n-.052,s,0,!1),r(.071,.018,2*o-.12,m,b+.061,s,0,!1),r(n-b-.1,.023,.064,w,(b+n)/2,s,-o+.054,!1);let se=c(192,768,(s,C,E)=>{s.fillStyle="#c79865",s.fillRect(0,0,C,E);for(let re=0;re<360;re++){let j=$()*C,p=$()*E;s.strokeStyle=$()>.36?"rgba(88,44,18,.14)":"rgba(249,210,137,.32)",s.lineWidth=.29+1.6*$(),s.beginPath(),s.moveTo(j,p),s.bezierCurveTo(j+7*$(),p+42,j-8*$(),p+73,j+3*$(),p+188*$()),s.stroke()}let O=s.getImageData(0,0,C,E);for(let re=0;re<O.data.length;re+=4){let j=($()-.5)*12;O.data[re]+=j,O.data[re+1]+=j,O.data[re+2]+=j}s.putImageData(O,0,0)});se.repeat.set(1,3);let he=l(15852233,.51,.02,{map:se,bumpMap:se,bumpScale:75e-5}),ce=l(9015693,.43,.52),me=[-18,-7,8,18];for(let s of me){let C=n-.76;for(let E=0;E<4;E++){let O=C+(E-1.5)*.128;r(.115,.041,2.213,he,O,.462,s);for(let re of[-.797,.797])W([O,.481,s+re],[O,.484,s+re],.0065,v,8)}for(let E of[-.797,.797]){r(.5,.032,.081,ce,C,.427,s+E),r(.477,.033,.092,ce,C,.024,s+E);for(let O of[-.184,.184])r(.047,.382,.065,ce,C+O,.225,s+E),r(.072,.023,.091,oe,C+O,.012,s+E)}r(.047,.046,1.598,ce,C,.194,s);for(let E of[-.797,.797])r(.369,.04,.052,ce,C,.194,s+E);V(C,s,.52,2.236)}function pe(s,C,E,O=1.69){r(.038,.73,.085,v,s+E*.114,O,C);for(let a of[-.205,.208])r(.051,.072,.52,ce,s+E*.125,O+a,C);for(let a of[-.179,.179])I([[s+E*.124,O-.337,C+a],[s,O-.38,C+a],[s-E*.072,O-.366,C+a],[s-E*.093,O-.3,C+a]],.012,Q,10);let p=new e.Mesh(new e.TorusGeometry(.328,.078,12,52),le);p.rotation.y=Math.PI/2,p.position.set(s,O,C),p.castShadow=p.receiveShadow=!0,u.add(p);for(let a=0;a<4;a++){let h=a*Math.PI/2+Math.PI/4,L=new e.Mesh(new e.TorusGeometry(.328,.078+.0018,12,8,.364),we);L.rotation.set(0,Math.PI/2,h-.182),L.position.set(s,O,C),L.castShadow=L.receiveShadow=!0,u.add(L);let D=[];for(let P=0;P<6;P++){let y=h+P*(Math.PI/2)/5,A=Math.sin(P*Math.PI/5);D.push([s-E*(.035+.045*A),O+(.328+.078+.057*A)*Math.sin(y)-.029*A,C-(.328+.078+.057*A)*Math.cos(y)])}I(D,.0068,ze,12)}}G(pe,"ring");for(let s of[-10.5,10.6])pe(n-.173,s,1),V(n-.126,s,.244,.91);for(let s of[M[1],M[4]])pe(-15.213,s,-1,1.653),V(-15.244,s,.251,.952);let Me=c(768,304,(s,C,E)=>{s.fillStyle="#f5f1e5",s.fillRect(0,0,C,E),s.fillStyle="#286672",s.fillRect(0,0,19,E),s.font='600 83px "PingFang SC",Arial,sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("标准泳池",C*.51,98),s.fillStyle="#667971",s.font='500 56px "PingFang SC",Arial,sans-serif',s.fillText("水深 1.2 至 1.8 米",C*.51,217)}),be=l(15987697,.48,.032,{map:Me});for(let s of[M[2],M[3]])r(.035,.221,.55,v,-15.349,1.635,s),d(.526,.208,be,-15.33,1.635,s,0,Math.PI/2);let T=14.35,ne=-23.92,ae=l(13983287,.48,.017),de=l(14539724,.44,.22);for(let s of[-1,1]){let C=ne+s*.338;for(let E of[-1,1]){let O=T+E*.51;r(.126,.018,.103,oe,O,.01,C),W([O,.014,C],[T+E*.306,1.215,C],.022,Q,12)}W([T-.464,.303,C],[T+.359,.961,C],.014,v),I([[T-.279,1.16,C],[T-.284,1.48,C],[T-.236,1.528,C],[T+.246,1.528,C],[T+.287,1.463,C],[T+.297,1.155,C]],.017,Q,20)}for(let s=0;s<4;s++){let C=.22+s*.239,E=T-.51+C*.169;r(.128,.034,.67,de,E,C,ne);for(let O of[-.029,.029])r(.022,.008,.615,oe,E+O,C+.02,ne,!1)}r(.64,.059,.707,de,T,1.204,ne);for(let s=0;s<6;s++)r(.089,.021,.667,ae,T-.251+s*.101,1.245,ne);for(let s of[-1,1])W([T+.29,1.218,ne+s*.216],[T+.352,1.709,ne+s*.216],.017,v);for(let s=0;s<3;s++)r(.038,.094,.653,ae,T+.293+s*.013,1.433+s*.11,ne).rotation.z=-.12;V(T,ne,1.16,.786);let ye=l(13746854,.72),X=l(6908770,.43,.31);r(6,.16,4.25,ye,R,-.082,o+2.11,!1),d(6,4.19,B(6,4.19,"indoorTile",1.5,16777215),R,.002,o+2.099),r(6,.14,4.35,m,R,3.18,o+2.16,!1);for(let s of[-1,1])r(.24,3.2,4.36,ye,R+s*2.82,1.6,o+2.16,!1),r(.32,3.17,.386,ye,R+s*1.714,1.58,o+2.82,!1);d(6.04,3.27,U,R,1.62,o+4.135,0,Math.PI);for(let s=-3;s<=3;s++)r(.057,3.172,.046,X,R+s*.847,1.586,o+4.023,!1);for(let s of[.091,.918,2.48])r(5.71,.05,.053,X,R,s,o+4.019,!1);return r(1.12,.032,.24,q,R,3.081,o+1.33,!1),{benchZ:me,chair:{x:T,z:ne}}}G(It,"makeDeck");function Bt(e,ee,M,U){let{Z:R,group:g,box:z,plane:o,mat:b,canvas:n,collision:u,cylinderBetween:r,steelDark:d,steel:l,mobile:c}=ee,W=b(6978430,.47,.47),I=b(1319724,.77,.03),V=b(2638666,.51,.46),Q=b(1056038,.4,.15),v=b(11583684,.52,.065),B=n(c?512:960,c?160:300,()=>{});B.wrapS=B.wrapT=e.ClampToEdgeWrapping;let J=new e.MeshBasicMaterial({map:B,toneMapped:!1}),$=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],w=B.image,m=w.getContext("2d"),ie=w.width/960,S=0,oe=0,le=0,we=-1,ze=1,q=G(()=>S===1?Math.min(performance.now()-oe,5999999):le,"clock"),se=G(()=>["开始计时","停止计时","计时归零"][S],"name");function he(j,p,a,h,L){m.save(),m.translate(j,p),a&&m.rotate(Math.PI*.5),m.beginPath(),m.moveTo(-33,0),m.lineTo(-27,-6.35),m.lineTo(27,-6.35),m.lineTo(33,0),m.lineTo(27,6.35),m.lineTo(-27,6.35),m.closePath(),h&&(m.shadowColor=L,m.shadowBlur=6*ie),m.fillStyle=h?L:"#243338",m.fill(),m.restore()}G(he,"segment");function ce(j,p,a,h){let L=$[+a];for(let[D,P,y,A]of[["a",0,-76,0],["b",38,-38,1],["c",38,38,1],["d",0,76,0],["e",-38,38,1],["f",-38,-38,1],["g",0,0,0]])he(j+P,p+y,A,L.includes(D),h)}G(ce,"digit");function me(j=!1){let p=Math.floor(q()/100);if(p===we&&!j)return!1;we=p;let a=Math.floor(p/10),h=String(Math.floor(a/60)).padStart(2,"0")+String(a%60).padStart(2,"0")+String(p%10);m.setTransform(ie,0,0,ie,0,0);let L=m.createLinearGradient(0,0,0,300);L.addColorStop(0,"#10232c"),L.addColorStop(1,"#09161d"),m.fillStyle=L,m.fillRect(0,0,960,300),m.fillStyle="#3f6374",m.fillRect(39,80,882,2),m.font='600 35px "PingFang SC",sans-serif',m.fillStyle="#d5e9eb",m.textAlign="left",m.fillText("训 练 计 时",39,57),m.font="500 25px Arial,sans-serif",m.fillStyle="#91afbd",m.fillText("50 M",256,55);let D=["#aee5eb","#ffd482","#ffeeab"][S];m.save(),m.fillStyle=["#aee5eb","#8ceac2","#ffba75"][S],m.font='600 30px "PingFang SC",sans-serif',m.textAlign="right",m.fillText(["准备","计时中","已停止"][S],919,56),m.beginPath(),m.arc(790,44,8,0,Math.PI*2),m.fill(),m.restore();let P=[183,296,450,563,720];for(let y=0;y<h.length;y++)ce(P[y],188,h[y],D);m.fillStyle=D;for(let[y,A]of[[370,149],[370,226],[639,261]])m.beginPath(),m.arc(y,A,9,0,Math.PI*2),m.fill();return m.font="500 27px Arial,sans-serif",m.fillStyle="#90adbc",m.textAlign="center",m.fillText("s",817,270),B.needsUpdate=!0,!0}G(me,"draw"),me(!0);let pe=4.11;for(let j of[-2.69,-1.31,1.31,2.69])z(.113,2.16,.228,d,j,pe,-R+.117);z(7.1,2.355,.21,V,0,pe,-R+.275),z(7.018,2.256,.055,I,0,pe,-R+.406,!1),o(6.86,2.143,J,0,pe,-R+.437,0);for(let j of[pe-1.166,pe+1.166])z(7.13,.036,.262,W,0,j,-R+.301,!1);for(let j of[-1,1])for(let p=0;p<5;p++)z(.015,.029,.023,W,j*3.498,pe-1+p*.5,-R+.438,!1);let Me=n(96,96,(j,p,a)=>{let h=j.createRadialGradient(p/2,a/2,5,p/2,a/2,47);h.addColorStop(0,"rgba(22,21,15,.44)"),h.addColorStop(1,"rgba(16,20,18,0)"),j.fillStyle=h,j.fillRect(0,0,p,a)}),be=new e.MeshBasicMaterial({map:Me,transparent:!0,depthWrite:!1}),T=11.72,ne=26.61;z(.42,.025,.388,I,T,.014,ne),z(.402,.027,.368,d,T,.04,ne),z(.155,.105,.145,V,T,.094,ne),z(.115,.827,.108,v,T,.545,ne);for(let j of[-1,1]){z(.018,.817,.12,W,T+j*.066,.55,ne);for(let p of[-.125,.125])r([T+j*.152,.046,ne+p],[T+j*.152,.064,ne+p],.013,l,6)}o(.9,.86,be,T,.003,ne);let ae=new e.Group;ae.position.set(T,1.047,ne),ae.rotation.order="YXZ",ae.rotation.set(-.68,.47,0,"YXZ"),g.add(ae);let de=G((j,p,a,h,L,D,P,y=!0)=>z(j,p,a,h,L,D,P,y,ae),"hbox");de(.515,.319,.101,V,0,0,-.036),de(.498,.302,.021,W,0,0,.02),de(.48,.279,.015,Q,0,0,.038),o(.446,.139,J,0,.048,.047,0,0,0,ae);for(let j of[-.218,.218]){let p=new e.Mesh(new e.CircleGeometry(.0053,12),v);p.position.set(j,-.096,.047),ae.add(p)}let ye=b(2130550,.41,.083,{emissive:1077607,emissiveIntensity:.43});de(.28,.077,.023,I,0,-.077,.056);let X=de(.266,.063,.023,ye,0,-.077,.071),s=n(512,96,()=>{}),C=new e.MeshBasicMaterial({map:s,transparent:!0,depthWrite:!1}),E=o(.242,.045,C,0,-.077,.083,0,0,0,ae);function O(){let j=s.image.getContext("2d");j.clearRect(0,0,512,96),j.fillStyle="#f3f8f6",j.textBaseline="middle",j.textAlign="center",j.font='600 63px "PingFang SC",Arial,sans-serif',j.fillText(se(),256,51),s.needsUpdate=!0,ye.color.setHex([2460794,14378810,4613748][S]),ye.emissive.copy(ye.color),U.emissive.setHex([3368564,3991713,16745025][S]),U.emissiveIntensity=S?1.9:.44}G(O,"setConsole"),O(),u(T,ne,.624,.488),M.push({point:new e.Vector3(T,1.046,ne),range:2.55,get label(){return se()},activate(){S===0?(S=1,oe=performance.now(),le=0):S===1?(le=q(),S=2):(le=0,S=0),ze=0,O(),me(!0)}});function re(j){let p=!1;if(ze<1){ze=Math.min(1,ze+j*5.5);let a=.009*Math.sin(ze*Math.PI);X.position.z=.071-a,E.position.z=.083-a,p=!0}return S===1&&(q()>=5999999?(le=5999999,S=2,O(),p=me(!0)):p=me()||p),p}return G(re,"update"),{update:re}}G(Bt,"makeStopwatch");function Xo(e,ee={}){let M=new e.Group;M.name="恒温游泳馆 · 代表性室内参观";let U=ee.indoorTile?.quality==="mobile",R=[],g=[],z=[],o=25,b=50,n=o/2,u=b/2,r=-21.2,d=17.7,l=30.6,c=6.66,W=St(e,U),I={value:0},V={value:new e.Vector3(0,0,-20)},Q={value:1},v=kt({H:c,LEFT:r,RIGHT:d,Z:l,field:W,clock:I,pulse:V,cabinetLight:Q}),B={minX:r+.25,maxX:d-.25,minZ:-l+.24,maxZ:l+.6},J={x:15.25,z:28.65,yaw:-.7,pitch:-.024},$=8612997,w=G(()=>($=Math.imul($,1664525)+1013904223>>>0,$/4294967296),"rnd"),m=G((t,f=.8,k=0,F={})=>new e.MeshStandardMaterial({color:t,roughness:f,metalness:k,...F}),"mat"),ie=new e.BoxGeometry(1,1,1),S=G((t,f,k,F,N,K,te,ue=!0,Pe=M)=>{let ge=new e.Mesh(ie,F);return ge.scale.set(t,f,k),ge.position.set(N,K,te),ge.receiveShadow=!0,ge.castShadow=ue,Pe.add(ge),ge},"box"),oe=G((t,f,k,F,N,K,te=-Math.PI/2,ue=0,Pe=0,ge=M)=>{let Re=new e.Mesh(new e.PlaneGeometry(t,f),k);return Re.position.set(F,N,K),Re.rotation.set(te,ue,Pe),Re.receiveShadow=!0,ge.add(Re),Re},"plane"),le=G((t,f,k,F)=>g.push({minX:t-k/2,maxX:t+k/2,minZ:f-F/2,maxZ:f+F/2}),"collision"),we=G((t,f,k,F=!0)=>{let N=document.createElement("canvas");N.width=t,N.height=f;let K=N.getContext("2d");k(K,t,f);let te=new e.CanvasTexture(N);return te.colorSpace=F?e.SRGBColorSpace:e.NoColorSpace,te.wrapS=te.wrapT=e.RepeatWrapping,te.anisotropy=8,te},"canvas"),ze=we(256,256,(t,f,k)=>{t.fillStyle="#e2dacc",t.fillRect(0,0,f,k);let F=t.getImageData(0,0,f,k);for(let N=0;N<F.data.length;N+=4){let K=(w()-.5)*7;F.data[N]+=K,F.data[N+1]+=K,F.data[N+2]+=K}t.putImageData(F,0,0)}),q=we(512,512,(t,f,k)=>{t.fillStyle="#c8c0ad",t.fillRect(0,0,f,k);let F=t.getImageData(0,0,f,k);for(let N=0;N<F.data.length;N+=4){let K=(w()-.5)*19;F.data[N]+=K,F.data[N+1]+=K,F.data[N+2]+=K}t.putImageData(F,0,0);for(let N=0;N<5300;N++){let K=110+~~(w()*90);t.fillStyle="rgba("+K+","+(K-3)+","+(K-8)+","+(.13+w()*.23)+")",t.fillRect(w()*f,w()*k,.2+w()*2,.2+w()*2)}t.strokeStyle="#9a9386",t.lineWidth=3,t.strokeRect(1,1,f-2,k-2),t.strokeStyle="rgba(255,255,255,.4)",t.lineWidth=1,t.strokeRect(3,3,f-6,k-6)}),se=G((t,f,k,F)=>{if(!t)return null;let N=bt(e,t);return N.wrapS=N.wrapT=e.RepeatWrapping,N.repeat.set(f/F,k/F),N},"cloneTex"),he=G((t,f,k="indoorTile",F=1.5,N=16777215)=>{let K=ee[k]||{},te=se(K.diff,t,f,F)||se(q,t,f,.52),ue=se(K.normal,t,f,F),Pe=se(K.rough,t,f,F);return m(N,.76,.025,{map:te,normalMap:ue,normalScale:new e.Vector2(.62,.62),roughnessMap:Pe,bumpMap:ue?null:te,bumpScale:ue?0:.003})},"floorMat"),ce=v(m(16774629,.9,0,{map:ze}),"wall"),me=v(m(15257510,.83),"wall"),pe=m(11837313,.78),Me=v(m(15587513,.5,.04),"column"),be=m(11459039,.48,.045,{emissive:9286585,emissiveIntensity:.52}),T=m(11720669,.56,.04,{emissive:9550277,emissiveIntensity:.72}),ne=m(11380631),ae=v(m(15589317,.44,.038),"rim"),de=m(7437947,.9),ye=m(4215379,.87),X=m(15525319,.6,.12),s=v(m(16053227,.125,.94),"steel"),C=m(6847360,.34,.7),E=m(2452644,.47,.05),O=new e.MeshBasicMaterial({color:new e.Color().setRGB(14.5,14.8,15.5),toneMapped:!1}),re=new e.MeshBasicMaterial({color:12967644}),j=m(6917780,.62,.25),p=m(15855328,.5,.12),a=d-r,h=(r+d)/2;function L(t,f,k,F){S(t,.23,f,ne,k,-.125,F,!1),oe(t,f,v(he(t,f,"indoorTile",1.5,16378321),"deck"),k,0,F)}G(L,"deck"),L(-n-r,2*u,(r-n)/2,0),L(d-n,2*u,(d+n)/2,0),L(a,l-u,h,(l+u)/2),L(a,l-u,h,-(l+u)/2);let D=-.075;for(let t of[-1,1])S(.29,.028,b+.55,ye,t*(n+.4),-.008,0,!1),S(o+.5,.028,.29,ye,0,-.008,t*(u+.4),!1);let P=new e.Object3D,y=G((t,f,k,F,N,K,te,ue,Pe=0,ge=0,Re=0)=>{P.position.set(k,F,N),P.scale.set(K,te,ue),P.rotation.set(Pe,ge,Re),P.updateMatrix(),t.setMatrixAt(f,P.matrix)},"addInstance"),A=Math.ceil((b+.49)/.041),Y=Math.ceil((o+.49)/.041),fe=new e.InstancedMesh(ie,X,2*(A+Y)),ve=0;for(let t of[-1,1]){for(let f=0;f<A;f++)y(fe,ve++,t*(n+.4),.01,-u-.245+(f+.5)*(b+.49)/A,.277,.016,.03);for(let f=0;f<Y;f++)y(fe,ve++,-n-.245+(f+.5)*(o+.49)/Y,.01,t*(u+.4),.03,.016,.277)}fe.userData.skipPoolMirror=!0,fe.receiveShadow=!0,M.add(fe),le(0,0,o+.09,b+.09);for(let t of[-1,1])for(let f of[-1,1]){S(.34,.036,.34,ye,t*(n+.4),-.008,f*(u+.4),!1);for(let k=0;k<7;k++)S(.32,.016,.03,X,t*(n+.4),.012,f*(u+.4)+(k-3)*.047,!1)}S(a+.4,.22,2*l+.4,be,h,c+.075,0,!1),S(.22,c,2*l,me,d+.11,c/2,0,!1),S(a+.2,c,.22,me,h,c/2,-l-.11,!1);let Ie=15.1,Be=1.38,Le=2.4,Se=Ie-Be/2-.075,Fe=Ie+Be/2+.075;S(Se-r,c,.22,me,(Se+r)/2,c/2,l+.1,!1),S(d-Fe,c,.22,me,(d+Fe)/2,c/2,l+.1,!1),S(Fe-Se,c-Le-.03,.22,me,Ie,(c+Le+.03)/2,l+.1,!1),le((Se+r)/2,l+.1,Se-r,.22),le((d+Fe)/2,l+.1,d-Fe,.22);let Oe=et(e,{x:Ie,y:0,z:l+.1,wallDepth:.22,width:Be,height:Le,room:"outside",label:"返回校园",swing:-1,style:"glass",portalDirection:-1});M.add(Oe.group),z.push(Oe);let Ke=we(1024,512,(t,f,k)=>{let F=t.createLinearGradient(0,0,0,k);F.addColorStop(0,"#effdff"),F.addColorStop(.54,"#e8f5f4"),F.addColorStop(1,"#c5d1bc"),t.fillStyle=F,t.fillRect(0,0,f,k),t.filter="blur(12px)";for(let N=0;N<370;N++){let K=w()*f,te=k*(.55+.52*w()),ue=10+w()*34,Pe=100+w()*55;t.fillStyle="rgba("+~~(Pe*.85)+","+~~(Pe*1.16)+","+~~(Pe*.83)+","+(.025+w()*.13)+")",t.beginPath(),t.ellipse(K,te,ue,ue*.75,w()*3.14,0,6.28),t.fill()}t.filter="none"}),Ve=new e.MeshBasicMaterial({map:Ke,toneMapped:!1,color:new e.Color().setRGB(1.56,1.54,1.61)});Ve.userData.diffusingWindow=!0;let qe=m(10195592,.42,.39),Ue=m(14477800,.14,.1,{transparent:!0,opacity:.12,depthWrite:!1,side:e.DoubleSide}),De=3.17,Ae=5.89;S(.24,De,2*l,ce,r-.1,De/2,0,!1),S(.24,c-Ae,2*l,ce,r-.1,(Ae+c)/2,0,!1);let Ce=-l;for(let t of[-24,-15,-6,3,12,21]){let f=t===-6||t===21?2.58:5.19,k=t-f/2,F=t+f/2;k>Ce&&S(.24,Ae-De,k-Ce,ce,r-.1,(De+Ae)/2,(Ce+k)/2,!1),Ce=F;let N=(De+Ae)/2,K=Ae-De;oe(f,K,Ve,r-.13,N,t,0,Math.PI/2),oe(f-.1,K-.1,Ue,r+.043,N,t,0,Math.PI/2),S(.19,.13,f+.2,qe,r+.04,De,t,!1),S(.19,.13,f+.2,qe,r+.04,Ae,t,!1);let te=f<3?2:4;for(let ue=0;ue<=te;ue++)S(.13,K,.059,qe,r+.055,N,k+ue*f/te,!1),S(.024,K,.036,p,r+.128,N,k+ue*f/te,!1);S(.31,.086,f+.23,p,r+.074,De-.072,t,!1),S(.21,.039,f+.14,pe,r+.047,De-.133,t,!1),S(.12,.065,f,qe,r+.065,N+.48,t,!1)}Ce<l&&S(.24,Ae-De,l-Ce,ce,r-.1,(De+Ae)/2,(Ce+l)/2,!1);let Xe=v(m(14931384,.53,.035),"wall"),i=m(12103580,.92),x=m(15787213,.65);S(.055,1.27,2*l-.02,Xe,d-.02,.635,0,!1),S(.055,1.27,2*l-.02,Xe,r+.04,.635,0,!1),S(a,1.27,.055,Xe,h,.635,-l+.02,!1),S(Se-r,1.27,.055,Xe,(Se+r)/2,.635,l-.02,!1),S(d-Fe,1.27,.055,Xe,(d+Fe)/2,.635,l-.02,!1);for(let t=0;t<2;t++)S(.07,.029,2*l,x,d-.051,.1+t*1.15,0,!1),S(a,.029,.07,x,h,.1+t*1.15,-l+.051,!1),S(Se-r,.029,.07,x,(Se+r)/2,.1+t*1.15,l-.051,!1);for(let t=-28;t<=28;t+=8)S(.075,c-1.4,.025,i,d-.035,c/2+.7,t,!1);let _=new e.RingGeometry(ke.radius*.838,ke.radius,96);_.rotateX(Math.PI/2);let H=new e.RingGeometry(.25,ke.radius*.703,96);H.rotateX(Math.PI/2);let Z=new e.CircleGeometry(ke.radius+.037,96);Z.rotateX(Math.PI/2);let xe=new e.CircleGeometry(.066,10);xe.rotateX(Math.PI/2);let Ze=new e.CircleGeometry(.245,24);Ze.rotateX(Math.PI/2);for(let[t,f]of it){let k=new e.Mesh(Z,T);k.position.set(t,c-.056,f),M.add(k);let F=new e.Mesh(_,O);F.position.set(t,c-.067,f),M.add(F);let N=new e.Mesh(H,O);N.position.set(t,c-.068,f),M.add(N);let K=new e.Mesh(Ze,re);K.position.set(t,c-.072,f),M.add(K)}let $e=[];for(let t=-18.4;t<d-1;t+=2.45)for(let f=-28.15;f<29;f+=3.05)yt(t,f)>ke.radius+.2&&$e.push([t,f]);let ct=new e.InstancedMesh(xe,O,$e.length);$e.forEach(([t,f],k)=>y(ct,k,t,c-.065,f,1,1,1)),M.add(ct);for(let t of[-13.7,0,13.7])for(let f of[-23.6,-13.1,-2.6,7.9,18.4]){S(.95,.075,.46,T,t,c-.045,f,!1),S(.83,.018,.35,j,t,c-.087,f,!1);for(let k=0;k<8;k++)S(.012,.008,.34,p,t-.36+k*.102,c-.102,f,!1)}let ft=we(U?688:1376,U?1088:2176,(t,f,k)=>{t.fillStyle="#a7d2e1",t.fillRect(0,0,f,k);let F=G(ue=>(ue-r)/a*f,"toX"),N=G(ue=>(l-ue)/(2*l)*k,"toY"),K=f/a,te=t.createLinearGradient(0,0,f,0);te.addColorStop(0,"rgba(245,248,230,.26)"),te.addColorStop(.46,"rgba(207,230,235,.03)"),te.addColorStop(1,"rgba(88,130,145,.08)"),t.fillStyle=te,t.fillRect(0,0,f,k);for(let[ue,Pe]of it){let ge=F(ue),Re=N(Pe),Ge=(ke.radius+1.66)*K,We=t.createRadialGradient(ge,Re,(ke.radius-.73)*K,ge,Re,Ge);We.addColorStop(0,"rgba(249,251,242,.85)"),We.addColorStop(.32,"rgba(245,249,239,.48)"),We.addColorStop(.64,"rgba(230,244,241,.19)"),We.addColorStop(1,"rgba(230,244,241,0)"),t.fillStyle=We,t.fillRect(ge-Ge,Re-Ge,2*Ge,2*Ge)}for(let[ue,Pe]of $e){let ge=F(ue),Re=N(Pe),Ge=.46*K,We=t.createRadialGradient(ge,Re,0,ge,Re,Ge);We.addColorStop(0,"rgba(250,251,237,.64)"),We.addColorStop(.23,"rgba(246,252,246,.22)"),We.addColorStop(1,"rgba(248,252,249,0)"),t.fillStyle=We,t.fillRect(ge-Ge,Re-Ge,Ge*2,Ge*2)}}),At=v(m(16777215,.46,.025,{map:ft,emissive:16777215,emissiveMap:ft,emissiveIntensity:.64}),"ceiling");oe(a,2*l,At,h,c-.046,0,Math.PI/2);let Je={H:c,LEFT:r,RIGHT:d,Z:l,hx:n,hz:u,group:M,geom:ie,mobile:U,finish:v,mat:m,box:S,plane:oe,canvas:we,collision:le,cylinderBetween:G((t,f,k,F,N=10,K=M)=>{let te=new e.Vector3(...t),ue=new e.Vector3(...f),Pe=ue.clone().sub(te),ge=new e.Mesh(new e.CylinderGeometry(k,k,Pe.length(),N),F);return ge.position.copy(te.add(ue).multiplyScalar(.5)),ge.quaternion.setFromUnitVectors(new e.Vector3(0,1,0),Pe.normalize()),ge.castShadow=!0,ge.receiveShadow=!0,K.add(ge),ge},"cylinderBetween"),tube:G((t,f,k,F=32,N=M)=>{let K=new e.CatmullRomCurve3(t.map(ue=>new e.Vector3(...ue))),te=new e.Mesh(new e.TubeGeometry(K,F,f,12,!1),k);return te.castShadow=!0,te.receiveShadow=!0,N.add(te),te},"tube"),floorMat:he,waterY:D,ceramic:ae,cabinetLight:Q,steel:s,steelDark:C,columnMat:Me,edge:pe,addInstance:y,rnd:w},{groundHeight:Gt,columns:pt,stands:dt,front:Te,width:Ft}=Ct(e,Je),{signal:qt}=Lt(e,Je),{benchZ:ut,chair:ht}=It(e,Je,pt,Ve,Ie,Be),ot=Rt(e,Je,z,R),Wt=Bt(e,Je,R,qt),jt=we(128,128,(t,f,k)=>{let F=t.createRadialGradient(64,64,3,64,64,62);F.addColorStop(0,"rgba(31,29,24,.52)"),F.addColorStop(.47,"rgba(35,33,28,.28)"),F.addColorStop(1,"rgba(35,33,28,0)"),t.fillStyle=F,t.fillRect(0,0,f,k)}),Vt=new e.MeshBasicMaterial({map:jt,transparent:!0,depthWrite:!1,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),Ye=G((t,f,k,F,N=.004)=>{let K=oe(t,f,Vt,k,N,F);K.renderOrder=1,K.userData.skipPoolMirror=!0},"groundShade");for(let t=0;t<8;t++)Ye(1.12,1.23,(t-3.5)*Ne,u+.8);for(let t of pt)Ye(1.42,1.46,-15.73,t);for(let t of ut)Ye(.93,2.81,d-.76,t);Ye(1.62,1.2,ht.x,ht.z);for(let[t,f]of je)for(let k of[-.27,.27])Ye(.31,.31,t*(n+.76),f+k);for(let t of dt)Ye(1.1,Ft+.7,Te+.09,t);let He=zt(e,M,{waterY:D,H:c,scan:ee.poolTile?.diff||q,mobile:U,clock:I,pulse:V});for(let[t,f]of je){let k=new e.Vector3(t*(n+.35),.83,f);R.push({point:k,range:1.92,sound:"splash",label:"拨动池水",activate(){He.disturb(t*(n-.56),f)}})}let at=[];for(let t of dt)for(let f of[0,3]){let k=Te-(f+.5)*.93,F=(f+1)*.42,N={x:k+.042,y:F+1.168,z:t,yaw:Math.PI*.5},K={point:new e.Vector3(k,F+.66,t),seat:N,range:1.98,disabled:!0,label:"坐上看台"};at.push({z:t,row:f,item:K}),R.push(K)}for(let t of ut){let f={x:d-.795,y:1.256,z:t,yaw:-Math.PI*.5},k={point:new e.Vector3(d-.76,.524,t),seat:f,range:2.13,disabled:!0,label:"坐在池边"};at.push({z:t,row:-1,item:k}),R.push(k)}function Et(t){for(let{z:f,row:k,item:F}of at)if(k<0)F.disabled=t.x<d-2.67||t.x>d-1.008||Math.abs(t.z-f)>1.31,F.disabled||(F.point.z=F.seat.z=e.MathUtils.clamp(t.z,f-.82,f+.82));else if(F.disabled=Math.abs(t.z-f)>4.24||(k===0?t.x<Te||t.x>Te+1.54:t.x>Te-3.72),!F.disabled){let N=e.MathUtils.clamp(Math.round((t.z-f)/.53+7.5),0,15);F.point.z=F.seat.z=f+(N-7.5)*.53}}G(Et,"trackSeats");let Ht=new e.HemisphereLight(15267839,12168344,1.05);M.add(Ht);let Ee=new e.DirectionalLight(16773341,2.25);Ee.position.set(-43,38,17),Ee.castShadow=!0,Ee.shadow.mapSize.set(2048,2048);let _e=Ee.shadow.camera;_e.left=-35,_e.right=35,_e.top=36,_e.bottom=-36,_e.near=.2,_e.far=90,_e.updateProjectionMatrix(),Ee.shadow.normalBias=.016,Ee.shadow.bias=-6e-5,Ee.shadow.radius=2,M.add(Ee),M.add(Ee.target);let mt=new e.DirectionalLight(15070463,.65);mt.position.set(13,12,-16),M.add(mt);let vt=new e.DirectionalLight(16121849,.36);vt.position.set(-7,4,23),M.add(vt),Dt(e,M);let rt=!1,xt=Q.value,gt=z.map(t=>t.angle);W.ready.then(t=>{rt=t});function Nt(t){let f=ot.update(t),k=Wt.update(t),F=He.update(t),N=f||k||xt!==Q.value;xt=Q.value;for(let te=0;te<z.length;te++)gt[te]!==z[te].angle&&(gt[te]=z[te].angle,N=!0);N&&He.invalidate();let K=N||F||rt;return rt=!1,K}G(Nt,"update");function Ut(t,f,k,F,N){ot.track(t.position),Et(t.position),He.beforeRender(t,f,k,F,N)}return G(Ut,"beforeRender"),{group:M,bounds:B,colliders:g,start:J,groundHeight:Gt,doors:z,interactions:R,update:Nt,beforeRender:Ut,onLeave:He.leave,onDayChange:He.invalidate,ready:W.ready,consumeShadowDirty:ot.consumeShadowDirty,dropGraphics(){He.dropGraphics(),W.uniforms.pLightField.value?.dispose()},dispose(){He.dispose(),W.dispose()},lightDirection:{x:-43,y:38,z:17}}}G(Xo,"createPool");export{Xo as createPool};
