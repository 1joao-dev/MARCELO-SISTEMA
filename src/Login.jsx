import React,{lazy,Suspense,useState} from "react";
import {ArrowRight, Eye, EyeOff, KeyRound, Mail, Pause, Play} from "lucide-react";
import {useReducedMotion} from "framer-motion";
import {Monogram} from "./Identity";
import "./login.css";

const GoldMark=lazy(()=>import("./GoldMark"));

function LightTrails(){
  return <svg aria-hidden="true" className="filaments" viewBox="0 0 1000 800" preserveAspectRatio="none">
    <defs>
      <linearGradient id="strand" x1="0" x2="1">
        <stop stopColor="#9a4d05"/><stop offset=".18" stopColor="#ffce72"/>
        <stop offset=".45" stopColor="#ac661a"/><stop offset=".78" stopColor="#ffdd91"/>
        <stop offset="1" stopColor="#d48724" stopOpacity="0"/>
      </linearGradient>
      <filter id="bloom"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    {[0,1].map(k=><g key={k} className={"silk silk-"+k} fill="none" stroke="url(#strand)">
      {Array.from({length:56},(_,i)=>{
        const u=i/55;
        const path=k===0?
          `M-100 ${360+u*390} C340 ${900-u*210} 685 ${870-u*410} 1130 ${-110+u*660}`:
          `M-100 ${840-u*280} C290 ${315+u*360} 730 ${1110-u*570} 1070 ${500+u*260}`;
        return <path key={i} d={path} opacity={i===0?.96:.09+.31*Math.pow(1-u,5)} strokeWidth={i===0?1.8:.66}/>;
      })}
      <path d={k?"M-100 840 C290 315 730 1110 1070 500":"M-100 360 C340 900 685 870 1130 -110"} strokeWidth="12" filter="url(#bloom)" opacity=".49"/>
    </g>)}
  </svg>;
}

export default function Login({enter,busy}){
  const reduced=useReducedMotion();
  const [paused,pause]=useState(false);
  const [visible,show]=useState(false);
  const still=reduced||paused;
  return <main className={"foyer"+(still?" quiet":"")}>
    <section className="atelier" aria-label="Dr. Marcelo Figueiredo Odontologia">
      <LightTrails/>
      <div className="gold-dust" aria-hidden="true">
        {Array.from({length:55},(_,i)=><i key={i} style={{left:((i*37.23)%100)+"%",top:((i*i*7.17)%96)+"%",animationDelay:-(i%13)+"s",animationDuration:8+i%8+"s"}}/>)}
      </div>
      <div className="hallmark">
        <div className="casting">
          <Suspense fallback={null}><GoldMark still={still}/></Suspense>
          <Monogram/>
        </div>
        <div className="engraving"><span>DR. MARCELO</span><strong>FIGUEIREDO</strong><small>ODONTOLOGIA</small></div>
      </div>
    </section>
    {!reduced&&<button className="still-button" aria-label={paused?"Retomar animação":"Pausar animação"} onClick={()=>pause(!paused)}>
      {paused?<Play size={15}/>:<Pause size={15}/>}
    </button>}
    <section className="entry">
      <div className="entry-content">
        <div className="entry-kicker">ÁREA PROFISSIONAL</div>
        <h1>Acesso à <em>clínica</em></h1>
        <p>Explore o consultório com o perfil de demonstração.</p>
        <form onSubmit={e=>{e.preventDefault();enter()}} autoComplete="off">
          <label htmlFor="demo-account">E-mail</label>
          <div className="entry-line"><Mail size={19}/><input id="demo-account" type="email" value="marcelo@clinica.example" readOnly/></div>
          <label htmlFor="demo-key">Senha</label>
          <div className="entry-line"><KeyRound size={19}/>
            <input id="demo-key" type="text" readOnly value={visible?"Demonstração":"••••••••••••"}/>
            <button type="button" aria-label={visible?"Ocultar senha de exemplo":"Mostrar senha de exemplo"} onClick={()=>show(!visible)}>
              {visible?<EyeOff size={19}/>:<Eye size={19}/>}
            </button>
          </div>
          <button type="submit" className="enter-clinic" disabled={busy}>Entrar na demonstração <ArrowRight size={20}/></button>
        </form>
        <div className="entry-note">Dados fictícios · Nenhuma senha real é necessária</div>
      </div>
    </section>
  </main>;
}
