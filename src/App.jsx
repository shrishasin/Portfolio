import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, Terminal, Globe2, Cpu } from "lucide-react";
import complianceImage from "../assets/project-compliance-checker.jpg";
import crediImage from "../assets/project-crediverify.jpg";
import nexusImage from "../assets/project-nexus-ai.jpg";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { number:"01", name:"Legal Metrology Checker", type:"COMPLIANCE / WEB APPLICATION", description:"A tool exploring how e-commerce product listings can be checked against Legal Metrology requirements in India, with OCR-assisted extraction and correction guidance.", stack:["Python","OCR","React","Web scraping"], image:complianceImage, href:"/compliance-checker.html" },
  { number:"02", name:"CrediVerify", type:"FINTECH / CREDIT ASSESSMENT", description:"An alternative credit assessment concept using income, employment, utility payments and banking habits to make financial profiles easier to understand.", stack:["React","TypeScript","Supabase","Tailwind"], image:crediImage, href:"/crediverify.html" },
  { number:"03", name:"Nexus AI", type:"AI INTERFACE / WEB APPLICATION", description:"A unified interface concept for exploring responses from multiple AI assistants side by side from one place.", stack:["React","JavaScript","CSS","API"], image:nexusImage, href:"/nexus-ai.html" }
];

function OrbScene() {
  const mount = useRef(null);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
    camera.position.z = 7.4;
    const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    const coreGeometry = new THREE.IcosahedronGeometry(1.32, 5);
    const coreMaterial = new THREE.MeshPhysicalMaterial({ color:0x9b552f, metalness:.72, roughness:.22, transmission:.1, thickness:1.2, clearcoat:1 });
    group.add(new THREE.Mesh(coreGeometry, coreMaterial));
    group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.38, 2), new THREE.MeshBasicMaterial({ color:0xffa16a, wireframe:true, transparent:true, opacity:.2 })));
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.02,.009,12,180), new THREE.MeshBasicMaterial({color:0xff8a4c,transparent:true,opacity:.72}));
    ringA.rotation.set(1.05,.3,.35); group.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.32,.006,8,180), new THREE.MeshBasicMaterial({color:0xd9b4a0,transparent:true,opacity:.34}));
    ringB.rotation.set(.2,1.1,-.4); group.add(ringB);

    const coords = new Float32Array(240*3);
    for(let i=0;i<240;i++){coords[i*3]=(Math.random()-.5)*9;coords[i*3+1]=(Math.random()-.5)*7;coords[i*3+2]=(Math.random()-.5)*5;}
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position",new THREE.BufferAttribute(coords,3));
    const dust = new THREE.Points(dustGeometry,new THREE.PointsMaterial({color:0xffb18a,size:.018,transparent:true,opacity:.7}));
    scene.add(dust);
    scene.add(new THREE.AmbientLight(0xffffff,1.15));
    const key = new THREE.PointLight(0xff955c,38,12); key.position.set(3,3,4); scene.add(key);
    const rim = new THREE.PointLight(0x8a6aff,18,10); rim.position.set(-3,-2,-2); scene.add(rim);

    const pointer={x:0,y:0};
    const onMove=e=>{const r=host.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width-.5)*2;pointer.y=((e.clientY-r.top)/r.height-.5)*2;};
    host.addEventListener("pointermove",onMove);
    const resize=()=>{const w=host.clientWidth||1,h=host.clientHeight||1;camera.aspect=w/h;camera.position.z=w<600?8.8:7.4;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};
    const observer=new ResizeObserver(resize); observer.observe(host); resize();
    let frame;
    const animate=()=>{frame=requestAnimationFrame(animate);group.rotation.y+=.0028;group.rotation.x+=(pointer.y*.12-group.rotation.x)*.025;group.rotation.z+=(-pointer.x*.08-group.rotation.z)*.025;ringA.rotation.z+=.0018;ringB.rotation.x+=.0012;dust.rotation.y-=.00025;renderer.render(scene,camera);};
    animate();
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();host.removeEventListener("pointermove",onMove);coreGeometry.dispose();coreMaterial.dispose();dustGeometry.dispose();renderer.dispose();host.removeChild(renderer.domElement);};
  },[]);
  return <div className="orb-scene" ref={mount} aria-label="Interactive 3D abstract object" />;
}

function Header(){
  const [open,setOpen]=useState(false);
  const links=[["About","#about"],["Stack","#stack"],["Work","#work"],["Contact","#contact"]];
  return <header className="topbar">
    <a className="wordmark" href="#home">S<span>.</span></a>
    <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}>{open?<X size={20}/>:<Menu size={20}/>}</button>
    <nav className={open?"navigation is-open":"navigation"}>
      {links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
      <a className="nav-pill" href="mailto:Shrishasinha2006@gmail.com">Let’s talk <ArrowUpRight size={14}/></a>
    </nav>
  </header>;
}

