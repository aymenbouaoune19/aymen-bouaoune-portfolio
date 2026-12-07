import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Clock,
  Color,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  TorusGeometry,
  Mesh,
  MeshBasicMaterial,
  WebGLRenderer,
  WireframeGeometry,
  Vector2,
} from "three";
import { simplexNoise } from "./noise.glsl";

export interface SceneInput {
  pointerX: number;
  pointerY: number;
  scroll: number;
  hero: number;
}

const palette = {
  teal: new Color("#2ee6c5"),
  violet: new Color("#8b5cf6"),
  amber: new Color("#f5a524"),
};

const coreVertex = `
uniform float uTime;
uniform float uAmp;
uniform float uSize;
uniform vec2 uPointer;
attribute float aRandom;
varying float vDisp;
varying float vRandom;
${simplexNoise}
void main(){
  vec3 dir=normalize(position);
  float n=snoise(dir*1.6+vec3(uTime*0.18,uTime*0.12,uPointer.x*0.6));
  float n2=snoise(dir*4.0-vec3(uTime*0.3));
  float pull=smoothstep(0.55,1.0,dot(dir,normalize(vec3(uPointer,0.9))));
  float disp=n*uAmp+n2*0.06+pull*0.35;
  vDisp=disp;
  vRandom=aRandom;
  vec3 p=position+dir*disp;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=uSize*(0.6+aRandom*0.9)*(1.0/-mv.z);
}
`;

const coreFragment = `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uOpacity;
varying float vDisp;
varying float vRandom;
void main(){
  float d=length(gl_PointCoord-0.5);
  if(d>0.5) discard;
  float a=smoothstep(0.5,0.0,d);
  float t=clamp(vDisp*1.6+0.5,0.0,1.0);
  vec3 c=mix(uColorA,uColorB,t);
  c=mix(c,uColorC,smoothstep(0.92,1.0,vRandom)*0.8);
  gl_FragColor=vec4(c,a*uOpacity);
}
`;

const starVertex = `
uniform float uTime;
uniform float uSize;
attribute float aRandom;
varying float vAlpha;
void main(){
  vec3 p=position;
  p.y+=sin(uTime*0.2+aRandom*30.0)*0.15;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=uSize*(0.4+aRandom)*(1.0/-mv.z);
  vAlpha=0.35+0.65*abs(sin(uTime*0.6+aRandom*40.0));
}
`;

const starFragment = `
uniform vec3 uColor;
varying float vAlpha;
void main(){
  float d=length(gl_PointCoord-0.5);
  if(d>0.5) discard;
  gl_FragColor=vec4(uColor,smoothstep(0.5,0.0,d)*vAlpha*0.8);
}
`;

