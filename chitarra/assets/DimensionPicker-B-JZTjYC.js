import{r as f,v as kn,w as P,x as pt,y as In,z as Hn,A as Wn,j as l,c as ne,f as ke,B as an,D as cn,b as lt,g as Ve,F as $n,G as Nn,H as Gn,I as Fn}from"./index-Cd7EAg02.js";import{u as Xe,a as K,V as L,_ as jt,D as ut,b as Je,P as ln,O as un,R as Vn,I as dn,F as Ce,c as We,d as ae,W as fn,B as $e,S as Ne,e as pn,U as ft,f as He,M as hn,g as le,L as mn,h as Pt,i as gn,C as _t,j as dt,Q as xn,k as Ie,l as vn,m as yn,n as wn,o as Yn,p as ht,q as Zn,r as qn,s as Re,t as Xn,v as Ke,w as Jn,x as bn,y as Qn,z as Kn,A as xt,T as kt}from"./pinGeometry-D-LMiH1v.js";const Qe=new L,Rt=new L,es=new L,It=new Je;function ts(t,e,n){const i=Qe.setFromMatrixPosition(t.matrixWorld);i.project(e);const r=n.width/2,s=n.height/2;return[i.x*r+r,-(i.y*s)+s]}function ns(t,e){const n=Qe.setFromMatrixPosition(t.matrixWorld),i=Rt.setFromMatrixPosition(e.matrixWorld),r=n.sub(i),s=e.getWorldDirection(es);return r.angleTo(s)>Math.PI/2}function ss(t,e,n,i){const r=Qe.setFromMatrixPosition(t.matrixWorld),s=r.clone();s.project(e),It.set(s.x,s.y),n.setFromCamera(It,e);const a=n.intersectObjects(i,!0);if(a.length){const o=a[0].distance;return r.distanceTo(n.ray.origin)<o}return!0}function rs(t,e){if(e instanceof un)return e.zoom;if(e instanceof ln){const n=Qe.setFromMatrixPosition(t.matrixWorld),i=Rt.setFromMatrixPosition(e.matrixWorld),r=e.fov*Math.PI/180,s=n.distanceTo(i);return 1/(2*Math.tan(r/2)*s)}else return 1}function is(t,e,n){if(e instanceof ln||e instanceof un){const i=Qe.setFromMatrixPosition(t.matrixWorld),r=Rt.setFromMatrixPosition(e.matrixWorld),s=i.distanceTo(r),a=(n[1]-n[0])/(e.far-e.near),o=n[1]-a*e.far;return Math.round(a*s+o)}}const zt=t=>Math.abs(t)<1e-10?0:t;function Sn(t,e,n=""){let i="matrix3d(";for(let r=0;r!==16;r++)i+=zt(e[r]*t.elements[r])+(r!==15?",":")");return n+i}const os=(t=>e=>Sn(e,t))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),as=(t=>(e,n)=>Sn(e,t(n),"translate(-50%,-50%)"))(t=>[1/t,1/t,1/t,1,-1/t,-1/t,-1/t,-1,1/t,1/t,1/t,1,1,1,1,1]);function cs(t){return t&&typeof t=="object"&&"current"in t}const be=f.forwardRef(({children:t,eps:e=.001,style:n,className:i,prepend:r,center:s,fullscreen:a,portal:o,distanceFactor:c,sprite:u=!1,transform:d=!1,occlude:h,onOcclude:v,castShadow:x,receiveShadow:b,material:p,geometry:m,zIndexRange:S=[16777271,0],calculatePosition:w=ts,as:y="div",wrapperClass:g,pointerEvents:_="auto",...M},U)=>{const{gl:E,camera:j,scene:R,size:A,raycaster:C,events:z,viewport:H}=Xe(),[B]=f.useState(()=>document.createElement(y)),W=f.useRef(),k=f.useRef(null),Le=f.useRef(0),re=f.useRef([0,0]),ie=f.useRef(null),Ge=f.useRef(null),ce=(o==null?void 0:o.current)||z.connected||E.domElement.parentNode,ee=f.useRef(null),ve=f.useRef(!1),ye=f.useMemo(()=>h&&h!=="blending"||Array.isArray(h)&&h.length&&cs(h[0]),[h]);f.useLayoutEffect(()=>{const G=E.domElement;h&&h==="blending"?(G.style.zIndex=`${Math.floor(S[0]/2)}`,G.style.position="absolute",G.style.pointerEvents="none"):(G.style.zIndex=null,G.style.position=null,G.style.pointerEvents=null)},[h]),f.useLayoutEffect(()=>{if(k.current){const G=W.current=kn(B);if(R.updateMatrixWorld(),d)B.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const O=w(k.current,j,A);B.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${O[0]}px,${O[1]}px,0);transform-origin:0 0;`}return ce&&(r?ce.prepend(B):ce.appendChild(B)),()=>{ce&&ce.removeChild(B),G.unmount()}}},[ce,d]),f.useLayoutEffect(()=>{g&&(B.className=g)},[g]);const Fe=f.useMemo(()=>d?{position:"absolute",top:0,left:0,width:A.width,height:A.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:s?"translate3d(-50%,-50%,0)":"none",...a&&{top:-A.height/2,left:-A.width/2,width:A.width,height:A.height},...n},[n,s,a,A,d]),$=f.useMemo(()=>({position:"absolute",pointerEvents:_}),[_]);f.useLayoutEffect(()=>{if(ve.current=!1,d){var G;(G=W.current)==null||G.render(f.createElement("div",{ref:ie,style:Fe},f.createElement("div",{ref:Ge,style:$},f.createElement("div",{ref:U,className:i,style:n,children:t}))))}else{var O;(O=W.current)==null||O.render(f.createElement("div",{ref:U,style:Fe,className:i,children:t}))}});const N=f.useRef(!0);K(G=>{if(k.current){j.updateMatrixWorld(),k.current.updateWorldMatrix(!0,!1);const O=d?re.current:w(k.current,j,A);if(d||Math.abs(Le.current-j.zoom)>e||Math.abs(re.current[0]-O[0])>e||Math.abs(re.current[1]-O[1])>e){const ue=ns(k.current,j);let oe=!1;ye&&(Array.isArray(h)?oe=h.map(de=>de.current):h!=="blending"&&(oe=[R]));const Me=N.current;if(oe){const de=ss(k.current,j,C,oe);N.current=de&&!ue}else N.current=!ue;Me!==N.current&&(v?v(!N.current):B.style.display=N.current?"block":"none");const we=Math.floor(S[0]/2),Ee=h?ye?[S[0],we]:[we-1,0]:S;if(B.style.zIndex=`${is(k.current,j,Ee)}`,d){const[de,Ot]=[A.width/2,A.height/2],gt=j.projectionMatrix.elements[5]*Ot,{isOrthographicCamera:Tt,top:Un,left:Bn,bottom:Dn,right:Cn}=j,On=os(j.matrixWorldInverse),Tn=Tt?`scale(${gt})translate(${zt(-(Cn+Bn)/2)}px,${zt((Un+Dn)/2)}px)`:`translateZ(${gt}px)`;let Pe=k.current.matrixWorld;u&&(Pe=j.matrixWorldInverse.clone().transpose().copyPosition(Pe).scale(k.current.scale),Pe.elements[3]=Pe.elements[7]=Pe.elements[11]=0,Pe.elements[15]=1),B.style.width=A.width+"px",B.style.height=A.height+"px",B.style.perspective=Tt?"":`${gt}px`,ie.current&&Ge.current&&(ie.current.style.transform=`${Tn}${On}translate(${de}px,${Ot}px)`,Ge.current.style.transform=as(Pe,1/((c||10)/400)))}else{const de=c===void 0?1:rs(k.current,j)*c;B.style.transform=`translate3d(${O[0]}px,${O[1]}px,0) scale(${de})`}re.current=O,Le.current=j.zoom}}if(!ye&&ee.current&&!ve.current)if(d){if(ie.current){const O=ie.current.children[0];if(O!=null&&O.clientWidth&&O!=null&&O.clientHeight){const{isOrthographicCamera:ue}=j;if(ue||m)M.scale&&(Array.isArray(M.scale)?M.scale instanceof L?ee.current.scale.copy(M.scale.clone().divideScalar(1)):ee.current.scale.set(1/M.scale[0],1/M.scale[1],1/M.scale[2]):ee.current.scale.setScalar(1/M.scale));else{const oe=(c||10)/400,Me=O.clientWidth*oe,we=O.clientHeight*oe;ee.current.scale.set(Me,we,1)}ve.current=!0}}}else{const O=B.children[0];if(O!=null&&O.clientWidth&&O!=null&&O.clientHeight){const ue=1/H.factor,oe=O.clientWidth*ue,Me=O.clientHeight*ue;ee.current.scale.set(oe,Me,1),ve.current=!0}ee.current.lookAt(G.camera.position)}});const Se=f.useMemo(()=>({vertexShader:d?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[d]);return f.createElement("group",jt({},M,{ref:k}),h&&!ye&&f.createElement("mesh",{castShadow:x,receiveShadow:b,ref:ee},m||f.createElement("planeGeometry",null),p||f.createElement("shaderMaterial",{side:ut,vertexShader:Se.vertexShader,fragmentShader:Se.fragmentShader})))}),Mn=parseInt(Vn.replace(/\D+/g,"")),En=Mn>=125?"uv1":"uv2",Ht=new $e,et=new L;let Ut=class extends dn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ce(e,3)),this.setAttribute("uv",new Ce(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new We(n,6,1);return this.setAttribute("instanceStart",new ae(i,3,0)),this.setAttribute("instanceEnd",new ae(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,n=3){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const r=new We(i,n*2,1);return this.setAttribute("instanceColorStart",new ae(r,n,0)),this.setAttribute("instanceColorEnd",new ae(r,n,n)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new fn(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ht.setFromBufferAttribute(n),this.boundingBox.union(Ht))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)et.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(et)),et.fromBufferAttribute(n,s),r=Math.max(r,i.distanceToSquared(et));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};class jn extends Ut{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const n=e.length-3,i=new Float32Array(2*n);for(let r=0;r<n;r+=3)i[2*r]=e[r],i[2*r+1]=e[r+1],i[2*r+2]=e[r+2],i[2*r+3]=e[r+3],i[2*r+4]=e[r+4],i[2*r+5]=e[r+5];return super.setPositions(i),this}setColors(e,n=3){const i=e.length-n,r=new Float32Array(2*i);if(n===3)for(let s=0;s<i;s+=n)r[2*s]=e[s],r[2*s+1]=e[s+1],r[2*s+2]=e[s+2],r[2*s+3]=e[s+3],r[2*s+4]=e[s+4],r[2*s+5]=e[s+5];else for(let s=0;s<i;s+=n)r[2*s]=e[s],r[2*s+1]=e[s+1],r[2*s+2]=e[s+2],r[2*s+3]=e[s+3],r[2*s+4]=e[s+4],r[2*s+5]=e[s+5],r[2*s+6]=e[s+6],r[2*s+7]=e[s+7];return super.setColors(r,n),this}fromLine(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}}let Bt=class extends pn{constructor(e){super({type:"LineMaterial",uniforms:ft.clone(ft.merge([He.common,He.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Je(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${Mn>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(n){this.uniforms.diffuse.value=n}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(n){n===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(n){this.uniforms.linewidth.value=n}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(n){!!n!="USE_DASH"in this.defines&&(this.needsUpdate=!0),n===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(n){this.uniforms.dashScale.value=n}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(n){this.uniforms.dashSize.value=n}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(n){this.uniforms.dashOffset.value=n}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(n){this.uniforms.gapSize.value=n}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(n){this.uniforms.opacity.value=n}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(n){this.uniforms.resolution.value.copy(n)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(n){!!n!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),n===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}};const vt=new le,Wt=new L,$t=new L,F=new le,V=new le,fe=new le,yt=new L,wt=new Pt,q=new mn,Nt=new L,tt=new $e,nt=new Ne,pe=new le;let ge,Be;function Gt(t,e,n){return pe.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),pe.multiplyScalar(1/pe.w),pe.x=Be/n.width,pe.y=Be/n.height,pe.applyMatrix4(t.projectionMatrixInverse),pe.multiplyScalar(1/pe.w),Math.abs(Math.max(pe.x,pe.y))}function ls(t,e){const n=t.matrixWorld,i=t.geometry,r=i.attributes.instanceStart,s=i.attributes.instanceEnd,a=Math.min(i.instanceCount,r.count);for(let o=0,c=a;o<c;o++){q.start.fromBufferAttribute(r,o),q.end.fromBufferAttribute(s,o),q.applyMatrix4(n);const u=new L,d=new L;ge.distanceSqToSegment(q.start,q.end,d,u),d.distanceTo(u)<Be*.5&&e.push({point:d,pointOnLine:u,distance:ge.origin.distanceTo(d),object:t,face:null,faceIndex:o,uv:null,[En]:null})}}function us(t,e,n){const i=e.projectionMatrix,s=t.material.resolution,a=t.matrixWorld,o=t.geometry,c=o.attributes.instanceStart,u=o.attributes.instanceEnd,d=Math.min(o.instanceCount,c.count),h=-e.near;ge.at(1,fe),fe.w=1,fe.applyMatrix4(e.matrixWorldInverse),fe.applyMatrix4(i),fe.multiplyScalar(1/fe.w),fe.x*=s.x/2,fe.y*=s.y/2,fe.z=0,yt.copy(fe),wt.multiplyMatrices(e.matrixWorldInverse,a);for(let v=0,x=d;v<x;v++){if(F.fromBufferAttribute(c,v),V.fromBufferAttribute(u,v),F.w=1,V.w=1,F.applyMatrix4(wt),V.applyMatrix4(wt),F.z>h&&V.z>h)continue;if(F.z>h){const y=F.z-V.z,g=(F.z-h)/y;F.lerp(V,g)}else if(V.z>h){const y=V.z-F.z,g=(V.z-h)/y;V.lerp(F,g)}F.applyMatrix4(i),V.applyMatrix4(i),F.multiplyScalar(1/F.w),V.multiplyScalar(1/V.w),F.x*=s.x/2,F.y*=s.y/2,V.x*=s.x/2,V.y*=s.y/2,q.start.copy(F),q.start.z=0,q.end.copy(V),q.end.z=0;const p=q.closestPointToPointParameter(yt,!0);q.at(p,Nt);const m=gn.lerp(F.z,V.z,p),S=m>=-1&&m<=1,w=yt.distanceTo(Nt)<Be*.5;if(S&&w){q.start.fromBufferAttribute(c,v),q.end.fromBufferAttribute(u,v),q.start.applyMatrix4(a),q.end.applyMatrix4(a);const y=new L,g=new L;ge.distanceSqToSegment(q.start,q.end,g,y),n.push({point:g,pointOnLine:y,distance:ge.origin.distanceTo(g),object:t,face:null,faceIndex:v,uv:null,[En]:null})}}}let _n=class extends hn{constructor(e=new Ut,n=new Bt({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*n.count);for(let a=0,o=0,c=n.count;a<c;a++,o+=2)Wt.fromBufferAttribute(n,a),$t.fromBufferAttribute(i,a),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Wt.distanceTo($t);const s=new We(r,2,1);return e.setAttribute("instanceDistanceStart",new ae(s,1,0)),e.setAttribute("instanceDistanceEnd",new ae(s,1,1)),this}raycast(e,n){const i=this.material.worldUnits,r=e.camera;r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ge=e.ray;const a=this.matrixWorld,o=this.geometry,c=this.material;Be=c.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),nt.copy(o.boundingSphere).applyMatrix4(a);let u;if(i)u=Be*.5;else{const h=Math.max(r.near,nt.distanceToPoint(ge.origin));u=Gt(r,h,c.resolution)}if(nt.radius+=u,ge.intersectsSphere(nt)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),tt.copy(o.boundingBox).applyMatrix4(a);let d;if(i)d=Be*.5;else{const h=Math.max(r.near,tt.distanceToPoint(ge.origin));d=Gt(r,h,c.resolution)}tt.expandByScalar(d),ge.intersectsBox(tt)!==!1&&(i?ls(this,n):us(this,r,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(vt),this.material.uniforms.resolution.value.set(vt.z,vt.w))}};class ds extends _n{constructor(e=new jn,n=new Bt({color:Math.random()*16777215})){super(e,n),this.isLine2=!0,this.type="Line2"}}const Ze=f.forwardRef(function({points:e,color:n=16777215,vertexColors:i,linewidth:r,lineWidth:s,segments:a,dashed:o,...c},u){var d,h;const v=Xe(S=>S.size),x=f.useMemo(()=>a?new _n:new ds,[a]),[b]=f.useState(()=>new Bt),p=(i==null||(d=i[0])==null?void 0:d.length)===4?4:3,m=f.useMemo(()=>{const S=a?new Ut:new jn,w=e.map(y=>{const g=Array.isArray(y);return y instanceof L||y instanceof le?[y.x,y.y,y.z]:y instanceof Je?[y.x,y.y,0]:g&&y.length===3?[y[0],y[1],y[2]]:g&&y.length===2?[y[0],y[1],0]:y});if(S.setPositions(w.flat()),i){n=16777215;const y=i.map(g=>g instanceof _t?g.toArray():g);S.setColors(y.flat(),p)}return S},[e,a,i,p]);return f.useLayoutEffect(()=>{x.computeLineDistances()},[e,x]),f.useLayoutEffect(()=>{o?b.defines.USE_DASH="":delete b.defines.USE_DASH,b.needsUpdate=!0},[o,b]),f.useEffect(()=>()=>{m.dispose(),b.dispose()},[m]),f.createElement("primitive",jt({object:x,ref:u},c),f.createElement("primitive",{object:m,attach:"geometry"}),f.createElement("primitive",jt({object:b,attach:"material",color:n,vertexColors:!!i,resolution:[v.width,v.height],linewidth:(h=r??s)!==null&&h!==void 0?h:1,dashed:o,transparent:p===4},c)))}),Qs=[{name:"three-quarter",label:"3/4"},{name:"top",label:"Top"},{name:"front",label:"Front end"},{name:"back",label:"Back end"},{name:"side",label:"Side"},{name:"interior",label:"Interior"}];function At(t,e,n=1.5,i=0){const r=e.L+2,s=e.half,a=Math.max(1,1.45/n),o=1+i*.7,c=(r*1.05+7)*a*o;switch(t){case"three-quarter":{const u=c;return{pos:[-u*.62,u*.5,u*.72],target:[0,1.3,0]}}case"top":return{pos:[.01,c*1.12,.6],target:[0,1.5,0]};case"front":return{pos:[-c*.95,2.6+i*3,.01],target:[0,1.75,0]};case"back":return{pos:[c*.95,2.6+i*3,.01],target:[0,1.75,0]};case"side":return{pos:[0,2.6+i*3,c*.85],target:[0,1.6,0]};case"interior":return{pos:[-s+8.5,6,6.5],target:[-s,1.4,-.4]};case"interior-back":return{pos:[s-8.5,6,-6.5],target:[s,1.4,.4]};case"wire-close":{const u=e.strings[e.pairs[0][0]].points[0];return{pos:[s-4.2,u[1]+3,u[2]+3.6],target:[s,u[1]-.2,u[2]+.2]}}case"pasta":{const u=(e.L*.95+10)*a;return{pos:[-.62*u,.62*u,-.95*u],target:[0,.6,3.5]}}case"tails":return{pos:[-s+5.5,8.5,5],target:[-s+.6,1.7,-.8]};case"pins-close":return{pos:[-s-9.5,6.5,8.5],target:[-s-.8,1.6,-.5]};case"mill":{const u=Math.min(150,Math.max(62,106/n));return{pos:[0,.5+u*.78,u*.62],target:[0,.5,0]}}case"bench":{const u=Math.max(40,(2*e.L+12)/(.69*n));return{pos:[0,.5+u*.84,.8+u*.54],target:[0,.5,.8]}}case"test-stock":return{pos:[0,15*a,10*a],target:[0,.5,4.5]};case"bench-edge":return{pos:[-6-8.5*a,3.6,-5.4-4.2*a],target:[-6,.7,-5.4]};case"bench-front":return{pos:[-6,13*a,-1.2],target:[-6,.5,-4.5]};case"bench-back":return{pos:[6,13*a,-1.2],target:[6,.5,-4.5]}}}const Ft=new $e,st=new L;class zn extends dn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ce(e,3)),this.setAttribute("uv",new Ce(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new We(n,6,1);return this.setAttribute("instanceStart",new ae(i,3,0)),this.setAttribute("instanceEnd",new ae(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=new We(n,6,1);return this.setAttribute("instanceColorStart",new ae(i,3,0)),this.setAttribute("instanceColorEnd",new ae(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new fn(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ft.setFromBufferAttribute(n),this.boundingBox.union(Ft))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)st.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(st)),st.fromBufferAttribute(n,s),r=Math.max(r,i.distanceToSquared(st));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}He.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Je(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};dt.line={uniforms:ft.merge([He.common,He.fog,He.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class An extends pn{constructor(e){super({type:"LineMaterial",uniforms:ft.clone(dt.line.uniforms),vertexShader:dt.line.vertexShader,fragmentShader:dt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const bt=new le,Vt=new L,Yt=new L,Y=new le,Z=new le,he=new le,St=new L,Mt=new Pt,X=new mn,Zt=new L,rt=new $e,it=new Ne,me=new le;let xe,De;function qt(t,e,n){return me.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),me.multiplyScalar(1/me.w),me.x=De/n.width,me.y=De/n.height,me.applyMatrix4(t.projectionMatrixInverse),me.multiplyScalar(1/me.w),Math.abs(Math.max(me.x,me.y))}function fs(t,e){const n=t.matrixWorld,i=t.geometry,r=i.attributes.instanceStart,s=i.attributes.instanceEnd,a=Math.min(i.instanceCount,r.count);for(let o=0,c=a;o<c;o++){X.start.fromBufferAttribute(r,o),X.end.fromBufferAttribute(s,o),X.applyMatrix4(n);const u=new L,d=new L;xe.distanceSqToSegment(X.start,X.end,d,u),d.distanceTo(u)<De*.5&&e.push({point:d,pointOnLine:u,distance:xe.origin.distanceTo(d),object:t,face:null,faceIndex:o,uv:null,uv1:null})}}function ps(t,e,n){const i=e.projectionMatrix,s=t.material.resolution,a=t.matrixWorld,o=t.geometry,c=o.attributes.instanceStart,u=o.attributes.instanceEnd,d=Math.min(o.instanceCount,c.count),h=-e.near;xe.at(1,he),he.w=1,he.applyMatrix4(e.matrixWorldInverse),he.applyMatrix4(i),he.multiplyScalar(1/he.w),he.x*=s.x/2,he.y*=s.y/2,he.z=0,St.copy(he),Mt.multiplyMatrices(e.matrixWorldInverse,a);for(let v=0,x=d;v<x;v++){if(Y.fromBufferAttribute(c,v),Z.fromBufferAttribute(u,v),Y.w=1,Z.w=1,Y.applyMatrix4(Mt),Z.applyMatrix4(Mt),Y.z>h&&Z.z>h)continue;if(Y.z>h){const y=Y.z-Z.z,g=(Y.z-h)/y;Y.lerp(Z,g)}else if(Z.z>h){const y=Z.z-Y.z,g=(Z.z-h)/y;Z.lerp(Y,g)}Y.applyMatrix4(i),Z.applyMatrix4(i),Y.multiplyScalar(1/Y.w),Z.multiplyScalar(1/Z.w),Y.x*=s.x/2,Y.y*=s.y/2,Z.x*=s.x/2,Z.y*=s.y/2,X.start.copy(Y),X.start.z=0,X.end.copy(Z),X.end.z=0;const p=X.closestPointToPointParameter(St,!0);X.at(p,Zt);const m=gn.lerp(Y.z,Z.z,p),S=m>=-1&&m<=1,w=St.distanceTo(Zt)<De*.5;if(S&&w){X.start.fromBufferAttribute(c,v),X.end.fromBufferAttribute(u,v),X.start.applyMatrix4(a),X.end.applyMatrix4(a);const y=new L,g=new L;xe.distanceSqToSegment(X.start,X.end,g,y),n.push({point:g,pointOnLine:y,distance:xe.origin.distanceTo(g),object:t,face:null,faceIndex:v,uv:null,uv1:null})}}}class hs extends hn{constructor(e=new zn,n=new An({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*n.count);for(let a=0,o=0,c=n.count;a<c;a++,o+=2)Vt.fromBufferAttribute(n,a),Yt.fromBufferAttribute(i,a),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Vt.distanceTo(Yt);const s=new We(r,2,1);return e.setAttribute("instanceDistanceStart",new ae(s,1,0)),e.setAttribute("instanceDistanceEnd",new ae(s,1,1)),this}raycast(e,n){const i=this.material.worldUnits,r=e.camera;r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;xe=e.ray;const a=this.matrixWorld,o=this.geometry,c=this.material;De=c.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),it.copy(o.boundingSphere).applyMatrix4(a);let u;if(i)u=De*.5;else{const h=Math.max(r.near,it.distanceToPoint(xe.origin));u=qt(r,h,c.resolution)}if(it.radius+=u,xe.intersectsSphere(it)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),rt.copy(o.boundingBox).applyMatrix4(a);let d;if(i)d=De*.5;else{const h=Math.max(r.near,rt.distanceToPoint(xe.origin));d=qt(r,h,c.resolution)}rt.expandByScalar(d),xe.intersectsBox(rt)!==!1&&(i?fs(this,n):ps(this,r,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(bt),this.material.uniforms.resolution.value.set(bt.z,bt.w))}}const I=t=>Math.min(1,Math.max(0,t)),T=t=>t*t*(3-2*t),Q=.5,ot=(t,e)=>{const n=new L().crossVectors(t,e);return new xn().setFromRotationMatrix(new Pt().makeBasis(t,e,n))},je=(t,e,n)=>new L(t,e,n),ms={"front-end":ot(je(0,-1,0),je(0,0,-1)),"back-end":ot(je(0,1,0),je(0,0,-1)),"side-l":ot(je(1,0,0),je(0,0,1)),"side-r":ot(je(1,0,0),je(0,0,1))},gs=new xn;function xs(t,e){const n=P.kerf,i=2*t+P.cutAllowance,r=P.endLength;return{x0:-61.5/2,zr0:-7.75/2,c:i,k:n,e:r,testLen:i-2*r-2*n,y2:P.endHeight+n,L:t,sh:e}}const Dt=t=>({p1:I(t),p2:I(t-1),p3:I(t-2),p4:I(t-3),p5:I(t-4)});function Ct(t,e,n,i){const r=Dt(e.mill),s=n.zr0+P.endHeight/2-2.5*T(r.p2),a=n.zr0+n.y2+n.sh/2-1.2*T(r.p3);switch(t){case"front-end":return i.set(n.x0+n.e/2-1.5*T(r.p4),Q,s);case"back-end":return i.set(n.x0+n.c-n.e/2+1.5*T(r.p4),Q,s);case"test":return i.set(n.x0+n.e+n.k+n.testLen/2,Q,s);case"side-l":return i.set(n.x0+n.L/2-1.5*T(r.p5),Q,a);case"side-r":return i.set(n.x0+n.L+n.k+n.L/2,Q,a)}return i.set(0,Q,0)}function vs(t,e,n){switch(t){case"front-end":return n.set(-6,Q,-4.5);case"back-end":return n.set(6,Q,-4.5);case"side-l":return n.set(-(e/2+.5),Q,.5);case"side-r":return n.set(e/2+.5,Q,.5);case"test":return n.set(0,Q,5)}return n.set(0,Q,0)}const Et=new L,at=new L;function ys(t,e,n,i,r,s){Ct(t,e,i,Et),vs(t,n.L,at),Et.lerp(at,T(I(e.tidy)));const a=t==="front-end"?n.front.center:t==="back-end"?n.back.center:t==="side-l"?n.sides[0].center:n.sides[1].center;at.set(a[0],a[1],a[2]);const o=T(I(e.close));r.copy(Et).lerp(at,o),s.copy(ms[t]).slerp(gs,o);const c=e.off[t];r.x+=c[0]*o,r.y+=c[1]*o,r.z+=c[2]*o}const ws={pasta:.4,profile:2.5,mill:2.2,close:2.4,tidy:2.6,finish:2.4,rods:3,screws:1.8,pins:1.6,strings:3.2,explode:6,pinHoles:2.2,tailHoles:2.2,wireHoles:2.2,screwHoles:3,grooves:3,testHoles:3,stubs:4,cut:8};function bs(t,e,n,i){const r=t,s=e;let a=!1;for(const o of Object.keys(s)){const c=ws[o]??3,u=s[o]-r[o];if(Math.abs(u)<1e-4||i){r[o]=s[o];continue}if(a=!0,o==="pasta"){const d=.42*n;r[o]=Math.abs(u)<=d?s[o]:r[o]+Math.sign(u)*d}else if(o==="strings"){const d=Math.max(.9,Math.abs(u)*c)*n;r[o]=Math.abs(u)<=d?s[o]:r[o]+Math.sign(u)*d}else r[o]+=u*(1-Math.exp(-c*n))}return t.off=pt(t.explode),a}function Ss(t,e=Math.PI/3){const n=Math.cos(e),i=(1+1e-10)*100,r=[new L,new L,new L],s=new L,a=new L,o=new L,c=new L;function u(p){const m=~~(p.x*i),S=~~(p.y*i),w=~~(p.z*i);return`${m},${S},${w}`}const d=t.index?t.toNonIndexed():t,h=d.attributes.position,v={};for(let p=0,m=h.count/3;p<m;p++){const S=3*p,w=r[0].fromBufferAttribute(h,S+0),y=r[1].fromBufferAttribute(h,S+1),g=r[2].fromBufferAttribute(h,S+2);s.subVectors(g,y),a.subVectors(w,y);const _=new L().crossVectors(s,a).normalize();for(let M=0;M<3;M++){const U=r[M],E=u(U);E in v||(v[E]=[]),v[E].push(_)}}const x=new Float32Array(h.count*3),b=new Ie(x,3,!1);for(let p=0,m=h.count/3;p<m;p++){const S=3*p,w=r[0].fromBufferAttribute(h,S+0),y=r[1].fromBufferAttribute(h,S+1),g=r[2].fromBufferAttribute(h,S+2);s.subVectors(g,y),a.subVectors(w,y),o.crossVectors(s,a).normalize();for(let _=0;_<3;_++){const M=r[_],U=u(M),E=v[U];c.set(0,0,0);for(let j=0,R=E.length;j<R;j++){const A=E[j];o.dot(A)>n&&c.add(A)}c.normalize(),b.setXYZ(S+_,c.x,c.y,c.z)}}return d.setAttribute("normal",b),d}let _e=null;function Ms(){if(_e)return _e;const t=512,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d");n.fillStyle="#f3e9d6",n.fillRect(0,0,t,t);let i=7;const r=()=>(i=i*16807%2147483647)/2147483647;for(let s=0;s<260;s++){const a=r()*t,o=.04+r()*.12;n.strokeStyle=r()>.35?`rgba(150,108,58,${o})`:`rgba(255,250,235,${o*1.4})`,n.lineWidth=.6+r()*2.6,n.beginPath(),n.moveTo(0,a);const c=r()*6;n.bezierCurveTo(t*.3,a+(r()-.5)*c,t*.6,a+(r()-.5)*c,t,a+(r()-.5)*2),n.stroke()}return _e=new vn(e),_e.wrapS=_e.wrapT=yn,_e.colorSpace=wn,_e.anisotropy=4,_e}function Ln(t,e,n,i,r=0){const s=new Yn(t,e,n),a=s.attributes.position,o=s.attributes.normal,c=s.attributes.uv,u=1/6;for(let d=0;d<a.count;d++){const h=[a.getX(d),a.getY(d),a.getZ(d)],v=[Math.abs(o.getX(d)),Math.abs(o.getY(d)),Math.abs(o.getZ(d))],x=v.indexOf(Math.max(...v)),b=[0,1,2].filter(S=>S!==x);let p,m;i!==x?(p=h[i],m=h[b.find(S=>S!==i)]):(p=h[b[0]],m=h[b[1]]),c.setXY(d,p*u+r*.37,m*u+r*.61)}return c.needsUpdate=!0,s}function Es(t,e,n,i,r,s,a=0){let o=In(i,t,e,r);s===-1&&(o=o.map(([g,_])=>[-g,_]).reverse());const c=e/2,u=Hn(i,r),d=(g,_)=>g.map(([M,U])=>[M,Math.min(U,_)]),h=u>0?[{z:-n/2,pts:d(o,c-u)},{z:-n/2+u,pts:o},{z:n/2-u,pts:o},{z:n/2,pts:d(o,c-u)}]:[{z:-n/2,pts:o},{z:n/2,pts:o}],v=[],x=(g,_,M)=>{const U=_[0]-g[0],E=_[1]-g[1],j=_[2]-g[2],R=M[0]-g[0],A=M[1]-g[1],C=M[2]-g[2],z=E*C-j*A,H=j*R-U*C,B=U*A-E*R;z*z+H*H+B*B<1e-14||v.push(...g,..._,...M)};for(let g=0;g+1<h.length;g++){const _=h[g],M=h[g+1],U=o.length;for(let E=0;E<U;E++){const j=(E+1)%U,R=[_.pts[E][0],_.pts[E][1],_.z],A=[_.pts[j][0],_.pts[j][1],_.z],C=[M.pts[j][0],M.pts[j][1],M.z],z=[M.pts[E][0],M.pts[E][1],M.z],H=[_.pts[E][1]<M.pts[E][1]-1e-9,_.pts[j][1]<M.pts[j][1]-1e-9,M.pts[j][1]<_.pts[j][1]-1e-9,M.pts[E][1]<_.pts[E][1]-1e-9],B=H.filter(Boolean).length===1?H.indexOf(!0):-1;B===0||B===2?(x(R,A,z),x(A,C,z)):(x(R,A,C),x(R,C,z))}}const b=(g,_)=>{const M=g.pts.filter((E,j,R)=>j===0||Math.hypot(E[0]-R[j-1][0],E[1]-R[j-1][1])>1e-9);M.length>1&&Math.hypot(M[0][0]-M[M.length-1][0],M[0][1]-M[M.length-1][1])<1e-9&&M.pop();const U=M.map(([E,j])=>new Je(E,j));for(const[E,j,R]of Zn.triangulateShape(U,[])){const A=[M[E][0],M[E][1],g.z],C=[M[j][0],M[j][1],g.z],z=[M[R][0],M[R][1],g.z];(C[0]-A[0])*(z[1]-A[1])-(C[1]-A[1])*(z[0]-A[0])>0==(_===1)?x(A,C,z):x(A,z,C)}};b(h[0],-1),b(h[h.length-1],1);let p=new ht;p.setAttribute("position",new Ce(v,3)),p=Ss(p,Math.PI/6);const m=p.attributes.position,S=p.attributes.normal,w=new Float32Array(m.count*2),y=1/6;for(let g=0;g<m.count;g++){const _=Math.abs(S.getZ(g)),M=_>.8?m.getX(g):m.getZ(g),U=_>.8?m.getY(g):m.getX(g)+m.getY(g);w[2*g]=M*y+a*.37,w[2*g+1]=U*y+a*.61}return p.setAttribute("uv",new Ie(w,2)),p}function js(t,e,n,i,r,s=.03,a=.003){const o=Wn(n,t,e,i),c=[],u=[];o.forEach(({p:[h,v],n:[x,b]},p)=>{for(const m of[-s/2,s/2])c.push(r*(h+x*a),v+b*a,m);if(p>0){const m=p*2;u.push(m-2,m-1,m,m-1,m+1,m)}});const d=new ht;return d.setAttribute("position",new Ce(c,3)),d.setIndex(u),d}let ze=null;function Xt(){if(ze)return ze;const t=256,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d");n.fillStyle="#f3dc8e",n.fillRect(0,0,t,t);let i=11;const r=()=>(i=i*16807%2147483647)/2147483647;for(let s=0;s<70;s++)n.fillStyle=r()>.5?"rgba(201,160,70,0.07)":"rgba(255,240,180,0.10)",n.fillRect(0,r()*t,t,1+r()*5);for(let s=0;s<1400;s++)n.fillStyle=`rgba(${150+r()*40},${105+r()*30},${30+r()*20},${.1+r()*.25})`,n.beginPath(),n.arc(r()*t,r()*t,.4+r()*1.1,0,Math.PI*2),n.fill();for(let s=0;s<1100;s++)n.fillStyle=`rgba(255,255,250,${.18+r()*.35})`,n.beginPath(),n.arc(r()*t,r()*t,.4+r()*1.4,0,Math.PI*2),n.fill();return ze=new vn(e),ze.wrapS=ze.wrapT=yn,ze.colorSpace=wn,ze.anisotropy=4,ze}const J={maple:"#f1d7a3",mapleFinished:"#cf9a58",dark:"#2a1c10",steel:"#4a5560",nickel:"#c7ccd1",brass:"#d4a73a",screw:"#8d96a0",cut:"#d62828",wireHot:"#ff6a00",floor:"#c9d0d5",highlight:"#ff8a1f"},Pn=f.createContext(null),te=()=>f.useContext(Pn),Lt=["front-end","back-end","side-l","side-r"];function _s(){return f.useMemo(()=>{const t=Ms(),e=new Map,n=s=>{let a=e.get(s);return a||(a=new Re({map:t,color:J.maple,roughness:.78,metalness:0,emissive:J.highlight,emissiveIntensity:0}),e.set(s,a)),a},i=new Re({color:J.nickel,roughness:.28,metalness:.6,emissive:J.highlight,emissiveIntensity:0}),r=i.clone();return r.bumpMap=Xn(),r.bumpScale=2.2,{pinThread:r,pinMats:[r,i],wood:n,woodAll:e,dark:new Ke({color:J.dark,side:ut}),nickel:i,eye:new Ke({color:"#15110d"}),brass:new Re({color:J.brass,roughness:.35,metalness:.6,emissive:J.highlight,emissiveIntensity:0}),screw:new Re({color:J.screw,roughness:.4,metalness:.5,emissive:J.highlight,emissiveIntensity:0}),cut:new Ke({color:J.cut}),floor:new Re({color:J.floor,roughness:1}),guide:new Jn({color:"#6b7782",transparent:!0,opacity:.7}),dough:new Re({map:Xt(),roughness:.92,side:ut}),strand:new Re({map:Xt(),vertexColors:!0,roughness:.9,side:ut}),stripe:new Ke({color:"#6b4a24"})}},[])}const D=new Qn,Rn=new L;function Oe(t){f.useLayoutEffect(()=>{const e=t.current;e&&(e.frustumCulled=!1,e.boundingSphere=new Ne(new L,1e4))})}const qe=(t,e)=>({onClick:n=>{n.delta>5||(n.stopPropagation(),e(t))}});function Te({holes:t,prog:e}){const{cur:n,mats:i}=te(),r=f.useRef(null),s=f.useRef(null),a=f.useRef(-1),o=f.useMemo(()=>Math.max(1,...t.map(c=>c.row+1)),[t]);return Oe(r),Oe(s),f.useLayoutEffect(()=>{a.current=-1},[t]),K(()=>{const c=n.current[e];c===a.current||!r.current||!s.current||(a.current=c,t.forEach((u,d)=>{const h=I(c*o-u.row),v=u.r*T(h);D.position.set(u.local[0]+u.normal*.003,u.local[1],u.local[2]),D.rotation.set(0,u.normal*Math.PI/2,0),D.scale.set(v,v,1),D.updateMatrix(),r.current.setMatrixAt(d,D.matrix);const x=Math.max(.01,u.depth-.012);D.position.set(u.local[0]-u.normal*(x/2+.006),u.local[1],u.local[2]),D.rotation.set(0,0,Math.PI/2),D.scale.set(v,x*(h>0?1:0),v),D.updateMatrix(),s.current.setMatrixAt(d,D.matrix)}),r.current.instanceMatrix.needsUpdate=!0,s.current.instanceMatrix.needsUpdate=!0)}),l.jsxs(l.Fragment,{children:[l.jsx("instancedMesh",{ref:r,args:[void 0,void 0,t.length],material:i.dark,children:l.jsx("circleGeometry",{args:[1,16]})}),l.jsx("instancedMesh",{ref:s,args:[void 0,void 0,t.length],material:i.dark,children:l.jsx("cylinderGeometry",{args:[1,1,1,12]})})]})}function zs({end:t}){const{cur:e,mats:n}=te(),i=f.useRef(null),r=f.useRef(-1),s=t.guideZ.length;Oe(i),f.useLayoutEffect(()=>{r.current=-1},[t]),K(()=>{const o=e.current.grooves;if(o===r.current||!i.current)return;r.current=o;const c=Math.max(1e-4,T(o));t.guideZ.forEach((u,d)=>{D.position.set(0,0,u),D.rotation.set(0,0,0),D.scale.set(1,1,c),D.updateMatrix(),i.current.setMatrixAt(d,D.matrix)}),i.current.instanceMatrix.needsUpdate=!0});const a=f.useMemo(()=>js(t.size[0],t.size[1],t.profile,t.edge,t.out),[t]);return l.jsx("instancedMesh",{ref:i,args:[a,n.dark,s]})}function As({end:t}){const{cur:e,mats:n}=te(),i=f.useRef(null);return K(()=>{if(!i.current)return;const r=T(e.current.grooves);i.current.scale.set(1,1,Math.max(1e-4,r)),i.current.visible=r>.002}),l.jsx("mesh",{ref:i,position:[0,t.size[1]/2+.002,t.rodZ],material:n.dark,children:l.jsx("boxGeometry",{args:[P.rodDia*1.05,.01,t.size[2]]})})}function Jt({side:t}){const{model:e}=te(),n=t==="front"?e.front:e.back,i=e.cfg.strings,r=f.useMemo(()=>e.screws.filter(o=>o.end===t).map((o,c)=>({local:[n.out*(P.thickness/2),o.head[1]-n.size[1]/2,o.head[2]],normal:n.out,r:.085,depth:.5,row:0*c})),[e,t,n]),s=f.useMemo(()=>n.holesOut.slice(0,i),[n,i]),a=f.useMemo(()=>n.holesOut.slice(i),[n,i]);return l.jsxs(l.Fragment,{children:[t==="front"?l.jsxs(l.Fragment,{children:[l.jsx(Te,{holes:s,prog:"pinHoles"}),l.jsx(Te,{holes:a,prog:"tailHoles"}),l.jsx(Te,{holes:n.holesIn,prog:"tailHoles"})]}):l.jsxs(l.Fragment,{children:[l.jsx(Te,{holes:n.holesOut,prog:"wireHoles"}),l.jsx(Te,{holes:n.holesIn,prog:"wireHoles"})]}),l.jsx(Te,{holes:r,prog:"screwHoles"}),l.jsx(zs,{end:n}),e.hasRod&&l.jsx(As,{end:n})]})}function ct({id:t,size:e,grain:n,round:i,children:r}){const{cur:s,model:a,mill:o,mats:c,select:u}=te(),d=f.useRef(null),h=f.useMemo(()=>Ln(e[0],e[1],e[2],n,Lt.indexOf(t)),[e,n,t]),v=f.useMemo(()=>i?Es(e[0],e[1],e[2],i.profile,i.size,i.out,Lt.indexOf(t)):null,[e,i==null?void 0:i.profile,i==null?void 0:i.size,i==null?void 0:i.out,t]),x=f.useRef(null),b=f.useRef(null);return K(()=>{const p=d.current;if(!p)return;const m=s.current,S=i?m.profile>.5:!1;x.current&&(x.current.visible=!S),b.current&&(b.current.visible=S),ys(t,m,a,o,p.position,p.quaternion);const w=Dt(m.mill);p.visible=t.endsWith("end")?w.p4>0:w.p5>0}),l.jsxs("group",{ref:d,userData:{partId:t},children:[l.jsx("mesh",{ref:x,geometry:h,material:c.wood(t),...qe(t,u)}),v&&l.jsx("mesh",{ref:b,geometry:v,material:c.wood(t),...qe(t,u)}),r]})}function Ls({L:t,cutStage:e,refEdgeLabel:n}){const{cur:i,mats:r,mill:s,units:a}=te(),o=s.k,c=f.useMemo(()=>{const p=P.rawBoard.width,m=(_,M,U)=>Ln(_,P.thickness,M,0,U),S=P.endHeight,w=p-S-o,y=s.sh,g=w-y-o;return{raw:m(P.rawBoard.length,p,1),chunk:m(s.c,p,2),offcut:m(P.rawBoard.length-s.c-o,p,3),w:m(s.c,S,4),r:m(s.c,w,5),n:m(s.c,y,6),waste:m(s.c,g,7),test:m(s.testLen,S,8),scrap:m(s.c-2*t-2*o,y,9),dims:{wW:S,rW:w,nW:y,wasteW:g,bw:p}}},[s.c,s.testLen,t,o]),u={raw:f.useRef(null),chunk:f.useRef(null),offcut:f.useRef(null),w:f.useRef(null),r:f.useRef(null),n:f.useRef(null),waste:f.useRef(null),test:f.useRef(null),scrap:f.useRef(null),ref:f.useRef(null)};K(()=>{const p=i.current,m=Dt(p.mill),{wW:S,rW:w,nW:y,wasteW:g,bw:_}=c.dims,M=-2.5*T(m.p2),U=-1.2*T(m.p3),E=(z,H,B,W,k=1)=>{z&&(z.visible=H&&k>.01,z.position.set(B,Q,W),z.scale.setScalar(Math.max(k,.001)))},j=I(1-p.tidy*3);E(u.raw.current,m.p1===0,0,0),E(u.chunk.current,m.p1>0&&m.p2===0,s.x0+s.c/2,0),E(u.offcut.current,m.p1>0,s.x0+s.c+o+(P.rawBoard.length-s.c-o)/2+4*T(m.p1),0,j),E(u.w.current,m.p2>0&&m.p4===0,s.x0+s.c/2,s.zr0+S/2+M),E(u.r.current,m.p2>0&&m.p3===0,s.x0+s.c/2,s.zr0+S+o+w/2),E(u.n.current,m.p3>0&&m.p5===0,s.x0+s.c/2,s.zr0+s.y2+y/2+U),E(u.waste.current,m.p3>0,s.x0+s.c/2,s.zr0+s.y2+y+o+g/2,j);const R=Ct("test",p,s,Rn),A=new L(0,Q,5);R.lerp(A,T(I(p.tidy))),E(u.test.current,m.p4>0&&p.close<.02,R.x,R.z),E(u.scrap.current,m.p5>0,s.x0+2*t+2*o+(s.c-2*t-2*o)/2+1.5*T(m.p5),s.zr0+s.y2+y/2+U,j);const C=u.ref.current;if(C){C.visible=m.p4===0;const z=m.p1===0?P.rawBoard.length:s.c;C.scale.set(z,1,1),C.position.set(m.p1===0?0:s.x0+s.c/2,Q+P.thickness/2+.004,s.zr0+.05+M)}});const d=(p,m,S)=>l.jsx("mesh",{ref:u[p],geometry:m,material:r.wood(S)},p),h=s.x0,v=(p,m,S)=>l.jsx(be,{zIndexRange:[10,0],position:[m,1.2,S],center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{className:"scene-label cut",children:p})},p+m+S),x=s.zr0+P.endHeight/2-2.5,b=s.zr0+s.y2+s.sh/2-1.2;return l.jsxs(l.Fragment,{children:[d("raw",c.raw,"raw"),d("chunk",c.chunk,"chunk"),d("offcut",c.offcut,"offcut"),d("w",c.w,"strip-w"),d("r",c.r,"strip-r"),d("n",c.n,"strip-n"),d("waste",c.waste,"waste"),d("test",c.test,"test"),d("scrap",c.scrap,"scrap"),l.jsx("mesh",{ref:u.ref,material:r.cut,children:l.jsx("boxGeometry",{args:[1,.02,.1]})}),n&&l.jsx(be,{zIndexRange:[10,0],position:[h+6,1.2,s.zr0-.8],center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{className:"scene-label ref",children:"Reference edge"})}),e===1&&l.jsxs(l.Fragment,{children:[l.jsx("mesh",{material:r.cut,position:[h+s.c+o/2,1.03,0],children:l.jsx("boxGeometry",{args:[.1,.02,P.rawBoard.width+.4]})}),v(ke(s.c,a),h+s.c,s.zr0-1.4)]}),e===2&&l.jsxs(l.Fragment,{children:[l.jsx("mesh",{material:r.cut,position:[h+s.c/2,1.03,s.zr0+P.endHeight+o/2],children:l.jsx("boxGeometry",{args:[s.c,.02,.1]})}),v(ke(P.endHeight,a),h-1.8,s.zr0+P.endHeight/2)]}),e===3&&l.jsxs(l.Fragment,{children:[l.jsx("mesh",{material:r.cut,position:[h+s.c/2,1.03,s.zr0+s.y2+s.sh+o/2],children:l.jsx("boxGeometry",{args:[s.c,.02,.1]})}),v(ke(s.sh,a),h-1.8,s.zr0+s.y2+s.sh/2)]}),e===4&&l.jsxs(l.Fragment,{children:[[h+s.e+s.k/2,h+s.c-s.e-s.k/2].map(p=>l.jsx("mesh",{material:r.cut,position:[p,1.03,x],children:l.jsx("boxGeometry",{args:[.1,.02,P.endHeight+.3]})},p)),v(ke(s.e,a),h+s.e/2,x-2.6)]}),e===5&&l.jsxs(l.Fragment,{children:[[h+t+o/2,h+2*t+o*1.5].map(p=>l.jsx("mesh",{material:r.cut,position:[p,1.03,b],children:l.jsx("boxGeometry",{args:[.1,.02,s.sh+.3]})},p)),v(ke(t,a),h+t/2,b+2.4)]})]})}function mt(t,e,n){const{cur:i}=te();K(()=>{const r=t.current;if(!r)return;const s=i.current.off[e],a=n==null?void 0:n(i.current);r.position.set(s[0]+((a==null?void 0:a[0])??0),s[1]+((a==null?void 0:a[1])??0),s[2]+((a==null?void 0:a[2])??0))})}function Qt({index:t}){const{cur:e,model:n,mats:i,select:r}=te(),s=n.rods[t],a=f.useRef(null),o=t===0?"rod-front":"rod-back";mt(a,o,u=>[0,(1-T(u.rods))*2.4,0]);const c=ne(u=>u.showRods);return K(()=>{a.current&&(a.current.visible=c&&e.current.rods>.01)}),l.jsx("group",{ref:a,children:l.jsx("mesh",{position:s.center,rotation:[Math.PI/2,0,0],material:i.brass,...qe(o,r),children:l.jsx("cylinderGeometry",{args:[s.r,s.r,s.length,20]})})})}function Ps(){const{cur:t,model:e,mats:n,select:i}=te(),r=f.useRef(null),s=f.useRef(null),a=f.useRef(null),o=f.useRef(-1),c=ne(x=>x.showPins),u=e.pins.length;mt(r,"pins"),Oe(s),Oe(a),f.useLayoutEffect(()=>{o.current=-1},[e]);const d=f.useMemo(()=>an(),[]),h=f.useMemo(()=>bn(),[]);K(()=>{r.current&&(r.current.visible=c&&t.current.pins>.001);const x=t.current.pins;x===o.current||!s.current||!a.current||(o.current=x,e.pins.forEach((b,p)=>{const m=I(x*e.pinRows-b.row),S=(1-T(m))*1,w=m>0?1:0,y=b.base[0];D.rotation.set(0,b.dir===1?0:Math.PI,0),D.position.set(y+b.dir*(-d.buried+S),b.y,b.z),D.scale.set(w,w,w),D.updateMatrix(),s.current.setMatrixAt(p,D.matrix),D.rotation.set(0,0,0),D.position.set(y+b.dir*(d.eye+S),b.y,b.z),D.scale.set(w,w,w),D.updateMatrix(),a.current.setMatrixAt(p,D.matrix)}),s.current.instanceMatrix.needsUpdate=!0,a.current.instanceMatrix.needsUpdate=!0)});const v=qe("pins",i);return l.jsxs("group",{ref:r,children:[l.jsx("instancedMesh",{ref:s,args:[h,n.pinMats,u],...v}),l.jsx("instancedMesh",{ref:a,args:[void 0,void 0,u],material:n.eye,children:l.jsx("cylinderGeometry",{args:[P.pinEyeDia/2,P.pinEyeDia/2,P.pinDia+.004,10]})})]})}function Kt({end:t}){const{cur:e,model:n,mats:i,select:r}=te(),s=f.useRef(null),a=f.useRef(null),o=f.useRef(null),c=f.useRef(-1),u=ne(v=>v.showScrews),d=f.useMemo(()=>n.screws.map((v,x)=>({s:v,i:x})).filter(v=>v.s.end===t),[n,t]);mt(s,t==="front"?"screws-front":"screws-back"),Oe(a),Oe(o),f.useLayoutEffect(()=>{c.current=-1},[n]),K(()=>{s.current&&(s.current.visible=u&&e.current.screws>.001);const v=e.current.screws;v===c.current||!a.current||!o.current||(c.current=v,d.forEach(({s:x,i:b},p)=>{const m=I(v*n.screws.length-b),S=(1-T(m))*1.6,w=m>0?1:0,y=x.dir[0];D.rotation.set(0,0,Math.PI/2),D.position.set(x.head[0]+y*(x.length/2-S),x.head[1],x.head[2]),D.scale.set(w,w*x.length,w),D.updateMatrix(),a.current.setMatrixAt(p,D.matrix),D.position.set(x.head[0]+y*(.02-S),x.head[1],x.head[2]),D.scale.set(w,w,w),D.updateMatrix(),o.current.setMatrixAt(p,D.matrix)}),a.current.instanceMatrix.needsUpdate=!0,o.current.instanceMatrix.needsUpdate=!0)});const h=qe("screws",r);return l.jsxs("group",{ref:s,children:[l.jsx("instancedMesh",{ref:a,args:[void 0,void 0,d.length],material:i.screw,...h,children:l.jsx("cylinderGeometry",{args:[P.corner.screwShaftDia/2,P.corner.screwShaftDia/2,1,10]})}),l.jsx("instancedMesh",{ref:o,args:[void 0,void 0,d.length],material:i.screw,...h,children:l.jsx("cylinderGeometry",{args:[P.corner.screwHeadDia/2,P.corner.screwHeadDia/2,.08,14]})})]})}function en(t,e,n,i){const r=i*n[n.length-1];for(let s=1;s<e.length;s++){const a=e[s-1],o=e[s];if(n[s]<=r)t.push(a[0],a[1],a[2],o[0],o[1],o[2]);else{const c=(r-n[s-1])/(n[s]-n[s-1]);c>0&&t.push(a[0],a[1],a[2],a[0]+(o[0]-a[0])*c,a[1]+(o[1]-a[1])*c,a[2]+(o[2]-a[2])*c);break}}}function tn(t,e){t.setPositions(e);const n=t;n.instanceCount=e.length/6,n._maxInstanceCount=void 0}function Rs(){const{cur:t,model:e,select:n}=te(),i=f.useRef(null),r=Xe(p=>p.size),s=ne(p=>p.showStrings),a=ne(p=>p.trueScale),o=ne(p=>p.selected),c=f.useRef(""),u=f.useRef([]),d=f.useRef([]),h=(p,m)=>{const S=new An({color:p,linewidth:m,worldUnits:!1}),w=new zn,y=new hs(w,S);return y.frustumCulled=!1,y.visible=!1,{material:S,geometry:w,lines:y}},v=f.useMemo(()=>h(J.steel,1.4),[]),x=f.useMemo(()=>h(J.wireHot,3.4),[]);mt(i,"strings"),f.useEffect(()=>{v.material.worldUnits=a,v.material.linewidth=a?P.wireDia:1.4,x.material.worldUnits=a,x.material.linewidth=a?P.wireDia*1.5:3.4,v.material.needsUpdate=!0,x.material.needsUpdate=!0},[a,v,x]),f.useEffect(()=>{v.material.resolution.set(r.width,r.height),x.material.resolution.set(r.width,r.height)},[r,v,x]),f.useEffect(()=>{v.material.color.set(o==="strings"?J.highlight:J.steel)},[o,v]),f.useLayoutEffect(()=>{c.current=""},[e]),K(()=>{const p=t.current,m=s&&p.strings>.001;if(i.current&&(i.current.visible=m),!m)return;const S=p.strings<e.pairs.length-.001?Math.ceil(p.strings-1e-6)-1:-1,w=`${p.strings.toFixed(3)}|${p.stubs.toFixed(2)}|${S}|${e.strings.length}|${e.L}`;if(w===c.current)return;c.current=w;const y=u.current,g=d.current;y.length=0,g.length=0,e.pairs.forEach(([_,M],U)=>{const E=I(p.strings-U);if(E<=0)return;const j=e.strings[_],R=e.strings[M],A=U===S?g:y;if(A.push(...j.points[0],...R.points[0]),en(A,j.points,j.lengths,E),en(A,R.points,R.lengths,E),E>=.999&&p.stubs>.01){const C=p.stubs<.999?-Math.pow(1-p.stubs,1.6)*4:0;for(const z of[j.stub,R.stub])g.push(z[0][0],z[0][1]+C,z[0][2],z[1][0],z[1][1]+C,z[1][2])}}),v.lines.visible=y.length>0,x.lines.visible=g.length>0,y.length&&tn(v.geometry,y),g.length&&tn(x.geometry,g)});const b=p=>{p.delta>5||(p.stopPropagation(),n("strings"))};return l.jsxs("group",{ref:i,children:[l.jsx("primitive",{object:v.lines,onClick:b}),l.jsx("primitive",{object:x.lines,onClick:b})]})}function Us({model:t}){const{cur:e,mats:n}=te(),i=f.useRef(null),r=f.useRef(-1),s=f.useMemo(()=>new ht,[]);return K(()=>{const a=e.current.explode,o=i.current;if(!o||(o.visible=a>.02&&e.current.close>.5,!o.visible||a===r.current))return;r.current=a;const c=pt(a),u=[],d=(x,b)=>u.push(...x,...b),h=(x,b)=>[x[0]+b[0],x[1]+b[1],x[2]+b[2]];for(const x of t.pins)d(h(x.base,c.pins),h(x.base,c["front-end"]));for(const x of t.screws)d(h(x.head,c[x.end==="front"?"screws-front":"screws-back"]),h(x.head,c[x.end==="front"?"front-end":"back-end"]));t.rods.forEach((x,b)=>d(h(x.center,c[b===0?"rod-front":"rod-back"]),h(x.center,c[b===0?"front-end":"back-end"]))),d(h(t.front.center,c["front-end"]),t.front.center),d(h(t.back.center,c["back-end"]),t.back.center),d(h(t.sides[0].center,c["side-l"]),t.sides[0].center),d(h(t.sides[1].center,c["side-r"]),t.sides[1].center);const v=cn(t,0).strings;for(const x of[v.min[0],v.max[0]])for(const b of[v.min[2],v.max[2]])d([x+c.strings[0],v.min[1]+c.strings[1],b],[x,v.min[1],b]);s.setAttribute("position",new Ce(u,3))}),l.jsx("lineSegments",{ref:i,geometry:s,material:n.guide,frustumCulled:!1})}const Bs=[{id:"front-end",text:()=>"Front end × 1",dy:2.4},{id:"back-end",text:()=>"Back end × 1",dy:2.4},{id:"side-r",text:()=>"Side × 2",dy:2.2},{id:"rod-front",text:()=>"Bridge rod × 2",dy:1.8},{id:"pins",text:t=>`Zither pin × ${t.pins.length}`,dy:-2.6},{id:"screws-front",text:()=>"Corner screw × 12",dy:2.4},{id:"strings",text:t=>`String × ${t.strings.length}`,dy:2}];function Ds({model:t,explode:e}){const n=f.useMemo(()=>cn(t,e),[t,e]);if(e<=.5)return null;const i=I((e-.5)*4);return l.jsx("group",{children:Bs.map(({id:r,text:s,dy:a})=>{const o=n[r];if(!o)return null;const c=[(o.min[0]+o.max[0])/2,(o.min[1]+o.max[1])/2,(o.min[2]+o.max[2])/2],u=[c[0],a>0?o.max[1]+a:Math.max(.4,o.min[1]+a),c[2]];return l.jsxs("group",{children:[l.jsx(Ze,{points:[c,u],color:"#44525e",lineWidth:1,transparent:!0,opacity:.7*i}),l.jsx(be,{zIndexRange:[10,0],position:u,center:!0,style:{pointerEvents:"none",opacity:i},children:l.jsx("span",{className:"scene-label part",children:s(t)})})]},r)})})}function Cs({model:t,label:e}){const n=-t.half+.012,i=t.d.openingWidth/2-.05,r=[[n,.05,-i],[n,2.95,-i],[n,2.95,i],[n,.05,i],[n,.05,-i]],s=t.strings[Math.floor(t.strings.length/2)].stub,a=[s[1][0]+.9,s[1][1]+.6,s[1][2]];return l.jsxs("group",{children:[l.jsx(Ze,{points:r,color:"#d62828",lineWidth:2.5,dashed:!0,dashSize:.35,gapSize:.2}),l.jsx(Ze,{points:[s[0],a],color:"#d62828",lineWidth:2}),l.jsx(be,{zIndexRange:[10,0],position:a,center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{className:"scene-label cut",children:e})})]})}function Ae({a:t,b:e,label:n,off:i=[0,0,0]}){const r=[(t[0]+e[0])/2+i[0],(t[1]+e[1])/2+i[1],(t[2]+e[2])/2+i[2]];return l.jsxs("group",{children:[l.jsx(Ze,{points:[t,e],color:"#0b5cad",lineWidth:2}),l.jsx(be,{zIndexRange:[10,0],position:r,center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{className:"scene-label dim",children:n})})]})}function Ue({at:t,to:e,label:n}){return l.jsxs("group",{children:[l.jsx(Ze,{points:[t,e],color:"#0b5cad",lineWidth:1.5,dashed:!0,dashSize:.2,gapSize:.15}),l.jsx(be,{zIndexRange:[10,0],position:e,center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{className:"scene-label dim",children:n})})]})}function Os(t,e,n){const i=$n(t).shape;if(i==="round")return`Edge radius ${n(e)}`;const r=Nn(t,P.thickness,e);return i==="ridge"?`45º ridge, ${n(r)} drop`:`Point: outside drops ${n(r)}`}const Ts={rods:!0,pins:!0,screws:!0,strings:!0};function nn({model:t,units:e,present:n=Ts}){const i=lt(g=>g.dims),r={...i,rod:i.rod&&n.rods,pin:i.pin&&n.pins,screw:i.screw&&n.screws,string:i.string&&n.strings},{d:s}=t,a=s.overallLength,o=P.endLength,c=P.endHeight,u=t.half,d=g=>ke(g,e),h=o/2+1.4,v=t.stringZ[0],x=t.stringZ[t.stringZ.length-1],b=t.stringY+.5,p=t.strings.length,m=u+P.thickness/2,S=t.pins[t.pins.length-1],w=t.screws.find(g=>g.end==="back"&&g.head[2]>0),y=t.stringZ[Math.floor(p/2)];return l.jsxs("group",{children:[r.length&&l.jsx(Ae,{a:[-a/2,0,h],b:[a/2,0,h],label:`Length ${d(a)}`}),r.width&&l.jsx(Ae,{a:[-a/2-1.4,0,-o/2],b:[-a/2-1.4,0,o/2],label:`Width ${d(o)}`}),r.height&&l.jsx(Ae,{a:[a/2+1.4,0,h-1.4],b:[a/2+1.4,c,h-1.4],label:`Height ${d(c)}`}),r.opening&&l.jsx(Ae,{a:[-u,t.sideTop,-s.openingWidth/2],b:[u,t.sideTop,-s.openingWidth/2],label:`Opening ${d(t.L)} × ${d(s.openingWidth)}`,off:[0,.9,1.2]}),r.span&&l.jsx(Ae,{a:[0,b,v],b:[0,b,x],label:`String span ${Ve(s.span,e)}`,off:[0,.8,0]}),r.spacing&&l.jsx(Ae,{a:[u-1.2,b,0],b:[u-1.2,b,s.spacing],label:`Spacing ${Ve(s.spacing,e)}`,off:[0,.8,1]}),r.drop&&l.jsx(Ae,{a:[u-.6,t.sideTop,-4.25],b:[u-.6,c,-4.25],label:`Drop ${d(c-t.sideTop)}`,off:[0,.5,-1]}),r.lift&&t.sideLift>0&&l.jsx(Ae,{a:[-u*.5,0,o/2-.5],b:[-u*.5,t.sideLift,o/2-.5],label:`Side lift ${d(t.sideLift)}`,off:[0,.2,1.4]}),r.edge&&l.jsx(Ue,{at:[a/2-t.back.edge/2,c-t.back.edge/2,-o/2+1.6],to:[a/2+1.6,c+1.4,-o/2+1.6],label:Os(t.back.profile,t.back.edge,d)}),r.end&&l.jsx(Ue,{at:[m,c,-o/2+1],to:[m+.5,c+2.6,-o/2+1],label:`End × 2: ${d(o)} × ${d(c)} × ${d(P.thickness)}`}),r.side&&l.jsx(Ue,{at:[-u*.4,t.sideTop,o/2-.5],to:[-u*.4,c+1.7,o/2+1.6],label:`Side × 2: ${d(t.L)} × ${d(t.sideHeight)} × ${d(P.thickness)}`}),r.rod&&t.hasRod&&l.jsx(Ue,{at:[m,t.rodTop,o/2],to:[m+1.2,t.rodTop+1.8,o/2+1.4],label:`Rod × 2: ${Ve(P.rodDia,e)} dia × ${d(o)}`}),r.pin&&l.jsx(Ue,{at:S.eye,to:[S.eye[0]-1.6,S.eye[1]+1.8,S.eye[2]],label:`Pin × ${p}: ${Ve(P.pinDia,e)} dia × ${d(P.pinLength)}`}),r.screw&&l.jsx(Ue,{at:w.head,to:[w.head[0]+1.6,w.head[1]-.2,w.head[2]+1.6],label:`Screw × 12: #8 × ${d(w.length)}`}),r.string&&l.jsx(Ue,{at:[0,t.stringY,y],to:[0,t.stringY+2.6,y],label:`Wire × ${p}: ${Ve(P.wireDia,e)} dia, ${d(s.freeLength)} free`})]})}const sn={};function ks({mode:t,model:e,camName:n,nonce:i,reduced:r,aspect:s}){const{camera:a,gl:o}=Xe(),c=f.useRef(null),u=f.useRef(null),d=f.useRef(!0),h=f.useRef(n);h.current=n;const v=f.useRef(e);return v.current=e,f.useEffect(()=>{var m,S,w,y;const x=At(h.current,v.current,s,t==="model"?ne.getState().explode:0),b=new L(...x.pos),p=new L(...x.target);if(d.current){d.current=!1;const g=t==="model"?sn[t]:void 0;g&&(b.set(...g.pos),p.set(...g.target)),a.position.copy(b),(m=c.current)==null||m.target.copy(p),(S=c.current)==null||S.update();return}r?(a.position.copy(b),(w=c.current)==null||w.target.copy(p),(y=c.current)==null||y.update()):u.current={pos:b,target:p}},[i,t]),f.useEffect(()=>()=>{c.current&&(sn[t]={pos:a.position.toArray(),target:c.current.target.toArray()})},[a,t]),f.useEffect(()=>{const x=o.domElement;let b=0,p=0,m=0;const S=w=>{var g,_;const y=performance.now();if(y-b<320&&Math.hypot(w.clientX-p,w.clientY-m)<36){b=0;const M=At(h.current,v.current,s,t==="model"?ne.getState().explode:0);u.current={pos:new L(...M.pos),target:new L(...M.target)},r&&(a.position.set(...M.pos),(g=c.current)==null||g.target.set(...M.target),(_=c.current)==null||_.update(),u.current=null)}else b=y,p=w.clientX,m=w.clientY};return x.addEventListener("pointerup",S),()=>x.removeEventListener("pointerup",S)},[o,a,r,s,t]),K((x,b)=>{var w;window.__debugCam&&(window.__cam={pos:a.position.toArray(),target:(w=c.current)==null?void 0:w.target.toArray(),goal:u.current&&{pos:u.current.pos.toArray(),target:u.current.target.toArray()},aspect:s});const p=u.current,m=c.current;if(m&&(m.autoRotate=t==="model"&&ne.getState().orbit&&!r&&!p),!p||!m)return;const S=1-Math.exp(-6*Math.min(b,.05));a.position.lerp(p.pos,S),m.target.lerp(p.target,S),m.update(),a.position.distanceTo(p.pos)<.05&&m.target.distanceTo(p.target)<.05&&(u.current=null)}),l.jsx(Kn,{ref:c,makeDefault:!0,enableDamping:!0,dampingFactor:.12,rotateSpeed:.7,zoomSpeed:.9,panSpeed:.9,minDistance:3,maxDistance:140,maxPolarAngle:Math.PI/2-.02,autoRotateSpeed:.675,touches:{ONE:kt.ROTATE,TWO:kt.DOLLY_PAN},mouseButtons:{LEFT:xt.ROTATE,MIDDLE:xt.DOLLY,RIGHT:xt.PAN},onStart:()=>{u.current=null,t==="model"&&ne.getState().set({orbit:!1})}})}function Is({target:t,explode:e,reduced:n,snap:i,children:r}){const{cur:s,mats:a,highlight:o}=te(),c=f.useRef({...t,explode:e});c.current={...t,explode:e},f.useLayoutEffect(()=>{i>0&&(Object.assign(s.current,c.current),s.current.off=pt(c.current.explode))},[i]);const u=ne(p=>p.seeThrough),d=ne(p=>p.selected),h=f.useMemo(()=>new _t(J.maple),[]),v=f.useMemo(()=>new _t(J.mapleFinished),[]),x=f.useRef({n:0,t:0}),b=Xe(p=>p.scene);return f.useEffect(()=>{window.__debugCam&&(window.__scene=b)},[b]),K((p,m)=>{bs(s.current,c.current,Math.min(m,.05),n),window.__debugCam&&(window.__cur={...s.current,off:void 0},window.__tgt=c.current);const S=s.current;for(const[y,g]of a.woodAll){const _=Lt.includes(y);_&&g.color.copy(h).lerp(v,I(S.finish));const M=o.has(y)||d===y;g.emissiveIntensity=M?d===y?.55:.32:0;const U=_&&u;g.transparent!==U&&(g.transparent=U,g.opacity=U?.26:1,g.depthWrite=!U,g.needsUpdate=!0)}for(const[y,g]of[["pins",a.nickel],["pins",a.pinThread],["screws",a.screw],["rod-front",a.brass]]){const _=o.has(y)||d===y||y==="rod-front"&&(o.has("rod-back")||d==="rod-back");g.emissiveIntensity=_?.4:0}const w=x.current;w.n++,w.t+=m,w.t>=1&&(window.__fps=Math.round(w.n/w.t),w.n=0,w.t=0)},-10),l.jsx(l.Fragment,{children:r})}const Hs=11,rn=.08,Ye=.75,on=11,Ws=.03;function $s({children:t}){const{cur:e}=te(),n=f.useRef(null);return K(()=>{const i=n.current;i&&(i.position.z=T(I((e.current.pasta-2.25)/.75))*Hs)}),l.jsx("group",{ref:n,children:t})}const se=8,Ns=(t,e,n)=>{const i=t/se*Math.PI*2,r=4,s=Math.cos(i),a=Math.sin(i),o=e*Math.sign(s)*Math.abs(s)**(2/r),c=n*Math.sign(a)*Math.abs(a)**(2/r),u=Math.sign(o)*Math.abs(o/e)**(r-1)/e,d=Math.sign(c)*Math.abs(c/n)**(r-1)/n,h=Math.hypot(u,d)||1;return{u:o,v:c,nu:u/h,nv:d/h}};function Gs(){const{cur:t,model:e,mats:n}=te(),i=e.strings.length,r=i-1,s=14,a=e.d.freeLength,o=-(a-1)/2,c=(a-1)/2,u=e.stringZ,d=u[i-1]-u[0],h=(e.d.spacing-P.wireDia)/2*.97,v=rn/2,x=e.stringY+v+.004,b=x+v+Ye,p=f.useMemo(()=>{let E=5;const j=()=>(E=E*16807%2147483647)/2147483647;return Array.from({length:r},(R,A)=>({drop:2+j()*1.5,delay:j()*.6,amp:.008+j()*.04,lam:2.5+j()*3.5,phi:j()*Math.PI*2,lift:A%3*.004,shade:.94+j()*.1}))},[r]),m=f.useMemo(()=>{const E=r*(s+1)*se,j=new ht;j.setAttribute("position",new Ie(new Float32Array(E*3),3)),j.setAttribute("normal",new Ie(new Float32Array(E*3),3));const R=new Float32Array(E*2),A=new Float32Array(E*3);for(let z=0;z<r;z++)for(let H=0;H<=s;H++)for(let B=0;B<se;B++){const W=(z*(s+1)+H)*se+B;R[W*2]=H/s*3+z*.37,R[W*2+1]=B/se*.5+z*.11;const k=p[z].shade;A[W*3]=k,A[W*3+1]=k*.99,A[W*3+2]=k*.96}j.setAttribute("uv",new Ie(R,2)),j.setAttribute("color",new Ie(A,3));const C=[];for(let z=0;z<r;z++)for(let H=0;H<s;H++)for(let B=0;B<se;B++){const W=(z*(s+1)+H)*se+B,k=(z*(s+1)+H)*se+(B+1)%se,Le=W+se,re=k+se;C.push(W,Le,k,k,Le,re)}return j.setIndex(C),j.boundingSphere=new Ne(new L,1e3),j},[r,p]),S=f.useMemo(()=>Array.from({length:se},(E,j)=>Ns(j,h,v)),[h,v]),w=f.useRef(null),y=f.useRef(null),g=f.useRef(null),_=f.useRef(null),M=f.useRef(null),U=f.useRef("");return f.useLayoutEffect(()=>{U.current=""},[m,e]),K(()=>{const E=t.current.pasta,j=T(I(E)),R=I(E-1),A=T(I((E-2)/.25)),C=o+(c-o)*R;if(w.current&&(w.current.visible=E>.02&&R<.999,w.current.position.set((C+c)/2,x+(1-j)*2.6,(u[0]+u[i-1])/2),w.current.scale.set(Math.max(.001,c-C),1,d)),g.current&&_.current){const z=T(I((E-.55)/.45));g.current.visible=E>.55&&A<.999,g.current.position.set(C,b+(1-z)*4.5+A*4.5,(u[0]+u[i-1])/2),_.current.rotation.z=-(C-o)/Ye}if(y.current){y.current.visible=R>.001;const z=`${R.toFixed(4)}|${I((E-2)/.5).toFixed(3)}`;if(R>.001&&z!==U.current){U.current=z;const H=m.attributes.position,B=m.attributes.normal,W=Ws+v,k=T(I((E-2)/.5)),Le=x+(W-x)*k;for(let re=0;re<r;re++){const ie=p[re],Ge=(u[re]+u[re+1])/2,ce=Math.max(o,C-ie.delay),ee=Math.max(o,ce-ie.drop),ve=[],ye=[],Fe=[];for(let $=0;$<=s;$++){let N;$===0?N=o:$===1?N=(o+ee)/2:$===2?N=ee:$<s?N=ee+(ce-ee)*($-2)/(s-3):N=C;const Se=ce-ee>1e-6?I((N-ee)/(ce-ee)):1,G=W+ie.lift+(Le-W-ie.lift)*T(Se)**1.5,O=1-Se;ve.push(N),ye.push(G),Fe.push(Ge+ie.amp*Math.sin((N-o)/ie.lam*Math.PI*2+ie.phi)*O)}for(let $=0;$<=s;$++){const N=Math.max(0,$-1),Se=Math.min(s,$+1),G=ve[Se]-ve[N]||1e-6,O=ye[Se]-ye[N],ue=Math.hypot(G,O),oe=-O/ue,Me=G/ue;for(let we=0;we<se;we++){const Ee=S[we],de=(re*(s+1)+$)*se+we;H.setXYZ(de,ve[$]+Ee.v*oe,ye[$]+Ee.v*Me,Fe[$]+Ee.u),B.setXYZ(de,Ee.nv*oe,Ee.nv*Me,Ee.nu)}}}H.needsUpdate=!0,B.needsUpdate=!0}}if(M.current){const z=E<.05?"":E<=1.001?"Lay the sheet across the strings":E<2?"Roll once: the strings cut strands that drop through":E<2.25?"Lift the rolling pin":E<2.97?"Slide the frame sideways: the raised sides pass over the pasta":"The pasta is left on the table";M.current.textContent!==z&&(M.current.textContent=z),M.current.style.display=z?"inline-block":"none"}}),l.jsxs("group",{children:[l.jsx("mesh",{ref:w,material:n.dough,children:l.jsx("boxGeometry",{args:[1,rn,1]})}),l.jsx("mesh",{ref:y,geometry:m,material:n.strand,frustumCulled:!1}),l.jsx("group",{ref:g,children:l.jsxs("group",{ref:_,children:[l.jsx("mesh",{rotation:[Math.PI/2,0,0],material:n.wood("rolling-pin"),children:l.jsx("cylinderGeometry",{args:[Ye,Ye,on,28]})}),l.jsx("mesh",{position:[Ye+.005,0,0],material:n.stripe,children:l.jsx("boxGeometry",{args:[.02,.12,on*.8]})})]})}),l.jsx(be,{zIndexRange:[10,0],position:[0,5.5,(u[0]+u[i-1])/2],center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{ref:M,className:"scene-label part",style:{display:"none"}})})]})}function Fs(t){const e=_s(),n=f.useRef({...t.target,explode:t.explode,off:pt(t.explode)}),i=ne(u=>u.set),r=f.useMemo(()=>xs(t.model.L,t.model.sideHeight),[t.model.L,t.model.sideHeight]),s=f.useMemo(()=>new Set(t.highlight),[t.highlight]),a=ne(u=>u.dimensions),o=f.useMemo(()=>({cur:n,model:t.model,mill:r,mats:e,highlight:s,units:t.units,select:u=>i({selected:u})}),[t.model,r,e,s,t.units,i]),c=t.model;return l.jsxs(Pn.Provider,{value:o,children:[l.jsxs(Is,{target:t.target,explode:t.explode,reduced:t.reduced,snap:t.snap??0,children:[l.jsx("color",{attach:"background",args:["#dde3e8"]}),l.jsx("hemisphereLight",{args:["#ffffff","#9aa3ab",1.25]}),l.jsx("directionalLight",{position:[-20,40,25],intensity:1.7}),l.jsx("directionalLight",{position:[25,18,-18],intensity:.55}),l.jsx("mesh",{rotation:[-Math.PI/2,0,0],position:[0,-.02,0],material:e.floor,onClick:()=>i({selected:null}),children:l.jsx("planeGeometry",{args:[400,400]})}),l.jsx(Ls,{L:c.L,cutStage:t.cutStage,refEdgeLabel:t.showRefEdge}),l.jsxs($s,{children:[l.jsx(ct,{id:"front-end",size:c.front.size,grain:2,round:{profile:c.front.profile,size:c.front.edge,out:c.front.out},children:l.jsx(Jt,{side:"front"})}),l.jsx(ct,{id:"back-end",size:c.back.size,grain:2,round:{profile:c.back.profile,size:c.back.edge,out:c.back.out},children:l.jsx(Jt,{side:"back"})}),l.jsx(ct,{id:"side-l",size:c.sides[0].size,grain:0}),l.jsx(ct,{id:"side-r",size:c.sides[1].size,grain:0}),c.rods.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Qt,{index:0}),l.jsx(Qt,{index:1})]}),l.jsx(Ps,{}),l.jsx(Kt,{end:"front"}),l.jsx(Kt,{end:"back"}),l.jsx(Rs,{}),t.mode==="build"&&t.tailGuide&&t.target.stubs>.5&&l.jsx(Cs,{model:c,label:t.tailGuide})]}),t.mode==="build"&&t.target.pasta>0&&l.jsx(Gs,{}),l.jsx(Vs,{show:t.target.testHoles>.5&&t.target.close<.5}),t.mode==="model"&&l.jsx(Us,{model:c}),t.mode==="model"&&l.jsx(Ds,{model:c,explode:t.explode}),t.mode==="model"&&a&&t.explode<.02&&l.jsx(nn,{model:c,units:t.units}),t.mode==="build"&&a&&t.target.close>.9&&t.target.screws>.5&&l.jsx(nn,{model:c,units:t.units,present:{rods:t.target.rods>.5,pins:t.target.pins>.5,screws:t.target.screws>.5,strings:t.target.strings>.5}})]}),l.jsx(ks,{mode:t.mode,model:c,camName:t.camName,nonce:t.camNonce,reduced:t.reduced,aspect:t.aspect})]})}function Vs({show:t}){const{cur:e,mats:n,mill:i}=te(),r=f.useRef(null);return K(()=>{const s=r.current;if(!s)return;const a=e.current,o=Ct("test",a,i,Rn);o.lerp(new L(0,Q,5),T(I(a.tidy))),s.position.set(o.x,Q+P.thickness/2,o.z);const c=T(a.testHoles);s.visible=c>.01&&a.close<.02,s.scale.setScalar(Math.max(c,.001))}),l.jsxs("group",{ref:r,children:[[-1.5,1.5].map((s,a)=>l.jsxs("group",{position:[s,0,0],children:[l.jsx("mesh",{rotation:[-Math.PI/2,0,0],position:[0,.004,0],material:n.dark,children:l.jsx("circleGeometry",{args:[a===0?.094:.09,20]})}),l.jsx("mesh",{geometry:bn(),material:n.pinMats,rotation:[0,0,Math.PI/2],position:[0,-an().buried,0]})]},s)),t&&l.jsx(be,{zIndexRange:[10,0],position:[-1.5,1.2,0],center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{className:"scene-label part",children:"3/16 in."})}),t&&l.jsx(be,{zIndexRange:[10,0],position:[1.5,1.2,0],center:!0,style:{pointerEvents:"none"},children:l.jsx("span",{className:"scene-label part",children:"#15"})})]})}function Ks(t){const e=At(t.camName,t.model,t.aspect,0);return l.jsx(qn,{dpr:[1,1.75],camera:{fov:38,near:.2,far:600,position:e.pos},gl:{antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0},onPointerMissed:()=>ne.getState().set({selected:null}),style:{touchAction:"none"},children:l.jsx(Fs,{...t})})}function er({hasRod:t=!0}){const e=lt(r=>r.dims),n=lt(r=>r.setDim),i=lt(r=>r.setDims);return l.jsx("div",{className:"dimpanel","aria-label":"Choose dimensions to show",children:Gn.map(r=>{const s=Fn.filter(o=>o.group===r&&(t||o.key!=="rod")),a=s.every(o=>e[o.key]);return l.jsxs("div",{children:[l.jsxs("div",{className:"row",style:{justifyContent:"space-between"},children:[l.jsx("b",{children:r}),l.jsx("button",{className:"btn small",onClick:()=>i(s.map(o=>o.key),!a),children:a?"Hide all":"Show all"})]}),l.jsx("div",{className:"toggles",style:{marginTop:6},children:s.map(o=>l.jsxs("button",{className:"toggle","aria-pressed":e[o.key],onClick:()=>n(o.key,!e[o.key]),children:[l.jsx("span",{className:"box","aria-hidden":!0,children:e[o.key]?"✓":""}),o.label]},o.key))})]},r)})})}export{Ks as C,er as D,Qs as M};