export default function App(){
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.from(".hero-kicker,.hero-title,.hero-subtitle,.hero-cta,.hero-meta",{y:34,opacity:0,duration:.9,stagger:.12,ease:"power3.out",delay:.15});
      gsap.from(".orb-wrap",{scale:.78,opacity:0,duration:1.4,ease:"power3.out",delay:.25});
      gsap.utils.toArray(".section-reveal").forEach(el=>gsap.fromTo(el,{y:42,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 86%",once:true}}));
      gsap.utils.toArray(".project-card").forEach(el=>gsap.fromTo(el,{y:46,opacity:0},{y:0,opacity:1,duration:.8,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}}));
    });
    return ()=>ctx.revert();
  },[]);

  return <>
    <div className="grain" aria-hidden="true"/><Header/>
    <main>
      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true"/>
        <div className="hero-copy">
          <div className="hero-kicker"><span className="status-dot"/> OPEN TO INTERNSHIP OPPORTUNITIES <i/></div>
          <p className="hero-overline">HELLO, I’M SHRISHA SINHA</p>
          <h1 className="hero-title">Building for<br/><span>the digital</span> world<span className="title-period">.</span></h1>
          <p className="hero-subtitle">Computer Engineering student exploring frontend development, thoughtful interfaces and the details that make digital experiences feel alive.</p>
          <div className="hero-cta"><a className="button button-solid" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="text-link" href="#about">A little about me <ArrowDownRight size={16}/></a></div>
          <div className="hero-meta"><span><small>BASED IN</small>INDIA</span><span><small>STUDYING</small>COMPUTER ENGINEERING</span><span><small>GRADUATING</small>2028</span></div>
        </div>
        <div className="hero-visual"><div className="orb-wrap"><div className="orb-label orb-label-top">INTERACTIVE / 3D</div><OrbScene/><div className="orb-label orb-label-bottom"><b>01</b> DESIGN MEETS TECHNOLOGY</div></div><div className="hero-side-note">CREATIVE DEVELOPMENT · 2026</div></div>
        <a className="scroll-indicator" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="intro-section section-reveal" id="about">
        <div className="section-index">01 / ABOUT</div>
        <div className="intro-content"><p className="micro-label">CURIOUS BY NATURE. LEARNING BY BUILDING.</p><h2>I like turning<br/><span>ideas into interfaces.</span></h2>
          <div className="intro-bottom"><p>I’m pursuing a BTech in Computer Engineering at Ramrao Adik Institute of Technology. I’m building my foundations in web development through hands-on projects, experimentation and continuous learning.</p><a className="circle-link" href="#contact" aria-label="Get in touch"><ArrowUpRight size={22}/></a></div>
        </div>
        <div className="intro-decoration"><span>DESIGN</span><span>DEVELOP</span><span>ITERATE</span></div>
      </section>

      <section className="stack-section" id="stack">
        <div className="section-heading section-reveal"><div className="section-index">02 / CURRENT TOOLKIT</div><div><p className="micro-label">TOOLS I’M WORKING WITH</p><h2>Learning. Making.<br/><span>Getting better.</span></h2></div><p className="section-description">A snapshot of the technologies and tools I’m exploring as I grow as a developer.</p></div>
        <div className="stack-grid">
          {[[Code2,"HTML & CSS","Structure, styling and responsive layouts","01"],[Terminal,"JavaScript","Programming fundamentals and interaction","02"],[Layers3,"React","Components and modern UI development","03"],[Github,"Git & GitHub","Version control and project workflow","04"],[Globe2,"Web fundamentals","How browsers, APIs and the web fit together","05"],[Cpu,"Three.js","Exploring 3D graphics for the web","06"]].map(([Icon,title,description,number])=><article className="stack-card" key={title}><div className="stack-card-top"><span>{number}</span><Icon size={19} strokeWidth={1.5}/></div><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading section-reveal work-heading"><div className="section-index">03 / SELECTED WORK</div><div><p className="micro-label">A FEW THINGS I’VE BEEN BUILDING</p><h2>Ideas in<br/><span>progress.</span></h2></div><p className="section-description">Projects that helped me explore practical problems, experiment with interfaces and learn how different parts of an application fit together.</p></div>
        <div className="projects-list">{projects.map(project=><a className="project-card" href={project.href} key={project.number}>
          <div className="project-info"><div className="project-number">{project.number} <span>/ 03</span></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="project-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><span className="project-open">VIEW PROJECT <ArrowUpRight size={15}/></span></div>
          <div className="project-image-wrap"><img src={project.image} alt={project.name+" project preview"}/><span className="image-index">{project.number} — SELECTED PROJECT</span></div>
        </a>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit" aria-hidden="true"/><div className="section-index section-reveal">04 / CONTACT</div>
        <div className="contact-main section-reveal"><p className="micro-label">HAVE AN OPPORTUNITY OR JUST WANT TO SAY HELLO?</p><h2>Let’s create<br/><span>something good.</span></h2><a className="button button-solid" href="mailto:Shrishasinha2006@gmail.com">Get in touch <ArrowUpRight size={16}/></a></div>
        <div className="contact-footer"><p>OPEN TO INTERNSHIPS · COLLABORATIONS · LEARNING</p><div className="social-links"><a href="https://github.com/shrishasin" target="_blank" rel="noreferrer"><Github size={16}/>GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/shrisha-sinha-354087272/" target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn <ArrowUpRight size={13}/></a><a href="mailto:Shrishasinha2006@gmail.com"><Mail size={16}/>Email <ArrowUpRight size={13}/></a></div><span>© {new Date().getFullYear()} SHRISHA SINHA</span></div>
      </section>
    </main>
  </>;
}