import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Check, ChevronDown, CircleHelp, FileText, History, RotateCcw, Save, Search, ShieldCheck, Sparkles } from "lucide-react";

const upper = [
  [18,17,16,15,14,13,12,11],[21,22,23,24,25,26,27,28]
];
const lower = [
  [48,47,46,45,44,43,42,41],[31,32,33,34,35,36,37,38]
];
const statuses = [
  {id:"healthy",label:"Hígido",color:"#ffffff",short:"H"},
  {id:"caries",label:"Cárie",color:"#e5a04a",short:"C"},
  {id:"restoration",label:"Restauração",color:"#4b91c9",short:"R"},
  {id:"missing",label:"Ausente",color:"#e47778",short:"A"},
  {id:"planned",label:"Em tratamento",color:"#9b85c6",short:"T"},
  {id:"crown",label:"Coroa",color:"#d4b45f",short:"CR"},
  {id:"implant",label:"Implante",color:"#159b91",short:"I"}
];
const toothName = (n) => {
  const quadrant = Math.floor(n/10);
  const pos = n%10;
  const kind = pos===1 ? "Incisivo central" : pos===2 ? "Incisivo lateral" : pos===3 ? "Canino" : pos===4 ? "Primeiro pré-molar" : pos===5 ? "Segundo pré-molar" : pos===6 ? "Primeiro molar" : pos===7 ? "Segundo molar" : "Terceiro molar";
  const arch = quadrant<=2 ? "superior" : "inferior";
  const side = quadrant===1||quadrant===4 ? "direito" : "esquerdo";
  return `${kind} ${arch} ${side}`;
};
const toothShortName = (n) => {
  const pos = n%10;
  return pos===1 ? "Inc. central" : pos===2 ? "Inc. lateral" : pos===3 ? "Canino" : pos===4 ? "1º pré-molar" : pos===5 ? "2º pré-molar" : pos===6 ? "1º molar" : pos===7 ? "2º molar" : "3º molar";
};
const initial = Object.fromEntries([...upper.flat(),...lower.flat()].map(n=>[n,{status:"healthy",note:""}]));

function ToothMark({size=10}) {
  return <svg className="od-tooth-mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.2 3.2c2.1-1.4 4.2-.3 5.8.3 1.6-.6 3.7-1.7 5.8-.3 3.1 2 2.6 6.2 1.4 9.1-1.2 2.8-2.1 8.7-4.2 8.7-1.7 0-1.5-5.4-3-5.4s-1.3 5.4-3 5.4c-2.1 0-3-5.9-4.2-8.7C3.6 9.4 3.1 5.2 6.2 3.2Z" fill="currentColor" stroke="currentColor" strokeWidth=".6" strokeLinejoin="round"/>
    <path d="M8 6.2c1.4-.8 2.6.1 4 .5 1.4-.4 2.6-1.3 4-.5" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" opacity=".8"/>
  </svg>;
}

