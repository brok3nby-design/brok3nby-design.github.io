import{M as Ot,O as Zt,B as te,F as E,S as he,U as qe,V as B,W as Qe,H as He,N as es,T as ts,C as se,a as b,A as Me,b as Ut,R as ss,c as is,d as as,L as os,e as rs,f as ns,g as ls,h as cs,i as us,j as hs,k as fs,l as ps,m as ds,P as ms,n as gs,o as Ge,p as $e,q as vs,G as zt,r as bs,s as Ft,t as Bt,u as rt,v as ws,w as Ms,x as xs,y as ys,z as Dt,D as Ts,Q as Cs,E as Ss}from"./three.module-EMPZ8zVT.js";import{m as _s,P as ee,N as Nt,L as Ps,g as As,F as nt,T as Ae}from"./index-mi2IdrUl.js";import{O as Es}from"./OrbitControls-Dnvo1t9i.js";import{b as Rs,d as zs}from"./brainPoints-Dru5UAKr.js";class ye{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fs=new Zt(-1,1,1,-1,0,1);class Bs extends te{constructor(){super(),this.setAttribute("position",new E([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new E([0,2,0,0,2,0],2))}}const Ds=new Bs;class lt{constructor(t){this._mesh=new Ot(Ds,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fs)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const je={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ns extends ye{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qe.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new lt(this.material)}render(t,n,d){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=d.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Lt extends ye{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,d){const c=t.getContext(),u=t.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let g,T;this.inverse?(g=0,T=1):(g=1,T=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(c.REPLACE,c.REPLACE,c.REPLACE),u.buffers.stencil.setFunc(c.ALWAYS,g,4294967295),u.buffers.stencil.setClear(T),u.buffers.stencil.setLocked(!0),t.setRenderTarget(d),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(c.EQUAL,1,4294967295),u.buffers.stencil.setOp(c.KEEP,c.KEEP,c.KEEP),u.buffers.stencil.setLocked(!0)}}class Ls extends ye{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Os{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const d=t.getSize(new B);this._width=d.width,this._height=d.height,n=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:He}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ns(je),this.copyPass.material.blending=es,this.timer=new ts}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const n=this.renderer.getRenderTarget();let d=!1;for(let c=0,u=this.passes.length;c<u;c++){const g=this.passes[c];if(g.enabled!==!1){if(g.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(c),g.render(this.renderer,this.writeBuffer,this.readBuffer,t,d),g.needsSwap){if(d){const T=this.renderer.getContext(),M=this.renderer.state.buffers.stencil;M.setFunc(T.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),M.setFunc(T.EQUAL,1,4294967295)}this.swapBuffers()}Lt!==void 0&&(g instanceof Lt?d=!0:g instanceof Ls&&(d=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const d=this._width*this._pixelRatio,c=this._height*this._pixelRatio;this.renderTarget1.setSize(d,c),this.renderTarget2.setSize(d,c);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(d,c)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Us extends ye{constructor(t,n,d=null,c=null,u=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=d,this.clearColor=c,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new se}render(t,n,d){const c=t.autoClear;t.autoClear=!1;let u,g;this.overrideMaterial!==null&&(g=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(u=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:d),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=g),t.autoClear=c}}const ks={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new se(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class xe extends ye{constructor(t,n=1,d,c){super(),this.strength=n,this.radius=d,this.threshold=c,this.resolution=t!==void 0?new B(t.x,t.y):new B(256,256),this.clearColor=new se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),g=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(u,g,{type:He,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){const Y=new Qe(u,g,{type:He,depthBuffer:!1});Y.texture.name="UnrealBloomPass.h"+A,Y.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(Y);const I=new Qe(u,g,{type:He,depthBuffer:!1});I.texture.name="UnrealBloomPass.v"+A,I.texture.generateMipmaps=!1,this.renderTargetsVertical.push(I),u=Math.round(u/2),g=Math.round(g/2)}const T=ks;this.highPassUniforms=qe.clone(T.uniforms),this.highPassUniforms.luminosityThreshold.value=c,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:T.vertexShader,fragmentShader:T.fragmentShader}),this.separableBlurMaterials=[];const M=[6,10,14,18,22];u=Math.round(this.resolution.x/2),g=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(M[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new B(1/u,1/g),u=Math.round(u/2),g=Math.round(g/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const K=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=K,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qe.clone(je.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:je.vertexShader,fragmentShader:je.fragmentShader,premultipliedAlpha:!0,blending:Me,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new se,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new lt(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let d=Math.round(t/2),c=Math.round(n/2);this.renderTargetBright.setSize(d,c);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(d,c),this.renderTargetsVertical[u].setSize(d,c),this.separableBlurMaterials[u].uniforms.invSize.value=new B(1/d,1/c),d=Math.round(d/2),c=Math.round(c/2)}render(t,n,d,c,u){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const g=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),u&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=d.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=d.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let T=this.renderTargetBright;for(let M=0;M<this.nMips;M++)this._fsQuad.material=this.separableBlurMaterials[M],this.separableBlurMaterials[M].uniforms.colorTexture.value=T.texture,this.separableBlurMaterials[M].uniforms.direction.value=xe.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[M]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[M].uniforms.colorTexture.value=this.renderTargetsHorizontal[M].texture,this.separableBlurMaterials[M].uniforms.direction.value=xe.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[M]),t.clear(),this._fsQuad.render(t),T=this.renderTargetsVertical[M];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(d),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=g}_getSeparableBlurMaterial(t){const n=[],d=t/3;for(let g=0;g<t;g++)n.push(.39894*Math.exp(-.5*g*g/(d*d))/d);const c=[],u=[];for(let g=1;g<t;g+=2){const T=n[g],M=g+1<t?n[g+1]:0,K=T+M;c.push((g*T+(g+1)*M)/K),u.push(K)}return new he({defines:{KERNEL_PAIRS:c.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:c},gaussianWeights:{value:u}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new he({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}xe.BlurDirectionX=new B(1,0);xe.BlurDirectionY=new B(0,1);const We={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Is extends ye{constructor(){super(),this.isOutputPass=!0,this.uniforms=qe.clone(We.uniforms),this.material=new ss({name:We.name,uniforms:this.uniforms,vertexShader:We.vertexShader,fragmentShader:We.fragmentShader}),this._fsQuad=new lt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,d){this.uniforms.tDiffuse.value=d.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},is.getTransfer(this._outputColorSpace)===as&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===os?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rs?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ns?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===us?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function Hs(_,{onSelect:t,onFlow:n,onTour:d}={}){const c=e=>_.querySelector(e),u=c(".brain-canvas"),g=!_s(),T=[],M=(e,i,s,o)=>{e.addEventListener(i,s,o),T.push(()=>e.removeEventListener(i,s,o))};let K=20261218;const A=()=>(K=K*1664525+1013904223>>>0,K/4294967296),Y=zs(A);let I;try{I=new fs({canvas:u,antialias:!1,powerPreference:"high-performance"})}catch{return _.classList.add("no-gl"),null}const ct=Math.min(devicePixelRatio||1,1.75);I.setPixelRatio(ct),I.setClearColor(1312022,1);const R=new ps;R.background=new se("#140516"),R.fog=new ds(1312022,.045);const y=new ms(38,1,.1,80),C=new Es(y,u);C.enablePan=!1,C.enableDamping=!0,C.dampingFactor=.07,C.autoRotate=!g,C.autoRotateSpeed=.55,C.minPolarAngle=Math.PI*.22,C.maxPolarAngle=Math.PI*.72;const J=new Os(I);J.addPass(new Us(R,y));const ut=new xe(new B(256,256),.3,.55,.5);J.addPass(ut),J.addPass(new Is);const{pos:z,col:ie,nor:kt,siz:It,pha:Vt,reg:Gt,regionOf:$t}=Rs(1,A),ae=new te;ae.setAttribute("position",new E(z,3)),ae.setAttribute("color",new E(ie,3)),ae.setAttribute("aNormal",new E(kt,3)),ae.setAttribute("aSize",new E(It,1)),ae.setAttribute("aPhase",new E(Vt,1)),ae.setAttribute("aRegion",new E(Gt,1));const Ee=ee.map(()=>1),ht=ee.map(()=>1),L={uTime:{value:0},uScale:{value:1},uAct:{value:Ee},uScan:{value:-2},uCalm:{value:1},uFlash:{value:new gs(0,0,0,-10)}},Wt=new he({uniforms:L,transparent:!0,depthWrite:!1,depthTest:!1,blending:Me,vertexShader:`
      attribute vec3 color; attribute vec3 aNormal; attribute float aSize; attribute float aPhase; attribute float aRegion;
      uniform float uTime; uniform float uScale; uniform float uAct[${ee.length}]; uniform float uScan; uniform float uCalm; uniform vec4 uFlash;
      varying vec3 vCol; varying float vA;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        float facing = 1.0;
        if (dot(aNormal,aNormal) > 0.1) {
          vec3 n = normalize(normalMatrix * aNormal);
          facing = 0.16 + 0.84 * smoothstep(-0.15, 0.55, dot(n, normalize(-mv.xyz)));
        }
        float a = uAct[int(aRegion + 0.5)];
        float off = 1.0 - clamp(a, 0.0, 1.0);                     // out of focus: few, big, faint dots
        float keep = mix(1.0, step(0.8, fract(aPhase * 7.31)), smoothstep(0.35, 0.75, off));
        float lum = a * mix(1.0, 0.16, off) + 0.022 * off;
        float tw = 0.72 + 0.28 * sin(uTime * (1.2 + aPhase * 2.0) + aPhase * 40.0);
        // slow waves of firing that roll across the surface
        float w1 = sin(dot(position, vec3(3.1, 2.3, 4.0)) - uTime * 1.6 + aPhase * 0.6);
        float w2 = sin(dot(position, vec3(-4.2, 3.0, 1.7)) + uTime * 1.1);
        float fire = smoothstep(0.86, 1.0, w1) + 0.7 * smoothstep(0.9, 1.0, w2);
        float scan = smoothstep(0.05, 0.0, abs(position.y - uScan));
        float fl = uFlash.w > -5.0 ? smoothstep(0.5, 0.0, abs(distance(position, uFlash.xyz) - (uTime - uFlash.w) * 1.5)) * max(0.0, 1.0 - (uTime - uFlash.w) * 0.9) : 0.0;
        float b = (tw + (fire * 0.8 + scan * 1.2) * uCalm + fl * mix(1.1, 3.0, uCalm)) * lum;
        vCol = color * b + vec3(1.0) * ((fire * 0.08 + scan * 0.2) * uCalm + fl * mix(0.1, 0.6, uCalm)) * lum;
        vA = facing * keep;
        gl_PointSize = aSize * uScale * (1.0 + (fire * 0.8 + fl) * uCalm + off * 4.5) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vCol; varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float s = smoothstep(0.5, 0.05, d);
        gl_FragColor = vec4(vCol * s * vA, 1.0);
      }`}),ft=new Ge(ae,Wt);ft.frustumCulled=!1,R.add(ft);const Re=[];{const e=[];for(let r=0;r<z.length/3;r+=23)e.push(r);const i=[],s=[];for(let r=0;r<2600;r++){const h=e[A()*e.length|0],m=e[A()*e.length|0],x=z[h*3]-z[m*3],a=z[h*3+1]-z[m*3+1],p=z[h*3+2]-z[m*3+2],f=x*x+a*a+p*p;f>.16||f<.01||(i.push(z[h*3],z[h*3+1],z[h*3+2],z[m*3],z[m*3+1],z[m*3+2]),s.push(ie[h*3],ie[h*3+1],ie[h*3+2],ie[m*3],ie[m*3+1],ie[m*3+2]))}const o=new te;o.setAttribute("position",new E(i,3)),o.setAttribute("color",new E(s,3));const l=new $e({vertexColors:!0,transparent:!0,opacity:.07,blending:Me,depthWrite:!1,depthTest:!1});R.add(new vs(o,l)),Re.push([l,l.opacity,.12])}const fe=new zt;for(const[e,i]of[[1.25,.28],[1.42,.12],[.5,.2]]){const s=[];for(let h=0;h<=160;h++){const m=h/160*Math.PI*2;s.push(new b(Math.cos(m)*e,0,Math.sin(m)*e))}const o=new te().setFromPoints(s),l=e===1.42?new bs({color:15985367,transparent:!0,opacity:i,dashSize:.04,gapSize:.07}):new $e({color:16742973,transparent:!0,opacity:i}),r=new Ft(o,l);r.computeLineDistances(),fe.add(r),Re.push([l,i,.18])}fe.position.y=-1.32,R.add(fe);const pe=fe.children[0].clone();pe.material=new $e({color:16777215,transparent:!0,opacity:.22}),pe.scale.setScalar(.78),R.add(pe),Re.push([pe.material,.22,0]);{const e=[];for(let l=0;l<900;l++){const r=Y(),h=5+A()*9;e.push(r[0]*h,r[1]*h,r[2]*h)}const i=new te;i.setAttribute("position",new E(e,3));const s=document.createElement("canvas");s.width=s.height=32;const o=s.getContext("2d");o.fillStyle="#fff",o.beginPath(),o.arc(16,16,14,0,Math.PI*2),o.fill(),R.add(new Ge(i,new Bt({color:9075353,size:.035,map:new rt(s),alphaTest:.5,transparent:!0,opacity:.7,depthWrite:!1})))}const oe={frontal:[new b(.22,.42,.74),new b(-.22,.42,.74)],parietal:[new b(.3,.56,-.2),new b(-.3,.56,-.2)],temporal:[new b(.78,-.24,.2),new b(-.78,-.24,.2)],occipital:[new b(.2,.12,-.92),new b(-.2,.12,-.92)],cerebellum:[new b(.3,-.52,-.84),new b(-.3,-.52,-.84)],stem:[new b(0,-1.12,-.38)],hippocampus:[new b(0,-.08,.05)],speech:[new b(-.74,-.03,.46)]},S={};ee.forEach((e,i)=>{S[e.id]={...e,type:"part",index:i,c:new se(e.color)}}),Nt.forEach(e=>{S[e.id]={...e,type:"node",c:new se(e.color),p:new b}});const V=Nt.map(e=>S[e.id]),O={};function Qt(){const e=s=>S[s].type==="part"?oe[s][0].clone().normalize():O[s];for(const s of V)if(s.dir)O[s.id]=new b(...s.dir).normalize();else if(S[s.near].type==="part"){const o=Y();O[s.id]=e(s.near).clone().add(new b(o[0],o[1],o[2]).multiplyScalar(.5)).normalize()}for(const s of V)if(!s.dir&&S[s.near].type==="node"){const o=Y();O[s.id]=O[s.near].clone().add(new b(o[0],o[1],o[2]).multiplyScalar(.9)).normalize()}const i=new b;for(let s=0;s<400;s++)for(const o of V){const l=new b;for(const r of V){if(o===r)continue;i.subVectors(O[o.id],O[r.id]);const h=Math.max(i.length(),.05);l.addScaledVector(i,.03/(h*h*h))}l.addScaledVector(o.dir?i.set(...o.dir).normalize():e(o.near),o.dir?.05:.022),l.y-=O[o.id].y*.035,O[o.id].add(l).normalize()}}Qt();let de={rx:2.6,ry:1.7};function Ht(){for(const e of V)e.p.set(O[e.id].x*de.rx,O[e.id].y*de.ry,O[e.id].z*de.rx)}function pt(e,i){const s=oe[e];return s.length===1||!i||s[0].distanceToSquared(i)<s[1].distanceToSquared(i)?s[0]:s[1]}const ze=(()=>{const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d"),s=i.createRadialGradient(64,64,0,64,64,64);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.12,"rgba(255,255,255,.9)"),s.addColorStop(.3,"rgba(255,255,255,.22)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),i.strokeStyle="rgba(255,255,255,.55)",i.lineWidth=1.5,i.beginPath(),i.arc(64,64,34,0,Math.PI*2),i.stroke(),new rt(e)})();for(const e of V)e.sprite=new ws(new Ms({map:ze,color:e.c,transparent:!0,blending:Me,depthWrite:!1})),R.add(e.sprite),e.lit=1,e.litTarget=1,e.pop=0;const Fe=[];for(const e of V)(e.sats||[]).forEach((i,s,o)=>{const l=Y();Fe.push({n:e,name:i,phase:s/o.length*Math.PI*2,tilt:new b(l[0],l[1],l[2]).normalize(),r:.17+.012*o.length})});const dt=(()=>{const e=document.createElement("canvas");e.width=e.height=64;const i=e.getContext("2d"),s=i.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,"rgba(255,255,255,.55)"),s.addColorStop(.5,"rgba(255,255,255,.22)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,64,64),new rt(e)})(),re=new te;re.setAttribute("position",new E(new Float32Array(Fe.length*3),3)),re.setAttribute("color",new E(new Float32Array(Fe.length*3),3));const mt=new Bt({size:.11,map:ze,vertexColors:!0,transparent:!0,blending:Me,depthWrite:!1,sizeAttenuation:!0});R.add(new Ge(re,mt));const me=56,ge=Ps.map(([e,i,s,o],l)=>{const r=S[e],h=S[i],m=new te;m.setAttribute("position",new E(new Float32Array((me+1)*3),3));const x=new Float32Array((me+1)*3);for(let f=0;f<=me;f++){const v=r.c.clone().lerp(h.c,f/me);x.set([v.r,v.g,v.b],f*3)}m.setAttribute("color",new E(x,3));const a=new $e({vertexColors:!0,transparent:!0,opacity:0,blending:Me,depthWrite:!1}),p=new Ft(m,a);return p.frustumCulled=!1,R.add(p),m.setDrawRange(0,0),{key:`${e}>${i}`,from:e,to:i,A:r,B:h,label:s,both:o,geo:m,mat:a,line:p,curve:null,born:.6+l*.16,lit:1,litTarget:1,boost:0,pulses:[0,1,2].map(f=>({t:A(),speed:.16+A()*.1,dir:o&&f===1?-1:1}))}});function jt(){for(const e of ge){const i=e.B.type==="node"?e.B.p:null,s=e.A.type==="node"?e.A.p:null,o=s||pt(e.from,i),l=i||pt(e.to,s),r=o.clone().add(l).multiplyScalar(.5),h=r.length()<.2?new b(0,1,0):r.clone().normalize(),m=e.to==="hippocampus"||e.from==="hippocampus";r.addScaledVector(h,m?.15:.35+o.distanceTo(l)*.22),e.curve=new Cs(o.clone(),r,l.clone()),e.geo.attributes.position.array.set(e.curve.getPoints(me).flatMap(x=>[x.x,x.y,x.z])),e.geo.attributes.position.needsUpdate=!0}}const ne=new te,gt=ge.length*3;ne.setAttribute("position",new E(new Float32Array(gt*3),3)),ne.setAttribute("color",new E(new Float32Array(gt*3),3));const vt=mt.clone();vt.size=.16;const bt=new Ge(ne,vt);bt.frustumCulled=!1,R.add(bt);const wt=c(".brain-labels"),le=[];function Mt(e){const i=document.createElement("button");if(i.className=`lab ${e.type}`,i.style.setProperty("--c",e.color),i.textContent=e.name,e.badge){i.classList.add("main");const s=document.createElement("small");s.textContent=e.badge,i.append(s)}i.addEventListener("click",s=>{s.stopPropagation(),X(e.id)}),i.addEventListener("pointerenter",()=>{k=e.id}),i.addEventListener("pointerleave",()=>{k===e.id&&(k=null)}),wt.appendChild(i),le.push({o:e,el:i,vis:0})}ee.forEach(e=>Mt(S[e.id])),V.forEach(Mt);let U=null,Te=As("sfx")!==!1;const Be=[220,247,277,330,370,415,440,494,554,659,740,831,880];function G(e=0,i=.05,s=.5){if(Te)try{U=U||new(window.AudioContext||window.webkitAudioContext),U.state==="suspended"&&U.resume();const o=U.currentTime,l=U.createOscillator(),r=U.createOscillator(),h=U.createGain(),m=Be[(e%Be.length+Be.length)%Be.length]*(1+(Math.random()-.5)*.012);l.type="sine",l.frequency.value=m,r.type="triangle",r.frequency.value=m*2.005,h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(i,o+.012),h.gain.exponentialRampToValueAtTime(1e-4,o+s),l.connect(h),r.connect(h),h.connect(U.destination),l.start(o),r.start(o),l.stop(o+s),r.stop(o+s)}catch{}}let ce=null,Ce=null,ve=null,k=null,$=!1,De=-1,Ne=0;const qt=c(".brain-tour"),Se=c(".brain-panel"),Xe=c(".brain-panel-body"),D=e=>String(e).replace(/[&<>"]/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[i]);function Xt(e){return ge.filter(i=>i.from===e||i.to===e).map(i=>{const s=i.from===e?i.to:i.from,o=i.both?"↔":i.from===e?"→":"←";return{l:i,other:s,arrow:o}})}function _e(e,i){const s=!e;ce=e||null,ee.forEach((o,l)=>{ht[l]=s?1:e.includes(o.id)?1.05:0}),V.forEach(o=>{o.litTarget=s?1:e.includes(o.id)?1.3:0}),ge.forEach(o=>{o.litTarget=s?1:i.includes(o.key)?2.4:0}),Kt(e)}let N=null;const Q=new Ts,Pe=new b,Le=new b,Ke=new b;function Kt(e){if(N=null,!e||!e.length||!ue.dist)return;const i=Q.setFromVector3(y.position).theta;let s=-1/0,o=null;for(const l of[1.2,1.38,1.56])for(let r=0;r<36;r++){const h=r/36*Math.PI*2;Pe.setFromSphericalCoords(1,l,h),Le.set(Math.cos(h),0,-Math.sin(h)),Ke.crossVectors(Pe,Le);let m=0;const x=[];for(const f of e){const v=S[f],w=v.type==="part"?oe[f].reduce((P,W)=>P.dot(Pe)>W.dot(Pe)?P:W):v.p,Z=w.dot(Pe)/(w.length()||1);m+=f==="hippocampus"?0:(v.type==="part"?1.5:.45)*Math.min(Z,.6),v.type==="node"&&Z<-.2&&Math.hypot(w.dot(Le),w.dot(Ke))<.95&&(m-=1.2),x.push([w.dot(Le),w.dot(Ke)])}let a=1.2;for(let f=0;f<x.length;f++)for(let v=0;v<f;v++)a=Math.min(a,Math.hypot((x[f][0]-x[v][0])*.7,x[f][1]-x[v][1]));const p=Math.abs(Math.atan2(Math.sin(h-i),Math.cos(h-i)));m+=a*1.6-p*.16,m>s&&(s=m,o={theta:h,phi:l})}N={...o,r:ue.dist*.9},g&&y.position.setFromSphericalCoords(N.r,N.phi,N.theta)}C.addEventListener("start",()=>{N=null});function Oe(e){L.uFlash.value.set(e.x,e.y,e.z,L.uTime.value)}function X(e,i){if($&&!i&&be(),Ce&&(Ce=null,i||n==null||n(null)),ve=e,le.forEach(r=>r.el.classList.toggle("on",r.o.id===e)),_.classList.toggle("panel-open",!!e),t==null||t(e),!e){Se.classList.remove("open"),_e(null);return}const s=S[e],o=Xt(e);_e([e,...o.map(r=>r.other)],o.map(r=>r.l.key)),o.forEach(r=>{r.l.boost=1}),s.type==="part"?(Oe(oe[e][0]),G(s.index,.06,.7)):(s.pop=1,G(8+V.indexOf(s)%5,.05,.5));let l=`<div class="tag">${s.type==="part"?"Part of the brain":D(s.kind)}</div><h2>${D(s.name)}</h2>`;if(s.type==="part"?l+=`<p class="role">${D(s.role)}</p><div class="pair"><div><span>In a real brain</span>${D(s.real)}</div><div><span>In yours</span>${D(s.yours)}</div></div>`:l+=`<p class="role">${D(s.what)}</p>`,s.bars){const r=Math.max(...s.bars.map(h=>h[1]));l+=`<div class="brain-bars">${s.bars.map((h,m)=>`<div class="brain-bar"><span>${D(h[0])}</span><u style="width:${h[1]/r*100}%;animation-delay:${m*50}ms"></u><b>${h[1]}</b></div>`).join("")}</div>`}s.items&&(l+=`<ul class="items">${s.items.map(r=>`<li><b>${D(r[0])}</b><em>${D(r[1])}</em></li>`).join("")}</ul>`),s.sats&&(l+=`<ul class="items">${s.sats.map(r=>`<li><b>${D(r)}</b></li>`).join("")}</ul>`),o.length&&(l+=`<div class="links"><h3>Wired to</h3>${o.map(r=>`<button class="chip" data-id="${r.other}" style="--cc:${S[r.other].color}"><i></i><div>${r.arrow} <b>${D(S[r.other].name)}</b><br><span>${D(r.l.label)}</span></div></button>`).join("")}</div>`),s.aside&&(l+=`<p class="aside">${D(s.aside)}</p>`),Xe.innerHTML=l,Se.style.setProperty("--c",s.color),Se.classList.add("open"),Se.scrollTop=0,Xe.querySelectorAll(".chip").forEach(r=>r.addEventListener("click",()=>X(r.dataset.id)))}M(c(".brain-close"),"click",()=>{G(0,.03,.2),X(null)}),M(window,"keydown",e=>{e.key==="Escape"&&(be(),X(null))});const Ye=new Ss,Je=new zt;{const e=new Ut({visible:!1}),i=new xs(1,20,14),s=(o,l,r,h,m,x,a)=>{const p=new Ot(i,e);p.scale.set(o,l,r),p.position.set(h,m,x),p.userData.part=a,Je.add(p)};s(.72,.56,.94,0,.06,0,null),s(.3,.22,.54,.5,-.24,.16,"temporal"),s(.3,.22,.54,-.5,-.24,.16,null),s(.5,.26,.34,0,-.45,-.6,"cerebellum"),s(.13,.45,.13,0,-.75,-.3,"stem"),R.add(Je)}const xt=new b;function yt(e,i){const s=u.getBoundingClientRect(),o=e-s.left,l=i-s.top;let r=null,h=34;for(const x of le){if(x.o.type!=="node"||x.sx===void 0)continue;const a=Math.hypot(x.sx-o,x.sy-l);a<h&&(h=a,r=x.o.id)}if(r)return r;Ye.setFromCamera(new B(o/s.width*2-1,-(l/s.height)*2+1),y);const m=Ye.intersectObjects(Je.children)[0];return m?m.object.userData.part?m.object.userData.part:ee[$t(m.point.x,m.point.y,m.point.z)].id:null}let Ue=null;M(u,"pointerdown",e=>{Ue=[e.clientX,e.clientY]}),M(u,"pointerup",e=>{if(!Ue||Math.hypot(e.clientX-Ue[0],e.clientY-Ue[1])>7)return;const i=yt(e.clientX,e.clientY);i?X(i===ve&&S[i].type==="part"?"hippocampus":i):ve||Ce?(G(0,.03,.2),X(null)):(Ye.ray.at(y.position.length(),xt),Oe(xt.clone().normalize().multiplyScalar(.8)),G(3+(Math.random()*6|0),.035,.35))}),M(u,"pointermove",e=>{e.pointerType!=="mouse"||e.buttons||(k=yt(e.clientX,e.clientY),u.style.cursor=k?"pointer":"grab")});function Yt(e){if($&&be(),X(null,!0),Ce=e,n==null||n(e),!e)return;const i=nt.find(s=>s.id===e);_e(i.on,i.links),i.on.forEach(s=>{const o=S[s];o.type==="part"?Oe(oe[s][0]):o.pop=1}),G(2+nt.indexOf(i)*2,.05,.7)}const Tt=6.5;let Ze=!1,et=0;function tt(e){De=e,Ne=0;const i=Ae[e],s=nt.find(o=>o.id===i.step);c(".brain-tour-n").textContent=`${s.name} · ${e+1} of ${Ae.length}`,_.style.setProperty("--step",s.color),n==null||n(i.step),c(".brain-tour-t").textContent=i.t,_e(i.on,i.links),ge.forEach(o=>{i.links.includes(o.key)&&(o.boost=1,o.pulses.forEach((l,r)=>{l.t=o.both&&l.dir<0?1:-r*.18}))}),i.on.forEach(o=>{const l=S[o];l.type==="part"?Oe(oe[o][0]):l.pop=1}),et||G(e+2,.055,.8)}function Ct(e){Ze=e;const i=c(".brain-tour-pause");i.textContent=e?"Play":"Pause"}const st=e=>{$&&(De+e>=Ae.length&&et++,tt((De+e+Ae.length)%Ae.length))};M(c(".brain-tour-back"),"click",()=>st(-1)),M(c(".brain-tour-next"),"click",()=>st(1)),M(c(".brain-tour-pause"),"click",()=>Ct(!Ze));function St(){X(null,!0),$=!0,et=0,Ct(!1),d==null||d(!0),c(".brain-tour").classList.add("open"),c(".brain-go").textContent="■ Stop",_.classList.add("touring"),tt(0)}function be(){$&&($=!1,De=-1,d==null||d(!1),n==null||n(null),c(".brain-tour").classList.remove("open"),c(".brain-go").textContent="▶ Follow a thought",_.classList.remove("touring"),ve||_e(null))}M(c(".brain-go"),"click",()=>{$?(be(),G(0,.03,.2)):St()}),M(c(".brain-spin"),"click",e=>{C.autoRotate=!C.autoRotate,e.currentTarget.setAttribute("aria-pressed",C.autoRotate),G(C.autoRotate?5:1,.04,.25)}),M(c(".brain-sound"),"click",e=>{Te=!Te,e.currentTarget.setAttribute("aria-pressed",Te),G(6,.05,.3)});let H=0,j=0,ke=new B,Ie=new B,we=!1;function ue(){H=Math.max(1,_.clientWidth),j=Math.max(1,_.clientHeight),we=innerWidth<=900,I.setSize(H,j,!1),J.setSize(H,j),y.aspect=H/j;const e=H/j<.9;de=e?{rx:1.38,ry:2.05}:{rx:2.1,ry:1.5},Ht(),jt();const i=Math.tan(Dt.degToRad(y.fov/2)),s=Math.max((de.ry+.6)/i,(de.rx+(e?.5:.9))/(i*y.aspect));ue.dist=s,C.minDistance=s*.45,C.maxDistance=s*1.25,ue.done?y.position.setLength(s):(y.position.set(s*.92,s*.2,s*.42),ue.done=!0),L.uScale.value=j*ct*(we?.0125:.0105),y.updateProjectionMatrix()}const _t=new ResizeObserver(()=>ue());_t.observe(_),T.push(()=>_t.disconnect()),ue();const Pt=new ys,F=new b,it=new b,Jt=new se;let At=null;function Et(){const e=Math.min(Pt.getDelta(),.1),i=Pt.elapsedTime;L.uTime.value=i;const s=ce?0:1,o=1-Math.pow(.04,e);L.uCalm.value+=(s-L.uCalm.value)*o,ut.strength=.16+.05*L.uCalm.value;for(const[a,p,f]of Re)a.opacity=p*(f+(1-f)*L.uCalm.value);if(C.autoRotateSpeed=ce?.12:.55,N&&!g){Q.setFromVector3(y.position);const a=1-Math.pow(.12,e),p=Math.atan2(Math.sin(N.theta-Q.theta),Math.cos(N.theta-Q.theta));Q.theta+=p*a,Q.phi+=(N.phi-Q.phi)*a,Q.radius+=(N.r-Q.radius)*a,y.position.setFromSpherical(Q),Math.abs(p)<.01&&(N=null)}if(C.update(),ve)Ie.set(we?0:(Se.offsetWidth+14)/2,we?j*.17:0);else if($&&ce){const a=le.filter(w=>ce.includes(w.o.id)&&w.sy!==void 0).map(w=>w.sy+ke.y),p=Math.min(...a),f=Math.max(...a),v=qt.offsetTop-40;Ie.set(0,Math.max(we?62:52,Math.min(f-v,p-34))),f-p>v-34&&!N&&y.position.setLength(Math.min(C.maxDistance,y.position.length()*(1+.35*e)))}else Ie.set(0,0);ke.lerp(Ie,1-Math.pow(.002,e)),y.setViewOffset(H,j,ke.x,ke.y,H,j),k!==At&&(At=k,k&&!ve&&!$&&G(S[k].type==="part"?S[k].index:9,.012,.15));for(let a=0;a<Ee.length;a++){const p=ht[a]+(k===ee[a].id?.5:0);Ee[a]+=(p-Ee[a])*(1-Math.pow(.01,e))}L.uScan.value=Math.sin(i*.45)*.95-.15,pe.position.y=L.uScan.value,pe.scale.setScalar(.25+.75*Math.sqrt(Math.max(.02,1-(L.uScan.value/1.12)**2))),fe.rotation.y=i*.12,fe.children[1].rotation.y=-i*.3;for(const a of V){a.lit+=(a.litTarget+(k===a.id?.5:0)-a.lit)*(1-Math.pow(.01,e)),a.pop*=Math.pow(.02,e);const p=.27*a.size*(1+.06*Math.sin(i*2+a.size*9)+a.pop*.7)*(.75+.25*Math.min(a.lit,1.5))*(1+1.5*Math.max(0,1-a.lit));a.sprite.position.copy(a.p),a.sprite.scale.setScalar(p);const f=a.lit<.5;f!==a.soft&&(a.soft=f,a.sprite.material.map=f?dt:ze),a.sprite.material.opacity=Math.min(1,.1+.75*a.lit)*Math.min(1,i*.9)}const l=re.attributes.position.array,r=re.attributes.color.array;Fe.forEach((a,p)=>{const f=a.phase+i*.5,v=F.set(0,1,0).cross(a.tilt).normalize().clone(),w=F.copy(a.tilt).cross(v).normalize(),Z=a.n.p.x+(v.x*Math.cos(f)+w.x*Math.sin(f))*a.r,P=a.n.p.y+(v.y*Math.cos(f)+w.y*Math.sin(f))*a.r,W=a.n.p.z+(v.z*Math.cos(f)+w.z*Math.sin(f))*a.r;l.set([Z,P,W],p*3);const q=Math.min(1.2,.03+.82*a.n.lit)*Math.min(1,i*.6);r.set([a.n.c.r*q,a.n.c.g*q,a.n.c.b*q],p*3)}),re.attributes.position.needsUpdate=!0,re.attributes.color.needsUpdate=!0;const h=ne.attributes.position.array,m=ne.attributes.color.array;ge.forEach((a,p)=>{const f=g?1:Dt.clamp((i-a.born)/1.3,0,1),v=1-Math.pow(1-f,3);a.geo.setDrawRange(0,Math.floor(v*(me+1))),a.lit+=(a.litTarget-a.lit)*(1-Math.pow(.01,e)),a.boost*=Math.pow(.25,e),a.mat.opacity=Math.min(.95,.012+.19*a.lit+.35*a.boost),a.pulses.forEach((w,Z)=>{w.t+=e*w.speed*(1+a.boost*2.2+(a.lit>1.5?1.2:0))*w.dir,w.t>1&&(w.t-=1),w.t<0&&w.dir<0&&(w.t+=1);const P=(p*3+Z)*3;if(f<1||w.t<0){h[P]=h[P+1]=h[P+2]=999;return}a.curve.getPoint(w.t,F),h[P]=F.x,h[P+1]=F.y,h[P+2]=F.z;const W=Jt.copy(a.A.c).lerp(a.B.c,w.t),q=Math.min(1.6,.8*a.lit)*Math.sqrt(Math.max(0,Math.sin(Math.PI*w.t)));m[P]=(W.r*.6+.4)*q,m[P+1]=(W.g*.6+.4)*q,m[P+2]=(W.b*.6+.4)*q})}),ne.attributes.position.needsUpdate=!0,ne.attributes.color.needsUpdate=!0,$&&(Ze||(Ne+=e),c(".brain-tour-p").style.width=`${Math.min(100,Ne/Tt*100)}%`,Ne>Tt&&st(1)),J.render(),y.getWorldDirection(it);for(const a of le){const p=a.o;let f=1;if(p.type==="part"){const Ve=oe[p.id];let ot=Ve[0];Ve.length>1&&Ve[1].distanceToSquared(y.position)<ot.distanceToSquared(y.position)&&(ot=Ve[1]),F.copy(ot),p.id!=="hippocampus"&&(f=F.clone().normalize().dot(it)<.25?1:0,F.multiplyScalar(1.07))}else F.copy(p.p),f=F.dot(it)>.7&&!p.badge?.3:1;ce&&(f=ce.includes(p.id)?1:$||Ce?0:.16),F.project(y);const v=(F.x*.5+.5)*H,w=(-F.y*.5+.5)*j;a.sx=v,a.sy=w,a.vis+=(f*Math.min(1,Math.max(0,i-1.2))-a.vis)*.15;const Z=p.type==="node"&&v>H*.5,P=a.w||(a.w=a.el.offsetWidth),W=p.type==="node"?10+13*p.size*(we?.8:1):4,q=p.type==="node"?Z?v+W:v-W-P:v+4;a.lx=Math.max(4,Math.min(H-P-4,q)),a.ly=Math.abs(a.lx-q)>6?w+24:w,a.w=P}const x=le.filter(a=>a.vis>.05).sort((a,p)=>a.ly-p.ly);for(let a=0;a<x.length;a++)for(let p=0;p<a;p++){const f=x[p],v=x[a];v.lx<f.lx+f.w&&f.lx<v.lx+v.w&&v.ly-f.ly<17&&(v.ly=f.ly+17)}for(const a of le)a.el.style.transform=`translate3d(${Math.round(a.lx)}px,${Math.round(a.ly)}px,0)`,a.el.style.opacity=a.vis.toFixed(2),a.el.style.pointerEvents=a.vis>.4?"auto":"none";Rt=requestAnimationFrame(Et)}let Rt=0;c(".brain-spin").setAttribute("aria-pressed",C.autoRotate),c(".brain-sound").setAttribute("aria-pressed",Te),Et();const at={select:X,showFlow:Yt,startTour:St,stopTour:be,showStep:tt,controls:C,camera:y,byId:S,dispose(){var e;cancelAnimationFrame(Rt),be(),T.forEach(i=>i()),C.dispose(),R.traverse(i=>{var s;(s=i.geometry)==null||s.dispose(),i.material&&[].concat(i.material).forEach(o=>{var l;(l=o.map)==null||l.dispose(),o.dispose()})}),ze.dispose(),dt.dispose(),(e=J.dispose)==null||e.call(J),I.dispose(),I.forceContextLoss();try{U==null||U.close()}catch{}wt.replaceChildren(),Xe.replaceChildren(),window.brainMap===at&&delete window.brainMap}};return window.brainMap=at,at}export{Hs as mountBrain};