const randomAttribute = (count: number) => {
  const r = new Float32Array(count);
  for (let i = 0; i < count; i++) r[i] = Math.random();
  return new BufferAttribute(r, 1);
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export class PortfolioScene {
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(45, 1, 0.1, 100);
  private readonly clock = new Clock();
  private readonly rig = new Group();
  private readonly core: Points;
  private readonly coreMaterial: ShaderMaterial;
  private readonly cage: LineSegments;
  private readonly rings: Mesh[] = [];
  private readonly cageMaterial: LineBasicMaterial;
  private readonly ringMaterials: MeshBasicMaterial[] = [];
  private readonly stars: Points;
  private readonly starMaterial: ShaderMaterial;
  private readonly smooth = { x: 0, y: 0, scroll: 0, hero: 0 };
  private dpr = 1;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly input: SceneInput) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);
    this.camera.position.set(0, 0, 7);
    this.scene.add(this.rig);

    const sphere = new IcosahedronGeometry(1.55, 48);
    const coreGeometry = new BufferGeometry();
    coreGeometry.setAttribute("position", sphere.getAttribute("position"));
    coreGeometry.setAttribute("aRandom", randomAttribute(sphere.getAttribute("position").count));
    this.coreMaterial = new ShaderMaterial({
      vertexShader: coreVertex,
      fragmentShader: coreFragment,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAmp: { value: 0.32 },
        uSize: { value: 26 },
        uPointer: { value: new Vector2() },
        uOpacity: { value: 0.85 },
        uColorA: { value: palette.teal },
        uColorB: { value: palette.violet },
        uColorC: { value: palette.amber },
      },
    });
    this.core = new Points(coreGeometry, this.coreMaterial);
    this.rig.add(this.core);

    this.cageMaterial = new LineBasicMaterial({ color: palette.violet, transparent: true, opacity: 0.12, blending: AdditiveBlending });
    this.cage = new LineSegments(new WireframeGeometry(new IcosahedronGeometry(2.25, 1)), this.cageMaterial);
    this.rig.add(this.cage);

    [2.7, 3.15].forEach((radius, i) => {
      const material = new MeshBasicMaterial({ color: i ? palette.teal : palette.violet, transparent: true, opacity: 0.35, blending: AdditiveBlending });
      this.ringMaterials.push(material);
      const ring = new Mesh(new TorusGeometry(radius, 0.006, 8, 220), material);
      ring.rotation.set(Math.PI / 2.4 + i * 0.5, i * 0.6, 0);
      this.rings.push(ring);
      this.rig.add(ring);
    });

    const starCount = 2200;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = -Math.random() * 30 + 2;
    }
    const starGeometry = new BufferGeometry();
    starGeometry.setAttribute("position", new BufferAttribute(positions, 3));
    starGeometry.setAttribute("aRandom", randomAttribute(starCount));
    this.starMaterial = new ShaderMaterial({
      vertexShader: starVertex,
      fragmentShader: starFragment,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uSize: { value: 30 }, uColor: { value: new Color("#c4c8ff") } },
    });
    this.stars = new Points(starGeometry, this.starMaterial);
    this.scene.add(this.stars);

    this.resize();
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio, 2);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.coreMaterial.uniforms.uSize.value = 26 * this.dpr;
    this.starMaterial.uniforms.uSize.value = 30 * this.dpr;
  }

  render() {
    const t = this.clock.getElapsedTime();
    const s = this.smooth;
    s.x = lerp(s.x, this.input.pointerX, 0.05);
    s.y = lerp(s.y, this.input.pointerY, 0.05);
    s.scroll = lerp(s.scroll, this.input.scroll, 0.08);

    s.hero = lerp(s.hero, this.input.hero, 0.08);
    const mobile = window.innerWidth < 900;
    const p = Math.min(s.scroll, 1);
    const h = smoothstep(0, 0.75, s.hero);
    const end = smoothstep(0.9, 1, p);
    const heroX = mobile ? 0 : 2.1;
    const awayX = mobile ? 1.2 : 4.2;
    this.rig.position.x = lerp(lerp(heroX, awayX, h), 0, end);
    this.rig.position.y = lerp((mobile ? 1.1 : 0) + h * 0.6, 0, end);
    const scale = (mobile ? 0.72 : 1) * lerp(lerp(1, 1.5, h), 1.25, end);
    this.rig.scale.setScalar(scale);
    const fade = lerp(lerp(1, 0.16, h), 0.3, end);
    this.cageMaterial.opacity = 0.12 * fade;
    this.ringMaterials.forEach((m) => (m.opacity = 0.35 * fade));

    this.core.rotation.y = t * 0.12 + s.x * 0.6 + p * 4;
    this.core.rotation.x = s.y * 0.4 + p * 1.5;
    this.cage.rotation.y = -t * 0.08 - p * 2;
    this.cage.rotation.z = t * 0.05;
    this.rings[0].rotation.z = t * 0.2;
    this.rings[1].rotation.z = -t * 0.14;

    const u = this.coreMaterial.uniforms;
    u.uTime.value = t;
    u.uPointer.value.set(s.x, s.y);
    u.uAmp.value = 0.28 + Math.sin(t * 0.5) * 0.06 + p * 0.4;
    u.uOpacity.value = 0.9 * fade;

    this.starMaterial.uniforms.uTime.value = t;
    this.stars.position.y = s.scroll * 14;
    this.stars.rotation.y = s.x * 0.05;

    this.camera.position.x = s.x * 0.35;
    this.camera.position.y = -s.y * 0.25;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.renderer.dispose();
  }
}

export const supportsWebGL = (): boolean => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
};