function Tooth({number, status, selected, onClick, upperArch}) {
  const fill = statuses.find(s=>s.id===status)?.color || "#fff";
  return <motion.button type="button" whileHover={{y:-5,rotateX:8,scale:1.07}} whileTap={{scale:.94}} transition={{type:"spring",stiffness:360,damping:18}} className={`od-tooth ${selected?"is-selected":""} ${upperArch?"tooth-upper":"tooth-lower"} status-${status}`} onClick={onClick} aria-label={`Dente ${number}: ${toothName(number)}. Condição: ${statuses.find(s=>s.id===status)?.label}`} title={`Dente ${number} — ${toothName(number)}`}>
    <svg viewBox="0 0 46 58" aria-hidden="true">
      <path d="M10 7 C13 1 19 3 23 5 C28 2 35 2 37 9 C41 18 35 26 33 33 C31 42 30 53 24 53 C19 53 19 43 16 35 C13 28 5 18 10 7Z" fill={fill} stroke={status==="healthy"?"#9babb8":"#ffffff"} strokeWidth="1.7"/>
      <path d="M15 12 C18 9 20 11 23 12 C27 10 30 10 32 14 C34 18 30 22 26 24 C23 26 20 24 17 22 C13 19 12 15 15 12Z" fill="none" stroke={status==="healthy"?"#c8d3dc":"#ffffff"} strokeWidth="1.2" opacity=".9"/>
      {status==="missing" && <path d="M13 12L33 33M33 12L13 33" stroke="#cf5e67" strokeWidth="3" strokeLinecap="round"/>}
      {status==="implant" && <path d="M23 28V48M18 33H28M19 39H27M20 45H26" stroke="#087d75" strokeWidth="2" strokeLinecap="round"/>}
      {status==="caries" && <circle cx="23" cy="17" r="5" fill="#b66a24" stroke="#fff" strokeWidth="1"/>}
      {status==="restoration" && <path d="M17 14L23 10L29 14L27 21L19 21Z" fill="#2c6fa6" stroke="#fff" strokeWidth="1"/>}
      {status==="crown" && <path d="M12 8Q23 0 35 9L32 23Q23 29 14 22Z" fill="none" stroke="#a17e24" strokeWidth="3"/>}
      {status==="planned" && <circle cx="23" cy="17" r="6" fill="none" stroke="#8065b1" strokeWidth="2.4" strokeDasharray="3 2"/>}
    </svg>
    <span className="od-tooth-number"><ToothMark size={10}/>{number}</span>
    <small className="od-tooth-name">{toothShortName(number)}</small>
  </motion.button>;
}

export default function Odontogram() {
  const [chart,setChart]=useState(initial);
  const [selected,setSelected]=useState(11);
  const [status,setStatus]=useState("healthy");
  const [patient,setPatient]=useState("Roberto Almeida");
  const [note,setNote]=useState("");
  const [saved,setSaved]=useState(false);
  const current=chart[selected];
  const marked=useMemo(()=>Object.values(chart).filter(t=>t.status!=="healthy").length,[chart]);
  const chooseStatus=(id)=>{setStatus(id);setChart(p=>({...p,[selected]:{...p[selected],status:id}}));setSaved(false);};
  const renderArch=(rows, upperArch)=> <div className={`od-arch ${upperArch?"arch-upper":"arch-lower"}`}>
    {rows.map((row,i)=><div className="od-tooth-row" key={i}>{row.map(n=><Tooth key={n} number={n} status={chart[n].status} selected={selected===n} upperArch={upperArch} onClick={()=>{setSelected(n);setStatus(chart[n].status);setNote(chart[n].note||"");}}/>)}</div>)}
  </div>;
  const saveTooth=()=>{setChart(p=>({...p,[selected]:{...p[selected],note}}));setSaved(true);};
  const reset=()=>{setChart(initial);setSelected(11);setStatus("healthy");setNote("");setSaved(false);};
  return <motion.div className="page-stack od-page" initial={{opacity:0,y:24,rotateX:3}} animate={{opacity:1,y:0,rotateX:0}} exit={{opacity:0,y:-10}} transition={{duration:.55,ease:[.22,1,.36,1]}}>
    <div className="page-intro"><div><div className="micro-label"><span className="intro-index">08</span> REGISTRO ODONTOLÓGICO</div><h2>Odontograma clínico.</h2><p>Visualize, selecione e registre a condição de cada elemento dentário.</p></div><span className="od-demo-tag"><ShieldCheck size={14}/> MODO DEMONSTRAÇÃO</span></div>
    <section className="od-patient-bar">
      <div className="od-patient-id"><div className="od-patient-avatar">RA</div><div><small>PACIENTE EM ATENDIMENTO</small><b>{patient}</b><span>MF-1047 · Ficha ilustrativa</span></div></div>
      <label className="od-select-label">PACIENTE <select value={patient} onChange={e=>setPatient(e.target.value)}><option>Roberto Almeida</option><option>Ana Clara Martins</option><option>Mariana Costa</option><option>Pedro Henrique</option><option>Juliana Ribeiro</option></select><ChevronDown size={14}/></label>
      <div className="od-visit-date"><small>DATA DO REGISTRO</small><b>22 dez 2026</b></div>
    </section>
    <motion.div className="od-summary" initial="hidden" animate="show" variants={{hidden:{opacity:0},show:{opacity:1,transition:{staggerChildren:.08}}}}>
      <motion.div variants={{hidden:{opacity:0,y:14},show:{opacity:1,y:0}}}><span>DENTES REGISTRADOS</span><b>32</b><small>dentição permanente</small></motion.div>
      <motion.div variants={{hidden:{opacity:0,y:14},show:{opacity:1,y:0}}}><span>COM ALTERAÇÕES</span><b>{String(marked).padStart(2,"0")}</b><small>neste odontograma</small></motion.div>
      <motion.div variants={{hidden:{opacity:0,y:14},show:{opacity:1,y:0}}}><span>DENTE SELECIONADO</span><b>{selected}</b><small>{toothName(selected)}</small></motion.div>
      <motion.div variants={{hidden:{opacity:0,y:14},show:{opacity:1,y:0}}}><span>STATUS DO REGISTRO</span><b className={saved?"od-saved":"od-pending"}>{saved?"Salvo":"Não salvo"}</b><small>{saved?"Alterações locais guardadas":"Demonstração local"}</small></motion.div>
    </motion.div>
    <div className="od-workspace">
      <section className="od-chart-card">
        <div className="od-card-head"><div><div className="micro-label">DENTIÇÃO PERMANENTE · FDI</div><h3>Mapa dentário <span>·</span> 32 elementos</h3></div><button className="od-reset" onClick={reset}><RotateCcw size={14}/> Limpar marcações</button></div>
        <div className="od-jaw-label"><span>MAXILA</span><i/> <small>Arcada superior</small></div>
        {renderArch(upper,true)}
        <div className="od-midline"><span/><b>LINHA MÉDIA</b><span/></div>
        <div className="od-jaw-label lower-label"><span>MANDÍBULA</span><i/> <small>Arcada inferior</small></div>
        {renderArch(lower,false)}
        <div className="od-legend">{statuses.map(s=><span key={s.id}><i style={{background:s.color,borderColor:s.id==="healthy"?"#cbd6df":s.color}}/>{s.label}</span>)}</div>
      </section>
      <aside className="od-detail-card">
        <div className="micro-label">ELEMENTO SELECIONADO</div>
        <div className="od-selected-tooth"><div className="od-selected-number"><ToothMark size={23}/><span>{selected}</span></div><div><h3><ToothMark size={15}/> Dente {selected}</h3><p>{toothName(selected)}</p></div></div>
        <div className="od-detail-divider"/>
        <div className="od-field-title">Condição clínica</div>
        <div className="od-status-options">{statuses.map(s=><button type="button" key={s.id} onClick={()=>chooseStatus(s.id)} className={status===s.id?"status-choice-active":""}><i style={{background:s.color,borderColor:s.id==="healthy"?"#bdcbd6":s.color}}/><span>{s.label}</span>{status===s.id&&<Check size={14}/>}</button>)}</div>
        <label className="od-note-label">Observações do dente<textarea value={note} onChange={e=>{setNote(e.target.value);setSaved(false);}} placeholder="Descreva observações clínicas..."/></label>
        <button className="od-save-button" onClick={saveTooth}><Save size={15}/> Salvar registro local</button>
        <p className="od-detail-disclaimer"><CircleHelp size={14}/> Registro demonstrativo. Não substitui avaliação clínica nem salva dados no prontuário.</p>
      </aside>
    </div>
    <div className="od-bottom-tip"><Sparkles size={16}/><p><b>Dica:</b> selecione um dente no mapa e escolha a condição para atualizar a visualização. Os registros ficam apenas nesta sessão de demonstração.</p><span>FDI / 32</span></div>
  </motion.div>;
}
